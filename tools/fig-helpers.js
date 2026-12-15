/**
 * fig-helpers.js — hàm tiện ích dùng trong các file `*.fig.js` để vẽ những hình phức tạp.
 *
 *   const H = require('../../../../tools/fig-helpers');   // đường dẫn tương đối từ thư mục figures/
 *
 * Mọi hàm trả về MẢNG item để trải vào `items: [...H.riemann(...), ...]`.
 *
 * ---- Hình 2D (type: 'plot', tọa độ dữ liệu) ----
 *   riemann(f, a, b, n, rule, opts)   hình chữ nhật Riemann; rule: 'left' | 'right' | 'mid' | 'trap'
 *   between(f, g, a, b, opts)         tô vùng giữa y=f(x) và y=g(x) trên [a,b]
 *   between_y(f, g, c, d, opts)       tô vùng giữa x=f(y) và x=g(y) trên [c,d] (miền Type II)
 *   polar(r, th0, th1, opts)          đường cong cực r = r(θ)
 *   polarRegion(r1, r2, th0, th1, o)  tô miền cực r1(θ) ≤ r ≤ r2(θ), θ0 ≤ θ ≤ θ1
 *   contour(F, xr, yr, levels, opts)  đường mức F(x,y) = c (marching squares)
 *   vectorField / gradientArrows(...) mũi tên gradient tại các điểm
 *   sequence(a, n0, n1, opts)         các điểm (n, a_n) của dãy số
 *   partialSums(a, n0, n1, opts)      các điểm (n, S_n) của chuỗi
 *
 * ---- Hình 3D (type: 'diagram', tọa độ pixel) ----
 *   const pj = projector({ origin:[x,y], scale, azim, elev })
 *   axes3d(pj, { x:3, y:3, z:3 })     ba trục Ox, Oy, Oz có nhãn
 *   surface(pj, F, xr, yr, opts)      lưới mặt cong z = F(x,y)
 *   curve3d(pj, fx, fy, fz, t0, t1, o) đường cong 3D tham số
 *   plane3d(pj, F, xr, yr, opts)      mặt phẳng (vd. mặt phẳng tiếp xúc), tô mờ
 *   box3d(pj, x0,x1, y0,y1, z0,z1)    hộp chữ nhật (cột Riemann 3D cho tích phân kép)
 */
'use strict';

/* ---------------- 2D ---------------- */
function riemann(f, a, b, n, rule = 'left', opts = {}) {
  const dx = (b - a) / n;
  const items = [];
  for (let i = 0; i < n; i++) {
    const x0 = a + i * dx;
    const x1 = x0 + dx;
    let poly;
    if (rule === 'trap') poly = [[x0, 0], [x0, f(x0)], [x1, f(x1)], [x1, 0]];
    else {
      const xs = rule === 'right' ? x1 : rule === 'mid' ? (x0 + x1) / 2 : x0;
      const h = f(xs);
      poly = [[x0, 0], [x0, h], [x1, h], [x1, 0]];
      if (opts.samplePoints !== false) items.push({ point: [xs, h], r: 3, color: opts.pointColor || 'tangent', layer: 'front' });
    }
    items.push({ polygon: poly, fill: opts.fill || 'area', opacity: opts.opacity ?? 0.35, stroke: opts.stroke || 'area', width: 1.2, layer: 'back' });
  }
  return items;
}

function between(f, g, a, b, opts = {}) {
  const n = opts.n || 200;
  const top = [];
  const bot = [];
  for (let i = 0; i <= n; i++) {
    const x = a + ((b - a) * i) / n;
    top.push([x, f(x)]);
    bot.push([x, g(x)]);
  }
  return [{ polygon: top.concat(bot.reverse()), fill: opts.fill || 'area', opacity: opts.opacity ?? 0.3, layer: 'back' }];
}

function between_y(f, g, c, d, opts = {}) {
  const n = opts.n || 200;
  const left = [];
  const right = [];
  for (let i = 0; i <= n; i++) {
    const y = c + ((d - c) * i) / n;
    left.push([f(y), y]);
    right.push([g(y), y]);
  }
  return [{ polygon: left.concat(right.reverse()), fill: opts.fill || 'area', opacity: opts.opacity ?? 0.3, layer: 'back' }];
}

function polar(r, th0, th1, opts = {}) {
  return [{ param: { x: (t) => r(t) * Math.cos(t), y: (t) => r(t) * Math.sin(t), t: [th0, th1], n: opts.n || 800 }, color: opts.color || 'outer', width: opts.width, dash: opts.dash, label: opts.label }];
}

function polarRegion(r1, r2, th0, th1, opts = {}) {
  const n = opts.n || 300;
  const outer = [];
  const inner = [];
  for (let i = 0; i <= n; i++) {
    const t = th0 + ((th1 - th0) * i) / n;
    outer.push([r2(t) * Math.cos(t), r2(t) * Math.sin(t)]);
    inner.push([r1(t) * Math.cos(t), r1(t) * Math.sin(t)]);
  }
  return [{ polygon: outer.concat(inner.reverse()), fill: opts.fill || 'area', opacity: opts.opacity ?? 0.3, layer: 'back' }];
}

/* Marching squares: trả về các đoạn thẳng nhỏ của đường mức F = c */
function contour(F, xr, yr, levels, opts = {}) {
  const n = opts.n || 120;
  const items = [];
  const colors = opts.colors || ['outer'];
  levels.forEach((c, li) => {
    const segs = [];
    const dx = (xr[1] - xr[0]) / n;
    const dy = (yr[1] - yr[0]) / n;
    const V = (i, j) => F(xr[0] + i * dx, yr[0] + j * dy) - c;
    const lerp = (p, q, vp, vq) => {
      const t = vp / (vp - vq);
      return [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
    };
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const P = [
          [xr[0] + i * dx, yr[0] + j * dy],
          [xr[0] + (i + 1) * dx, yr[0] + j * dy],
          [xr[0] + (i + 1) * dx, yr[0] + (j + 1) * dy],
          [xr[0] + i * dx, yr[0] + (j + 1) * dy],
        ];
        const v = [V(i, j), V(i + 1, j), V(i + 1, j + 1), V(i, j + 1)];
        if (v.some((t) => !Number.isFinite(t))) continue;
        const cross = [];
        for (let k = 0; k < 4; k++) {
          const a = v[k];
          const b = v[(k + 1) % 4];
          if ((a < 0) !== (b < 0)) cross.push(lerp(P[k], P[(k + 1) % 4], a, b));
        }
        if (cross.length === 2) segs.push(cross);
        else if (cross.length === 4) segs.push([cross[0], cross[1]], [cross[2], cross[3]]);
      }
    const color = colors[li % colors.length];
    for (const s of segs) items.push({ polyline: s, color, width: opts.width || 2 });
    if (opts.labels && opts.labelAt && opts.labelAt[li]) items.push({ text: `${opts.labelPrefix || 'c = '}${c}`, at: opts.labelAt[li], color, size: 13, font: 'sans' });
  });
  return items;
}

function gradientArrows(gradF, pts, opts = {}) {
  const k = opts.scale || 0.3;
  return pts.map(([x, y]) => {
    const [gx, gy] = gradF(x, y);
    return { segment: [[x, y], [x + k * gx, y + k * gy]], arrow: 'end', color: opts.color || 'tangent', width: opts.width || 2, head: 8 };
  });
}

function sequence(a, n0, n1, opts = {}) {
  const pts = [];
  for (let n = n0; n <= n1; n++) pts.push([n, a(n)]);
  return [{ points: pts, color: opts.color || 'outer', r: opts.r || 3.5 }];
}

function partialSums(a, n0, n1, opts = {}) {
  const pts = [];
  let s = 0;
  for (let n = n0; n <= n1; n++) {
    s += a(n);
    pts.push([n, s]);
  }
  return [{ points: pts, color: opts.color || 'result', r: opts.r || 3.5 }];
}

/* ---------------- 3D (chiếu song song, dùng với type: 'diagram') ---------------- */
function projector({ origin = [300, 260], scale = 60, azim = -0.6, elev = 0.45 } = {}) {
  // azim: góc quay quanh trục z; elev: góc nâng nhìn từ trên xuống
  const ca = Math.cos(azim), sa = Math.sin(azim), ce = Math.cos(elev), se = Math.sin(elev);
  // Hệ trục THUẬN (quy tắc bàn tay phải). yr = thành phần hướng VỀ PHÍA người nhìn.
  const pj = (x, y, z) => {
    const xr = x * ca - y * sa;
    const yr = -(x * sa + y * ca);
    const sx = xr;
    const sy = z * ce - yr * se; // yr lớn → điểm nằm thấp trên màn hình → gần người nhìn
    return [origin[0] + scale * sx, origin[1] - scale * sy];
  };
  // Độ sâu: càng LỚN càng XA người nhìn. Vẽ theo thứ tự depth giảm dần (sort((a,b)=>b.d-a.d)) = vẽ xa trước, gần sau.
  pj.depth = (x, y, z) => {
    const yr = -(x * sa + y * ca);
    return -(yr * ce + z * se);
  };
  return pj;
}

function axes3d(pj, len = { x: 3, y: 3, z: 3 }, opts = {}) {
  const O = pj(0, 0, 0);
  const lab = opts.labels || ['x', 'y', 'z'];
  const ends = [pj(len.x, 0, 0), pj(0, len.y, 0), pj(0, 0, len.z)];
  const items = [];
  ends.forEach((E, i) => {
    items.push({ segment: [O, E], arrow: 'end', color: 'axis', width: 1.5, head: 9 });
    items.push({ text: lab[i], at: [E[0] + (i === 2 ? 12 : 8), E[1] + (i === 2 ? 0 : 14)], italic: true, size: 16, color: 'axis' });
  });
  return items;
}

function surface(pj, F, xr, yr, opts = {}) {
  const n = opts.n || 16;
  const items = [];
  const style = { color: opts.color || 'outer', width: opts.width || 1.2 };
  if (opts.fill !== false) {
    const cells = [];
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const xa = xr[0] + ((xr[1] - xr[0]) * i) / n, xb = xr[0] + ((xr[1] - xr[0]) * (i + 1)) / n;
        const ya = yr[0] + ((yr[1] - yr[0]) * j) / n, yb = yr[0] + ((yr[1] - yr[0]) * (j + 1)) / n;
        const q = [[xa, ya], [xb, ya], [xb, yb], [xa, yb]];
        if (q.some(([x, y]) => !Number.isFinite(F(x, y)))) continue;
        const zc = F((xa + xb) / 2, (ya + yb) / 2);
        cells.push({ d: pj.depth((xa + xb) / 2, (ya + yb) / 2, zc), poly: q.map(([x, y]) => pj(x, y, F(x, y))) });
      }
    cells.sort((a, b) => b.d - a.d);
    return cells.map((c) => ({ polygon: c.poly, fill: opts.fillColor || 'blueSoft', opacity: opts.opacity ?? 0.95, stroke: style.color, width: opts.width || 0.8 }));
  }
  for (let i = 0; i <= n; i++) {
    const x = xr[0] + ((xr[1] - xr[0]) * i) / n;
    const line = [];
    for (let j = 0; j <= 60; j++) {
      const y = yr[0] + ((yr[1] - yr[0]) * j) / 60;
      line.push(pj(x, y, F(x, y)));
    }
    items.push({ polyline: line, ...style });
  }
  for (let j = 0; j <= n; j++) {
    const y = yr[0] + ((yr[1] - yr[0]) * j) / n;
    const line = [];
    for (let i = 0; i <= 60; i++) {
      const x = xr[0] + ((xr[1] - xr[0]) * i) / 60;
      line.push(pj(x, y, F(x, y)));
    }
    items.push({ polyline: line, ...style });
  }
  return items;
}

function curve3d(pj, fx, fy, fz, t0, t1, opts = {}) {
  const pts = [];
  const n = opts.n || 200;
  for (let i = 0; i <= n; i++) {
    const t = t0 + ((t1 - t0) * i) / n;
    pts.push(pj(fx(t), fy(t), fz(t)));
  }
  return [{ polyline: pts, color: opts.color || 'tangent', width: opts.width || 2.5, dash: opts.dash }];
}

function plane3d(pj, F, xr, yr, opts = {}) {
  const c = [[xr[0], yr[0]], [xr[1], yr[0]], [xr[1], yr[1]], [xr[0], yr[1]]].map(([x, y]) => pj(x, y, F(x, y)));
  return [{ polygon: c, fill: opts.fill || 'redSoft', opacity: opts.opacity ?? 0.6, stroke: opts.stroke || 'tangent', width: 1.4 }];
}

function box3d(pj, x0, x1, y0, y1, z0, z1, opts = {}) {
  const V = (x, y, z) => pj(x, y, z);
  const faces = [
    [V(x0, y0, z1), V(x1, y0, z1), V(x1, y1, z1), V(x0, y1, z1)], // nắp trên
    [V(x0, y0, z0), V(x1, y0, z0), V(x1, y0, z1), V(x0, y0, z1)], // mặt trước
    [V(x1, y0, z0), V(x1, y1, z0), V(x1, y1, z1), V(x1, y0, z1)], // mặt bên
  ];
  return faces.map((f) => ({ polygon: f, fill: opts.fill || 'orangeSoft', opacity: opts.opacity ?? 0.9, stroke: opts.stroke || 'inner', width: 1 }));
}

module.exports = { riemann, between, between_y, polar, polarRegion, contour, gradientArrows, sequence, partialSums, projector, axes3d, surface, curve3d, plane3d, box3d };
