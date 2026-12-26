# EU Incident Deadlines Tracker

A static, client-side incident deadline timeline. No build step, backend, cookies, or analytics are used.

## Run locally

Open `index.html` in a browser, or serve this directory with any static file server. `rules.json.js` holds the milestone and sector reference data, `deadlines.js` calculates the deadlines in Europe/Madrid time, `app.js` renders the page, and `styles.css` holds the design (the colour palette is at the top). The Figtree font is bundled in `assets/` under the SIL Open Font License, so the page makes no third-party requests.

## Test

Run `node --test` (Node 20 or later, no dependencies).

## Scope and review

This is an informational prototype based on the v0.1 PRD. It is not legal advice. Applicability, reporting triggers, national implementation, and authority routing must be reviewed by qualified counsel before operational use. The NIS2 sector list is only a simplified filter. GDPR Article 34 is conditional. Deadlines are the legal maximums; most reports are due "without undue delay".

- Some clocks start when the previous report is sent. The app assumes each report goes out at its deadline, unless you turn on the DORA progress toggle and enter the actual times.
- Without a discovery time, deadlines counted in hours show a date only.
- DORA's weekend extension is calculated. Its bank holiday extension is not.
- AI Act Art. 73 covers high-risk systems, whose rules [Regulation (EU) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj) postponed to 2 December 2027 (Annex III) and 2 August 2028 (Annex I).
