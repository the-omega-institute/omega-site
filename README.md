# Omega Institute

[Homepage](https://the-omega-institute.github.io/omega-site/) · [News](https://the-omega-institute.github.io/omega-site/news/)

The site links to public research platforms, books, experiments and tools. GitHub Pages serves `/docs` on `main`. Open [docs/index.html](docs/index.html) directly to preview it. No build or external scripts are required.

Trureturing Live displays the published `observed_activities` counters for research, verification and books from its [public snapshot](https://raw.githubusercontent.com/the-omega-institute/trureturing-live/live-data/live.json). The time is local to the viewer. The link works without data. Incomplete counters, errors and snapshots ten minutes old or older are omitted. The three experiments load as the gallery approaches the viewport, including on the main directory.

The banner uses [Live’s mark](https://live.trureturing.org/assets/mark.svg) and a static illustration drawn from its [nebula sample](https://live.trureturing.org/data/truth-nebula.v1.json) at source commit `09712c325547694ba9a520432c2f9d701ee3af23`. The illustration superimposes clusters and adds orbital guides. Only the activity numbers and time update.

## Publishing news

Add a dated article to `docs/news/index.html` with a stable ID, type, bilingual title and summary, credits and a primary source. Keep the newest items first. Use the first submission date for arXiv preprints and the Singapore publication date for releases. The site name does not assign an affiliation to the authors.

Update the three highlights in `docs/index.html` to match the latest stories. Use the same ID in each link, check the destination and both language versions, and keep the image decorative. News is edited manually. Live activity counts are independent of the news archive.

## Updating links

Edit the corresponding section in `docs/index.html`. Each entry has Chinese copy, English text in `data-en` and optional search terms in `data-keywords`. Each platform has a home link and two direct links in `.shortcuts`. Use `data-en-href` when the English site has a separate address. Check the destination in both languages and test the category and search before publishing.

Use `?lang=zh` or `?lang=en` to select a language. The switch remembers your choice. With JavaScript disabled all links remain available in Chinese.

## Sources

The page adapts the homepage and stylesheet layer of [Chrono Pages](https://github.com/ChronoAIProject/chrono-pages-template/tree/5a9c6e6d2c42a599002ada94270b0167c7f77399/pages/chrono). The layout, theme and local fonts come from that revision. The book reader and library imports are omitted. See [Apache 2.0](docs/LICENSE) and the [font licenses](docs/styles/fonts/).

[Lucide icons](https://github.com/lucide-icons/lucide/tree/0.468.0) retain their [license](docs/icons/LICENSE). The [Trureturing](https://www.trureturing.org/assets/brand-mark.svg), [Mathesis](https://mathesis-omega-research.apps.chrono-ai.fun/favicon.svg) and [Lean4Human](https://lean4human.org/favicon.svg) marks identify their respective projects.
