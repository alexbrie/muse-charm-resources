# CAS — Charm App Store

<img src="images/cas-charm-app-store.png" alt="CAS — Charm App Store: home, Apps list, and a game detail page">

CAS is a Muse Space for the Muse Charm that works like an app store for this index. It reads the [Muse Charm Resources](README.md) list directly from GitHub, shows the apps and games with their preview images and descriptions, and runs the ones that are single-file (or multi-page) HTML right there on the Charm, full-screen, with their saved state kept between runs. Entries that need their own install, a bridge, or hardware are marked as such, with a link to their repository.

CAS updates itself: when a new app or game is merged into this repository, it shows up in CAS automatically. There is nothing to reinstall.

## Install CAS on your Charm

You don't download anything. Your own Muse builds CAS for you as a Space on your account. It takes one message:

1. Open Muse (the app or muse.ai) and start a chat.
2. Paste the prompt below and send it.
3. When Muse says CAS is ready, open it on your Charm. That's it — browse Apps or Games, tap one, tap **RUN**.

```text
Build me a Muse Space called CAS (subtitle "Charm App Store", slug
charm-app-store) for my Muse Charm, following the spec at
https://github.com/alexbrie/muse-charm-resources/blob/main/CAS.md
```

If your Muse can't open the link, paste the full spec from the "Spec for Muse" section below instead.

## Using CAS

- **Apps** and **Games** are the two shelves. The magnifier on the title row searches by name, author, or description.
- Tap an entry to see its preview and description, then **RUN** to run it full-screen on the Charm.
- To leave a running app, tap the round store button at the top-right, by the notch. In Settings (the gear on the home screen) you can change that to a triple-tap anywhere, or no button at all.
- Apps keep their saved state (scores, settings) between runs.
- Some entries can't run inside CAS — they need their own Space, a bridge to other hardware, or aren't a Charm app at all. Those say why, and link to their repository so you can ask Muse to install them properly.
- The catalog refreshes itself from GitHub: on open if it's more than a few hours old, once a day on its own, and any time you tap refresh. New entries merged into the resources repo appear on their own.

## Spec for Muse

For the Muse building CAS. Build a full-stack Space (server + storage), Charm device target, named **CAS** with subtitle **Charm App Store**, slug `charm-app-store`, with public web read and a daily refresh.

**Catalog (self-updating, nothing hardcoded):**
- The server fetches the live README from `https://raw.githubusercontent.com/alexbrie/muse-charm-resources/main/README.md` and parses the entries: name, author (with Threads/X links), repository URL, description, preview image, and section.
- Show only the **Apps** and **Games** sections. App Development and Others never appear, including in search. Exclude the CAS entry itself — CAS does not list or run itself.
- Cache the catalog with a fetched-at time. Refresh on open if older than 6 hours, daily on a schedule, and from a manual refresh control. If GitHub is unreachable, serve the cache and say when it was fetched.
- Preview images are fetched server-side from the repo's `images/` folder; entries without one get a clean placeholder with the app's initial, never a broken image.

**Running apps in place:**
- An entry is runnable when its linked GitHub repo contains a self-contained HTML app (usually `index.html` at the root; multi-page apps whose pages link to each other inside the same repo also count). Detect this by inspecting the repo via the GitHub API / raw files, cache the verdict per repo and commit, and respect GitHub rate limits.
- RUN fetches the app's HTML fresh from GitHub and runs it full-screen in a sandboxed iframe. Inline relative CSS/JS, intercept relative links so multi-page apps navigate inside the frame (directories resolve to their `index.html`), and give each app persistent saved state (localStorage-style) stored in CAS's own database, keyed per app.
- Entries that can't run in place — own Space install, bridge/hardware, WebAssembly, no repository, docs-only — are marked can't-run with the honest reason and a repository link.
- Never show raw errors or JSON. Any failure gets a friendly screen with Back to app / Back to store.
- Security: the sandboxed app gets no access to CAS data or credentials, and the server only fetches GitHub/raw URLs that come from catalog entries.

**Charm layout (480x480, rounded corners, camera notch top-centre):**
- Home: CAS title, "Charm App Store" subtitle, search and settings buttons on the title row, two large tiles — Apps and Games — with counts, and one line with totals and when the catalog was updated. Everything fits without scrolling; nothing clipped or overlapping.
- Lists: large rows with big preview images, title, author, a RUN badge when runnable, and 2–3 lines of description.
- Detail: preview, title, author, a description that gets most of the room (scrolling if long), a large RUN button, and one short legend line under it.
- Exit setting, persisted: a round icon-only store button in the top strip right of the notch (default), triple-tap anywhere in the running app, or no button at all. The detail-page legend matches the chosen mode.
- Keep all controls clear of the corners; large, readable text throughout.

**Verify before calling it done:** catalog counts match the live README, search finds a known app and does not find an App Development/Others entry, a single-file game runs and exits, a multi-page app navigates between its pages and back, a can't-run entry shows its reason, and the home screen fits at exactly 480x480 with nothing clipped.
