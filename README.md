# iDKiT

**I Don't Know Information Technology** is a static, personal learning guide for exploring computer science subfields and their essential topics.

The site organizes curriculum topics into a searchable subfield table. Topic links open further reading, and hovering or focusing a topic reveals its short definition. The learning content is based on the provided curriculum and the [Outline of computer science](https://en.wikipedia.org/wiki/Outline_of_computer_science).

## Features

- Responsive, GitHub Docs-inspired layout with a warm beige and red, orange, and yellow palette.
- Subfield cells with linked topics and short hover/focus definitions.
- Search across topic names and definitions.
- Glossary included in the subfield table.
- AI-use disclaimer in the footer.

## Project files

- `index.html` — page structure and learning content.
- `styles.css` — layout, colors, responsive behavior, and hover definitions.
- `script.js` — topic search and mobile navigation.

The site has no build step, backend, or package dependencies.

## Preview locally

From the project directory, start Python's built-in static web server:

```powershell
python -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000) in a browser. Stop the server with `Ctrl+C`.

## Deploy with GitHub Pages

1. Create a GitHub repository and push these project files to its `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose branch **main** and folder **/(root)**, then select **Save**.
5. After GitHub Pages finishes deploying, open the URL shown in the Pages settings. It is usually `https://<username>.github.io/<repository-name>/`.

Because `index.html` is in the repository root and the project is static, no build command or output directory is needed. Later pushes to the selected branch and folder will trigger another deployment.
