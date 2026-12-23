/* Dòng thời gian (môn Hóa, Lý, Sinh, Địa là một thang đo khác): đặt từng thẻ vào đúng chỗ giữa các thẻ đã có. */
(function (g) {
  'use strict';
  var L = g.LuatChoi, U = g.Khung, $ = U.$, $$ = U.$$, THE = 7, CANH = 3;
  g.Choi.dangKi({
    id: 'xep', ten: 'Đúng chỗ', day: 'Thứ tự, mốc, thang đo', mo: 'Mỗi lượt một thẻ, đặt vào đúng chỗ giữa các thẻ đã có. Sai 3 lần là hết ván.',
    hinh: ['...k............', '..kyk.kkkkkkkkk.', '.kyyykkwwwwwwwk.', '..kyk.kkkkkkkkk.', '...k............', '...k............', '..krk.kkkkkkkkk.', '.krrrkkpppppppk.', '..krk.kkkkkkkkk.', '...k............', '...k............', '..kgk.kkkkkkkkk.', '.kgggkkcccccccck', '..kgk.kkkkkkkkk.', '...k............', '................'],
    co: function (m, the) { return !!(the.thang && the.thang.length); }, tot: function (a, b) { return a > b; }, hienKy: function (k) { return k + '/' + THE + ' thẻ'; },
    choi: function (x) {
      var cu = g.Luu.tuyChon('xep.' + x.m.id) || 0, t = x.the.thang[cu % x.the.thang.length], v = L.rutThe(t, x.r, THE), dat = v.dat, con = v.con, canh = CANH, dung = 0, i = 0, moi = null, chot = false;
      g.Luu.tuyChon('xep.' + x.m.id, cu + 1); // môn có nhiều thang thì mỗi ván một thang
      function ve() {
        var the = con[i], h = chot || !the ? '' : '<div class="xep-the"><small>' + t.hoi + '</small><b>' + x.F(the[0]) + '</b></div>';
        function khe(k) { return chot || !the ? '' : '<li class="khe"><button type="button" data-k="' + k + '"><span>Đặt vào đây</span></button></li>'; }
        x.cau.innerHTML = h + '<p class="xep-huong">' + t.tu + '</p><ol class="xep">' + khe(0) + dat.map(function (d, k) { return '<li class="the' + (moi && moi.the === d ? (moi.ok ? ' ok' : ' bad') : '') + '"><b>' + x.F(d[0]) + '</b><span>' + x.F(d[2]) + '</span></li>' + khe(k + 1); }).join('') + '</ol><p class="xep-huong">' + t.den + '</p>';
        x.canh(canh, CANH); x.so(dung + '/' + con.length);
      }
      function datVao(k) {
        if (chot || !x.dang) return; var the = con[i], c = L.cho(dat, the), ok = k === c; chot = true; dat.splice(c, 0, the); moi = { the: the, ok: ok }; if (ok) dung++; else { canh--; x.saiHTML('<p class="the-dung"><b>' + x.F(the[0]) + '</b> ' + x.F(the[2]) + '</p>'); }
        ve(); x.tiep(ok, '<b>' + (ok ? 'Đúng chỗ' : 'Chưa đúng, thẻ đã về đúng chỗ') + '</b> ' + x.F(the[0]) + ': ' + x.F(the[2]), function () { i++; chot = false; moi = null; if (canh <= 0 || i === con.length) return x.het({ ten: 'Đặt đúng ' + dung + '/' + con.length + ' thẻ', chu: x.F(t.ten) + ' · ' + (canh > 0 ? 'xếp hết các thẻ.' : 'hết cánh hoa ở thẻ thứ ' + i + '.'), ky: dung, canh: L.canh(dung / con.length) }); ve(); }, i === con.length - 1 || canh <= 0 ? 'Xem kết quả' : 'Thẻ tiếp');
      }
      x.cau.onclick = function (e) { var b = e.target.closest('[data-k]'); if (b) datVao(+b.getAttribute('data-k')); };
      ve();
    }
  });
})(window);
