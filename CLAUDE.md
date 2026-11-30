# CLAUDE.md

Instructions for Claude Code sessions working in this repository.

## Git commits (always)

- Author and commit every change as **Dharmik Gohil <gohildharmik2020@gmail.com>**.
  Before the first commit in a session, run:
  ```bash
  git config user.name "Dharmik Gohil"
  git config user.email "gohildharmik2020@gmail.com"
  ```
- Never use Claude as author or committer.
- Never add Claude attribution anywhere: no `Co-Authored-By: Claude` trailer, no `Claude-Session:` link,
  no "Generated with Claude Code" line, in commit messages, PR titles or PR descriptions.
- Push directly to `main`. Do not open pull requests unless asked.

## Design and copy rules

The site is a specialty chemicals company (ChemAssure Global, Surat, India) that supplies customers
in India and international markets. Keep it looking like an established chemical manufacturer, not
an AI-generated template.

- No em dashes or en dashes in any text. Use commas, colons, full stops or brackets.
- No decorative accent lines: no coloured top/left borders on cards, no bars under headings,
  no timeline lines, no underline bars on nav items. Neutral grey dividers inside tables and lists are fine.
- No rows of identical icon cards. Prefer numbered steps, ruled lists, tables or text beside a photo.
- Sentence case for headings, buttons and labels. No uppercase letter-spaced labels.
- No gradient text, hover zoom or lift effects, glows, or hype words (seamless, unlock,
  supercharge, world-class, cutting-edge, etc.). No exclamation marks.
- Do not invent facts, numbers, certifications or testimonials.
- One primary call to action: "Request a sample" (links to `/contact`).
- Use the existing design tokens in `tailwind.config.js` and component classes in `src/index.css`
  (`btn-*`, `card`, `eyebrow`, `section-title`, `spec-row`), plus `PageHero` and `SectionHeading`.
