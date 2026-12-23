/* Danh sách môn và file dữ liệu của từng môn. Trang môn, phòng chơi và kiểm thử đều đọc từ đây.
   Thêm môn: thêm một mục vào DS và viết js/mon/<id>.js (xem js/chung/README.md). */
(function (g) {
  'use strict';
  function day(tu, den, truoc) { var o = []; for (var i = tu; i <= den; i++) o.push(truoc + i + '.js'); return o; }
  var DS = [
    { id: 'hoa', ten: 'Hóa học 12', trang: 'hoa.html', file: ['js/calc1.js', 'js/calc2.js', 'js/exams/meta.js'].concat(day(1, 6, 'js/exams/de'), day(8, 12, 'js/exams/de'), day(14, 19, 'js/exams/de'), day(21, 27, 'js/exams/de'), ['js/exams/de29.js', 'js/exams/topics-ck1.js']),
      choi: ['js/hoa/loi.js', 'js/hoa/bai-1.js', 'js/hoa/bai-2.js', 'js/hoa/bai-3.js', 'js/hoa/bai-4.js'] }, // choi: file chỉ phòng chơi cần
    { id: 'ly', ten: 'Vật lý 12', trang: 'vat-ly.html', file: ['js/ly/dc-data.js', 'js/ly/de-on.js', 'js/ly/exams/meta.js'].concat(day(1, 20, 'js/ly/exams/ly')) },
    { id: 'sinh', ten: 'Sinh học 12', trang: 'sinh.html', file: ['js/sinh/exams.js', 'js/sinh/di-truyen.js'] },
    { id: 'su', ten: 'Lịch sử 12', trang: 'lich-su.html', file: ['js/su/data.js'] },
    { id: 'dia', ten: 'Địa lí 12', trang: 'dia-li.html', file: ['js/dia/data.js'] },
    { id: 'gdqp', ten: 'GDQP – AN 12', trang: 'gdqp.html', file: ['js/gdqp/data.js'] },
    { id: 'cn', ten: 'Công nghệ 10 – 12', trang: 'cong-nghe.html', file: ['js/cn/books.js', 'js/cn/manifest.js', 'js/cn/cn-core.js'] },
    { id: 'anh', ten: 'Tiếng Anh 12', trang: 'tieng-anh.html', file: ['js/on/anh-data.js'] },
    { id: 'qa', ten: 'Quiz của Quỳnh Anh', trang: 'quynh-anh.html', rieng: true, file: ['js/qa/data.js', 'js/qa/dia.js'] }
  ];
  var da = {}, dang = {};
  function lay(id) { return DS.filter(function (x) { return x.id === id; })[0]; }
  // Số phiên bản lấy từ chính thẻ <script src="js/chung/ds.js?v=…">, để file dữ liệu cũng đổi theo khi tăng số
  var sc = g.document && g.document.currentScript, V = sc && /\?v=\w+/.exec(sc.src) ? /\?v=\w+/.exec(sc.src)[0] : '';
  function tai(f) {
    return da[f] || (da[f] = new Promise(function (xong, loi) {
      var s = g.document.createElement('script'); s.src = f + V; s.async = false; // async = false: tải song song nhưng chạy đúng thứ tự
      s.onload = function () { xong(); }; s.onerror = function () { delete da[f]; s.remove(); loi(new Error(f)); };
      g.document.body.appendChild(s);
    }));
  }
  function nap(id) {
    var d = lay(id); if (!d) return Promise.reject(new Error(id));
    return dang[id] || (dang[id] = Promise.all(d.file.concat('js/mon/' + id + '.js').map(tai)).then(function () { return g.Kho.mon(id); }, function (e) { delete dang[id]; throw e; }));
  }
  g.MON = { ds: DS, lay: lay, tai: tai, nap: nap };
})(window);
