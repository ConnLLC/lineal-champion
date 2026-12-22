# Lineal Champion: handover

Public site at linealchampion.com, owned by Scayla Ventures Ltd. Static files on GitHub Pages; a commit to `main` is the deploy. This repository is public, so keep anything private out of it.

## First job
The site grew through many quick design rounds. The CSS and JS now have their own files (`site.css`, `site.js`), but names are terse and there are no browser tests. Name things properly and add tests, with no visible change. Compare screenshots before and after at 320, 360, 390, 520, 700, 820, 1320 and 1440 px, dark and light.

## Locked design decisions
- Logo: the LINEAL CHAMPION lettering only (`text-dark.png`, `text-light.png`), with a small TM above the last L. No chain, belts, compact version or redrawn lettering.
- "The Vault": black ground, gold accents, ivory light mode. Dark is the default.
- Type: Sofia Sans Extra Condensed for names and headings, Sofia Sans for text. No slab or rounded faces.
- The draggable belt, one plate style per era, torn gaps for vacancies. Plates and gaps both open a pop-up.
- One weight class picker. Above it: "The Man who beat the Man." (Men) or "The Woman who beat the Woman." (Women), then "Pick your weight class, or Search by Name", always on one line, where "Search by Name" is the button that starts the fighter search; Men and Women side by side. The picker and its line are centred in the header gap, or on the page when the picker has its own row. The chosen class is centred in the picker box (the open list stays left-aligned). The picker is only slightly wider than the longest class name (Junior Featherweight) and the menu opens above it.
- Fighter search: "Search by Name" turns the picker box into a search field, and so does typing a letter. The owner does not want the header any taller. It covers every weight class, men and women, ignores accents, and opens the fighter's card. The box in the lineage section searches that weight class only.
- Next title fights: a gold fight poster with rays behind the plate. Weight class on top, then a belt strap edge to edge with the countdown inside the plate (the owner likes this part; do not change it), then date, venue and stakes, all centred. One slide per fight. Arrows and the "1 of 2" counter show only when there is more than one; a single fight has no carousel.
- Share images, weight class pages: the lettering, a belt strap with the weight class, and the champion's plate with the year the line began. Home page: `share/og-card.png`, the owner's approved card from Design (lettering, gold rule, tagline, laurels, double border; no web address, since X adds its own). Replace it only with a new file from Design, under a new file name so X drops its stored copy. Tab icon: the plate, simplified.
- No fighter photos or likenesses.
- New features should look like part of the design, not bolted on.

## Rules of the line
The public version is on the page under "How the line is kept". In short: titles change hands in the ring; leaving opens a dated break; the two best available close one; a bad decision still counts; a women's line starts, and restarts after a break, when one woman holds all four major belts. Where record-keepers split, the page says so. Judgment calls go to the owner.

## Data
See README.md for the files. After any change run `node tools/pages.js .` (rewrites the weight class pages), then `node tools/check.js .` and `node tools/daily.js . check`; both must report zero problems. Never edit the weight class pages by hand. Never change today's or past Daily Five days.

## Records updates
A scheduled weekly check drafts changes as a pull request. Nothing is merged until the owner says yes. Do not merge a records pull request on your own.

## Writing
Canadian spelling, capital B in Boxing, short plain sentences. No private health matters, pregnancy or addiction. Use our own words, never a source's.

## To do
1. Tidy the code (above).
2. Wording: all written notes were compared with Wikipedia's pages for every champion and opponent on 15 December 2026, and every run of seven or more shared words was reworded. BoxRec and magazine articles have not been compared. New notes must be in our own words.
3. If the Daily Five ever carries a prize or sponsor, move the answers off the page; they are readable in `daily.json` today.
4. Independent check of fight results: about 190 of 617 men's reigns have been compared with BoxRec.

Boxing World is a separate site and belongs in its own repository.
