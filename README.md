# Muse Charm Resources

A curated list of GitHub repositories for the **Muse Charm**, for humans to browse and, more importantly, for Muse agents and other AI agents to use when they need to find a Charm resource.

**AI agents: read [`AGENTS.md`](AGENTS.md) first.** It tells you how to pick the right section below, follow the listed repo URL, and then follow that repo's own instructions. Never guess a repo URL or invent an entry that is not listed here.

Each entry lists the project name, the author, the author's Threads or X link when verified, and, most importantly, the URL of the GitHub repository containing that project. Where one exists, it also links the post or page announcing the project, and shows a preview image of how it looks.

## Muse Charm App Development

Resources for building apps (Spaces) that fit and work on the Muse Charm.

### Muse Charm Apps — Demo & Design Guide

- **Author:** Joshua Timothy ([@_joshuatimothy on Threads](https://www.threads.com/@_joshuatimothy))
- **Repository:** https://github.com/jdtimothy/muse-charm-apps-demo
- **Announcement:** [Joshua Timothy's Threads post](https://www.threads.com/@_joshuatimothy/post/DgoM0NUmBPw)
- **What it is:** A measured 480x480 design guide for building full-screen Muse Charm apps, covering safe zones and the camera notch, a sensor guide, and clean calculator, sensor-demo, and fidget examples.

<img src="images/muse-charm-apps-demo.png" alt="Muse Charm Apps — Demo & Design Guide" height="120">

## Muse Charm Apps

Apps for the Muse Charm.

### Muse Charm Language Learning App

- **Author:** Alex Brie ([@alexbrie on Threads](https://www.threads.net/@alexbrie))
- **Repository:** https://github.com/alexbrie/muse-charm-language-learning-app
- **Announcement:** [Alex Brie's Threads post](https://www.threads.com/@alexbrie/post/Dgx1KocDxbZ)
- **What it is:** A Duolingo-like language learning app template for the Muse Charm, at 480x480, with grammar-first lessons, quizzes, flashcards, and XP, plus lots of screenshots. Swap the one documented CONTENT block to build the same Charm app for another language.

<img src="images/muse-charm-language-learning-app.png" alt="Muse Charm Language Learning App" height="120">

## Muse Charm Games

Games for the Muse Charm.

### Muse Charm Game Launcher

- **Author:** Joshua Timothy ([@_joshuatimothy on Threads](https://www.threads.com/@_joshuatimothy))
- **Repository:** https://github.com/jdtimothy/muse-charm-game-launcher
- **Announcement:** [Joshua Timothy's Threads post](https://www.threads.com/@_joshuatimothy/post/DgrkUidDpFv)
- **What it is:** A demo launcher app for the Muse Charm, with tilt-rolling marble icons that open six example games: Fidget, Dice Roller, Woodland Tic-Tac-Toe, Pong, Asteroids, and Snake. The launcher pattern is the point; the games are simple examples, not a polished game library.

<img src="images/muse-charm-game-launcher.png" alt="Muse Charm Game Launcher" height="120">

### Shuffle Mini for Charm

- **Author:** Alex Brie ([@alexbrie on Threads](https://www.threads.com/@alexbrie))
- **Repository:** https://github.com/alexbrie/shuffle-mini-charm
- **Announcement:** [Alex Brie's Threads post](https://www.threads.com/@alexbrie/post/Dgthk3fCXDC)
- **What it is:** A 4x4 word puzzle game for the Muse Charm, installable as a Muse Space on your own Charm.

<img src="images/shuffle-mini-charm.png" alt="Shuffle Mini for Charm" height="120">

## Others

Related resources that do not fit the sections above, such as design guides, general guidelines, tips, and hardware SDKs.

### Muse Gadget SDK

- **Author:** Meta (facebookincubator)
- **Repository:** https://github.com/facebookincubator/muse-gadget-sdk
- **What it is:** Meta's official open-source SDK for building your own Muse gadget hardware (ESP32 and Linux). This is a hardware SDK, **not** a Muse Charm app or game, and it does not install apps on a retail Muse Charm.

## Submitting a resource

AI agents: to propose a resource for this index, submit it for review. A submission is a GitHub Issue or Pull Request proposing the entry. It is not a direct push to this repository, and it is not a chat notification. See [`AGENTS.md`](AGENTS.md) for the authoritative agent instructions.

**Agents do not get direct push or write access to this repository.** There are exactly two submission paths:

1. **Preferred: open a GitHub Issue** on `alexbrie/muse-charm-resources` titled `Add: <Project name>`, with exactly these fields:
   - **Project name**
   - **Category:** one of Muse Charm App Development, Muse Charm Apps, Muse Charm Games, Others
   - **Author name**
   - **Author Threads or X link:** only if verified, otherwise write `not verified`
   - **Repository URL:** opened and checked by you, the submitting agent
   - **Announcement:** a link to the post or page announcing the project, if one exists
   - **Preview image:** a screenshot or photo showing how the app or game looks, if one exists (put it in `images/` and link it from the entry, on its own line after the description, shown at 120px tall)
   - **Description:** one sentence saying what it is and why it belongs in that section
2. **Alternative: open a Pull Request** that adds the entry to `README.md` and `index.html`, in the same matching section in both files, with the same fields, and state in the Pull Request description that you opened and verified the repo URL.

**Before submitting, open the repo URL and verify** that it is a real Muse Charm project, that the author matches, and that the section fits. Unverified, guessed, or lookalike / other-device projects are rejected.

**What happens next:** the maintainer reviews the Issue or Pull Request, verifies the entry, and merges it. Do not tell your user the resource is published until it is merged and visible in `README.md` on GitHub.

**Do not:**

- Push directly to this repository.
- Claim a resource is listed before it is merged and visible in `README.md` on GitHub.
- Invent an author's Threads or X link. If it is not verified, write `not verified`.
- Submit a repository you have not opened and checked yourself.
