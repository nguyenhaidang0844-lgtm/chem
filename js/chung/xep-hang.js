/* Bảng xếp hạng (chỉ môn có M.xepHang; Firestore đang nhận đề Hóa de1 – de29).
   Tính cả bài tính giờ lẫn bài xem đáp án ngay, bài dưới 60 giây không tính. Bảng "Trung bình" là trung bình điểm cao nhất của các đề đã làm. */
(function (g) {
  'use strict';
  var C = g.Chem, U = g.Khung, B = g.Backend, $ = U.$, esc = U.esc, tab = 'total', M = null, cho = null, daGui = null;

  function me() { return B.user(); }
  function ve(el, m) {
    M = m; if (!el) return;
    el.innerHTML = '<label class="chon-de">Xem bảng <select id="rk-de"><option value="total">Trung bình các đề</option>' + m.de.map(function (d) { return '<option value="' + d.id + '">' + esc(d.ten + (d.phu ? ' · ' + d.phu : '')) + '</option>'; }).join('') + '</select></label><div id="rk-body"></div>';
    var s = $('#rk-de'); s.value = tab; s.onchange = function () { tab = s.value; bang(); };
    bang();
  }
  function bang() {
    var nay = tab, b = $('#rk-body'); if (!b) return; b.innerHTML = '<p class="nhat">Đang tải…</p>';
    B.board(nay).then(function (r) {
      b = $('#rk-body'); if (!b || nay !== tab) return;
      if (!r.length) { b.innerHTML = '<p class="nhat">Chưa có ai trên bảng này.</p>'; return; }
      b.innerHTML = '<div class="tablewrap"><table class="rank"><thead><tr><th>#</th><th>Biệt danh</th><th>Điểm</th><th>' + (nay === 'total' ? 'Số đề' : 'Thời gian') + '</th></tr></thead><tbody>' + r.map(function (x, i) {
        return '<tr' + (me() && x.uid === me().uid ? ' class="me"' : '') + '><td>' + (i + 1) + '</td><td>' + esc(x.name) + '</td><td><b>' + C.fmt(x.score) + '</b></td><td>' + (nay === 'total' ? x.n : U.mmss(x.time)) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
    }).catch(function () { b = $('#rk-body'); if (b) b.innerHTML = '<p class="nhat">Không tải được bảng xếp hạng. Kiểm tra mạng rồi thử lại.</p>'; });
  }

  // Gửi điểm vừa làm; trả về HTML chỗ báo kết quả gửi, chèn vào màn kết quả
  function nop(m, kq, S) {
    if (S.de.kieu !== 'de' || !kq.lam) return '';
    if (S.giay < 60) return '<p class="rankstatus">Bài làm dưới 1 phút nên không tính vào bảng xếp hạng.</p>';
    cho = { de: S.de.ma, diem: kq.diem, giay: Math.min(Math.floor(S.giay), 2400) }; setTimeout(gui, 0);
    return '<p class="rankstatus" id="rankstatus" role="status"></p>';
  }
  function bao(h) { var el = $('#rankstatus'); if (el) el.innerHTML = h; }
  function gui() {
    if (!cho || !B.enabled || !me() || !me().name) return;
    var p = cho; cho = null; bao('Đang lưu điểm lên bảng xếp hạng…');
    B.submit(p.de, p.diem, p.giay).then(function (r) {
      bao(r.saved ? (r.first ? 'Đã lưu điểm lên bảng xếp hạng.' : 'Kỷ lục mới của bạn, bảng xếp hạng đã cập nhật.') : 'Điểm cao nhất của bạn ở đề này vẫn là ' + C.fmt(r.best) + '.');
    }).catch(function () { cho = p; bao('Chưa lưu được điểm. <button type="button" class="link" id="rk-lai">Thử lại</button>'); var n = $('#rk-lai'); if (n) n.onclick = gui; });
  }
  // Mỗi lần đăng nhập, gửi điểm tốt nhất từng đề còn nằm trong lịch sử máy này
  function dongBo() {
    var u = me(); if (!M || !u || !u.name || daGui === u.uid) return; daGui = u.uid;
    var tot = {}, doi = false;
    g.Luu.mon(M).lichSu().forEach(function (h) {
      if (!M.de.some(function (d) { return d.id === h.ma; }) || typeof h.diem !== 'number' || !(h.giay >= 60)) return;
      var t = Math.min(Math.floor(h.giay), 2400), b = tot[h.ma]; if (!b || h.diem > b.diem || (h.diem === b.diem && t < b.giay)) tot[h.ma] = { diem: h.diem, giay: t };
    });
    Object.keys(tot).reduce(function (p, k) { return p.then(function () { return B.submit(k, tot[k].diem, tot[k].giay).then(function (r) { if (r.saved) doi = true; }, function () { /* lần đăng nhập sau thử lại */ }); }); }, Promise.resolve()).then(function () { if (doi) bang(); });
  }
  if (B && B.enabled) B.onChange(function () { dongBo(); gui(); });
  g.XepHang = { ve: function (el, m) { ve(el, m); dongBo(); }, nop: nop };
})(window);
