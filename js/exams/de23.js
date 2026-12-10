/* Đề 23 · Cuối kì 1 – Chuyên Lê Quý Đôn, TP.HCM, mã đề 1102 (Ester – Lipid, Carbohydrate, Amine – Amino acid – Peptide, Polymer, Pin điện – Điện phân) */
(function (g) {
  'use strict';
  var E = g.Chem.Exams;
  function mc(t, o, a, e, x) { var q = { text: t, options: o, answer: a, explain: e }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function tf(t, arr, x) { var q = { text: t, items: arr.map(function (r) { return { t: r[0], a: r[1], explain: r[2] }; }) }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function sh(t, a, e, tol, x) { var q = { text: t, answer: a, explain: e, tol: tol !== undefined ? tol : 0.01 }; if (x) for (var k in x) q[k] = x[k]; return q; }
  var IMG = 'img/ck1/';

  E.part('de23', 'mcq', [
    mc('Carbohydrate nào sau đây thuộc loại disaccharide?', ['Tinh bột.', 'Fructose.', 'Maltose.', 'Glucose.'], 2,
      'Disaccharide gồm 2 đơn vị monosaccharide liên kết với nhau: maltose (2 gốc glucose) và saccharose. Tinh bột là polysaccharide; fructose và glucose là monosaccharide.'),
    mc('Phát biểu nào sau đây sai về tính chất của ester và chất béo?', ['Ethyl formate có thể thủy phân trong môi trường acid.', 'Chất béo là triester của glycerol với acid béo.', 'Dầu thực vật thường chứa nhiều gốc acid béo không no.', 'Tristearin làm mất màu nước bromine ở điều kiện thường do chứa liên kết C=C.'], 3,
      'A đúng: HCOOC2H5 + H2O ⇌ HCOOH + C2H5OH (H+, t°).\nB đúng: chất béo là triester của glycerol với acid béo.\nC đúng: dầu thực vật (lỏng) chứa nhiều gốc acid béo không no như oleic, linoleic.\nD sai: tristearin (C17H35COO)3C3H5 chứa gốc stearic no, không có liên kết C=C nên không làm mất màu nước bromine.'),
    mc('Polymer là hợp chất có phân tử khối …..(1)….. do nhiều …..(2)….. liên kết với nhau tạo nên. Cụm từ thích hợp điền vào (1), (2) lần lượt là', ['(1) nhỏ, (2) mắt xích.', '(1) nhỏ, (2) đơn vị lớn.', '(1) lớn, (2) mắt xích.', '(1) lớn, (2) đơn vị lớn.'], 2,
      'Polymer là hợp chất có phân tử khối rất lớn do nhiều đơn vị nhỏ gọi là mắt xích liên kết với nhau tạo nên. Vậy (1) lớn, (2) mắt xích.', { fixed: true }),
    mc('Khi thủy phân hoàn toàn saccharose, hai monosaccharide thu được là', ['glucose và glucose.', 'glucose và fructose.', 'fructose và fructose.', 'glucose và maltose.'], 1,
      'C12H22O11 (saccharose) + H2O → C6H12O6 (glucose) + C6H12O6 (fructose) (H+, t° hoặc enzyme). (Thủy phân maltose mới cho 2 phân tử glucose.)'),
    mc('Khi thủy phân hoàn toàn cellulose trong môi trường acid thích hợp, phản ứng này thuộc loại phản ứng nào của polymer?', ['Giữ nguyên mạch polymer.', 'Tăng mạch polymer.', 'Trùng hợp.', 'Cắt mạch polymer.'], 3,
      '(C6H10O5)n + nH2O → nC6H12O6 (H+, t°). Liên kết β-1,4-glycoside giữa các mắt xích bị phá vỡ, polymer bị chia nhỏ thành monomer: đây là phản ứng cắt mạch polymer.'),
    mc('Trong pin Galvani đang hoạt động, quá trình oxi hóa xảy ra tại', ['cầu muối.', 'cathode.', 'anode.', 'dây dẫn.'], 2,
      'Trong pin Galvani, quá trình oxi hóa (nhường electron) xảy ra ở anode (cực âm), quá trình khử xảy ra ở cathode (cực dương). Cầu muối chỉ trung hòa điện tích dung dịch; dây dẫn chỉ truyền electron.'),
    mc('Cho E°(Mg^{2+}/Mg) = −2,37 V; E°(Zn^{2+}/Zn) = −0,76 V; E°(Cu^{2+}/Cu) = +0,34 V. Thứ tự giảm dần tính khử của các kim loại ở điều kiện chuẩn là', ['Cu > Zn > Mg.', 'Mg > Zn > Cu.', 'Zn > Mg > Cu.', 'Mg > Cu > Zn.'], 1,
      'Thế điện cực chuẩn càng nhỏ (càng âm) thì dạng khử càng có tính khử mạnh. −2,37 < −0,76 < +0,34 nên tính khử giảm dần: Mg > Zn > Cu.'),
    mc('Chất nào sau đây là amine thơm?', ['C6H5NH2.', '(CH3)2NH.', 'CH3NH2.', 'C2H5NH2.'], 0,
      'Amine thơm là amine có nhóm –NH2 (hoặc nitrogen) liên kết trực tiếp với vòng benzene: C6H5NH2 (aniline). Các chất còn lại là amine béo.'),
    mc('Cho các tơ sau: tơ cellulose acetate, capron, nitron, visco, nylon-6,6. Có bao nhiêu tơ thuộc loại tơ polyamide?', ['1.', '4.', '3.', '2.'], 3,
      'Tơ polyamide chứa liên kết –CO–NH– trong mạch: capron (nylon-6) và nylon-6,6 → 2 tơ.\nCellulose acetate và visco là tơ bán tổng hợp (nhân tạo), nitron (poly acrylonitrile) là tơ tổng hợp nhưng không có liên kết amide trong mạch chính.'),
    mc('Công thức cấu tạo thu gọn của alanine là', ['H2NCH2CH2COOH.', 'HOOCCH2CH(NH2)COOH.', 'CH3CH(NH2)COOH.', 'NH2CH2COOH.'], 2,
      'Alanine là acid 2-aminopropanoic: CH3CH(NH2)COOH. H2NCH2CH2COOH là β-alanine; HOOCCH2CH(NH2)COOH là aspartic acid; NH2CH2COOH là glycine.'),
    mc('Chất nào sau đây là dipeptide?', ['Gly–Ala–Gly.', 'Gly.', 'Ala–Gly–Val–Ala.', 'Gly–Ala.'], 3,
      'Dipeptide được tạo từ 2 gốc α-amino acid: Gly–Ala. Gly–Ala–Gly là tripeptide, Ala–Gly–Val–Ala là tetrapeptide, Gly chỉ là một amino acid.'),
    mc('Cho E°(Fe^{2+}/Fe) = −0,44 V; E°(Ag^{+}/Ag) = +0,80 V. Sức điện động chuẩn của pin Fe–Ag bằng', ['0,36 V.', '1,24 V.', '0,44 V.', '1,60 V.'], 1,
      'Cực dương (cathode) là Ag (E° lớn hơn), cực âm (anode) là Fe.\nE°(pin) = E°(cathode) − E°(anode) = 0,80 − (−0,44) = 1,24 V.'),
    mc('Protein đơn giản khi thủy phân hoàn toàn chỉ tạo ra các', ['acid béo.', 'monosaccharide.', 'nucleotide.', 'α-amino acid.'], 3,
      'Protein đơn giản được cấu tạo chỉ từ các gốc α-amino acid liên kết bằng liên kết peptide nên thủy phân hoàn toàn chỉ cho các α-amino acid.'),
    mc('Một mẫu ethylamine có khối lượng 9,00 gam tác dụng vừa đủ với dung dịch HCl 1,00 M. Thể tích dung dịch HCl cần dùng là', ['200 mL.', '150 mL.', '100 mL.', '250 mL.'], 0,
      'C2H5NH2 + HCl → C2H5NH3Cl.\nn(C2H5NH2) = 9,00 : 45 = 0,2 mol = n(HCl).\nV = 0,2 : 1,00 = 0,2 L = 200 mL.'),
    mc('Keo dán tổng hợp là vật liệu có chức năng chủ yếu nào sau đây?', ['Tăng độ dẫn điện của kim loại.', 'Gắn kết các bề mặt vật liệu.', 'Thủy phân sợi cellulose.', 'Làm mềm tất cả polymer.'], 1,
      'Keo dán là vật liệu có khả năng kết dính hai mảnh vật liệu mà không làm biến đổi bản chất của chúng; chức năng chủ yếu là gắn kết các bề mặt vật liệu.'),
    mc('Khi đun nóng lòng trắng trứng, hiện tượng quan sát được chủ yếu là', ['protein chuyển hoàn toàn thành amino acid.', 'tạo kết tủa bạc.', 'giải phóng khí CO2.', 'protein bị đông tụ.'], 3,
      'Đun nóng làm protein trong lòng trắng trứng bị biến tính, đông tụ lại thành khối trắng, không thể trở lại trạng thái ban đầu. Không xảy ra thủy phân hoàn toàn, không tạo Ag hay CO2.'),
    mc('Peptide X có cấu tạo Gly–Ala–Val. Thủy phân hoàn toàn X thu được glycine (M = 75), alanine (M = 89) và valine (M = 117). Phân tử khối của X là', ['263.', '281.', '245.', '227.'], 2,
      'Tripeptide được tạo từ 3 amino acid và loại đi 2 phân tử H2O (có 2 liên kết peptide):\nM(X) = 75 + 89 + 117 − 2 × 18 = 281 − 36 = 245.'),
    mc('Quá trình lưu hóa cao su bằng sulfur chủ yếu làm cho', ['cao su trở thành chất tan tốt trong nước.', 'hình thành các cầu nối giữa những mạch polymer, cải thiện tính cơ học.', 'mọi liên kết đôi biến mất hoàn toàn.', 'mạch polymer bị cắt thành monomer.'], 1,
      'Khi lưu hóa, các nguyên tử sulfur tạo cầu nối –S–S– giữa các mạch polymer (mạng không gian), làm cao su bền, đàn hồi, chịu nhiệt, khó tan hơn. Chỉ một phần liên kết đôi tham gia, polymer không tan trong nước và không bị cắt mạch.')
  ]);

  E.part('de23', 'tf', [
    tf('Một học sinh thực hiện phản ứng giữa cellulose và nitric acid theo các bước sau:\n– Cho khoảng 5 mL dung dịch HNO3 đặc vào cốc thủy tinh (loại 100 mL) ngâm trong chậu nước đá. Thêm từ từ khoảng 10 mL dung dịch H2SO4 vào cốc và khuấy đều. Sau đó, lấy cốc thủy tinh ra khỏi chậu nước đá, thêm một nhúm bông vào cốc và dùng đũa thủy tinh ấn bông ngập trong dung dịch.\n– Ngâm cốc trong chậu nước nóng khoảng 10 phút. Để nguội, lấy sản phẩm thu được ra khỏi cốc, rửa nhiều lần với nước lạnh (đến khi nước rửa không làm đổi màu quỳ tím), sau đó rửa lại bằng dung dịch NaHCO3 loãng.\n– Ép sản phẩm giữa hai miếng giấy lọc để hút nước và làm khô tự nhiên. Sau đó, để sản phẩm lên đĩa sứ rồi đốt cháy sản phẩm.', [
      ['Rửa sản phẩm nhiều lần với nước lạnh và dung dịch NaHCO3 để loại bỏ hoàn toàn các tạp chất acid.', true, 'Sản phẩm còn dính HNO3 và H2SO4. Rửa bằng nước lạnh đến khi nước rửa không làm đổi màu quỳ tím rồi rửa lại bằng NaHCO3 loãng (NaHCO3 + H+ → Na+ + CO2 + H2O) để trung hòa hết vết acid còn lại.'],
      ['Sản phẩm thu được chứa cellulose trinitrate có công thức là [C6H7O2(ONO2)3]n.', true, '[C6H7O2(OH)3]n + 3nHNO3 –(H2SO4 đặc, t°)→ [C6H7O2(ONO2)3]n + 3nH2O. Với HNO3 đặc dư, cả 3 nhóm –OH của mỗi mắt xích đều bị ester hóa, tạo cellulose trinitrate (thuốc súng không khói).'],
      ['Có thể thay cellulose bằng tinh bột thì sản phẩm thu được không thay đổi.', false, 'Tinh bột cũng có nhóm –OH nên cũng bị nitro hóa, nhưng sản phẩm là tinh bột nitrate, không phải cellulose trinitrate nên sản phẩm có thay đổi.'],
      ['Phản ứng giữa cellulose và nitric acid thuộc loại phản ứng ester hóa.', true, 'Nhóm –OH của cellulose tác dụng với HNO3 (một acid vô cơ) tạo ester (–O–NO2) và nước, xúc tác H2SO4 đặc: đây là phản ứng ester hóa. (Đáp án của đề ghi “Sai”, nhưng về mặt hóa học đây là phản ứng ester hóa nên ý này đúng.)']]),
    tf('Peptide được phân loại theo số lượng đơn vị α-amino acid trong phân tử. Với số lượng các α-amino acid khác nhau cũng tạo ra một số phản ứng khác nhau của peptide.', [
      ['Phân tử tripeptide Gly–Ala–Val có 6 nguyên tử oxygen.', false, 'H2N–CH2–CO–NH–CH(CH3)–CO–NH–CH(CH(CH3)2)–COOH: có 2 nhóm C=O của 2 liên kết peptide (2 O) và nhóm –COOH ở đầu C (2 O), tổng cộng 4 nguyên tử O (công thức C10H19N3O4, M = 245). Không phải 6.'],
      ['Ala–Gly và Gly–Ala là hai tên gọi của cùng một phân tử dipeptide.', false, 'Trật tự gốc amino acid khác nhau cho hai chất khác nhau: Ala–Gly (đầu N là Ala, đầu C là Gly) và Gly–Ala (đầu N là Gly, đầu C là Ala) là hai đồng phân cấu tạo.'],
      ['Tetrapeptide thường chứa 4 liên kết peptide trong phân tử.', false, 'Peptide mạch hở gồm n gốc α-amino acid có (n – 1) liên kết peptide. Tetrapeptide (n = 4) có 3 liên kết peptide.'],
      ['Có thể điều chế 4 dipeptide mạch hở khác nhau từ Gly và Val.', true, 'Từ 2 amino acid khác nhau tạo được n² = 2² = 4 dipeptide: Gly–Gly, Val–Val, Gly–Val, Val–Gly.']]),
    tf('Poly(ethylene terephthalate) (viết tắt là PET) là một polymer được điều chế từ terephthalic acid (HOOC–C6H4–COOH) và ethylene glycol. PET được sử dụng để sản xuất tơ, chai đựng nước uống, hộp đựng thực phẩm. Để thuận lợi cho việc nhận biết, sử dụng và tái chế thì các đồ nhựa làm từ vật liệu chứa PET thường được in kí hiệu (tam giác tái chế mang số 1 và chữ PET).', [
      ['PET thuộc loại polyamide được điều chế từ phản ứng trùng ngưng giữa terephthalic acid và ethylene glycol.', false, 'Liên kết giữa các mắt xích trong PET là liên kết ester (–CO–O–), không phải liên kết amide nên PET là polyester, không phải polyamide. Điều chế bằng trùng ngưng:\nnHOOC–C6H4–COOH + nHOCH2CH2OH → [–OC–C6H4–COO–CH2CH2–O–]n + 2nH2O.'],
      ['Nhựa làm từ PET có thể tái chế và tơ được chế tạo từ PET thuộc loại tơ tổng hợp, bền trong môi trường acid và kiềm.', false, 'PET là polyester nên liên kết ester dễ bị thủy phân khi đun nóng với dung dịch acid hoặc kiềm, do đó không bền trong môi trường acid và kiềm. Các ý còn lại (tái chế được, là tơ tổng hợp) đúng nhưng cả câu sai.'],
      ['Từ ethylene điều chế trực tiếp được ethylene glycol.', true, '3CH2=CH2 + 2KMnO4 + 4H2O → 3HOCH2–CH2OH + 2MnO2 + 2KOH (oxi hóa ethylene bằng dung dịch KMnO4 loãng, lạnh). Công nghiệp: oxi hóa ethylene thành ethylene oxide rồi hydrate hóa.'],
      ['Trong một mắt xích PET, phần trăm khối lượng carbon là 62,5%.', true, 'Mắt xích PET: –OC–C6H4–COO–CH2CH2–O– có công thức C10H8O4 (M = 192).\n%C = 10 × 12 : 192 × 100% = 120 : 192 × 100% = 62,5%.']]),
    tf('Điện phân dung dịch NaCl bão hòa (với điện cực trơ, màng ngăn xốp) đến khi nồng độ NaCl giảm đi một nửa thì dừng điện phân.', [
      ['Dung dịch sau điện phân làm phenolphthalein chuyển màu hồng.', true, '2NaCl + 2H2O –(điện phân, có màng ngăn)→ 2NaOH + H2↑ + Cl2↑. Dung dịch sau điện phân chứa NaOH (base) và NaCl còn dư nên làm phenolphthalein chuyển sang màu hồng.'],
      ['Ở cathode chỉ xảy ra quá trình khử ion Na^{+}.', false, 'Na^{+} có tính oxi hóa rất yếu hơn nước, không bị khử trong dung dịch. Ở cathode xảy ra sự khử nước: 2H2O + 2e → H2 + 2OH^{–}.'],
      ['Phương trình hóa học của phản ứng điện phân: 2NaCl(aq) + 2H2O(l) → H2(g) + Cl2(g) + 2Na(s).', false, 'Na^{+} không bị khử thành Na kim loại trong dung dịch nước. Phương trình đúng: 2NaCl(aq) + 2H2O(l) → H2(g) + Cl2(g) + 2NaOH(aq).'],
      ['Số mol khí Cl2 thoát ra ở anode bằng số mol H2 thoát ra ở cathode.', true, 'Theo phương trình 2NaCl + 2H2O → H2 + Cl2 + 2NaOH, cứ 1 mol Cl2 (anode) sinh ra thì có 1 mol H2 (cathode) nên n(Cl2) = n(H2). Cũng suy ra từ bảo toàn electron: 2Cl^{–} → Cl2 + 2e và 2H2O + 2e → H2 + 2OH^{–}.']])
  ]);

  E.part('de23', 'short', [
    sh('Peptide mạch hở Ala–Gly–Val–Gly–Ala được tạo thành từ bao nhiêu đơn vị α-amino acid?', 5,
      'Mỗi tên gọi trong chuỗi Ala–Gly–Val–Gly–Ala ứng với một gốc α-amino acid: Ala, Gly, Val, Gly, Ala. Có 5 gốc (đây là pentapeptide, chứa 4 liên kết peptide). Đáp số: 5.'),
    sh('Cho các loại tơ: nylon-6, nylon-6,6, nitron, visco, cellulose acetate và len. Có bao nhiêu loại thuộc nhóm tơ tổng hợp có liên kết amide (–CO–NH–) trong mạch chính?', 2,
      'Nylon-6 và nylon-6,6 là tơ tổng hợp polyamide có liên kết –CO–NH– trong mạch.\nNitron (poly acrylonitrile) là tơ tổng hợp nhưng mạch chính chỉ gồm C–C. Visco và cellulose acetate là tơ bán tổng hợp. Len là tơ thiên nhiên (protein, có liên kết amide nhưng không phải tơ tổng hợp).\nCó 2 loại. Đáp số: 2.'),
    sh('Cho các ester: HCOOCH3, CH3COOCH3, C2H5COOC2H5, CH2=CHCOOCH3 và CH3COOCH=CH2. Có bao nhiêu ester khi thủy phân trong dung dịch NaOH dư, đun nóng, tạo ra methanol?', 3,
      'Ester tạo methanol khi gốc alcohol là –CH3:\nHCOOCH3 + NaOH → HCOONa + CH3OH\nCH3COOCH3 + NaOH → CH3COONa + CH3OH\nCH2=CHCOOCH3 + NaOH → CH2=CHCOONa + CH3OH\nC2H5COOC2H5 cho C2H5OH (ethanol); CH3COOCH=CH2 cho CH3COONa + CH3CHO (vinyl alcohol không bền chuyển thành acetaldehyde).\nCó 3 ester. Đáp số: 3.'),
    sh('Một cơ sở dùng 88,4 kg triolein để sản xuất xà phòng bằng phản ứng với NaOH dư. Hiệu suất tính theo lượng sodium oleate thu được là 75%. Tính khối lượng sodium oleate thu được (kg). (Kết quả làm tròn đến hàng phần mười).', 68.4,
      '(C17H33COO)3C3H5 + 3NaOH → 3C17H33COONa + C3H5(OH)3\nM(triolein) = 884; n(triolein) = 88,4 : 884 = 0,1 kmol.\nLý thuyết: n(C17H33COONa) = 3 × 0,1 = 0,3 kmol; M = 304 → m = 0,3 × 304 = 91,2 kg.\nVới H = 75%: m = 91,2 × 0,75 = 68,4 kg. Đáp số: 68,4.', 0.051),
    sh('Ethanol có thể được sản xuất từ cellulose hoặc tinh bột. Loại ethanol này được dùng để sản xuất xăng E5 (xăng chứa 5% ethanol về thể tích). Lượng ethanol thu được từ 1 tấn tinh bột ngô (chứa 75% tinh bột, phần còn lại là chất trơ) có thể dùng để pha chế bao nhiêu L xăng E5? Biết hiệu suất quá trình sản xuất ethanol từ tinh bột là 75% và ethanol có khối lượng riêng là 0,8 g/mL. (Kết quả làm tròn đến hàng đơn vị).', 7986,
      'm(tinh bột) = 1 × 75% = 0,75 tấn = 750 000 g.\n(C6H10O5)n → nC6H12O6 → 2nC2H5OH: 162 g tinh bột → 2 × 46 = 92 g ethanol.\nm(C2H5OH) = 750 000 : 162 × 92 × 75% ≈ 319 444 g.\nV(ethanol) = 319 444 : 0,8 ≈ 399 306 mL ≈ 399,3 L.\nXăng E5 chứa 5% ethanol theo thể tích: V(xăng E5) = 399,306 : 0,05 ≈ 7986 L. Đáp số: 7986.', 1),
    sh('Hỗn hợp Y gồm Gly–Ala và Gly–Ala–Ala có tổng số mol 0,100 mol. Thủy phân hoàn toàn Y thu được 0,260 mol amino acid. Tính khối lượng alanine thu được (gam). (Kết quả làm tròn đến hàng phần mười).', 14.2,
      'Gọi x, y là số mol Gly–Ala (dipeptide, cho 2 amino acid) và Gly–Ala–Ala (tripeptide, cho 3 amino acid):\nx + y = 0,100\n2x + 3y = 0,260\n→ y = 0,260 − 2 × 0,100 = 0,060; x = 0,040.\nn(Ala) = x + 2y = 0,040 + 0,120 = 0,160 mol (Gly–Ala có 1 Ala, Gly–Ala–Ala có 2 Ala).\nm(Ala) = 0,160 × 89 = 14,24 ≈ 14,2 g. Đáp số: 14,2.', 0.051)
  ]);
})(window);
