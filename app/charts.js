// Canvas charts for NusaStat. No library: two small draw functions, one
// for a line series and one for horizontal bars. Both read the same shape:
// { years, values } or { label, value } rows, and draw axes, gridlines and
// value labels so a chart is readable without hovering anything.

const FONT = "12px system-ui, sans-serif";
const SMALL = "11px system-ui, sans-serif";
const INK = "#17202b";
const MUTED = "#5b6b7c";
const GRID = "#e3e9ef";
const BLUE = "#0b5fa5";
const TEAL = "#0e7c6b";
const RED = "#b3402e";

function setup(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  canvas.style.height = height + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.font = FONT;
  return { ctx, width, height };
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const raw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = step * mag;
  const start = Math.ceil(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.001; v += size) ticks.push(v);
  return ticks;
}

function fmt(v) {
  const abs = Math.abs(v);
  if (abs >= 1000) return v.toLocaleString("id-ID", { maximumFractionDigits: 0 });
  if (abs >= 100) return v.toLocaleString("id-ID", { maximumFractionDigits: 0 });
  return v.toLocaleString("id-ID", { maximumFractionDigits: 2 });
}

export function drawLine(canvas, series, opts) {
  const o = opts || {};
  const { ctx, width, height } = setup(canvas, o.height || 260);
  const padL = 52, padR = 14, padT = 14, padB = 30;
  const w = width - padL - padR, h = height - padT - padB;
  const ys = series.years, vs = series.values;
  let min = Math.min.apply(null, vs), max = Math.max.apply(null, vs);
  if (min > 0 && min / max > 0.7) min = min - (max - min) * 0.25;
  if (min < 0) min = Math.min(min, 0);
  if (max < 0) max = 0;
  const pad = (max - min) * 0.08 || 1;
  min -= pad; max += pad;
  const x = (i) => padL + (w * i) / (ys.length - 1);
  const y = (v) => padT + h - ((v - min) / (max - min)) * h;

  ctx.strokeStyle = GRID; ctx.fillStyle = MUTED; ctx.lineWidth = 1;
  ctx.textAlign = "right"; ctx.textBaseline = "middle";
  niceTicks(min, max, 4).forEach((t) => {
    ctx.beginPath(); ctx.moveTo(padL, y(t)); ctx.lineTo(width - padR, y(t)); ctx.stroke();
    ctx.fillText(fmt(t), padL - 8, y(t));
  });
  ctx.textAlign = "center"; ctx.textBaseline = "top";
  ys.forEach((yr, i) => {
    if (i % 2 === 0 || i === ys.length - 1) ctx.fillText(String(yr), x(i), height - 20);
  });

  // Area fill under the line.
  ctx.beginPath();
  ctx.moveTo(x(0), y(vs[0]));
  vs.forEach((v, i) => ctx.lineTo(x(i), y(v)));
  ctx.lineTo(x(vs.length - 1), padT + h);
  ctx.lineTo(x(0), padT + h);
  ctx.closePath();
  ctx.fillStyle = "rgba(11, 95, 165, 0.08)";
  ctx.fill();

  ctx.beginPath();
  vs.forEach((v, i) => (i === 0 ? ctx.moveTo(x(i), y(v)) : ctx.lineTo(x(i), y(v))));
  ctx.strokeStyle = o.negative && min < 0 ? TEAL : BLUE;
  ctx.lineWidth = 2.5; ctx.lineJoin = "round"; ctx.stroke();

  // Dots + first/last values, so the chart reads without a tooltip.
  ctx.fillStyle = BLUE;
  vs.forEach((v, i) => {
    ctx.beginPath(); ctx.arc(x(i), y(v), 3, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = INK; ctx.font = "bold 12px system-ui, sans-serif";
  ctx.textAlign = "left"; ctx.textBaseline = "bottom";
  ctx.fillText(fmt(vs[0]), x(0) + 6, y(vs[0]) - 6);
  ctx.textAlign = "right";
  ctx.fillText(fmt(vs[vs.length - 1]), x(vs.length - 1) - 6, y(vs[vs.length - 1]) - 6);
  ctx.font = FONT;
}

export function drawBars(canvas, rows, opts) {
  const o = opts || {};
  const rowH = o.rowHeight || 30;
  const height = rows.length * rowH + 34;
  const { ctx, width } = setup(canvas, height);
  const padL = 150, padR = 56, padT = 8, padB = 26;
  const w = width - padL - padR;
  const max = Math.max.apply(null, rows.map((r) => r.value));
  const barH = 16;
  ctx.font = SMALL;
  rows.forEach((r, i) => {
    const top = padT + i * rowH;
    const bw = Math.max(2, (r.value / max) * w);
    ctx.fillStyle = INK; ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ctx.fillText(r.label, padL - 10, top + barH / 2);
    ctx.fillStyle = i === 0 ? BLUE : TEAL;
    ctx.fillRect(padL, top, bw, barH);
    ctx.fillStyle = INK; ctx.textAlign = "left";
    ctx.fillText(fmt(r.value) + (o.suffix || ""), padL + bw + 8, top + barH / 2);
  });
  ctx.fillStyle = MUTED; ctx.textAlign = "left"; ctx.textBaseline = "top";
  ctx.fillText(o.caption || "", padL, height - 20);
}
