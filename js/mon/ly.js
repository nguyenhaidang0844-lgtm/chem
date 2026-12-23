/* Vật lý 12: khai báo cho trang môn và phòng chơi. Dữ liệu: js/ly/dc-data.js (đề cương của trường), js/ly/de-on.js (2 đề ôn), js/ly/exams (20 đề tự soạn). */
(function (g) {
  'use strict';
  var C = g.Chem, K = g.Kho, D = g.LY12DC, L = { mcq: 'm', tf: 't', short: 's' };
  function deCuong() {
    var o = []; Object.keys(L).forEach(function (l) { D[l].forEach(function (q, i) { o.push({ id: 'dc.' + L[l] + (i + 1), loai: l, goc: q, de: 'dc', so: i + 1, ch: String(q.ch), nhan: 'Đề cương' }); }); });
    return o;
  }
  K.khai({
    id: 'ly', ten: 'Vật lý 12', ngan: 'Lý 12', pham: 'Học kì I', khung: { mcq: 18, tf: 4, short: 6 }, phut: 45,
    nguonDap: 'Đề cương theo đáp án của trường; đề ôn và 20 đề tự soạn là tự giải, chỗ nào khác thầy cô thì theo thầy cô.',
    on: { link: 'vat-ly-on-nhanh.html', moTa: 'Tờ công thức, cách làm từng dạng, chỗ hay sai. Có bản PDF để in.' },
    chuong: [{ id: '1', ngan: 'Chương 1', ten: 'Vật lí nhiệt' }, { id: '2', ngan: 'Chương 2', ten: 'Khí lí tưởng' }],
    cau: deCuong().concat(K.tuDe(/^(ly|do)\d+$/, function (x) { return { ch: String(x.goc.ch), nhan: (x.de.slice(0, 2) === 'do' ? 'Đề ôn ' : 'Đề ') + x.de.slice(2) }; })),
    nhomDe: [
      { id: 'truong', ngan: 'Của trường, thầy cô', ten: 'Đề của trường và thầy cô' },
      { id: 'tu', ngan: '20 đề tự soạn', ten: '20 đề tự soạn', moTa: 'Theo cấu trúc đề kiểm tra học kì I, có bản Word để in. Không phải đề chính thức của trường.' }],
    de: [{ id: 'dc', ten: 'Đề cương', phu: 'Cuối học kì I', moTa: 'Đủ 47 câu theo đúng thứ tự đề cương: 30 trắc nghiệm, 7 đúng/sai, 10 trả lời ngắn.', nhom: 'truong', phut: 75 }].concat(
      C.Exams.list().filter(function (e) { return /^(do|ly)\d+$/.test(e.id); }).sort(function (a, b) { return (a.id < 'e' ? 0 : 1) - (b.id < 'e' ? 0 : 1); }).map(function (e) {
        var on = e.id.slice(0, 2) === 'do', so = e.id.slice(2);
        return { id: e.id, ten: (on ? 'Đề ôn số ' : 'Đề ') + so, phu: on ? 'Thầy cô phát' : e.title.split(' · ')[1], moTa: e.desc, nhom: on ? 'truong' : 'tu', phut: e.minutes, tai: e.docx };
      })),
    // Tỉ lệ chương theo ma trận đặc tả cuối kì I của trường, câu lấy từ đề cương
    thuTuDe: 'dc', maTran: { mcq: [['c:1', 8], ['c:2', 10]], tf: [['c:1', 3], ['c:2', 1]], short: [['c:1', 2], ['c:2', 4]] },
    moTaThu: 'Bốc từ đề cương theo ma trận của trường, mỗi lần một đề khác',
    lichSuCu: [
      { khoa: 'ly12.history.v1', doi: function (h) { return { ma: h.id === 'hard' ? 'hard' : h.id, ten: h.title, kieu: h.id === 'hard' ? 'hard' : 'de', che: h.mode, diem: h.total, thang: 10, giay: h.used || 0, luc: g.Luu.luc(h.date) }; } },
      { khoa: 'ly12dc.history.v1', doi: function (h) { return { ma: 'thu', ten: 'Đề thử', kieu: 'thu', che: 'thi', diem: h.total, thang: 10, giay: 0, luc: g.Luu.luc(h.date) }; } }]
  });
})(window);
