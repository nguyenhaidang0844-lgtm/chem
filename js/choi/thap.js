/* Leo tháp: luyện phần trắc nghiệm. Càng lên cao câu càng khó (theo vị trí câu trong đề thật). */
(function (g) {
  'use strict';
  var L = g.LuatChoi, K = g.Kho, U = g.Khung, $ = U.$, $$ = U.$$;
  var BUA = [['nua', '50 : 50', 'Bỏ hai phương án sai'], ['doi', 'Đổi câu', 'Lấy câu khác'], ['khien', 'Khiên', 'Câu này sai không rụng cánh']];
  g.Choi.dangKi({
    id: 'thap', ten: 'Leo tháp', day: 'Phần trắc nghiệm', mo: 'Đúng một câu lên một tầng, càng cao càng khó. Sai rụng một cánh, hết 3 cánh là rơi.',
    hinh: ['.......kk.......', '.......krrrk....', '.......krrk.....', '.......kk.......', '....kk.kk.kk....', '....kpkppkpk....', '....kppppppk....', '.....kppppk.....', '.....kpyypk.....', '.....kpyypk.....', '.....kppppk.....', '.....kppppk.....', '....kppppppk....', '....kppkkppk....', '....kppkkppk....', '...kkkkkkkkkk...'],
    co: function (m) { return !!m.khung.mcq; }, tot: function (a, b) { return a > b; }, hienKy: function (k) { return 'tầng ' + k; },
    choi: function (x) {
      var s = { tang: 0, canh: L.CANH }, bo = x.bo('mcq'), q, xx, khien = false, con = { nua: 1, doi: 1, khien: 1 }, dung = 0, lam = 0, chot;
      x.san.innerHTML = '<div class="thap" aria-hidden="true"><div class="thap-cot" id="cot"></div><div class="thap-hoa" id="hoa">' + g.Hinh.quai(x.m.id, 'thuc') + '</div></div>';
      function cot() {
        var cao = g.matchMedia && g.matchMedia('(max-width: 760px)').matches ? 60 : 66, h = ''; // cao: chiều cao một tầng, khớp .thap-tang trong css
        for (var i = Math.max(0, s.tang - 3); i < s.tang + 5; i++) h += '<div class="thap-tang' + (i && i % 5 === 0 ? ' nghi' : '') + (i === s.tang ? ' nay' : '') + '" style="bottom:' + i * cao + 'px"><b>' + i + '</b><i></i><i></i></div>';
        $('#cot').innerHTML = h; $('#cot').style.transform = 'translateY(' + s.tang * cao + 'px)'; x.san.firstChild.style.setProperty('--cao', Math.min(100, s.tang * 4) + '%');
      }
      function lac(c) { var e = $('#hoa'); e.classList.remove('nhay', 'rung'); void e.offsetWidth; e.classList.add(c); }
      function hoi() {
        chot = false; khien = false; var b = L.bacTang(s.tang);
        xx = bo.ds(function (y) { var c = L.bac(y); return !c || c === b; }); q = x.dung(xx); ve();
        x.canh(s.canh, L.CANH); x.so('Tầng ' + s.tang); x.len();
      }
      function ve(tl, da) {
        x.cau.innerHTML = x.ve(q, tl, da) + (da ? '' : '<div class="bua" role="group" aria-label="Trợ giúp">' + BUA.map(function (b) { return '<button type="button" data-bua="' + b[0] + '"' + (con[b[0]] ? '' : ' disabled') + (b[0] === 'khien' && khien ? ' class="bat"' : '') + '><b>' + b[1] + '</b><small>' + b[2] + '</small></button>'; }).join('') + '</div>');
      }
      function chon(k) {
        if (chot) return; chot = true; var ok = k === q.correct, cu = s; lam++; if (ok) dung++;
        ve(k, true); x.ghi(q, ok, k); s = L.leo(s, ok, khien); x.canh(s.canh, L.CANH); x.so('Tầng ' + s.tang);
        if (ok) { cot(); lac('nhay'); } else lac('rung');
        x.tiep(ok, ok ? '<b>Lên tầng ' + s.tang + '</b>' + (s.nghi ? (s.canh > cu.canh ? ' Trạm nghỉ, được trả lại một cánh.' : ' Trạm nghỉ, vẫn đủ 3 cánh.') : '') : '<b>' + (khien ? 'Khiên đỡ được, không rụng cánh' : s.canh ? 'Rụng một cánh, còn ' + s.canh : 'Hết cánh hoa') + '</b>', s.canh > 0 ? hoi : function () {
          x.het({ ten: 'Lên tới tầng ' + s.tang, chu: 'Đúng ' + dung + '/' + lam + ' câu.', ky: s.tang, canh: s.tang >= 10 ? 3 : s.tang >= 5 ? 2 : 1 });
        });
      }
      x.cau.onclick = function (e) {
        var o = e.target.closest('.opt'), b = e.target.closest('[data-bua]'); if (o && !o.disabled) return chon(+o.getAttribute('data-k'));
        if (!b || chot || !x.dang) return; var c = b.getAttribute('data-bua'); if (!con[c]) return; con[c] = 0; x.keu('cham');
        if (c === 'doi') return hoi(); if (c === 'khien') khien = true; ve();
        if (c === 'nua') x.r.shuffle(q.options.map(function (_, k) { return k; }).filter(function (k) { return k !== q.correct; })).slice(0, 2).forEach(function (k) { var n = $('.opt[data-k="' + k + '"]', x.cau); n.disabled = true; n.classList.add('bo'); });
      };
      x.phim = function (e) { var k = '1234'.indexOf(e.key); if (k < 0) k = 'abcd'.indexOf(e.key.toLowerCase()); if (k < 0 || e.key.length !== 1) return; var b = $('.opt[data-k="' + k + '"]:not(:disabled)', x.cau); if (b) { e.preventDefault(); b.click(); } };
      cot(); hoi();
    }
  });
})(window);
