#!/usr/bin/env node
// capture.mjs: screenshot a page at exactly Muse Charm size (480x480).
// Zero npm dependencies. Uses headless Chromium via CDP (Node native WebSocket).
// Part of the Charm screenshot pipeline: capture here, frame with frame.py.
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const W = 480, H = 480;

function usage() {
  console.log(`Usage:
  node capture.mjs <url-or-local-html> [--out DIR] [--name PREFIX]
      [--click "Visible text"]... [--wait-ms N] [--chrome /path/to/chrome]

Output: <out>/<name>.png, exactly 480x480. --click is repeatable and clicks
the smallest visible element whose text (or aria-label) matches, so flows
like Continue -> Start -> Quiz can be driven before the screenshot.
Chrome is found via --chrome, $CHROME, $PUPPETEER_EXECUTABLE_PATH, the Muse
sandbox wrapper when present, then chromium / google-chrome on PATH.`);
}

const args = process.argv.slice(2);
if (!args.length || args.includes('--help') || args.includes('-h')) { usage(); process.exit(args.length ? 0 : 1); }
const opts = { out: '.', name: 'charm', waitMs: 800, chrome: null, clicks: [] };
function findChrome() {
  const candidates = [opts.chrome, process.env.CHROME, process.env.PUPPETEER_EXECUTABLE_PATH,
    '/opt/hatch/bin/hatch-chromium-sandbox', 'chromium', 'chromium-browser', 'google-chrome', 'google-chrome-stable'];
  for (const c of candidates) if (c && (c.includes('/') ? existsSync(c) : true)) return c;
  return 'chromium';
}
let target = null;
for (let i = 0; i < args.length; i++) {
  const a = args[i], next = () => { if (i + 1 >= args.length) throw new Error(`missing value for ${a}`); return args[++i]; };
  if (a === '--out') opts.out = next();
  else if (a === '--name') opts.name = next();
  else if (a === '--click') opts.clicks.push(next());
  else if (a === '--wait-ms') opts.waitMs = +next();
  else if (a === '--chrome') opts.chrome = next();
  else if (a.startsWith('--')) throw new Error(`unknown flag ${a}`);
  else if (!target) target = a;
  else throw new Error(`unexpected argument ${a}`);
}
if (!target) { usage(); process.exit(1); }
const url = /^https?:\/\//i.test(target) || target.startsWith('file://') || target.startsWith('data:')
  ? target : pathToFileURL(resolve(target)).href;
mkdirSync(opts.out, { recursive: true });

const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---- launch Chromium via CDP pipe ----
// Inside Muse's sandbox the supported launcher is the wrapper at
// /opt/hatch/bin/hatch-chromium-sandbox (also $PUPPETEER_EXECUTABLE_PATH);
// a CDP TCP port is unreachable there, so --remote-debugging-pipe (fds 3/4)
// is the way in. The --user-data-dir must already exist or the wrapper exits.
const profile = mkdtempSync(join(tmpdir(), 'charm-sim-'));
const chrome = spawn(findChrome(), [
  '--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
  '--hide-scrollbars', '--mute-audio', '--force-device-scale-factor=1', `--window-size=${W},${H}`,
  '--remote-debugging-pipe', '--no-startup-window', `--user-data-dir=${profile}`,
], { stdio: ['ignore', 'pipe', 'pipe', 'pipe', 'pipe'] });
let chromeErr = '';
chrome.stderr.on('data', d => { const t = String(d); if (!/dbus/i.test(t)) chromeErr += t; });
chrome.stdio[3].on('error', () => {});
let seq = 0; const pending = new Map(); const listeners = new Map();
let buf = '';
chrome.stdio[4].on('data', d => {
  buf += d; let i;
  while ((i = buf.indexOf('\0')) >= 0) {
    const raw = buf.slice(0, i); buf = buf.slice(i + 1);
    if (!raw) continue;
    const msg = JSON.parse(raw);
    if (msg.id && pending.has(msg.id)) { const { res, rej } = pending.get(msg.id); pending.delete(msg.id);
      msg.error ? rej(new Error(msg.error.message || JSON.stringify(msg.error))) : res(msg.result); }
    else if (msg.method && listeners.has(msg.method)) listeners.get(msg.method).forEach(f => f(msg.params));
  }
});
const sendRaw = (method, params = {}, sessionId) => new Promise((res, rej) => {
  const id = ++seq; pending.set(id, { res, rej });
  chrome.stdio[3].write(JSON.stringify({ id, method, params, ...(sessionId ? { sessionId } : {}) }) + '\0');
  setTimeout(() => { if (pending.delete(id)) rej(new Error(`CDP timeout: ${method}\n${chromeErr}`)); }, 20000);
});
const { targetId } = await sendRaw('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await sendRaw('Target.attachToTarget', { targetId, flatten: true });
const cdp = (method, params = {}) => sendRaw(method, params, sessionId);
const evaluate = async (expression) => {
  const r = await cdp('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (r.exceptionDetails) throw new Error('evaluate failed: ' + (r.exceptionDetails.exception?.description || r.exceptionDetails.text));
  return r.result.value;
};

try {
  await cdp('Page.enable'); await cdp('Runtime.enable');
  await cdp('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: true, screenWidth: W, screenHeight: H });
  await cdp('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 }).catch(() => {});
  const loaded = new Promise(res => { const f = () => res(); listeners.set('Page.loadEventFired', [f]); setTimeout(res, 10000); });
  const nav = await cdp('Page.navigate', { url });
  if (nav.errorText) throw new Error(`navigate failed: ${nav.errorText} (${url})`);
  await loaded;
  for (let i = 0; i < 50 && await evaluate('document.readyState') !== 'complete'; i++) await sleep(100);
  await sleep(opts.waitMs);

  for (const text of opts.clicks) {
    const pt = await evaluate(`(() => {
      const want = ${JSON.stringify(text)}.trim().toLowerCase();
      const els = [...document.querySelectorAll('button,a,input,[role="button"],[onclick],div,span,li')];
      const vis = e => { const r = e.getBoundingClientRect(), s = getComputedStyle(e);
        return r.width > 0 && r.height > 0 && s.display !== 'none' && s.visibility !== 'hidden'; };
      // prefer smallest visible element whose text matches (exact first, then contains);
      // match against visible text AND aria-label, so icon-only buttons stay clickable
      const labels = e => [e.innerText, e.value, e.getAttribute('aria-label')]
        .filter(Boolean).map(t => t.trim().toLowerCase());
      let cands = els.filter(e => vis(e) && labels(e).some(l => l === want));
      if (!cands.length) cands = els.filter(e => vis(e) && labels(e).some(l => l.includes(want)));
      if (!cands.length) return null;
      cands.sort((a, b) => { const ra = a.getBoundingClientRect(), rb = b.getBoundingClientRect();
        return ra.width * ra.height - rb.width * rb.height; });
      const el = cands[0]; el.scrollIntoView({ block: 'center' });
      const r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.top + r.height / 2, matched: (el.innerText || el.value || '').trim().slice(0, 80) };
    })()`);
    if (!pt) throw new Error(`--click: no visible element with text "${text}"`);
    await cdp('Input.dispatchMouseEvent', { type: 'mousePressed', x: pt.x, y: pt.y, button: 'left', clickCount: 1 });
    await cdp('Input.dispatchMouseEvent', { type: 'mouseReleased', x: pt.x, y: pt.y, button: 'left', clickCount: 1 });
    console.log(`clicked "${text}" -> "${pt.matched}" at ${Math.round(pt.x)},${Math.round(pt.y)}`);
    await sleep(Math.max(400, opts.waitMs));
  }

  const vp = await evaluate('({innerWidth, innerHeight, dpr: devicePixelRatio, url: location.href, title: document.title})');
  console.log(`viewport: innerWidth=${vp.innerWidth} innerHeight=${vp.innerHeight} devicePixelRatio=${vp.dpr}`);
  if (vp.innerWidth !== W || vp.innerHeight !== H || vp.dpr !== 1)
    throw new Error(`VIEWPORT MISMATCH: expected ${W}x${H} @1x, got ${vp.innerWidth}x${vp.innerHeight} @${vp.dpr}x — refusing to call this a Charm test`);

  const shot = await cdp('Page.captureScreenshot', { format: 'png', fromSurface: true, captureBeyondViewport: false });
  const png = Buffer.from(shot.data, 'base64');
  const pngW = png.readUInt32BE(16), pngH = png.readUInt32BE(20); // IHDR
  if (pngW !== W || pngH !== H) throw new Error(`SCREENSHOT SIZE MISMATCH: expected ${W}x${H}, got ${pngW}x${pngH}`);
  const pngPath = join(opts.out, `${opts.name}.png`);
  writeFileSync(pngPath, png);
  console.log(`screenshot: ${pngPath} (${pngW}x${pngH}, ${png.length} bytes)`);
} finally {
  try { chrome.stdio[3].end(); } catch {}
  chrome.kill('SIGKILL');
  try { rmSync(profile, { recursive: true, force: true }); } catch {}
}
