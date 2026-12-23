/* Hóa học 12: khai báo cho trang môn và phòng chơi. Câu nằm ở js/exams/*.js, mục nhỏ của Phần 4 ở js/exams/topics-ck1.js. */
(function (g) {
  'use strict';
  var C = g.Chem, K = g.Kho, T = C.Topics;
  // Đề giữa kì (Đề 14 – 19) trộn ba chương nên phải ghi từng câu thuộc chương nào: 14m5 = Đề 14, trắc nghiệm câu 5; t = đúng/sai; s = trả lời ngắn
  var GK = {
    1: '14m1 14m3 14m5 14m7 14m8 14m9 14m11 14m13 14m17 14t1 14t3 14s1 14s2 14s6 15m1 15m2 15m5 15m8 15m16 15t1 15s5 16m1 16m2 16m14 16m16 16t1 16s4 16s6 17m1 17m2 17m4 17m5 17m7 17m12 17m13 17m14 17m17 17t1 17t2 17t4 17s1 17s2 17s4 17s6 18m1 18m7 18m10 18m11 18m17 18t3 18t4 18s2 18s6 19m4 19m5 19t1 19t2 19s3',
    2: '14m2 14m4 14m6 14m10 14m12 14m14 14m15 14m16 14m18 14t2 14t4 14s3 14s4 14s5 15m3 15m4 15m6 15m7 15m14 15m15 15m18 15t2 15t3 15s1 15s3 15s6 16m3 16m4 16m5 16m6 16m7 16m17 16t2 16s1 16s2 16s5 17m3 17m6 17m9 17m11 17m15 17m16 17m18 17t3 17s5 18m2 18m6 18m8 18m12 18m13 18t1 18s1 18s3 18s4 19m1 19m3 19m6 19m11 19m18 19s2 19s4 19s5',
    3: '15m9 15m10 15m11 15m12 15m13 15m17 15t4 15s2 15s4 16m8 16m9 16m10 16m11 16m12 16m13 16m15 16m18 16t3 16t4 16s3 17m8 17m10 17s3 18m3 18m4 18m5 18m9 18m14 18m15 18m16 18m18 18t2 18s5 19m2 19m7 19m8 19m9 19m10 19m12 19m13 19m14 19m15 19m16 19m17 19t3 19t4 19s1 19s6'
  };
  // Đề theo bài của chương 1, 2 thuộc trọn một mục nhỏ
  var DE_BAI = { de1: 'ester', de2: 'ester', de3: 'xaphong', de8: 'duong', de9: 'duong', de10: 'tinhbot' };
  var bai = {}, ch = {};
  T.list.forEach(function (t) { if (!t.gom) t.q.forEach(function (c) { bai[c] = t.id; ch[c] = t.chap.replace(/\D/g, ''); }); });
  Object.keys(GK).forEach(function (c) { GK[c].split(' ').forEach(function (x) { ch[x] = c; }); });
  var CHUONG = [['1', 'Ester – Lipid'], ['2', 'Carbohydrate'], ['3', 'Amine – Protein'], ['4', 'Polymer'], ['5', 'Pin điện, điện phân']];

  K.khai({
    id: 'hoa', ten: 'Hóa học 12', ngan: 'Hóa 12', pham: 'Học kì I', khung: { mcq: 18, tf: 4, short: 6 }, phut: 40, xepHang: true,
    nguonDap: 'Lời giải do hệ thống và người soạn viết, chỗ nào khác thầy cô thì theo thầy cô.',
    on: { ten: 'Lý thuyết', moTa: 'Ba chương đầu có mô phỏng, thêm sổ mẹo cho cả năm chương.', muc: [
      { ten: 'Chương 1. Ester – Lipid', moTa: '3 bài, 4 mô phỏng, 40 câu tự kiểm tra', link: 'ester-lipid.html' },
      { ten: 'Chương 2. Carbohydrate', moTa: '4 bài, 3 mô phỏng, 52 câu tự kiểm tra', link: 'carbohydrate.html' },
      { ten: 'Chương 3. Amine', moTa: '1 bài, 4 mô phỏng, 29 câu tự kiểm tra', link: 'amine.html' },
      { ten: 'Sổ mẹo 5 chương', moTa: '116 mẹo nhớ và 32 cách làm của trò Săn quái', link: 'hoa-san-quai.html#so-meo' }] },
    chuong: CHUONG.map(function (x) { return { id: x[0], ngan: 'Chương ' + x[0], ten: x[1], bai: T.list.filter(function (t) { return !t.gom && t.chap === 'Chương ' + x[0]; }).map(function (t) { return { id: t.id, ten: t.name }; }) }; }),
    cau: K.tuDe(/^de\d+$/, function (x) {
      var so = x.de.slice(2), c = so + x.id.split('.')[1], n = +so;
      return { nhan: 'Đề ' + so, bai: bai[c] || DE_BAI[x.de], ch: ch[c] || (n <= 6 ? '1' : n <= 12 ? '2' : undefined) };
    }),
    nhomDe: [
      { id: 4, ngan: 'Cuối kì I', ten: 'Ôn tập cuối kì I', moTa: 'Đề cuối kì của các trường, đủ 5 chương.' },
      { id: 3, ngan: 'Giữa kì I', ten: 'Ôn tập giữa kì I', moTa: 'Ester – Lipid, Carbohydrate, Amine – Amino acid – Peptide.' },
      { id: 2, ngan: 'Chương 2', ten: 'Chương 2. Carbohydrate' },
      { id: 1, ngan: 'Chương 1', ten: 'Chương 1. Ester – Lipid', moTa: 'Câu tính toán đổi số mỗi lần làm.' }],
    de: C.Exams.list().filter(function (e) { return /^de\d+$/.test(e.id); }).map(function (e) {
      var p = e.title.split(' · '); return { id: e.id, ten: p[0], phu: p.slice(1).join(' · '), moTa: e.desc, nhom: e.section, tron: e.blend };
    }),
    thu: 'de28', moTaThu: 'Đề 28: bốc ngẫu nhiên 28 câu từ các đề cuối kì, mỗi lần một đề khác',
    moTaChoi: 'Săn quái Hóa và năm trò nữa, dùng chính câu của các đề này.',
    lichSuCu: [{ khoa: 'chem12.history.v1', doi: function (h) { return { ma: h.id, ten: h.title, kieu: 'de', che: h.mode, diem: h.total, thang: 10, giay: h.used || 0, luc: g.Luu.luc(h.date) }; } }]
  });
})(window);
