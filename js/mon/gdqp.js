/* GDQP – AN 12: khai báo cho trang môn và phòng chơi. Dữ liệu ở js/gdqp/data.js (đề cương không kèm đáp án nên đáp án là tự giải). */
(function (g) {
  'use strict';
  var K = g.Kho, D = g.GDQP;
  function dam(s) { return g.Khung.esc(s).replace(/\[\[/g, '<b>').replace(/\]\]/g, '</b>'); }
  K.khai({
    id: 'gdqp', ten: 'GDQP – AN 12', ngan: 'GDQP 12', pham: 'Học kì I', chu: 'thuong', khung: { mcq: 28, cloze: 2 }, phut: 35, thang: 7.5, giuTrong: 3, tenChuong: 'Bài',
    gioiThieu: 'Theo cấu trúc đề cương: 28 trắc nghiệm và 2 đoạn điền từ, 35 phút, 7,5 điểm (đề cương không nói phần điểm còn lại)',
    nguonDap: 'Đề cương không kèm đáp án; đáp án trên trang là tự giải, hãy đối chiếu với thầy cô.',
    on: { moTa: 'Khái niệm phải thuộc, cụm từ hay bị bỏ trống và nội dung liên hệ.' },
    chuong: [{ id: 'bai4', ngan: 'Bài 4', ten: 'Diễn biến hòa bình, bạo loạn lật đổ' }, { id: 'bai5', ngan: 'Bài 5', ten: 'LLVT địa phương' }, { id: 'lienhe', ngan: 'Liên hệ', ten: 'Phong trào, nhân vật, chiến dịch' }],
    moTaPhan: 'Chọn bài, chọn trắc nghiệm hoặc điền cụm từ. Biết đáp án ngay sau mỗi câu.',
    cau: D.bank.map(function (q, i) { return { id: 'gd.m' + (i + 1), loai: 'mcq', goc: q, ch: 'bai' + q.bai, nhan: 'Đề cương' }; })
      .concat(D.lienhe.map(function (q, i) { return { id: 'gd.l' + (i + 1), loai: 'mcq', goc: q, ch: 'lienhe', nhan: 'Liên hệ, tự soạn' }; }),
        D.cloze.map(function (q, i) { return { id: 'gd.c' + (i + 1), loai: 'cloze', goc: q, ch: /lực lượng vũ trang/.test(q.title) ? 'bai5' : 'bai4', nhan: 'Đề cương' }; })),
    maTran: { mcq: [['c:bai4', 12], ['c:bai5', 12], ['c:lienhe', 4]], cloze: [['', 2]] },
    moTaThu: '24 câu Bài 4, 5, 4 câu liên hệ và 2 đoạn điền từ, mỗi lần một đề khác',
    moTaDe: 'Đề thử theo cấu trúc đề cương và đề hardcore đủ mọi câu. Có tính giờ, có điểm.',
    sanSang: function () { this.on.nho = [{ ten: 'Khái niệm cần thuộc (in đậm là chỗ hay bị bỏ trống)', ds: D.cloze.map(function (c) { return { t: c.title, html: dam(c.text) }; }) }, { ten: 'Nội dung liên hệ (soạn thêm, đối chiếu với vở ghi)', ds: D.notes }]; },
    lichSuCu: [{ khoa: 'gdqp12.history.v1', doi: function (h) { return { ma: 'thu', ten: 'Đề thử', kieu: 'thu', che: 'thi', diem: h.total, thang: 7.5, giay: 0, luc: g.Luu.luc(h.date) }; } }]
  });
})(window);
