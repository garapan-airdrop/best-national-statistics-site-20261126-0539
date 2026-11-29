# best-national-statistics-site-20261126-0539

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/garapan-airdrop/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/garapan-airdrop/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaStat — a national statistics site for Indonesia: population, GDP, growth, inflation, unemployment, poverty, and the 15 largest provinces, every figure with its source and year. Static files, no network requests, works on desktop and phone.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Or build the hand-in output with:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How it is built

- `app/index.html` — the page shell and navigation.
- `app/data.js` — the embedded dataset (BPS and World Bank figures, 2015–2024, plus Sensus Penduduk 2020 provinces).
- `app/charts.js` — hand-rolled canvas line and bar charts, no library.
- `app/views.js` — one renderer per page: overview, economy, people, regions, about.
- `app/main.js` — hash router, chart drawing, province search / filter / sort, home search.
- `app/style.css` — the whole design, desktop and phone.
- `main.ts` — copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the kit's `vendor/makefun-frontend.ts`.
- `screenshots/` — 4 real renders of the site in a browser (see `shots.json`).

---

<sub>Entered on [make.fun](https://make.fun/?ref=jjqnkn84&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
