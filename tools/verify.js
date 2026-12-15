#!/usr/bin/env node
/**
 * verify.js — kiểm tra BẰNG SỐ mọi đáp số trong các file `*.verify.js` của nội dung.
 *
 *   node tools/verify.js          # chạy tất cả
 *   node tools/verify.js 3-6      # chỉ chạy file có tên chứa "3-6"
 *
 * Mỗi file `*.verify.js` export một mảng các phép kiểm tra:
 *   { name, f, df, at: [...] }        đạo hàm df khớp sai phân trung tâm của f tại các điểm `at`
 *   { name, f, d2f, at: [...] }       đạo hàm cấp hai d2f khớp sai phân cấp hai của f
 *   { name, f, value, at }            f'(at) (tính bằng số) bằng `value`
 *   { name, got, expect }             hai số bằng nhau (dùng cho phép tính số học, tra bảng)
 *   { name, same: [F, G], at: [...] } hai biểu thức F(x), G(x) bằng nhau (kiểm tra rút gọn, biến đổi)
 *   { name, check: () => true|string } kiểm tra tùy ý; trả về chuỗi = thông báo lỗi
 */
'use strict';
const fs = require('fs');
const path = require('path');

const H1 = 1e-5;
const H2 = 1e-4;
const d1 = (f, x) => (f(x + H1) - f(x - H1)) / (2 * H1);
const d2 = (f, x) => (f(x + H2) - 2 * f(x) + f(x - H2)) / (H2 * H2);
const close = (a, b, rel) => Math.abs(a - b) <= rel * Math.max(1, Math.abs(a), Math.abs(b));
const fmt = (v) => (Number.isFinite(v) ? +v.toPrecision(10) : String(v));

const DEFAULT_POINTS = [-1.3, -0.4, 0.35, 0.9, 1.7, 2.6];

function runCheck(c) {
  if (c.check) {
    const r = c.check();
    return r === true ? null : String(r || 'check() trả về false');
  }
  if (c.got !== undefined) {
    return close(c.got, c.expect, 1e-9) ? null : `được ${fmt(c.got)}, mong đợi ${fmt(c.expect)}`;
  }
  if (c.same) {
    const [F, G] = c.same;
    let n = 0;
    for (const x of c.at || DEFAULT_POINTS) {
      const a = F(x);
      const b = G(x);
      if (!Number.isFinite(a) && !Number.isFinite(b)) continue;
      n++;
      if (!close(a, b, 1e-9)) return `tại x=${x}: ${fmt(a)} ≠ ${fmt(b)}`;
    }
    return n ? null : 'không có điểm nào để so sánh (mọi giá trị đều không xác định)';
  }
  if (c.df) {
    let n = 0;
    for (const x of c.at || DEFAULT_POINTS) {
      const num = d1(c.f, x);
      const claim = c.df(x);
      if (!Number.isFinite(num) && !Number.isFinite(claim)) continue;
      n++;
      if (!close(num, claim, 1e-6)) return `tại x=${x}: công thức cho ${fmt(claim)}, tính bằng số được ${fmt(num)}`;
    }
    return n ? null : 'không có điểm nào để so sánh (mọi giá trị đều không xác định)';
  }
  if (c.d2f) {
    for (const x of c.at || DEFAULT_POINTS) {
      const num = d2(c.f, x);
      const claim = c.d2f(x);
      if (!close(num, claim, 1e-4)) return `tại x=${x}: công thức cho ${fmt(claim)}, tính bằng số được ${fmt(num)}`;
    }
    return null;
  }
  if (c.value !== undefined) {
    const num = d1(c.f, c.at);
    return close(num, c.value, 1e-6) ? null : `f'(${c.at}) tính bằng số = ${fmt(num)}, đáp số ghi ${fmt(c.value)}`;
  }
  return 'phép kiểm tra không hợp lệ';
}

function findFiles(dir) {
  const res = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) res.push(...findFiles(p));
    else if (e.name.endsWith('.verify.js')) res.push(p);
  }
  return res;
}

if (require.main === module) {
  const root = path.join(__dirname, '..', 'content');
  const filter = process.argv[2];
  let pass = 0;
  let fail = 0;
  const COURSE = require('../content/_course.js');
  const byId = Object.fromEntries(COURSE.lessons.map((l) => [l.id, l.file.replace(/\.md$/, '.verify.js')]));
  for (const file of findFiles(root).filter((f) => !filter || path.basename(f).includes(filter) || path.relative(root, f).replace(/\\/g, '/') === byId[filter])) {
    console.log('\n' + path.relative(root, file));
    for (const c of require(file)) {
      let err;
      try {
        err = runCheck(c);
      } catch (e) {
        err = 'lỗi khi chạy: ' + e.message;
      }
      if (err) {
        fail++;
        console.log(`  ✗ ${c.name}\n      ${err}`);
      } else {
        pass++;
        console.log(`  ✓ ${c.name}`);
      }
    }
  }
  console.log(`\n${pass} đạt, ${fail} lỗi.`);
  if (fail) process.exitCode = 1;
}

module.exports = { runCheck, d1, d2 };
