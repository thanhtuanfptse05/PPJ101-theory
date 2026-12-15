/* Tương tác của website (JavaScript thuần, không thư viện) */
(function () {
  'use strict';
  document.querySelectorAll('.code-block').forEach(function (block) {
    const source = block.querySelector('code');
    if (!source || source.classList.contains('language-plaintext')) return;
    const bar = block.querySelector('.code-language');
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.textContent = 'Sao chép';
    copy.addEventListener('click', async function () {
      try {
        await navigator.clipboard.writeText(source.textContent);
        copy.textContent = 'Đã chép ✓';
      } catch {
        const range = document.createRange();
        range.selectNodeContents(source);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        copy.textContent = 'Đã chọn mã · Ctrl+C';
      }
      setTimeout(function () { copy.textContent = 'Sao chép'; }, 2500);
    });
    bar.appendChild(copy);
    if (block.closest('.practice') && source.classList.contains('language-java')) {
      const link = document.createElement('a');
      link.download = 'Main.java';
      link.textContent = 'Tải tệp';
      link.href = URL.createObjectURL(new Blob([source.textContent + '\n'], {type:'text/plain;charset=utf-8'}));
      bar.appendChild(link);
    }
  });
  var root = document.body.getAttribute('data-root') || '';
  // Optional prediction exercise. Compare with the tested stdout, never evaluate input.
  document.querySelectorAll('.practice-result').forEach(function (answer, index) {
    const expected = answer.querySelector('.language-plaintext').textContent;
    const prompt = document.createElement('details');
    prompt.className = 'predict';
    prompt.innerHTML = '<summary>' + (index ? 'Đoán kết quả sau khi sửa' : 'Tự đoán kết quả') +
      '</summary><form><label>Máy sẽ in gì?<textarea rows="2" spellcheck="false" ' +
      'autocapitalize="off" placeholder="Viết mỗi dòng như trên màn hình"></textarea></label>' +
      '<button type="submit" class="btn">Kiểm tra</button><output aria-live="polite"></output></form>';
    const form = prompt.querySelector('form');
    const guess = form.querySelector('textarea');
    const result = form.querySelector('output');
    const lines = value => value.trim().split(/\r?\n/).map(line => line.trim());
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      const actual = lines(guess.value);
      const goal = lines(expected);
      const diff = goal.findIndex((line, i) => line !== actual[i]);
      if (!guess.value.trim()) {
        result.textContent = 'Bạn thử gõ dòng đầu tiên nhé.';
        guess.focus();
      } else if (diff < 0 && goal.length === actual.length) {
        result.textContent = 'Đúng rồi! Mở lời giải để đối chiếu cách tính.';
      } else if (actual.length !== goal.length) {
        result.textContent = 'Bạn viết ' + actual.length + ' dòng. Máy in ' + goal.length +
          ' dòng. Hãy xem lại vị trí xuống dòng.';
      } else {
        result.textContent = 'Thử xem lại dòng ' + (diff + 1) +
          '. Kiểm tra cả chữ hoa, dấu cách và giá trị lúc in.';
      }
    });
    guess.addEventListener('input', function () { result.textContent = ''; });
    answer.before(prompt);
  });
  var lessonId = document.body.getAttribute('data-lesson');
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  };

  /* ---------- Sáng / tối ---------- */
  var themeBtn = document.querySelector('.theme-btn');
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem('ppj101-theme', t); } catch (e) {}
  });

  /* ---------- Mục lục trên điện thoại ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var overlay = document.querySelector('.overlay');
  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    if (overlay) overlay.hidden = !open;
    if (menuBtn) menuBtn.setAttribute('aria-expanded', String(open));
  }
  if (menuBtn) menuBtn.addEventListener('click', function () { setNav(!document.body.classList.contains('nav-open')); });
  if (overlay) overlay.addEventListener('click', function () { setNav(false); });
  var cur = document.querySelector('.sidebar .nav-link.current');
  if (cur) cur.scrollIntoView({ block: 'center' });

  /* ---------- Tiến độ học (lưu trên máy) ---------- */
  var done = store.get('ppj101-done', []);
  function isDone(id) { return done.indexOf(id) > -1; }
  function paintProgress() {
    document.querySelectorAll('.nav-link[data-id]').forEach(function (a) { a.classList.toggle('done', isDone(a.getAttribute('data-id'))); });
    document.querySelectorAll('.progress[data-progress]').forEach(function (p) {
      var ids = p.getAttribute('data-progress').split(',').filter(Boolean);
      var n = ids.filter(isDone).length;
      var pct = ids.length ? Math.round((100 * n) / ids.length) : 0;
      p.querySelector('.bar i').style.width = pct + '%';
      p.querySelector('.pct').textContent = 'Đã học ' + n + '/' + ids.length + ' bài';
    });
    document.querySelectorAll('.btn-done').forEach(function (b) {
      var d = isDone(b.getAttribute('data-id'));
      b.classList.toggle('is-done', d);
      b.textContent = d ? '✓ Đã học' : '☐ Đánh dấu đã học';
    });
  }
  document.querySelectorAll('.btn-done').forEach(function (b) {
    b.addEventListener('click', function () {
      var id = b.getAttribute('data-id');
      done = isDone(id) ? done.filter(function (x) { return x !== id; }) : done.concat([id]);
      store.set('ppj101-done', done);
      paintProgress();
    });
  });
  paintProgress();
  if (lessonId) store.set('ppj101-last', lessonId);
  var cont = document.getElementById('continue-link');
  var last = store.get('ppj101-last', null);
  if (cont && last) { cont.href = root + 'bai/' + last + '.html'; cont.textContent = 'Học tiếp bài đang dở →'; }

  /* ---------- Mở / đóng tất cả lời giải ---------- */
  document.querySelectorAll('.btn-toggle-all').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var all = Array.prototype.slice.call(document.querySelectorAll('details.solution, details.answer, details.practice-result'));
      var open = !all.every(function (d) { return d.open; });
      all.forEach(function (d) { d.open = open; });
      btn.textContent = open ? 'Đóng tất cả lời giải' : 'Mở tất cả lời giải';
    });
  });
  /* In: mở mọi khối thu gọn rồi trả lại như cũ */
  var reopened = [];
  window.addEventListener('beforeprint', function () {
    reopened = Array.prototype.filter.call(document.querySelectorAll('details'), function (d) { return !d.open; });
    reopened.forEach(function (d) { d.open = true; });
  });
  window.addEventListener('afterprint', function () { reopened.forEach(function (d) { d.open = false; }); });

  /* ---------- Mục lục trong bài: tô mục đang đọc ---------- */
  var tocLinks = Array.prototype.slice.call(document.querySelectorAll('.page-toc a'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    var heads = tocLinks.map(function (a) { return document.getElementById(decodeURIComponent(a.hash.slice(1))); }).filter(Boolean);
    var visible = {};
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { visible[e.target.id] = e.isIntersecting; });
      var firstVisible = heads.find(function (h) { return visible[h.id]; });
      if (!firstVisible) {
        var above = heads.filter(function (h) { return h.getBoundingClientRect().top < 100; });
        firstVisible = above[above.length - 1];
      }
      tocLinks.forEach(function (a) { a.classList.toggle('active', firstVisible && a.hash === '#' + firstVisible.id); });
    }, { rootMargin: '-70px 0px -60% 0px' });
    heads.forEach(function (h) { obs.observe(h); });
  }

  /* ---------- Lọc thuật ngữ ---------- */
  function norm(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/['’ʼ]/g, '');
  }
  var gf = document.getElementById('glossary-filter');
  if (gf) gf.addEventListener('input', function () {
    var q = norm(gf.value.trim());
    document.querySelectorAll('.glossary tbody tr').forEach(function (tr) { tr.hidden = q && norm(tr.textContent).indexOf(q) === -1; });
  });

  /* ---------- Tìm kiếm (không dấu cũng được) ---------- */
  var input = document.getElementById('search-input');
  var box = document.getElementById('search-results');
  var active = -1;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function search(q) {
    var data = window.SITE_SEARCH;
    if (!data) return [];
    var words = norm(q).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    var out = [];
    data.pages.forEach(function (p) {
      var t = norm(p.t);
      if (words.every(function (w) { return t.indexOf(w) > -1; })) out.push({ score: 50, url: root + p.u, s: 'Trang', t: p.t, m: '' });
    });
    data.lessons.forEach(function (l) {
      var title = norm(l.s + ' ' + l.t + ' ' + l.e);
      var fields = [['h', l.h], ['b', l.b], ['g', l.g]];
      var score = 0;
      var match = '';
      var all = words.every(function (w) {
        if (title.indexOf(w) > -1) { score += 10; return true; }
        for (var i = 0; i < fields.length; i++) {
          var arr = fields[i][1];
          for (var j = 0; j < arr.length; j++) {
            if (norm(arr[j]).indexOf(w) > -1) { score += fields[i][0] === 'g' ? 4 : 3; if (!match) match = arr[j]; return true; }
          }
        }
        return false;
      });
      if (all) out.push({ score: score, url: root + 'bai/' + l.id + '.html', s: l.s, t: l.t, m: match || l.e });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out.slice(0, 14);
  }
  function render(list) {
    active = -1;
    if (!input.value.trim()) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = list.length
      ? list.map(function (r) { return '<a href="' + r.url + '"><span class="s">' + esc(r.s) + '</span>' + esc(r.t) + (r.m ? '<span class="m">' + esc(r.m) + '</span>' : '') + '</a>'; }).join('')
      : '<div class="empty">Không tìm thấy. Thử từ khác, ví dụ “chuỗi”, “de quy”, “ArrayList”.</div>';
  }
  if (input && box) {
    input.addEventListener('input', function () { render(search(input.value)); });
    input.addEventListener('keydown', function (e) {
      var items = box.querySelectorAll('a');
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!items.length) return;
        active = (active + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items.forEach(function (a, i) { a.classList.toggle('active', i === active); });
        items[active].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        var target = items[active > -1 ? active : 0];
        if (target) location.href = target.href;
      } else if (e.key === 'Escape') {
        input.value = ''; box.hidden = true; input.blur();
      }
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('.search')) box.hidden = true; });
    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement !== input && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
    });
  }
})();
