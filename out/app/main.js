// NusaStat router and interactions. Hash routes:
//
//   #/            overview dashboard
//   #/economy     economy indicators and charts
//   #/people      population indicators and charts
//   #/regions     province explorer (search, filter, sort)
//   #/about       sources and methods
//
// After each render it draws the canvases on the page and wires the
// controls of that page. window.__shotReady tells a screenshot script
// the page has finished rendering.

import { INDICATORS, SERIES, PROVINCES, ISLAND_SHARES } from "./data.js";
import { overview, economy, people, regions, about, notFound } from "./views.js";
import { drawLine, drawBars } from "./charts.js";

const app = document.getElementById("app");
const navLinks = Array.from(document.querySelectorAll(".nav-link"));

const ROUTES = {
  "/": { view: overview, title: "NusaStat — Statistik Indonesia" },
  "/economy": { view: economy, title: "Ekonomi | NusaStat" },
  "/people": { view: people, title: "Penduduk | NusaStat" },
  "/regions": { view: regions, title: "Daerah | NusaStat" },
  "/about": { view: about, title: "Sumber & Metode | NusaStat" },
};

function route() {
  const hash = location.hash || "#/";
  const path = hash.replace(/^#/, "").split("?")[0] || "/";
  return ROUTES[path] ? path : null;
}

function drawCharts() {
  document.querySelectorAll("canvas[data-chart]").forEach((c) => {
    drawLine(c, SERIES[c.getAttribute("data-chart")]);
  });
  document.querySelectorAll("canvas[data-bars]").forEach((c) => {
    const kind = c.getAttribute("data-bars");
    if (kind === "islands") {
      drawBars(c, ISLAND_SHARES.map((r) => ({ label: r.label, value: r.value })), {
        suffix: "%",
        caption: "Persen dari total penduduk nasional.",
      });
    }
    if (kind === "provinces") {
      const top = PROVINCES.slice(0, 8).map((p) => ({ label: p.name, value: p.pop }));
      drawBars(c, top, { suffix: " jt", caption: "Juta jiwa, Sensus 2020." });
    }
  });
}

function density(p) {
  return (p.pop * 1000000) / p.area;
}

function fmtId(v, digits) {
  return v.toLocaleString("id-ID", {
    minimumFractionDigits: digits === undefined ? 0 : digits,
    maximumFractionDigits: digits === undefined ? 2 : digits,
  });
}

// Province table: live search, island filter, column sorting.
function wireRegions() {
  const body = document.getElementById("prov-body");
  const count = document.getElementById("prov-count");
  const search = document.getElementById("prov-search");
  const island = document.getElementById("prov-island");
  if (!body) return;
  let sortKey = "pop";
  let sortDir = -1;

  function renderTable() {
    const q = (search.value || "").trim().toLowerCase();
    const isl = island.value;
    let rows = PROVINCES.filter(
      (p) => (!q || p.name.toLowerCase().includes(q)) && (!isl || p.island === isl)
    );
    const key = sortKey;
    rows = rows.slice().sort((a, b) => {
      const av = key === "density" ? density(a) : a[key];
      const bv = key === "density" ? density(b) : b[key];
      if (typeof av === "string") return sortDir * av.localeCompare(bv, "id");
      return sortDir * (av - bv);
    });
    body.innerHTML = rows
      .map(
        (p) =>
          "<tr><td>" + p.name + "</td><td>" + p.island + "</td><td>" +
          fmtId(p.pop, 2) + "</td><td>" + fmtId(p.area) + "</td><td>" +
          fmtId(Math.round(density(p))) + "</td></tr>"
      )
      .join("") ||
      '<tr><td colspan="5">Tidak ada provinsi yang cocok. Coba kata kunci lain.</td></tr>';
    count.textContent =
      "Menampilkan " + rows.length + " dari " + PROVINCES.length + " provinsi.";
    document.querySelectorAll("#prov-table .sort").forEach((btn) => {
      btn.setAttribute("aria-sort", btn.getAttribute("data-sort") === sortKey
        ? (sortDir === 1 ? "ascending" : "descending") : "none");
    });
  }

  search.addEventListener("input", renderTable);
  island.addEventListener("change", renderTable);
  document.querySelectorAll("#prov-table .sort").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-sort");
      if (sortKey === key) sortDir = -sortDir;
      else { sortKey = key; sortDir = key === "name" || key === "island" ? 1 : -1; }
      renderTable();
    });
  });
  renderTable();
}

// Home search: jump to the page that matches the query.
function wireHomeSearch() {
  const form = document.getElementById("home-search");
  if (!form) return;
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const q = (document.getElementById("q").value || "").trim().toLowerCase();
    if (!q) return;
    const economyWords = ["inflasi", "pdb", "ekonomi", "pertumbuhan", "per kapita", "ekspor", "investasi"];
    const peopleWords = ["penduduk", "pengangguran", "kemiskinan", "miskin", "harapan hidup", "jiwa"];
    if (economyWords.some((w) => q.includes(w))) { location.hash = "#/economy"; return; }
    if (peopleWords.some((w) => q.includes(w))) { location.hash = "#/people"; return; }
    const province = PROVINCES.find((p) => p.name.toLowerCase().includes(q));
    if (province) {
      location.hash = "#/regions";
      requestAnimationFrame(() => {
        const input = document.getElementById("prov-search");
        if (input) { input.value = province.name; input.dispatchEvent(new Event("input")); }
      });
      return;
    }
    location.hash = "#/regions";
  });
}

function render() {
  window.__shotReady = false;
  const path = route();
  const entry = path ? ROUTES[path] : null;
  if (entry) {
    app.innerHTML = entry.view();
    document.title = entry.title;
  } else {
    app.innerHTML = notFound(location.hash || "#/");
    document.title = "Tidak ditemukan | NusaStat";
  }
  navLinks.forEach((a) => {
    const href = a.getAttribute("href") || "";
    const p = href.replace(/^#/, "") || "/";
    a.setAttribute("aria-current", p === path ? "page" : "false");
  });
  drawCharts();
  wireRegions();
  wireHomeSearch();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
