/* Đấu đôi: hai người chung một máy. Điện thoại đặt giữa hai người (nửa trên quay ngược); máy tính thì mỗi người một bên bàn phím.
   Không ghi vào danh sách câu sai vì có hai người trả lời. */
(function (g) {
  'use strict';
  var L = g.LuatChoi, U = g.Khung, $ = U.$, $$ = U.$$, THANG = 5, PHIM = [['KeyQ', 'KeyW', 'KeyE', 'KeyR'], ['KeyU', 'KeyI', 'KeyO', 'KeyP']], TEN = ['Hồng', 'Vàng'];
  g.Choi.dangKi({
    id: 'doi', ten: 'Đấu đôi', day: 'Hai người, một máy', mo: 'Cùng một câu, ai bấm đúng trước thì được điểm, bấm sai thì mất lượt. Tới 5 điểm là thắng.',
    hinh: ['................', '..kkkk....kkkk..', '.kppppk..kyyyyk.', '.kpkpkpkkykykyk.', '.kppppk..kyyyyk.', '.kpkkpk..kykkyk.', '..kkkk....kkkk..', '...kk......kk...', '.kkppkk..kkyykk.', 'kppppppkkyyyyyyk', 'kpkppkpkkykyykyk', 'kpkppkpkkykyykyk', '.kkppkk..kkyykk.', '..kppk....kyyk..', '..kppk....kyyk..', '..kkkk....kkkk..'],
    co: function (m) { return !!m.khung.mcq; }, tot: function () { return false; }, hienKy: function () { return ''; },
    choi: function (x) {
      var bo = x.bo('mcq', L.cauNgan), d = [0, 0], q, khoa, xong, so = 0; doc().body.classList.add('dang-doi');
      function doc() { return g.document; }
      function nua(p) {
        return '<section class="doi-nua n' + p + '" data-n="' + p + '"><header><b>' + TEN[p] + '</b><span class="doi-diem">' + '●'.repeat(d[p]) + '○'.repeat(THANG - d[p]) + '</span></header><p class="doi-hoi">' + g.Render.chu(q, q.text) + '</p><div class="doi-chon">' + q.options.map(function (o, k) {
          return '<button type="button" data-k="' + k + '"' + (xong !== null || khoa[p] !== null ? ' disabled' : '') + ' class="' + ((xong !== null && k === q.correct ? 'ok' : '') + (khoa[p] === k && k !== q.correct ? ' bad' : '')).trim() + '"><kbd>' + PHIM[p][k].slice(3) + '</kbd><span>' + g.Render.chu(q, o) + '</span></button>'; }).join('') + '</div></section>';
      }
      function ve() {
        x.cau.innerHTML = '<div class="doi">' + nua(0) + '<div class="doi-giua"><span role="status">' + (xong === null ? 'Câu ' + so : xong < 0 ? 'Cả hai đều sai' : TEN[xong] + ' được điểm') + '</span>' + (xong === null ? '' : '<button type="button" class="btn" data-doi="tiep">' + (Math.max(d[0], d[1]) >= THANG ? 'Kết quả' : 'Câu tiếp') + '</button>') + '</div>' + nua(1) + '</div>'; x.so(d[0] + ' – ' + d[1]);
      }
      function cauMoi() { if (Math.max(d[0], d[1]) >= THANG) return het(); so++; khoa = [null, null]; xong = null; q = x.dung(bo.ds()); ve(); }
      function bam(p, k) {
        if (!x.dang || xong !== null || khoa[p] !== null) return; khoa[p] = k;
        if (k === q.correct) { d[p]++; xong = p; x.keu('dung'); } else { x.keu('sai'); if (khoa[1 - p] !== null) xong = -1; }
        ve(); if (xong !== null) { var b = $('[data-doi]'); if (b) b.focus({ preventScroll: true }); }
      }
      function het() { doc().body.classList.remove('dang-doi'); var t = d[0] > d[1] ? 0 : 1; x.het({ ten: TEN[t] + ' thắng ' + d[t] + ' – ' + d[1 - t], chu: 'Đấu ' + so + ' câu. Đổi chỗ rồi làm ván nữa cho công bằng.', ky: 0, canh: 2 }); }
      x.cau.onclick = function (e) { if (e.target.closest('[data-doi]')) return cauMoi(); var b = e.target.closest('.doi-nua [data-k]'); if (b) bam(+b.closest('.doi-nua').getAttribute('data-n'), +b.getAttribute('data-k')); };
      x.phim = function (e) { [0, 1].forEach(function (p) { var k = PHIM[p].indexOf(e.code); if (k >= 0) { e.preventDefault(); bam(p, k); } }); };
      cauMoi();
      return function () { doc().body.classList.remove('dang-doi'); };
    }
  });
})(window);
