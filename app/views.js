// Page views for NusaStat. Each function returns the HTML for one hash
// route. All figures come from data.js; nothing here invents a number.
// Charts are <canvas> elements that main.js draws after the HTML lands.

import { COUNTRY, INDICATORS, SERIES, PROVINCES, PROVINCE_SOURCE, GDP_SHARES, ISLAND_SHARES, SOURCES, METHODS } from "./data.js";

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
}

function fmtId(v, digits) {
  return v.toLocaleString("id-ID", {
    minimumFractionDigits: digits === undefined ? 0 : digits,
    maximumFractionDigits: digits === undefined ? 2 : digits,
  });
}

function card(ind) {
  return (
    '<article class="card"><a class="card-link" href="' + ind.route + '">' +
    '<span class="card-label">' + esc(ind.label) + '</span>' +
    '<span class="card-value">' + esc(ind.display) + '</span>' +
    '<span class="card-meta">' + esc(ind.year) + ' · ' + esc(ind.source) + '</span>' +
    '<span class="card-change">' + esc(ind.change) + '</span>' +
    '<span class="card-note">' + esc(ind.note) + '</span></a></article>'
  );
}

function chartBlock(key, title, blurb) {
  const s = SERIES[key];
  return (
    '<section class="panel"><h2>' + esc(title) + '</h2>' +
    '<p class="panel-sub">' + esc(blurb) + '</p>' +
    '<canvas class="chart" data-chart="' + key + '" role="img" aria-label="' + esc(s.label) + ' 2015–2024"></canvas>' +
    '<p class="source">Sumber: ' + esc(s.source) + ' · 2015–2024</p></section>'
  );
}

function yearTable(key) {
  const s = SERIES[key];
  const rows = s.years.map((y, i) =>
    "<tr><td>" + y + "</td><td>" + fmtId(s.values[i], 2) + "</td></tr>"
  ).join("");
  return (
    '<section class="panel"><h2>Tabel tahunan</h2>' +
    '<table class="data-table"><thead><tr><th>Tahun</th><th>' + esc(s.label) + '</th></tr></thead>' +
    "<tbody>" + rows + "</tbody></table>" +
    '<p class="source">Sumber: ' + esc(s.source) + '</p></section>'
  );
}

export function overview() {
  const cards = INDICATORS.map(card).join("");
  return (
    '<section class="hero"><p class="eyebrow">Statistik nasional · ' + esc(COUNTRY.name) + '</p>' +
    '<h1>Indonesia dalam angka</h1>' +
    '<p class="lede">' + esc(COUNTRY.tagline) + ' Delapan indikator utama, deret waktu 2015–2024, ' +
    'dan penduduk 15 provinsi terbesar — semuanya dengan sumber dan tahun yang jelas.</p>' +
    '<form class="search" id="home-search" action="#/people">' +
    '<label for="q">Cari indikator atau provinsi</label>' +
    '<input id="q" name="q" type="search" placeholder="Mis. inflasi, kemiskinan, Jawa Barat…" autocomplete="off">' +
    '<button type="submit">Cari</button></form>' +
    '<p class="search-hint">Pencarian membuka halaman yang cocok: indikator ekonomi, penduduk, atau daerah.</p></section>' +
    '<section aria-label="Indikator utama"><div class="cards">' + cards + "</div></section>" +
    chartBlock("population", "Penduduk terus tumbuh", "Dari 258 juta jiwa pada 2015 menjadi 283,5 juta pada 2024.") +
    chartBlock("gdp", "PDB menembus US$ 1,39 triliun", "PDB nominal naik hampir setiap tahun, kecuali kontraksi 2020 saat pandemi.") +
    '<section class="panel"><h2>Sekilas: pulau mana yang paling padat penduduk?</h2>' +
    '<p class="panel-sub">Jawa menampung lebih dari separuh penduduk Indonesia meski luasnya hanya sekitar 7% wilayah daratan.</p>' +
    '<canvas class="chart bars" data-bars="islands" role="img" aria-label="Penduduk per pulau, persen dari total nasional"></canvas>' +
    '<p class="source">Sumber: BPS, Sensus Penduduk 2020.</p></section>' +
    '<section class="panel links-panel"><h2>Jelajahi</h2><ul class="page-links">' +
    '<li><a href="#/economy">Ekonomi → pertumbuhan, PDB, dan inflasi</a></li>' +
    '<li><a href="#/people">Penduduk → pengangguran, kemiskinan, harapan hidup</a></li>' +
    '<li><a href="#/regions">Daerah → 15 provinsi terbesar, bisa dicari dan diurutkan</a></li>' +
    '<li><a href="#/about">Sumber &amp; metode → dari mana tiap angka berasal</a></li>' +
    "</ul></section>"
  );
}

export function economy() {
  const shares = GDP_SHARES.map((r) =>
    '<li><span>' + esc(r.label) + '</span><span class="share-bar"><span style="width:' + r.value + '%"></span></span><b>' + fmtId(r.value, 1) + '%</b></li>'
  ).join("");
  return (
    '<section class="hero slim"><p class="eyebrow">Ekonomi</p><h1>Ekonomi Indonesia</h1>' +
    '<p class="lede">Pertumbuhan stabil di sekitar 5% setahun, inflasi 2024 terendah dalam satu dekade, ' +
    'dan PDB nominal US$ 1.396 miliar.</p></section>' +
    '<section aria-label="Indikator ekonomi"><div class="cards">' +
    INDICATORS.filter((i) => ["gdp", "growth", "inflation", "gdpPerCapita"].includes(i.id)).map(card).join("") +
    "</div></section>" +
    chartBlock("growth", "Pertumbuhan ekonomi, 2015–2024", "Kontraksi −2,07% pada 2020, lalu pulih ke 5,31% pada 2022 dan bertahan di atas 5%.") +
    chartBlock("gdp", "PDB nominal, 2015–2024", "Dalam miliar dolar AS, harga berlaku (World Bank).") +
    chartBlock("inflation", "Inflasi tahunan, 2015–2024", "Lonjakan 2022 (5,51%) setelah penyesuaian harga BBM, lalu turun ke 1,57% pada 2024.") +
    '<section class="panel"><h2>Komposisi PDB menurut pengeluaran, 2024</h2>' +
    '<p class="panel-sub">Konsumsi rumah tangga masih menjadi penopang utama perekonomian.</p>' +
    '<ul class="shares">' + shares + '</ul>' +
    '<p class="source">Sumber: BPS, PDB menurut pengeluaran 2024.</p></section>' +
    yearTable("growth")
  );
}

export function people() {
  return (
    '<section class="hero slim"><p class="eyebrow">Penduduk</p><h1>Penduduk Indonesia</h1>' +
    '<p class="lede">283,5 juta jiwa pada 2024. Pengangguran terbuka turun ke 4,91% — terendah sejak 2015 — ' +
    'dan kemiskinan ke 8,57%.</p></section>' +
    '<section aria-label="Indikator penduduk"><div class="cards">' +
    INDICATORS.filter((i) => ["population", "unemployment", "poverty", "lifeExpectancy"].includes(i.id)).map(card).join("") +
    "</div></section>" +
    chartBlock("population", "Penduduk, 2015–2024", "Tumbuh sekitar 2,5–2,7 juta jiwa setiap tahun.") +
    chartBlock("unemployment", "Pengangguran terbuka, 2015–2024", "Naik tajam ke 7,07% pada 2020, lalu turun empat tahun berturut-turut.") +
    chartBlock("poverty", "Penduduk miskin, 2015–2024", "Dari 11,13% pada 2015 menjadi 8,57% pada 2024 — terendah dalam deret ini.") +
    yearTable("poverty")
  );
}

export function regions() {
  return (
    '<section class="hero slim"><p class="eyebrow">Daerah</p><h1>Provinsi terbesar</h1>' +
    '<p class="lede">Lima belas provinsi dengan penduduk terbanyak menurut Sensus Penduduk 2020. ' +
    'Cari berdasarkan nama, saring berdasarkan pulau, atau klik judul kolom untuk mengurutkan.</p></section>' +
    '<section class="panel"><div class="filters">' +
    '<label>Cari provinsi <input id="prov-search" type="search" placeholder="Mis. Jawa, Sumatera…" autocomplete="off"></label>' +
    '<label>Pulau <select id="prov-island"><option value="">Semua pulau</option>' +
    ["Jawa", "Sumatera", "Sulawesi", "Kalimantan", "Bali & Nusa Tenggara"].map((p) => '<option value="' + esc(p) + '">' + esc(p) + "</option>").join("") +
    "</select></label></div>" +
    '<div class="table-wrap"><table class="data-table" id="prov-table"><thead><tr>' +
    '<th><button class="sort" data-sort="name">Provinsi</button></th>' +
    '<th><button class="sort" data-sort="island">Pulau</button></th>' +
    '<th><button class="sort" data-sort="pop">Penduduk (jt)</button></th>' +
    '<th><button class="sort" data-sort="area">Luas (km²)</button></th>' +
    '<th><button class="sort" data-sort="density">Kepadatan (jiwa/km²)</button></th>' +
    "</tr></thead><tbody id=\"prov-body\"></tbody></table></div>" +
    '<p class="source">' + esc(PROVINCE_SOURCE) + '</p>' +
    '<p class="source" id="prov-count"></p></section>' +
    '<section class="panel"><h2>Penduduk terbanyak per provinsi</h2>' +
    '<p class="panel-sub">Jawa Barat sendiri berpenduduk 48,27 juta — lebih banyak dari kebanyakan negara di dunia.</p>' +
    '<canvas class="chart bars" data-bars="provinces" role="img" aria-label="Penduduk 15 provinsi terbesar, juta jiwa"></canvas>' +
    '<p class="source">' + esc(PROVINCE_SOURCE) + '</p></section>'
  );
}

export function about() {
  const srcs = SOURCES.map((s) =>
    "<li><b>" + esc(s.name) + "</b> — " + esc(s.what) + " <span class=\"source-url\">" + esc(s.url) + "</span></li>"
  ).join("");
  const meth = METHODS.map((m) => "<li>" + esc(m) + "</li>").join("");
  return (
    '<section class="hero slim"><p class="eyebrow">Tentang situs ini</p><h1>Sumber &amp; metode</h1>' +
    '<p class="lede">NusaStat adalah situs statistik nasional Indonesia yang dibuat untuk bounty make.fun. ' +
    'Semua angka tersimpan di dalam berkas situs ini dan tidak diambil dari internet saat dibuka.</p></section>' +
    '<section class="panel"><h2>Sumber data</h2><ul class="sources">' + srcs + '</ul></section>' +
    '<section class="panel"><h2>Metode &amp; catatan</h2><ol class="methods">' + meth + "</ol>" +
    '<p class="source">Pembaruan terakhir: ' + esc(COUNTRY.updated) + '. Angka dapat berbeda sedikit dari publikasi terbaru karena revisi sumber.</p></section>' +
    '<section class="panel"><h2>Tentang NusaStat</h2>' +
    "<p>NusaStat menampilkan statistik Indonesia yang paling sering dicari orang: berapa penduduknya, " +
    "seberapa besar ekonominya, berapa inflasi dan pengangguran, serta provinsi mana yang terbesar. " +
    "Tiap angka mencantumkan sumber dan tahunnya, supaya pembaca bisa memeriksa sendiri.</p></section>"
  );
}

export function notFound(route) {
  return (
    '<section class="hero slim"><h1>Halaman tidak ditemukan</h1>' +
    '<p class="lede">Tidak ada halaman untuk “' + esc(route) + '”. Coba salah satu halaman di bawah ini.</p>' +
    '<p><a class="button" href="#/">Kembali ke beranda</a></p></section>'
  );
}

export { PROVINCES, GDP_SHARES, ISLAND_SHARES };
