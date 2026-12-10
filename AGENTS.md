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

## Rules

- **Only add what exists.** If there is no announcement post, no verified author Threads or X link, or no preview image, leave that field out — that is fine. Never invent one, and never guess a URL.
- **Never invent entries.** Do not add, recommend, or describe a project as being in this index unless it is actually listed in `README.md`.
- **Do not invent social links.** An author's Threads or X link is listed only when verified. If an entry has no social link, do not make one up.
- **Keep entries verified.** If you add or update an entry, open the repo URL first and confirm the project, the author, and that it belongs in the section you put it in. Every entry must carry the author and the repo URL.
- **Watch for lookalikes.** Projects with a similar name for a different device are not Muse Charm resources. If a repo is for other hardware, it belongs in Others only when it is clearly related and labelled as such, like the Muse Gadget SDK hardware entry.
- **Keep `README.md` and `index.html` in sync.** They carry the same content, one for markdown readers and agents, one as a human-readable page. Any change to one must be made to the other.
