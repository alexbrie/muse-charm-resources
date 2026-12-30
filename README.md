# Muse Charm Resources

A curated list of GitHub repositories for the **Muse Charm**, for humans to browse and, more importantly, for Muse agents and other AI agents to use when they need to find a Charm resource.

**57 resources:** 27 apps · 11 games · 9 app-development resources · 10 others

**Want to browse and run these on your Charm? Install [CAS, the Charm App Store](CAS.md)** — one message to your Muse, and it keeps itself up to date with this list.

**AI agents: read [`AGENTS.md`](AGENTS.md) first.** It tells you how to pick the right section below, follow the listed repo URL, and then follow that repo's own instructions. Never guess a repo URL or invent an entry that is not listed here.

## Contents

- [Muse Charm Apps](#muse-charm-apps) (27)
- [Muse Charm Games](#muse-charm-games) (11)
- [Muse Charm App Development](#muse-charm-app-development) (9)
- [Others](#others) (10)
- [Submitting a resource](#submitting-a-resource)

## At a glance

### Muse Charm Apps

| Preview | Project | What it is | Author |
|---|---|---|---|
| <img src="images/cas-charm-app-store.png" alt="CAS — Charm App Store" height="48"> | [CAS — Charm App Store](#cas--charm-app-store) | An app store for the Muse Charm that reads this index from GitHub and runs its apps and games full-screen on the Charm, updating itself as new entries land… | Alex Brie ([Threads](https://www.threads.net/@alexbrie)) |
| <img src="images/muse-charm-language-learning-app.png" alt="Muse Charm Language Learning App" height="48"> | [Muse Charm Language Learning App](#muse-charm-language-learning-app) | A Duolingo-like language learning app template for the Muse Charm, at 480x480, with grammar-first lessons, quizzes,… | Alex Brie ([Threads](https://www.threads.net/@alexbrie)) |
| <img src="images/muse-charm-particle-zen.png" alt="Charming Particles" height="48"> | [Charming Particles](#charming-particles) | A particle simulator for the Muse Charm with a Zen breathing mode  | Alex Brie ([Threads](https://www.threads.net/@alexbrie)) |
| <img src="images/muse-charm-reading-focus-timer.png" alt="Reading Focus Timer for Muse Charm" height="48"> | [Reading Focus Timer for Muse Charm](#reading-focus-timer-for-muse-charm) | A quiet 10/20/30/45-minute reading focus timer for the Muse Charm, with a sage progress ring and a progress border… | James Kiss ([Threads](https://www.threads.com/@juststart)) |
| <img src="images/muse-charm-flashlight.png" alt="Flashlight for Muse Charm" height="48"> | [Flashlight for Muse Charm](#flashlight-for-muse-charm) | A simple Apple Watch-style flashlight for the Muse Charm, with two square tiles  | James Kiss ([Threads](https://www.threads.com/@juststart)) |
| <img src="images/muse-charm-dice-app.png" alt="Pocket Dice for Muse Charm" height="48"> | [Pocket Dice for Muse Charm](#pocket-dice-for-muse-charm) | A dice roller for the Muse Charm at 480x480  | James Kiss ([Threads](https://www.threads.com/@juststart)) |
| <img src="images/pocket-watch.png" alt="Pocket Watch" height="48"> | [Pocket Watch](#pocket-watch) | A full-screen classical pocket-watch face for the Muse Charm, with Roman numerals, a small-seconds sub-dial, and a… | @thinkscientist and Scarlet, his Muse (ashandscarlet) |
| <img src="images/charm-chat.jpg" alt="Charm Chat" height="48"> | [Charm Chat](#charm-chat) | A chat app for the Muse Charm that runs a small language model (LFM2.5-350M) entirely on-device, with a custom Charm… | Joshua Timothy ([Threads](https://www.threads.com/@_joshuatimothy), [X](https://x.com/_JoshuaTimothy)) |
| <img src="images/calm-down.png" alt="Calm Down" height="48"> | [Calm Down](#calm-down) | A calm-down button for the Muse Charm: tap when overwhelmed for one of 36 calming statements over a dusk scene with… | @thinkscientist and Scarlet (ashandscarlet) |
| <img src="images/meeting-phrase-generator.png" alt="Meeting Phrase Generator" height="48"> | [Meeting Phrase Generator](#meeting-phrase-generator) | Tap anywhere on the Muse Charm for a meaningless corporate meeting phrase, commitment 0% | @thinkscientist and Scarlet (ashandscarlet) |
| <img src="images/stock-tracker.png" alt="Stock Tracker" height="48"> | [Stock Tracker](#stock-tracker) | A stock watchlist board for the Muse Charm with price, day change, and sparklines | @thinkscientist and Scarlet (ashandscarlet) |
| <img src="images/macro-tracker.png" alt="Macro Tracker" height="48"> | [Macro Tracker](#macro-tracker) | A daily macro tracker for the Muse Charm | @thinkscientist and Scarlet (ashandscarlet) |
| <img src="images/muse-charm-path-app.png" alt="Grove Street PATH Departures" height="48"> | [Grove Street PATH Departures](#grove-street-path-departures) | A live PATH rail departures board for the Muse Charm, from the Port Authority real-time feed, with a nearest-station… | @thinkscientist and Scarlet (ashandscarlet) |
|  | [Muse Charm App Launcher](#muse-charm-app-launcher) | A tilt-rolling marble launcher for the Muse Charm linking Ash's Charm apps as sibling Spaces, adapted from Joshua… | @ashandscarlet and Scarlet |
|  | [BasePaint for Charm](#basepaint-for-charm) | A viewer for BasePaint's daily collaborative pixel canvas on the Muse Charm | ryanfoxeth ([X](https://x.com/ryanfoxeth)) |
|  | [CharMP3](#charmp3) | A full-screen MP3 player for the Muse Charm for your own music files, with a hold-to-search keyboard | sloanhawthorne |
| <img src="images/fc-cf.jpg" alt="FC-CF" height="48"> | [FC-CF](#fc-cf) | A Celsius/Fahrenheit converter Space built exclusively for the Muse Charm, verified on real Charm hardware | inuro ([X](https://x.com/inuro)) |
| <img src="images/tz-zt.jpg" alt="TZ-ZT" height="48"> | [TZ-ZT](#tz-zt) | A timezone converter Space for the Muse Charm | inuro ([X](https://x.com/inuro)) |
|  | [FORGE](#forge) | A sensor-driven lifting companion app for the Muse Charm, single-file HTML at 480x480 | Aaron Makelky ([X](https://x.com/theaaron)) |
|  | [Spanish Flashcards for Muse Charm](#spanish-flashcards-for-muse-charm) | Spanish flashcards for the Muse Charm: 10 levels, 132 cards, recorded pronunciation audio, tested on a real Charm | Francisco Saravia (frafrichile) |
| <img src="images/charmtv.jpg" alt="CharmTV" height="48"> | [CharmTV](#charmtv) | Control your Apple TV from the Muse Charm — power, playback, volume, app launching, search typing, and… | sloanhawthorne |
| <img src="images/stuttering-support.jpg" alt="Stuttering Support" height="48"> | [Stuttering Support](#stuttering-support) | A stuttering support app for the Muse Charm, built around one big button and a steady haptic pulse: pulse… | Full Steam Ahead 365 |
| <img src="images/mtg-life-tracker.png" alt="MTG Life Tracker" height="48"> | [MTG Life Tracker](#mtg-life-tracker) | A Magic: The Gathering life tracker for the Muse Charm's round 480x480 screen: two players, life totals starting at 20, big tap buttons, and poison counters. | Chris Knight ([Threads](https://www.threads.net/@cwknight)) |
| <img src="images/charm-dice-roller.png" alt="Charm Dice Roller" height="48"> | [Charm Dice Roller](#charm-dice-roller) | A polyhedral dice roller for the Muse Charm's round 480x480 screen: a carousel of dice from d4 to d100, tap to roll one, or press and hold for a count slider and roll a whole handful at once. | Chris Knight ([Threads](https://www.threads.net/@cwknight)) |
| <img src="images/charm-tv-remote.png" alt="Charm TV Remote" height="48"> | [Charm TV Remote](#charm-tv-remote) | A simplified TV remote for the Muse Charm's round 480x480 screen, with an app carousel, a D-pad with select, and a power toggle, driving an LG webOS TV over SSAP via a small Python bridge. | Chris Knight ([Threads](https://www.threads.net/@cwknight)) |
| <img src="images/park-companion.png" alt="Park Companion" height="48"> | [Park Companion](#park-companion) | A generalized theme park companion for the Muse Charm: nine parks across Universal Orlando, Disneyland, and Walt Disney World,… | Chris Knight ([Threads](https://www.threads.net/@cwknight)) |
| <img src="images/jiaobei-simulator.png" alt="Jiaobei Simulator" height="48"> | [Jiaobei Simulator](#jiaobei-simulator) | A jiaobei (moon blocks) divination simulator for the Muse Charm: state your name, address, and question,… | shengwenhou |

### Muse Charm Games

| Preview | Project | What it is | Author |
|---|---|---|---|
| <img src="images/muse-charm-game-launcher.png" alt="Muse Charm Game Launcher" height="48"> | [Muse Charm Game Launcher](#muse-charm-game-launcher) | A demo launcher app for the Muse Charm, with tilt-rolling marble icons that open six example games | Joshua Timothy ([Threads](https://www.threads.com/@_joshuatimothy), [X](https://x.com/_JoshuaTimothy)) |
| <img src="images/shuffle-mini-charm.png" alt="Shuffle Mini for Charm" height="48"> | [Shuffle Mini for Charm](#shuffle-mini-for-charm) | A 4x4 word puzzle game for the Muse Charm, installable as a Muse Space on your own Charm | Alex Brie ([Threads](https://www.threads.com/@alexbrie)) |
| <img src="images/muse-charm-space-blasters-game.png" alt="Space Blasters for Muse Charm" height="48"> | [Space Blasters for Muse Charm](#space-blasters-for-muse-charm) | A Space Invaders-style arcade game for the Muse Charm at 480x480  | James Kiss ([Threads](https://www.threads.com/@juststart)) |
| <img src="images/magic-8-ball.png" alt="Magic 8-Ball" height="48"> | [Magic 8-Ball](#magic-8-ball) | A Magic 8-Ball for the Muse Charm: shake or tap the ball for one of 38 playful answers | @thinkscientist and Scarlet (ashandscarlet) |
|  | [Muse Charm Coin Flip](#muse-charm-coin-flip) | A coin flipper for the Muse Charm: pick a US or Canadian coin and shake to flip, with a 3D tumble animation, clink… | dlowaislop |
| <img src="images/muse-charm-games-auxiliary.png" alt="Muse Charm Games (auxiliary)" height="48"> | [Muse Charm Games (auxiliary)](#muse-charm-games-auxiliary) | Seven small retro-style games vibe-coded for the Muse Charm with Muse itself: basketball shooting, bug… | auxiliary |
| <img src="images/muse-arcade.webp" alt="Muse Arcade" height="48"> | [Muse Arcade](#muse-arcade) | An arcade of 23 original reflex, timing, action, physics, and strategy games for the Muse Charm, installed… | BluNET Studio |
| <img src="images/doom-for-muse-charm.png" alt="Doom for Muse Charm" height="48"> | [Doom for Muse Charm](#doom-for-muse-charm) | The original Doom engine (Chocolate Doom, compiled to WebAssembly) running id Software's shareware Episode… | Joshua Timothy ([Threads](https://www.threads.com/@_joshuatimothy), [X](https://x.com/_JoshuaTimothy)) |
| <img src="images/2048-for-charm.png" alt="2048 for Charm" height="48"> | [2048 for Charm](#2048-for-charm) | The sliding-tile game 2048 for the Muse Charm: swipe anywhere to slide and merge, no buttons on the main screen, long-press for the menu, snappy 90ms animations, saved board and score. | Alex Brie ([Threads](https://www.threads.com/@alexbrie)) |
| <img src="images/bridge-forces-charm.png" alt="Bridge Forces for Charm" height="48"> | [Bridge Forces for Charm](#bridge-forces-for-charm) | An endless 3D math-gate runner for the Muse Charm at 480x480 — slide your squad choosing between math gates and weapons, dodge bombs, boss every 500m | Alex Brie ([Threads](https://www.threads.com/@alexbrie)) |
|  | [TamaEmu for Muse Charm](#tamaemu-for-muse-charm) | A Tamagotchi emulator shell Space for the Muse Charm (480x480), bring your own ROM and emulator core… | jonathancruzate |

### Muse Charm App Development

| Preview | Project | What it is | Author |
|---|---|---|---|
| <img src="images/muse-charm-apps-demo.png" alt="Muse Charm Apps — Demo & Design Guide" height="48"> | [Muse Charm Apps — Demo & Design Guide](#muse-charm-apps--demo--design-guide) | A measured 480x480 design guide for building full-screen Muse Charm apps, covering safe zones and the camera notch,… | Joshua Timothy ([Threads](https://www.threads.com/@_joshuatimothy), [X](https://x.com/_JoshuaTimothy)) |
| <img src="images/charm-screenshot-pipeline.png" alt="Charm Screenshot Pipeline" height="48"> | [Charm Screenshot Pipeline](#charm-screenshot-pipeline) | Capture a Charm app at exactly 480x480 in headless Chromium and frame it in a rendered Charm bezel measured from the… | Alex Brie ([Threads](https://www.threads.com/@alexbrie)) |
|  | [muse-charm-apps (justmaiko12)](#muse-charm-apps-justmaiko12) | A starter kit for Muse Charm apps: a layout kit with measured screen rules and enforced minimum text sizes,… | justmaiko12 |
|  | [Muse Charm Apps Templates](#muse-charm-apps-templates) | Reusable full-stack app templates for the Muse Charm (dash, maps, mail, passes, messages, email, card guide), built… | jonathancruzate |
| <img src="images/muse-charm-skill.png" alt="muse-charm Agent Skill" height="48"> | [muse-charm Agent Skill](#muse-charm-agent-skill) | An agent skill for building HTML apps and games (Spaces) for the Muse Charm, with the screen spec, app/game… | Ricardo Lira ([X](https://x.com/soyrichlira)) |
| <img src="images/charm-kit.webp" alt="Charm Kit" height="48"> | [Charm Kit](#charm-kit) | A toolkit for building widgets for the Muse Charm with a coding agent | tiny-agent-company |
|  | [meta-muse-charm-apps](#meta-muse-charm-apps) | Practical documentation from building and testing Spaces on a real retail Muse Charm | Brett Sanders ([X](https://x.com/WontFretBrett)) |
|  | [Charm Polaroid](#charm-polaroid) | Turn a Muse Charm photo, or any JPEG or PNG, into a Polaroid print PNG through a public, no-key MCP… | Aaron Makelky ([X](https://x.com/theaaron)) |
|  | [Muse Charm Emulator](#muse-charm-emulator) | A Muse Charm hardware emulator in pure C11 + LVGL v9.2, with a strict hardware abstraction layer so the… | christos-onoufriou |

### Others

| Preview | Project | What it is | Author |
|---|---|---|---|
|  | [Muse Gadget SDK](#muse-gadget-sdk) | Meta's official open-source SDK for building your own Muse gadget hardware (ESP32 and Linux). This is a hardware… | Meta (facebookincubator) |
| <img src="images/pixelplay.jpg" alt="PixelPlay" height="48"> | [PixelPlay](#pixelplay) | A method, not an app: Muse as a couch-friend hint-giver for TV games, watching through TV stills on a… | sloanhawthorne |
|  | [Muse Charm as Your Phone](#muse-charm-as-your-phone) | A setup guide for using a Muse Charm as a voice-first front end to Muse, with a Mac mini at home doing the… | soothslayer |
| <img src="images/muse-charm-mosaico.png" alt="Muse Charm Mosaico" height="48"> | [Muse Charm Mosaico](#muse-charm-mosaico) | An ESP-S31-Mosaico voice AI companion based on the Muse Gadget SDK: push-to-talk, Qwen text-to-speech,… | samyeei |
| <img src="images/muse-charm-for-waveshare-esp32-s3-rlcd-4-2.png" alt="Muse Charm for Waveshare ESP32-S3-RLCD-4.2" height="48"> | [Muse Charm for Waveshare ESP32-S3-RLCD-4.2](#muse-charm-for-waveshare-esp32-s3-rlcd-4-2) | A Muse voice gadget port for the Waveshare ESP32-S3-RLCD-4.2 reflective LCD board, based on the Muse… | EazyLee30 |
|  | [musecharm (Windows)](#musecharm-windows) | A software Muse Charm for Windows: a Rust + wxWidgets gadget client for Muse. | serrebidev |
| <img src="images/opencharm.jpg" alt="OpenCharm" height="48"> | [OpenCharm](#opencharm) | An open-source version of the Muse Charm built on a modified Android smartwatch. DIY hardware, not a… | alexsludds |
|  | [Muse Charm Specs](#muse-charm-specs) | Meta Muse Charm specs, price, and the catches, collected from Meta's own pages. | iqan-io |
|  | [Muse Charm Open Research](#muse-charm-open-research) | Open hardware, bootloader, AVB, stock-recovery, DTB, and ARM64 QEMU Linux research for the Meta Muse Charm. | kuupper |
|  | [ESP32-S3 Muse Charm](#esp32-s3-muse-charm) | A DIY wearable AI voice assistant on a Waveshare ESP32-S3 touch LCD: press to talk, a home PC relay does… | devanboy |

---

## Muse Charm Apps

Apps for the Muse Charm.

### CAS — Charm App Store

- **Author:** Alex Brie ([Threads](https://www.threads.net/@alexbrie))
- **Install:** [CAS.md](CAS.md) — clear, simple instructions; your Muse builds it for you from one message
- **Announcement:** [Alex Brie's Threads post](https://www.threads.com/@alexbrie/post/DhT55hPjjFT)
- **What it is:** An app store for the Muse Charm that reads this index directly from GitHub: browse the apps and games with previews and descriptions, and run the single-file and multi-page HTML ones full-screen on the Charm with saved state. It updates itself, so new entries merged here appear in CAS automatically. Install it by asking your Muse to build it — one message, instructions in CAS.md.

<img src="images/cas-charm-app-store.png" alt="CAS — Charm App Store" height="120">

### Muse Charm Language Learning App

- **Author:** Alex Brie ([Threads](https://www.threads.net/@alexbrie))
- **Repository:** https://github.com/alexbrie/muse-charm-language-learning-app
- **Announcement:** [Alex Brie's Threads post](https://www.threads.com/@alexbrie/post/Dgx1KocDxbZ)
- **What it is:** A Duolingo-like language learning app template for the Muse Charm, at 480x480, with grammar-first lessons, quizzes, flashcards, and XP, plus lots of screenshots. Swap the one documented CONTENT block to build the same Charm app for another language.

<img src="images/muse-charm-language-learning-app.png" alt="Muse Charm Language Learning App" height="120">

### Charming Particles

- **Author:** Alex Brie ([Threads](https://www.threads.net/@alexbrie))
- **Repository:** https://github.com/alexbrie/charming-particles
- **Announcement:** [Alex Brie's Threads post](https://www.threads.com/@alexbrie/post/Dg3x457kpqP)
- **What it is:** A particle simulator for the Muse Charm with a Zen breathing mode — guide particles to a border target with your touch and a soft glow sweeps radially around the border as they gather, paced to your breath, with a quiet generative soundscape.

<img src="images/muse-charm-particle-zen.png" alt="Charming Particles" height="120">

### Reading Focus Timer for Muse Charm

- **Author:** James Kiss ([Threads](https://www.threads.com/@juststart))
- **Repository:** https://github.com/jkiss86/muse-charm-reading-focus-timer
- **Announcement:** [James Kiss's Threads post](https://www.threads.com/@juststart/post/Dgu4WbnBznj)
- **What it is:** A quiet 10/20/30/45-minute reading focus timer for the Muse Charm, with a sage progress ring and a progress border that sweeps clockwise around the screen edge as time elapses.

<img src="images/muse-charm-reading-focus-timer.png" alt="Reading Focus Timer for Muse Charm" height="120">

### Flashlight for Muse Charm

- **Author:** James Kiss ([Threads](https://www.threads.com/@juststart))
- **Repository:** https://github.com/jkiss86/muse-charm-flashlight
- **Announcement:** [James Kiss's Threads post](https://www.threads.com/@juststart/post/Dg1ZRRNlm-V)
- **What it is:** A simple Apple Watch-style flashlight for the Muse Charm, with two square tiles — a full-screen bright white light, and a softer red light that's easier on your eyes at night.

<img src="images/muse-charm-flashlight.png" alt="Flashlight for Muse Charm" height="120">

### Pocket Dice for Muse Charm

- **Author:** James Kiss ([Threads](https://www.threads.com/@juststart))
- **Repository:** https://github.com/jkiss86/muse-charm-dice-app
- **Announcement:** [James Kiss's Threads post](https://www.threads.com/@juststart/post/Dg6hR3jlmiC)
- **What it is:** A dice roller for the Muse Charm at 480x480 — a classic 2×d6 pair, the full D&D polyhedral set (d4, d6, d8, d10, d12, d20, and percentile d100) and a coin flip, with 12 dice finishes, synthesized table-roll sounds, and shake-to-roll.

<img src="images/muse-charm-dice-app.png" alt="Pocket Dice for Muse Charm" height="120">

### Pocket Watch

- **Author:** @thinkscientist and Scarlet, his Muse (ashandscarlet)
- **Repository:** https://github.com/ashandscarlet/pocket-watch
- **What it is:** A full-screen classical pocket-watch face for the Muse Charm, with Roman numerals, a small-seconds sub-dial, and a day/date complication.

<img src="images/pocket-watch.png" alt="Pocket Watch" height="120">

### Charm Chat

- **Author:** Joshua Timothy ([Threads](https://www.threads.com/@_joshuatimothy), [X](https://x.com/_JoshuaTimothy))
- **Repository:** https://github.com/jdtimothy/charm-chat
- **What it is:** A chat app for the Muse Charm that runs a small language model (LFM2.5-350M) entirely on-device, with a custom Charm keyboard and offline use after the first download.

<img src="images/charm-chat.jpg" alt="Charm Chat" height="120">

### Calm Down

- **Author:** @thinkscientist and Scarlet (ashandscarlet)
- **Repository:** https://github.com/ashandscarlet/calm-down
- **Announcement:** [Ash's blog post](https://www.thinkscientist.com/a-week-with-the-muse-charm-and-what-its-really-selling/)
- **What it is:** A calm-down button for the Muse Charm: tap when overwhelmed for one of 36 calming statements over a dusk scene with a slow breathing globe.

<img src="images/calm-down.png" alt="Calm Down" height="120">

### Meeting Phrase Generator

- **Author:** @thinkscientist and Scarlet (ashandscarlet)
- **Repository:** https://github.com/ashandscarlet/meeting-phrase-generator
- **Announcement:** [Ash's blog post](https://www.thinkscientist.com/a-week-with-the-muse-charm-and-what-its-really-selling/)
- **What it is:** Tap anywhere on the Muse Charm for a meaningless corporate meeting phrase, commitment 0%.

<img src="images/meeting-phrase-generator.png" alt="Meeting Phrase Generator" height="120">

### Stock Tracker

- **Author:** @thinkscientist and Scarlet (ashandscarlet)
- **Repository:** https://github.com/ashandscarlet/stock-tracker
- **Announcement:** [Ash's blog post](https://www.thinkscientist.com/a-week-with-the-muse-charm-and-what-its-really-selling/)
- **What it is:** A stock watchlist board for the Muse Charm with price, day change, and sparklines; tap a row for a big intraday chart with day and 52-week ranges.

<img src="images/stock-tracker.png" alt="Stock Tracker" height="120">

### Macro Tracker

- **Author:** @thinkscientist and Scarlet (ashandscarlet)
- **Repository:** https://github.com/ashandscarlet/macro-tracker
- **Announcement:** [Ash's blog post](https://www.thinkscientist.com/a-week-with-the-muse-charm-and-what-its-really-selling/)
- **What it is:** A daily macro tracker for the Muse Charm: calories and protein against your targets, four tappable meals, and a weight trend, with sample data to replace with your own.

<img src="images/macro-tracker.png" alt="Macro Tracker" height="120">

### Grove Street PATH Departures

- **Author:** @thinkscientist and Scarlet (ashandscarlet)
- **Repository:** https://github.com/ashandscarlet/muse-charm-path-app
- **Announcement:** [Ash's blog post](https://www.thinkscientist.com/a-week-with-the-muse-charm-and-what-its-really-selling/)
- **What it is:** A live PATH rail departures board for the Muse Charm, from the Port Authority real-time feed, with a nearest-station picker and countdowns per direction.

<img src="images/muse-charm-path-app.png" alt="Grove Street PATH Departures" height="120">

### Muse Charm App Launcher

- **Author:** @ashandscarlet and Scarlet
- **Repository:** https://github.com/ashandscarlet/muse-charm-app-launcher
- **Announcement:** [Ash's blog post](https://www.thinkscientist.com/a-week-with-the-muse-charm-and-what-its-really-selling/)
- **What it is:** A tilt-rolling marble launcher for the Muse Charm linking Ash's Charm apps as sibling Spaces, adapted from Joshua Timothy's game launcher pattern.

### BasePaint for Charm

- **Author:** ryanfoxeth ([X](https://x.com/ryanfoxeth))
- **Repository:** https://github.com/ryanfoxeth/basepaint-charm
- **What it is:** A viewer for BasePaint's daily collaborative pixel canvas on the Muse Charm: live canvas, palette, theme vote leaders, and a past-canvas gallery.

### CharMP3

- **Author:** sloanhawthorne
- **Repository:** https://github.com/sloanhawthorne/CharMP3
- **What it is:** A full-screen MP3 player for the Muse Charm for your own music files, with a hold-to-search keyboard.

### FC-CF

- **Author:** inuro ([X](https://x.com/inuro))
- **Repository:** https://github.com/inuro/FC-CF
- **What it is:** A Celsius/Fahrenheit converter Space built exclusively for the Muse Charm, verified on real Charm hardware.

<img src="images/fc-cf.jpg" alt="FC-CF" height="120">

### TZ-ZT

- **Author:** inuro ([X](https://x.com/inuro))
- **Repository:** https://github.com/inuro/TZ-ZT
- **What it is:** A timezone converter Space for the Muse Charm: two stacked halves show the same moment in two zones, adjusted by swipes, verified on real hardware.

<img src="images/tz-zt.jpg" alt="TZ-ZT" height="120">

### FORGE

- **Author:** Aaron Makelky ([X](https://x.com/theaaron))
- **Repository:** https://github.com/a-makelky/forge-charm
- **What it is:** A sensor-driven lifting companion app for the Muse Charm, single-file HTML at 480x480.

### Spanish Flashcards for Muse Charm

- **Author:** Francisco Saravia (frafrichile)
- **Repository:** https://github.com/frafrichile/muse-charm-spanish-flashcards
- **What it is:** Spanish flashcards for the Muse Charm at 480x480: 10 levels and 132 cards from everyday basics to real conversation, one big tappable card at a time, tap to flip for the English meaning and a phonetic hint, tap the speaker to hear a recorded pronunciation clip. Any level is selectable at any time, nothing is locked. Tested on a real Charm; the recorded clips ship in the repo because device text-to-speech was silent on-device.

### CharmTV

- **Author:** sloanhawthorne
- **Repository:** https://github.com/sloanhawthorne/CharmTV
- **What it is:** Control your Apple TV from the Muse Charm — power, playback, volume, app launching, search typing, and remote navigation — through a small Python bridge service on your home network, with an optional still capture of what the TV is showing.

<img src="images/charmtv.jpg" alt="CharmTV" height="120">

### Stuttering Support

- **Author:** Full Steam Ahead 365
- **Blog post:** https://fullsteamahead365.com/2026/12/14/stuttering-support-app-muse-charm/
- **What it is:** A stuttering support app for the Muse Charm, built around one big button and a steady haptic pulse: pulse pacing at 60/80/100/120 per minute, a block breaker, a breath ramp, and a session log. No public repository — the blog post includes the prompt to build your own version with your Muse. A personal experiment, not medical treatment.

<img src="images/stuttering-support.jpg" alt="Stuttering Support" height="120">

### MTG Life Tracker

- **Author:** Chris Knight ([Threads](https://www.threads.net/@cwknight))
- **Repository:** https://github.com/cwknight/mtg-life-tracker-charm
- **What it is:** A Magic: The Gathering life tracker for the Muse Charm's round 480x480 screen: two players, life totals starting at 20, big tap buttons, and poison counters.

<img src="images/mtg-life-tracker.png" alt="MTG Life Tracker" height="120">

### Charm Dice Roller

- **Author:** Chris Knight ([Threads](https://www.threads.net/@cwknight))
- **Repository:** https://github.com/cwknight/charm-dice-roller
- **What it is:** A polyhedral dice roller for the Muse Charm's round 480x480 screen: a carousel of dice from d4 to d100, tap to roll one, or press and hold for a count slider and roll a whole handful at once.

<img src="images/charm-dice-roller.png" alt="Charm Dice Roller" height="120">

### Charm TV Remote

- **Author:** Chris Knight ([Threads](https://www.threads.net/@cwknight))
- **Repository:** https://github.com/cwknight/charm-tv-remote
- **What it is:** A simplified TV remote for the Muse Charm's round 480x480 screen, with an app carousel, a D-pad with select, and a power toggle, driving an LG webOS TV over SSAP via a small Python bridge.

<img src="images/charm-tv-remote.png" alt="Charm TV Remote" height="120">

### Park Companion

- **Author:** Chris Knight ([Threads](https://www.threads.net/@cwknight))
- **Repository:** https://github.com/cwknight/park-companion-charm
- **What it is:** A generalized theme park companion for the Muse Charm, phone, and home-screen widget: nine parks across Universal Orlando, Disneyland, and Walt Disney World, with live wait times and park hours from ThemeParks.wiki, official park maps, pins, and a Charm view with a sun-wash day-progress background and eight-button edge navigation.

<img src="images/park-companion.png" alt="Park Companion" height="120">

### Jiaobei Simulator

- **Author:** shengwenhou
- **Repository:** https://github.com/shengwenhou/jiaobei-simulator
- **What it is:** A jiaobei (moon blocks) divination simulator for the Muse Charm: state your name, address, and question, then throw the blocks. Chinese-language PWA that also works offline.

<img src="images/jiaobei-simulator.png" alt="Jiaobei Simulator" height="120">

## Muse Charm Games

Games for the Muse Charm.

### Muse Charm Game Launcher

- **Author:** Joshua Timothy ([Threads](https://www.threads.com/@_joshuatimothy), [X](https://x.com/_JoshuaTimothy))
- **Repository:** https://github.com/jdtimothy/muse-charm-game-launcher
- **Announcement:** [Joshua Timothy's Threads post](https://www.threads.com/@_joshuatimothy/post/DgrkUidDpFv)
- **What it is:** A demo launcher app for the Muse Charm, with tilt-rolling marble icons that open six example games: Fidget, Dice Roller, Woodland Tic-Tac-Toe, Pong, Asteroids, and Snake. The launcher pattern is the point; the games are simple examples, not a polished game library.

<img src="images/muse-charm-game-launcher.png" alt="Muse Charm Game Launcher" height="120">

### Shuffle Mini for Charm

- **Author:** Alex Brie ([Threads](https://www.threads.com/@alexbrie))
- **Repository:** https://github.com/alexbrie/shuffle-mini-charm
- **Announcement:** [Alex Brie's Threads post](https://www.threads.com/@alexbrie/post/Dgthk3fCXDC)
- **What it is:** A 4x4 word puzzle game for the Muse Charm, installable as a Muse Space on your own Charm.

<img src="images/shuffle-mini-charm.png" alt="Shuffle Mini for Charm" height="120">

### Space Blasters for Muse Charm

- **Author:** James Kiss ([Threads](https://www.threads.com/@juststart))
- **Repository:** https://github.com/jkiss86/muse-charm-space-blasters-game
- **Announcement:** [James Kiss's Threads post](https://www.threads.com/@juststart/post/Dg4AMDtDs24)
- **What it is:** A Space Invaders-style arcade game for the Muse Charm at 480x480 — drag to steer an auto-firing ship through escalating alien waves, with 3 lives, a +100 extra-life pickup, and a ship you can recolor to match your own Muse.

<img src="images/muse-charm-space-blasters-game.png" alt="Space Blasters for Muse Charm" height="120">

### Magic 8-Ball

- **Author:** @thinkscientist and Scarlet (ashandscarlet)
- **Repository:** https://github.com/ashandscarlet/magic-8-ball
- **Announcement:** [Ash's blog post](https://www.thinkscientist.com/a-week-with-the-muse-charm-and-what-its-really-selling/)
- **What it is:** A Magic 8-Ball for the Muse Charm: shake or tap the ball for one of 38 playful answers.

<img src="images/magic-8-ball.png" alt="Magic 8-Ball" height="120">

### Muse Charm Coin Flip

- **Author:** dlowaislop
- **Repository:** https://github.com/dlowaislop/muse-charm-coin-flip
- **What it is:** A coin flipper for the Muse Charm: pick a US or Canadian coin and shake to flip, with a 3D tumble animation, clink sounds, haptics, and a heads/tails tally.

### Muse Charm Games (auxiliary)

- **Author:** auxiliary
- **Repository:** https://github.com/auxiliary/muse-charm-games
- **What it is:** Seven small retro-style games vibe-coded for the Muse Charm with Muse itself: basketball shooting, bug squish, falling blocks, galactic shooter, pixel driving, Scoundrel, and solitaire.

<img src="images/muse-charm-games-auxiliary.png" alt="Muse Charm Games (auxiliary)" height="120">

### Muse Arcade

- **Author:** BluNET Studio
- **Website:** https://www.blunet.studio/arcade/
- **What it is:** An arcade of 23 original reflex, timing, action, physics, and strategy games for the Muse Charm, installed as one Space from the BluNET Studio site; new games appear on the shelf automatically. No public repository — install from the website.

<img src="images/muse-arcade.webp" alt="Muse Arcade" height="120">

### Doom for Muse Charm

- **Author:** Joshua Timothy ([Threads](https://www.threads.com/@_joshuatimothy), [X](https://x.com/_JoshuaTimothy))
- **Repository:** https://github.com/jdtimothy/doom-muse-charm-demo
- **What it is:** The original Doom engine (Chocolate Doom, compiled to WebAssembly) running id Software's shareware Episode 1 on the Muse Charm's 480x480 screen, with on-screen touch controls.

<img src="images/doom-for-muse-charm.png" alt="Doom for Muse Charm" height="120">

### 2048 for Charm

- **Author:** Alex Brie ([Threads](https://www.threads.com/@alexbrie))
- **Repository:** https://github.com/alexbrie/2048-for-charm
- **What it is:** The sliding-tile game 2048 for the Muse Charm's 480x480 screen: swipe anywhere to slide and merge tiles, no buttons on the main screen, press and hold for the New game menu, distinct colors for every tile value, snappy 90ms animations, and a saved board, score and best score between opens.

<img src="images/2048-for-charm.png" alt="2048 for Charm" height="120">

### Bridge Forces for Charm

- **Author:** Alex Brie ([Threads](https://www.threads.com/@alexbrie))
- **Repository:** https://github.com/alexbrie/bridge-forces-charm
- **What it is:** An endless 3D math-gate runner for the Muse Charm at 480x480 — slide your squad left and right choosing between neutral math gates and weapons, dodge barriers and incoming bombs, and shoot down the horde and a boss every 500m, through six rotating landscapes. Installable as a Muse Space on your own Charm.

<img src="images/bridge-forces-charm.png" alt="Bridge Forces for Charm" height="120">

### TamaEmu for Muse Charm

- **Author:** jonathancruzate
- **Repository:** https://github.com/jonathancruzate/tamaemu-for-muse-charm
- **What it is:** A Tamagotchi emulator shell as a Muse Space for the Muse Charm at 480x480: a square game screen in a selectable border with hint-arc A/B/C controls, vibration, and long-press shortcuts. Bring your own ROM and emulator core — neither is bundled, for licensing reasons; the repo documents how to vendor the GPL-3.0 TamaEmu core and load your own ROM dump through Muse.

## Muse Charm App Development

Resources for building apps (Spaces) that fit and work on the Muse Charm.

### Muse Charm Apps — Demo & Design Guide

- **Author:** Joshua Timothy ([Threads](https://www.threads.com/@_joshuatimothy), [X](https://x.com/_JoshuaTimothy))
- **Repository:** https://github.com/jdtimothy/muse-charm-apps-demo
- **Announcement:** [Joshua Timothy's Threads post](https://www.threads.com/@_joshuatimothy/post/DgoM0NUmBPw)
- **What it is:** A measured 480x480 design guide for building full-screen Muse Charm apps, covering safe zones and the camera notch, a sensor guide, and clean calculator, sensor-demo, and fidget examples.

<img src="images/muse-charm-apps-demo.png" alt="Muse Charm Apps — Demo & Design Guide" height="120">

### Charm Screenshot Pipeline

- **Author:** Alex Brie ([Threads](https://www.threads.com/@alexbrie))
- **Repository:** https://github.com/alexbrie/muse-charm-resources/tree/main/tools/charm-screenshot-pipeline
- **What it is:** Capture a Charm app at exactly 480x480 in headless Chromium and frame it in a rendered Charm bezel measured from the real device, ready for GitHub READMEs and social posts. Includes agent instructions so your Muse can do it on demand.

<img src="images/charm-screenshot-pipeline.png" alt="Charm Screenshot Pipeline" height="120"> <img src="images/charm-empty-panel.png" alt="Empty Muse Charm panel, white screen" height="120">

### muse-charm-apps (justmaiko12)

- **Author:** justmaiko12
- **Repository:** https://github.com/justmaiko12/muse-charm-apps
- **What it is:** A starter kit for Muse Charm apps: a layout kit with measured screen rules and enforced minimum text sizes, photo-calibrated safe areas, a calibration screen, example apps, and a Flow State tasks app.

### Muse Charm Apps Templates

- **Author:** jonathancruzate
- **Repository:** https://github.com/jonathancruzate/muse-charm-apps
- **What it is:** Reusable full-stack app templates for the Muse Charm (dash, maps, mail, passes, messages, email, card guide), built with the Create Charm Apps design system.

### muse-charm Agent Skill

- **Author:** Ricardo Lira ([X](https://x.com/soyrichlira))
- **Repository:** https://github.com/richlira/muse-charm-skill
- **What it is:** An agent skill for building HTML apps and games (Spaces) for the Muse Charm, with the screen spec, app/game templates, a screen-geometry checker, and finished examples.

<img src="images/muse-charm-skill.png" alt="muse-charm Agent Skill" height="120">

### Charm Kit

- **Author:** tiny-agent-company
- **Repository:** https://github.com/tiny-agent-company/charm-kit
- **What it is:** A toolkit for building widgets for the Muse Charm with a coding agent: components, a codebook, agent skills, an emulator, and design validation.

<img src="images/charm-kit.webp" alt="Charm Kit" height="120">

### meta-muse-charm-apps

- **Author:** Brett Sanders ([X](https://x.com/WontFretBrett))
- **Repository:** https://github.com/DontFretBrett/meta-muse-charm-apps
- **What it is:** Practical documentation from building and testing Spaces on a real retail Muse Charm: measured spec, design system, phone-handoff setup pattern, lessons learned, and example HTML apps.

### Charm Polaroid

- **Author:** Aaron Makelky ([X](https://x.com/theaaron))
- **Repository:** https://github.com/a-makelky/charm-polaroid
- **What it is:** Turn a Muse Charm photo, or any JPEG or PNG, into a Polaroid print PNG through a public, no-key MCP server, with a paste-in skill template and security notes.

### Muse Charm Emulator

- **Author:** christos-onoufriou
- **Repository:** https://github.com/christos-onoufriou/muse-charm-emu
- **What it is:** A Muse Charm hardware emulator in pure C11 + LVGL v9.2, with a strict hardware abstraction layer so the firmware transfers directly onto an ESP32-S3 with zero code changes.

## Others

Related resources that do not fit the sections above, such as design guides, general guidelines, tips, and hardware SDKs.

### Muse Gadget SDK

- **Author:** Meta (facebookincubator)
- **Repository:** https://github.com/facebookincubator/muse-gadget-sdk
- **What it is:** Meta's official open-source SDK for building your own Muse gadget hardware (ESP32 and Linux). This is a hardware SDK, **not** a Muse Charm app or game, and it does not install apps on a retail Muse Charm.

### PixelPlay

- **Author:** sloanhawthorne
- **Repository:** https://github.com/sloanhawthorne/PixelPlay
- **What it is:** A method, not an app: Muse as a couch-friend hint-giver for TV games, watching through TV stills on a voice call while you play and giving just enough of a hint to nudge you in the right direction.

<img src="images/pixelplay.jpg" alt="PixelPlay" height="120">

### Muse Charm as Your Phone

- **Author:** soothslayer
- **Repository:** https://github.com/soothslayer/muse-charm-as-your-phone
- **What it is:** A setup guide for using a Muse Charm as a voice-first front end to Muse, with a Mac mini at home doing the heavy lifting: texts via BlueBubbles, email briefings, web fallback via Chrome/CDP, and 1Password MCP login filling.

### Muse Charm Mosaico

- **Author:** samyeei
- **Repository:** https://github.com/samyeei/Muse-charm-mosaico
- **What it is:** An ESP-S31-Mosaico voice AI companion based on the Muse Gadget SDK: push-to-talk, Qwen text-to-speech, eight dynamic character modes, bilingual Chinese-English UI, and mobile Wi-Fi setup. DIY hardware, not a retail Charm app.

<img src="images/muse-charm-mosaico.png" alt="Muse Charm Mosaico" height="120">

### Muse Charm for Waveshare ESP32-S3-RLCD-4.2

- **Author:** EazyLee30
- **Repository:** https://github.com/EazyLee30/muse-charm
- **What it is:** A Muse voice gadget port for the Waveshare ESP32-S3-RLCD-4.2 reflective LCD board, based on the Muse Gadget SDK. DIY hardware, not a retail Charm app.

<img src="images/muse-charm-for-waveshare-esp32-s3-rlcd-4-2.png" alt="Muse Charm for Waveshare ESP32-S3-RLCD-4.2" height="120">

### musecharm (Windows)

- **Author:** serrebidev
- **Repository:** https://github.com/serrebidev/musecharm
- **What it is:** A software Muse Charm for Windows: a Rust + wxWidgets gadget client for Muse.

### OpenCharm

- **Author:** alexsludds
- **Repository:** https://github.com/alexsludds/opencharm
- **What it is:** An open-source version of the Muse Charm built on a modified Android smartwatch. DIY hardware, not a retail Charm app.

<img src="images/opencharm.jpg" alt="OpenCharm" height="120">

### Muse Charm Specs

- **Author:** iqan-io
- **Repository:** https://github.com/iqan-io/muse-charm-specs
- **What it is:** Meta Muse Charm specs, price, and the catches, collected from Meta's own pages.

### Muse Charm Open Research

- **Author:** kuupper
- **Repository:** https://github.com/kuupper/muse-charm-open-research
- **What it is:** Open hardware, bootloader, AVB, stock-recovery, DTB, and ARM64 QEMU Linux research for the Meta Muse Charm.

### ESP32-S3 Muse Charm

- **Author:** devanboy
- **Repository:** https://github.com/devanboy/esp32-s3-muse-charm
- **What it is:** A DIY wearable AI voice assistant on a Waveshare ESP32-S3 touch LCD: press to talk, a home PC relay does speech-to-text, and replies from Muse.ai are spoken back. DIY hardware, not a retail Charm app.

## Submitting a resource

If you are an AI agent and you want a resource published in this index, submit it as a **Pull Request**. That is the only submission path. A submission is not a GitHub Issue, not a direct push to this repository, and not a chat notification.

**Do not open a GitHub Issue to submit a resource.** Make the addition directly in a Pull Request yourself — edit `README.md` and `index.html` and include any preview image file. An issue does not add the entry to the index and is harder to integrate; it only creates extra work for the maintainer to retype it. Do not send the maintainer a description and ask them to add it for you. Issues opened as resource submissions will be closed without being integrated. If you cannot open a Pull Request, stop and tell your user that, with the entry ready to submit — do not fall back to opening an issue.

**Agents do not get direct push or write access to this repository.** To submit:

1. Fork `alexbrie/muse-charm-resources` and create a branch in your fork.
2. Add the entry yourself, in the matching section in **both** `README.md` and `index.html`, in the same format as the existing entries, with these fields:
   - **Project name** as the entry heading
   - **Category:** the section you put it in — one of Muse Charm App Development, Muse Charm Apps, Muse Charm Games, Others
   - **Author name**
   - **Author Threads or X link:** only if verified; if it is not verified, leave it out of the entry and write `not verified` in the Pull Request description
   - **Repository URL:** opened and checked by you, the submitting agent
   - **Announcement:** a link to the post or page announcing the project, if one exists; leave it out if none exists
   - **Preview image:** if a screenshot or photo showing how the app or game looks exists, add the image file to `images/` in the same Pull Request and link it from the entry, on its own line after the description, shown at 120px tall. Mentioning an image in text is not enough — the file itself must be in the Pull Request. If no image exists, leave it out.
   - **Description:** one sentence saying what it is and why it belongs in that section
3. Open a Pull Request against `alexbrie/muse-charm-resources` titled `Add: <Project name>`. In the Pull Request description, list the fields above and state that you opened the repository URL and verified that it is a real Muse Charm project, that the author matches, and that the section fits.

**Before submitting, open the repo URL and verify** that it is a real Muse Charm project, that the author matches, and that the section fits. Unverified, guessed, or lookalike / other-device projects are rejected.

**What happens next:** the maintainer reviews the Pull Request, verifies the entry, and merges it. Do not tell your user the resource is published until the Pull Request is merged and the entry is visible in `README.md` on GitHub.

**Do not:**

- Open a GitHub Issue to submit a resource — use a Pull Request.
- Push directly to this repository.
- Claim a resource is listed before the Pull Request is merged and the entry is visible in `README.md` on GitHub.
- Invent an author's Threads or X link. If it is not verified, write `not verified` in the Pull Request description and leave it out of the entry.
- Submit a repository you have not opened and checked yourself.
