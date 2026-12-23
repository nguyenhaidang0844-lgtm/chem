/* Công nghệ 10 – 12: khai báo cho trang môn và phòng chơi. 6 sách, 43 chương, hơn 1.000 câu nên chỉ tải chương nào cần (m.nap).
   Danh mục ở js/cn/books.js, số câu ở js/cn/manifest.js, cách bốc đề (chia theo lớp, theo bài) ở js/cn/cn-core.js. */
(function (g) {
  'use strict';
  var K = g.Kho, CN = g.CN, BOOKS = g.CN_BOOKS, MAN = g.CN_MANIFEST, esc = function (s) { return g.Khung.esc(s); };
  var THU = ['cn12-ddt', 'cn11-ck', 'cn10-tk', 'cn12-lts', 'cn11-cn', 'cn10-tt'], SACH = THU.map(sach);
  function sach(id) { return BOOKS.filter(function (b) { return b.id === id; })[0]; }
  function co(b, c) { return !!MAN.chapters[b.id + ':' + c.ch]; }
  function tenSach(b) { return 'Lớp ' + b.grade + ' · ' + b.short; }
  function doi(q) {
    var goc = q.t === 'mc' ? { text: q.q, options: q.o, answer: q.a, explain: q.why, fixed: q.fix ? true : undefined } :
      { text: q.q, items: q.it.map(function (y) { return { t: y[0], a: !!y[1], explain: CN.trimVerdict(y[2], y[1]) }; }) };
    return { id: q.id, loai: q.t === 'mc' ? 'mcq' : 'tf', goc: goc, ch: q.book, bai: q.book + ':' + q.ch, nhan: tenSach(sach(q.book)) + ', chương ' + q.ch };
  }

  // ---------- Đề có sẵn: mỗi sách 1 đề trộn + 2 đề cố định, mỗi định hướng 1 + 3; thêm bài kiểm tra nhanh của từng chương ----------
  var de = CN.examCatalog(BOOKS, MAN).filter(function (e) { return e.available; }).map(function (e) {
    var tron = e.mode === 'random';
    return { id: e.id, ten: tron ? 'Đề trộn' : 'Đề số ' + e.id.split(':')[2], phu: e.kind === 'book' ? tenSach(sach(e.book)) : CN.TRACKS[e.track].name + ', cả ba lớp', moTa: tron ? 'Mỗi lần làm là một đề khác.' : 'Đề cố định, làm lại vẫn là đề này để so điểm.',
      nhom: e.kind === 'book' ? e.book : e.track, seed: tron ? undefined : e.seed, ngau: tron, sach: e.books, dung: function (seed) { return CN.buildExam(e, seed).map(function (q) { return q.id; }); } };
  });
  SACH.forEach(function (b) {
    b.chapters.forEach(function (c) {
      var e = CN.quickEntry(b, c.ch, MAN); if (!e || !e.available) return;
      de.push({ id: e.id, ten: 'Kiểm tra nhanh', phu: 'Chương ' + c.ch + '. ' + c.title, nhom: 'nhanh', an: true, ngau: true, phut: e.minutes, diem: { mcq: e.max.mcq, tf: e.max.tf }, khung: { mcq: e.quota.mcq, tf: e.quota.tf }, file: [b.id + ':' + c.ch],
        dung: function (seed) { return CN.buildExam(e, seed).map(function (q) { return q.id; }); } });
    });
  });

  var m = K.khai({
    id: 'cn', ten: 'Công nghệ 10 – 12', ngan: 'Công nghệ', pham: 'Kết nối tri thức', chu: 'thuong', khung: { mcq: 24, tf: 4 }, phut: 50, tenChuong: 'Sách', tenBai: 'Chương', caChuong: 'Cả sách', batBuocChuong: true,
    nguonDap: 'Nội dung bám sách Kết nối tri thức, số liệu quan trọng hãy đối chiếu SGK.',
    on: { ten: 'Lý thuyết', moTa: '6 sách, 43 chương, 6 mô phỏng, có ô tìm kiếm.', ve: lyThuyet },
    moTaPhan: 'Chọn sách, chọn chương. Có bài kiểm tra nhanh 15 phút cho từng chương.',
    moTaDe: '26 đề theo sách hoặc theo định hướng, hardcore tự trộn và 6 bộ tự luận HSG.',
    chuong: SACH.map(function (b) { return { id: b.id, ngan: 'Lớp ' + b.grade, ten: b.short, bai: b.chapters.filter(function (c) { return co(b, c); }).map(function (c) { return { id: b.id + ':' + c.ch, ten: c.ch + '. ' + c.title }; }) }; }),
    nhomDe: [{ id: 'ind', ngan: 'Công nghiệp, 3 lớp', ten: 'Định hướng Công nghiệp, cả ba lớp' }, { id: 'agr', ngan: 'Nông nghiệp, 3 lớp', ten: 'Định hướng Nông nghiệp, cả ba lớp' }].concat(SACH.map(function (b) { return { id: b.id, ngan: tenSach(b), ten: tenSach(b) }; })),
    de: de, soDe: 26, cau: [], khongThu: true, khongTuBoc: true,
    nguon: function () { return SACH.map(function (b) { return { pv: 'c:' + b.id, ten: tenSach(b), nhom: b.track }; }); },
    // Số câu lấy từ manifest nên không cần tải dữ liệu mới biết
    dem: function (loai, pv) {
      return (Array.isArray(pv) ? pv : [pv]).reduce(function (a, p) {
        return a + Object.keys(MAN.chapters).filter(function (k) { return !p || (p.charAt(0) === 'b' ? k === p.slice(2) : k.indexOf(p.slice(2) + ':') === 0); }).reduce(function (s, k) { var c = MAN.chapters[k]; return s + (loai === 'mcq' ? c.mc : loai === 'tf' ? c.tf : loai ? 0 : c.mc + c.tf); }, 0);
      }, 0);
    },
    cuaMon: function (id) { return /^cn\d\d-[a-z]+:\d+:/.test(id); },
    nap: function (x) {
      var ch = {}; // { ids } hoặc { pv }
      if (x.ids) x.ids.forEach(function (id) { ch[id.split(':').slice(0, 2).join(':')] = 1; });
      else (Array.isArray(x.pv) ? x.pv : [x.pv]).forEach(function (p) {
        if (p.charAt(0) === 'b') { ch[p.slice(2)] = 1; return; }
        var d = p.charAt(0) === 'd' ? K.deCua(m, p.slice(2)) : { sach: [p.slice(2)] };
        (d.file || []).forEach(function (k) { ch[k] = 1; }); (d.sach || []).forEach(function (b) { Object.keys(MAN.chapters).forEach(function (k) { if (k.indexOf(b + ':') === 0) ch[k] = 1; }); });
      });
      return Promise.all(Object.keys(ch).filter(function (k) { return MAN.chapters[k]; }).map(function (k) { return g.MON.tai(MAN.chapters[k].file); })).then(nhap);
    },
    // Kiểm thử trong Node: nạp hết các chương
    napHet: function (nap) { Object.keys(MAN.chapters).forEach(function (k) { nap(MAN.chapters[k].file); }); nhap(); },
    themPhan: function (pv) {
      var d = pv.charAt(0) === 'b' && K.deCua(m, 'q:' + pv.slice(2)); if (!d) return '';
      return '<li><button type="button" class="hang-o" data-tm="de" data-v="' + d.id + '"><span><b>Kiểm tra nhanh chương này</b><small>10 trắc nghiệm và 2 đúng/sai, 15 phút, thang 10</small></span><span class="btn trang" aria-hidden="true">Làm</span></button></li>' +
        '<li><a class="hang-o" href="cn.html?b=' + pv.slice(2).replace(':', '&amp;c=') + '"><span><b>Đọc lại lý thuyết chương này</b></span><span class="btn trang" aria-hidden="true">Mở</span></a></li>';
    },
    themDe: function () {
      return '<section class="nhom-de"><h2>Tự luận kiểu HSG TP.HCM</h2><p class="nhat">Đề luyện tự soạn, 120 phút, thang 20, có đáp án mẫu và biểu điểm để tự chấm. Công nghệ chỉ có trong kỳ HSG lớp 12 TP.HCM từ năm học 2025 – 2026 và chưa có đề gốc công khai. Nguồn: <a href="https://tuoitre.vn/tp-hcm-thay-doi-quy-dinh-thi-hoc-sinh-gioi-sau-sap-nhap-20251030194758016.htm" target="_blank" rel="noopener">Tuổi Trẻ, 30/10/2025</a>.</p><ul class="hangs"><li><a class="hang-o" href="cong-nghe-hsg.html"><span><b>' + MAN.hsg.length + ' bộ đề tự luận</b><small>3 bộ Công nghiệp, 3 bộ Nông nghiệp</small></span><span class="btn trang" aria-hidden="true">Mở</span></a></li></ul></section>';
    },
    lichSuCu: [{ khoa: 'cn.history.v1', doi: function (h) { return { ma: h.id, ten: h.title, kieu: 'de', che: h.mode, diem: h.total, thang: 10, giay: h.used || 0, luc: g.Luu.luc(h.date) }; } }]
  });
  function nhap() { K.nhap(m, CN.questions(THU).map(doi)); }

  function lyThuyet() {
    var h = '<form class="tim" action="cong-nghe-tim.html" method="get" role="search"><input type="search" name="q" autocomplete="off" placeholder="Tìm bài, ví dụ: động cơ 4 kì" aria-label="Tìm trong Công nghệ"><button class="btn" type="submit">Tìm</button></form>';
    [['ind', 'Định hướng Công nghiệp'], ['agr', 'Định hướng Nông nghiệp']].forEach(function (t) {
      h += '<h2 class="nho-ten">' + t[1] + '</h2>' + SACH.filter(function (b) { return b.track === t[0]; }).map(function (b) {
        return '<details class="sach" id="' + b.id + '"><summary><span><b>' + esc(tenSach(b)) + '</b><small>' + b.chapters.length + ' chương</small></span></summary><ul class="hangs">' + b.chapters.map(function (c) {
          return co(b, c) ? '<li><a class="hang-o" href="cn.html?b=' + b.id + '&amp;c=' + c.ch + '"><span><b>Chương ' + c.ch + '. ' + esc(c.title) + '</b><small>' + c.lessons.length + ' bài</small></span><span class="btn trang" aria-hidden="true">Đọc</span></a></li>' : '';
        }).join('') + '</ul></details>';
      }).join('');
    });
    return h + '<h2 class="nho-ten">Mô phỏng</h2><ul class="hangs"><li><a class="hang-o" href="cong-nghe-mo-phong.html"><span><b>6 mô phỏng tương tác</b><small>Hình chiếu, động cơ 4 kì, vạch màu điện trở, cổng logic, tính phân bón, tính thức ăn</small></span><span class="btn trang" aria-hidden="true">Mở</span></a></li></ul>';
  }
})(window);
