/* Sinh học 12: khai báo cho trang môn và phòng chơi. Dữ liệu: js/sinh/exams.js (2 đề cuối kì của trường), js/sinh/di-truyen.js (3 đề chương 1). */
(function (g) {
  'use strict';
  var C = g.Chem, K = g.Kho;
  // Câu của hai đề cuối kì thuộc bài nào: m = trắc nghiệm, t = đúng/sai, s = trả lời ngắn, theo thứ tự câu
  var BAI = {
    si1: { m: 'dna gene dieuhoa dieuhoa dotbien congnghe congnghe dotbien congnghe nst nst menden menden tuongtac menden tuongtac menden menden', t: 'dieuhoa congnghe tuongtac menden', s: 'ma dieuhoa menden nst congnghe menden' },
    si2: { m: 'gene gene ma dna dna ma dotbien dotbien congnghe congnghe menden menden nst nst nst tuongtac tuongtac tuongtac', t: 'tuongtac dieuhoa dotbien menden', s: 'dotbien dieuhoa menden nst menden menden' }
  };
  var CHUONG = [
    { id: 'pt', ten: 'Di truyền phân tử', bai: [{ id: 'dna', ten: 'DNA và tái bản' }, { id: 'gene', ten: 'Gene, phiên mã, RNA' }, { id: 'ma', ten: 'Mã di truyền, dịch mã' }, { id: 'dieuhoa', ten: 'Điều hòa biểu hiện gene' }] },
    { id: 'db', ten: 'Đột biến và công nghệ gene', bai: [{ id: 'dotbien', ten: 'Đột biến gene' }, { id: 'congnghe', ten: 'Công nghệ gene' }] },
    { id: 'nst', ten: 'Nhiễm sắc thể', bai: [{ id: 'nst', ten: 'Nhiễm sắc thể' }] },
    { id: 'ql', ten: 'Quy luật di truyền', bai: [{ id: 'menden', ten: 'Quy luật Mendel' }, { id: 'tuongtac', ten: 'Tương tác gene' }] }];
  function chuong(b) { return CHUONG.filter(function (c) { return c.bai.some(function (x) { return x.id === b; }); })[0].id; }
  var DT = { dt1: 'dna', dt2: 'gene', dt3: 'ma' };
  K.khai({
    id: 'sinh', ten: 'Sinh học 12', ngan: 'Sinh 12', pham: 'Học kì I', khung: { mcq: 18, tf: 4, short: 6 }, phut: 45,
    nguonDap: 'Hai đề cuối kì theo đáp án của trường, lời giải soạn thêm.',
    on: { ten: 'Lý thuyết', moTa: 'Di truyền phân tử với 6 mô phỏng: lắp DNA, chạc sao chép, cắt nối exon, dịch mã…', link: 'di-truyen-phan-tu.html' },
    chuong: CHUONG,
    cau: K.tuDe(/^(si|dt)\d$/, function (x) {
      var b = DT[x.de] || BAI[x.de][x.id.split('.')[1].charAt(0)].split(' ')[x.so - 1];
      return { bai: b, ch: chuong(b), nhan: x.de.slice(0, 2) === 'si' ? 'Đề cuối kì ' + x.de.slice(2) : 'Đề chương 1, số ' + x.de.slice(2), chu: DT[x.de] ? 'thuong' : undefined };
    }),
    nhomDe: [{ id: 'ck', ten: 'Cuối học kì I', moTa: 'Hai đề của THPT chuyên Lê Quý Đôn, có đáp án của trường.' }, { id: 'dt', ten: 'Chương 1. Di truyền phân tử' }],
    de: C.Exams.list().filter(function (e) { return /^(si|dt)\d$/.test(e.id); }).map(function (e) {
      var ck = e.id.slice(0, 2) === 'si', p = e.title.split(' · '); return { id: e.id, ten: (ck ? 'Đề cuối kì ' : 'Đề chương 1, số ') + e.id.slice(2), phu: p[1], moTa: e.desc, nhom: ck ? 'ck' : 'dt', phut: e.minutes };
    }),
    // Tỉ lệ lấy trung bình của hai đề cuối kì
    maTran: {
      mcq: [['c:pt', 5], [['b:dotbien'], 2], [['b:congnghe'], 2], ['c:nst', 3], ['c:ql', 6]],
      tf: [['b:dieuhoa', 1], ['c:db', 1], ['c:ql', 2]],
      short: [['c:pt', 2], ['c:db', 1], ['c:nst', 1], ['c:ql', 2]] },
    lichSuCu: [{ khoa: 'sinh12.history.v1', doi: function (h) { return { ma: h.id, ten: h.title, kieu: 'de', che: h.mode, diem: h.total, thang: 10, giay: h.used || 0, luc: g.Luu.luc(h.date) }; } }]
  });
})(window);
