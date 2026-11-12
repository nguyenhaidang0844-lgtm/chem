/* Trang đọc một chương: cn.html?b=<mã sách>&c=<số chương>.
   Nạp js/cn/data/<sách>/cN.js, dựng hero + mục lục + các bài + chuyển chương, rồi mới nạp js/ly-thuyet.js
   (ly-thuyet.js dựng mục lục và cơ chế chấm câu hỏi từ DOM nên phải nạp SAU khi dựng xong). */
(function (g) {
  'use strict';
  var doc = g.document, CN = g.CN, BOOKS = g.CN_BOOKS || [], MAN = g.CN_MANIFEST || { chapters: {}, hsg: [] };
  var app = doc.getElementById('app'), LET = 'ABCD';

  function $(s) { return doc.querySelector(s); }
  function esc(s) { return CN.esc(s); }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function param(k) {
    var m = new RegExp('[?&]' + k + '=([^&#]*)').exec(g.location.search);
    try { return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : ''; } catch (e) { return ''; }
  }
  function loadScript(src, cb) {
    var s = doc.createElement('script'); s.src = src;
    s.onload = function () { cb(true); }; s.onerror = function () { cb(false); };
    doc.body.appendChild(s);
  }
  function bookOf(id) { return BOOKS.filter(function (b) { return b.id === id; })[0]; }
  function chapterMeta(book, ch) { return book.chapters.filter(function (c) { return c.ch === ch; })[0]; }

  // Hình pixel bánh răng 15×15 (cùng bảng màu hoa anh đào của site), sinh bằng mã
  function gearSvg() {
    var C = 7, r = '', x, y;
    function body(px, py) {
      var dx = px - C, dy = py - C, d = Math.sqrt(dx * dx + dy * dy);
      if (d <= 5.2) return true;
      if (d <= 7.4) { var m = ((Math.atan2(dy, dx) * 180 / Math.PI) + 360) % 45; return m < 11.5 || m > 33.5; }
      return false;
    }
    for (y = 0; y < 15; y++) {
      for (x = 0; x < 15; x++) {
        if (!body(x, y)) continue;
        var d = Math.sqrt((x - C) * (x - C) + (y - C) * (y - C)), fill;
        if (d <= 1.6) fill = '#9b1c40';
        else if (d <= 2.7) fill = '#ffd166';
        else if (!body(x - 1, y) || !body(x + 1, y) || !body(x, y - 1) || !body(x, y + 1)) fill = '#ff8fb3';
        else fill = '#ffd3e2';
        r += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + fill + '"/>';
      }
    }
    return '<svg viewBox="0 0 15 15" aria-hidden="true" shape-rendering="crispEdges">' + r + '</svg>';
  }

  function footer(book, meta) {
    var who = book ? '<b>' + esc(book.title.split(' · ')[0]) + '</b> · ' + esc(book.short) + (meta ? ' · Chương ' + meta.ch : '') : '<b>Công nghệ</b>';
    return '<footer class="foot"><div class="wrap"><span>' + who + '</span><span>Nội dung soạn theo Chương trình GDPT 2018 (bám sách Kết nối tri thức), hãy đối chiếu SGK và giáo viên khi cần.</span></div></footer>';
  }
  function jumpToHash() {
    var id = g.location.hash.slice(1), el = id && doc.getElementById(decodeURIComponent(id));
    if (el) el.scrollIntoView();
  }
  function loadLt() { loadScript('js/ly-thuyet.js', jumpToHash); }

  function missing(title, msg, book) {
    doc.title = title + ' · Công nghệ';
    app.innerHTML = '<div class="wrap"><div class="cn-missing"><h2>' + esc(title) + '</h2><p>' + esc(msg) + '</p><a class="btn" href="cong-nghe.html' + (book ? '#' + book.id : '') + '">Về mục lục Công nghệ</a></div></div>' + footer(book, null);
    loadLt();
  }

  function quizHTML(ls) {
    var n = 0, mc = [], tf = [], h = '<div class="qset"><h3>Câu hỏi tự kiểm tra</h3>';
    (ls.qs || []).forEach(function (q) { (q.t === 'mc' ? mc : tf).push(q); });
    mc.forEach(function (q) {
      n++;
      h += '<div class="qz" data-a="' + LET.charAt(q.a) + '"><p><span class="qno">Câu ' + n + '</span>' + CN.text(q.q) + '</p><ol>' +
        q.o.map(function (o) { return '<li>' + CN.text(o) + '</li>'; }).join('') + '</ol><div class="why">' + CN.text(q.why) + '</div></div>';
    });
    tf.forEach(function (q) {
      h += '<div class="tfq"><p><span class="qno">Đúng / Sai</span>' + CN.text(q.q) + '</p><ul>' +
        q.it.map(function (it) { return '<li data-a="' + (it[1] ? 1 : 0) + '">' + CN.text(it[0]) + '<span class="why">' + CN.text(it[2]) + '</span></li>'; }).join('') + '</ul></div>';
    });
    return h + '</div>';
  }
  function lessonHTML(ls) {
    var tong = ls.no === 0, label = tong ? 'Tổng ôn' : 'Bài ' + ls.no, id = tong ? 'tong-on' : 'b' + ls.no;
    var title = tong ? ls.title.replace(/^Tổng ôn\s*/, '') : ls.title;
    var h = '<section class="lesson" id="' + id + '"><div class="lesson-head"><span class="ln">' + label + '</span><h2 id="bai-' + (tong ? 'tong-on' : ls.no) + '">' + esc(title) + '</h2></div>';
    h += '<p class="lead-in">' + CN.text(ls.aim) + '</p>' + ls.html;
    if (ls.ex && ls.ex.length) {
      h += '<h3>Bài tập tự luận</h3>';
      ls.ex.forEach(function (e, i) {
        h += '<div class="ex"><p><span class="exn">Bài tập ' + (i + 1) + '</span>' + e.q + '</p><details class="ans"><summary>Lời giải</summary><div>' + e.a + '</div></details></div>';
      });
    }
    return h + quizHTML(ls) + '</section>';
  }
  function navHTML(book, meta) {
    var prev = chapterMeta(book, meta.ch - 1), next = chapterMeta(book, meta.ch + 1), base = 'cn.html?b=' + book.id + '&c=';
    function soon(n) { return MAN.chapters[book.id + ':' + n] ? '' : ' · sắp ra mắt'; }
    var a = next
      ? '<a class="go" href="' + base + next.ch + '"><small>Chương tiếp theo' + soon(next.ch) + '</small><b>Chương ' + next.ch + ' · ' + esc(next.title) + ' →</b></a>'
      : '<a class="go" href="cong-nghe-de.html?b=' + book.id + '"><small>Đã hết sách này</small><b>Luyện đề ' + esc(book.short) + ' →</b></a>';
    var b = prev
      ? '<a href="' + base + prev.ch + '"><small>Chương trước</small><b>← Chương ' + prev.ch + ' · ' + esc(prev.title) + '</b></a>'
      : '<a href="cong-nghe.html#' + book.id + '"><small>Mục lục</small><b>← Các chương của sách</b></a>';
    return '<nav class="chapnav">' + a + b + '</nav>';
  }
  function heroHTML(book, meta, def) {
    var q = 0, keys = 0;
    def.lessons.forEach(function (ls) { q += (ls.qs || []).length; keys += (ls.html.match(/class="key"/g) || []).length; });
    var f = def.lessons[0], first = f.no === 0 ? 'tong-on' : 'b' + f.no;
    return '<section class="hero nochem"><div class="petals" aria-hidden="true"></div><div class="wrap"><div>' +
      '<span class="chip">' + esc(book.title) + ' · Chương ' + meta.ch + '</span>' +
      '<h1' + (def.title.length > 22 ? ' class="cn-long"' : '') + '>' + esc(def.title) + '</h1><p class="lead">' + CN.text(def.lead) + '</p>' +
      '<div class="hero-cta"><a class="btn" href="#' + first + '">Bắt đầu học</a><a class="btn ghost" href="cong-nghe-de.html?b=' + book.id + '">Làm đề sách này</a></div></div>' +
      '<div class="pixcard"><div class="pixpanel">' + gearSvg() + '</div><div class="pixcap">Chương ' + meta.ch + ' · ' + esc(book.short) + '</div>' +
      '<div class="stats"><div class="stat"><b>' + two(def.lessons.length) + '</b><span>Bài học</span></div><div class="stat"><b>' + two(q) + '</b><span>Câu hỏi</span></div><div class="stat"><b>' + two(keys) + '</b><span>Ghi nhớ</span></div></div></div></div></section>';
  }

  function render(book, meta, def) {
    doc.title = def.title + ' · ' + book.title;
    var sub = $('#tb-sub'), bk = $('#tb-book'), ex = $('#tb-exam');
    if (sub) sub.textContent = 'Lý thuyết · Chương ' + meta.ch;
    if (bk) bk.setAttribute('href', 'cong-nghe.html#' + book.id);
    if (ex) ex.setAttribute('href', 'cong-nghe-de.html?b=' + book.id);
    app.innerHTML = heroHTML(book, meta, def) +
      '<div class="wrap lt-wrap"><nav class="toc" aria-label="Mục lục"><p class="toc-h">Mục lục</p><ol id="toc"></ol></nav>' +
      '<main class="lt nochem"><details class="toc-m"><summary>Mục lục</summary><ol id="toc-m"></ol></details>' +
      def.lessons.map(lessonHTML).join('') + navHTML(book, meta) + '</main></div>' + footer(book, meta);
  }

  function start() {
    var book = bookOf(param('b')), ch = parseInt(param('c'), 10), meta = book && chapterMeta(book, ch);
    if (!book || !meta) return missing('Không tìm thấy chương này', 'Địa chỉ trang không đúng sách hoặc số chương. Hãy chọn chương từ mục lục.', book);
    var entry = MAN.chapters[book.id + ':' + ch];
    if (!entry) return missing('Chương này đang được biên soạn', book.title + ' · Chương ' + ch + ' (' + meta.title + ') sẽ sớm có trên trang. Quay lại sau nhé.', book);
    loadScript(entry.file, function (ok) {
      var def = CN.chapters[book.id + ':' + ch];
      if (!ok || !def) return missing('Không nạp được nội dung chương', 'Hãy kiểm tra mạng rồi tải lại trang.', book);
      render(book, meta, def);
      loadLt();
    });
  }
  start();
})(window);
