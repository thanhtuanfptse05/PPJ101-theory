#!/usr/bin/env node
/**
 * build.js — sinh WEBSITE TĨNH hoàn chỉnh (HTML + CSS + JS thuần) từ nội dung Markdown.
 *
 *   node tools/build.js              # xuất ra dist/
 *   node tools/build.js --out docs   # xuất ra docs/ (nếu muốn GitHub Pages "Deploy from branch /docs")
 *
 * Website đầu ra không cần server, không cần Node, không gọi mạng:
 * công thức đã được KaTeX render sẵn, hình SVG nhúng thẳng vào trang.
 * Mọi đường dẫn là tương đối nên chạy được cả khi mở file trực tiếp lẫn trên GitHub Pages (/<repo>/).
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { marked } = require('marked');
const P = require('./preview.js');
const { practice, renderPractice } = require('./practice.cjs');
const { setRuns, usedRuns } = require('./code-highlight.cjs');
const { load } = require('./run-java.cjs');

const ROOT = path.join(__dirname, '..');
const CONTENT = path.join(ROOT, 'content');
const SITE_SRC = path.join(ROOT, 'site');
const outArg = process.argv.indexOf('--out');
const OUT = path.join(ROOT, outArg > -1 ? process.argv[outArg + 1] : 'dist');
const COURSE = P.COURSE;
// Mã phiên bản gắn vào đường dẫn CSS/JS để trình duyệt không dùng bản cũ sau mỗi lần build
const crypto = require('crypto');
const ASSET_V = crypto.createHash('md5').update(['css/site.css', 'css/code.css', 'js/site.js'].map((f) => fs.readFileSync(path.join(__dirname, '../site/assets', f))).join('')).digest('hex').slice(0, 8);

/* Mọi chữ riêng của môn học lấy từ content/_course.js (mục course.site). Xem template/content/_course.example.js */
const SITE = Object.assign(
  {
    name: `${COURSE.code} · ${COURSE.nameVi || COURSE.name}`,
    brandSub: COURSE.nameVi || COURSE.name,
    mark: '∑',
    eyebrow: COURSE.code,
    heroTitle: `${COURSE.nameVi || COURSE.name} — toàn bộ lý thuyết`,
    heroLead: '',
    description: `Toàn bộ lý thuyết môn ${COURSE.code} ${COURSE.name}.`,
    sourcesHtml: '',
    sessionLength: '',
  },
  COURSE.site || {}
);
const TAG_LABEL = Object.assign({ core: '', extra: 'Bổ sung', 'taught-not-tested': 'Có dạy, ngoài phạm vi thi', appendix: 'Ngoài syllabus' }, COURSE.tagLabels || {});
const SITE_NAME = SITE.name;
const NSESS = COURSE.sessions.length;
const volShort = (v) => v.short || `V${v.vol}`;
const VOL_BY_NO = Object.fromEntries(COURSE.volumes.map((v) => [v.vol, v]));
const lessonTag = (l) => `${VOL_BY_NO[l.vol].abbr || `V${l.vol}`} §${l.section}`;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stripTags = (s) => String(s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const lessonHref = (id, root) => `${root}bai/${id}.html`;

const report = { katex: [], warnings: [], missing: [] };

/* ====================== Render một bài ====================== */
function renderLesson(lesson) {
  const file = path.join(CONTENT, lesson.file);
  if (!fs.existsSync(file)) {
    report.missing.push(lesson.id);
    return null;
  }
  const src = fs.readFileSync(file, 'utf8');
  const [meta, body] = P.parseFrontMatter(src.replace(/\r/g, ''));
  const errors = [];
  setRuns(load(lesson.id));
  const ctx = { dir: path.dirname(file), figNo: 0, exampleCount: 0, warnings: [] };
  let exercise;
  try {
    exercise = practice(body);
  } catch (error) {
    throw new Error(lesson.id + ' · ' + error.message);
  }
  const [protectedSrc0, store] = P.protectMath(body.replace(exercise.raw, '\n\nPRACTICEHERE\n\n'), errors);
  const protectedSrc = P.resolveWikiLinks(protectedSrc0, (id) => `${id}.html`, ctx.warnings);
  const tree = P.parseBlocks(protectedSrc);
  let html = P.makeRenderer(ctx)(tree).replace('<p>PRACTICEHERE</p>', () =>
    renderPractice(exercise, s => marked.parse(P.resolveWikiLinks(s, id => id + '.html', ctx.warnings))));

  // Vết chạy từng dòng cho nút “Chạy từng dòng” trong site.js
  html += '<script type="application/json" id="runs">' + JSON.stringify(usedRuns()).replace(/</g, '\\u003c') + '</script>';

  if (!html.includes('<section class="practice">')) throw Error('Thiếu phần thực hành ' + lesson.id);
  // Tiêu đề h1 lấy riêng ra để đặt trong phần đầu trang
  let h1 = '';
  html = html.replace(/<h1>([\s\S]*?)<\/h1>/, (_, inner) => {
    h1 = inner;
    return '';
  });
  const toc = [];
  const used = new Set();
  html = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner) => {
    let id = P.slug(stripTags(inner)) || 'muc';
    while (used.has(id)) id += '-2';
    used.add(id);
    toc.push({ id, text: inner });
    return `<h2 id="${id}"><a class="anchor" href="#${id}" aria-hidden="true">#</a>${inner}</h2>`;
  });
  html = P.restoreMath(html, store);
  h1 = P.restoreMath(h1, store);
  for (const t of toc) t.html = P.restoreMath(t.text, store);

  // Bảng công thức và thuật ngữ để gom sang trang tổng hợp
  const formulas = [...html.matchAll(/<section class="box box-formulas">([\s\S]*?)<\/section>/g)].map((m) => m[0]);
  const glossary = [];
  const gIdx = toc.findIndex((t) => /thuật ngữ/i.test(stripTags(t.text)));
  if (gIdx > -1) {
    const start = html.indexOf(`id="${toc[gIdx].id}"`);
    const next = gIdx + 1 < toc.length ? html.indexOf(`id="${toc[gIdx + 1].id}"`) : html.length;
    const part = html.slice(start, next);
    for (const row of part.matchAll(/<tr>\s*<td[^>]*>([\s\S]*?)<\/td>\s*<td[^>]*>([\s\S]*?)<\/td>/g)) glossary.push([row[1].trim(), row[2].trim()]);
  }
  // Chỉ mục tìm kiếm: tiêu đề mục + tiêu đề khối + thuật ngữ
  const boxTitles = [...html.matchAll(/<span class="title">([\s\S]*?)<\/span>/g)].map((m) => stripTags(m[1]));

  for (const e of errors) report.katex.push(`${lesson.id}: ${e}`);
  for (const w of ctx.warnings) report.warnings.push(`${lesson.id}: ${w}`);
  return { meta, html, h1, toc, formulas, glossary, boxTitles, figs: ctx.figNo, examples: ctx.exampleCount };
}

/* ====================== Khung trang ====================== */
function navTree(root, currentId, done) {
  const parts = [];
  for (const v of COURSE.volumes) {
    parts.push(`<div class="nav-vol">${esc(v.title)}</div>`);
    for (const c of v.chapters) {
      const open = c.lessons.some((l) => l.id === currentId) ? ' open' : '';
      const items = c.lessons
        .map((l) => {
          const cls = ['nav-link', l.id === currentId ? 'current' : '', done.has(l.id) ? '' : 'missing'].filter(Boolean).join(' ');
          const tag = TAG_LABEL[l.tag] ? `<span class="tag tag-${l.tag}">${TAG_LABEL[l.tag]}</span>` : '';
          return `<li><a class="${cls}" data-id="${l.id}" href="${lessonHref(l.id, root)}"${l.id === currentId ? ' aria-current="page"' : ''}><span class="sec">${l.section}</span><span class="t">${esc(l.studyTitle)}</span>${tag}</a></li>`;
        })
        .join('');
      parts.push(`<details class="nav-ch"${open}><summary><span class="ch-no">Ch.${c.ch}</span> ${esc(c.titleVi)}</summary><ul>${items}</ul></details>`);
    }
  }
  return parts.join('\n');
}

function page({ root, title, desc = '', body, currentId = null, toc = '', bodyClass = '', built }) {
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc || SITE.description)}">
<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${root}assets/katex/katex.min.css">
<link rel="stylesheet" href="${root}assets/css/site.css?v=${ASSET_V}">
<link rel="stylesheet" href="${root}assets/css/code.css?v=${ASSET_V}">
<script>(function(){try{var t=localStorage.getItem('ppj101-theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t;}catch(e){}})();</script>
</head>
<body class="${bodyClass}" data-root="${root}"${currentId ? ` data-lesson="${currentId}"` : ''}>
<a class="skip" href="#noi-dung">Bỏ qua tới nội dung</a>
<header class="topbar">
  <button class="icon-btn menu-btn" type="button" aria-label="Mở mục lục" aria-controls="sidebar" aria-expanded="false">☰</button>
  <a class="brand" href="${root}index.html"><span class="brand-mark">${esc(SITE.mark)}</span><span>${esc(COURSE.code)} <small>${esc(SITE.brandSub)}</small></span></a>
  <nav class="top-links" aria-label="Trang tổng hợp">
    <a href="${root}lo-trinh.html">Lộ trình</a>
    <a href="${root}on-thi.html">Ôn thi</a>
    <a href="${root}cong-thuc.html">Công thức</a>
    <a href="${root}thuat-ngu.html">Thuật ngữ</a>
  </nav>
  <div class="search">
    <input id="search-input" type="search" placeholder="Tìm bài, công thức, thuật ngữ…  ( / )" autocomplete="off" aria-label="Tìm kiếm">
    <div id="search-results" class="search-results" role="listbox" hidden></div>
  </div>
  <button class="icon-btn theme-btn" type="button" aria-label="Đổi giao diện sáng/tối" title="Sáng / tối">◐</button>
</header>
<div class="shell">
  <aside id="sidebar" class="sidebar" aria-label="Mục lục môn học">
    <div class="side-links">
      <a href="${root}index.html">Trang chủ</a><a href="${root}lo-trinh.html">Lộ trình ${NSESS} buổi</a><a href="${root}on-thi.html">Bản đồ ôn thi</a><a href="${root}cong-thuc.html">Bảng công thức</a><a href="${root}thuat-ngu.html">Thuật ngữ Anh–Việt</a>
    </div>
    ${navTree(root, currentId, built)}
  </aside>
  <div class="overlay" hidden></div>
  <main id="noi-dung" class="main">
${body}
    <footer class="site-footer">
      <p>${SITE.sourcesHtml || 'Tài liệu học tập phi thương mại.'}</p>
    </footer>
  </main>
  ${toc ? `<nav class="page-toc" aria-label="Trong bài này"><div class="toc-title">Trong bài này</div>${toc}</nav>` : ''}
</div>
<script src="${root}assets/js/search-index.js?v=${ASSET_V}" defer></script>
<script src="${root}assets/js/site.js?v=${ASSET_V}" defer></script>
</body>
</html>
`;
}

/* ====================== Trang bài học ====================== */
function lessonPage(lesson, r, prev, next, built) {
  const root = '../';
  const v = COURSE.volumes.find((x) => x.vol === lesson.vol);
  const c = v.chapters.find((x) => x.ch === lesson.ch);
  const chips = [
    `<span class="chip">${esc(volShort(v))} · Ch.${c.ch}</span>`,
    lesson.sessions.length ? `<span class="chip">Buổi ${lesson.sessions.join(', ')}</span>` : '<span class="chip">Tự học</span>',
    ...lesson.clo.map((x) => `<span class="chip" title="${esc(COURSE.clos[x] || '')}">${x}</span>`),
    ...lesson.exams.map((x) => `<a class="chip chip-exam" href="${root}on-thi.html#${x}">${x}</a>`),
    TAG_LABEL[lesson.tag] ? `<span class="chip chip-tag tag-${lesson.tag}">${TAG_LABEL[lesson.tag]}</span>` : '',
  ].join('');
  const rel = (ids, label) => {
    const items = (ids || []).map((id) => P.LESSON_BY_ID[id]).filter(Boolean);
    if (!items.length) return '';
    return `<div class="rel"><span class="rel-label">${label}</span>${items.map((l) => `<a href="${l.id}.html">§${l.section} ${esc(l.titleVi)}</a>`).join('')}</div>`;
  };
  const toc = `<ol>${r.toc.map((t) => `<li><a href="#${t.id}">${stripTags(t.html) === t.html ? t.html : t.html}</a></li>`).join('')}</ol>`;
  const pn = (l, dir) =>
    l ? `<a class="pn pn-${dir}" href="${l.id}.html"><span>${dir === 'prev' ? '← Bài trước' : 'Bài sau →'}</span><b>§${l.section} ${esc(l.titleVi)}</b></a>` : '<span></span>';
  const body = `
    <nav class="crumbs" aria-label="Vị trí"><a href="${root}index.html">Trang chủ</a> › <span>${esc(v.title)}</span> › <span>Ch.${c.ch} ${esc(c.titleVi)}</span></nav>
    <article class="lesson">
      <h1>${lesson.section} · ${esc(lesson.studyTitle)}</h1>
      <details class="lesson-meta"><summary>Học trước bài nào? · Thông tin buổi học</summary>
        <p>${esc(lesson.titleVi)} (${esc(lesson.title)})</p>
        <div class="chips">${chips}</div>
        ${rel(r.meta.prereq, 'Cần học trước:') || '<p>Bạn có thể bắt đầu ngay từ đây.</p>'}
      </details>
      ${r.html}
      <div class="lesson-tools">
        <button type="button" class="btn btn-done" data-id="${lesson.id}">☐ Đánh dấu đã học</button>
        <button type="button" class="btn btn-toggle-all">Mở tất cả lời giải</button>
        <button type="button" class="btn" onclick="window.print()">In / lưu PDF</button>
      </div>
      ${rel(r.meta.next, 'Học tiếp:')}
    </article>
    <nav class="prevnext" aria-label="Chuyển bài">${pn(prev, 'prev')}${pn(next, 'next')}</nav>`;
  return page({ root, title: `§${lesson.section} ${lesson.title} — ${lesson.titleVi} | ${SITE_NAME}`, desc: `${lesson.titleVi}: lý thuyết, công thức, ví dụ giải mẫu ${COURSE.code}.`, body, currentId: lesson.id, toc, bodyClass: 'page-lesson', built });
}

function placeholderPage(lesson, prev, next, built) {
  const body = `<article class="lesson"><h1>§${lesson.section} ${esc(lesson.title)}</h1><p class="subtitle">${esc(lesson.titleVi)}</p><div class="box box-note"><div class="box-body"><p>Bài này đang được biên soạn.</p></div></div></article>`;
  return page({ root: '../', title: `§${lesson.section} ${lesson.title} | ${SITE_NAME}`, body, currentId: lesson.id, bodyClass: 'page-lesson', built });
}

/* ====================== Trang tổng hợp ====================== */
function homePage(stats, built) {
  const root = '';
  const vols = COURSE.volumes
    .map(
      (v) => `
    <section class="vol-block">
      <div class="vol-head"><h2>${esc(v.title)}</h2><div class="progress" data-progress="${v.chapters.flatMap((c) => c.lessons.map((l) => l.id)).join(',')}"><div class="bar"><i></i></div><span class="pct"></span></div></div>
      <div class="ch-grid">${v.chapters
        .map(
          (c) => `<div class="ch-card"><h3><span class="ch-no">Ch.${c.ch}</span> ${esc(c.titleVi)}</h3><p class="ch-en">${esc(c.title)}</p><ol>${c.lessons
            .map((l) => `<li><a class="nav-link" data-id="${l.id}" href="bai/${l.id}.html"><span class="sec">${l.section}</span> ${esc(l.studyTitle)}${TAG_LABEL[l.tag] ? ` <span class="tag tag-${l.tag}">${TAG_LABEL[l.tag]}</span>` : ''}</a></li>`)
            .join('')}</ol></div>`
        )
        .join('')}</div>
    </section>`
    )
    .join('');
  const body = `
    <section class="hero">
      <p class="eyebrow">${esc(SITE.eyebrow)}</p>
      <h1>${esc(SITE.heroTitle)}</h1>
      <p class="lead">${SITE.heroLead}</p>
      <div class="stats">
        <div><b>${stats.lessons}</b><span>bài học</span></div>
        <div><b>${stats.examples}</b><span>ví dụ giải mẫu</span></div>
        <div><b>${stats.figs}</b><span>hình minh họa</span></div>
        <div><b>${NSESS}</b><span>buổi học</span></div>
      </div>
      <div class="progress big" data-progress="${COURSE.lessons.map((l) => l.id).join(',')}"><div class="bar"><i></i></div><span class="pct"></span></div>
      <div class="hero-links">
        <a class="btn btn-primary" id="continue-link" href="bai/${COURSE.lessons[0].id}.html">Bắt đầu học →</a>
        <a class="btn" href="bai/v1-1-3.html">Viết lời chào đầu tiên</a>
        <a class="btn" href="lo-trinh.html">Lộ trình ${NSESS} buổi</a>
        <a class="btn" href="on-thi.html">Bản đồ ôn thi</a>
        <a class="btn" href="cong-thuc.html">Bảng công thức</a>
      </div>
    </section>
    <section class="info-grid">
      <div class="card"><h2>Cách tính điểm</h2><table><tbody>${COURSE.grading.map(([a, b]) => `<tr><td>${a}</td><td><b>${b}</b></td></tr>`).join('')}</tbody></table></div>
      <div class="card"><h2>Điều kiện qua môn</h2><ul>${COURSE.passRules.map((x) => `<li>${x}</li>`).join('')}</ul></div>
      <div class="card"><h2>Cách dùng trang này</h2><ul><li>Học theo thứ tự ở thanh bên trái, hoặc theo <a href="lo-trinh.html">từng buổi</a>.</li><li>Tự giải trước rồi mới bấm <b>“Xem lời giải”</b>.</li><li>Bấm <b>“Đánh dấu đã học”</b> để theo dõi tiến độ (lưu trên máy bạn).</li><li>Gõ <kbd>/</kbd> để tìm nhanh.</li></ul></div>
    </section>
    ${vols}`;
  return page({ root, title: `${SITE_NAME} — ${SITE.heroTitle}`, body, bodyClass: 'page-home', built });
}

function schedulePage(built) {
  const rows = COURSE.sessions
    .map((s) => {
      if (s.type === 'test') {
        const e = COURSE.exams[s.exam];
        return `<tr class="row-test"><td>${s.no}</td><td><a href="on-thi.html#${s.exam}"><b>${e.name}</b></a> — ${e.format}<br><small>Phạm vi: ${e.scope}</small></td><td>${e.clo}</td></tr>`;
      }
      const ls = s.lessons.map((id) => P.LESSON_BY_ID[id]);
      const links = ls.map((l) => `<a class="nav-link" data-id="${l.id}" href="bai/${l.id}.html">§${l.section} ${esc(l.titleVi)}</a>`).join('<br>');
      const clo = [...new Set(ls.flatMap((l) => l.clo))].join(', ');
      return `<tr><td>${s.no}</td><td>${s.note ? `<i>${s.note}</i><br>` : ''}${links}</td><td>${clo}</td></tr>`;
    })
    .join('');
  const self = COURSE.lessons.filter((l) => !l.sessions.length);
  const body = `<article class="lesson wide"><h1>Lộ trình ${NSESS} buổi</h1><p class="subtitle">Theo đề cương ${esc(COURSE.code)}${SITE.sessionLength ? ` (1 buổi = ${esc(SITE.sessionLength)})` : ''}. Bấm vào tên bài để học.</p>
    <table class="schedule"><thead><tr><th>Buổi</th><th>Nội dung</th><th>CLO</th></tr></thead><tbody>${rows}</tbody></table>
    <h2 id="tu-hoc">Các bài tự học (không có buổi riêng)</h2><ul>${self.map((l) => `<li><a href="bai/${l.id}.html">§${l.section} ${esc(l.titleVi)}</a> <span class="tag tag-${l.tag}">${TAG_LABEL[l.tag]}</span></li>`).join('')}</ul></article>`;
  return page({ root: '', title: `Lộ trình ${NSESS} buổi | ${SITE_NAME}`, body, built });
}

function examPage(built) {
  const order = Object.keys(COURSE.exams);
  const cards = order
    .map((k) => {
      const e = COURSE.exams[k];
      const ls = COURSE.lessons.filter((l) => l.exams.includes(k));
      return `<section class="exam-card" id="${k}"><div class="exam-head"><h2>${k} · ${e.name}</h2><span class="weight">${e.weight}</span></div>
      <p><b>Hình thức:</b> ${e.format}${e.session ? ` · <b>Buổi ${e.session}</b>` : ''}</p><p><b>CLO:</b> ${e.clo} · <b>Phạm vi:</b> ${e.scope}</p>
      <div class="progress" data-progress="${ls.map((l) => l.id).join(',')}"><div class="bar"><i></i></div><span class="pct"></span></div>
      <ol class="exam-list">${ls.map((l) => `<li><a class="nav-link" data-id="${l.id}" href="bai/${l.id}.html"><span class="sec">${lessonTag(l)}</span> ${esc(l.titleVi)}</a></li>`).join('')}</ol></section>`;
    })
    .join('');
  const outside = COURSE.lessons.filter((l) => l.tag === 'appendix' || l.tag === 'taught-not-tested');
  const body = `<article class="lesson wide"><h1>Bản đồ ôn thi</h1><p class="subtitle">Mỗi bài kiểm tra gồm những bài học nào. Thanh tiến độ dựa trên các bài bạn đã đánh dấu “đã học”.</p>
  ${SITE.examTipsHtml ? `<div class="box box-strategy"><div class="box-head"><span class="kind">Chiến lược</span><span class="title">${SITE.examTipsTitle || 'Cách ôn thi'}</span></div><div class="box-body">${SITE.examTipsHtml}</div></div>` : ''}
  <div class="exam-grid">${cards}</div>
  <h2 id="ngoai-pham-vi">Ngoài phạm vi kiểm tra định kỳ</h2><ul>${outside.map((l) => `<li><a href="bai/${l.id}.html">${lessonTag(l)} ${esc(l.titleVi)}</a> <span class="tag tag-${l.tag}">${TAG_LABEL[l.tag]}</span></li>`).join('')}</ul></article>`;
  return page({ root: '', title: `Bản đồ ôn thi | ${SITE_NAME}`, body, built });
}

function formulasPage(results, built) {
  const parts = [];
  for (const v of COURSE.volumes)
    for (const c of v.chapters) {
      const blocks = c.lessons
        .filter((l) => results[l.id] && results[l.id].formulas.length)
        .map((l) => `<div class="formula-item"><h3><a href="bai/${l.id}.html">§${l.section} ${esc(l.titleVi)}</a></h3>${results[l.id].formulas.join('').replace(/href="(v\d-\d+-\d+\.html)"/g, 'href="bai/$1"')}</div>`)
        .join('');
      if (blocks) parts.push(`<h2 id="v${v.vol}-ch${c.ch}">${esc(volShort(v))} · Ch.${c.ch} ${esc(c.titleVi)}</h2>${blocks}`);
    }
  const body = `<article class="lesson wide"><h1>Bảng công thức toàn môn</h1><p class="subtitle">Gom từ mục “Tóm tắt công thức” của từng bài. Bấm “In / lưu PDF” để có bản giấy.</p><div class="lesson-tools"><button type="button" class="btn" onclick="window.print()">In / lưu PDF</button></div>${parts.join('')}</article>`;
  return page({ root: '', title: `Bảng công thức | ${SITE_NAME}`, body, bodyClass: 'page-formulas', built });
}

function glossaryPage(results, built) {
  const map = new Map();
  for (const l of COURSE.lessons) {
    const r = results[l.id];
    if (!r) continue;
    for (const [en, vi] of r.glossary) {
      const key = stripTags(en).toLowerCase();
      if (!key) continue;
      if (!map.has(key)) map.set(key, { en, vi, lessons: [] });
      const it = map.get(key);
      if (!it.lessons.includes(l)) it.lessons.push(l);
    }
  }
  const items = [...map.entries()].sort((a, b) => a[0].localeCompare(b[0]));
  const body = `<article class="lesson wide"><h1>Thuật ngữ Anh – Việt</h1><p class="subtitle">${items.length} thuật ngữ, gom từ mục “Thuật ngữ” của các bài. Gõ để lọc.</p>
  <input class="filter" id="glossary-filter" type="search" placeholder="Lọc thuật ngữ…" aria-label="Lọc thuật ngữ">
  <table class="glossary"><thead><tr><th>English</th><th>Tiếng Việt</th><th>Xuất hiện ở bài</th></tr></thead><tbody>${items
    .map(([, it]) => `<tr><td>${it.en}</td><td>${it.vi}</td><td>${it.lessons.map((l) => `<a href="bai/${l.id}.html">${lessonTag(l)}</a>`).join(', ')}</td></tr>`)
    .join('')}</tbody></table></article>`;
  return page({ root: '', title: `Thuật ngữ Anh – Việt | ${SITE_NAME}`, body, built });
}

function notFoundPage(built) {
  // 404 có thể được phục vụ ở bất kỳ đường dẫn nào → dùng đường dẫn tuyệt đối không được (không biết tên repo), nên chỉ đưa link về trang chủ bằng JS.
  const body = `<article class="lesson"><h1>Không tìm thấy trang</h1><p>Trang bạn tìm không tồn tại. <a id="home-404" href="index.html">Về trang chủ</a>.</p></article>`;
  return page({ root: '', title: `Không tìm thấy | ${SITE_NAME}`, body, built });
}

/* ====================== Build ====================== */
function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  fs.cpSync(src, dst, { recursive: true });
}

function main() {
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(path.join(OUT, 'bai'), { recursive: true });

  const results = {};
  for (const l of COURSE.lessons) {
    try {
      const r = renderLesson(l);
      if (r) results[l.id] = r;
    } catch (e) {
      report.warnings.push(`${l.id}: LỖI render — ${e.message}`);
    }
  }
  const built = new Set(Object.keys(results));

  const list = COURSE.lessons;
  list.forEach((l, i) => {
    const html = results[l.id] ? lessonPage(l, results[l.id], list[i - 1], list[i + 1], built) : placeholderPage(l, list[i - 1], list[i + 1], built);
    fs.writeFileSync(path.join(OUT, 'bai', `${l.id}.html`), html);
  });

  const stats = {
    lessons: built.size,
    examples: Object.values(results).reduce((s, r) => s + r.examples, 0),
    figs: Object.values(results).reduce((s, r) => s + r.figs, 0),
  };
  fs.writeFileSync(path.join(OUT, 'index.html'), homePage(stats, built));
  fs.writeFileSync(path.join(OUT, 'lo-trinh.html'), schedulePage(built));
  fs.writeFileSync(path.join(OUT, 'on-thi.html'), examPage(built));
  fs.writeFileSync(path.join(OUT, 'cong-thuc.html'), formulasPage(results, built));
  fs.writeFileSync(path.join(OUT, 'thuat-ngu.html'), glossaryPage(results, built));
  fs.writeFileSync(path.join(OUT, '404.html'), notFoundPage(built));

  // Tài nguyên tĩnh
  copyDir(path.join(SITE_SRC, 'assets'), path.join(OUT, 'assets'));
  fs.mkdirSync(path.join(OUT, 'assets/katex'), { recursive: true });
  fs.cpSync(path.join(ROOT, 'node_modules/katex/dist/katex.min.css'), path.join(OUT, 'assets/katex/katex.min.css'));
  fs.cpSync(path.join(ROOT, 'node_modules/katex/dist/fonts'), path.join(OUT, 'assets/katex/fonts'), { recursive: true });
  fs.writeFileSync(path.join(OUT, '.nojekyll'), '');

  // Chỉ mục tìm kiếm (file JS để chạy được cả khi mở bằng file://)
  const index = list
    .filter((l) => results[l.id])
    .map((l) => {
      const r = results[l.id];
      return {
        id: l.id,
        s: `${lessonTag(l)}`,
        t: l.studyTitle,
        e: l.title,
        h: r.toc.map((t) => stripTags(t.html)),
        b: [l.titleVi, ...r.boxTitles],
        g: r.glossary.map(([en, vi]) => `${stripTags(en)} — ${stripTags(vi)}`),
      };
    });
  const pages = [
    { u: 'lo-trinh.html', t: `Lộ trình ${NSESS} buổi` },
    { u: 'on-thi.html', t: `Bản đồ ôn thi (${Object.keys(COURSE.exams).join(', ')})` },
    { u: 'cong-thuc.html', t: 'Bảng công thức toàn môn' },
    { u: 'thuat-ngu.html', t: 'Thuật ngữ Anh – Việt' },
  ];
  fs.writeFileSync(path.join(OUT, 'assets/js/search-index.js'), `window.SITE_SEARCH=${JSON.stringify({ lessons: index, pages })};\n`);

  // Báo cáo
  console.log(`Đã build ${built.size}/${list.length} bài → ${path.relative(ROOT, OUT)}/  (${stats.examples} ví dụ, ${stats.figs} hình)`);
  if (report.missing.length) console.log(`  Chưa có nội dung (${report.missing.length}): ${report.missing.join(', ')}`);
  for (const w of report.warnings) console.log('  ⚠', w);
  for (const e of report.katex) console.log('  ✗ KaTeX', e);
  if ((report.katex.length || report.warnings.length || report.missing.length) && process.argv.includes('--strict')) process.exitCode = 1;
}

main();
