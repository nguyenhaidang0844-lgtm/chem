/* Trang chủ môn Công nghệ: chọn sách/chương theo định hướng, lối vào luyện đề, thông tin kỳ thi HSG.
   Mọi số liệu lấy từ CN_BOOKS (danh mục) và CN_MANIFEST (chương đã viết), không gõ tay. */
(function (g) {
  'use strict';
  var CN = g.CN, UI = g.CNUI, S = g.CNSimCore, BOOKS = g.CN_BOOKS || [], MAN = g.CN_MANIFEST || { chapters: {}, hsg: [] };
  var app = g.document.getElementById('app'), ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  function esc(s) { return CN.esc(s); }

  function bookStats(b) {
    var s = { lessons: 0, q: 0, chapters: 0, first: 0 };
    b.chapters.forEach(function (c) {
      var e = MAN.chapters[b.id + ':' + c.ch];
      if (!e) return;
      s.chapters++; s.lessons += e.lessons; s.q += e.mc + e.tf;
      if (!s.first) s.first = c.ch;
    });
    return s;
  }
  function chapterItems(b) {
    return b.chapters.map(function (c) {
      var e = MAN.chapters[b.id + ':' + c.ch], rn = ROMAN[c.ch] || c.ch;
      var inner = '<span class="rn">' + rn + '</span><span class="tt">' + esc(c.title) + '</span>';
      if (e) return '<li><a href="cn.html?b=' + b.id + '&amp;c=' + c.ch + '">' + inner + '<small>' + e.lessons + ' bài</small></a></li>';
      return '<li><span class="soon">' + inner + '<small>Sắp ra mắt</small></span></li>';
    }).join('');
  }
  function cardHTML(b) {
    var st = bookStats(b), total = 0;
    b.chapters.forEach(function (c) { total += c.lessons.length; });
    var foot = st.chapters
      ? '<span>' + st.lessons + ' bài · ' + st.q + ' câu hỏi</span><a class="btn" href="cn.html?b=' + b.id + '&amp;c=' + st.first + '">Vào học</a>'
      : '<span>Đang biên soạn</span>';
    return '<div class="card cn-book' + (st.chapters ? '' : ' cn-soon') + '" id="' + b.id + '"><div class="no">' + b.grade + '</div>' +
      '<div class="chap">Lớp ' + b.grade + ' · ' + esc(CN.TRACKS[b.track].name) + '</div><h3>' + esc(b.short) + '</h3><p>' + esc(b.desc) + '</p>' +
      '<ul class="chlist">' + chapterItems(b) + '</ul>' +
      (b.toc === 'partial' ? '<p class="cn-note">Mục lục sách này chưa đầy đủ, sẽ được bổ sung.</p>' : '') +
      '<div class="cardfoot">' + foot + '</div></div>';
  }
  function trackHTML(t, title, desc) {
    var books = BOOKS.filter(function (b) { return b.track === t; }).sort(function (a, b) { return a.grade - b.grade; });
    return '<div class="phan" id="' + t + '"><h3 class="phan-title">' + title + '</h3><p class="sec-sub">' + desc + '</p></div><div class="grid">' + books.map(cardHTML).join('') + '</div>';
  }

  function render() {
    var lessons = 0, q = 0, cat = CN.examCatalog(BOOKS, MAN), avail = cat.filter(function (e) { return e.available; }).length, hsg = MAN.hsg.length;
    BOOKS.forEach(function (b) { var s = bookStats(b); lessons += s.lessons; q += s.q; });
    var quick = 0;
    BOOKS.forEach(function (b) { b.chapters.forEach(function (c) { var q = CN.quickEntry(b, c.ch, MAN); if (q && q.available) quick++; }); });
    var h = UI.topbar('Ôn thi THPT', UI.link('#sach', 'Sách') + UI.link('#luyen', 'Luyện đề') + UI.link('cong-nghe-mo-phong.html', 'Mô phỏng') + UI.link('#hsg', 'HSG TP.HCM') + UI.link('cong-nghe-tim.html', 'Tìm kiếm') + UI.link('index.html', 'Trang chủ'));

    h += '<section class="hero nochem">' + UI.petals() + '<div class="wrap"><div><span class="chip">Công nghệ 10 · 11 · 12 · GDPT 2018</span>' +
      '<h1>Ôn thi<br>Công nghệ</h1>' +
      '<p class="lead">Toàn bộ kiến thức Công nghệ 10, 11, 12 chia theo hai định hướng <b>Công nghiệp</b> và <b>Nông nghiệp</b>. Mỗi bài có ghi nhớ, bẫy hay gặp, bảng so sánh và câu hỏi tự kiểm tra chấm ngay. Có đề trắc nghiệm kiểu THPT, kiểm tra nhanh từng chương, đề tự luận kiểu HSG TP.HCM, mô phỏng tương tác và tìm kiếm toàn mục.</p>' +
      '<form class="cn-herofind" action="cong-nghe-tim.html" method="get" role="search"><input type="search" name="q" autocomplete="off" placeholder="Tìm bài, đề HSG, mô phỏng… (ví dụ: động cơ 4 kì)" aria-label="Tìm trong Công nghệ"><button class="btn" type="submit">Tìm</button></form>' +
      '<div class="hero-cta"><a class="btn" href="#sach">Chọn sách</a><a class="btn ghost" href="#luyen">Luyện đề</a></div></div>' +
      '<div class="pixcard"><div class="pixpanel">' + UI.gear() + '</div><div class="pixcap">2 định hướng · 6 bộ sách</div>' +
      '<div class="stats"><div class="stat"><b>' + UI.two(lessons) + '</b><span>Bài học</span></div><div class="stat"><b>' + UI.two(q) + '</b><span>Câu hỏi</span></div><div class="stat"><b>' + UI.two(avail + hsg) + '</b><span>Bộ đề</span></div></div></div></div></section>';

    h += '<section class="cream" id="sach"><div class="wrap"><h2 class="sec-title">Chọn sách</h2>' +
      '<p class="sec-sub">Mỗi lớp có hai sách theo định hướng. Bấm một chương để đọc lý thuyết; mỗi bài có câu hỏi tự kiểm tra ngay bên dưới.</p>' +
      trackHTML('ind', 'Định hướng Công nghiệp', 'Thiết kế và Công nghệ (lớp 10) → Công nghệ cơ khí (lớp 11) → Điện – điện tử (lớp 12).') +
      trackHTML('agr', 'Định hướng Nông nghiệp', 'Công nghệ trồng trọt (lớp 10) → Công nghệ chăn nuôi (lớp 11) → Lâm nghiệp – Thủy sản (lớp 12).') +
      '</div></section>';

    h += '<section class="cream" id="luyen"><div class="wrap"><h2 class="sec-title">Luyện đề</h2>' +
      '<p class="sec-sub">Đề trắc nghiệm theo cấu trúc đề tốt nghiệp (chấm tự động), đề tự luận theo hình thức HSG (tự chấm theo biểu điểm), kiểm tra nhanh từng chương và mô phỏng để tự thử.</p>' +
      '<div class="phan"><h3 class="phan-title">Đề thi</h3></div><div class="grid">' +
      '<div class="card"><div class="no">01</div><div class="chap">Trắc nghiệm · Kiểu THPT</div><h3>Đề trắc nghiệm</h3>' +
      '<p>24 trắc nghiệm + 4 đúng/sai, 50 phút, thang 10. Đề trộn ngẫu nhiên theo sách hoặc theo định hướng (mỗi lần làm là một đề khác) và đề cố định để so điểm. Có lời giải từng câu.</p>' +
      '<div class="cardfoot">' + (avail ? '<span>' + avail + ' đề có sẵn</span><a class="btn" href="cong-nghe-de.html">Làm đề</a>' : '<span>Mở khi đủ câu hỏi</span>') + '</div></div>' +
      '<div class="card"><div class="no">02</div><div class="chap">Tự luận · Kiểu HSG TP.HCM</div><h3>Đề tự luận HSG</h3>' +
      '<p>120 phút, thang 20. Có đáp án mẫu kèm biểu điểm dạng ô tích để tự chấm. Đây là đề luyện tự soạn theo hình thức HSG, không phải đề chính thức.</p>' +
      '<div class="cardfoot">' + (hsg ? '<span>' + hsg + ' bộ đề</span><a class="btn" href="cong-nghe-hsg.html">Vào luyện</a>' : '<span>Sắp ra mắt</span>') + '</div></div>' +
      '</div><div class="phan"><h3 class="phan-title">Theo chương và tự thử</h3></div><div class="grid">' +
      '<div class="card"><div class="no">03</div><div class="chap">Theo chương · ' + CN.QUICK.minutes + ' phút</div><h3>Kiểm tra nhanh</h3>' +
      '<p>' + CN.QUICK.mcq + ' trắc nghiệm + ' + CN.QUICK.tf + ' đúng/sai bốc từ một chương, thang 10, có lời giải. Dùng ngay sau khi học xong chương để biết chỗ còn yếu.</p>' +
      '<div class="cardfoot">' + (quick ? '<span>' + quick + ' chương có sẵn</span><a class="btn" href="cong-nghe-de.html#nhanh">Chọn chương</a>' : '<span>Sắp ra mắt</span>') + '</div></div>' +
      '<div class="card"><div class="no">04</div><div class="chap">Tương tác · ' + S.SIMS.length + ' mô phỏng</div><h3>Mô phỏng</h3>' +
      '<p>Hình chiếu vuông góc, động cơ 4 kì, vạch màu điện trở, cổng logic, tính lượng phân bón và thức ăn theo FCR. Mỗi mô phỏng cũng nằm sẵn trong bài lí thuyết.</p>' +
      '<div class="cardfoot"><span>' + S.SIMS.length + ' mô phỏng</span><a class="btn" href="cong-nghe-mo-phong.html">Mở</a></div></div>' +
      '</div></div></section>';

    h += '<section class="cream" id="hsg"><div class="wrap"><h2 class="sec-title">Kỳ thi HSG lớp 12 TP.HCM · Công nghệ</h2>' +
      '<p class="sec-sub">Những điều đã xác nhận từ báo chí. Đề thi chính thức không được công bố công khai nên trang chỉ có đề luyện tự soạn.</p>' +
      '<div class="panel"><ul class="cn-facts">' +
      '<li>Công nghệ có trong kỳ thi chọn học sinh giỏi lớp 12 cấp thành phố từ <b>năm học 2025–2026</b>, tách hai đề: <b>định hướng Công nghiệp</b> và <b>định hướng Nông nghiệp</b>.</li>' +
      '<li>Hình thức <b>tự luận</b>, thời gian <b>120 phút</b>, theo Chương trình GDPT 2018. Lịch thi năm 2025–2026 được công bố là ngày 4/3/2026.</li>' +
      '<li>Năm học 2024–2025, danh sách môn thi lớp 12 chưa có Công nghệ.</li>' +
      '<li>Ngày thi năm học 2026–2027 chưa được công bố ở các nguồn đã đọc; hãy theo dõi thông báo của Sở GD&amp;ĐT TP.HCM.</li></ul>' +
      '<p class="muted" style="margin:14px 0 0">Nguồn: <a href="https://tuoitre.vn/tp-hcm-thay-doi-quy-dinh-thi-hoc-sinh-gioi-sau-sap-nhap-20251030194758016.htm" target="_blank" rel="noopener">Tuổi Trẻ, 30/10/2025</a> · ' +
      '<a href="https://plo.vn/thi-hoc-sinh-gioi-o-tphcm-nhung-diem-moi-can-luu-y-post808811.html" target="_blank" rel="noopener">Pháp Luật TP.HCM, 06/09/2024</a></p></div></div></section>';

    h += UI.footer('<b>Công nghệ</b> · Lớp 10, 11, 12 · Công nghiệp &amp; Nông nghiệp');
    app.innerHTML = h;
    g.document.title = 'Ôn thi Công nghệ 10, 11, 12';
    if (g.location.hash) { var el = g.document.getElementById(g.location.hash.slice(1)); if (el) el.scrollIntoView(); }
  }
  render();
})(window);
