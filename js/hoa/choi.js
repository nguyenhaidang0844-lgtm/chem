/* Săn quái Hóa 12 (hoa-san-quai.html), phần giao diện: bản đồ quái, học mẹo, tập cách làm, đánh trùm, ôn lại, sổ mẹo.
   Lõi và nội dung: js/hoa/loi.js, bai-1..4.js, quai.js. Tiến độ lưu trong trình duyệt (localStorage, khóa SQ.KEY), không có bảng xếp hạng.
   Đường dẫn: #<bài>, #<bài>/meo-<buổi>, #<bài>/cach-<khóa>, #<bài>/danh, #on, #so-meo */
(function (g) {
  'use strict';
  var C = g.Chem, R = g.Render, SQ = g.SanQuai, app = document.getElementById('app');
  var TEN = {}; C.Topics.list.forEach(function (t) { TEN[t.id] = t; });
  var CHUONG = { 'Chương 1': 'Ester – Lipid', 'Chương 2': 'Carbohydrate', 'Chương 3': 'Amine, amino acid, protein', 'Chương 4': 'Polymer', 'Chương 5': 'Pin điện và điện phân' };
  var rng = C.makeRng(1 + Math.floor(Math.random() * 1e9)), TRAN = 10, CANH = 5;

  function $(s, el) { return (el || document).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); }
  function F(s) { return C.chem(s).replace(/\*([^*]+)\*/g, '<mark>$1</mark>'); }
  function seed() { return 1 + Math.floor(rng.next() * 1e9); }
  function hom() { return SQ.ngay(); }

  // ---------- Tiến độ ----------
  var P = (function () { try { var x = JSON.parse(localStorage.getItem(SQ.KEY)); if (x && x.v === 1) return x; } catch (e) { /* bỏ qua */ } return { v: 1, d: {}, ng: [], am: 1 }; })();
  function ghi() { try { localStorage.setItem(SQ.KEY, JSON.stringify(P)); } catch (e) { /* bỏ qua */ } }
  function cham(k, dung, lai) {
    var h = hom(); P.d[k] = SQ.cham(P.d[k], dung, h, lai);
    if (P.ng.indexOf(h) < 0) P.ng = P.ng.concat(h).slice(-400);
    ghi();
  }

  // ---------- Âm thanh 8-bit ----------
  var AC = null, NOT = {
    dung: [[660, 0, 0.07], [880, 0.07, 0.1]], sai: [[196, 0, 0.12], [147, 0.1, 0.18]],
    thang: [[523, 0, 0.1], [659, 0.1, 0.1], [784, 0.2, 0.1], [1047, 0.3, 0.28]], thua: [[392, 0, 0.14], [330, 0.14, 0.14], [262, 0.28, 0.3]]
  };
  function keu(k) {
    if (!P.am) return;
    try {
      AC = AC || new (g.AudioContext || g.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume();
      NOT[k].forEach(function (n) {
        var o = AC.createOscillator(), v = AC.createGain(), t = AC.currentTime + n[1];
        o.type = 'square'; o.frequency.value = n[0]; v.gain.setValueAtTime(0.035, t); v.gain.exponentialRampToValueAtTime(0.0008, t + n[2]);
        o.connect(v); v.connect(AC.destination); o.start(t); o.stop(t + n[2] + 0.02);
      });
    } catch (e) { /* máy không có âm thanh thì thôi */ }
  }

  // ---------- Hình ----------
  var FLOWER = ['....PP...PP....', '...PLLP.PLLP...', '..PLLLLPLLLLP..', '..PLLLLLLLLLP..', '...PLLLLLLLP...', '..PPLLLLLLLPP..', '.PLLLLLYLLLLLP.',
    'PLLLLLYDYLLLLLP', '.PLLLLLYLLLLLP.', '..PPLLLLLLLPP..', '...PLLLLLLLP...', '..PLLLLLLLLLP..', '..PLLLLPLLLLP..', '...PLLP.PLLP...', '....PP...PP....'];
  var COL = { P: '#e8386f', L: '#ffe6ee', Y: '#ffd166', D: '#9b1c40' }, COL2 = { P: '#ff8fb3', L: '#ffd3e2', Y: '#ffd166', D: '#9b1c40' };
  function hoa(c) {
    var r = ''; c = c || COL2;
    FLOWER.forEach(function (row, y) { for (var x = 0; x < row.length; x++) { var m = c[row.charAt(x)]; if (m) r += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + m + '"/>'; } });
    return '<svg viewBox="0 0 15 15" shape-rendering="crispEdges" aria-hidden="true">' + r + '</svg>';
  }
  function roi() {
    var h = '<div class="petals" aria-hidden="true">';
    for (var i = 0; i < 18; i++) h += '<i style="--x:' + (3 + (i * 37) % 94) + '%;--s:' + (8 + (i * 5) % 9) + 'px;--d:' + (5 + (i * 7) % 6) + 's;--l:-' + ((i * 3) % 9) + 's;--dx:' + ((i % 2 ? 1 : -1) * (30 + (i * 11) % 60)) + 'px"></i>';
    return h + '</div>';
  }
  function sao(n) { return '<span class="sq-sao" role="img" aria-label="' + n + ' trên 3 sao">' + [1, 2, 3].map(function (i) { return '<i' + (i <= n ? ' class="on"' : '') + '></i>'; }).join('') + '</span>'; }

  // ---------- Khung trang ----------
  function nutAm() { return '<button class="link" data-act="am" aria-pressed="' + !!P.am + '">Tiếng: ' + (P.am ? 'bật' : 'tắt') + '</button>'; }
  function dau(phu, thoat) {
    var on = thoat ? 0 : SQ.canOn(P.d, hom()).length;
    return '<header class="topbar"><div class="wrap topbar-in"><a class="logo" href="index.html" style="color:inherit;text-decoration:none">' + hoa() + '<span>Săn quái<small>' + C.esc(phu) + '</small></span></a><div class="tb-right">' +
      (thoat ? nutAm() + '<a class="link" href="' + thoat + '">Thoát</a>' :
        '<a class="link" href="#">Quái</a>' + (on ? '<a class="link" href="#on">Ôn lại (' + on + ')</a>' : '') + '<a class="link" href="#so-meo">Sổ mẹo</a><a class="link" href="hoa.html">Hóa 12</a>' + nutAm()) + '</div></div></header>';
  }
  function chan() { return '<footer class="foot"><div class="wrap"><span><b>Săn quái Hóa 12</b> · Ôn cuối kì I</span><span>Câu hỏi lấy từ Đề 21 – 29 của trang Hóa. Mẹo nhớ và cách làm được soạn thêm, chỗ nào khác SGK thì theo SGK. Tiến độ lưu trên trình duyệt này.</span></div></footer>'; }
  function len() { window.scrollTo({ top: 0, behavior: 'instant' }); }

  // Việc nên làm kế tiếp của một bài
  function keTiep(t) {
    var d = SQ.tienDo(t, P.d), i = d.buoi.indexOf(false), j = d.cach.indexOf(false);
    if (i >= 0) return { k: 'm' + i, h: '#' + t.id + '/meo-' + (i + 1), n: 'Học mẹo, buổi ' + (i + 1) };
    if (j >= 0) return { k: 'c' + j, h: '#' + t.id + '/cach-' + t.cach[j].k, n: 'Tập: ' + t.cach[j].t };
    if (!d.xong) return { k: 'd', h: '#' + t.id + '/danh', n: 'Đánh trùm' };
    return null;
  }

  // ---------- Trang chính ----------
  function nha() {
    var ds = SQ.list(), td = ds.map(function (t) { return SQ.tienDo(t, P.d); }), ha = td.filter(function (x) { return x.xong; }).length;
    var thuoc = td.reduce(function (a, x) { return a + x.ha; }, 0), tong = td.reduce(function (a, x) { return a + x.tong; }, 0);
    var chua = ds.filter(function (t, i) { return !td[i].xong; }), nay = chua.filter(function (t) { return t.id === P.cuoi; })[0] || chua[0] || ds[0], ke = keTiep(nay), on = SQ.canOn(P.d, hom()).length;
    var h = dau('Hóa 12 cuối kì I');
    h += '<section class="hero sq-hero"><div class="wrap"><div><h1>Săn quái<br>Hóa 12</h1>' +
      '<p class="lead">12 con quái giữ 12 bài của đề cuối kì I. Học mẹo, tập cách làm, rồi đánh bằng câu thật trong đề các trường. Câu nào sai sẽ quay lại cho tới khi nhớ.</p>' +
      '<div class="hero-cta"><a class="btn" href="' + (ke ? ke.h : '#' + nay.id) + '">' + (thuoc || Object.keys(P.d).length ? 'Chơi tiếp' : 'Bắt đầu') + '</a>' + (on ? '<a class="btn ghost" href="#on">Ôn lại ' + on + ' món</a>' : '<a class="btn ghost" href="#so-meo">Xem sổ mẹo</a>') + '</div></div>' +
      '<a class="pixcard" href="#' + nay.id + '"><div class="pixpanel">' + SQ.hinh(nay.id) + '</div><div class="pixcap">' + C.esc(nay.quai) + (ke ? ' · ' + F(ke.n) : '') + '</div>' +
      '<div class="stats"><div class="stat"><b>' + ha + '/12</b><span>Quái đã hạ</span></div><div class="stat"><b>' + thuoc + '</b><span>Trên ' + tong + ' câu</span></div><div class="stat"><b>' + SQ.chuoi(P.ng, hom()) + '</b><span>Ngày liên tiếp</span></div></div></a></div></section>';
    h += '<section class="cream"><div class="wrap"><h2 class="sec-title">Chọn quái</h2><p class="sec-sub" style="margin-bottom:0">Làm đúng hết câu thật của một bài thì con quái đó gục.</p>';
    Object.keys(CHUONG).forEach(function (c) {
      h += '<div class="sq-chuong"><h3>' + c + '<small>' + CHUONG[c] + '</small></h3><div class="sq-luoi">';
      ds.forEach(function (t, i) {
        if (TEN[t.id].chap !== c) return; var d = td[i];
        h += '<a class="sq-the' + (d.xong ? ' sq-ha' : '') + '" href="#' + t.id + '"><div class="sq-o">' + SQ.hinh(t.id) + '</div><div class="sq-tt"><b>' + C.esc(t.quai) + '</b><span class="ten">' + C.esc(TEN[t.id].name) + '</span>' +
          '<div class="sq-tb"><i style="width:' + Math.round(d.ha / d.tong * 100) + '%"></i></div><div class="duoi"><span>' + (d.xong ? 'Đã hạ' : 'Thuộc ' + d.ha + '/' + d.tong + ' câu') + '</span>' + sao(d.sao) + '</div></div></a>';
      });
      h += '</div></div>';
    });
    app.innerHTML = h + '</div></section>' + chan();
  }

  // ---------- Sổ mẹo ----------
  function mucMeo(m) { return '<div class="sq-muc"><h4>' + F(m.t) + '</h4><div class="to">' + F(m.meo) + '</div><p>' + F(m.ro) + '</p></div>'; }
  function mucCach(m) { return '<div class="sq-muc"><h4>Cách làm: ' + F(m.t) + '</h4><p>' + F(m.dau) + '</p><ol>' + m.buoc.map(function (b) { return '<li>' + F(b) + '</li>'; }).join('') + '</ol></div>'; }
  function soMeo() {
    var h = dau('Sổ mẹo') + '<section class="cream"><div class="wrap" style="max-width:860px"><h2 class="sec-title">Sổ mẹo</h2><p class="sec-sub">Toàn bộ mẹo nhớ và cách làm của 12 bài, để lật lại tối trước khi thi.</p>' +
      '<p style="margin:0 0 14px"><button class="link" data-act="mohet" style="padding-left:0">Mở hết</button></p>';
    SQ.list().forEach(function (t) {
      h += '<details class="sq-so"><summary>' + SQ.hinh(t.id) + '<span>' + C.esc(TEN[t.id].name) + ' <small>' + t.meo.length + ' mẹo, ' + t.cach.length + ' cách làm</small></span></summary>' + t.meo.map(mucMeo).join('') + t.cach.map(mucCach).join('') + '</details>';
    });
    app.innerHTML = h + '</div></section>' + chan();
  }

  // ---------- Trang một bài ----------
  function bai(t) {
    var d = SQ.tienDo(t, P.d), ke = keTiep(t), bs = SQ.buoi(t); P.cuoi = t.id; ghi();
    function dong(k, h, ten, mo, xong, nhan) { return '<a class="sq-dong' + (xong ? ' xong' : '') + (ke && ke.k === k ? ' ke' : '') + '" href="' + h + '"><b>' + ten + '</b><i>' + (xong ? 'Xong' : nhan) + '</i><span>' + mo + '</span></a>'; }
    var h = dau(TEN[t.id].name) + '<div class="wrap sq-bai"><div class="sq-chan' + (d.xong ? ' sq-ha' : '') + '"><div class="sq-o">' + SQ.hinh(t.id) + '</div><div class="sq-tt"><h1>' + C.esc(t.quai) + '</h1><p>' + F(t.loi) + '</p>' +
      '<div class="sq-tb"><i style="width:' + Math.round(d.ha / d.tong * 100) + '%"></i></div><div class="duoi"><span>' + (d.xong ? 'Đã hạ, thuộc cả ' + d.tong + ' câu' : 'Thuộc ' + d.ha + '/' + d.tong + ' câu') + '</span>' + sao(d.sao) + '</div>' +
      '<a class="btn" href="' + (ke ? ke.h : '#' + t.id + '/danh') + '">' + (ke ? F(ke.n) : 'Đấu lại') + '</a></div></div><div class="sq-viec">';
    h += '<section><h2>1. Học mẹo</h2><p>' + t.meo.length + ' mẹo, chia ' + bs.length + ' buổi ngắn. Xem mẹo, thử ngay, cuối buổi nhớ lại không nhìn.</p>' +
      bs.map(function (b, i) { return dong('m' + i, '#' + t.id + '/meo-' + (i + 1), 'Buổi ' + (i + 1), b.map(function (m) { return F(m.t); }).join(' · '), d.buoi[i], b.length + ' mẹo'); }).join('') + '</section>';
    h += '<section><h2>2. Tập cách làm</h2><p>Làm chung một lần với số liệu của đề thật, xếp lại các bước, rồi tự làm hai bài số mới.</p>' +
      t.cach.map(function (m, i) { return dong('c' + i, '#' + t.id + '/cach-' + m.k, F(m.t), F(m.dau), d.cach[i], 'Tập'); }).join('') + '</section>';
    h += '<section><h2>3. Đánh trùm</h2><p>' + d.tong + ' câu thật từ Đề 21 – 29, mỗi trận tối đa ' + TRAN + ' câu. Bạn có ' + CANH + ' cánh hoa, sai một câu rụng một cánh. Muốn đánh luôn khỏi học cũng được.</p>' +
      dong('d', '#' + t.id + '/danh', d.xong ? 'Đấu lại' : 'Vào trận', d.xong ? 'Làm lại một lượt cho chắc.' : 'Còn ' + (d.tong - d.ha) + ' câu chưa hạ.', false, 'Đánh') + '</section>';
    h += '<section><h2>Sổ mẹo của bài này</h2><div style="margin-top:14px"><details class="sq-so"><summary><span>Xem lại ' + t.meo.length + ' mẹo và ' + t.cach.length + ' cách làm</span></summary>' + t.meo.map(mucMeo).join('') + t.cach.map(mucCach).join('') + '</details></div></section>';
    app.innerHTML = h + '</div></div>' + chan();
  }

  // ======================================================== CÂU HỎI NHANH
  // Mỗi hàm vẽ câu hỏi vào el rồi gọi xong(đúng?) đúng một lần
  function hoi(el, a, xong) { HOI[a[0]](el, a, xong); }
  function de(a) { return '<h2>' + F(a[1]) + '</h2>'; }
  function tronNut(ds, lop) { return ds.map(function (x) { return '<button class="' + lop + '" data-i="' + x.i + '">' + x.h + '</button>'; }).join(''); }
  var HOI = {
    chon: function (el, a, xong) {
      var idx = rng.shuffle(a[2].map(function (_, i) { return i; }));
      el.innerHTML = de(a) + '<div class="opts">' + idx.map(function (i, k) { return '<button class="opt" data-i="' + i + '"><b>' + 'ABCD'[k] + '.</b> <span>' + F(a[2][i]) + '</span></button>'; }).join('') + '</div>';
      $$('.opt', el).forEach(function (b) {
        b.onclick = function () {
          $$('.opt', el).forEach(function (x) { x.disabled = true; if (x.dataset.i === '0') x.classList.add('right'); });
          if (b.dataset.i !== '0') b.classList.add('wrong');
          xong(b.dataset.i === '0');
        };
      });
    },
    ghep: function (el, a, xong) {
      var n = a[2].length, sel = null, con = n, lech = 0;
      function cot(k) { return '<div class="cot" data-c="' + k + '">' + tronNut(rng.shuffle(a[2].map(function (p, i) { return { i: i, h: F(p[k]) }; })), 'sq-mieng') + '</div>'; }
      el.innerHTML = de(a) + '<div class="sq-ghep">' + cot(0) + cot(1) + '</div>';
      $$('.sq-mieng', el).forEach(function (b) {
        b.onclick = function () {
          if (sel && sel.parentNode !== b.parentNode) {
            var s = sel; sel = null; s.classList.remove('chon');
            if (s.dataset.i === b.dataset.i) { [s, b].forEach(function (x) { x.classList.add('right'); x.disabled = true; }); if (--con === 0) xong(lech <= 1); else keu('dung'); }
            else { lech++; keu('sai'); [s, b].forEach(function (x) { x.classList.add('lac'); setTimeout(function () { x.classList.remove('lac'); }, 420); }); }
          } else { if (sel) sel.classList.remove('chon'); sel = sel === b ? null : b; if (sel) b.classList.add('chon'); }
        };
      });
    },
    xep: function (el, a, xong) {
      var k = 0, lech = 0;
      el.innerHTML = de(a) + '<ol class="sq-cho"><li class="trong">Bấm theo đúng thứ tự</li></ol><div class="sq-roi">' + tronNut(tron(a[2]), 'sq-mieng') + '</div>';
      function tron(ds) { var x = ds.map(function (s, i) { return { i: i, h: F(s) }; }), y = rng.shuffle(x), t = 0; while (t++ < 8 && y.every(function (o, i) { return o.i === i; })) y = rng.shuffle(x); return y; }
      $$('.sq-mieng', el).forEach(function (b) {
        b.onclick = function () {
          if (+b.dataset.i !== k) { lech++; keu('sai'); b.classList.add('lac'); setTimeout(function () { b.classList.remove('lac'); }, 420); return; }
          if (k === 0) $('.trong', el).remove();
          var li = document.createElement('li'); li.innerHTML = b.innerHTML; $('.sq-cho', el).appendChild(li); b.remove();
          if (++k === a[2].length) xong(lech === 0); else keu('dung');
        };
      });
    },
    loai: function (el, a, xong) {
      var h = SQ.hang(rng.shuffle(a[3])), lech = 0, khoa = false;
      el.innerHTML = de(a) + '<div class="sq-mon" aria-live="polite"></div><div class="sq-ro">' + a[2].map(function (x, i) { return '<button class="sq-mieng" data-i="' + i + '">' + F(x) + '</button>'; }).join('') + '</div><p class="sq-dem"></p>';
      var mon = $('.sq-mon', el), ro = $$('.sq-ro .sq-mieng', el);
      function ve() { mon.className = 'sq-mon'; mon.innerHTML = '<span>' + F(h.nay().x[0]) + '</span>'; $('.sq-dem', el).textContent = 'Xong ' + h.xong() + '/' + h.tong; ro.forEach(function (b) { b.classList.remove('day'); }); khoa = false; }
      ro.forEach(function (b) {
        b.onclick = function () {
          if (khoa) return; khoa = true;
          var d = h.nay().x[1], ok = +b.dataset.i === d;
          mon.classList.add(ok ? 'right' : 'lac'); if (!ok) ro[d].classList.add('day');
          if (ok) h.dung(); else { lech++; h.sai(2); }
          if (!h.nay()) { $('.sq-dem', el).textContent = 'Xong ' + h.tong + '/' + h.tong; ro.forEach(function (x) { x.disabled = true; }); return xong(lech === 0); }
          keu(ok ? 'dung' : 'sai');
          setTimeout(function () { if (el.isConnected && $('.sq-mon', el) === mon) ve(); }, ok ? 320 : 1300);
        };
      });
      ve();
    },
    so: function (el, a, xong) {
      el.innerHTML = de(a) + '<form class="sq-nhap"><input type="text" inputmode="decimal" autocomplete="off" aria-label="Đáp số" placeholder="Đáp số">' + (a[3] ? '<span class="unit">' + F(a[3]) + '</span>' : '') + '<button class="btn" type="submit">Trả lời</button></form>';
      var f = $('form', el), i = $('input', el); if (matchMedia('(hover: hover)').matches) i.focus({ preventScroll: true });
      f.onsubmit = function (e) {
        e.preventDefault(); if (i.disabled) return; if (isNaN(C.parseNum(i.value.replace('–', '-')))) { i.focus(); return; }
        var ok = SQ.dungSo(a, i.value); i.disabled = true; i.classList.add(ok ? 'right' : 'wrong'); $('.btn', f).remove();
        if (!ok) f.insertAdjacentHTML('beforeend', '<b>Đáp số: ' + SQ.hien(a[2]) + (a[3] ? ' ' + F(a[3]) : '') + '</b>');
        xong(ok);
      };
    }
  };
  // Một bước đã làm xong: hỏi gì, tính ra sao
  function daLam(a, lech) { return '<div class="sq-da' + (lech ? ' lech' : '') + '"><small>' + F(a[1]) + '</small>' + F(vi(a) || (a[0] === 'chon' ? a[2][0] : a[0] === 'so' ? SQ.hien(a[2]) + ' ' + a[3] : '')) + '</div>'; }
  function vi(a) { return a[0] === 'loai' ? a[4] : a[0] === 'so' ? a[4] : a[3]; }

  // ---------- Thanh kết quả ----------
  var KHEN = ['Đúng rồi', 'Chuẩn', 'Nhớ rồi đó', 'Chính xác'], CHE = ['Chưa đúng', 'Trật rồi', 'Lẫn rồi'];
  function thanh(ok, chu, fn, kieu, nhan) {
    var b = $('#thanh'); keu(ok ? 'dung' : 'sai');
    b.className = 'sq-thanh' + (kieu ? ' ' + kieu : ok ? '' : ' sai');
    b.innerHTML = '<div class="wrap"><div class="chu" role="status"><b class="kq">' + (nhan || rng.pick(ok ? KHEN : CHE)) + '</b>' + (chu || '') + '</div><button class="btn" id="tiep">Tiếp</button></div>'; b.hidden = false;
    var n = $('#tiep'); n.onclick = function () { b.hidden = true; fn(); }; n.focus({ preventScroll: true });
  }

  // ======================================================== CHẠY MỘT BUỔI (học mẹo, ôn lại)
  // Mỗi món: { ve(el, xong(đúng | null, lời)) , ghi(đúng, đã sai mấy lần) }
  function khungChoi(ten, id, thoat) {
    app.innerHTML = dau(ten, thoat) + '<div class="wrap sq-choi"><div class="sq-duong" aria-hidden="true"><div class="ray"><i></i><span>' + hoa(COL) + '</span></div>' + SQ.hinh(id) + '</div><main class="sq-khung" id="khung"></main></div><div class="sq-thanh" id="thanh" hidden></div>';
    duong(0);
  }
  function duong(x) { $('.ray i').style.width = $('.ray span').style.left = Math.round(x * 100) + '%'; }
  function chay(ds, het) {
    var h = SQ.hang(ds);
    (function tiep() {
      var o = h.nay(), el = $('#khung'); duong(h.xong() / h.tong); if (!o) return het();
      len(); el.innerHTML = '';
      o.x.ve(el, function (ok, loi, kieu, nhan) {
        if (ok === null) { h.dung(); return tiep(); }
        if (o.x.ghi) o.x.ghi(ok, o.sai);
        if (ok) h.dung(); else h.sai(3);
        thanh(ok, loi, tiep, kieu, nhan);
      }, o.sai);
    })();
  }
  function monThe(m) {
    return { ve: function (el, xong) {
      el.innerHTML = '<div class="sq-meo"><p class="sq-nhan">' + F(m.t) + '</p><div class="to">' + F(m.meo) + '</div><p>' + F(m.ro) + '</p></div><button class="btn chinh" id="tiep">Thử ngay</button>';
      $('#tiep').onclick = function () { xong(null); }; $('#tiep').focus({ preventScroll: true });
    } };
  }
  function monHoi(m, a, nhan, ghiLai) {
    return { ghi: ghiLai, ve: function (el, xong) {
      el.innerHTML = (nhan ? '<p class="sq-nhan">' + nhan + '</p>' : '') + '<div></div>';
      hoi(el.lastChild, a, function (ok) { xong(ok, (vi(a) ? '<div>' + F(vi(a)) + '</div>' : '') + (ok ? '' : '<div>Mẹo: ' + F(m.meo) + '</div>')); });
    } };
  }

  // ---------- 1. Học mẹo ----------
  function hocMeo(t, n) {
    var ds = SQ.buoi(t)[n], lech = {}; if (!ds) return bai(t); P.cuoi = t.id;
    function g1(m) { return function (ok) { if (!ok) lech[m.k] = 1; }; }
    var mon = []; ds.forEach(function (m) { mon.push(monThe(m), monHoi(m, m.hoi[0], '', g1(m))); });
    rng.shuffle(ds).forEach(function (m) { mon.push(monHoi(m, m.hoi[1] || m.hoi[0], 'Nhớ lại, không nhìn mẹo', g1(m))); });
    khungChoi(TEN[t.id].name + ' · Buổi ' + (n + 1), t.id, '#' + t.id);
    chay(mon, function () {
      ds.forEach(function (m) { cham(SQ.khoaMeo(t, m), !lech[m.k]); });
      var sai = ds.filter(function (m) { return lech[m.k]; }), ke = keTiep(t); keu('thang');
      ket(t, 'Xong buổi ' + (n + 1), sai.length ? 'Nhớ chắc ' + (ds.length - sai.length) + '/' + ds.length + ' mẹo. Mấy mẹo còn lẫn sẽ có trong mục Ôn lại.' : 'Nhớ cả ' + ds.length + ' mẹo ngay lần đầu.',
        [ke && [ke.h, F(ke.n)], ['#' + t.id, 'Về bài']], sai.length ? 'Xem lại mẹo còn lẫn' : 'Mẹo vừa học', (sai.length ? sai : ds).map(hopMeo).join(''));
    });
  }
  function hopMeo(m) { return '<div class="sq-nho"><b class="nh">' + F(m.t) + '</b><div class="to">' + F(m.meo) + '</div></div>'; }
  function hopCach(m) { return '<div class="sq-nho"><b class="nh">Cách làm: ' + F(m.t) + '</b><ol>' + m.buoc.map(function (b) { return '<li>' + F(b) + '</li>'; }).join('') + '</ol></div>'; }
  function ket(t, to, nho, nut, tieu, ds, lop) {
    var el = $('#khung'); len(); if ($('.ray')) duong(1); if ($('#san')) $('#san').remove();
    el.innerHTML = '<div class="sq-het ' + (lop || '') + '">' + SQ.hinh(t.id) + '<h1>' + to + '</h1><p>' + nho + '</p><div class="rbtns">' + nut.filter(Boolean).map(function (n, i) { return '<a class="btn' + (i ? ' dark' : '') + '" data-di="' + n[0] + '" href="' + n[0] + '">' + n[1] + '</a>'; }).join('') + '</div>' +
      (ds ? '<div class="ds"><h3>' + tieu + '</h3>' + ds + '</div>' : '') + '</div>';
  }

  // ---------- 2. Tập cách làm ----------
  function tuLam(el, m, p, xong) {
    var x = m.lam(p), n = m.cuoi || 1, ds = x.b.slice(-n), k = 0;
    el.innerHTML = '<p class="sq-nhan">' + F(m.t) + '</p><div class="sq-de">' + F(x.de) + '</div><div id="o"></div><div class="sq-nhac"><button class="link" id="nhac">Bí quá, nhắc các bước</button></div>';
    $('#nhac').onclick = function () { this.parentNode.innerHTML = '<ol class="sq-buocs">' + m.buoc.map(function (b) { return '<li>' + F(b) + '</li>'; }).join('') + '</ol>'; };
    (function tiep() {
      var a = ds[k].slice(); if (n === 1) a[1] = a[0] === 'so' ? 'Đáp số của bạn' : a[1].replace(/^Vậy (.)/, function (_, c) { return c.toUpperCase(); });
      hoi($('#o'), a, function (ok) {
        if (ok && ++k < ds.length) { keu('dung'); return setTimeout(function () { if (el.isConnected && $('#o')) tiep(); }, 500); }
        if ($('.sq-nhac')) $('.sq-nhac').remove();
        el.insertAdjacentHTML('beforeend', '<div style="margin-top:20px"><p class="sq-nhan">Lời giải</p>' + x.b.map(function (b) { return daLam(b); }).join('') + '</div>');
        xong(ok, ok ? 'Ra đúng đáp số.' : 'Xem lại từng bước bên trên, rồi thử bài khác.');
      });
    })();
  }
  function tapCach(t, m) {
    var dung = 0, lech = 0, x = m.lam(m.mau); P.cuoi = t.id;
    khungChoi(TEN[t.id].name, t.id, '#' + t.id);
    var el = $('#khung'); len();
    el.innerHTML = '<div class="sq-meo"><p class="sq-nhan">Cách làm: ' + F(m.t) + '</p><div class="to" style="font-size:1.25rem">' + F(m.dau) + '</div><ol class="sq-buocs">' + m.buoc.map(function (b) { return '<li>' + F(b) + '</li>'; }).join('') + '</ol></div><button class="btn chinh" id="tiep">Làm chung một bài</button>';
    $('#tiep').onclick = lamChung; $('#tiep').focus({ preventScroll: true });
    function lamChung() {
      var k = 0, tong = x.b.length;
      len(); el.innerHTML = '<p class="sq-nhan">Làm chung, số liệu của đề thật</p><div class="sq-de">' + F(x.de) + '</div><div id="da"></div><div id="o"></div>';
      (function tiep() {
        duong(0.1 + 0.4 * k / tong); if (k === tong) return xepBuoc();
        var a = x.b[k];
        hoi($('#o'), a, function (ok) {
          thanh(ok, vi(a) ? F(vi(a)) : '', function () {
            $('#da').insertAdjacentHTML('beforeend', daLam(a, !ok)); k++; tiep();
            var o = $('#o'); if (o && k < tong && o.getBoundingClientRect().bottom > innerHeight - 40) o.scrollIntoView({ block: 'center', behavior: 'instant' });
          });
        });
      })();
    }
    function xepBuoc() {
      len(); duong(0.55); el.innerHTML = '<p class="sq-nhan">' + F(m.t) + '</p><div></div>';
      var a = ['xep', 'Các bước theo thứ tự nào? Nhớ lại, đừng nhìn.', m.buoc];
      hoi(el.lastChild, a, function (ok) { thanh(ok, ok ? 'Giờ tự làm với số mới.' : 'Đọc lại thứ tự bên trên một lượt, rồi tự làm với số mới.', tu); });
    }
    function tu() {
      duong(0.65 + 0.35 * dung / 2); if (dung === 2) return het(); len();
      tuLam(el, m, m.rand(rng), function (ok, loi) { if (ok) dung++; else lech++; thanh(ok, loi, tu); });
    }
    function het() {
      cham(SQ.khoaCach(t, m), lech === 0); var ke = keTiep(t); keu('thang');
      ket(t, 'Nắm được cách làm', lech ? 'Làm đúng 2 bài, trật ' + lech + ' bài. Dạng này sẽ quay lại trong mục Ôn lại.' : 'Tự làm đúng cả hai bài số mới.', [ke && [ke.h, F(ke.n)], ['#' + t.id + '/cach-' + m.k, 'Tập lại'], ['#' + t.id, 'Về bài']], 'Cất vào đầu', hopCach(m));
    }
  }

  // ---------- Câu thật trong đề ----------
  var PHAN = { m: 'phần I', t: 'phần II', s: 'phần III' };
  function nguon(ma) { var c = /^(\d+)([mts])(\d+)$/.exec(ma); return 'Đề ' + c[1] + ', ' + PHAN[c[2]] + ', câu ' + c[3]; }
  function goiY(ma) { var x = SQ.goiY(ma); return x.meo.slice(0, 2).map(function (o) { return hopMeo(o.m); }).join('') + x.cach.slice(0, 1).map(function (o) { return hopCach(o.m); }).join(''); }
  // Vẽ câu thật, gọi xong(số ý đúng, tối đa 4) khi người chơi chốt đáp án
  function veCau(el, ma, nut, xong) {
    var q = C.buildCodes([ma], seed())[0], tl, chot = false;
    el.innerHTML = '<p class="sq-nguon">' + nguon(ma) + '</p><div class="sq-cau"></div><div class="sq-chot"></div>';
    var khung = $('.sq-cau', el), duoi = $('.sq-chot', el);
    function ve() {
      khung.innerHTML = R.questionHTML(q, 0, tl, chot ? 'checked' : 'open');
      if (chot) { var ex = $('.explain', khung), gy = goiY(ma); if (gy) (ex || khung.lastChild).insertAdjacentHTML(ex ? 'beforebegin' : 'beforeend', gy); }
    }
    function danh() { if (chot) return; chot = true; duoi.innerHTML = ''; ve(); xong(SQ.dungCau(q, tl), q); keoMeo(); }
    // Sai mà mẹo nằm khuất dưới đáy thì kéo lên cho thấy
    function keoMeo() { var n = $('.sq-nho', khung); if (n && SQ.dungCau(q, tl) < 4 && n.getBoundingClientRect().top > innerHeight - 220) n.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    ve();
    if (q.type !== 'mcq') { duoi.innerHTML = '<button class="btn chinh" id="chot" disabled>' + nut + '</button>'; $('#chot').onclick = danh; }
    if (q.type === 'short' && matchMedia('(hover: hover)').matches) $('input', khung).focus({ preventScroll: true });
    khung.onclick = function (e) {
      var b = e.target.closest('[data-act]'); if (!b || chot) return; var act = b.dataset.act;
      if (act === 'mcq') { tl = +b.dataset.k; danh(); }
      else if (act === 'tf') { tl = tl || [undefined, undefined, undefined, undefined]; tl[+b.dataset.k] = b.dataset.v === '1'; ve(); $('#chot').disabled = tl.some(function (x) { return x === undefined; }); }
    };
    khung.oninput = function (e) { if (e.target.dataset.act === 'short') { tl = e.target.value; $('#chot').disabled = isNaN(C.parseNum(tl)); } };
    khung.onkeydown = function (e) { if (e.key === 'Enter' && e.target.dataset.act === 'short' && !$('#chot').disabled) { e.preventDefault(); e.stopPropagation(); danh(); } };
  }

  // ---------- 3. Đánh trùm ----------
  function danh(t) {
    var td = SQ.tienDo(t, P.d), lai = td.xong, ma = SQ.chonTran(t, P.d, rng, TRAN), h = SQ.hang(ma), canh = CANH, lien = 0, ngay1 = 0, sai = []; P.cuoi = t.id;
    app.innerHTML = dau(t.quai, '#' + t.id) + '<div class="sq-san" id="san"><div class="wrap sq-san-in"><div class="sq-ta"><div class="sq-canh" role="img" id="canh">' + '<i></i>'.repeat(CANH) + '</div>' + hoa(COL) + '</div><div class="sq-noi" id="noi" aria-hidden="true"></div><div class="sq-dan"></div>' +
      '<div class="sq-doi"><div class="tt"><b>' + C.esc(t.quai) + '</b><div class="sq-tb"><i id="mau"></i></div><span id="con"></span></div><div class="qv">' + SQ.hinh(t.id) + '</div></div></div></div>' +
      '<div class="wrap sq-choi"><main class="sq-khung" id="khung"></main></div><div class="sq-thanh" id="thanh" hidden></div>';
    function mau() {
      var d = SQ.tienDo(t, P.d), con = lai ? h.tong - h.xong() : d.tong - d.ha, tong = lai ? h.tong : d.tong;
      $('#mau').style.width = Math.round(con / tong * 100) + '%'; $('#con').textContent = 'Còn ' + con + ' câu';
      $('#canh').setAttribute('aria-label', 'Còn ' + canh + ' cánh hoa'); $$('#canh i').forEach(function (x, i) { x.classList.toggle('mat', i >= canh); });
    }
    function dien(lop, chu) { var s = $('#san'); s.classList.remove('ban', 'danhtra'); void s.offsetWidth; s.classList.add(lop); $('#noi').textContent = chu; }
    function tiep() {
      var o = h.nay(); if (canh <= 0) return thua(); if (!o) return thang();
      len(); $('#noi').textContent = '';
      veCau($('#khung'), o.x, 'Đánh', function (y, q) {
        var ok = y === 4, suot = q.type === 'tf' && y === 3;
        if (ok) {
          if (!o.sai) { ngay1++; lien++; }
          cham('q:' + o.x, true, o.sai > 0); h.dung();
          dien('ban', lien >= 3 ? 'Liên hoàn x' + lien : 'Trúng!');
        } else {
          if (!o.sai) sai.push(o.x); lien = 0; cham('q:' + o.x, false); h.sai(3);
          if (!suot) canh--; dien(suot ? 'ban' : 'danhtra', suot ? 'Sượt!' : 'Ối!');
        }
        mau();
        thanh(ok, ok ? '' : suot ? 'Đúng 3/4 ý. Không rụng cánh nào, nhưng câu này sẽ quay lại.' : canh > 0 ? 'Rụng một cánh hoa. Đọc mẹo rồi gặp lại câu này sau.' : 'Cánh hoa cuối cùng đã rụng.', tiep, suot ? 'suot' : '', ok ? 'Trúng' : suot ? 'Sượt rồi' : 'Bị phản đòn');
      });
    }
    function meoSai() {
      var co = {}, out = ''; sai.forEach(function (c) { SQ.goiY(c).meo.slice(0, 1).forEach(function (o) { if (!co[o.m.k]) { co[o.m.k] = 1; out += hopMeo(o.m); } }); if (!SQ.goiY(c).meo.length) SQ.goiY(c).cach.slice(0, 1).forEach(function (o) { if (!co['c' + o.m.k]) { co['c' + o.m.k] = 1; out += hopCach(o.m); } }); });
      return out;
    }
    function thang() {
      var d = SQ.tienDo(t, P.d), ds = meoSai(), ke = SQ.list().filter(function (x) { return !SQ.tienDo(x, P.d).xong; })[0]; keu('thang');
      if (d.xong) {
        ket(t, lai ? 'Vẫn nhớ hết' : 'Đã hạ ' + C.esc(t.quai), lai ? 'Đúng ngay ' + ngay1 + '/' + h.tong + ' câu.' : 'Thuộc cả ' + d.tong + ' câu thật của bài ' + C.esc(TEN[t.id].name) + '. Vài hôm nữa mục Ôn lại sẽ hỏi lại cho chắc.',
          [ke && ['#' + ke.id, 'Con kế tiếp: ' + C.esc(ke.quai)], ['#', 'Về bản đồ']], 'Mẹo của mấy câu vừa sai', ds, 'ha');
        $('.sq-het').insertAdjacentHTML('beforebegin', roi());
      } else ket(t, 'Thắng trận này', 'Đúng ngay ' + ngay1 + '/' + h.tong + ' câu. Còn ' + (d.tong - d.ha) + ' câu nữa là ' + C.esc(t.quai) + ' gục.', [['#' + t.id + '/danh', 'Đánh tiếp'], ['#' + t.id, 'Nghỉ, về bài']], 'Mẹo của mấy câu vừa sai', ds);
    }
    function thua() { keu('thua'); ket(t, 'Hết cánh hoa', 'Câu nào đã đúng vẫn được tính. Xem lại mấy mẹo dưới đây rồi quay lại.', [['#' + t.id + '/danh', 'Đánh lại'], ['#' + t.id, 'Về bài học mẹo']], 'Mẹo của mấy câu vừa sai', meoSai()); }
    mau(); tiep();
  }

  // ---------- Ôn lại ----------
  function on() {
    var ds = rng.shuffle(SQ.canOn(P.d, hom())).slice(0, 15); if (!ds.length) { location.hash = ''; return nha(); }
    var dung1 = 0, tong = ds.length;
    function ghiLai(k) { return function (ok, sai) { if (ok && !sai) dung1++; if (!(ok && sai)) cham(k, ok); else cham(k, true, true); }; }
    var mon = ds.map(function (x) {
      var nhan = C.esc(TEN[x.t.id].name);
      if (x.loai === 'meo') return monHoi(x.m, rng.pick(x.m.hoi), nhan, ghiLai(x.k));
      if (x.loai === 'cach') return { ghi: ghiLai(x.k), ve: function (el, xong) { tuLam(el, x.m, x.m.rand(rng), xong); } };
      return { ghi: ghiLai(x.k), ve: function (el, xong) { veCau(el, x.ma, 'Trả lời', function (y, q) { xong(y === 4, y === 4 ? '' : (q.type === 'tf' ? 'Đúng ' + y + '/4 ý. ' : '') + 'Đọc mẹo rồi gặp lại câu này sau.'); }); } };
    });
    var quai = ds[0].t; khungChoi('Ôn lại', quai.id, '#');
    chay(mon, function () { var con = SQ.canOn(P.d, hom()).length; keu('thang'); ket(quai, 'Ôn xong', 'Nhớ ngay ' + dung1 + '/' + tong + ' món.' + (con ? ' Còn ' + con + ' món nữa tới hạn.' : ' Hôm nay hết món tới hạn.'), [con && ['#on', 'Ôn tiếp'], ['#', 'Về bản đồ']]); });
  }

  // ---------- Đường dẫn và sự kiện ----------
  function di() {
    var h = decodeURIComponent(location.hash.slice(1)), x = h.split('/'), t = SQ.lay(x[0]), m; len();
    if (h === 'so-meo') return soMeo(); if (h === 'on') return on(); if (!t) return nha(); if (!x[1]) return bai(t);
    if (x[1] === 'danh') return danh(t);
    if ((m = /^meo-(\d+)$/.exec(x[1]))) return hocMeo(t, m[1] - 1);
    if ((m = /^cach-(\w+)$/.exec(x[1]))) { var c = t.cach.filter(function (y) { return y.k === m[1]; })[0]; return c ? tapCach(t, c) : bai(t); }
    bai(t);
  }
  window.addEventListener('hashchange', di);
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act],[data-di]'); if (!b) return;
    if (b.dataset.act === 'am') { P.am = P.am ? 0 : 1; ghi(); b.textContent = 'Tiếng: ' + (P.am ? 'bật' : 'tắt'); b.setAttribute('aria-pressed', !!P.am); keu('dung'); }
    else if (b.dataset.act === 'mohet') { var mo = !$('.sq-so[open]') || $$('.sq-so:not([open])').length; $$('.sq-so').forEach(function (d) { d.open = !!mo; }); b.textContent = mo ? 'Đóng hết' : 'Mở hết'; }
    else if (b.dataset.di && location.hash === (b.dataset.di === '#' ? '' : b.dataset.di)) { e.preventDefault(); di(); }   // đánh tiếp, tập lại: cùng đường dẫn nên tự vẽ lại
  });
  // Bàn phím: 1 – 4 hoặc A – D chọn phương án, Enter đi tiếp
  document.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    var t = $('#thanh'), mo = t && !t.hidden, n = $('#tiep');
    if (e.key === 'Enter') { if (n && document.activeElement !== n && !/^(BUTTON|A|SUMMARY)$/.test(document.activeElement.tagName)) { e.preventDefault(); n.click(); } return; }
    if (mo) return;
    var i = '1234'.indexOf(e.key); if (i < 0) i = 'abcd'.indexOf(e.key.toLowerCase()); if (i < 0 || e.key.length !== 1) return;
    var b = $$('#khung .opt:not(:disabled), #khung .sq-ro .sq-mieng:not(:disabled)')[i]; if (b) { e.preventDefault(); b.click(); }
  });
  di();
})(window);
