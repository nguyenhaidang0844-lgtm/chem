/* Phá két: luyện phần trả lời ngắn. Đáp số là mã két, mỗi két thử tối đa 3 lần. Môn không có câu tính thì hỏi năm của sự kiện. */
(function (g) {
  'use strict';
  var L = g.LuatChoi, U = g.Khung, $ = U.$, LAN = 3, SO = 5;
  g.Choi.dangKi({
    id: 'ket', ten: 'Phá két', day: 'Phần trả lời ngắn', mo: 'Đáp số là mã két. Sai thì két mách số cần tìm lớn hơn hay nhỏ hơn, thử tối đa 3 lần.',
    hinh: ['.kkkkkkkkkkkkkk.', '.kssssssssssssk.', '.kskkkkkkkkkkdk.', '.kskccccccckkdk.', '.kskccckcccksdk.', '.kskcckykccksdk.', '.kskckyyykckkdk.', '.kskcckykcckkdk.', '.kskccckcccksdk.', '.kskccccccccsdk.', '.kskkkkkkkkkkdk.', '.kddddddddddddk.', '.kkkkkkkkkkkkkk.', '..kk........kk..', '................', '................'],
    co: function (m, the) { return !!m.khung.short || L.namNao(the).length > 0; }, tot: function (a, b) { return a > b; }, hienKy: function (k) { return k + '/' + SO * LAN + ' ngọc'; },
    choi: function (x) {
      var tinh = !!x.m.khung.short, bo = tinh && x.bo('short'), nam = tinh ? [] : x.r.shuffle(L.namNao(x.the)), tong = tinh ? Math.min(SO, bo.so) : SO, i = 0, ngoc = 0, mo = 0, q, s, lan;
      function ketMoi() {
        if (i === tong) return x.het({ ten: 'Được ' + ngoc + '/' + tong * LAN + ' ngọc', chu: 'Mở được ' + mo + '/' + tong + ' két. Mở ngay lần đầu được 3 ngọc, lần sau bớt một.', ky: ngoc, canh: L.canh(ngoc / (tong * LAN)) });
        i++; s = ''; lan = LAN; q = tinh ? x.dung(bo.ds()) : nam[i - 1]; x.so('Két ' + i + '/' + tong); ve(); U.nhay(0);
      }
      function ve(da, tl) {
        var don = (q.unit || '').trim();
        x.cau.innerHTML = '<div class="ket"><div class="ket-de">' + x.ve(q, tl, da) + '</div>' + (da ? '' : '<div class="ket-tu"><div class="ket-man"><output id="man" aria-live="polite"></output>' + (don ? '<span>' + don + '</span>' : '') + '</div><p class="ket-goi" id="goi" role="status">Còn ' + LAN + ' lần thử</p><div class="ket-phim">' +
          ['1', '2', '3', '4', '5', '6', '7', '8', '9', '-', '0', ','].map(function (k) { return '<button type="button" data-p="' + k + '"' + (k === '-' ? ' aria-label="dấu trừ"' : k === ',' ? ' aria-label="dấu phẩy"' : '') + '>' + (k === '-' ? '–' : k) + '</button>'; }).join('') + '<button type="button" data-p="xoa">Xóa</button><button type="button" class="btn" data-p="mo">Mở két</button></div></div>') + '</div>';
        if (!da) man();
      }
      function man() { var h = ''; for (var k = 0; k < Math.max(4, s.length); k++) h += '<i>' + (s.charAt(k) || '') + '</i>'; $('#man').innerHTML = h; }
      function xong(ok) { ngoc += ok ? lan : 0; if (ok) mo++; x.ghi(q, ok && lan === LAN, s.replace('–', '-')); ve(true, s.replace('–', '-')); x.tiep(ok, ok ? '<b>Két mở, được ' + lan + ' ngọc</b>' : '<b>Két khóa hẳn</b> Xem lời giải rồi qua két khác.', ketMoi, i === tong ? 'Xem kết quả' : 'Két tiếp'); }
      function bam(k) {
        if (!x.dang || !$('#man')) return;
        if (k !== 'mo') { s = L.phim(s, k); x.keu('cham'); return man(); }
        if (!s || isNaN(L.so(s))) return;
        if (L.moDuoc(q, s)) return xong(true);
        if (--lan === 0) return xong(false);
        x.keu('sai'); var t = $('.ket-tu'); t.classList.remove('rung'); void t.offsetWidth; t.classList.add('rung');
        $('#goi').textContent = 'Số cần tìm ' + L.lech(q, s) + ' ' + s + '. Còn ' + lan + ' lần thử'; s = ''; man();
      }
      x.cau.onclick = function (e) { var b = e.target.closest('[data-p]'); if (b) bam(b.getAttribute('data-p')); };
      x.phim = function (e) { var k = e.key === 'Enter' ? 'mo' : e.key === 'Backspace' ? 'xoa' : e.key === '.' ? ',' : e.key; if (/^(\d|,|-|mo|xoa)$/.test(k) && !(k === 'mo' && /^(BUTTON|A|SUMMARY)$/.test(e.target.tagName) && !e.target.closest('.ket-phim'))) { e.preventDefault(); bam(k); } };
      ketMoi();
    }
  });
})(window);
