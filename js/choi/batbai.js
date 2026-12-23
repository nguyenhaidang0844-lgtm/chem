/* Bắt bài: luyện phần đúng/sai. Từng nhận định bay ra, phải bắt được câu gài. Chấm như đề thi: 1 ý 0,1 · 2 ý 0,25 · 3 ý 0,5 · 4 ý 1 điểm. */
(function (g) {
  'use strict';
  var L = g.LuatChoi, C = g.Chem, U = g.Khung, $ = U.$;
  g.Choi.dangKi({
    id: 'batbai', ten: 'Bắt bài', day: 'Phần đúng / sai', mo: 'Vuốt phải nếu đúng, vuốt trái nếu sai. Bốn ý của một câu tính điểm như đề thật: trật một ý mất nửa điểm.',
    hinh: ['................', '..kkkkkkk.......', '..kwwwwwk.......', '..kwwwwgk.......', '..kwwwggkkkkkkk.', '..kgwggwkwwwwwk.', '..kgggwwkrwwwrk.', '..kwgwwwkwrwrwk.', '..kwwwwwkwwrwwk.', '..kwwwwwkwrwrwk.', '..kkkkkkkrwwwrk.', '........kwwwwwk.', '........kwwwwwk.', '........kkkkkkk.', '................', '................'],
    co: function (m) { return !!(m.khung.tf || m.khung.mcq); }, tot: function (a, b) { return a > b; }, hienKy: function (k) { return C.fmt(k) + '/5 điểm'; },
    choi: function (x) {
      var co = x.m.khung.tf && x.bo('tf').so >= 2, bo = x.bo(co ? 'tf' : 'mcq'), VU = Math.min(co ? 5 : 10, bo.so), vu = 0, y, tl, q, diem = 0, dung = 0, tong = 0, chot, lien = 0;
      function vuMoi() {
        if (vu === VU) return x.het({ ten: C.fmt(diem) + '/5 điểm', chu: 'Bắt đúng ' + dung + '/' + tong + ' ý.', ky: Math.round(diem * 100) / 100, canh: L.canh(diem / 5) });
        vu++; y = 0; tl = []; q = x.dung(bo.ds()); if (!co) q = L.nhanDinh(q, x.r);
        x.so('Câu ' + vu + '/' + VU); ve(); U.nhay(0);
      }
      function ve() {
        chot = false; var de = x.ve({ type: 'tf', chu: q.chu, text: q.text, doan: q.doan, img: q.img, tables: q.tables, items: [] }, undefined, false), F = g.Render.chu(q, q.items[y].t);
        x.cau.innerHTML = '<div class="bb-de">' + de + '</div><div class="bb-san"><div class="bb-the" id="the" tabindex="-1"><small>' + (q.items.length > 1 ? 'Ý ' + 'abcd'.charAt(y) : 'Đáp án này đúng hay sai?') + '</small><p>' + F + '</p><span class="bb-dau sai" aria-hidden="true">Sai</span><span class="bb-dau dung" aria-hidden="true">Đúng</span></div></div>' +
          '<div class="bb-nut"><button type="button" class="btn sai" data-bb="0">Sai</button><button type="button" class="btn dung" data-bb="1">Đúng</button></div><p class="bb-y">' + q.items.map(function (_, i) { return '<i class="' + (tl[i] === undefined ? (i === y ? 'nay' : '') : tl[i] === q.items[i].a ? 'ok' : 'bad') + '"></i>'; }).join('') + '</p>';
        keo($('#the'));
      }
      function tra(v) {
        if (chot || !x.dang) return; chot = true; var it = q.items[y], ok = v === it.a, the = $('#the'); tl[y] = v; tong++; if (ok) { dung++; lien++; } else lien = 0;
        the.style.transform = ''; the.classList.add('lat', ok ? 'ok' : 'bad'); $('.bb-nut').hidden = true;
        x.tiep(ok, '<b>' + (ok ? (lien > 3 ? 'Bắt trúng ' + lien + ' ý liền' : 'Bắt trúng') : 'Dính bẫy') + '.</b> Ý này ' + (it.a ? 'đúng' : 'sai') + '.' + (it.explain ? '<div>' + g.Render.chu(q, it.explain) + '</div>' : ''), function () { if (++y < q.items.length) ve(); else xongVu(); });
      }
      function xongVu() {
        var n = q.items.filter(function (it, i) { return it.a === tl[i]; }).length, het = n === q.items.length, d = q.mot ? (het ? 0.5 : 0) : C.TF_SCORE[n]; diem += d;
        x.ghi(q, het, tl); if (q.mot) { return vuMoi(); }
        x.cau.innerHTML = '<div class="bb-ket"><p>Đúng ' + n + '/4 ý</p><ol class="bb-thang">' + [1, 2, 3, 4].map(function (i) { return '<li class="' + (i === n ? 'nay' : '') + '"><b>' + C.fmt(C.TF_SCORE[i]) + '</b><small>' + i + ' ý</small></li>'; }).join('') + '</ol></div>';
        x.tiep(het, '<b>Được ' + C.fmt(d) + ' điểm</b>' + (n === 3 ? ' Trật một ý, mất nửa điểm.' : ''), vuMoi, vu === VU ? 'Xem kết quả' : 'Câu tiếp');
      }
      // Kéo thẻ sang hai bên; kéo chưa đủ xa thì thẻ về chỗ cũ
      function keo(el) {
        var x0 = null, dx = 0;
        el.onpointerdown = function (e) { if (chot) return; x0 = e.clientX; dx = 0; el.setPointerCapture(e.pointerId); el.classList.add('keo'); };
        el.onpointermove = function (e) { if (x0 === null) return; dx = e.clientX - x0; el.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 24 + 'deg)'; el.classList.toggle('phai', dx > 60); el.classList.toggle('trai', dx < -60); };
        el.onpointerup = el.onpointercancel = function (e) { if (x0 === null) return; x0 = null; el.classList.remove('keo', 'phai', 'trai'); if (e.type === 'pointerup' && Math.abs(dx) > 90) tra(dx > 0); else el.style.transform = ''; };
      }
      x.cau.onclick = function (e) { var b = e.target.closest('[data-bb]'); if (b) tra(b.getAttribute('data-bb') === '1'); };
      x.phim = function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); tra(e.key === 'ArrowRight'); } };
      vuMoi();
    }
  });
})(window);
