# Indonesian Knowledge Graph Demo

A fully static GitHub Pages demo that shows how Indonesian news text can be represented as a compact Knowledge Graph.

The demo focuses on five entity categories:

- `PER` — Person
- `ORG` — Organization / institution
- `GPE` — Geo-political entity
- `LOC` — Physical location
- `TITLE` — Role, title, or office

Relations use a small controlled schema rather than arbitrary sentence-specific labels:

- `PER_TITLE`
- `PER_AFFILIATED_WITH_ORG`
- `ORG_AFFILIATED_WITH_ORG`
- `ENTITY_LOCATED_AT`
- `LOCATED_IN`

## Current demo design

The current sample uses two natural news sentences about Megawati Soekarnoputri meeting Sri Sultan Hamengku Buwono X at Keraton Yogyakarta.

Entity splitting is intentionally explicit:

- `Ketua Umum` is tagged as `TITLE`.
- `PDI Perjuangan` is tagged as `ORG`.
- `Raja` is tagged as `TITLE`.
- `Keraton Ngayogyakarta Hadiningrat` is tagged as `ORG`.
- `Keraton Yogyakarta` is tagged as `LOC` because it refers to the physical meeting location.

This distinction keeps the graph compact but semantically clearer than treating long title-organization phrases as one entity.

The graph uses degree-based node sizing in the visualization layer. The tooltip does not describe this visual encoding; it only shows entity type and direct connection count.

## Repository structure

```text
.
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── schema.js
│       ├── data.js
│       ├── utils.js
│       ├── graph.js
│       └── app.js
├── .nojekyll
└── README.md
```

## How to run locally

No installation is required.

Open `index.html` directly in your browser, or run a tiny static server:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## How to deploy to GitHub Pages

```bash
git init
git add .
git commit -m "Add Indonesian knowledge graph demo"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

Then enable GitHub Pages:

```text
Settings → Pages → Build and deployment → Deploy from branch → main → /root
```

If GitHub Pages still shows an old version, hard-refresh the browser because the HTML imports include cache-busting query strings.

## Notes for demo use

This is intentionally not an NLP model. The entities, triples, and layout are curated so the demo is reliable for presentation purposes.

In a production setting, the same interface could be connected to:

- rule-based NER and relation extraction,
- spaCy / Stanza / IndoBERT-style models,
- graph storage such as Neo4j,
- or a GraphRAG pipeline.

## Research grounding

The relation schema follows the idea of using a controlled inventory of relation types, as commonly used in information extraction and knowledge graph construction. It is intentionally conservative to avoid overclaiming relation categories from short news text.
