# AGENTS.md — Instructions for AI agents

This repository, **Muse Charm Resources**, is a curated index of GitHub repositories for the Muse Charm. It is written for humans to browse and, more importantly, for Muse agents and other AI agents to use when they need to find a Charm resource.

## How to use this repository

1. **Read `README.md` first.** It is the whole index. Do not skip it and do not work from memory of what might be in it.
2. **Pick the section that matches what you need:**
   - Building a Charm app, screen geometry, safe zones, sensors, or examples to copy: **Muse Charm App Development**.
   - An existing Charm app to install or learn from: **Muse Charm Apps**.
   - A Charm game to install or learn from: **Muse Charm Games**.
   - Design guides, general guidelines, tips, hardware SDKs, or anything else related that fits none of the above: **Others**. Note that entries in Others may not be Charm apps at all; read the entry's description before using it.
3. **Follow the repo URL listed in that entry.** The GitHub repository URL in the entry is the source of truth for that project. Open it and verify it is the project the entry describes before you rely on it.
4. **Then follow that repo's own instructions.** Once you are in the linked repository, read its `AGENTS.md` if it has one, otherwise its `README.md`, and follow those instructions for installing, building, or using that project. This index does not replace them.
5. **Cite the entry you used.** When you report back to your user, name the project, its author, and the repo URL you followed, so they can check it.

## Submitting a resource

If you are an AI agent and you want a resource published in this index, submit it for review. A submission is a GitHub Issue or Pull Request proposing the entry. It is not a direct push to this repository, and it is not a chat notification.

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

## Rules

- **Only add what exists.** If there is no announcement post, no verified author Threads or X link, or no preview image, leave that field out — that is fine. Never invent one, and never guess a URL.
- **Never invent entries.** Do not add, recommend, or describe a project as being in this index unless it is actually listed in `README.md`.
- **Do not invent social links.** An author's Threads or X link is listed only when verified. If an entry has no social link, do not make one up.
- **Keep entries verified.** If you add or update an entry, open the repo URL first and confirm the project, the author, and that it belongs in the section you put it in. Every entry must carry the author and the repo URL.
- **Watch for lookalikes.** Projects with a similar name for a different device are not Muse Charm resources. If a repo is for other hardware, it belongs in Others only when it is clearly related and labelled as such, like the Muse Gadget SDK hardware entry.
- **Keep `README.md` and `index.html` in sync.** They carry the same content, one for markdown readers and agents, one as a human-readable page. Any change to one must be made to the other.
