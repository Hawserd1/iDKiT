# iDK

**iDK — I don't know** is a small family of static docs: collections of linked documents found on the web, mostly Wikipedia, organized for browsing (not a personal learning site). Each doc organizes a field into a searchable table of subfield cells with linked topics and short hover/focus definitions.

## Docs

- [`about.html`](about.html) — what iDK is, its sources, and AI-use disclosure.
- [`index.html`](index.html) — the main page; its cells link to each doc.
- [`iDKiT.html`](iDKiT.html) — **I Don't Know Information Technology**: computer science subfields and essential topics, based on the [Outline of computer science](https://en.wikipedia.org/wiki/Outline_of_computer_science).
- [`iDKM.html`](iDKM.html) — **I Don't Know Mathematics**: mathematics and logic, from arithmetic and algebra to calculus, probability, and proof, based on Wikipedia's [Outline of mathematics](https://en.wikipedia.org/wiki/Outline_of_mathematics) and the [outlines of mathematics and logic](https://en.wikipedia.org/wiki/Category:Outlines_of_mathematics_and_logic).
- [`iDKmL.html`](iDKmL.html) — **I Don't Know Mathematics and Logic**: a doc that follows all 45 pages of Wikipedia's [Outlines of mathematics and logic](https://en.wikipedia.org/wiki/Category:Outlines_of_mathematics_and_logic) category, grouped by subject (algebra, geometry, topology, analysis, discrete mathematics, logic, probability).

## Features

- Responsive, GitHub Docs-inspired layout with a warm beige and red, orange, and yellow palette.
- Subfield cells with linked topics and short hover/focus definitions.
- Search across topic names and definitions on every page.
- Glossary included in the subfield table.
- AI-use disclaimer in the footer.

## Project files

- `index.html` — main page linking to the docs.
- `iDKiT.html` — information technology doc.
- `iDKM.html` — mathematics doc.
- `iDKmL.html` — mathematics and logic doc, built from the Wikipedia outline category.
- `Extensions/iDKiT/` — extension pages (e₁ to e₉; there is no e₇ since it was merged into e₁) opened from the small e icons next to cell headings. Each is a navigation cell of related topics.
- `theme.js` — light/dark toggle, remembered across pages (shared).
- `styles.css` — layout, colors, responsive behavior, and hover definitions (shared).
- `script.js` — topic search and mobile navigation (shared).

The site has no build step, backend, or package dependencies.
