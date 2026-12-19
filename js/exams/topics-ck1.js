/* Phần 4 · Ôn tập cuối kì I chia theo mục nhỏ. Không chứa câu hỏi: chỉ trỏ tới câu của Đề 21 – 27 và 29, nên sửa câu ở file đề là mục nhỏ đổi theo.
   Mã câu: 22m5 = Đề 22, trắc nghiệm câu 5; t = đúng/sai; s = trả lời ngắn. Mỗi câu thuộc đúng một mục (kiểm bằng node tools/test-hoa-topics.js). */
(function (g) {
  'use strict';
  var T = [
    { id: 'ester', chap: 'Chương 1', name: 'Ester – Chất béo', desc: 'Danh pháp, thủy phân, điều chế ester; chất béo, hydrogen hóa dầu; bài hiệu suất, aspirin, methyl salicylate.',
      q: '21m1 21m3 22m1 23m2 24m1 24m2 24m3 24m4 25m1 25m12 25m17 29m1 29m17 29m18 22t1 25t1 22s1 23s3 24s6 25s5' },
    { id: 'xaphong', chap: 'Chương 1', name: 'Xà phòng và chất giặt rửa', desc: 'Thành phần, đầu ưa nước – đuôi kị nước, nước cứng, chất giặt rửa tổng hợp, bài tính khối lượng xà phòng.',
      q: '21m2 22m14 22m17 24m5 25m2 25m14 29m2 21s6 23s4 24s1 29s1' },
    { id: 'duong', chap: 'Chương 2', name: 'Glucose, fructose, saccharose, maltose', desc: 'Phân loại, mạch hở và mạch vòng, nhóm –OH hemiacetal, tráng bạc, thủy phân saccharose.',
      q: '21m5 22m3 22m4 22m7 23m1 23m4 24m6 24m7 25m3 25m13 25m18 29m3 29m4 21t2 24t2 24s5 25s2' },
    { id: 'tinhbot', chap: 'Chương 2', name: 'Tinh bột và cellulose', desc: 'Amylose, amylopectin, phản ứng với iodine, cellulose trinitrate, thủy phân và lên men có hiệu suất.',
      q: '21m17 22m15 22m18 24m8 25m4 22t2 23t1 25t2 22s2 23s5 29s2' },
    { id: 'amine', chap: 'Chương 3', name: 'Amine', desc: 'Bậc amine, đồng phân, tính base, aniline với nước bromine, trạng thái và tính tan.',
      q: '21m7 22m8 23m8 23m14 24m9 24m18 25m5 29m5 21s3 22s3 25s3' },
    { id: 'aminoacid', chap: 'Chương 3', name: 'Amino acid', desc: 'Cấu tạo, tính lưỡng tính, dạng ion theo pH và điện di, glutamic acid, lysine, alliin.',
      q: '22m5 23m10 24m10 25m6 29m6 22t3 24t3 25t3 24s2 29s4' },
    { id: 'peptide', chap: 'Chương 3', name: 'Peptide – Protein – Enzyme', desc: 'Liên kết peptide, phản ứng màu biuret, đông tụ, trình tự và thủy phân peptide, hoạt tính enzyme.',
      q: '21m6 22m6 22m16 23m11 23m13 23m16 23m17 24m11 24m12 25m7 29m7 29m8 21t1 23t2 24t1 29t2 21s5 22s4 23s1 23s6 24s4 25s6 29s3' },
    { id: 'polymer', chap: 'Chương 4', name: 'Đại cương về polymer', desc: 'Monomer và mắt xích, trùng hợp, trùng ngưng, phản ứng cắt – giữ – tăng mạch polymer.',
      q: '21m4 21m12 22m9 22m10 23m3 23m5 24m13 24m15 25m8 21s1 21s2 22s6 24s3 29s5' },
    { id: 'vatlieu', chap: 'Chương 4', name: 'Vật liệu polymer', desc: 'Chất dẻo và kí hiệu tái chế, tơ, cao su lưu hóa, composite, keo dán.',
      q: '21m8 21m13 21m14 21m15 22m11 22m12 22m13 23m9 23m15 23m18 24m14 24m16 25m9 29m9 29m10 29m11 21t4 23t3 24t4 29t1 23s2' },
    { id: 'thedc', chap: 'Chương 5', name: 'Thế điện cực và dãy điện hóa', desc: 'Cặp oxi hóa – khử, thế điện cực chuẩn, so sánh tính oxi hóa – khử, kim loại tác dụng với acid và muối.',
      q: '21m9 21m10 21m11 23m7 25m10 25m15 26m2 26m4 26m7 26m8 26m14 26m18 27m2 27m7 27m8 27m9 27m14 27m15 27m17 29m12 29m13 26t1 26t2 27t2 21s4 25s1 26s1 26s2 27s1 27s2 29s6' },
    { id: 'pin', chap: 'Chương 5', name: 'Pin Galvani và sức điện động', desc: 'Anode, cathode, quá trình ở mỗi điện cực, tính sức điện động chuẩn, suy thứ tự kim loại, acquy.',
      q: '21m16 21m18 22m2 23m6 23m12 24m17 26m1 26m16 27m1 27m3 27m13 27m16 29m14 29m15 21t3 22t4 25t4 26t3 27t1 27t3 29t3 22s5 26s4 26s5 27s4 27s5' },
    { id: 'dienphan', chap: 'Chương 5', name: 'Điện phân', desc: 'Thứ tự điện phân ở cathode và anode, điện phân nóng chảy và dung dịch, tinh chế đồng, bài tính lượng chất.',
      q: '25m11 25m16 26m3 26m5 26m6 26m9 26m10 26m11 26m12 26m13 26m17 27m4 27m5 27m6 27m10 27m11 27m12 27m18 29m16 23t4 26t4 27t4 29t4 26s3 26s6 27s3 27s6' }
  ];
  // Câu trùng hệt câu khác nên bỏ khỏi mục nhỏ: 25s4 = 21s1, 26m15 = 25m15
  var SKIP = '25s4 26m15'.split(' '), all = [];
  T.forEach(function (t) { t.q = t.q.split(' '); all = all.concat(t.q); });
  function kind(k) { return all.filter(function (id) { return id.indexOf(k) > 0; }); }
  T.push({ id: 'dungsai', chap: 'Phần II', name: 'Câu đúng/sai', desc: 'Toàn bộ câu đúng/sai của các đề cuối kì, mỗi câu 4 ý.', q: kind('t'), gom: true });
  T.push({ id: 'traloingan', chap: 'Phần III', name: 'Câu trả lời ngắn', desc: 'Toàn bộ câu điền số: đếm chất, sức điện động, hiệu suất, bài tính khối lượng.', q: kind('s'), gom: true });
  g.Chem.Topics = { section: 4, list: T, skip: SKIP };
})(window);
