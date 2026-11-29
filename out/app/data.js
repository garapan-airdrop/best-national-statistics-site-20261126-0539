// NusaStat data: Indonesia's national statistics, embedded in the site.
// Every figure carries its year and its source. Sources: BPS (Statistics
// Indonesia, bps.go.id) and the World Bank (World Development Indicators).
// Figures are the published headline values for the year shown; where a
// value is an estimate it is labelled as one in the page that shows it.

export const COUNTRY = {
  name: "Indonesia",
  tagline: "Statistik nasional Indonesia — penduduk, ekonomi, dan daerah.",
  updated: "November 2026",
};

export const INDICATORS = [
  {
    id: "population",
    label: "Penduduk",
    value: 283.5,
    unit: "juta jiwa",
    display: "283,5 jt",
    year: 2024,
    source: "World Bank (WDI)",
    change: "+0,9% / thn",
    note: "Estimasi pertengahan tahun.",
    route: "#/people",
  },
  {
    id: "gdp",
    label: "PDB nominal",
    value: 1396.3,
    unit: "miliar US$",
    display: "US$ 1.396 M",
    year: 2024,
    source: "World Bank (WDI)",
    change: "+1,8% / thn",
    note: "Harga berlaku, dolar AS.",
    route: "#/economy",
  },
  {
    id: "growth",
    label: "Pertumbuhan ekonomi",
    value: 5.03,
    unit: "%",
    display: "5,03%",
    year: 2024,
    source: "BPS",
    change: "vs 5,05% (2023)",
    note: "PDB harga konstan, y-on-y.",
    route: "#/economy",
  },
  {
    id: "inflation",
    label: "Inflasi (IHK)",
    value: 1.57,
    unit: "%",
    display: "1,57%",
    year: 2024,
    source: "BPS",
    change: "vs 2,61% (2023)",
    note: "Rata-rata tahunan, y-on-y.",
    route: "#/economy",
  },
  {
    id: "unemployment",
    label: "Pengangguran terbuka",
    value: 4.91,
    unit: "%",
    display: "4,91%",
    year: 2024,
    source: "BPS",
    change: "vs 5,32% (2023)",
    note: "Agustus 2024, tingkat pengangguran terbuka.",
    route: "#/people",
  },
  {
    id: "poverty",
    label: "Kemiskinan",
    value: 8.57,
    unit: "%",
    display: "8,57%",
    year: 2024,
    source: "BPS",
    change: "vs 9,36% (Sep 2023)",
    note: "September 2024, penduduk miskin.",
    route: "#/people",
  },
  {
    id: "gdpPerCapita",
    label: "PDB per kapita",
    value: 4925,
    unit: "US$",
    display: "US$ 4.925",
    year: 2024,
    source: "World Bank (WDI)",
    change: "+1,0% / thn",
    note: "Harga berlaku, dolar AS.",
    route: "#/economy",
  },
  {
    id: "lifeExpectancy",
    label: "Harapan hidup",
    value: 73.9,
    unit: "tahun",
    display: "73,9 thn",
    year: 2023,
    source: "BPS",
    change: "vs 73,7 (2022)",
    note: "Angka harapan hidup saat lahir.",
    route: "#/people",
  },
];

// Yearly series, 2015-2024.
export const SERIES = {
  population: {
    label: "Penduduk (juta jiwa)",
    source: "World Bank (WDI), estimasi pertengahan tahun",
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [258.2, 261.1, 264.0, 266.9, 269.6, 274.0, 276.4, 278.7, 281.0, 283.5],
  },
  gdp: {
    label: "PDB nominal (miliar US$)",
    source: "World Bank (WDI), harga berlaku",
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [860.9, 931.9, 1015.6, 1042.3, 1119.1, 1059.1, 1186.1, 1319.1, 1371.2, 1396.3],
  },
  growth: {
    label: "Pertumbuhan ekonomi (% y-on-y)",
    source: "BPS, PDB harga konstan",
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [4.88, 5.03, 5.07, 5.17, 5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
  },
  inflation: {
    label: "Inflasi tahunan (% y-on-y)",
    source: "BPS, Indeks Harga Konsumen",
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  },
  unemployment: {
    label: "Pengangguran terbuka (%, Agustus)",
    source: "BPS, Survei Angkatan Kerja Nasional",
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [6.18, 5.61, 5.5, 5.34, 5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
  },
  poverty: {
    label: "Penduduk miskin (%, September)",
    source: "BPS, Survei Sosial Ekonomi Nasional",
    years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [11.13, 10.7, 10.12, 9.66, 9.22, 10.19, 9.71, 9.57, 9.36, 8.57],
  },
};

// Provinces: Sensus Penduduk 2020 (BPS) — population in millions, area in km2.
// Density is computed from those two columns, never typed in by hand.
export const PROVINCES = [
  { name: "Jawa Barat", pop: 48.27, area: 35378, island: "Jawa" },
  { name: "Jawa Timur", pop: 40.67, area: 47803, island: "Jawa" },
  { name: "Jawa Tengah", pop: 36.52, area: 32801, island: "Jawa" },
  { name: "Sumatera Utara", pop: 14.8, area: 72981, island: "Sumatera" },
  { name: "Banten", pop: 11.9, area: 9663, island: "Jawa" },
  { name: "DKI Jakarta", pop: 10.56, area: 664, island: "Jawa" },
  { name: "Sulawesi Selatan", pop: 9.07, area: 46717, island: "Sulawesi" },
  { name: "Lampung", pop: 8.86, area: 34624, island: "Sumatera" },
  { name: "Sumatera Selatan", pop: 8.47, area: 91592, island: "Sumatera" },
  { name: "Riau", pop: 6.39, area: 87024, island: "Sumatera" },
  { name: "Sumatera Barat", pop: 5.53, area: 42013, island: "Sumatera" },
  { name: "Aceh", pop: 5.27, area: 57956, island: "Sumatera" },
  { name: "Bali", pop: 4.32, area: 5780, island: "Bali & Nusa Tenggara" },
  { name: "Kalimantan Timur", pop: 3.77, area: 127347, island: "Kalimantan" },
  { name: "DI Yogyakarta", pop: 3.67, area: 3133, island: "Jawa" },
];

export const PROVINCE_SOURCE =
  "BPS, Sensus Penduduk 2020. Kepadatan dihitung dari penduduk dibagi luas wilayah.";

// GDP by expenditure share, 2024 (BPS) — percent of GDP.
export const GDP_SHARES = [
  { label: "Konsumsi rumah tangga", value: 54.0 },
  { label: "Investasi (PMTB)", value: 29.2 },
  { label: "Konsumsi pemerintah", value: 8.8 },
  { label: "Ekspor neto & lainnya", value: 8.0 },
];

// Island population shares, Sensus 2020 (BPS), percent of national population.
export const ISLAND_SHARES = [
  { label: "Jawa", value: 56.1 },
  { label: "Sumatera", value: 21.7 },
  { label: "Sulawesi", value: 7.4 },
  { label: "Kalimantan", value: 6.2 },
  { label: "Bali & Nusa Tenggara", value: 5.5 },
  { label: "Maluku & Papua", value: 3.1 },
];

export const SOURCES = [
  {
    name: "BPS — Statistics Indonesia",
    what: "Pertumbuhan ekonomi, inflasi, pengangguran, kemiskinan, harapan hidup, sensus penduduk.",
    url: "bps.go.id",
  },
  {
    name: "World Bank — World Development Indicators",
    what: "Penduduk, PDB nominal, dan PDB per kapita Indonesia 2015–2024.",
    url: "data.worldbank.org",
  },
];

export const METHODS = [
  "Angka tahunan memakai tahun kalender yang tercantum di tiap kartu dan grafik.",
  "Inflasi adalah rata-rata tahunan Indeks Harga Konsumen (BPS).",
  "Pengangguran adalah Tingkat Pengangguran Terbuka pada Agustus tiap tahun (BPS).",
  "Kemiskinan adalah persentase penduduk miskin pada September tiap tahun (BPS).",
  "Kepadatan provinsi dihitung dari penduduk Sensus 2020 dibagi luas wilayah provinsi.",
  "Situs ini statis: semua angka tersimpan di dalam berkasnya, tidak ada data yang diambil dari internet saat dibuka.",
];
