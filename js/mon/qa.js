/* Quiz của Quỳnh Anh (quynh-anh.html): Lịch sử ở js/qa/data.js (phương án đầu luôn là đáp án đúng nên lúc hiện phải xáo), Địa lí ở js/qa/dia.js. */
(function (g) {
  'use strict';
  var K = g.Kho, S = g.QA, D = g.QADIA, esc = g.Khung.esc;
  S.bank.concat(D.mcqThem).forEach(function (q) { q.answer = 0; q.luonXao = true; });
  function dia(ds, loai, dau, nhan) { return ds.map(function (q, i) { return { id: 'qa.' + dau + (i + 1), loai: loai, goc: q.goc || q, ch: loai === 'mcq' && q.src ? 'dia' : 'dang', bai: q.bai, nhan: nhan ? nhan + q.src : 'Địa lí' }; }); }
  K.khai({
    id: 'qa', ten: 'Quiz của Quỳnh Anh', ngan: 'Quỳnh Anh', pham: 'Lịch sử và Địa lí 12, học kì I', chu: 'thuong', khung: { mcq: 20, tf: 4, short: 6 }, phut: 25, khongDe: true, tenChuong: 'Phần', tenBai: 'Bài', caChuong: 'Tất cả',
    gioiThieu: 'Lịch sử và Địa lí học kì I. Chọn là biết đúng sai ngay, câu nào sai được giữ lại để làm đến khi đúng.',
    nguonDap: 'Lịch sử theo đề cương học kì I. Địa lí: 40 câu và đáp án theo file trắc nghiệm 12A12, các dạng bài và giải thích soạn thêm.',
    on: {
      ten: 'Ôn nhanh Địa lí', moTa: 'Chọn biểu đồ, cách nhận xét, công thức tính.',
      ve: function () { return '<div class="nho">' + D.hinh.map(function (h) { return '<article><h3>' + esc(h.ten) + '</h3><img src="' + h.src + '" alt="' + esc(h.alt) + '" width="640" height="370" style="display:block;width:100%;height:auto;margin-bottom:8px"><p>' + esc(h.vi) + '</p></article>'; }).join('') + '</div>'; },
      nho: [{ ds: D.nho }]
    },
    chuong: [
      { id: 'su', ten: 'Lịch sử', bai: Object.keys(S.sets).map(function (k) { return { id: k, ten: S.sets[k].name }; }) },
      { id: 'dia', ten: 'Địa lí: trắc nghiệm 12A12', bai: [{ id: 'b8', ten: 'Lao động, việc làm' }, { id: 'b9', ten: 'Đô thị hóa' }, { id: 'b11', ten: 'Chuyển dịch cơ cấu kinh tế' }, { id: 'b12', ten: 'Nông nghiệp' }, { id: 'b13', ten: 'Lâm nghiệp, thủy sản' }] },
      { id: 'dang', ten: 'Địa lí: các dạng bài', bai: [{ id: 'ds', ten: 'Đúng/sai: chuyển dịch cơ cấu' }, { id: 'tl', ten: 'Tính tỉ lệ dân thành thị' }, { id: 'ns', ten: 'Tính năng suất lúa' }, { id: 'bd', ten: 'Chọn biểu đồ' }, { id: 'nx', ten: 'Nhận xét bảng' }] }],
    moTaPhan: 'Chọn Lịch sử hoặc Địa lí, rồi chọn bài và dạng câu.',
    // Mã qa.m1, qa.m2… của Lịch sử giữ nguyên để không mất danh sách câu sai đã lưu
    cau: S.bank.map(function (q, i) { return { id: 'qa.m' + (i + 1), loai: 'mcq', goc: q, ch: 'su', bai: q.s, nhan: 'Đề cương Sử ' + (q.src.charAt(0) === 'B' ? 'phần B, câu ' + q.src.slice(1) : 'câu ' + q.src) }; })
      .concat(dia(D.mcq, 'mcq', 'dm', 'Địa 12A12, câu '), dia(D.mcqThem, 'mcq', 'dn'), dia(D.tf, 'tf', 'dt'), dia(D.short, 'short', 'ds')),
    // Trang cũ nhớ câu sai theo nội dung câu; câu tự sinh số thì theo 'dia.<loại>.<thứ tự>'
    saiCu: function (doc) {
      var l = doc('qa.wrong.v1', []); if (!Array.isArray(l)) return [];
      function tim(ds, dau, loai) { return ds.map(function (q, i) { return l.indexOf(q.text || 'dia.' + loai + '.' + i) >= 0 ? 'qa.' + dau + (i + 1) : ''; }); }
      return tim(S.bank, 'm', 'mcq').concat(tim(D.mcq, 'dm', 'mcq'), tim(D.mcqThem, 'dn', 'mcq'), tim(D.tf, 'dt', 'tf'), tim(D.short, 'ds', 'short')).filter(Boolean);
    }
  });
})(window);
