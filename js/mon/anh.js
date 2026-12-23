/* Tiếng Anh 12: khai báo cho trang môn và phòng chơi. Câu tự kiểm tra ở js/on/anh-data.js (tự soạn), thẻ ôn ở tieng-anh-on-nhanh.html. */
(function (g) {
  'use strict';
  var K = g.Kho, D = g.ONNHANH, cau = [];
  var UNIT = [{ id: 'u1', ten: 'Unit 1' }, { id: 'u2', ten: 'Unit 2' }, { id: 'u3', ten: 'Unit 3' }, { id: 'u4', ten: 'Unit 4' }, { id: 'u5', ten: 'Unit 5' }];
  var DANG = [{ id: 'd6', ten: 'Điền quảng cáo, thông báo' }, { id: 'd7', ten: 'Sắp xếp, hoàn thành câu' }, { id: 'd8', ten: 'Đọc hiểu' }, { id: 'd9', ten: 'Phát âm, trọng âm' }];
  // Đoạn văn của ba câu đọc hiểu, giống trong tieng-anh-on-nhanh.html
  var DOAN = 'More and more people are leaving the countryside for big cities, hoping to find better-paid jobs. However, city life is not always as easy as they expect. Housing is expensive, so many newcomers have to live in small rooms far from their workplaces. <b>They</b> also spend hours in traffic every day. To <b>ease</b> these problems, some cities are building affordable flats near metro lines, which allows workers to get to work quickly and cheaply.';
  UNIT.concat(DANG).forEach(function (b) {
    D[b.id].forEach(function (q, i) {
      var o = { text: q.text, options: q.options, answer: q.correct, explain: q.explain }; if (b.id === 'd8') o.doan = DOAN;
      cau.push({ id: 'anh.' + b.id + '-' + (i + 1), loai: 'mcq', goc: o, bai: b.id, ch: b.id.charAt(0) === 'u' ? 'unit' : 'dang', nhan: b.ten });
    });
  });
  K.khai({
    id: 'anh', ten: 'Tiếng Anh 12', ngan: 'Anh 12', pham: 'Học kì I', chu: 'thuong', khung: { mcq: 10 }, phut: 15, khongDe: true, tenChuong: 'Chọn theo', caChuong: 'Tất cả',
    gioiThieu: 'Học kì I, Unit 1 – 5 sách Global Success',
    nguonDap: 'Câu tự kiểm tra là tự soạn, không lấy từ sách hay đề của trường.',
    on: { link: 'tieng-anh-on-nhanh.html', moTa: 'Từ hay gặp, ngữ pháp viết thành công thức, cách làm từng dạng câu. Có bản PDF để in.' },
    chuong: [{ id: 'unit', ten: 'Theo unit', bai: UNIT }, { id: 'dang', ten: 'Theo dạng đề', bai: DANG }],
    moTaPhan: '34 câu tự kiểm tra theo unit hoặc theo dạng đề. Biết đáp án ngay sau mỗi câu.',
    moTaChoi: 'Ghép 81 từ và cụm từ với nghĩa, leo tháp, bắt bài, đấu đôi.',
    cau: cau
  });
})(window);
