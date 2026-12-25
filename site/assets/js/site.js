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
    if ((block.closest('.practice') || block.dataset.run) && source.classList.contains('language-java')) {
      const link = document.createElement('a');
      link.download = 'Main.java';
      link.textContent = 'Tải tệp';
      link.href = URL.createObjectURL(new Blob([source.textContent + '\n'], {type:'text/plain;charset=utf-8'}));
      bar.appendChild(link);
    }
  });
  var root = document.body.getAttribute('data-root') || '';

  /* ---------- Chạy từng dòng. Vết đã ghi từ JVM thật lúc soạn bài, trình duyệt chỉ phát lại ---------- */
  var runsTag = document.getElementById('runs');
  var RUNS = runsTag ? JSON.parse(runsTag.textContent) : {};
  document.querySelectorAll('.code-block[data-run]').forEach(function (block) {
    var run = RUNS[block.dataset.run];
    if (!run) return;
    var open = document.createElement('button');
    open.type = 'button';
    open.className = 'step-open';
    open.textContent = '▶ Chạy từng dòng';
    var bar = block.querySelector('.code-language');
    bar.insertBefore(open, bar.querySelector('button'));
    var panel = null;
    open.addEventListener('click', function () {
      if (!panel) { panel = stepper(block, run); return; }
      panel.hidden = !panel.hidden;
      block.querySelector('.now').hidden = panel.hidden;
    });
  });
  function stepper(block, run) {
    var code = block.querySelector('code');
    var pre = block.querySelector('pre');
    var src = code.textContent.split('\n');
    var cut = run.steps[run.steps.length - 1] === null;
    var steps = run.steps.filter(Boolean);
    var end = [0, run.out.length, steps[steps.length - 1][2].slice(0, 1)];
    if (!cut) steps = steps.concat([end]);
    var now = document.createElement('div');
    now.className = 'now';
    pre.appendChild(now);
    var el = document.createElement('div');
    el.className = 'stepper';
    el.innerHTML = '<div class="stepper-bar"><button type="button" class="first">Về đầu</button>' +
      '<button type="button" class="prev">◀ Lùi</button><button type="button" class="next">Chạy dòng này ▶</button>' +
      '<span class="count"></span></div><p class="say" aria-live="polite"></p>' +
      '<div class="stepper-grid"><div><h4>Biến trong bộ nhớ</h4><div class="mem"></div></div>' +
      '<div><h4>Màn hình</h4><pre class="screen"></pre></div></div>';
    block.appendChild(el);
    var $ = function (q) { return el.querySelector(q); };
    var i = 0;
    function tick(line) { var c = document.createElement('code'); c.textContent = src[line - 1].trim(); return c.outerHTML; }
    function values(step, depth) {
      var map = {};
      (step[2][depth] ? step[2][depth][1] : []).forEach(function (v) { map[v[0]] = v[1]; });
      return map;
    }
    function text(s) { var d = document.createElement('i'); d.textContent = s; return d.innerHTML; }
    // Kể lại dòng vừa chạy bằng cách so hai thời điểm liền nhau.
    function story(a, b) {
      var line = src[a[0] - 1].trim(), parts = [], da = a[2].length, db = b[2].length;
      if (db > da) return 'Dòng ' + a[0] + ' gọi <b>' + text(b[2][db - 1][0]) + '</b>. Máy mở một khung mới và nhảy vào trong.';
      if (db < da) parts.push('<b>' + text(a[2][da - 1][0]) + '</b> xong, khung của nó biến mất, quay về nơi gọi');
      else {
        var fresh = values(b, db - 1), old = values(a, da - 1);
        var loops = /^(\} else )?(if|while|for) ?\(.*\{$/.test(line), tail = /^\} while/.test(line);
        if (loops) parts.push(b[0] === a[0] + 1 ? 'Điều kiện <b>đúng</b>, đi vào trong' : 'Điều kiện <b>sai</b>, bỏ qua phần trong ngoặc');
        if (tail) parts.push(b[0] < a[0] ? 'Điều kiện <b>đúng</b>, quay lại đầu vòng' : 'Điều kiện <b>sai</b>, ra khỏi vòng');
        Object.keys(fresh).forEach(function (k) {
          if (!(k in old)) parts.push('Có thêm <b>' + text(k) + '</b> = ' + text(fresh[k]));
          else if (old[k] !== fresh[k]) parts.push('<b>' + text(k) + '</b> đổi từ ' + text(old[k]) + ' thành ' + text(fresh[k]));
        });
      }
      if (b[1] > a[1]) parts.push('Màn hình có thêm “' + text(run.out.slice(a[1], b[1]).replace(/\n$/, '')) + '”');
      return 'Vừa chạy dòng ' + a[0] + '. ' + (parts.length ? parts.join('. ') + '.' : '');
    }
    function paint() {
      var s = steps[i], prev = steps[i - 1];
      var h = code.getBoundingClientRect().height / src.length;
      now.hidden = !s[0];
      if (s[0]) { now.style.top = code.offsetTop + h * (s[0] - 1) + 'px'; now.style.height = h + 'px'; }
      $('.count').textContent = 'Bước ' + i + ' / ' + (steps.length - 1) + (cut ? ' (chỉ ghi phần đầu)' : '');
      $('.say').innerHTML = (prev ? story(prev, s) + '<br>' : '') +
        (s[0] ? 'Sắp chạy dòng ' + s[0] + ': ' + tick(s[0]) : 'Chương trình kết thúc.');
      $('.mem').innerHTML = s[2].map(function (f, d) {
        var old = prev && prev[2][d] && prev[2][d][0] === f[0] ? values(prev, d) : {};
        return '<div class="frame' + (d === s[2].length - 1 ? ' top' : '') + '"><b>' + text(f[0]) + '</b><dl>' +
          (f[1].length ? f[1].map(function (v) {
            return '<dt>' + text(v[0]) + '</dt><dd' + (prev && old[v[0]] !== v[1] ? ' class="changed"' : '') + '>' + text(v[1]) + '</dd>';
          }).join('') : '<dt>chưa có biến nào</dt><dd></dd>') + '</dl></div>';
      }).reverse().join('');
      $('.screen').textContent = run.out.slice(0, s[1]);
      $('.first').disabled = $('.prev').disabled = i === 0;
      $('.next').disabled = i === steps.length - 1;
    }
    function go(n) { i = Math.max(0, Math.min(steps.length - 1, n)); paint(); }
    $('.first').addEventListener('click', function () { go(0); });
    $('.prev').addEventListener('click', function () { go(i - 1); });
    $('.next').addEventListener('click', function () { go(i + 1); });
    paint();
    return el;
  }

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
