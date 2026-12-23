/* Phòng chơi (choi.html): chọn môn, chọn chương, chọn trò; khung chung cho mọi trò.
   Đường dẫn: #<môn> phòng chơi của môn · #<môn>/<trò> vào chơi. Mỗi trò là một file js/choi/<trò>.js gọi Choi.dangKi({...}):
     id, ten, day (luyện phần nào), mo (luật chơi một câu), hinh (lưới pixel), co(m, the) môn này chơi được không
     tot(a, b) điểm a có hơn b không, hienKy(k) viết kỷ lục thành chữ, choi(x) bắt đầu một ván, trả về hàm dọn dẹp (nếu cần)
   x là bộ đồ nghề của ván: m, the, pv, r, bo(), dung(), san, cau, canh(), so(), keu(), tiep(), het() (xem hàm vaoTro). */
(function (g, doc) {
  'use strict';
  var C = g.Chem, R = g.Render, K = g.Kho, L = g.Luu, U = g.Khung, H = g.Hinh, $ = U.$, $$ = U.$$, esc = U.esc;
  var TRO = [], M = null, l = null, don = null, X = null;
  var MAU = { k: '#5a1028', p: '#ff8fb3', w: '#fff8fa', y: '#ffd166', r: '#c8301a', g: '#17703f', b: '#7a1633', s: '#b9bfc9', d: '#7f8794', c: '#ffd3e2' };
  function dangKi(t) { TRO.push(t); }
  function F(s) { return M && M.chu === 'thuong' ? C.text(s) : C.chem(s); }

  // ---------- Âm thanh 8-bit, tắt mở bằng nút Tiếng ----------
  var AC = null, NOT = { dung: [[660, 0, 0.07], [880, 0.07, 0.1]], sai: [[196, 0, 0.12], [147, 0.1, 0.18]], cham: [[520, 0, 0.04]], thang: [[523, 0, 0.1], [659, 0.1, 0.1], [784, 0.2, 0.1], [1047, 0.3, 0.28]], thua: [[392, 0, 0.14], [330, 0.14, 0.14], [262, 0.28, 0.3]] };
  function tieng() { return L.tuyChon('tieng') !== 0; }
  function keu(k) {
    if (!tieng()) return;
    try {
      AC = AC || new (g.AudioContext || g.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
      NOT[k].forEach(function (n) { var o = AC.createOscillator(), v = AC.createGain(), t = AC.currentTime + n[1]; o.type = 'square'; o.frequency.value = n[0]; v.gain.setValueAtTime(0.03, t); v.gain.exponentialRampToValueAtTime(0.0008, t + n[2]); o.connect(v); v.connect(AC.destination); o.start(t); o.stop(t + n[2] + 0.02); });
    } catch (e) { /* máy không có âm thanh thì thôi */ }
  }

  // ---------- Phòng chơi ----------
  function monCo() { return g.MON.ds.filter(function (d) { return !d.rieng || (M && M.id === d.id); }); }
  function theCua() { var t = (g.THE || {})[M.id] || {}; if (M.id === 'hoa' && g.SanQuai && !t.cap) t.cap = g.LuatChoi.capHoa(g.SanQuai); return t; }
  function hoaNo(n) { var b = Math.floor(n / 5), d = n % 5; return (b ? b + ' bông' : '') + (b && d ? ', ' : '') + (d || !b ? d + ' cánh' : ''); }
  function phong() {
    var ch = l.choi(), the = theCua(), pv = pham();
    // Ở phòng chơi quái nào cũng thức. Chọn môn là chọn con quái đi chơi cùng
    var h = U.dau('Phòng chơi', { href: g.MON.lay(M.id).trang, ten: M.ngan }) + '<main class="mon chia">' + U.to('Phòng chơi', '<p>Câu trong trò là câu thật của môn. Câu nào sai được cất lại để làm sau.</p>', H.quai(M.id, 'thuc'), 'choi') + '<div class="wrap mon-than">' +
      '<div class="nvs" role="group" aria-label="Môn">' + monCo().map(function (d) { return '<a class="nv" href="#' + d.id + '" aria-pressed="' + (d.id === M.id) + '">' + H.quai(d.id, 'thuc') + esc(d.ten.replace(/ 1[02].*$/, '').replace(/^Quiz của /, '')) + '</a>'; }).join('') + '</div>';
    if (M.chuong.length > 1) h += '<label class="chon-de">Chơi với <select id="pv">' + (M.batBuocChuong ? '' : '<option value="">cả môn</option>') + M.chuong.map(function (c) {
      return '<option value="c:' + c.id + '">' + esc((c.ngan ? c.ngan + '. ' : '') + c.ten) + '</option>' + (c.bai && c.bai.length > 1 && !M.nap ? c.bai.map(function (b) { return '<option value="b:' + b.id + '">\u00a0\u00a0\u00a0' + esc(b.ten) + '</option>'; }).join('') : ''); }).join('') + '</select></label>';
    h += '<div class="tros">' + TRO.filter(function (t) { return t.co(M, the); }).map(function (t) {
      var k = (ch.tro[t.id] || {}).ky;
      return '<a class="tro" href="' + (t.link || '#' + M.id + '/' + t.id) + '">' + U.pixel(t.hinh, MAU, 'tro-hinh') + '<span class="tro-chu"><b>' + t.ten + '</b><i>' + t.day + '</i><span>' + t.mo + '</span></span>' + (k === undefined || !t.hienKy(k) ? '' : '<em><small>Kỷ lục</small>' + t.hienKy(k) + '</em>') + '</a>';
    }).join('') + '</div><section class="vuon"><div class="canh"><span class="bongs" id="vuon"></span></div><p>Vườn ' + esc(M.ten) + ': <b>' + hoaNo(ch.canh) + '</b>. Mỗi ván được 1 đến 3 cánh, đủ 5 cánh nở một bông.</p></section></div></main>' + U.chan('<b>Phòng chơi</b> · ' + esc(M.ten), 'Kỷ lục và vườn hoa lưu trên trình duyệt này.');
    $('#app').className = 'phong'; $('#app').innerHTML = h; doc.title = 'Phòng chơi · ' + M.ten; U.canh($('#vuon'), { n: Math.floor(ch.canh / 5) }); var s = $('#pv'); if (s) { s.value = pv; s.onchange = function () { L.tuyChon('choi.' + M.id, s.value); }; }
  }
  function pham() { var p = L.tuyChon('choi.' + M.id) || ''; return p && K.tenPham(M, p) ? p : M.batBuocChuong ? 'c:' + M.chuong[0].id : ''; }

  // ---------- Vào một trò ----------
  function vaoTro(t) {
    var pv = pham(), r = C.makeRng(1 + Math.floor(Math.random() * 1e9)), sai = [];
    $('#app').className = ''; $('#app').innerHTML = '<div class="lb ch" data-tro="' + t.id + '"><header class="lb-dau"><div class="wrap"><a class="lb-x" href="#' + M.id + '" aria-label="Thoát ván">✕</a><div class="lb-ten"><h1>' + t.ten + '</h1><small>' + esc(M.ngan + (pv ? ' · ' + K.tenPham(M, pv) : '')) + '</small></div>' +
      '<span class="ch-canh" id="ch-canh" role="img"></span><b class="ch-so" id="ch-so"></b><button type="button" class="ch-tieng" data-ch="tieng" aria-pressed="' + tieng() + '">Tiếng</button></div></header><div id="ch-san"></div><main class="wrap ch-cau" id="ch-cau" tabindex="-1"></main><div class="ch-thanh" id="ch-thanh" hidden></div></div>';
    doc.title = t.ten + ' · ' + M.ten; U.nhay(0);
    X = {
      m: M, the: theCua(), pv: pv, r: r, F: F, keu: keu, san: $('#ch-san'), cau: $('#ch-cau'), dang: true,
      // Bộ bài: câu từng sai ra sớm, rồi câu chưa gặp, rồi câu cũ. ds() trả về câu kế tiếp, hết thì xáo lại
      bo: function (loai, loc) {
        var tat = K.loc(M, loai, pv).filter(loc || function () { return true; }), saiCu = l.sai(), gap = l.gap(), cho = [];
        function dien() { var a = r.shuffle(tat), s = a.filter(function (q) { return saiCu[q.id]; }), n = a.filter(function (q) { return !saiCu[q.id]; }); n.sort(function (p, q) { return (gap[p.id] ? 1 : 0) - (gap[q.id] ? 1 : 0); }); cho = []; while (n.length || s.length) { if (s.length) cho.push(s.shift()); cho = cho.concat(n.splice(0, 2)); } }
        dien(); return { so: tat.length, ds: function (chon) { if (!cho.length) dien(); var i = chon ? cho.findIndex(chon) : 0; return cho.splice(i < 0 ? 0 : i, 1)[0]; } };
      },
      dung: function (q) { return K.dung1(M, q.id, { seed: Math.floor(r.next() * 1e9), kieu: 'choi' }); },
      // Ghi vào danh sách câu sai / câu đã gặp của môn; giữ câu sai để xem lại cuối ván
      ghi: function (q, ok, tl) { if (q.id) l.cham([{ id: q.id, dung: ok }]); if (!ok) sai.push({ q: q, tl: tl }); },
      ve: function (q, tl, da) { return R.questionHTML(q, 0, tl, da ? 'checked' : 'open', { khongDiem: true }); },
      canh: function (n, max) { var e = $('#ch-canh'), h = ''; for (var i = 0; i < max; i++) h += '<i class="' + (i < n ? '' : 'mat') + '"></i>'; e.innerHTML = h; e.setAttribute('aria-label', 'Còn ' + n + ' trên ' + max + ' cánh hoa'); },
      so: function (s) { $('#ch-so').textContent = s; },
      // Thanh kết quả ở đáy, bấm nút (hoặc Enter) mới đi tiếp
      tiep: function (ok, chu, fn, nut) {
        var b = $('#ch-thanh'); keu(ok ? 'dung' : 'sai'); b.className = 'ch-thanh ' + (ok ? 'ok' : 'bad'); b.innerHTML = '<div class="wrap"><div role="status">' + chu + '</div><button type="button" class="btn" id="ch-tiep">' + (nut || 'Tiếp') + '</button></div>'; b.hidden = false;
        var n = $('#ch-tiep'); n.onclick = function () { b.hidden = true; fn(); }; n.focus({ preventScroll: true });
      },
      len: function () { U.thayDau($('#ch-cau'), 60); },
      // Hết ván: o = { ten, chu, ky, canh (1–3) }
      het: function (o) {
        if (!X || !X.dang) return; X.dang = false;
        var kq = l.xongTro(t.id, o.ky, o.canh, t.tot); keu(o.canh > 1 ? 'thang' : 'thua'); $('#ch-san').innerHTML = ''; $('#ch-thanh').hidden = true;
        var h = '<section class="ch-het"><div class="ch-canhs" role="img" aria-label="Được ' + o.canh + ' cánh hoa">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= o.canh ? '' : 'mat') + '"></i>'; }).join('') + '</div><h1>' + o.ten + '</h1><p>' + o.chu + '</p>' +
          '<p class="ch-ky">' + (t.hienKy(kq.ky) ? (kq.moi ? 'Kỷ lục mới: ' : 'Kỷ lục: ') + t.hienKy(kq.ky) + ' · ' : '') + 'vườn đang có ' + hoaNo(kq.canh) + '</p><div class="lb-nut"><button type="button" class="btn" data-ch="lai">Chơi lại</button>' +
          (sai.some(function (s) { return s.q.id; }) && g.LamBai ? '<button type="button" class="btn trang" data-ch="lamsai">Làm lại câu vừa sai</button>' : '') + '<a class="btn trang" href="#' + M.id + '">Trò khác</a></div></section>';
        if (sai.length) h += '<h2 class="nho-ten">Xem lại chỗ vừa sai</h2>' + sai.map(function (s) { return s.html || X.ve(s.q, s.tl, true).replace(/ id="q0"/, ''); }).join('');
        $('#ch-cau').innerHTML = h; U.nhay(0);
      },
      saiHTML: function (h) { sai.push({ q: {}, html: h }); }
    };
    X.lamSai = function () { var ids = []; sai.forEach(function (s) { if (s.q.id && ids.indexOf(s.q.id) < 0) ids.push(s.q.id); }); return ids; };
    X.tro = t; don = t.choi(X) || null;
  }
  function dep() { if (don) { var f = don; don = null; f(); } if (X) X.dang = false; X = null; }

  // ---------- Đường dẫn, sự kiện ----------
  function di() {
    var h = decodeURIComponent(location.hash.slice(1)).split('/'), id = g.MON.lay(h[0]) ? h[0] : L.tuyChon('choi.mon') || 'su';
    dep(); if (g.LamBai && g.LamBai.dangMo()) g.LamBai.dong(); L.tuyChon('choi.mon', id);
    var ds = g.MON.lay(id).choi || [];
    g.MON.nap(id).then(function (m) { return Promise.all(ds.map(g.MON.tai)).then(function () { return m; }); }).then(function (m) {
      M = m; l = L.mon(m); if (m.sanSang) m.sanSang();
      return m.nap && h[1] ? m.nap({ pv: pham() }).then(function () { return m; }) : m;
    }).then(function () {
      var t = TRO.filter(function (x) { return x.id === h[1]; })[0];
      if (t && !t.link && t.co(M, theCua())) vaoTro(t); else { phong(); U.nhay(0); }
    }).catch(function (e) { $('#app').innerHTML = U.dau('Phòng chơi') + '<div class="wrap trong"><h1>Chưa tải được trò chơi</h1><p>Kiểm tra mạng rồi thử lại.</p><button class="btn" type="button" onclick="location.reload()">Tải lại</button></div>'; if (g.console) g.console.error(e); });
  }
  doc.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-ch]'); if (!t) return; var c = t.getAttribute('data-ch');
    if (c === 'tieng') { L.tuyChon('tieng', tieng() ? 0 : 1); t.setAttribute('aria-pressed', tieng()); keu('dung'); }
    else if (c === 'lai' && X) { var tr = X.tro; dep(); vaoTro(tr); }
    else if (c === 'lamsai' && X) { var ids = X.lamSai(), m = M; dep(); g.LamBai.mo(m, K.deSai(m, ids, K.seedMoi(), 'Câu vừa sai'), { che: 'luyen', thoat: di }); }
  });
  doc.addEventListener('keydown', function (e) {
    if (!X || e.ctrlKey || e.metaKey || e.altKey) return;
    var b = $('#ch-tiep'), mo = b && !$('#ch-thanh').hidden;
    if (e.key === 'Enter' && mo && doc.activeElement !== b) { e.preventDefault(); b.click(); }
    else if (!mo && X.phim) X.phim(e);
  });
  history.scrollRestoration = 'manual';
  g.addEventListener('hashchange', di);
  g.Choi = { dangKi: dangKi, mo: di, F: F, tro: function () { return TRO; } };
})(window, document);
