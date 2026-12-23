/* Màn làm bài dùng chung cho mọi môn và mọi kiểu đề: làm bài, chấm, xem lại, làm lại ngay tại chỗ.
   LamBai.mo(m, de, opt) với de lấy từ Kho (js/chung/kho.js). opt:
     che    'thi' (tính giờ, nộp mới chấm) hoặc 'luyen' (chấm ngay từng câu)
     dang   bài làm dở lấy từ Luu, để làm tiếp
     tiep   hàm (de) -> { ten, de } bài nên làm tiếp theo, hoặc null
     thoat  hàm gọi khi rời màn làm bài;  xong  hàm (kq, S) gọi khi có điểm, trả về HTML chèn thêm (vd bảng xếp hạng)
   Bài đang làm được giữ lại trên máy sau mỗi câu, nên thoát ra hay lỡ tải lại trang đều làm tiếp được.
   Trang không tự cuộn: mỗi lần một câu, nút chuyển câu nằm cố định ở đáy.
   Danh sách câu là phiếu trả lời như lúc thi: chọn phương án nào thì ô đó được tô bút chì; biết đáp án rồi thì ô đúng nở thành hoa. */
(function (g, doc) {
  'use strict';
  var C = g.Chem, R = g.Render, K = g.Kho, L = g.Luu, U = g.Khung, H = g.Hinh, $ = U.$, $$ = U.$$, esc = U.esc;
  var S = null, gio = null;
  var CHIA = { mcq: 'Mỗi câu một đáp án đúng', tf: 'Đúng 1 ý được 0,1 · 2 ý 0,25 · 3 ý 0,5 · 4 ý 1 điểm', short: 'Điền số, dùng dấu phẩy', cloze: 'Gõ cụm từ, không phân biệt chữ hoa, chữ thường' };

  function khoaDo(de) { return de.kieu === 'de' ? 'de:' + de.ma : de.ma; }
  function thoiGian(s) { s = Math.round(s); return s < 60 ? s + ' giây' : Math.floor(s / 60) + ' phút' + (s % 60 ? ' ' + s % 60 + ' giây' : ''); }
  function coGio(de) { return de.kieu === 'de' || de.kieu === 'thu' || de.kieu === 'hard'; }
  function doiChe(de) { return de.kieu === 'de' || de.kieu === 'thu'; } // hardcore luôn nộp mới biết; bài luyện thì luôn chấm ngay
  function daLam(i) { return C.isAnswered(S.qs[i], S.ans[i]); }
  function dung(i) { return C.scoreQuestion(S.qs[i], S.ans[i]) >= C.fullScore(S.qs[i]) - 1e-9; }
  function soLam() { return S.qs.filter(function (q, i) { return daLam(i); }).length; }
  function giay() { return S.xong ? S.giay : S.giay + (Date.now() - S.moc) / 1000; }
  function conLai() { return S.de.phut * 60 - giay(); }

  function mo(m, de, opt) {
    dungGio(); opt = opt || {};
    var d = opt.dang || {};
    S = { m: m, de: de, opt: opt, l: L.mon(m), bong: L.mon(m).soBong(), qs: K.dungCau(m, de), ans: d.ans || {}, xem: d.xem || {}, thu: {}, kx: L.tuyChon('kx') || 'tung',
      che: !coGio(de) ? 'luyen' : !doiChe(de) ? 'thi' : d.che || opt.che || L.tuyChon('che') || 'thi',
      i: Math.min(d.i || 0, de.ids.length - 1), giay: d.giay || 0, moc: Date.now(), xong: false, loc: '' };
    ve(); U.nhay(0);
    gio = setInterval(tick, 1000);
  }
  function dungGio() { if (gio) { clearInterval(gio); gio = null; } }
  function tick() {
    if (!S || S.xong) return dungGio();
    if (S.che !== 'thi') return;
    var c = conLai(), el = $('#lb-gio'); if (el) { el.textContent = U.mmss(c); el.classList.toggle('warn', c <= 300); }
    if (c <= 0) nop(true);
  }
  function luu() {
    if (!S || S.xong || !soLam()) return;
    S.l.giu(khoaDo(S.de), { de: S.de, ans: S.ans, xem: S.xem, che: S.che, giay: giay(), i: S.i, luc: Date.now(), lam: soLam(), so: S.qs.length });
  }
  function thoat() { if (!S) return; var o = S.opt; luu(); dungGio(); S = null; if (o.thoat) o.thoat(); }

  // ---------- Vẽ ----------
  function nutChe() {
    return '<div class="doan" role="group" aria-label="Cách làm">' + [['thi', 'Thi thử'], ['luyen', 'Luyện tập']].map(function (x) {
      return '<button type="button" data-lb="che" data-v="' + x[0] + '" aria-pressed="' + (S.che === x[0]) + '">' + x[1] + '</button>';
    }).join('') + '</div>';
  }
  function nutXem() {
    return '<div class="doan" role="group" aria-label="Cách xem đề">' + [['tung', 'Từng câu'], ['het', 'Cả đề']].map(function (x) {
      return '<button type="button" data-lb="kx" data-v="' + x[0] + '" aria-pressed="' + (S.kx === x[0]) + '">' + x[1] + '</button>';
    }).join('') + '</div>';
  }
  // Một câu trên phiếu: số câu và bốn cột. Trắc nghiệm một hàng A B C D; đúng/sai hai hàng Đ, S cho bốn ý; trả lời ngắn là các ô viết số
  function hangPhieu(i) {
    var q = S.qs[i], a = S.ans[i], x = S.xong || !!S.xem[i], lam = daLam(i), lop = 'ph-c' + (lam ? ' lam' : ''), o = '', loi = lam ? '' : ', chưa làm';
    function oTron(chu, chon, dap) { return '<i class="' + (chon ? (!x ? 'to' : dap ? 'no' : 'to gach') : x && dap ? 'dap' : '') + '">' + chu + '</i>'; }
    if (q.type === 'mcq') { o = q.options.map(function (_, k) { return oTron(R.L[k], a === k, k === q.correct); }).join(''); if (lam) loi = ', chọn ' + R.L[a]; }
    else if (q.type === 'tf') { lop += ' hai'; o = [true, false].map(function (v) { return q.items.map(function (it, k) { return oTron(v ? 'Đ' : 'S', !!a && a[k] === v, it.a === v); }).join(''); }).join(''); }
    else {
      var s = q.type === 'short' ? String(a === undefined || a === null ? '' : a).trim() : lam ? (a || []).filter(Boolean).length + '/' + q.keys.length : '';
      o = s.length > 4 || q.type !== 'short' ? '<u class="dai">' + esc(s) + '</u>' : [0, 1, 2, 3].map(function (k) { return '<u>' + esc(s.charAt(k)) + '</u>'; }).join('');
      if (x && lam) lop += dung(i) ? ' ok' : ' bad'; if (s) loi = ', viết ' + s;
    }
    if (x && lam) loi += dung(i) ? ', đúng' : ', chưa đúng';
    if (!S.xong && S.kx === 'tung' && i === S.i) lop += ' nay';
    return '<button type="button" class="' + lop + '" data-lb="toi" data-i="' + i + '" aria-label="Câu ' + (i + 1) + esc(loi) + '"><b>' + (i + 1) + '</b>' + o + '</button>';
  }
  function theoPhan() { // nhóm câu liền nhau cùng loại; đề trộn lẫn thì một nhóm
    var ds = [];
    S.qs.forEach(function (q, i) { var c = ds[ds.length - 1], t = S.de.kieu === 'hard' ? 'hard' : q.type; if (c && c.t === t) c.i.push(i); else ds.push({ t: t, i: [i] }); });
    return ds;
  }
  function tenNhom(n) { return n.t === 'hard' ? 'Trộn các dạng' : (S.m.phan.length > 1 && S.m.phan.indexOf(n.t) >= 0 ? K.tenPhan(S.m, n.t) + '. ' : '') + K.TEN[n.t]; }
  function bang() {
    return '<div class="phieu">' + theoPhan().map(function (n) { return '<h3>' + tenNhom(n) + '</h3><div class="ph-cot">' + n.i.map(hangPhieu).join('') + '</div>'; }).join('') + '</div>';
  }
  function dem() {
    var n = soLam(), x = Object.keys(S.xem).length, ok = S.qs.filter(function (q, i) { return S.xem[i] && dung(i); }).length;
    return 'Đã làm ' + n + '/' + S.qs.length + (x ? ' · đúng ' + ok : '');
  }
  function ve() {
    var h = '<div class="lb" data-kx="' + S.kx + '"><header class="lb-dau"><div class="wrap"><button type="button" class="lb-x" data-lb="thoat" aria-label="Thoát, bài được giữ lại">✕</button>' +
      '<div class="lb-ten"><h1>' + esc(S.de.ten) + '</h1><small>' + esc(S.m.ngan + (S.de.phu ? ' · ' + S.de.phu : '')) + '</small></div>' + (doiChe(S.de) ? nutChe() : '') +
      (S.che === 'thi' ? '<span class="clock" id="lb-gio">' + U.mmss(conLai()) + '</span>' : '') + '</div></header>' +
      '<div class="wrap lb-than"><main id="lb-cau" tabindex="-1"></main><aside class="lb-ben" aria-label="Phiếu trả lời"><div id="lb-ben"></div><div class="lb-cuoi"><p class="lb-dem" id="lb-dem"></p>' +
      '<button type="button" class="btn trang" data-lb="nop">' + (S.che === 'thi' ? 'Nộp bài' : 'Xem kết quả') + '</button></div>' + nutXem() + '</aside></div>' +
      '<p class="an" role="status" id="lb-bao"></p><nav class="lb-duoi" aria-label="Chuyển câu"><div class="wrap" id="lb-duoi"></div></nav></div>';
    $('#app').innerHTML = h; doc.title = S.de.ten + ' · ' + S.m.ten;
    veCau(); veBen();
  }
  function veBen() {
    var b = $('#lb-ben'), n = S.qs.length, cuoi = S.i === n - 1; if (!b) return;
    b.innerHTML = bang(); $('#lb-dem').textContent = dem();
    var nop = S.che === 'thi' ? 'Nộp bài' : 'Xem kết quả';
    var ds = '<button type="button" class="lb-ds" data-lb="ds" aria-label="Mở phiếu trả lời, đã làm ' + soLam() + ' trên ' + n + ' câu">Phiếu ' + soLam() + '/' + n + '</button>';
    $('#lb-duoi').innerHTML = S.kx === 'het' ? ds + '<button type="button" class="btn" data-lb="nop">' + nop + '</button>' :
      '<button type="button" class="lb-truoc" data-lb="truoc" aria-label="Câu trước"' + (S.i ? '' : ' disabled') + '>‹</button>' + ds +
      '<button type="button" class="btn" id="lb-sau" data-lb="' + (cuoi ? 'nop' : 'sau') + '">' + (cuoi ? nop : 'Câu ' + (S.i + 2)) + '</button>';
  }
  function cau(i) {
    var q = S.qs[i], da = S.xong || !!S.xem[i], them = '';
    q.nhan = S.xong ? q.nguon : S.kx === 'tung' ? K.TEN[q.type] : '';
    if (!S.xong && S.che === 'luyen') them = da ? '<button type="button" class="link" data-lb="lai1">Làm lại câu này</button>' : q.type !== 'mcq' ? '<button type="button" class="btn small" data-lb="kt">Kiểm tra</button>' : '';
    return R.questionHTML(q, i, S.ans[i], da ? 'checked' : 'open', { khongDiem: !coGio(S.de) }).replace(/<\/article>$/, them + '</article>');
  }
  function dauPhan(n) { return '<h2 class="sect">' + tenNhom(n) + '<small>' + (n.t === 'hard' ? 'Các dạng câu nằm lẫn nhau, nộp bài mới biết đúng sai' : CHIA[n.t]) + '</small></h2>'; }
  function veCau() {
    var el = $('#lb-cau'), ds = theoPhan();
    if (S.kx === 'het') el.innerHTML = ds.map(function (n) { return dauPhan(n) + n.i.map(cau).join(''); }).join('');
    else el.innerHTML = cau(S.i);
  }
  // Vẽ lại một câu tại chỗ, trả tiêu điểm về đúng nút vừa bấm
  function veLai(i, tu) {
    var el = $('#q' + i), t = doc.createElement('div'); if (!el) return; t.innerHTML = cau(i); if (tu) t.firstChild.classList.add('moi'); el.replaceWith(t.firstChild); veBen();
    if (tu) { var b = $('#q' + i + ' [data-act="' + tu.act + '"][data-k="' + tu.k + '"]' + (tu.v ? '[data-v="' + tu.v + '"]' : '')); if (b && !b.disabled) b.focus({ preventScroll: true }); }
  }
  function toi(i) {
    if (i < 0 || i >= S.qs.length) return;
    if (S.xong) return xemCau(i);
    S.i = i;
    if (S.kx === 'het') { var el = $('#q' + i); if (el) U.nhay(el.getBoundingClientRect().top + g.scrollY - chieuDau()); veBen(); return; }
    veCau(); veBen(); U.thayDau($('#lb-cau'), chieuDau()); $('#lb-cau').focus({ preventScroll: true }); luu();
  }
  function chieuDau() { var d = $('.lb-dau'); return d ? d.offsetHeight + 12 : 60; }

  // ---------- Trả lời ----------
  function kiemTra(i) {
    if (!daLam(i)) { var o = $('#q' + i + ' input'); if (o) o.focus({ preventScroll: true }); return; }
    S.xem[i] = 1; if (!S.thu[i]) S.l.cham([{ id: S.qs[i].id, dung: dung(i) }]);
    veLai(i); luu();
    $('#lb-bao').textContent = dung(i) ? 'Đúng' : 'Chưa đúng, xem lời giải bên dưới';
    var s = $('#lb-sau'); if (s) s.focus({ preventScroll: true });
  }
  function doiCheThanh(v) {
    if (v === S.che) return;
    function doi() { L.tuyChon('che', v); S.che = v; }
    if (v === 'luyen') { doi(); S.qs.forEach(function (q, i) { if (daLam(i) && !S.xem[i]) { S.xem[i] = 1; S.l.cham([{ id: q.id, dung: dung(i) }]); } }); ve(); luu(); return; }
    var lai = function () { doi(); S.ans = {}; S.xem = {}; S.thu = {}; S.giay = 0; S.moc = Date.now(); S.i = 0; S.l.bo(khoaDo(S.de)); ve(); U.nhay(0); };
    if (!soLam()) return lai();
    U.hoi({ ten: 'Bắt đầu tính giờ?', chu: '<p>Đồng hồ chạy lại từ ' + S.de.phut + ' phút và ' + soLam() + ' câu đã làm sẽ được xóa.</p>', nut: [{ v: 1, ten: 'Bắt đầu' }, { v: 0, ten: 'Thôi' }] }).then(function (x) { if (x && S) lai(); });
  }
  function danhSach() {
    U.hoi({ ten: 'Phiếu trả lời', lop: 'hop-day', chu: bang() + '<p class="lb-dem">' + dem() + '</p>' + (doiChe(S.de) ? nutChe() : '') + nutXem(), nut: [{ v: 'nop', ten: S.che === 'thi' ? 'Nộp bài' : 'Xem kết quả' }, { v: null, ten: 'Đóng' }],
      khiMo: function (d) { var n = d.querySelector('.ph-c.nay'); if (n) n.focus({ preventScroll: true }); d.addEventListener('click', function (e) { if (e.target.closest('[data-lb="toi"],[data-lb="kx"],[data-lb="che"]')) d.close(); }, true); } })
      .then(function (v) { if (v === 'nop' && S && !S.xong) hoiNop(); });
  }
  function hoiNop() {
    var thieu = S.qs.map(function (q, i) { return i; }).filter(function (i) { return !daLam(i); });
    if (S.che === 'luyen') return nop(false);
    U.hoi(thieu.length ? { ten: 'Còn ' + thieu.length + ' câu chưa làm', chu: '<p>Câu ' + thieu.slice(0, 12).map(function (i) { return i + 1; }).join(', ') + (thieu.length > 12 ? '…' : '') + '.</p>', nut: [{ v: 'toi', ten: 'Làm câu ' + (thieu[0] + 1) }, { v: 'nop', ten: 'Vẫn nộp' }] } :
      { ten: 'Nộp bài?', chu: '<p>Bạn đã làm đủ ' + S.qs.length + ' câu. Nộp rồi thì không sửa được nữa.</p>', nut: [{ v: 'nop', ten: 'Nộp bài' }, { v: null, ten: 'Xem lại' }] })
      .then(function (v) { if (!S || S.xong) return; if (v === 'nop') nop(false); else if (v === 'toi') toi(thieu[0]); });
  }

  // ---------- Kết quả ----------
  function nop(tuDong) {
    if (!S || S.xong) return;
    var hopMo = $('dialog.hop'); if (hopMo) hopMo.close();
    S.giay = coGio(S.de) && S.che === 'thi' ? Math.min(S.de.phut * 60, giay()) : giay(); S.xong = true; dungGio(); S.l.bo(khoaDo(S.de));
    var kq = S.kq = K.cham(S.m, S.de, S.qs, S.ans), moi = [];
    S.qs.forEach(function (q, i) { if (daLam(i) && !S.xem[i]) moi.push({ id: q.id, dung: kq.cau[i].ok }); });
    if (moi.length) S.l.cham(moi);
    if (kq.lam) S.l.them({ ma: S.de.ma, ten: S.de.ten + (S.de.phu && S.de.kieu !== 'de' ? ' · ' + S.de.phu : ''), kieu: S.de.kieu, che: S.che, diem: kq.diem, thang: kq.thang, dung: kq.dung, so: kq.so, giay: Math.round(S.giay), luc: Date.now() });
    S.tuDong = tuDong; S.loc = dsLoc('sai').length ? 'sai' : 'het';
    veKQ(); U.nhay(0);
  }
  function dsLoc(k) { return S.qs.map(function (q, i) { return i; }).filter(function (i) { return k === 'het' || (k === 'sai' ? daLam(i) && !S.kq.cau[i].ok : !daLam(i)); }); }
  function nutKQ() {
    var sai = dsLoc('sai').concat(dsLoc('trong')).length, d = S.de, moi = d.kieu === 'thu' || d.kieu === 'phan' || d.kieu === 'hard' || d.ngau, t = S.opt.tiep && S.opt.tiep(d), n = [];
    if (sai && sai < S.qs.length) n.push(['lamsai', 'Làm lại ' + sai + ' câu chưa đúng']);
    if (moi) n.push(['moi', d.kieu === 'phan' ? 'Lượt khác' : 'Đề khác']);
    if (t) n.push(['tiep', 'Tiếp: ' + t.ten]);
    n.push(['lai', 'Làm lại ' + (coGio(d) ? 'đề này' : 'từ đầu')], ['thoat', 'Chọn bài khác']);
    return '<div class="lb-nut">' + n.map(function (x, i) { return '<button type="button" class="btn' + (i ? ' trang' : '') + '" data-lb="' + x[0] + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>';
  }
  // Mất điểm nhiều nhất ở đâu, để biết luyện tiếp chỗ nào
  function phe(kq) {
    if (kq.diem === null || !kq.lam) return '';
    var p = Object.keys(kq.phan).map(function (l) { return { l: l, mat: kq.phan[l].max - kq.phan[l].d }; }).sort(function (a, b) { return b.mat - a.mat; })[0];
    if (!p || p.mat < 0.005) return 'Không mất điểm nào.';
    var trat = p.l !== 'tf' ? 0 : S.qs.filter(function (q, i) { return q.type === 'tf' && S.ans[i] && q.items.filter(function (it, k) { return S.ans[i][k] === it.a; }).length === q.items.length - 1; }).length;
    return 'Mất nhiều nhất ở phần ' + K.TEN[p.l].toLowerCase() + ': ' + C.fmt(p.mat) + ' điểm.' + (trat ? ' Có ' + trat + ' câu chỉ trật một ý.' : '');
  }
  function veKQ() {
    var kq = S.kq, p = Object.keys(kq.phan), so = kq.diem === null ? kq.dung + '<small>/' + kq.so + '</small>' : C.fmt(kq.diem) + '<small>/' + C.fmt(kq.thang) + '</small>';
    var bong = S.l.soBong(), no = Math.max(0, bong - S.bong), loiPhe = phe(kq);
    var them = S.opt.xong && !S.daGoi ? S.opt.xong(kq, S) || '' : S.themKQ || ''; S.daGoi = 1; S.themKQ = them;
    var h = '<div class="lb kq"><header class="lb-dau"><div class="wrap"><button type="button" class="lb-x" data-lb="thoat" aria-label="Về danh sách">✕</button><div class="lb-ten"><h1>Kết quả</h1><small>' + esc(S.m.ngan + ' · ' + S.de.ten) + '</small></div></div></header>' +
      '<section class="resultband"><div class="wrap"><div class="big">' + so + '</div><div class="kq-chu"><p>' + (S.tuDong ? 'Hết giờ nên bài tự nộp. ' : '') + 'Đúng ' + kq.dung + '/' + kq.so + ' câu, làm trong ' + thoiGian(S.giay) + '.' + (loiPhe ? ' ' + loiPhe : '') + '</p>' +
      (p.length > 1 ? '<ul class="parts">' + p.map(function (l) { return '<li><span>' + K.TEN[l] + '</span><b>' + (kq.diem === null ? kq.phan[l].dung + '/' + kq.phan[l].so : C.fmt(kq.phan[l].d) + '/' + C.fmt(kq.phan[l].max)) + '</b></li>'; }).join('') + '</ul>' : '') + them + nutKQ() + '</div>' +
      (bong ? '<div class="kq-canh"><p>' + (no ? '<b>' + no + '</b> bông mới nở' : '<b>' + bong + '</b> bông trên cành') + '</p><div class="canh"><span class="bongs" id="kq-bong"></span>' + H.quai(S.m.id, kq.lam ? 'ngu' : 'thuc') + '</div></div>' : '') + '</div></section>' +
      '<div class="wrap lb-than"><main id="lb-cau"></main><aside class="lb-ben">' + bang() + '</aside></div></div>';
    $('#app').innerHTML = h; doc.title = 'Kết quả · ' + S.de.ten; veDS();
    U.canh($('#kq-bong'), { n: bong, tuoi: 1, moi: no });
  }
  function veDS() {
    var t = [['sai', 'Chưa đúng'], ['trong', 'Chưa làm'], ['het', 'Tất cả']].map(function (x) { return [x[0], x[1], dsLoc(x[0]).length]; }).filter(function (x) { return x[2]; });
    var ds = dsLoc(S.loc);
    $('#lb-cau').innerHTML = '<div class="doan loc" role="group" aria-label="Lọc câu">' + t.map(function (x) { return '<button type="button" data-lb="loc" data-v="' + x[0] + '" aria-pressed="' + (S.loc === x[0]) + '">' + x[1] + ' ' + x[2] + '</button>'; }).join('') + '</div>' +
      (S.loc === 'het' && !dsLoc('sai').length && !dsLoc('trong').length ? '<p class="lb-khen">Đúng hết, không sai câu nào.</p>' : '') + ds.map(cau).join('') + (ds.length > 2 ? nutKQ() : '');
  }
  function xemCau(i) { if (dsLoc(S.loc).indexOf(i) < 0) { S.loc = 'het'; veDS(); } U.nhay($('#q' + i).getBoundingClientRect().top + g.scrollY - chieuDau()); }
  function moLai(de, che) { mo(S.m, de, { tiep: S.opt.tiep, thoat: S.opt.thoat, xong: S.opt.xong, che: che || S.che }); }

  // ---------- Sự kiện ----------
  function iCua(el) { var a = el.closest('.q'); return a ? +a.getAttribute('data-i') : S.i; }
  doc.addEventListener('click', function (e) {
    if (!S || !e.target.closest) return;
    var t = e.target.closest('[data-lb]'), a = !t && e.target.closest('.lb [data-act]');
    if (a && !S.xong) {
      var i = iCua(a), act = a.getAttribute('data-act'), k = +a.getAttribute('data-k'), v = a.getAttribute('data-v'); if (S.xem[i]) return;
      if (act === 'mcq') { S.ans[i] = k; S.i = i; if (S.che === 'luyen') return kiemTra(i); }
      else if (act === 'tf') { S.i = i; (S.ans[i] = S.ans[i] || [null, null, null, null])[k] = v === '1'; }
      else return;
      veLai(i, { act: act, k: k, v: v }); luu(); return;
    }
    if (!t) return;
    var lb = t.getAttribute('data-lb'), x = t.getAttribute('data-v'), m = S.m, d = S.de;
    if (lb === 'thoat') thoat();
    else if (lb === 'toi') toi(+t.getAttribute('data-i'));
    else if (lb === 'sau') toi(S.i + 1);
    else if (lb === 'truoc') toi(S.i - 1);
    else if (lb === 'ds') danhSach();
    else if (lb === 'nop') hoiNop();
    else if (lb === 'kt') kiemTra(iCua(t));
    else if (lb === 'lai1') { var j = iCua(t); S.ans[j] = undefined; delete S.xem[j]; S.thu[j] = 1; veLai(j); luu(); }
    else if (lb === 'che') doiCheThanh(x);
    else if (lb === 'kx') { if (x !== S.kx) { S.kx = L.tuyChon('kx', x); ve(); U.nhay(0); if (x === 'het') toi(S.i); } }
    else if (lb === 'loc') { S.loc = x; veDS(); }
    else if (lb === 'lamsai') moLai(K.deSai(m, dsLoc('sai').concat(dsLoc('trong')).map(function (q) { return S.qs[q].id; }), K.seedMoi(), /^Câu chưa đúng/.test(d.ten) ? d.ten : 'Câu chưa đúng · ' + d.ten), 'luyen');
    else if (lb === 'moi') moLai(K.raLai(m, d, K.seedMoi(), S.l.gap));
    else if (lb === 'lai') { var lai = JSON.parse(JSON.stringify(d)); lai.seed = (K.deCua(m, d.ma) || {}).seed || K.seedMoi(); moLai(lai); }
    else if (lb === 'tiep') { var n = S.opt.tiep(d); if (n) moLai(n.de); }
  });
  doc.addEventListener('input', function (e) {
    if (!S || S.xong || !e.target.closest('.lb')) return;
    var t = e.target, act = t.getAttribute('data-act'), i; if (act !== 'short' && act !== 'blank') return;
    i = iCua(t); S.i = i; if (act === 'short') S.ans[i] = t.value; else (S.ans[i] = S.ans[i] || [])[+t.getAttribute('data-k')] = t.value;
    veBen(); luu();
  });
  doc.addEventListener('keydown', function (e) {
    if (!S || S.xong || e.ctrlKey || e.metaKey || e.altKey || $('dialog[open]')) return;
    var o = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName), i = S.i;
    if (e.key === 'Enter') {
      if (o) { e.preventDefault(); i = iCua(e.target); S.i = i; if (S.che === 'luyen' && !S.xem[i]) kiemTra(i); else if (S.kx === 'tung' && i < S.qs.length - 1) toi(i + 1); }
      else if (!/^(BUTTON|A|SUMMARY)$/.test(e.target.tagName) && S.kx === 'tung') { e.preventDefault(); if (S.che === 'luyen' && !S.xem[i]) kiemTra(i); else if (i < S.qs.length - 1) toi(i + 1); }
      return;
    }
    if (o || S.kx !== 'tung') return;
    if (e.key === 'ArrowRight') { e.preventDefault(); return toi(i + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); return toi(i - 1); }
    var k = '1234'.indexOf(e.key); if (k < 0) k = 'abcd'.indexOf(e.key.toLowerCase()); if (k < 0 || e.key.length !== 1) return;
    var b = $('#q' + i + ' .opt[data-k="' + k + '"]:not(:disabled)'); if (b) { e.preventDefault(); b.click(); }
  });
  g.addEventListener('pagehide', luu);
  doc.addEventListener('visibilitychange', function () { if (doc.hidden) luu(); });

  g.LamBai = { mo: mo, dangMo: function () { return !!S; }, thoat: thoat, khoaDo: khoaDo, dong: function () { luu(); dungGio(); S = null; } };
})(window, document);
