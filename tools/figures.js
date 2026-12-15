#!/usr/bin/env node
/**
 * figures.js — sinh hình SVG từ các file mô tả khai báo `*.fig.js`.
 *
 *   node tools/figures.js            # sinh toàn bộ hình trong content/
 *   node tools/figures.js 3-6        # chỉ sinh hình có tên chứa "3-6"
 *
 * Mỗi file `*.fig.js` export một object:
 *   { type: 'plot' | 'diagram', width, height, view, axes, items: [...] }
 * Xem chú thích từng loại item ở hàm renderItem().
 */
'use strict';
const fs = require('fs');
const path = require('path');

/* ---------- Bảng màu dùng chung (khớp content/_conventions.md) ---------- */
const COLORS = {
  outer: '#2563eb',
  inner: '#ea580c',
  tangent: '#dc2626',
  secant: '#7c3aed',
  result: '#16a34a',
  area: '#f59e0b',
  muted: '#6b7280',
  ink: '#1f2937',
  grid: '#e5e7eb',
  axis: '#374151',
  bg: '#ffffff',
  soft: '#f3f4f6',
  blueSoft: '#dbeafe',
  orangeSoft: '#ffedd5',
  greenSoft: '#dcfce7',
  redSoft: '#fee2e2',
  purpleSoft: '#ede9fe',
};
const col = (c, fallback = COLORS.ink) => (c ? COLORS[c] || c : fallback);

const FONT_MATH = "'Cambria Math','Cambria','Times New Roman',serif";
const FONT_SANS = "'Segoe UI',system-ui,-apple-system,Roboto,Arial,sans-serif";

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const r2 = (v) => Math.round(v * 100) / 100;

/* ---------- Định dạng nhãn trục ---------- */
function gcd(a, b) {
  return b ? gcd(b, a % b) : Math.abs(a);
}
function fmtTick(v, fmt) {
  if (fmt === 'pi') {
    const k = Math.round((v / Math.PI) * 12);
    if (k === 0) return '0';
    const g = gcd(k, 12);
    let num = k / g;
    const den = 12 / g;
    const sign = num < 0 ? '−' : '';
    num = Math.abs(num);
    const n = num === 1 ? '' : String(num);
    return den === 1 ? `${sign}${n}π` : `${sign}${n}π/${den}`;
  }
  const s = Math.abs(v) < 1e-9 ? '0' : String(r2(v));
  return s.replace('-', '−').replace('.', ','); // kiểu Việt: 0,5
}

/* ---------- Chữ nhiều màu: string hoặc mảng đoạn {t, c, i, b} ---------- */
function richText(content, opt = {}) {
  const segs = Array.isArray(content) ? content : [{ t: content }];
  return segs
    .map((s) => {
      if (typeof s === 'string') s = { t: s };
      const attrs = [];
      if (s.c) attrs.push(`fill="${col(s.c)}"`);
      if (s.i) attrs.push('font-style="italic"');
      if (s.b) attrs.push('font-weight="700"');
      if (s.font === 'math') attrs.push(`font-family="${FONT_MATH}"`);
      if (s.font === 'sans') attrs.push(`font-family="${FONT_SANS}"`);
      return attrs.length ? `<tspan ${attrs.join(' ')}>${esc(s.t)}</tspan>` : esc(s.t);
    })
    .join('');
}

function textEl(x, y, content, o = {}) {
  const size = o.size || 15;
  const anchor = o.anchor || 'middle';
  const family = o.font === 'sans' ? FONT_SANS : FONT_MATH;
  const weight = o.weight ? ` font-weight="${o.weight}"` : '';
  const style = o.italic ? ' font-style="italic"' : '';
  const halo = o.halo === false ? '' : ` paint-order="stroke" stroke="${COLORS.bg}" stroke-width="4" stroke-linejoin="round"`;
  return `<text x="${r2(x)}" y="${r2(y)}" font-size="${size}" font-family="${family}" text-anchor="${anchor}" dominant-baseline="middle" fill="${col(o.color)}"${weight}${style}${halo}>${richText(content)}</text>`;
}

function arrowHead(x, y, angle, color, size = 10) {
  const a1 = angle + Math.PI - 0.4;
  const a2 = angle + Math.PI + 0.4;
  const p = [
    [x, y],
    [x + size * Math.cos(a1), y + size * Math.sin(a1)],
    [x + size * Math.cos(a2), y + size * Math.sin(a2)],
  ];
  return `<path d="M${p.map((q) => q.map(r2).join(',')).join(' L')} Z" fill="${color}"/>`;
}

/* Vị trí nhãn quanh một điểm */
const POS = {
  n: [0, -1, 'middle'], s: [0, 1, 'middle'], e: [1, 0, 'start'], w: [-1, 0, 'end'],
  ne: [0.8, -0.8, 'start'], nw: [-0.8, -0.8, 'end'], se: [0.8, 0.8, 'start'], sw: [-0.8, 0.8, 'end'],
};

/* ====================================================================== */
function render(spec, id = 'fig') {
  const cid = 'clip-' + String(id).replace(/[^\w-]/g, '');
  const W = spec.width || 560;
  const H = spec.height || 360;
  const isPlot = (spec.type || 'plot') === 'plot';
  const M = { l: 40, r: 26, t: 30, b: 32, ...(spec.margin || {}) };
  const out = [];
  let axesSvg = null;
  let X = (x) => x;
  let Y = (y) => y;
  let view = null;

  if (isPlot) {
    view = spec.view;
    const [x0, x1] = view.x;
    const [y0, y1] = view.y;
    X = (x) => M.l + ((x - x0) / (x1 - x0)) * (W - M.l - M.r);
    Y = (y) => H - M.b - ((y - y0) / (y1 - y0)) * (H - M.t - M.b);
  }
  const P = (p) => [X(p[0]), Y(p[1])];
  const unit = isPlot ? (W - M.l - M.r) / (view.x[1] - view.x[0]) : 1; // px cho 1 đơn vị x

  out.push(`<rect x="0" y="0" width="${W}" height="${H}" rx="10" fill="${COLORS.bg}"/>`);
  if (isPlot) {
    out.push(
      `<defs><clipPath id="${cid}"><rect x="${M.l}" y="${M.t}" width="${W - M.l - M.r}" height="${H - M.t - M.b}"/></clipPath></defs>`
    );
    axesSvg = drawAxes(spec, view, X, Y, W, H, M);
    out.push(axesSvg.back);
  }

  const layers = { back: [], main: [], front: [] };
  for (const it of spec.items || []) {
    const svg = renderItem(it, { X, Y, P, isPlot, view, unit, W, H, M, cid });
    layers[it.layer || 'main'].push(svg);
  }
  out.push(...layers.back, ...layers.main);
  if (axesSvg) out.push(axesSvg.front); // nhãn trục vẽ đè lên đồ thị để không bị che
  out.push(...layers.front);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(spec.alt || '')}">\n${out.join('\n')}\n</svg>\n`;
}

function drawAxes(spec, view, X, Y, W, H, M) {
  const ax = spec.axes || {};
  const ox = ax.x || {};
  const oy = ax.y || {};
  const g = [];
  const f = [];
  const [x0, x1] = view.x;
  const [y0, y1] = view.y;
  const xs = ox.step || 1;
  const ys = oy.step || 1;
  const ticksX = [];
  const ticksY = [];
  for (let v = Math.ceil(x0 / xs) * xs; v <= x1 + 1e-9; v += xs) ticksX.push(v);
  for (let v = Math.ceil(y0 / ys) * ys; v <= y1 + 1e-9; v += ys) ticksY.push(v);

  if (ax.grid !== false) {
    for (const v of ticksX) g.push(`<line x1="${r2(X(v))}" y1="${M.t}" x2="${r2(X(v))}" y2="${H - M.b}" stroke="${COLORS.grid}" stroke-width="1"/>`);
    for (const v of ticksY) g.push(`<line x1="${M.l}" y1="${r2(Y(v))}" x2="${W - M.r}" y2="${r2(Y(v))}" stroke="${COLORS.grid}" stroke-width="1"/>`);
  }
  // Trục: đặt tại 0 nếu 0 nằm trong khung, ngược lại sát mép
  const yAxisX = x0 <= 0 && 0 <= x1 ? X(0) : X(x0);
  const xAxisY = y0 <= 0 && 0 <= y1 ? Y(0) : Y(y0);
  g.push(`<line x1="${M.l}" y1="${r2(xAxisY)}" x2="${W - M.r + 8}" y2="${r2(xAxisY)}" stroke="${COLORS.axis}" stroke-width="1.4"/>`);
  g.push(arrowHead(W - M.r + 12, xAxisY, 0, COLORS.axis, 9));
  g.push(`<line x1="${r2(yAxisX)}" y1="${H - M.b}" x2="${r2(yAxisX)}" y2="${M.t - 8}" stroke="${COLORS.axis}" stroke-width="1.4"/>`);
  g.push(arrowHead(yAxisX, M.t - 12, -Math.PI / 2, COLORS.axis, 9));
  f.push(textEl(W - M.r + 6, xAxisY + 16, ox.label || 'x', { size: 16, italic: true, color: COLORS.axis }));
  f.push(textEl(yAxisX + 10, M.t - 14, oy.label || 'y', { size: 16, italic: true, color: COLORS.axis, anchor: 'start' }));

  if (ox.labels !== false)
    for (const v of ticksX) {
      if (Math.abs(v) < 1e-9 && yAxisX === X(0)) continue;
      g.push(`<line x1="${r2(X(v))}" y1="${r2(xAxisY - 3)}" x2="${r2(X(v))}" y2="${r2(xAxisY + 3)}" stroke="${COLORS.axis}"/>`);
      f.push(textEl(X(v), xAxisY + 14, fmtTick(v, ox.fmt), { size: 12, color: COLORS.muted }));
    }
  if (oy.labels !== false)
    for (const v of ticksY) {
      if (Math.abs(v) < 1e-9 && xAxisY === Y(0)) continue;
      g.push(`<line x1="${r2(yAxisX - 3)}" y1="${r2(Y(v))}" x2="${r2(yAxisX + 3)}" y2="${r2(Y(v))}" stroke="${COLORS.axis}"/>`);
      f.push(textEl(yAxisX - 7, Y(v), fmtTick(v, oy.fmt), { size: 12, color: COLORS.muted, anchor: 'end' }));
    }
  if (x0 <= 0 && 0 <= x1 && y0 <= 0 && 0 <= y1) f.push(textEl(X(0) - 9, Y(0) + 13, 'O', { size: 12, color: COLORS.muted }));
  return { back: g.join('\n'), front: f.join('\n') };
}

function strokeAttrs(it, defColor, defWidth = 2.5) {
  const c = col(it.color, defColor);
  const w = it.width || defWidth;
  const dash = it.dash ? ` stroke-dasharray="${it.dash === true ? '7 5' : it.dash}"` : '';
  return `stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"${dash}`;
}

function sampleFn(fn, a, b, view, n = 800) {
  const parts = [];
  let cur = [];
  const span = view.y[1] - view.y[0];
  const lo = view.y[0] - span * 2;
  const hi = view.y[1] + span * 2;
  let prev = null;
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    const y = fn(x);
    const ok = Number.isFinite(y) && y > lo && y < hi;
    const jump = prev !== null && ok && Math.abs(y - prev) > span * 1.5;
    if (!ok || jump) {
      if (cur.length > 1) parts.push(cur);
      cur = [];
      if (!ok) {
        prev = null;
        continue;
      }
    }
    cur.push([x, y]);
    prev = y;
  }
  if (cur.length > 1) parts.push(cur);
  return parts;
}

function labelAt(x, y, it, base = 14) {
  const l = typeof it.label === 'object' && !Array.isArray(it.label) ? it.label : { text: it.label };
  const [dx, dy, anchor] = POS[l.pos || it.pos || 'ne'];
  return textEl(x + dx * (l.dist || base) + (l.dx || 0), y + dy * (l.dist || base) + (l.dy || 0), l.text, {
    color: l.color || it.color,
    size: l.size || 15,
    anchor: l.anchor || anchor,
    font: l.font,
    italic: l.italic,
    weight: l.weight,
  });
}

function renderItem(it, ctx) {
  const { X, Y, P, isPlot, view, unit } = ctx;
  const clip = isPlot && it.clip !== false ? ` clip-path="url(#${ctx.cid})"` : '';

  /* fn: đồ thị hàm số  { fn, domain:[a,b], color, width, dash, label:{text, at, pos} } */
  if (it.fn) {
    const [a, b] = it.domain || view.x;
    const parts = sampleFn(it.fn, a, b, view);
    const d = parts.map((pts) => 'M' + pts.map((p) => P(p).map(r2).join(',')).join(' L')).join(' ');
    let s = `<path d="${d}" ${strokeAttrs(it, COLORS.outer)}${clip}/>`;
    if (it.label) {
      const lx = it.label.at !== undefined ? it.label.at : b;
      s += labelAt(X(lx), Y(it.fn(lx)), it);
    }
    return s;
  }

  /* area: tô vùng  { area:{ fn, fn2?, from, to }, color, opacity } */
  if (it.area) {
    const { fn, fn2, from, to } = it.area;
    const n = 300;
    const top = [];
    const bot = [];
    for (let i = 0; i <= n; i++) {
      const x = from + ((to - from) * i) / n;
      top.push(P([x, fn(x)]));
      bot.push(P([x, fn2 ? fn2(x) : 0]));
    }
    const pts = top.concat(bot.reverse());
    return `<path d="M${pts.map((p) => p.map(r2).join(',')).join(' L')} Z" fill="${col(it.color, COLORS.area)}" fill-opacity="${it.opacity ?? 0.25}" stroke="none"${clip}/>`;
  }

  /* line: đường thẳng vô hạn  { line:{ through:[x,y], slope } | { points:[p,q] } } */
  if (it.line) {
    let [px, py] = it.line.through || it.line.points[0];
    let m = it.line.slope;
    if (m === undefined) {
      const [qx, qy] = it.line.points[1];
      m = (qy - py) / (qx - px);
    }
    const [a, b] = it.domain || view.x;
    const p1 = P([a, py + m * (a - px)]);
    const p2 = P([b, py + m * (b - px)]);
    let s = `<line x1="${r2(p1[0])}" y1="${r2(p1[1])}" x2="${r2(p2[0])}" y2="${r2(p2[1])}" ${strokeAttrs(it, COLORS.tangent, 2)}${clip}/>`;
    if (it.label) {
      const lx = it.label.at !== undefined ? it.label.at : b;
      s += labelAt(X(lx), Y(py + m * (lx - px)), it);
    }
    return s;
  }

  /* vline / hline: đường gióng thẳng đứng / nằm ngang */
  if (it.vline !== undefined) {
    const x = X(it.vline);
    const [ya, yb] = it.range ? it.range.map(Y) : [ctx.M.t, ctx.H - ctx.M.b];
    let s = `<line x1="${r2(x)}" y1="${r2(ya)}" x2="${r2(x)}" y2="${r2(yb)}" ${strokeAttrs({ dash: true, ...it }, COLORS.muted, 1.4)}/>`;
    if (it.label) s += labelAt(x, Math.min(ya, yb), it);
    return s;
  }
  if (it.hline !== undefined) {
    const y = Y(it.hline);
    const [xa, xb] = it.range ? it.range.map(X) : [ctx.M.l, ctx.W - ctx.M.r];
    let s = `<line x1="${r2(xa)}" y1="${r2(y)}" x2="${r2(xb)}" y2="${r2(y)}" ${strokeAttrs({ dash: true, ...it }, COLORS.muted, 1.4)}/>`;
    if (it.label) s += labelAt(Math.max(xa, xb), y, it);
    return s;
  }

  /* segment: đoạn thẳng / mũi tên  { segment:[p,q], arrow:'end'|'start'|'both', label } */
  if (it.segment) {
    const [p, q] = it.segment.map(P);
    const c = col(it.color, COLORS.ink);
    const ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
    const shrink = it.arrow ? 6 : 0;
    const qe = it.arrow === 'end' || it.arrow === 'both' ? [q[0] - shrink * Math.cos(ang), q[1] - shrink * Math.sin(ang)] : q;
    const ps = it.arrow === 'start' || it.arrow === 'both' ? [p[0] + shrink * Math.cos(ang), p[1] + shrink * Math.sin(ang)] : p;
    let s = `<line x1="${r2(ps[0])}" y1="${r2(ps[1])}" x2="${r2(qe[0])}" y2="${r2(qe[1])}" ${strokeAttrs(it, COLORS.ink, 2)}/>`;
    if (it.arrow === 'end' || it.arrow === 'both') s += arrowHead(q[0], q[1], ang, c, it.head || 11);
    if (it.arrow === 'start' || it.arrow === 'both') s += arrowHead(p[0], p[1], ang + Math.PI, c, it.head || 11);
    if (it.label) {
      const mx = (p[0] + q[0]) / 2;
      const my = (p[1] + q[1]) / 2;
      s += labelAt(mx, my, it, 16);
    }
    return s;
  }

  /* polygon: đa giác tô màu  { polygon:[p1,p2,...], fill, opacity, stroke, width } */
  if (it.polygon) {
    const d = 'M' + it.polygon.map((p) => P(p).map(r2).join(',')).join(' L') + ' Z';
    const st = it.stroke ? `stroke="${col(it.stroke)}" stroke-width="${it.width || 1.2}"` : 'stroke="none"';
    return `<path d="${d}" fill="${col(it.fill, COLORS.area)}" fill-opacity="${it.opacity ?? 0.3}" ${st}${clip}/>`;
  }

  /* param: đường cong tham số  { param:{ x: t=>, y: t=>, t:[a,b], n }, color, width, dash, label:{text, at:t} } */
  if (it.param) {
    const { x, y, t, n = 600 } = it.param;
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const tt = t[0] + ((t[1] - t[0]) * i) / n;
      const px = x(tt), py = y(tt);
      if (Number.isFinite(px) && Number.isFinite(py)) pts.push(P([px, py]));
    }
    let s = `<path d="M${pts.map((p) => p.map(r2).join(',')).join(' L')}" ${strokeAttrs(it, COLORS.outer)}${clip}/>`;
    if (it.label) {
      const lt = it.label.at !== undefined ? it.label.at : t[1];
      s += labelAt(X(x(lt)), Y(y(lt)), it);
    }
    return s;
  }

  /* points: nhiều chấm (dãy số)  { points:[[x,y],...], color, r, open } */
  if (it.points) {
    const c = col(it.color, COLORS.outer);
    return it.points.map((p) => { const [x, y] = P(p); return `<circle cx="${r2(x)}" cy="${r2(y)}" r="${it.r || 3.5}" fill="${it.open ? COLORS.bg : c}" stroke="${c}" stroke-width="1.6"${clip}/>`; }).join('');
  }

  /* polyline: đường gấp khúc  { polyline:[p1,p2,...] } */
  if (it.polyline) {
    const d = 'M' + it.polyline.map((p) => P(p).map(r2).join(',')).join(' L');
    return `<path d="${d}" ${strokeAttrs(it, COLORS.outer)}${clip}/>`;
  }

  /* point: chấm tròn  { point:[x,y], open, r, label, pos } */
  if (it.point) {
    const [x, y] = P(it.point);
    const c = col(it.color, COLORS.ink);
    const rr = it.r || 4.5;
    let s = `<circle cx="${r2(x)}" cy="${r2(y)}" r="${rr}" fill="${it.open ? COLORS.bg : c}" stroke="${c}" stroke-width="2"/>`;
    if (it.label) s += labelAt(x, y, it);
    return s;
  }

  /* text: chữ tự do  { text, at:[x,y], color, size, anchor, font, weight } */
  if (it.text !== undefined && it.at) {
    const [x, y] = P(it.at);
    return textEl(x, y, it.text, it);
  }

  /* circle  { circle:{ c:[x,y], r }, fill, stroke, dash }  (r tính theo đơn vị trục x với plot, px với diagram) */
  if (it.circle) {
    const [cx, cy] = P(it.circle.c);
    const rr = it.circle.r * unit;
    const dash = it.dash ? ` stroke-dasharray="${it.dash === true ? '7 5' : it.dash}"` : '';
    return `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(rr)}" fill="${it.fill ? col(it.fill) : 'none'}" fill-opacity="${it.opacity ?? 1}" stroke="${col(it.stroke || it.color, COLORS.ink)}" stroke-width="${it.width || 2}"${dash}/>`;
  }

  /* gear: bánh răng  { gear:{ c:[x,y], r, teeth }, fill, stroke, label } */
  if (it.gear) {
    const [cx, cy] = P(it.gear.c);
    const R = it.gear.r * unit;
    const n = it.gear.teeth;
    const depth = Math.min(10, R * 0.18);
    const pts = [];
    for (let i = 0; i < n * 4; i++) {
      const a = (i / (n * 4)) * 2 * Math.PI + (it.gear.phase || 0);
      const rr = i % 4 === 0 || i % 4 === 1 ? R : R - depth;
      pts.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
    }
    let s = `<path d="M${pts.map((p) => p.map(r2).join(',')).join(' L')} Z" fill="${col(it.fill, COLORS.soft)}" stroke="${col(it.stroke || it.color, COLORS.ink)}" stroke-width="2"/>`;
    s += `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(Math.max(4, R * 0.12))}" fill="${col(it.stroke || it.color, COLORS.ink)}"/>`;
    return s;
  }

  /* box: hộp chữ (diagram)  { box:{x,y,w,h}, lines:[...], fill, stroke, rx, size } */
  if (it.box) {
    const { x, y, w, h } = it.box;
    const [bx, by] = P([x, y]);
    const dash = it.dash ? ` stroke-dasharray="${it.dash === true ? '7 5' : it.dash}"` : '';
    let s = `<rect x="${r2(bx)}" y="${r2(by)}" width="${w}" height="${h}" rx="${it.rx ?? 10}" fill="${col(it.fill, COLORS.soft)}" stroke="${col(it.stroke, COLORS.ink)}" stroke-width="${it.width || 1.8}"${dash}/>`;
    const lines = it.lines || [];
    const lh = (it.size || 15) * 1.35;
    const startY = by + h / 2 - ((lines.length - 1) * lh) / 2;
    lines.forEach((ln, i) => {
      s += textEl(bx + w / 2, startY + i * lh, ln, { size: it.size || 15, font: it.font, color: it.color, halo: false, weight: it.weight });
    });
    return s;
  }

  /* arrow: mũi tên (diagram) { arrow:{ from, to }, color, label, pos } — giống segment có đầu mũi tên */
  if (it.arrow && it.arrow.from) {
    return renderItem({ ...it, segment: [it.arrow.from, it.arrow.to], arrow: 'end' }, ctx);
  }

  throw new Error('Item không hợp lệ: ' + JSON.stringify(Object.keys(it)));
}

/* ====================================================================== */
function findFigFiles(dir) {
  const res = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) res.push(...findFigFiles(p));
    else if (e.name.endsWith('.fig.js')) res.push(p);
  }
  return res;
}

if (require.main === module) {
  const root = path.join(__dirname, '..', 'content');
  const filter = process.argv[2];
  // Lọc theo id bài (v1-4-1 chỉ khớp hình "v1-4-1-*", không khớp "v1-4-10-*") hoặc theo chuỗi con của tên file.
  const isId = filter && /^v\d+-\d+-\d+$/.test(filter);
  const files = findFigFiles(root).filter((f) => !filter || (isId ? path.basename(f).startsWith(filter + '-') : path.basename(f).includes(filter)));
  let ok = 0;
  for (const f of files) {
    try {
      delete require.cache[require.resolve(f)];
      const spec = require(f);
      const svg = render(spec, path.basename(f, '.fig.js'));
      const outFile = f.replace(/\.fig\.js$/, '.svg');
      fs.writeFileSync(outFile, svg);
      ok++;
      console.log('  ✓', path.relative(root, outFile));
    } catch (e) {
      console.error('  ✗', path.relative(root, f), '\n    ', e.message);
      process.exitCode = 1;
    }
  }
  console.log(`\n${ok}/${files.length} hình đã sinh.`);
}

module.exports = { render, COLORS };
