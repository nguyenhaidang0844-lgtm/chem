/* Đề 29 · Đề kiểm tra học kì I – Hóa học 12, 45 phút (đề thứ hai trong file đề tham khảo 2026–2027). Đề gốc không có đáp án: đáp án và lời giải là tự giải. */
(function (g) {
  'use strict';
  var E = g.Chem.Exams;
  function mc(t, o, a, e, x) { var q = { text: t, options: o, answer: a, explain: e }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function tf(t, arr, x) { var q = { text: t, items: arr.map(function (r) { return { t: r[0], a: r[1], explain: r[2] }; }) }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function sh(t, a, e, tol, x) { var q = { text: t, answer: a, explain: e, tol: tol !== undefined ? tol : 0.01 }; if (x) for (var k in x) q[k] = x[k]; return q; }
  var IMG = 'img/ck1/';

  E.part('de29', 'mcq', [
    mc('X là một loại ester có trong thành phần của nước hoa, giúp lưu lại mùi hương trên da lâu hơn. Thủy phân X (có công thức C4H8O2) thu được ethyl alcohol. Tên gọi của X là', ['ethyl propionate.', 'methyl acetate.', 'methyl propionate.', 'ethyl acetate.'], 3,
      'X thủy phân tạo C2H5OH nên có dạng RCOOC2H5. X có 4 carbon nên gốc acid có 2 carbon: X là CH3COOC2H5 (ethyl acetate).\nCH3COOC2H5 + H2O ⇌ CH3COOH + C2H5OH (H^{+}, t°).\nMethyl propionate cũng có công thức C4H8O2 nhưng thủy phân tạo methyl alcohol; ethyl propionate là C5H10O2, methyl acetate là C3H6O2.'),
    mc('Thành phần của xà phòng bao gồm muối của acid béo với kim loại X và các chất phụ gia. Kim loại X có thể là', ['sodium.', 'potassium.', 'calcium.', 'sodium hoặc potassium.'], 3,
      'Xà phòng là hỗn hợp muối sodium hoặc potassium của acid béo và các chất phụ gia. Muối calcium của acid béo không tan trong nước nên không dùng làm xà phòng.', { fixed: true }),
    mc('Công thức cấu tạo dạng mạch hở của glucose là', ['CH2OH(CHOH)4CHO.', 'CH2OH(CHOH)3COCH2OH.', '[C6H7O2(OH)3]n.', 'CH2OH(CHOH)4CH2OH.'], 0,
      'Glucose mạch hở có 5 nhóm –OH và 1 nhóm –CHO: CH2OH[CHOH]4CHO.\nCH2OH(CHOH)3COCH2OH là fructose, [C6H7O2(OH)3]n là cellulose, CH2OH(CHOH)4CH2OH là sorbitol.'),
    mc('Carbohydrate nào sau đây thuộc loại disaccharide?', ['Saccharose.', 'Cellulose.', 'Fructose.', 'Glucose.'], 0,
      'Saccharose gồm 1 đơn vị glucose và 1 đơn vị fructose nên là disaccharide. Glucose, fructose là monosaccharide; cellulose là polysaccharide.'),
    mc('Amine nào sau đây tồn tại ở trạng thái lỏng trong điều kiện thường?', ['Aniline.', 'Dimethylamine.', 'Trimethylamine.', 'Ethylamine.'], 0,
      'Methylamine, dimethylamine, trimethylamine và ethylamine là chất khí ở điều kiện thường, mùi khai. Aniline là chất lỏng, ít tan trong nước.'),
    mc('Dạng ion chủ yếu nào của amino acid có trong môi trường acid mạnh (pH thấp)?', ['H2N–CH2–COO^{–}.', 'H3N^{+}–CH2–COO^{–}.', 'CH3–CH(NH3^{+})–COO^{–}.', 'CH3–CH(NH3^{+})–COOH.'], 3,
      'Ở pH thấp, nhóm –COO^{–} nhận H^{+} thành –COOH, nhóm amino ở dạng –NH3^{+}, nên amino acid tồn tại chủ yếu ở dạng cation: CH3–CH(NH3^{+})–COOH.\nDạng có cả –NH3^{+} và –COO^{–} là ion lưỡng cực; dạng H2N–CH2–COO^{–} là anion, chiếm ưu thế ở pH cao.'),
    mc('Protein là cơ sở tạo nên sự sống vì có trong thành phần chính của nhân tế bào và nguyên sinh chất. Protein cũng là hợp phần chủ yếu trong thức ăn của con người. Trong phân tử protein, các gốc α-amino acid được gắn với nhau bằng liên kết', ['glycoside.', 'peptide.', 'amide.', 'hydrogen.'], 1,
      'Liên kết –CO–NH– giữa hai đơn vị α-amino acid được gọi là liên kết peptide. Về bản chất nó là một liên kết amide, nhưng tên gọi dành riêng cho liên kết giữa các α-amino acid là liên kết peptide.'),
    mc('Protein có một số tính chất đặc trưng được thể hiện qua một số thí nghiệm. Mô tả nào sau đây không đúng?', ['Đun nóng dung dịch lòng trắng trứng thấy hiện tượng đông tụ lại, tách ra khỏi dung dịch.', 'Trộn lẫn lòng trắng trứng, dung dịch NaOH và một ít CuSO4 thấy xuất hiện màu đỏ gạch đặc trưng.', 'Nhỏ vài giọt nitric acid đặc vào dung dịch lòng trắng trứng thấy kết tủa màu vàng.', 'Đốt cháy một mẫu lòng trắng trứng thấy xuất hiện mùi khét như mùi tóc cháy.'], 1,
      'Protein tác dụng với Cu(OH)2 trong môi trường kiềm (phản ứng biuret) tạo hợp chất màu tím đặc trưng, không phải màu đỏ gạch. Màu đỏ gạch là màu của Cu2O, tạo ra khi Cu(OH)2 oxi hóa nhóm aldehyde (ví dụ glucose) khi đun nóng.\n(Đề gốc thiếu câu hỏi; phần “Mô tả nào sau đây không đúng?” được thêm vào, vì chỉ có một mô tả sai.)'),
    mc('Polymer nào sau đây không có tính dẻo?', ['Poly(vinyl chloride).', 'Poly(methyl methacrylate).', 'Polyacrylonitrile.', 'Polyethylene.'], 2,
      'Polyacrylonitrile (PAN) dùng để kéo sợi, sản xuất tơ nitron (olon). PVC, PMMA và PE đều là polymer dùng làm chất dẻo.'),
    mc('Polymer nào sau đây là tơ tự nhiên?', ['Bông.', 'Polyethylene.', 'Cao su buna.', 'Keo epoxy.'], 0,
      'Bông (thành phần chính là cellulose) là tơ tự nhiên. Polyethylene là chất dẻo, cao su buna là cao su tổng hợp, keo epoxy là keo dán tổng hợp.'),
    mc('Polymer nào sau đây là thành phần chính của thủy tinh hữu cơ?', ['Poly(vinyl chloride).', 'Poly(methyl methacrylate).', 'Polyacrylonitrile.', 'Polyethylene.'], 1,
      'Thủy tinh hữu cơ (plexiglas) là poly(methyl methacrylate) – PMMA, điều chế bằng phản ứng trùng hợp CH2=C(CH3)COOCH3; polymer này trong suốt, cho ánh sáng truyền qua tốt.'),
    mc('Thế điện cực chuẩn của kim loại nào sau đây lớn nhất?', ['Na.', 'Zn.', 'Cu.', 'Ag.'], 3,
      'E°(Na^{+}/Na) = –2,713 V < E°(Zn^{2+}/Zn) = –0,763 V < E°(Cu^{2+}/Cu) = +0,340 V < E°(Ag^{+}/Ag) = +0,799 V. Kim loại có tính khử càng yếu thì thế điện cực chuẩn càng lớn, nên Ag lớn nhất.'),
    mc('Thế điện cực chuẩn của Zn^{2+}/Zn bằng –0,76 V. Ý nào sau đây là đúng?', ['Zn có tính oxi hóa mạnh hơn H^{+}.', 'Zn có tính khử yếu hơn H2.', 'Zn có tính khử mạnh hơn H2.', 'Zn không phản ứng với dung dịch HCl.'], 2,
      'E°(Zn^{2+}/Zn) = –0,76 V < E°(2H^{+}/H2) = 0 V nên Zn có tính khử mạnh hơn H2 và H^{+} có tính oxi hóa mạnh hơn Zn^{2+}. Do đó Zn khử được H^{+}: Zn + 2HCl → ZnCl2 + H2↑.'),
    mc('Pin Galvani hoạt động dựa trên nguyên tắc nào sau đây?', ['Phản ứng oxi hóa – khử xảy ra giữa hai điện cực.', 'Phản ứng kết tủa xảy ra giữa hai dung dịch.', 'Phản ứng phân hủy điện phân.', 'Phản ứng trao đổi ion trong dung dịch.'], 0,
      'Trong pin Galvani, sự oxi hóa xảy ra ở anode (cực âm), sự khử xảy ra ở cathode (cực dương); electron đi qua dây dẫn tạo thành dòng điện. Năng lượng của phản ứng oxi hóa – khử tự diễn biến được chuyển thành điện năng.'),
    mc('Cho biết sức điện động chuẩn của pin Cu–Ag là 0,459 V; thế điện cực chuẩn của cặp Cu^{2+}/Cu là +0,340 V, của cặp Fe^{2+}/Fe là –0,440 V. Sức điện động chuẩn của pin Fe–Ag là', ['0,581 V.', '1,239 V.', '0,262 V.', '1,658 V.'], 1,
      'Pin Cu–Ag: E°pin = E°(Ag^{+}/Ag) – E°(Cu^{2+}/Cu) → E°(Ag^{+}/Ag) = 0,459 + 0,340 = 0,799 V.\nPin Fe–Ag: E°pin = E°(Ag^{+}/Ag) – E°(Fe^{2+}/Fe) = 0,799 – (–0,440) = 1,239 V.'),
    mc('Điện phân dung dịch CuSO4 0,1 M với các điện cực trơ. Các quá trình có thể xảy ra tại cathode như sau:\n(1) Cu^{2+}(aq) + 2e → Cu(s)\n(2) 2H2O(l) + 2e → H2(g) + 2OH^{–}(aq)\n(3) 2H^{+}(aq) + 2e → H2(g)\nThứ tự các quá trình điện phân tại cathode là', ['(1), (3), (2).', '(1), (2), (3).', '(2), (1), (3).', '(3), (2), (1).'], 0,
      'Ở cathode, chất có tính oxi hóa mạnh hơn bị khử trước: Cu^{2+} > H^{+} > H2O.\nCu^{2+} (E° = +0,340 V) bị khử trước, tiếp theo là H^{+} (sinh ra ở anode: 2H2O → O2 + 4H^{+} + 4e), cuối cùng là H2O. Thứ tự: (1), (3), (2).', { fixed: true }),
    mc('Cho các nhận xét sau đây:\n(a) Trong phản ứng với H2 (xúc tác Ni, t°), glucose đóng vai trò là chất oxi hóa.\n(b) Tơ nylon-6,6 còn được gọi là polypeptide.\n(c) Đốt cháy ester no, mạch hở luôn thu được số mol CO2 bằng số mol H2O.\n(d) Chất béo còn được dùng trong sản xuất một số thực phẩm như mì sợi, đồ hộp.\n(e) Trong phân tử các α-amino acid chỉ có 1 nhóm amino.\n(g) Tất cả các peptide đều có khả năng tham gia phản ứng thủy phân.\nSố nhận xét đúng là', ['2.', '3.', '4.', '5.'], 1,
      '(a) Đúng: H2 là chất khử, glucose bị khử thành sorbitol nên là chất oxi hóa.\n(b) Sai: nylon-6,6 là polyamide nhưng không tạo từ các α-amino acid nên không phải polypeptide.\n(c) Sai: chỉ đúng với ester no, đơn chức, mạch hở (CnH2nO2); ester no đa chức cho số mol CO2 lớn hơn số mol H2O.\n(d) Đúng.\n(e) Sai: ví dụ lysine có 2 nhóm –NH2.\n(g) Đúng: liên kết peptide bị thủy phân trong môi trường acid, kiềm hoặc nhờ enzyme.\nCó 3 nhận xét đúng: (a), (d), (g).'),
    mc('Một lượng lớn acetic acid được sử dụng để sản xuất vinyl acetate (dùng sản xuất keo dán, chất kết dính trong sản xuất giấy) và cellulose acetate (sản xuất tơ, phim ảnh). Acetic acid được tổng hợp từ nguồn khí than (giá thành rẻ) theo các phản ứng hóa học sau:\n(a) CO + 2H2 → CH3OH (t°, xt)\n(b) CH3OH + CO → CH3COOH (t°, xt)\nGiả thiết hiệu suất phản ứng (a) và (b) đều đạt 80%. Để sản xuất 2000 lít CH3COOH (D = 1,05 g/mL) cần thể tích khí CO và khí H2 (đkc) lần lượt là (làm tròn đến hàng đơn vị)', ['2169 m³ và 2169 m³.', '2450 m³ và 2450 m³.', '1960 m³ và 1960 m³.', '2440 m³ và 2711 m³.'], 3,
      'm(CH3COOH) = 2000 × 1,05 = 2100 kg → n = 2100 : 60 = 35 kmol.\nPhản ứng (b), H = 80%: n(CH3OH) = n(CO ở b) = 35 : 0,8 = 43,75 kmol.\nPhản ứng (a), H = 80%: n(CO ở a) = 43,75 : 0,8 = 54,6875 kmol; n(H2) = 2 × 54,6875 = 109,375 kmol.\nTổng n(CO) = 43,75 + 54,6875 = 98,4375 kmol.\nV(CO) = 98,4375 × 24,79 ≈ 2440 m³; V(H2) = 109,375 × 24,79 ≈ 2711 m³.\n(Phương án này trong đề gốc in là “2711 m³ và 2169 m³”; không phương án nào của đề gốc khớp với dữ kiện nên đã được sửa lại.)', { fixed: true })
  ]);

  E.part('de29', 'tf', [
    tf('Năm 1839, Charles Goodyear đã được cấp bằng sáng chế cho phát minh về quy trình hóa học để chế tạo ra cao su lưu hóa – một loại cao su có cấu trúc đặc biệt, bền cơ học, chịu được sự ma sát, va chạm, đàn hồi tốt và có thể đúc được. Những phát biểu dưới đây đúng hay sai về cao su lưu hóa?', [
      ['Cao su lưu hóa còn có tên gọi là cao su buna-S.', false, 'Cao su buna-S là sản phẩm đồng trùng hợp buta-1,3-diene với styrene. Cao su lưu hóa là cao su đã được đun nóng với sulfur để tạo cầu nối giữa các mạch.'],
      ['Bản chất của việc lưu hóa cao su là tạo ra cầu nối disulfide –S–S– giữa các mạch cao su.', true, 'Khi đun nóng cao su với sulfur, các cầu nối disulfide –S–S– hình thành và nối các mạch polymer với nhau.'],
      ['Cao su lưu hóa có cấu trúc mạch phân nhánh.', false, 'Các cầu nối –S–S– nối các mạch thành mạng không gian, không phải mạch phân nhánh.'],
      ['Cao su lưu hóa bền hơn và chịu nhiệt tốt hơn cao su chưa lưu hóa.', true, 'Nhờ cấu trúc mạng không gian, cao su lưu hóa đàn hồi tốt hơn, bền cơ học hơn, chịu nhiệt tốt hơn và khó tan trong dung môi hữu cơ hơn.']
    ]),
    tf('Mỗi phát biểu sau đây về amine, amino acid và protein là đúng hay sai?', [
      ['Dung dịch ethylamine trong nước làm quỳ tím chuyển màu xanh.', true, 'C2H5NH2 + H2O ⇌ C2H5NH3^{+} + OH^{–}: dung dịch có tính base nên làm quỳ tím hóa xanh.'],
      ['Khi nhỏ dung dịch aniline vào ống nghiệm đựng dung dịch nitrous acid ở nhiệt độ thấp (khoảng 5 °C), thấy có bọt khí không màu sủi lên.', false, 'Ở 0 – 5 °C, aniline tác dụng với nitrous acid (có HCl) tạo muối diazonium tan trong nước: C6H5NH2 + HNO2 + HCl → [C6H5N2]^{+}Cl^{–} + 2H2O, không có khí. Alkylamine bậc một mới giải phóng N2 ở nhiệt độ thường.'],
      ['H2N–(CH2)4–CH(NH2)–COOH có tên gọi là lysine.', true, 'Đây là 2,6-diaminohexanoic acid, tên thông thường là lysine (Lys).'],
      ['Albumin, hemoglobin tan trong nước tạo thành dung dịch keo.', true, 'Albumin và hemoglobin là các protein hình cầu, tan được trong nước tạo dung dịch keo. Protein hình sợi như keratin, collagen thì không tan.']
    ]),
    tf('Một số tính chất liên quan đến hoạt động của pin Galvani và thế điện cực:', [
      ['Pin điện hóa hoạt động nhờ phản ứng oxi hóa – khử giữa hai điện cực.', true, 'Sự oxi hóa xảy ra ở anode, sự khử xảy ra ở cathode; electron di chuyển qua dây dẫn tạo ra dòng điện.'],
      ['Dòng điện sinh ra từ pin Galvani là do sự dịch chuyển của electron từ cực dương sang cực âm.', false, 'Ở mạch ngoài, electron di chuyển từ cực âm (anode) sang cực dương (cathode). Chiều quy ước của dòng điện thì ngược lại, từ cực dương sang cực âm.'],
      ['Kim loại có thế điện cực âm hơn sẽ là cực âm khi ghép thành pin.', true, 'Kim loại có thế điện cực nhỏ hơn có tính khử mạnh hơn, dễ nhường electron hơn nên đóng vai trò cực âm (anode).'],
      ['Khi pin hoạt động, khối lượng cực âm giảm do kim loại bị oxi hóa thành ion vào dung dịch.', true, 'Ở cực âm: M → M^{n+} + ne, kim loại tan dần vào dung dịch nên khối lượng điện cực giảm, ví dụ điện cực Zn trong pin Zn – Cu.']
    ]),
    tf('Cho thí nghiệm điện phân dung dịch CuSO4 với điện cực bằng than chì (graphite), điện cực và bình điện phân bố trí như hình vẽ, đến khi bắt đầu có khí thoát ra ở cả hai điện cực thì kết thúc quá trình điện phân. Cho các nhận định sau, nhận định nào đúng, nhận định nào sai?', [
      ['Trên cathode xảy ra quá trình khử Cu^{2+}, trên điện cực đó có kim loại màu đỏ bám vào.', true, 'Cathode (cực âm): Cu^{2+} + 2e → Cu, đồng màu đỏ bám vào điện cực.'],
      ['Khi ở anode thu được 6,4 gam Cu thì ở cathode thoát ra 2,49 L khí (đkc).', false, 'Cu bám ở cathode, còn khí O2 thoát ra ở anode, nên phát biểu nói ngược hai điện cực. Thể tích khí cũng sai: n(Cu) = 6,4 : 64 = 0,1 mol → n(e) = 0,2 mol → n(O2) = 0,2 : 4 = 0,05 mol → V = 0,05 × 24,79 ≈ 1,24 L.'],
      ['Dung dịch thu được sau điện phân cho kim loại magnesium vào thì có khí thoát ra.', true, '2CuSO4 + 2H2O → 2Cu + O2 + 2H2SO4. Dung dịch sau điện phân chứa H2SO4: Mg + H2SO4 → MgSO4 + H2↑.'],
      ['Nếu thay dung dịch CuSO4 bằng dung dịch Na2SO4 thì hiện tượng xảy ra tương tự.', false, 'Na^{+} không bị khử trong dung dịch. Điện phân dung dịch Na2SO4 thực chất là điện phân nước: cathode thoát khí H2, anode thoát khí O2, không có kim loại bám vào cathode.']
    ], { img: { src: IMG + 'de29-dien-phan-cuso4.png', alt: 'Bình điện phân chữ U chứa dung dịch CuSO4, điện cực graphite: cathode nối cực âm, anode nối cực dương' } })
  ]);

  E.part('de29', 'short', [
    sh('Cho các chất: CH3[CH2]14COOK, CH3[CH2]10CH2OSO3Na, C2H5OSO3Na, CH3[CH2]16COOK, CH3[CH2]11C6H4COONa, CH3[CH2]11C6H4SO3Na. Có bao nhiêu chất là chất giặt rửa tổng hợp?', 2,
      'Chất giặt rửa tổng hợp thường là muối sodium alkylsulfate R–OSO3Na hoặc alkylbenzenesulfonate R–C6H4–SO3Na, với R là gốc hydrocarbon mạch dài.\n• CH3[CH2]10CH2OSO3Na và CH3[CH2]11C6H4SO3Na: đúng.\n• CH3[CH2]14COOK và CH3[CH2]16COOK là xà phòng.\n• C2H5OSO3Na có gốc hydrocarbon quá ngắn, không có tác dụng giặt rửa.\n• CH3[CH2]11C6H4COONa là muối carboxylate, không thuộc hai loại trên.\nĐáp số: 2. (Đề gốc in nhóm cuối của chất thứ năm là “CO3Na”, đã sửa thành COONa.)'),
    sh('Cho các tính chất: là polysaccharide (1), không tan trong nước lạnh (2), có vị ngọt (3), thủy phân tạo thành glucose (4), thủy phân tạo thành fructose (5), tác dụng với iodine tạo màu xanh tím (6), dùng để sản xuất ethyl alcohol (7). Có mấy tính chất không đúng với tinh bột?', 2,
      'Tinh bột là polysaccharide, không tan trong nước lạnh, thủy phân hoàn toàn tạo glucose, tạo màu xanh tím với iodine và được dùng để sản xuất ethyl alcohol: (1), (2), (4), (6), (7) đúng.\nTinh bột không có vị ngọt và không tạo fructose khi thủy phân: (3), (5) sai. Đáp số: 2.'),
    sh('Một nonapeptide được sản sinh từ huyết thanh trong máu, có thể bị thủy phân hoàn toàn trong môi trường acid để tạo ra 3 phân tử Pro, 2 phân tử Arg, 2 phân tử Phe, 1 phân tử Ser và 1 phân tử Gly. Xử lí bằng enzyme chymotrypsin tạo ra pentapeptide Arg-Pro-Pro-Gly-Phe, tripeptide Ser-Pro-Phe và Arg. Phân tích nhóm đầu và nhóm cuối của peptide cho thấy các amino acid đều giống nhau. Cho biết mắt xích Ser ở vị trí thứ mấy trong chuỗi nonapeptide (tính từ đầu N sang đầu C).', 6,
      'Amino acid đầu N và đầu C giống nhau; chỉ có Arg vừa đứng đầu pentapeptide vừa tồn tại tự do sau khi cắt nên cả hai đầu đều là Arg.\nVậy pentapeptide Arg-Pro-Pro-Gly-Phe ở đầu N, Arg ở đầu C, tripeptide Ser-Pro-Phe ở giữa:\nArg-Pro-Pro-Gly-Phe-Ser-Pro-Phe-Arg (bradykinin).\nSer ở vị trí thứ 6. Đáp số: 6.'),
    sh('Cho các chất sau: NaOH, HCl, C2H5OH, NaCl, KOH. Có bao nhiêu chất tác dụng được với glycine (ở điều kiện thích hợp)?', 4,
      'Glycine H2NCH2COOH có tính lưỡng tính và có phản ứng ester hóa:\n• Với NaOH, KOH: tạo muối H2NCH2COONa, H2NCH2COOK.\n• Với HCl: tạo ClH3NCH2COOH.\n• Với C2H5OH (có HCl khí): tạo ester ethyl của glycine.\nNaCl không phản ứng. Đáp số: 4.'),
    sh('Cho các polymer sau: nylon-6,6, cellulose triacetate, poly(methyl methacrylate), poly(vinyl chloride), polystyrene. Có bao nhiêu polymer được điều chế bằng phương pháp trùng hợp?', 3,
      'Poly(methyl methacrylate), poly(vinyl chloride) và polystyrene được điều chế bằng phản ứng trùng hợp các monomer có liên kết C=C.\nNylon-6,6 được điều chế bằng phản ứng trùng ngưng hexamethylenediamine với adipic acid; cellulose triacetate được điều chế từ cellulose và acetic anhydride. Đáp số: 3.'),
    sh('Cho thế điện cực chuẩn của các cặp oxi hóa – khử của kim loại như sau:\n(1) E°(X^{+}/X) = +0,80 V.\n(2) E°(Y^{2+}/Y) = +0,34 V.\n(3) E°(Z^{+}/Z) = –2,71 V.\n(4) E°(T^{+}/T) = –2,92 V.\nKim loại có tính khử mạnh nhất là kim loại trong cặp oxi hóa – khử nào? (Điền số thứ tự của cặp)', 4,
      'Thế điện cực chuẩn càng nhỏ thì dạng khử (kim loại) có tính khử càng mạnh.\n–2,92 < –2,71 < +0,34 < +0,80 nên T có tính khử mạnh nhất, ứng với cặp (4). Đáp số: 4.')
  ]);
})(window);
