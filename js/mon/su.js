/* Lịch sử 12: khai báo cho trang môn và phòng chơi. Câu và đáp án của trường ở js/su/data.js. */
(function (g) {
  'use strict';
  var K = g.Kho, D = g.SU12;
  K.khai({
    id: 'su', ten: 'Lịch sử 12', ngan: 'Sử 12', pham: 'Học kì I', chu: 'thuong', khung: { mcq: 24, tf: 4 }, phut: 50, tenChuong: 'Chuyên đề',
    nguonDap: 'Đáp án theo đề cương của trường, phần giải thích soạn thêm.',
    on: { moTa: 'Các mốc cần nhớ của từng chuyên đề, xem lại nhanh trước khi làm bài.', nho: [{ ds: D.notes }] },
    chuong: [{ id: 'cd1', ten: 'Thế giới sau 1945' }, { id: 'cd2', ten: 'ASEAN' }, { id: 'cd3', ten: 'Cách mạng tháng Tám, chống Pháp' }, { id: 'cd4', ten: 'Chống Mỹ, bảo vệ Tổ quốc' }, { id: 'cd5', ten: 'Đổi mới' }],
    moTaPhan: 'Chọn chuyên đề, chọn trắc nghiệm hoặc đúng/sai. Biết đáp án ngay sau mỗi câu.',
    cau: D.bank.map(function (q, i) { return { id: 'su.m' + (i + 1), loai: 'mcq', goc: q, ch: q.cd, nhan: 'Đề cương I.' + q.n }; })
      .concat(D.tf.map(function (q, i) { return { id: 'su.t' + (i + 1), loai: 'tf', goc: q, ch: q.cd, nhan: 'Đề cương II.' + (i + 1) }; })),
    maTran: { mcq: [['c:cd1', 7], ['c:cd2', 3], ['c:cd3', 6], ['c:cd4', 6], ['c:cd5', 2]], tf: [[['c:cd1', 'c:cd2'], 1], ['c:cd3', 2], ['c:cd4', 1]] },
    moTaThu: '24 trắc nghiệm và 4 đúng/sai bốc theo tỉ lệ chuyên đề, mỗi lần một đề khác',
    moTaDe: 'Đề thử bốc ngẫu nhiên và đề hardcore đủ 56 câu. Có tính giờ, có điểm.',
    lichSuCu: [{ khoa: 'su12.history.v1', doi: function (h) { return { ma: h.hard ? 'hard' : 'thu', ten: h.hard ? 'Hardcore' : 'Đề thử', kieu: h.hard ? 'hard' : 'thu', che: 'thi', diem: h.total, thang: 10, giay: 0, luc: g.Luu.luc(h.date) }; } }]
  });
})(window);
