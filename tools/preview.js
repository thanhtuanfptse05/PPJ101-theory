#!/usr/bin/env node
/**
 * preview.js — sinh trang HTML xem trước cho từng bài học Markdown, để duyệt nội dung.
 *
 *   node tools/preview.js          # mọi bài trong content/
 *   node tools/preview.js 3-6      # chỉ bài có tên chứa "3-6"
 *
 * Kết quả: preview/<id>.html (mở trực tiếp bằng trình duyệt, không cần server).
 * Công thức được KaTeX render sẵn lúc build, nên trang không cần chạy JS để hiện công thức.
 * Đây là bản xem trước nội dung; giao diện website chính thức làm ở Bước 2–3 của PLAN.md.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { marked } = require('marked');
const { renderCode, renderInlineCode } = require('./code-highlight.cjs');
marked.use({ renderer: { code: renderCode, codespan: renderInlineCode } });
const katex = require('katex');

const ROOT = path.join(__dirname, '..');
const COURSE = require('../content/_course.js');
const LESSON_BY_ID = Object.fromEntries(COURSE.lessons.map((l) => [l.id, l]));
const CONTENT = path.join(ROOT, 'content');
const OUT = path.join(ROOT, 'preview');

/* Macro màu dùng chung — khớp content/_conventions.md */
const MACROS = {
  '\\ngoai': '\\textcolor{2563eb}{#1}',
  '\\trong': '\\textcolor{ea580c}{#1}',
  '\\tiep': '\\textcolor{dc2626}{#1}',
  '\\kq': '\\textcolor{16a34a}{#1}',
  '\\phu': '\\textcolor{6b7280}{#1}',
};

const KIND = {
  summary: 'Tóm tắt 1 phút', goals: 'Mục tiêu', recall: 'Ôn lại', intuition: 'Hình dung',
  definition: 'Hiểu khái niệm', theorem: 'Khi nào dùng được?', strategy: 'Cách làm', example: 'Ví dụ',
  warning: 'Dễ nhầm', proof: 'Vì sao đúng?', note: 'Ghi chú', mnemonic: 'Mẹo nhớ',
  formulas: 'Công thức', quiz: 'Tự kiểm tra', exercise: 'Bài tập', remember: 'Ghi nhớ', wrong: 'Hay viết sai',
};

/* ---------------- Front-matter ---------------- */
function parseFrontMatter(src) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!m) return [{}, src];
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const mm = line.match(/^(\w+):\s*(.*?)\s*(#.*)?$/);
    if (!mm) continue;
    let v = mm[2];
    if (/^\[.*\]$/.test(v)) v = v.slice(1, -1).split(',').map((s) => s.trim()).filter(Boolean);
    else v = v.replace(/^"(.*)"$/, '$1');
    meta[mm[1]] = v;
  }
  return [meta, src.slice(m[0].length)];
}

/* ---------------- Công thức: tách ra trước khi parse Markdown ---------------- */
function protectMath(src, errors) {
  const store = [];
  const render = (tex, display) => {
    try {
      return katex.renderToString(tex, { displayMode: display, macros: { ...MACROS }, throwOnError: true, strict: 'ignore', trust: false });
    } catch (e) {
      errors.push(`${display ? '$$' : '$'}${tex.slice(0, 60)}… → ${e.message}`);
      return katex.renderToString(tex, { displayMode: display, macros: { ...MACROS }, throwOnError: false, strict: 'ignore' });
    }
  };
  let s = src.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
    store.push(render(tex.trim(), true));
    return `MATHTOKEN${store.length - 1}END`;
  });
  s = s.replace(/(?<![\\$])\$([^\n$]+?)\$/g, (_, tex) => {
    store.push(render(tex, false));
    return `MATHTOKEN${store.length - 1}END`;
  });
  return [s, store];
}
const restoreMath = (html, store) => html.replace(/MATHTOKEN(\d+)END/g, (_, i) => store[+i]);

/* ---------------- Liên kết giữa các bài: [[v1-3-3]] hoặc [[v1-3-3|chữ hiển thị]] ---------------- */
function resolveWikiLinks(src, hrefFor, warnings = []) {
  return src.replace(/\[\[([\w-]+)(?:\|([^\]]+))?\]\]/g, (_, id, text) => {
    const l = LESSON_BY_ID[id];
    if (!l) warnings.push('Liên kết tới bài không tồn tại: ' + id);
    const label = text || (l ? `§${l.section} ${l.titleVi}` : id);
    return `[${label}](${hrefFor(id)})`;
  });
}

/* ---------------- Khối ::: lồng nhau → cây ---------------- */
function parseBlocks(text) {
  const root = { type: 'root', children: [] };
  const stack = [root];
  let buf = [];
  const flush = () => {
    if (buf.length) stack[stack.length - 1].children.push(buf.join('\n'));
    buf = [];
  };
  for (const line of text.split(/\r?\n/)) {
    const open = line.match(/^:::(\w+)\s*(.*)$/);
    if (open) {
      flush();
      let title = open[2].trim();
      const attrs = {};
      const am = title.match(/\{([^}]*)\}\s*$/);
      if (am) {
        title = title.slice(0, am.index).trim();
        for (const kv of am[1].trim().split(/\s+/)) {
          const [k, v] = kv.split('=');
          attrs[k] = v;
        }
      }
      const node = { type: open[1], title, attrs, children: [] };
      stack[stack.length - 1].children.push(node);
      stack.push(node);
    } else if (/^:::\s*$/.test(line)) {
      flush();
      if (stack.length === 1) throw new Error('Dấu ::: đóng thừa');
      stack.pop();
    } else buf.push(line);
  }
  flush();
  if (stack.length !== 1) throw new Error(`Thiếu ::: đóng cho khối "${stack[stack.length - 1].type}"`);
  return root;
}

/* ---------------- Render ---------------- */
function makeRenderer(ctx) {
  const md = (s) => marked.parse(s);
  const mdInline = (s) => marked.parseInline(s);

  function renderChildren(node) {
    return node.children.map((child, i) => {
      if (typeof child === 'string') return md(child);
      const previous = node.children[i - 1];
      const heading = typeof previous === 'string' && previous.trim().match(/(?:^|\n)## (?:\d+\. )?([^\n]+)$/);
      return renderNode(child, heading && heading[1] === child.title);
    }).join('\n');
  }

  function renderNode(n, repeated) {
    const body = () => renderChildren(n);
    switch (n.type) {
      case 'figure': {
        const svgPath = path.join(ctx.dir, 'figures', n.title + '.svg');
        ctx.figNo++;
        let svg;
        if (fs.existsSync(svgPath)) svg = fs.readFileSync(svgPath, 'utf8');
        else {
          ctx.warnings.push(`Thiếu hình ${n.title}.svg (chạy npm run figures)`);
          svg = `<div class="fig-missing">Thiếu hình: ${n.title}</div>`;
        }
        const caption = mdInline(n.children.filter((c) => typeof c === 'string').join(' ').trim());
        return `<figure class="fig" id="hinh-${ctx.figNo}"><div class="fig-svg">${svg}</div><figcaption><b>Hình ${ctx.figNo}.</b> ${caption}</figcaption></figure>`;
      }
      case 'solution':
        return `<details class="solution"><summary>Xem lời giải</summary><div class="solution-body">${body()}</div></details>`;
      case 'answer':
        return `<details class="answer"><summary>Xem đáp án</summary><div class="solution-body"><p class="answer-key">Đáp án: <b>${mdInline(n.title)}</b></p>${body()}</div></details>`;
      case 'hint':
        return `<details class="solution hint"><summary>${mdInline(n.title || 'Gợi ý')}</summary><div class="solution-body">${body()}</div></details>`;
      case 'deep':
        return `<details class="deep"><summary>${mdInline(n.title)}</summary><div class="deep-body">${body()}</div></details>`;
      case 'proof':
        return `<details class="box box-proof"><summary><span class="kind">${KIND.proof}</span> ${mdInline(n.title)}</summary><div class="box-body">${body()}</div></details>`;
      default: {
        const kind = KIND[n.type] || n.type;
        const badges = [];
        if (n.attrs.level) badges.push(`<span class="badge lv${n.attrs.level}">${['', 'Làm quen', 'Áp dụng', 'Tổng hợp'][n.attrs.level]}</span>`);
        const showKind = n.type !== 'example' && n.type !== 'quiz';
        const sameAsKind = n.title && n.title.toLowerCase() === kind.toLowerCase();
        const title = n.title && !sameAsKind && !repeated ? `<span class="title">${mdInline(n.title)}</span>` : '';
        if (n.type === 'example') ctx.exampleCount++;
        return `<section class="box box-${n.type}"><div class="box-head">${showKind ? `<span class="kind">${kind}</span>` : ''}${title}${badges.join('')}</div><div class="box-body">${body()}</div></section>`;
      }
    }
  }
  return renderChildren;
}

function slug(s) {
  return s
    .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function buildPage(file) {
  const src = fs.readFileSync(file, 'utf8');
  const [meta, body] = parseFrontMatter(src);
  const errors = [];
  const ctx = { dir: path.dirname(file), figNo: 0, exampleCount: 0, warnings: [] };
  const [protectedSrc0, store] = protectMath(body, errors);
  const protectedSrc = resolveWikiLinks(protectedSrc0, (id) => id + '.html', ctx.warnings);
  const tree = parseBlocks(protectedSrc);
  let html = makeRenderer(ctx)(tree);

  // Mục lục từ các h2
  const toc = [];
  html = html.replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner) => {
    const id = slug(inner) || 'muc-' + toc.length;
    toc.push({ id, text: inner });
    return `<h2 id="${id}">${inner}</h2>`;
  });
  html = restoreMath(html, store);
  const tocHtml = toc.map((t) => `<li><a href="#${t.id}">${restoreMath(t.text, store)}</a></li>`).join('');

  const chips = [
    meta.vol && `Vol.${meta.vol}`,
    meta.section && `Mục ${meta.section}`,
    meta.sessions && `Buổi ${[].concat(meta.sessions).join(', ')}`,
    ...[].concat(meta.clo || []),
    ...[].concat(meta.exams || []).map((e) => `Thi: ${e}`),
  ].filter(Boolean).map((c) => `<span class="chip">${c}</span>`).join('');

  const page = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${meta.section || ''} ${meta.title || ''} — ${COURSE.code} (xem trước)</title>
<link rel="stylesheet" href="katex/katex.min.css">
<link rel="stylesheet" href="preview.css">
<link rel="stylesheet" href="code.css">
</head>
<body>
<header class="top">
  <div class="top-inner">
    <span class="brand">${COURSE.code} · ${COURSE.name}</span>
    <span class="draft">Bản xem trước nội dung</span>
    <button id="toggle-all" type="button">Mở tất cả lời giải</button>
  </div>
</header>
<div class="layout">
  <main class="lesson">
    <div class="chips">${chips}</div>
    <p class="subtitle">${meta.titleVi || ''}</p>
    ${html}
  </main>
  <nav class="toc" aria-label="Trong bài này">
    <div class="toc-title">Trong bài này</div>
    <ol>${tocHtml}</ol>
  </nav>
</div>
<script>
  const btn = document.getElementById('toggle-all');
  btn.addEventListener('click', () => {
    const all = [...document.querySelectorAll('details.solution, details.answer')];
    const open = !all.every((d) => d.open);
    all.forEach((d) => (d.open = open));
    btn.textContent = open ? 'Đóng tất cả lời giải' : 'Mở tất cả lời giải';
  });
</script>
</body>
</html>
`;
  const outFile = path.join(OUT, (meta.id || path.basename(file, '.md')) + '.html');
  fs.writeFileSync(outFile, page);
  return { outFile, errors, warnings: ctx.warnings, figs: ctx.figNo, examples: ctx.exampleCount };
}

function findLessons(dir) {
  const res = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory() && !e.name.startsWith('_')) res.push(...findLessons(p));
    else if (e.isFile() && e.name.endsWith('.md') && !e.name.startsWith('_')) res.push(p);
  }
  return res;
}

module.exports = { MACROS, KIND, parseFrontMatter, protectMath, restoreMath, resolveWikiLinks, parseBlocks, makeRenderer, slug, COURSE, LESSON_BY_ID };

if (require.main === module) {
  fs.mkdirSync(OUT, { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'site/assets/css/code.css'), path.join(OUT, 'code.css'));
  // Chép KaTeX (CSS + font) vào preview/katex để trang chạy độc lập, không cần mạng
  if (!fs.existsSync(path.join(OUT, 'katex/katex.min.css'))) {
    fs.cpSync(path.join(ROOT, 'node_modules/katex/dist/fonts'), path.join(OUT, 'katex/fonts'), { recursive: true });
    fs.cpSync(path.join(ROOT, 'node_modules/katex/dist/katex.min.css'), path.join(OUT, 'katex/katex.min.css'));
  }
  const filter = process.argv[2];
  for (const f of findLessons(CONTENT).filter((f) => !filter || path.basename(f).includes(filter) || path.relative(CONTENT, f).replace(/\\/g, '/') === (LESSON_BY_ID[filter] || {}).file)) {
    try {
      const r = buildPage(f);
      console.log(`✓ ${path.relative(ROOT, r.outFile)}  (${r.examples} ví dụ, ${r.figs} hình)`);
      for (const w of r.warnings) console.log('   ⚠', w);
      for (const e of r.errors) console.log('   ✗ KaTeX:', e);
      if (r.errors.length) process.exitCode = 1;
    } catch (e) {
      console.error('✗', path.relative(ROOT, f), '→', e.message);
      process.exitCode = 1;
    }
  }
}
