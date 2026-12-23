/* Mảnh giao diện dùng chung: thanh đầu trang, đầu trang to, cành hoa của môn, hộp hỏi, nhảy vị trí không trôi. Nạp sau hinh.js. */
(function (g, doc) {
  'use strict';
  var H = g.Hinh, MAU = { P: '#e8668f', L: '#fff3f7', M: '#ffd3e2', Y: '#ffd166', D: '#9b1c40' }; // bông trên thanh đầu trang nền hồng
  function $(s, el) { return (el || doc).querySelector(s); }
  function $$(s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); }
  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function hoa(mau, lop) { return H.ve(H.HOA, mau || MAU, lop); }
  function hai(n) { return (n < 10 ? '0' : '') + n; }
  function mmss(s) { s = Math.max(0, Math.floor(s)); return hai(Math.floor(s / 60)) + ':' + hai(s % 60); }
  function ngay(ms) { if (!ms) return ''; var d = new Date(ms); return hai(d.getDate()) + '/' + hai(d.getMonth() + 1) + ' ' + hai(d.getHours()) + ':' + hai(d.getMinutes()); }

  // Đổi vị trí trang ngay lập tức. Mọi chỗ cần nhảy đều gọi hàm này, đừng dùng cuộn mượt
  function nhay(y) { g.scrollTo({ top: Math.max(0, y), behavior: 'instant' }); }
  // Đưa phần tử vào tầm mắt chỉ khi đầu của nó đang bị che ở phía trên
  function thayDau(el, tru) { if (!el) return; var t = el.getBoundingClientRect().top - (tru || 0); if (t < 0) nhay(g.scrollY + t); }

  // Thanh đầu trang: ve = { href, ten } nút quay lại, không có thì hiện tên web; phai = HTML bên phải
  function dau(ten, ve, phai) {
    var tk = g.Backend && g.Backend.enabled ? '<button class="link" type="button" data-g="acct">Tài khoản</button>' : '';
    return '<header class="topbar"><div class="wrap topbar-in">' + (ve ? '<a class="ve" href="' + ve.href + '"><span aria-hidden="true">‹</span> ' + esc(ve.ten) + '</a>' : '<a class="logo" href="index.html">' + hoa() + '<span>' + esc(ten) + '</span></a>') +
      '<div class="tb-right">' + (phai || '') + tk + (g.Den ? g.Den.nut() : '') + '</div></div></header>';
  }
  // Mảng hồng đầu trang: tiêu đề pixel to, bên phải là quái hoặc hình to
  function to(ten, chu, hinh, lop) { return '<section class="to' + (lop ? ' ' + lop : '') + '"><div class="wrap"><h1>' + ten + '</h1><div class="to-chu">' + (chu || '') + '</div>' + (hinh ? '<div class="to-hinh">' + hinh + '</div>' : '') + '</div></section>'; }

  /* Cành của môn: hoa mọc trên dòng kẻ, đầy theo số câu đúng. el là <span class="bongs"> nằm trên dòng kẻ.
     o: { n: số bông, tuoi, moi: số bông vừa thêm (nở lần lượt), dai: hàm trả về chiều dài cành, để nhiều môn đo cùng một thước } */
  function canh(el, o) {
    if (!el) return;
    function ve() {
      var co = parseFloat(g.getComputedStyle(el).getPropertyValue('--co')) || 20, dai = Math.min(o.dai ? o.dai() : 1e4, el.clientWidth); if (!dai) return;
      el.innerHTML = H.dongHoa(o.n, dai, co, o.tuoi);
      if (o.moi) { var ds = el.children, cu = H.soBong(o.n - o.moi, dai, co, o.tuoi).so; for (var i = Math.min(cu, ds.length - 1); i < ds.length; i++) { ds[i].classList.add('no-ra'); ds[i].style.animationDelay = 0.25 + (i - cu) * 0.07 + 's'; } }
    }
    ve();
    if (g.ResizeObserver) { var rong = el.clientWidth; new g.ResizeObserver(function () { if (el.clientWidth !== rong) { rong = el.clientWidth; o.moi = 0; ve(); } }).observe(el); }
  }
  // Một câu nói về con quái, để ở đầu trang môn
  function loiQuai(ten, q) {
    if (q.ngay === null) return ten + ' còn thức. Làm một bài là nó ngủ.';
    if (q.tt === 'ngu') return ten + ' đang ngủ' + (q.ngay ? ', được ' + q.ngay + ' ngày rồi.' : '.');
    if (q.tt === 'gat') return ten + ' sắp tỉnh, ' + q.ngay + ' ngày rồi chưa ai ôn.';
    return ten + ' thức dậy rồi, ' + q.ngay + ' ngày chưa ai ôn.' + (q.tuoi < 1 && q.bong ? ' Hoa đang rụng.' : '');
  }
  function chan(trai, phai) { return '<footer class="foot"><div class="wrap"><span>' + trai + '</span><span>' + (phai || '') + '</span></div></footer>'; }

  // Hộp hỏi: nut = [{ v, ten, phu }], nút đầu là nút chính. Trả về promise giá trị v, bấm Esc hoặc ra ngoài là null
  function hoi(o) {
    if ($('dialog.hop[open]')) return Promise.resolve(null); // bấm hai lần liền thì không chồng hai hộp
    return new Promise(function (xong) {
      var d = doc.createElement('dialog'), kq = null, luc = Date.now(); d.className = 'hop' + (o.lop ? ' ' + o.lop : '');
      d.innerHTML = '<div class="hop-in"><h2>' + o.ten + '</h2>' + (o.chu ? '<div class="hop-chu">' + o.chu + '</div>' : '') +
        '<div class="hop-nut">' + o.nut.map(function (n, i) { return '<button type="button" class="btn' + (i ? ' trang' : '') + '" data-hop="' + i + '">' + esc(n.ten) + '</button>'; }).join('') + '</div></div>';
      d.addEventListener('click', function (e) {
        if (e.target === d) { if (Date.now() - luc > 400) d.close(); return; } // chạm đúp: cú chạm thứ hai rơi ra ngoài hộp, đừng đóng
        var b = e.target.closest('[data-hop]'); if (b) { kq = o.nut[+b.getAttribute('data-hop')].v; d.close(); }
      });
      d.addEventListener('close', function () { d.remove(); xong(kq); });
      doc.body.appendChild(d); d.showModal();
      if (o.khiMo) o.khiMo(d);
    });
  }

  g.Khung = { $: $, $$: $$, esc: esc, pixel: H.ve, hoa: hoa, to: to, canh: canh, loiQuai: loiQuai, hai: hai, mmss: mmss, ngay: ngay, nhay: nhay, thayDau: thayDau, dau: dau, chan: chan, hoi: hoi };
})(window, document);
