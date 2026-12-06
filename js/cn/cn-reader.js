/* Trang đọc một chương: cn.html?b=<mã sách>&c=<số chương>.
   Nạp js/cn/data/<sách>/cN.js, dựng hero + mục lục + các bài + chuyển chương, rồi mới nạp js/ly-thuyet.js
   (ly-thuyet.js dựng mục lục và cơ chế chấm câu hỏi từ DOM nên phải nạp SAU khi dựng xong). */
(function (g) {
  'use strict';
  var doc = g.document, CN = g.CN, UI = g.CNUI, BOOKS = g.CN_BOOKS || [], MAN = g.CN_MANIFEST || { chapters: {}, hsg: [] };
  var app = doc.getElementById('app'), LET = 'ABCD';

  function $(s) { return doc.querySelector(s); }
  function esc(s) { return CN.esc(s); }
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

  function footer(book, meta) {
    return UI.footer(book ? '<b>' + esc(book.title.split(' · ')[0]) + '</b> · ' + esc(book.short) + (meta ? ' · Chương ' + meta.ch : '') : '<b>Công nghệ</b>');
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

  // Phương án trong bài học xáo cố định theo mã câu (trừ câu fix), cùng quy ước mã với CN.questions: sách:chương:bài:số thứ tự
  function quizHTML(ls, book, meta) {
    var n = 0, mc = [], tf = [], h = '<div class="qset"><h3>Câu hỏi tự kiểm tra</h3>';
    (ls.qs || []).forEach(function (q, i) { (q.t === 'mc' ? mc : tf).push({ q: q, id: book.id + ':' + meta.ch + ':' + ls.no + ':' + i }); });
    mc.forEach(function (it) {
      var q = it.q, ord = CN.optionOrder(q, it.id);
      n++;
      h += '<div class="qz" data-a="' + LET.charAt(ord.indexOf(q.a)) + '"><p><span class="qno">Câu ' + n + '</span>' + CN.text(q.q) + '</p><ol>' +
        ord.map(function (k) { return '<li>' + CN.text(q.o[k]) + '</li>'; }).join('') + '</ol><div class="why">' + CN.text(q.why) + '</div></div>';
    });
    tf.forEach(function (x) {
      var q = x.q;
      h += '<div class="tfq"><p><span class="qno">Đúng / Sai</span>' + CN.text(q.q) + '</p><ul>' +
        q.it.map(function (it) { return '<li data-a="' + (it[1] ? 1 : 0) + '">' + CN.text(it[0]) + '<span class="why">' + CN.text(it[2]) + '</span></li>'; }).join('') + '</ul></div>';
    });
    return h + '</div>';
  }
  // Mô phỏng gắn với bài này (danh mục ở cn-sim-core.js); khung dựng ngay, nội dung nạp sau
  function simsHTML(book, meta, ls) {
    if (!g.CNSim || !g.CNSimCore) return '';
    return g.CNSimCore.simsAt(book.id, meta.ch, ls.no).map(g.CNSim.shell).join('');
  }
  function lessonHTML(ls, book, meta) {
    var tong = ls.no === 0, label = tong ? 'Tổng ôn' : 'Bài ' + ls.no, id = tong ? 'tong-on' : 'b' + ls.no;
    var title = tong ? ls.title.replace(/^Tổng ôn\s*/, '') : ls.title;
    var h = '<section class="lesson" id="' + id + '"><div class="lesson-head"><span class="ln">' + label + '</span><h2 id="bai-' + (tong ? 'tong-on' : ls.no) + '">' + esc(title) + '</h2></div>';
    h += '<p class="lead-in">' + CN.text(ls.aim) + '</p>' + ls.html + simsHTML(book, meta, ls);
    if (ls.ex && ls.ex.length) {
      h += '<h3>Bài tập tự luận</h3>';
      ls.ex.forEach(function (e, i) {
        h += '<div class="ex"><p><span class="exn">Bài tập ' + (i + 1) + '</span>' + e.q + '</p><details class="ans"><summary>Lời giải</summary><div>' + e.a + '</div></details></div>';
      });
    }
    return h + quizHTML(ls, book, meta) + '</section>';
  }
  function quickURL(book, meta) { return 'cong-nghe-de.html?quick=' + book.id + ':' + meta.ch; }
  // Khối cuối chương: lối vào bài kiểm tra nhanh của chương
  function quickHTML(book, meta) {
    var e = CN.quickEntry(book, meta.ch, MAN);
    if (!e || !e.available) return '';
    return '<div class="cn-quickbox"><div><b>Kiểm tra nhanh chương ' + meta.ch + '</b><p>' + CN.QUICK.mcq + ' trắc nghiệm + ' + CN.QUICK.tf + ' đúng/sai bốc từ các bài vừa học, ' + CN.QUICK.minutes + ' phút, thang 10, có lời giải.</p></div><a class="btn" href="' + quickURL(book, meta) + '">Làm bài</a></div>';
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
      '<div class="hero-cta"><a class="btn" href="#' + first + '">Bắt đầu học</a>' + (quickHTML(book, meta) ? '<a class="btn ghost" href="' + quickURL(book, meta) + '">Kiểm tra nhanh</a>' : '') + '<a class="btn ghost" href="cong-nghe-de.html?b=' + book.id + '">Làm đề sách này</a></div></div>' +
      '<div class="pixcard"><div class="pixpanel">' + UI.gear() + '</div><div class="pixcap">Chương ' + meta.ch + ' · ' + esc(book.short) + '</div>' +
      '<div class="stats"><div class="stat"><b>' + UI.two(def.lessons.length) + '</b><span>Bài học</span></div><div class="stat"><b>' + UI.two(q) + '</b><span>Câu hỏi</span></div><div class="stat"><b>' + UI.two(keys) + '</b><span>Ghi nhớ</span></div></div></div></div></section>';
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
      def.lessons.map(function (ls) { return lessonHTML(ls, book, meta); }).join('') + quickHTML(book, meta) + navHTML(book, meta) + '</main></div>' + footer(book, meta);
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
      // dựng xong mô phỏng rồi mới nạp ly-thuyet.js, để nhảy tới #bài đúng vị trí
      if (g.CNSim) g.CNSim.mount(app, loadLt); else loadLt();
    });
  }
  start();
})(window);
