# Lineal Champion

linealchampion.com. Owned by Scayla Ventures Ltd.

The site is static. A commit to `main` is the deploy; there is no other publish step.

- `index.html` page and design. Not touched by record updates.
- `lineage.json` every reign and break, one per line.
  Open vacancies also carry `belts` (current holder of each belt, empty if vacant) and an optional `now` line.
- `next.json` upcoming lineal title fights and the "records checked to" date.
- `daily.json` the Daily Five. Never change today's or past days.
- `disputes.json` where the record-keepers disagree.
- `tools/check.js`, `tools/daily.js` run on every change and must report zero problems.

**Rule:** a records change is proposed as a pull request. It is merged only after the owner approves it.
