/* Khai báo danh sách đề. Thêm đề mới: define() ở đây + tạo file js/exams/deN.js + thêm <script> vào hoa.html
   Mỗi đợt upload đề là một phần mới: gọi E.section({...}) trước các define() của đợt đó. */
(function (g) {
  'use strict';
  var E = g.Chem.Exams, chap = 'Chương 1. Ester – Lipid';
  // theory: trang lý thuyết của phần (hiện ở mục "Lý thuyết" trên trang chủ môn Hóa và link "Ôn lý thuyết" của phần)
  E.section({ id: 1, title: 'Phần 1 · Ester – Lipid', desc: 'Ester, chất béo, xà phòng và chất giặt rửa · Đề 1 – 7.',
    theory: { href: 'ester-lipid.html', chap: 'Chương 1', name: 'Ester – Lipid', meta: '3 bài · 4 mô phỏng · 40 câu hỏi',
      desc: 'Ester, chất béo, xà phòng và chất giặt rửa: khái niệm, danh pháp, đồng phân, tính chất, điều chế, ứng dụng. Có ghi nhớ, bẫy hay gặp, bài tập kèm đáp án.' } });
  E.define({ id: 'de1', chapter: chap, title: 'Đề 1 · Ester', desc: 'Khái niệm, danh pháp, đồng phân, tính chất, thủy phân và điều chế ester.' });
  E.define({ id: 'de2', chapter: chap, title: 'Đề 2 · Lipid – Chất béo', desc: 'Chất béo, acid béo, phản ứng thủy phân và hydrogen hóa, tính toán khối lượng muối.' });
  E.define({ id: 'de3', chapter: chap, title: 'Đề 3 · Xà phòng và chất giặt rửa', desc: 'Cấu tạo, tính chất giặt rửa, sản xuất xà phòng, nước cứng, thí nghiệm xà phòng hóa.' });
  E.define({ id: 'de4', chapter: chap, title: 'Đề 4 · Tổng hợp chương 1 (số 1)', desc: 'Đề tổng hợp Ester – Lipid – Xà phòng, độ khó trung bình.' });
  E.define({ id: 'de5', chapter: chap, title: 'Đề 5 · Tổng hợp chương 1 (số 2)', desc: 'Đề tổng hợp có câu đọc hiểu thí nghiệm và bài toán vận dụng.' });
  E.define({ id: 'de6', chapter: chap, title: 'Đề 6 · Vận dụng cao', desc: 'Đề nâng cao: đồng phân, hỗn hợp, bảo toàn khối lượng, biện luận công thức.' });
  // Đề trộn: mỗi mã đề bốc ngẫu nhiên 28 câu từ kho câu của Đề 1–6
  E.define({ id: 'de7', chapter: 'Tổng hợp · Đề 1 – 6', title: 'Đề 7 · Trộn tổng hợp', desc: 'Mỗi mã đề là một đề khác: 28 câu bốc ngẫu nhiên từ Đề 1 – 6 (ester, chất béo, xà phòng), câu tính toán vẫn đổi số.', blend: ['de1', 'de2', 'de3', 'de4', 'de5', 'de6'], mix: true });

  var chap2 = 'Chương 2. Carbohydrate';
  E.section({ id: 2, title: 'Phần 2 · Carbohydrate', desc: 'Glucose, fructose, saccharose, maltose, tinh bột, cellulose · Đề 8 – 13.',
    theory: { href: 'carbohydrate.html', chap: 'Chương 2', name: 'Carbohydrate', meta: '4 bài · 3 mô phỏng · 52 câu hỏi',
      desc: 'Glucose, fructose, saccharose, maltose, tinh bột, cellulose: cấu tạo mạch hở và mạch vòng, tính chất, bảng nhận biết, công thức tính nhanh, bài tập kèm lời giải.' } });
  E.define({ id: 'de8', chapter: chap2, title: 'Đề 8 · Glucose và Fructose', desc: 'Khái niệm, phân loại carbohydrate; cấu tạo, tính chất của glucose và fructose; tráng bạc, lên men.' });
  E.define({ id: 'de9', chapter: chap2, title: 'Đề 9 · Saccharose và Maltose', desc: 'Cấu tạo disaccharide, –OH hemiacetal, phản ứng với Cu(OH)2, thủy phân và hiệu suất thủy phân.' });
  E.define({ id: 'de10', chapter: chap2, title: 'Đề 10 · Tinh bột và Cellulose', desc: 'Amylose, amylopectin, cellulose; phản ứng màu iodine, thủy phân, cellulose trinitrate, lên men rượu.' });
  E.define({ id: 'de11', chapter: chap2, title: 'Đề 11 · Ôn tập chương 2 (số 1)', desc: 'Đề tổng hợp Carbohydrate: nhận biết, đếm phát biểu đúng, dạng mạch vòng của glucose, bài toán tráng bạc.' });
  E.define({ id: 'de12', chapter: chap2, title: 'Đề 12 · Ôn tập chương 2 (số 2)', desc: 'Đề tổng hợp Carbohydrate: cấu tạo fructose, saccharose, tinh bột – cellulose, bài toán lên men.' });
  // Đề trộn chương 2: mỗi mã đề bốc ngẫu nhiên 28 câu từ kho câu của Đề 8–12
  E.define({ id: 'de13', chapter: 'Tổng hợp · Đề 8 – 12', title: 'Đề 13 · Trộn chương 2', desc: 'Mỗi mã đề là một đề khác: 28 câu bốc ngẫu nhiên từ Đề 8 – 12 (glucose, fructose, saccharose, maltose, tinh bột, cellulose).', blend: ['de8', 'de9', 'de10', 'de11', 'de12'], mix: true });
  var chap3 = 'Ôn tập giữa kì I';
  E.section({ id: 3, title: 'Phần 3 · Ôn tập giữa kì I', desc: 'Đề giữa học kì I của nhiều trường: Ester – Lipid, Carbohydrate, Amine – Amino acid – Peptide · Đề 14 – 20, có hướng dẫn giải chi tiết từng câu.',
    theory: { href: 'amine.html', chap: 'Chương 3', name: 'Amine', meta: '1 bài · 4 mô phỏng · 29 câu hỏi',
      desc: 'Bậc amine, đồng phân, danh pháp, tính base và so sánh lực base, phản ứng với nitrous acid, aniline với nước bromine, bảng nhận biết, công thức tính nhanh, bài tập kèm lời giải.' } });
  E.define({ id: 'de14', chapter: chap3, title: 'Đề 14 · Đề số 52', desc: 'Chỉ gồm Ester – Lipid và Carbohydrate: nhận biết, đếm phát biểu, thí nghiệm thủy phân ethyl acetate và Cu(OH)2 với saccharose.' });
  E.define({ id: 'de15', chapter: chap3, title: 'Đề 15 · Phú Yên', desc: 'Công thức mạch vòng α-glucose, đồ thị ester hóa, thí nghiệm xà phòng hóa và tráng bạc, cellulose nitrate, EPA/DHA, quang hợp.' });
  E.define({ id: 'de16', chapter: chap3, title: 'Đề 16 · Bắc Giang', desc: 'Có thêm amine, amino acid, peptide: điện di, pI, xác định peptide, chất giặt rửa tổng hợp, rỉ đường lên men.' });
  E.define({ id: 'de17', chapter: chap3, title: 'Đề 17 · Đề tổng hợp (mã 101)', desc: 'Bài toán chất béo, hỗn hợp ester, sơ đồ chuyển hóa; amine, tráng gương, thí nghiệm Cu(OH)2 với glucose.' });
  E.define({ id: 'de18', chapter: chap3, title: 'Đề 18 · Hòa Bình', desc: 'Có đáp án gốc: điểm đẳng điện, polyamide, ghép peptide, xăng E5, sơ đồ ester – alcohol – acid.' });
  E.define({ id: 'de19', chapter: chap3, title: 'Đề 19 · Chuyên Lê Quý Đôn', desc: 'Đề chuyên (Bà Rịa – Vũng Tàu): amino acid, peptide, chỉ số xà phòng hóa, đồng phân amino acid, lên men giấm.' });
  // Đề trộn giữa kì: mỗi mã đề bốc ngẫu nhiên 28 câu từ kho câu của Đề 14–19
  E.define({ id: 'de20', chapter: 'Tổng hợp · Đề 14 – 19', title: 'Đề 20 · Trộn giữa kì', desc: 'Mỗi mã đề là một đề khác: 28 câu bốc ngẫu nhiên từ Đề 14 – 19 (ester, carbohydrate, amine, amino acid, peptide).', blend: ['de14', 'de15', 'de16', 'de17', 'de18', 'de19'], mix: true });

  var chap4 = 'Ôn tập cuối kì I';
  E.section({ id: 4, title: 'Phần 4 · Ôn tập cuối kì I', desc: 'Đề cuối học kì I của nhiều trường, đủ 5 chương: Ester – Lipid, Carbohydrate, Amine – Amino acid – Peptide – Protein, Polymer, Pin điện và điện phân · Đề 21 – 29, có hướng dẫn giải chi tiết từng câu.' });
  E.define({ id: 'de21', chapter: chap4, title: 'Đề 21 · Đề tham khảo số 6 (mã 666)', desc: 'Polymer LDPE, PET, caprolactam; đồ thị hoạt tính enzyme; pin Galvani Zn – Cu, thế điện cực chuẩn, acquy; bài tripeptide C8H15N3O4.' });
  E.define({ id: 'de22', chapter: chap4, title: 'Đề 22 · Chuyên Lê Quý Đôn (mã 121)', desc: 'Thủy phân ester, amylopectin, glutamic acid và bột ngọt, lưu hóa cao su, composite, cơ chế giặt rửa, pin Zn – Cu và điện lượng.' });
  E.define({ id: 'de23', chapter: chap4, title: 'Đề 23 · Chuyên Lê Quý Đôn, TP.HCM (mã 1102)', desc: 'Thí nghiệm cellulose với nitric acid, kí hiệu tái chế PET, peptide, polymer, điện phân dung dịch NaCl, hiệu suất điều chế ethanol từ tinh bột.' });
  E.define({ id: 'de24', chapter: chap4, title: 'Đề 24 · Đề tham khảo cuối kì I (mã 121)', desc: 'Điều chế ester, chất giặt rửa tổng hợp, kí hiệu nhựa, cấu tạo peptide, cao su, pin Galvani; bài tráng bạc và hiệu suất ester hóa.' });
  E.define({ id: 'de25', chapter: chap4, title: 'Đề 25 · Đề ôn cuối kì I', desc: 'Mạch vòng α-fructose, quang hợp, tái sử dụng nhựa, aspirin, alliin; điện phân NaCl, thứ tự kim loại, bài methyl salicylate.' });
  E.define({ id: 'de26', chapter: chap4, title: 'Đề 26 · Chương 5 – Pin điện và điện phân (số 1)', desc: 'Pin Galvani, thế điện cực chuẩn, thứ tự điện phân ở cathode và anode, sức điện động, tính theo định luật Faraday.' });
  E.define({ id: 'de27', chapter: chap4, title: 'Đề 27 · Chương 5 – Pin điện và điện phân (số 2)', desc: 'Dãy điện hóa, so sánh tính oxi hóa – khử, điện phân nóng chảy và điện phân dung dịch, sức điện động chuẩn của pin.' });
  // Đề trộn cuối kì: mỗi mã đề bốc ngẫu nhiên 28 câu từ kho câu của Đề 21–27 và Đề 29
  E.define({ id: 'de28', chapter: 'Tổng hợp · Đề 21 – 27, 29', title: 'Đề 28 · Trộn cuối kì', desc: 'Mỗi mã đề là một đề khác: 28 câu bốc ngẫu nhiên từ Đề 21 – 27 và Đề 29 (đủ 5 chương: ester, carbohydrate, amine – peptide, polymer, pin điện – điện phân).', blend: ['de21', 'de22', 'de23', 'de24', 'de25', 'de26', 'de27', 'de29'], mix: true });
  E.define({ id: 'de29', chapter: chap4, title: 'Đề 29 · Đề kiểm tra học kì I (45 phút)', desc: 'Cao su lưu hóa, biuret, trình tự nonapeptide, thứ tự điện phân ở cathode, thí nghiệm điện phân CuSO4, tổng hợp acetic acid từ khí than. Đề gốc không có đáp án, lời giải là tự giải.' });
})(window);
