/* Trang gom mô phỏng Công nghệ: cong-nghe-mo-phong.html (lưới thẻ) và ?s=<mã> (một mô phỏng, kèm lối về bài học).
   Danh mục lấy từ cn-sim-core.js, tên sách và bài lấy từ books.js. */
(function (g) {
  'use strict';
  var doc = g.document, CN = g.CN, UI = g.CNUI, S = g.CNSimCore, SIM = g.CNSim, BOOKS = g.CN_BOOKS || [];
  var app = doc.getElementById('app');
  function esc(s) { return CN.esc(s); }
  function param(k) { var m = new RegExp('[?&]' + k + '=([^&#]*)').exec(g.location.search); return m ? m[1] : ''; }

  // Bài lí thuyết chứa mô phỏng (vị trí đầu tiên trong danh mục)
  function where(m) {
    var a = m.at[0], book = BOOKS.filter(function (b) { return b.id === a[0]; })[0];
    var ch = book.chapters.filter(function (c) { return c.ch === a[1]; })[0];
    var ls = ch.lessons.filter(function (l) { return l[0] === a[2]; })[0];
    return { book: book, ch: a[1], no: a[2], title: ls[1], href: 'cn.html?b=' + a[0] + '&amp;c=' + a[1] + '#b' + a[2] };
  }
  function pageURL(m) { return 'cong-nghe-mo-phong.html?s=' + m.id; }
  function footer() { return UI.footer('<b>Công nghệ</b> · Mô phỏng tương tác'); }

  function gallery() {
    var cards = S.SIMS.map(function (m, i) {
      var w = where(m);
      return '<div class="card" id="' + m.id + '"><div class="no">' + UI.two(i + 1) + '</div><div class="chap">Lớp ' + w.book.grade + ' · ' + esc(w.book.short) + ' · Bài ' + w.no + '</div><h3>' + esc(m.title) + '</h3><p>' + esc(m.desc) + '</p>' +
        '<div class="cardfoot"><a class="link" href="' + w.href + '">Đọc bài ' + w.no + '</a><a class="btn" href="' + pageURL(m) + '">Mở mô phỏng</a></div></div>';
    }).join('');
    var h = UI.topbar('Mô phỏng', UI.link('cong-nghe.html#on', 'Mục lục') + UI.link('cong-nghe.html#full-de', 'Luyện đề') + UI.link('index.html', 'Trang chủ'));
    h += '<section class="hero nochem">' + UI.petals() + '<div class="wrap"><div><span class="chip">Công nghệ 10 · 11 · 12</span><h1>Mô phỏng<br>tương tác</h1>' +
      '<p class="lead">Những phần khó hình dung trên giấy: <b>hình chiếu</b>, <b>động cơ 4 kì</b>, <b>vạch màu điện trở</b>, <b>cổng logic</b> và hai dạng bài tính <b>phân bón</b>, <b>thức ăn theo FCR</b>.</p>' +
      '<div class="hero-cta"><a class="btn" href="#ds">Chọn mô phỏng</a><a class="btn ghost" href="cong-nghe.html">Mục lục sách</a></div></div>' +
      '<div class="pixcard"><div class="pixpanel">' + UI.gear() + '</div><div class="pixcap">Bấm, kéo, tự đố</div><div class="stats"><div class="stat"><b>' + UI.two(S.SIMS.length) + '</b><span>Mô phỏng</span></div><div class="stat"><b>' + UI.two(S.SOLIDS.length) + '</b><span>Vật thể vẽ</span></div><div class="stat"><b>' + UI.two(S.GATES.length) + '</b><span>Cổng logic</span></div></div></div></div></section>';
    h += '<section class="cream" id="ds"><div class="wrap"><h2 class="sec-title">Chọn mô phỏng</h2><p class="sec-sub">Mỗi mô phỏng cũng nằm sẵn trong bài lí thuyết tương ứng, ngay trước phần bài tập.</p><div class="grid">' + cards + '</div></div></section>';
    app.innerHTML = h + footer();
    doc.title = 'Mô phỏng · Công nghệ';
  }
  function single(m) {
    var w = where(m);
    var h = UI.topbar('Mô phỏng', UI.link('cong-nghe-mo-phong.html', 'Tất cả mô phỏng') + UI.link('cong-nghe.html', 'Mục lục') + UI.link('index.html', 'Trang chủ'));
    h += '<div class="wrap sim-page"><p class="sim-crumb">Lớp ' + w.book.grade + ' · ' + esc(w.book.short) + ' · Chương ' + w.ch + ' · <a href="' + w.href + '">Đọc lí thuyết bài ' + w.no + ': ' + esc(w.title) + ' →</a></p>' +
      '<main class="lt nochem">' + SIM.shell(m) + '</main><nav class="sim-more" aria-label="Mô phỏng khác"><span>Mô phỏng khác</span>' +
      S.SIMS.filter(function (x) { return x.id !== m.id; }).map(function (x) { return '<a href="' + pageURL(x) + '">' + esc(x.title) + '</a>'; }).join('') + '</nav></div>';
    app.innerHTML = h + footer();
    doc.title = m.title + ' · Mô phỏng Công nghệ';
    SIM.mount(app);
  }

  var m = S.simById(param('s'));
  if (m) single(m); else gallery();
  if (!m && g.location.hash) { var el = doc.getElementById(g.location.hash.slice(1)); if (el) el.scrollIntoView(); }
})(window);
