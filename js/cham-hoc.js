/* Bảng Top 5 chăm học ở trang chính. Chưa có dữ liệu hoặc không tải được thì ẩn cả mục. */
(function (g, doc) {
  'use strict';
  var B = g.Backend, sec = doc.getElementById('cham-hoc'), box = doc.getElementById('cham-hoc-box');
  if (!B || !B.enabled || !B.studyBoard || !sec) return;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function gio(s) { var m = Math.floor(s / 60), h = Math.floor(m / 60); return h ? h + ' giờ ' + (m % 60) + ' phút' : m ? m + ' phút' : 'dưới 1 phút'; }
  function render(u) {
    // Gửi giờ còn chờ của mình trước để bảng có số mới nhất
    g.ChemStudy.flush().then(function () { return B.studyBoard(5); }).then(function (rows) {
      sec.hidden = !rows.length;
      box.innerHTML = '<div class="tablewrap"><table class="rank"><thead><tr><th>#</th><th>Biệt danh</th><th>Thời gian học</th></tr></thead><tbody>' +
        rows.map(function (r, i) { return '<tr' + (u && u.uid === r.uid ? ' class="me"' : '') + '><td>' + (i + 1) + '</td><td>' + esc(r.name) + '</td><td><b>' + gio(r.sec) + '</b></td></tr>'; }).join('') + '</tbody></table></div>';
    }).catch(function () { sec.hidden = true; });
  }
  B.onChange(function (u) { if (u) render(u); });
})(window, document);
