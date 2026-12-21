# Lineal Champion

linealchampion.com. Owned by Scayla Ventures Ltd.

The site is static. A commit to `main` is the deploy; there is no other publish step.

- `index.html` the home page, and the template for every weight class page. `site.css` is the design, `site.js` the behaviour.
- `middleweight/`, `women/featherweight/` and so on: one page per weight class, plus `sitemap.xml`. Written by `node tools/pages.js .`; never edit them by hand. Run it after any change to `index.html`, `site.css`, `site.js` or `lineage.json`.
- `share/` pictures shown when a link is posted, and `icon*`. Drawn by `tools/art.js`, except the home page card `share/og-card.png`, which is supplied by Design. They name the weight class, not the champion, so a title change does not affect them.
- `lineage.json` every reign and break, one per line.
  Open vacancies also carry `belts` (current holder of each belt, empty if vacant) and an optional `now` line.
- `next.json` upcoming lineal title fights and the "records checked to" date. One entry per fight: `date`, `venue` (with city), `d` (weight class code), `red` (the lineal champion), `blue` (the challenger), `note` (one or two sentences on what is at stake). Add `"vacant":true` when the winner would fill an open title; then both are contenders. List only fights with an announced date and two independent sources. Past fights hide themselves.
- `daily.json` the Daily Five. Never change today's or past days.
- `disputes.json` where the record-keepers disagree.
- `tools/check.js` (which also checks the weight class pages) and `tools/daily.js` run on every change and must report zero problems.

**Rule:** a records change is proposed as a pull request. It is merged only after the owner approves it.
