/* Ghép đôi: khái niệm với nghĩa, sự kiện với mốc, công thức với chỗ dùng. Ba đợt, càng nhanh càng tốt, ghép trật bị cộng 3 giây. */
(function (g) {
  'use strict';
  var L = g.LuatChoi, U = g.Khung, C = g.Chem, $ = U.$, $$ = U.$$, PHAT = 3;
  function bo(m, the, pv) { return the.cap && the.cap.length ? the.cap : [{ ten: 'Nối câu hỏi với đáp án', ds: L.capMcq(g.Kho.loc(m, 'mcq', pv)) }]; }
  g.Choi.dangKi({
    id: 'ghep', ten: 'Ghép đôi', day: 'Khái niệm, mốc, công thức', mo: 'Nối hai vế cho khớp, ba đợt liền. Càng nhanh càng tốt, nối trật bị cộng 3 giây.',
    hinh: ['................', '.kkkkkk.........', '.kppppk..kkkkkk.', '.kppppkkkkyyyyk.', '.kppppppyyyyyyk.', '.kppppkkkkyyyyk.', '.kppppk..kyyyyk.', '.kkkkkk..kkkkkk.', '.........kkkkkk.', '.kkkkkk..kcccck.', '.kwwwwkkkkcccck.', '.kwwwwwwcccccck.', '.kwwwwkkkkcccck.', '.kwwwwk..kcccck.', '.kkkkkk..kkkkkk.', '................'],
    co: function (m, the) { return !!(the.cap && the.cap.length) || !!m.nap; }, tot: function (a, b) { return a < b; }, hienKy: function (k) { return C.fmt(k, 1) + ' giây mỗi cặp'; },
    choi: function (x) {
      var dot = L.baDot(bo(x.m, x.the, x.pv), x.r, x.pv), d = 0, t0 = null, tong = 0, phat = 0, cap = 0, trat = 0, sel = null, con, id = null;
      if (!dot.length) { x.cau.innerHTML = '<div class="trong"><h1>Chỗ này chưa đủ cặp để ghép</h1><p>Chọn chương khác hoặc cả môn rồi thử lại.</p></div>'; return null; }
      function gio() { return tong + phat + (t0 ? (Date.now() - t0) / 1000 : 0); }
      function dotMoi() {
        if (d === dot.length) { clearInterval(id); var tb = Math.round(gio() / cap * 10) / 10; return x.het({ ten: 'Ghép xong ' + cap + ' cặp', chu: 'Hết ' + C.fmt(gio(), 0) + ' giây' + (trat ? ', trong đó ' + phat + ' giây phạt vì nối trật ' + trat + ' lần' : ', không nối trật lần nào') + '.', ky: tb, canh: trat === 0 ? 3 : trat <= 3 ? 2 : 1 }); }
        var b = dot[d++]; con = b.ds.length; cap += con; sel = null;
        function cot(k) { return '<div class="cot">' + x.r.shuffle(b.ds.map(function (p, i) { return { i: i, h: x.F(p[k]) }; })).map(function (o) { return '<button type="button" class="mieng" data-i="' + o.i + '">' + o.h + '</button>'; }).join('') + '</div>'; }
        x.cau.innerHTML = '<p class="lb-phan">Đợt ' + d + '/' + dot.length + ' · ' + x.F(b.ten) + '</p><div class="ghep">' + cot(0) + cot(1) + '</div>'; U.nhay(0); t0 = Date.now();
      }
      x.cau.onclick = function (e) {
        var b = e.target.closest('.mieng'); if (!b || b.disabled || !x.dang) return;
        if (!sel || sel === b || sel.parentNode === b.parentNode) { if (sel) sel.classList.remove('chon'); sel = sel === b ? null : b; if (sel) { b.classList.add('chon'); x.keu('cham'); } return; }
        var a = sel; sel = null; a.classList.remove('chon');
        if (a.getAttribute('data-i') === b.getAttribute('data-i')) {
          [a, b].forEach(function (n) { n.classList.add('ok'); n.disabled = true; }); x.keu('dung');
          if (--con === 0) { tong += (Date.now() - t0) / 1000; t0 = null; setTimeout(function () { if (x.dang) dotMoi(); }, 450); }
        } else {
          trat++; phat += PHAT; x.keu('sai'); var p = dot[d - 1].ds[+(a.parentNode === a.parentNode.parentNode.firstChild ? a : b).getAttribute('data-i')];
          x.saiHTML('<p class="the-dung"><b>' + x.F(p[0]) + '</b> đi với <b>' + x.F(p[1]) + '</b></p>');
          [a, b].forEach(function (n) { n.classList.add('lac'); setTimeout(function () { n.classList.remove('lac'); }, 420); });
        }
      };
      id = setInterval(function () { x.so(Math.floor(gio()) + ' giây'); }, 200); dotMoi();
      return function () { clearInterval(id); };
    }
  });
})(window);
