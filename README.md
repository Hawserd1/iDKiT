# iDK

**iDK** stands for *I don't know*. It is a small static website of linked documents found on the web, mostly [Wikipedia](https://www.wikipedia.org/), organized so that a field you know nothing about has a clear way in. It is a collection of documents, not a personal learning journal: nothing here is original research, and every topic links to its source.

Each doc is a searchable table of cells. A cell is a subfield, and each topic in it links to its source page. Hovering over or focusing a topic shows a short description.

## Docs

| File | Doc | Based on |
|---|---|---|
| [`index.html`](index.html) | **iDK**, the main page: links to every doc, plus a list of recommended sites | — |
| [`iDKiT.html`](iDKiT.html) | **I Don't Know Information Technology**: computer science from foundations to modern fields | [Outline of computer science](https://en.wikipedia.org/wiki/Outline_of_computer_science) |
| [`iDKM.html`](iDKM.html) | **I Don't Know Mathematics**: arithmetic, algebra, calculus, probability, and proof | [Outline of mathematics](https://en.wikipedia.org/wiki/Outline_of_mathematics) |
| [`iDKmL.html`](iDKmL.html) | **I Don't Know Mathematics and Logic**: all 45 pages of Wikipedia's outlines, grouped by subject | [Outlines of mathematics and logic](https://en.wikipedia.org/wiki/Category:Outlines_of_mathematics_and_logic) |
| [`iDKl.html`](iDKl.html) | **I Don't Know Linguistics**: sounds, words, sentences, meaning, and language in society | [Outline of linguistics](https://en.wikipedia.org/wiki/Outline_of_linguistics) |
| [`about.html`](about.html) | What iDK is, where its content comes from, and the AI-use disclosure | — |

## Extensions

Some iDKiT cells carry a small **e<sub>N</sub>** icon. It opens an extension page in [`Extensions/iDKiT/`](Extensions/iDKiT/): centered navigation boxes that go deeper into a topic, built from Wikipedia's navigation boxes and outlines. One extension can belong to several cells. On an extension page, click a cell's title to open or close it. Cells start closed, and searching opens the matches.

| Icon | Page | Topic |
|---|---|---|
| e<sub>1</sub> | `Software_and_programming_extension.html` | Program execution, how programs run, software development, data structures, and paradigms |
| e<sub>2</sub> | `Get_Started_extension.html` | Get started |
| e<sub>3</sub> | `Software_platforms_extension.html` | Core pieces, types, and operating systems |
| e<sub>4</sub> | `Networking_and_cryptography_extension.html` | Networking, cryptography, and security |
| e<sub>5</sub> | `Machine_learning_extension.html` | Machine learning |
| e<sub>6</sub> | `Databases_extension.html` | Databases and database management systems |
| e<sub>8</sub> | `Data_analysis_extension.html` | Data analysis and data visualization |
| e<sub>9</sub> | `Computer_professions_extension.html` | Professions and organizations |

There is no e<sub>7</sub>. It was merged into e<sub>1</sub>, and the numbering was kept.

## Features

- Responsive layout inspired by GitHub Docs, with a warm beige palette and red, orange, and yellow accents.
- Light and dark themes. Light is the default, and the choice is remembered across pages.
- Search on every doc page. It filters topics and hides cells with no match. Press `/` to jump to the search box.
- Hover or focus descriptions on topics, with a short delay so they don't flash.
- Collapsible cells on extension pages.
- A glossary cell in each doc.
- An AI-use disclaimer in every footer.

## Project files

- `index.html`, `iDKiT.html`, `iDKM.html`, `iDKmL.html`, `iDKl.html`, `about.html`: the pages.
- `Extensions/iDKiT/`: the extension pages.
- `styles.css`: layout, colors, themes, and responsive behavior (shared).
- `script.js`: search, the mobile menu, and collapsible extension cells (shared).
- `theme.js`: the light/dark toggle (shared, loaded in the `<head>` so the theme applies before the page paints).
- `images/`: images used by the pages.

There is no build step, backend, or package dependency. Everything is plain HTML, CSS, and JavaScript.

## Running it

Open `index.html` in a browser. To serve it locally instead, run this in the project folder and open <http://localhost:8000>:

```bash
python -m http.server 8000
```

## Adding a topic

Topics are plain HTML. Inside a doc, add a list item to a cell:

```html
<li><a class="topic-link" data-search="keywords for search" href="https://en.wikipedia.org/wiki/Example" target="_blank" rel="noreferrer">Example</a><p class="topic-description">A short description shown on hover.</p></li>
```

`data-search` holds extra words the search should match.

## Sources and credits

- Content is gathered from public pages, chiefly Wikipedia. Short descriptions are summaries, and they may be incomplete or out of date. Check important details against the linked sources. Wikipedia text is available under [CC BY-SA](https://creativecommons.org/licenses/by-sa/4.0/).
- Wikipedia and the Wikipedia logo are trademarks of the Wikimedia Foundation. iDK is an independent project and is not affiliated with or endorsed by Wikipedia or the Wikimedia Foundation.
- This site was prepared with assistance from two AI models: Claude (by Anthropic) and Copilot (using the Copilot SDK in VS Code).
