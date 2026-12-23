/* Địa lí 12: khai báo cho trang môn và phòng chơi. Câu và đáp án của trường ở js/dia/data.js. */
(function (g) {
  'use strict';
  var K = g.Kho, D = g.DIA12, L = { mcq: 'm', tf: 't', short: 's' }, LA = { mcq: 'I', tf: 'II', short: 'III' }, cau = [];
  // Bài trả lời ngắn của đề cương không ghi chuyên đề, xếp theo nội dung câu hỏi
  var CD_NGAN = 'cd1 cd3 cd4 cd4 cd5 cd5 cd1 cd3 cd4 cd4 cd5 cd5 cd2 cd3 cd4 cd4 cd5 cd5'.split(' ');
  Object.keys(L).forEach(function (l) { D[l].forEach(function (q, i) { cau.push({ id: 'dia.' + L[l] + (i + 1), loai: l, goc: q, ch: q.cd || CD_NGAN[i], de: 'dc', nhan: 'Đề cương ' + LA[l] + '.' + q.n }); }); });
  K.khai({
    id: 'dia', ten: 'Địa lí 12', ngan: 'Địa 12', pham: 'Học kì I', chu: 'thuong', khung: { mcq: 18, tf: 4, short: 6 }, phut: 50, tenChuong: 'Chuyên đề',
    nguonDap: 'Đề và đáp án theo đề cương của trường, phần giải thích soạn thêm.',
    on: { moTa: 'Số liệu, công thức tính, cách chọn biểu đồ và bẫy hay gặp.', nho: [{ ds: D.notes }] },
    chuong: [{ id: 'cd1', ten: 'Vị trí địa lí' }, { id: 'cd2', ten: 'Thiên nhiên nhiệt đới ẩm' }, { id: 'cd3', ten: 'Tài nguyên, môi trường' }, { id: 'cd4', ten: 'Dân số, đô thị hóa' }, { id: 'cd5', ten: 'Kinh tế, nông – lâm – thủy sản' }],
    moTaPhan: 'Chọn chuyên đề, chọn dạng câu. Biết đáp án ngay sau mỗi câu.',
    cau: cau,
    nhomDe: [{ id: 'truong', ten: 'Đề cương của trường' }],
    de: [{ id: 'dc', ten: 'Đề cương', phu: 'Cuối học kì I', moTa: 'Đủ 81 câu theo đúng thứ tự đề cương: 54 trắc nghiệm, 9 đúng/sai, 18 trả lời ngắn.', nhom: 'truong', phut: 145 }],
    nguon: function () { return this.chuong.map(function (c) { return { pv: 'c:' + c.id, ten: c.ten }; }); },
    // Đề cương là 3 đề song song: câu k, k + bước, k + 2 × bước cùng dạng, nên mỗi dạng bốc một câu để đề thử không trùng dạng
    deThu: function (r, gap) {
      var da = gap ? gap([], 0) : {}, ids = [];
      function o(l, buoc) {
        var ra = []; for (var k = 1; k <= buoc; k++) { var ba = r.shuffle([0, 1, 2]).map(function (x) { return 'dia.' + L[l] + (k + x * buoc); }); ra.push(ba.filter(function (id) { return !da[id]; })[0] || ba[0]); }
        return ra;
      }
      var ds = o('tf', 3); ds.push(r.shuffle(D.tf.map(function (_, i) { return 'dia.t' + (i + 1); }).filter(function (id) { return ds.indexOf(id) < 0; }))[0]);
      ids = r.shuffle(o('mcq', 18)).concat(r.shuffle(ds), r.shuffle(o('short', 6)));
      return ids;
    },
    moTaThu: 'Mỗi dạng câu trong đề cương bốc một câu, mỗi lần một đề khác',
    moTaDe: 'Đề thử, cả đề cương theo thứ tự và đề hardcore. Có tính giờ, có điểm.',
    lichSuCu: [{ khoa: 'dia12.history.v1', doi: function (h) { return { ma: 'thu', ten: 'Đề thử', kieu: 'thu', che: 'thi', diem: h.total, thang: 10, giay: 0, luc: g.Luu.luc(h.date) }; } }]
  });
})(window);
