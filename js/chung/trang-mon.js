/* Trang của một môn, môn nào cũng cùng khung: Ôn nhanh · Luyện theo phần · Làm full đề · Chơi.
   Gọi TrangMon.mo('su') ở cuối trang HTML. Đường dẫn trong trang: #on · #theo-phan · #full-de · #hardcore · #lam (đang làm bài).
   Quay lại màn trước thì đứng đúng chỗ cũ (vị trí cuộn nhớ theo từng màn). */
(function (g, doc) {
  'use strict';
  var C = g.Chem, K = g.Kho, L = g.Luu, U = g.Khung, H = g.Hinh, LB = g.LamBai, $ = U.$, esc = U.esc;
  var M = null, l = null, Y = {}, cu = '', pham = '', hard = null, nhom = '';
  var MAN = { 'on': on, 'theo-phan': theoPhan, 'full-de': fullDe, 'hardcore': hardcore };

  function F(s) { return M.chu === 'thuong' ? C.text(s || '') : C.chem(s || ''); }
  function khungDe() { return M.phan.map(function (p) { return M.khung[p] + ' ' + K.TEN[p].toLowerCase(); }).join(', ').replace(/ \/ /g, '/'); }
  // to: mảng hồng đầu trang (Khung.to). Màn chính chia đôi trên máy tính: trái là tên môn với con quái, phải là việc để làm
  function trang(ten, ve, to, than) {
    $('#app').innerHTML = U.dau(M.ten, ve ? { href: '#', ten: M.ngan } : { href: 'index.html', ten: 'Các môn' }) + '<main class="mon' + (ve ? '' : ' chia') + '">' + to + '<div class="wrap mon-than">' + than + '</div></main>' + U.chan('<b>' + esc(M.ten) + '</b>' + (M.pham ? ' · ' + esc(M.pham) : ''), esc(M.nguonDap || ''));
    doc.title = (ve ? ten + ' · ' : '') + M.ten;
  }
  function tieuDe(h, p) { return U.to(h, p ? '<p>' + p + '</p>' : '', '', 'gon'); }
  function cua(href, ten, mo, hinh) { return '<a class="dong" href="' + href + '"><span><b>' + ten + '</b><small>' + mo + '</small></span>' + H.icon(hinh) + '</a>'; }

  // ---------- Bài làm dở ----------
  function dangDo() { var o = l.dangLam(); return Object.keys(o).map(function (k) { return { k: k, v: o[k] }; }).filter(function (x) { return x.v && x.v.de && (M.nap || x.v.de.ids.every(function (id) { return M.by[id]; })); }).sort(function (a, b) { return b.v.luc - a.v.luc; }); }
  function daiDo() {
    var d = dangDo().slice(0, 3); if (!d.length) return '';
    return '<section class="do"><h2>Đang làm dở</h2>' + d.map(function (x) {
      return '<div class="do-o"><span><b>' + esc(x.v.de.ten) + '</b> ' + esc(x.v.de.phu || '') + '<small>' + x.v.lam + '/' + x.v.so + ' câu' + (x.v.che === 'thi' ? ' · còn ' + U.mmss(x.v.de.phut * 60 - x.v.giay) : '') + '</small></span><button type="button" class="link" data-tm="bodo" data-v="' + esc(x.k) + '">Bỏ</button><button type="button" class="btn" data-tm="lamtiep" data-v="' + esc(x.k) + '">Làm tiếp</button></div>';
    }).join('') + '</section>';
  }

  // ---------- Màn chính của môn ----------
  function chinh() {
    var sai = l.dsSai().length, ls = l.lichSu(), so = M.soDe || M.de.length, q = L.quai(M.id), h = daiDo() + (M.gioiThieu ? '<p class="gioi">' + esc(M.gioiThieu) + '</p>' : '') + '<nav class="dongs" aria-label="Cách học">';
    if (M.on) h += cua(M.on.link || '#on', M.on.ten || 'Ôn nhanh', esc(M.on.moTa), 'the');
    if (M.phan.length && !M.khongPhan) h += cua('#theo-phan', 'Luyện theo phần', esc(M.moTaPhan || 'Chọn chương, chọn dạng câu. Biết đúng sai ngay sau mỗi câu.'), 'vo');
    if (!M.khongDe) h += cua('#full-de', 'Làm full đề', esc(M.moTaDe || (so > 1 ? so + ' đề, đề thử bốc ngẫu nhiên và hardcore. Thi thử hoặc luyện tập.' : 'Đề thử bốc ngẫu nhiên và hardcore. Thi thử hoặc luyện tập.')), 'phieu');
    h += cua('choi.html#' + M.id, 'Chơi', esc(M.moTaChoi || 'Leo tháp, bắt bài, phá két… dùng chính câu của môn này.'), 'choi') + '</nav>';
    if (sai) h += '<section class="dai"><span><b>' + sai + ' câu từng sai</b><small>Làm đúng lại thì câu đó ra khỏi danh sách.</small></span><button type="button" class="btn" data-tm="sai">Làm lại</button></section>';
    if (M.xepHang && g.Backend && g.Backend.enabled) h += '<section class="hop-xh"><h2>Bảng xếp hạng</h2><p class="nhat">Mỗi đề lấy điểm cao nhất của mỗi người, cột Trung bình là trung bình các đề đã làm.</p><div id="rankbox"></div></section>';
    if (ls.length) h += '<section class="hop-ls"><div class="hang"><h2>Đã làm gần đây</h2><button type="button" class="link" data-tm="xoals">Xóa</button></div><ul class="ls">' + ls.slice(0, 6).map(function (x) {
      return '<li><span>' + esc(x.ten) + '<small>' + U.ngay(x.luc) + '</small></span><b>' + (x.diem === null || x.diem === undefined ? x.dung + '<i>/' + x.so + ' câu</i>' : C.fmt(x.diem) + '<i>/' + C.fmt(x.thang || 10) + '</i>') + '</b></li>';
    }).join('') + '</ul></section>';
    trang(M.ten, false, U.to(esc(M.ten), '<p>' + U.loiQuai(H.goi(M.id, M.ngan), q) + '</p>' + (q.bong ? '<p class="to-bong"><b>' + q.bong + '</b> câu đã đúng</p>' : ''), H.quai(M.id, q.tt) + (q.tt === 'ngu' ? '<i class="zz" aria-hidden="true">z<br>z</i>' : ''), 'mon-to'), h);
    if (M.xepHang && g.XepHang) g.XepHang.ve($('#rankbox'), M);
  }

  // ---------- Ôn nhanh ----------
  function on() {
    var o = M.on || {}, h = '';
    if (o.ve) h += o.ve();
    if (o.muc) h += '<ul class="hangs">' + o.muc.map(function (x) { return '<li><a class="hang-o" href="' + x.link + '"><span><b>' + esc(x.ten) + '</b><small>' + esc(x.moTa) + '</small></span><span class="btn trang" aria-hidden="true">Mở</span></a></li>'; }).join('') + '</ul>';
    (o.nho || []).forEach(function (n) { h += (n.ten ? '<h2 class="nho-ten">' + esc(n.ten) + '</h2>' : '') + '<div class="nho">' + n.ds.map(function (x) { return '<article><h3>' + esc(x.t) + '</h3><p>' + (x.html || esc(x.d).replace(/ · /g, '<br>')) + '</p></article>'; }).join('') + '</div>'; });
    trang('Ôn nhanh', true, tieuDe(o.ten || 'Ôn nhanh', o.phu ? esc(o.phu) : ''), h);
  }

  // ---------- Luyện theo phần ----------
  function chuongCua(pv) { return pv.charAt(0) === 'c' ? pv.slice(2) : (M.chuong.filter(function (c) { return (c.bai || []).some(function (b) { return 'b:' + b.id === pv; }); })[0] || {}).id; }
  function nut(v, ten, phu, chon) { return '<button type="button" class="con" data-tm="pv" data-v="' + v + '" aria-pressed="' + chon + '"><b>' + esc(ten) + '</b>' + (phu ? '<small>' + esc(phu) + '</small>' : '') + '</button>'; }
  function theoPhan() {
    if (pham && !K.tenPham(M, pham)) pham = '';
    if (M.batBuocChuong && !pham) pham = 'c:' + M.chuong[0].id;
    trang('Luyện theo phần', true, tieuDe('Luyện theo phần', 'Chọn chỗ muốn luyện, rồi chọn dạng câu. Không tính giờ, câu chưa gặp ra trước.'), '<div id="tp"></div>');
    veTheoPhan();
  }
  function veTheoPhan() {
    var ch = chuongCua(pham), c = M.chuong.filter(function (x) { return x.id === ch; })[0], gap = l.gap();
    var h = '<div class="cons" role="group" aria-label="' + esc(M.tenChuong || 'Chương') + '">' + (M.batBuocChuong ? '' : nut('', 'Tất cả', '', !pham)) + M.chuong.map(function (x) { return nut('c:' + x.id, x.ngan || x.ten, x.ngan ? x.ten : '', ch === x.id); }).join('') + '</div>';
    if (c && c.bai && c.bai.length > 6) h += '<label class="chon-de">' + esc(M.tenBai || 'Bài') + ' <select id="tp-bai"><option value="c:' + c.id + '">' + (M.caChuong || 'Cả chương') + '</option>' + c.bai.map(function (b) { return '<option value="b:' + b.id + '"' + (pham === 'b:' + b.id ? ' selected' : '') + '>' + esc(b.ten) + '</option>'; }).join('') + '</select></label>';
    else if (c && c.bai && c.bai.length > 1) h += '<div class="cons nhe" role="group" aria-label="' + esc(M.tenBai || 'Bài') + '">' + nut('c:' + c.id, M.caChuong || 'Cả chương', '', pham === 'c:' + c.id) + c.bai.map(function (b) { return nut('b:' + b.id, b.ten, '', pham === 'b:' + b.id); }).join('') + '</div>';
    h += '<ul class="hangs">' + M.phan.map(function (p) {
      var n = K.dem(M, p, pham), moi = M.dem ? 0 : K.loc(M, p, pham).filter(function (x) { return !gap[x.id]; }).length, lay = Math.min(n, M.khung[p]);
      return n ? '<li><button type="button" class="hang-o" data-tm="phan" data-v="' + p + '"><span><b>' + (M.phan.length > 1 ? K.tenPhan(M, p) + ' · ' : '') + K.TEN[p] + '</b><small>' + lay + ' câu mỗi lượt, kho có ' + n + (moi && moi < n ? ', còn ' + moi + ' câu chưa gặp' : '') + '</small></span><span class="btn" aria-hidden="true">Làm</span></button></li>' : '';
    }).join('');
    var tong = M.phan.reduce(function (a, p) { return a + K.dem(M, p, pham); }, 0);
    if ((pham || M.khongDe) && tong && tong <= 300) h += '<li><button type="button" class="hang-o" data-tm="bai"><span><b>Làm hết ' + (pham ? 'chỗ này' : 'cả môn') + '</b><small>' + tong + ' câu, đủ các dạng</small></span><span class="btn trang" aria-hidden="true">Làm</span></button></li>';
    if (M.themPhan) h += M.themPhan(pham);
    $('#tp').innerHTML = h + '</ul>'; var s = $('#tp-bai'); if (s) s.onchange = function () { pham = s.value; veTheoPhan(); $('#tp-bai').focus({ preventScroll: true }); };
  }

  // ---------- Full đề ----------
  function fullDe() {
    var cao = l.caoNhat(), nh = M.nhomDe.filter(function (n) { return M.de.some(function (d) { return d.nhom === n.id; }); });
    var che = L.tuyChon('che') || 'thi', h = '<div class="cons hai" role="group" aria-label="Kiểu làm">' + [['thi', 'Thi thử', 'Tính giờ, nộp mới biết'], ['luyen', 'Luyện tập', 'Chọn là biết đúng sai']].map(function (x) { return '<button type="button" class="con" data-tm="che" data-v="' + x[0] + '" aria-pressed="' + (che === x[0]) + '"><b>' + x[1] + '</b><small>' + x[2] + '</small></button>'; }).join('') + '</div><ul class="hangs noi">';
    if (!M.khongThu) h += '<li><button type="button" class="hang-o" data-tm="thu"><span><b>Đề thử</b><small>' + esc(M.moTaThu || 'Bốc ngẫu nhiên theo tỉ lệ từng chương, mỗi lần một đề khác') + '</small></span>' + diemCao(cao[M.thu || 'thu']) + '<span class="btn" aria-hidden="true">Làm bài</span></button></li>';
    if (M.khongTuBoc) h += '<li><a class="hang-o" href="#hardcore"><span><b>Hardcore</b><small>Tự chọn sách để trộn, các dạng câu nằm lẫn nhau, nộp bài mới biết đúng sai</small></span>' + diemCao(cao.hard) + '<span class="btn" aria-hidden="true">Chọn sách</span></a></li>';
    else h += '<li class="doi"><button type="button" class="hang-o" data-tm="hardtd"><span><b>Hardcore</b><small>' + esc(moTaHard()) + '</small></span>' + diemCao(cao.hard) + '<span class="btn" aria-hidden="true">Bốc đề, làm luôn</span></button><a class="link" href="#hardcore">Tự chọn để trộn</a></li>';
    h += '</ul>';
    if (nh.length > 1) h += '<div class="cons nhe" role="group" aria-label="Lọc đề">' + [{ id: '', ten: 'Tất cả' }].concat(nh).map(function (n) { return '<button type="button" class="con" data-tm="nhom" data-v="' + n.id + '" aria-pressed="' + (nhom === String(n.id)) + '"><b>' + esc(n.ngan || n.ten) + '</b></button>'; }).join('') + '</div>';
    trang('Làm full đề', true, tieuDe('Làm full đề', 'Một đề ' + M.soCau + ' câu, ' + M.phut + ' phút: ' + khungDe() + '.'), h + '<div id="ds"></div>' + (M.themDe ? M.themDe() : '')); veDe();
  }
  function moTaHard() {
    var n = K.nguon(M); if (n[0].pv.charAt(0) === 'd') return 'Máy bốc 4 đề rồi trộn thành ' + M.soCau + ' câu, các dạng nằm lẫn nhau, nộp bài mới biết đúng sai';
    return 'Đủ ' + K.demHard(M, n.map(function (x) { return x.pv; }), 0) + ' câu của kho, xáo cả câu lẫn đáp án, nộp bài mới biết đúng sai';
  }
  function diemCao(d) { return d === undefined ? '' : '<em><small>Cao nhất</small> ' + C.fmt(d) + '</em>'; }
  function veDe() {
    var cao = l.caoNhat(), dg = l.dangLam();
    $('#ds').innerHTML = M.nhomDe.filter(function (n) { return !nhom || String(n.id) === nhom; }).map(function (n) {
      var ds = M.de.filter(function (d) { return d.nhom === n.id; }); if (!ds.length) return '';
      return '<section class="nhom-de"><h2>' + esc(n.ten) + '</h2>' + (n.moTa ? '<p class="nhat">' + esc(n.moTa) + '</p>' : '') + '<ul class="hangs">' + ds.map(function (d) {
        var k = 'de:' + d.id, do1 = dg[k];
        return '<li class="' + (d.tai ? 'doi' : '') + '"><button type="button" class="hang-o" data-tm="de" data-v="' + esc(d.id) + '"><span><b>' + esc(d.ten) + (d.phu ? ' <i>' + esc(d.phu) + '</i>' : '') + '</b><small>' + F(d.moTa) + '</small></span>' + diemCao(cao[d.id]) +
          '<span class="btn trang" aria-hidden="true">' + (do1 ? 'Làm tiếp ' + do1.lam + '/' + do1.so : 'Làm bài') + '</span></button>' + (d.tai ? '<a class="link" href="' + esc(d.tai) + '" download>Tải Word</a>' : '') + '</li>';
      }).join('') + '</ul></section>';
    }).join('');
  }

  // ---------- Hardcore tự chọn ----------
  function hardcore() {
    var ds = K.nguon(M), k = 'hard.' + M.id;
    if (!hard) { hard = L.tuyChon(k) || { pv: [], n: 1 }; hard.pv = hard.pv.filter(function (p) { return ds.some(function (x) { return x.pv === p; }); }); }
    trang('Hardcore', true, tieuDe('Hardcore tự trộn', 'Chọn từ 2 nguồn trở lên. Các dạng câu nằm lẫn vào nhau, đảo cả câu lẫn phương án, nộp bài mới biết đáp án.'), '<div id="hc"></div>');
    veHard();
  }
  function veHard() {
    var ds = K.nguon(M), n = hard.pv.length, so = n ? K.demHard(M, hard.pv, hard.n) : 0, nh = {}, tt = [];
    ds.forEach(function (x) { var t = x.nhom || ''; if (!nh[t]) { nh[t] = []; tt.push(t); } nh[t].push(x); });
    function o(v, chon, a, b, tm) { return '<button type="button" class="con" data-tm="' + tm + '" data-v="' + v + '" aria-pressed="' + chon + '"><b>' + esc(a) + '</b>' + (b ? '<small>' + esc(b) + '</small>' : '') + '</button>'; }
    $('#hc').innerHTML = '<p class="hang">' + (ds.length > 5 ? '<button type="button" class="link" data-tm="hrand">Bốc giúp 4 nguồn</button>' : '') + '<button type="button" class="link" data-tm="hall">Chọn hết</button><button type="button" class="link" data-tm="hnone">Bỏ chọn hết</button></p>' + tt.map(function (t) {
      var ten = (M.nhomDe.filter(function (x) { return x.id === t; })[0] || {}).ten;
      return (tt.length > 1 && ten ? '<h2 class="nho-ten">' + esc(ten) + '</h2>' : '') + '<div class="cons luoi">' + nh[t].map(function (x) { return o(x.pv, hard.pv.indexOf(x.pv) >= 0, x.ten, x.moTa, 'hpick'); }).join('') + '</div>';
    }).join('') + '<h2 class="nho-ten">Số câu</h2><div class="cons">' + [[1, 'Bằng một đề', M.soCau + ' câu'], [2, 'Gấp đôi', M.soCau * 2 + ' câu'], [0, 'Làm hết', 'mọi câu đã chọn']].map(function (x) { return o(x[0], hard.n === x[0], x[1], x[2], 'hsize'); }).join('') + '</div>' +
      '<div class="day"><span>' + (n > 1 ? '<b>' + so + ' câu</b> · ' + K.phutCho(M, so) + ' phút' : n ? 'Chọn thêm ít nhất 1 nguồn nữa' : 'Chưa chọn nguồn nào') + '</span><button type="button" class="btn" data-tm="hgo"' + (n > 1 ? '' : ' disabled') + '>Làm bài</button></div>';
  }

  // ---------- Vào bài ----------
  // Bài nên làm tiếp: đề kế trong nhóm, hoặc bài kế trong chương
  function tiep(de) {
    var ds, i;
    if (de.kieu === 'de') { ds = M.de.filter(function (d) { return d.nhom === (K.deCua(M, de.ma) || {}).nhom; }); i = ds.map(function (d) { return d.id; }).indexOf(de.ma); return ds[i + 1] ? { ten: ds[i + 1].ten, de: K.deCo(M, ds[i + 1].id, K.seedMoi(), l.gap) } : null; }
    if (de.kieu !== 'bai' && de.kieu !== 'phan') return null;
    var pv = de.lai[de.kieu === 'bai' ? 1 : 2]; if (!pv) return null;
    ds = []; M.chuong.forEach(function (c) { if (pv.charAt(0) === 'c' || !c.bai) ds.push('c:' + c.id); else c.bai.forEach(function (b) { ds.push('b:' + b.id); }); });
    ds = ds.filter(function (p) { return K.dem(M, de.kieu === 'phan' ? de.lai[1] : null, p); }); i = ds.indexOf(pv); if (i < 0 || !ds[i + 1] || M.nap) return null;
    return { ten: K.tenPham(M, ds[i + 1]), de: de.kieu === 'bai' ? K.deBai(M, ds[i + 1], K.seedMoi()) : K.dePhan(M, de.lai[1], ds[i + 1], K.seedMoi(), l.gap) };
  }
  function vao(de, dang) {
    if (!de || !de.ids.length) return;
    if (location.hash !== '#lam') { nhoCho(); history.pushState(null, '', '#lam'); cu = 'lam'; }
    LB.mo(M, de, { dang: dang, tiep: tiep, thoat: ra, xong: M.xepHang && g.XepHang ? function (kq, S) { return g.XepHang.nop(M, kq, S); } : null });
  }
  function ra() { if (Y.co) history.back(); else { history.replaceState(null, '', location.pathname + location.search + '#full-de'); di(); } }
  // Công nghệ tải từng phần dữ liệu: M.nap({ pv: phạm vi }) hoặc M.nap({ ids: mã câu }) trả về promise
  function sau(x, fn) {
    if (!M.nap) return fn();
    M.nap(x).then(fn, function () { U.hoi({ ten: 'Chưa tải được câu hỏi', chu: '<p>Kiểm tra mạng rồi thử lại.</p>', nut: [{ v: 1, ten: 'Đóng' }] }); });
  }
  // Đề đang làm dở thì làm tiếp luôn
  function vaoDe(id) { var d = l.dangLam()['de:' + id]; sau({ pv: 'd:' + id }, function () { if (d) vao(d.de, d); else vao(K.deCo(M, id, K.seedMoi(), l.gap)); }); }

  // ---------- Đường dẫn ----------
  function nhoCho() { Y[cu] = g.scrollY; Y.co = true; }
  function di() {
    var h = location.hash.slice(1), d;
    if (LB.dangMo()) LB.dong();
    if (h === 'lam') { d = dangDo()[0]; if (d) { cu = 'lam'; return sau({ ids: d.v.de.ids }, function () { vao(d.v.de, d.v); }); } history.replaceState(null, '', location.pathname + location.search); h = ''; }
    if (/^theo-phan\//.test(h)) { pham = decodeURIComponent(h.slice(10)); h = 'theo-phan'; }
    if (/^full-de\//.test(h)) { nhom = decodeURIComponent(h.slice(8)); h = 'full-de'; }
    if (/^de\//.test(h)) { history.replaceState(null, '', '#full-de'); cu = 'full-de'; fullDe(); return vaoDe(decodeURIComponent(h.slice(3))); }
    cu = MAN[h] ? h : ''; (MAN[h] || chinh)(); U.nhay(Y[cu] || 0); Y[cu] = 0;
  }
  doc.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-tm]'); if (!M) return;
    if (!t) { var a = e.target.closest && e.target.closest('a[href^="#"]'); if (a && !LB.dangMo()) { nhoCho(); Y[a.getAttribute('href').slice(1)] = 0; } return; }
    var tm = t.getAttribute('data-tm'), v = t.getAttribute('data-v'), sel;
    if (tm === 'pv') { pham = v; veTheoPhan(); }
    else if (tm === 'phan') sau({ pv: pham }, function () { vao(K.dePhan(M, v, pham, K.seedMoi(), l.gap)); });
    else if (tm === 'bai') sau({ pv: pham }, function () { vao(K.deBai(M, pham, K.seedMoi())); });
    else if (tm === 'thu') { if (M.thu) vaoDe(M.thu); else vao(K.deThu(M, K.seedMoi(), l.gap)); }
    else if (tm === 'hardtd') vao(K.hardTuDong(M, K.seedMoi()));
    else if (tm === 'de') vaoDe(v);
    else if (tm === 'che') { L.tuyChon('che', v); U.$$('[data-tm="che"]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-v') === v); }); return; }
    else if (tm === 'nhom') { nhom = v; U.$$('[data-tm="nhom"]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-v') === v); }); veDe(); return; }
    else if (tm === 'sai') sau({ ids: l.dsSai() }, function () { vao(K.deSai(M, l.dsSai(), K.seedMoi())); });
    else if (tm === 'lamtiep') { var d = l.dangLam()[v]; if (d) sau({ ids: d.de.ids }, function () { vao(d.de, d); }); }
    else if (tm === 'bodo') { l.bo(v); chinh(); U.nhay(0); }
    else if (tm === 'xoals') U.hoi({ ten: 'Xóa lịch sử làm bài?', chu: '<p>Điểm các đề đã làm trên máy này sẽ mất. Danh sách câu sai vẫn giữ.</p>', nut: [{ v: 1, ten: 'Xóa' }, { v: 0, ten: 'Thôi' }] }).then(function (x) { if (x) { var y = g.scrollY; l.xoaLichSu(); chinh(); U.nhay(y); } });
    else if (tm === 'hgo') sau({ pv: hard.pv }, function () { vao(K.deHard(M, hard.pv, hard.n, K.seedMoi())); });
    else if (/^h(pick|size|all|none|rand)$/.test(tm)) {
      if (tm === 'hpick') { var i = hard.pv.indexOf(v); if (i < 0) hard.pv.push(v); else hard.pv.splice(i, 1); }
      if (tm === 'hsize') hard.n = +v;
      if (tm === 'hrand') hard.pv = C.makeRng(K.seedMoi()).shuffle(K.nguon(M)).slice(0, 4).map(function (x) { return x.pv; });
      if (tm === 'hall' || tm === 'hnone') hard.pv = tm === 'hall' ? K.nguon(M).map(function (x) { return x.pv; }) : [];
      L.tuyChon('hard.' + M.id, hard); veHard();
    } else return;
    // Vẽ lại một mảng thì trả tiêu điểm về nút vừa bấm, trang đứng yên
    sel = $('[data-tm="' + tm + '"]' + (v === null ? '' : '[data-v="' + v + '"]')); if (sel && !LB.dangMo()) sel.focus({ preventScroll: true });
  });

  function mo(id) {
    history.scrollRestoration = 'manual';
    g.MON.nap(id).then(function (m) {
      M = m; l = L.mon(m); if (m.sanSang) m.sanSang();
      g.addEventListener('hashchange', di);
      di();
    }, function () { $('#app').innerHTML = U.dau('Ôn tập THPT') + '<div class="wrap trong"><h1>Chưa tải được trang</h1><p>Kiểm tra mạng rồi thử lại.</p><button class="btn" type="button" onclick="location.reload()">Tải lại</button></div>'; });
  }
  g.TrangMon = { mo: mo };
})(window, document);
