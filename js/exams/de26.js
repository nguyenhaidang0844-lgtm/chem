/* Đề 26 · Chương 5 – Pin điện và điện phân (số 1) (Ôn tập cuối chương 5: pin Galvani, thế điện cực chuẩn, điện phân) */
(function (g) {
  'use strict';
  var E = g.Chem.Exams;
  function mc(t, o, a, e, x) { var q = { text: t, options: o, answer: a, explain: e }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function tf(t, arr, x) { var q = { text: t, items: arr.map(function (r) { return { t: r[0], a: r[1], explain: r[2] }; }) }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function sh(t, a, e, tol, x) { var q = { text: t, answer: a, explain: e, tol: tol !== undefined ? tol : 0.01 }; if (x) for (var k in x) q[k] = x[k]; return q; }
  var IMG = 'img/ck1/';

  E.part('de26', 'mcq', [
    mc('Trong pin điện hoá Zn – Cu, ở anode (cực âm) xảy ra quá trình', ['oxi hoá Zn thành ion Zn^{2+}.', 'khử ion Cu^{2+} thành Cu.', 'khử Cu thành ion Cu^{2+}.', 'oxi hoá ion Zn^{2+} thành Zn.'], 0,
      'Zn có E°(Zn^{2+}/Zn) = –0,763 V thấp hơn E°(Cu^{2+}/Cu) = +0,340 V nên Zn là cực âm (anode), nơi xảy ra sự oxi hoá: Zn → Zn^{2+} + 2e. Ở cathode (cực dương, Cu) xảy ra sự khử Cu^{2+} + 2e → Cu.', { fixed: true }),
    mc('Hai dung dịch nào sau đây đều tác dụng được với kim loại Fe?', ['CuSO4, HCl.', 'HCl, CaCl2.', 'CuSO4, ZnCl2.', 'MgCl2, FeCl3.'], 0,
      'Fe + CuSO4 → FeSO4 + Cu (E°(Fe^{2+}/Fe) = –0,440 V < E°(Cu^{2+}/Cu) = +0,340 V); Fe + 2HCl → FeCl2 + H2.\nCaCl2, ZnCl2, MgCl2 chứa Ca^{2+}, Zn^{2+}, Mg^{2+} có tính oxi hoá yếu hơn Fe^{2+} nên không phản ứng với Fe (B, C, D sai; FeCl3 có phản ứng nhưng MgCl2 thì không).'),
    mc('Khi điện phân CaCl2 nóng chảy (điện cực trơ), ở anode xảy ra', ['sự khử ion Cl^{–}.', 'sự khử ion Ca^{2+}.', 'sự oxi hoá ion Ca^{2+}.', 'sự oxi hoá ion Cl^{–}.'], 3,
      'Anode (cực dương) hút anion và xảy ra sự oxi hoá: 2Cl^{–} → Cl2 + 2e. Cathode xảy ra sự khử Ca^{2+} + 2e → Ca.'),
    mc('Ở điều kiện chuẩn, thiết lập được điện cực zinc (Zn) bằng cách nhúng thanh Zn vào dung dịch', ['HCl 1 M.', 'ZnSO4 1 M.', 'H2SO4 1 M.', 'NaCl 1 M.'], 1,
      'Điện cực chuẩn của cặp Zn^{2+}/Zn gồm thanh Zn nhúng trong dung dịch chứa ion Zn^{2+} nồng độ 1 M, tức dung dịch ZnSO4 1 M. Các dung dịch còn lại không chứa Zn^{2+} (và HCl, H2SO4 còn phản ứng với Zn).'),
    mc('Ion kim loại nào sau đây bị điện phân trong dung dịch (với điện cực graphite)?', ['Na^{+}.', 'Cu^{2+}.', 'Ca^{2+}.', 'K^{+}.'], 1,
      'Các ion Na^{+}, K^{+}, Ca^{2+} (kim loại có E° rất âm) không bị khử trong dung dịch nước, ở cathode nước bị khử: 2H2O + 2e → H2 + 2OH^{–}. Cu^{2+} (E° = +0,340 V) bị khử: Cu^{2+} + 2e → Cu.'),
    mc('Khi điện phân dung dịch nào sau đây, tại anode xảy ra quá trình oxi hoá nước?', ['Dung dịch ZnCl2.', 'Dung dịch CuCl2.', 'Dung dịch AgNO3.', 'Dung dịch MgCl2.'], 2,
      'Tại anode, anion Cl^{–} bị oxi hoá trước nước (2Cl^{–} → Cl2 + 2e) nên ZnCl2, CuCl2, MgCl2 (khi còn Cl^{–}) không oxi hoá nước. Anion NO3^{–} không bị oxi hoá, nước bị oxi hoá: 2H2O → O2 + 4H^{+} + 4e. Đáp án: dung dịch AgNO3.'),
    mc('Giá trị thế điện cực chuẩn của cặp oxi hoá − khử nào được quy ước bằng 0 V?', ['Na^{+}/Na.', '2H^{+}/H2.', 'Al^{3+}/Al.', 'Cl2/2Cl^{−}.'], 1,
      'Quy ước thế điện cực chuẩn của điện cực hydrogen chuẩn: E°(2H^{+}/H2) = 0,000 V.'),
    mc('Ion kim loại nào sau đây có tính oxi hóa yếu nhất?', ['Cu^{2+}.', 'Na^{+}.', 'Mg^{2+}.', 'Ag^{+}.'], 1,
      'Thế điện cực chuẩn: Na^{+}/Na = –2,713 V; Mg^{2+}/Mg = –2,356 V; Cu^{2+}/Cu = +0,340 V; Ag^{+}/Ag = +0,799 V. Thế càng thấp thì dạng oxi hoá càng yếu. Na^{+} có E° thấp nhất nên có tính oxi hoá yếu nhất.'),
    mc('Điện phân điện cực trơ, có màng ngăn một dung dịch chứa các ion: Fe^{2+}, Fe^{3+}, Cu^{2+}, Cl^{–}. Thứ tự điện phân xảy ra ở cathode là', ['Fe^{2+}, Fe^{3+}, Cu^{2+}.', 'Fe^{2+}, Cu^{2+}, Fe^{3+}.', 'Fe^{3+}, Cu^{2+}, Fe^{2+}.', 'Fe^{3+}, Fe^{2+}, Cu^{2+}.'], 2,
      'Ở cathode, chất có tính oxi hoá mạnh (thế điện cực cao) bị khử trước. Các cặp: Fe^{3+}/Fe^{2+} (+0,771 V); Cu^{2+}/Cu (+0,340 V); Fe^{2+}/Fe (–0,440 V).\nThứ tự: Fe^{3+} + e → Fe^{2+}; rồi Cu^{2+} + 2e → Cu; cuối cùng Fe^{2+} + 2e → Fe (sau khi hết Cu^{2+}).'),
    mc('Khi điện phân dung dịch gồm Cu(NO3)2 1 M và AgNO3 1 M, thứ tự điện phân ở cathode là', ['Cu^{2+}, Ag^{+}, H2O.', 'Ag^{+}, Cu^{2+}, H2O.', 'H2O, Cu^{2+}, Ag^{+}.', 'Cu^{2+}, H2O, Ag^{+}.'], 1,
      'E°(Ag^{+}/Ag) = +0,799 V > E°(Cu^{2+}/Cu) = +0,340 V nên Ag^{+} bị khử trước, sau đó đến Cu^{2+}; khi hết cả hai ion kim loại thì nước mới bị khử (2H2O + 2e → H2 + 2OH^{–}). Thứ tự: Ag^{+}, Cu^{2+}, H2O.'),
    mc('Điện phân dung dịch Cu(NO3)2 với điện cực trơ, ở anode xảy ra quá trình nào?', ['H2O → ½O2 + 2H^{+} + 2e.', '2H2O + 2e → H2 + 2OH^{–}.', 'Cu → Cu^{2+} + 2e.', 'Cu^{2+} + 2e → Cu.'], 0,
      'Điện cực trơ nên Cu không tan. Anion NO3^{–} không bị oxi hoá, nên ở anode nước bị oxi hoá: H2O → ½O2 + 2H^{+} + 2e. Hai quá trình khử (B, D) xảy ra ở cathode (D là quá trình khử Cu^{2+}).', { fixed: true }),
    mc('Khi điện phân dung dịch NaCl (điện cực trơ) thì', ['ở cực âm xảy ra quá trình oxi hoá H2O và ở cực dương xảy ra quá trình khử ion Cl^{–}.', 'ở cực dương xảy ra quá trình oxi hoá ion Na^{+} và ở cực âm xảy ra quá trình khử ion Cl^{–}.', 'ở cực âm xảy ra quá trình khử H2O và ở cực dương xảy ra quá trình oxi hoá ion Cl^{–}.', 'ở cực âm xảy ra quá trình khử ion Na và ở cực dương xảy ra quá trình oxi hoá ion Cl^{–}.'], 2,
      'Cathode (cực âm): sự khử, Na^{+} không bị khử nên nước bị khử: 2H2O + 2e → H2 + 2OH^{–}. Anode (cực dương): sự oxi hoá ion Cl^{–}: 2Cl^{–} → Cl2 + 2e. Phương trình: 2NaCl + 2H2O → 2NaOH + H2 + Cl2. Chỉ C đúng.'),
    mc('Điện phân dung dịch CuSO4 với anode bằng đồng (anode tan) và điện phân dung dịch CuSO4 với anode bằng graphite (điện cực trơ) đều có đặc điểm chung là', ['ở cathode xảy ra sự khử: Cu^{2+} + 2e → Cu.', 'ở cathode xảy ra sự oxi hoá: 2H2O + 2e → 2OH^{–} + H2.', 'ở anode xảy ra sự khử: 2H2O → O2 + 4H^{+} + 4e.', 'ở anode xảy ra sự oxi hoá: Cu → Cu^{2+} + 2e.'], 0,
      'Cathode ở cả hai trường hợp đều xảy ra sự khử Cu^{2+} + 2e → Cu. B sai vì ở cathode là sự khử và Cu^{2+} bị khử trước nước. C sai vì ở anode xảy ra sự oxi hoá chứ không phải sự khử (và chỉ xảy ra với anode trơ). D chỉ đúng với anode đồng, còn anode graphite thì nước bị oxi hoá.'),
    mc('Cho biết:\nCặp oxi hoá – khử: Cu^{2+}/Cu; Ag^{+}/Ag; Fe^{2+}/Fe; Ni^{2+}/Ni\nThế điện cực chuẩn, V: +0,340; +0,799; –0,44; –0,257\nDãy sắp xếp các ion kim loại theo chiều tăng dần tính oxi hoá là', ['Fe^{2+}; Ni^{2+}; Cu^{2+}; Ag^{+}.', 'Cu^{2+}; Ag^{+}; Ni^{2+}; Fe^{2+}.', 'Ag^{+}; Fe^{2+}; Cu^{2+}; Ni^{2+}.', 'Ag^{+}; Cu^{2+}; Ni^{2+}; Fe^{2+}.'], 0,
      'Thế điện cực chuẩn càng lớn thì dạng oxi hoá càng mạnh. Sắp xếp E° tăng dần: Fe^{2+}/Fe (–0,44) < Ni^{2+}/Ni (–0,257) < Cu^{2+}/Cu (+0,340) < Ag^{+}/Ag (+0,799). Tính oxi hoá tăng dần: Fe^{2+} < Ni^{2+} < Cu^{2+} < Ag^{+}.'),
    mc('Cho các thông tin sau:\nX(s) + YSO4(aq) → không có phản ứng\nZ(s) + YSO4(aq) → Y(s) + ZSO4(aq)\nTrong đó, X, Y, Z là các kim loại. Dãy nào sau đây sắp xếp đúng các kim loại theo mức độ hoạt động của chúng?', ['Z > Y > X.', 'X > Y > Z.', 'Y > X > Z.', 'Y > Z > X.'], 0,
      'X không đẩy được Y ra khỏi muối nên X yếu hơn Y (Y > X). Z đẩy được Y ra khỏi muối nên Z mạnh hơn Y (Z > Y). Vậy mức độ hoạt động: Z > Y > X.'),
    mc('Cho sức điện động chuẩn của các pin điện hoá sau: E°(pin Cu–X) = 0,46 V; E°(pin Y–Cu) = 2,71 V; E°(pin Z–Cu) = 0,78 V (với X, Y, Z là ba kim loại). Dãy sắp xếp các kim loại theo chiều tăng dần tính khử là', ['X < Y < Z.', 'X < Z < Y.', 'Y < Z < X.', 'Z < X < Y.'], 1,
      'Quy ước viết pin: kim loại ghi trước là anode (cực âm), kim loại ghi sau là cathode: E°pin = E°(cathode) – E°(anode). Lấy E°(Cu^{2+}/Cu) = +0,340 V.\n• Pin Cu–X: E°(X) – 0,340 = 0,46 → E°(X) = +0,80 V (cặp giống Ag^{+}/Ag).\n• Pin Y–Cu: 0,340 – E°(Y) = 2,71 → E°(Y) = –2,37 V (giống Mg).\n• Pin Z–Cu: 0,340 – E°(Z) = 0,78 → E°(Z) = –0,44 V (giống Fe).\nE° càng thấp thì kim loại có tính khử càng mạnh. Tính khử tăng dần: X (+0,80) < Z (–0,44) < Y (–2,37).', { fixed: true }),
    mc('Điện phân dung dịch chất nào sau đây (với điện cực trơ, không có màng ngăn điện cực), thu được dung dịch có khả năng tẩy màu?', ['CuSO4.', 'NaCl.', 'K2SO4.', 'AgNO3.'], 1,
      'Không màng ngăn, Cl2 ở anode tác dụng với NaOH ở cathode: Cl2 + 2NaOH → NaCl + NaClO + H2O. Dung dịch NaCl + NaClO (nước Javel) có tính tẩy màu. Các dung dịch còn lại không tạo chất oxi hoá tẩy màu (CuSO4 và AgNO3 tạo acid; K2SO4 chỉ điện phân nước).'),
    mc('Cho các cặp oxi hoá – khử và thế điện cực chuẩn tương ứng:\nCặp oxi hoá – khử: 2H^{+}/H2; Cu^{2+}/Cu; Fe^{2+}/Fe; Ag^{+}/Ag\nThế điện cực chuẩn (V): 0,00; +0,34; –0,44; +0,799\nKhi điện phân dung dịch chứa đồng thời bốn loại cation trên với nồng độ mol bằng nhau, cation bị điện phân đầu tiên ở cathode là', ['Cu^{2+}.', 'Ag^{+}.', 'H^{+}.', 'Fe^{2+}.'], 1,
      'Ở cathode, cation có thế điện cực lớn nhất (tính oxi hoá mạnh nhất) bị khử đầu tiên. Ag^{+}/Ag có E° = +0,799 V lớn nhất nên Ag^{+} + e → Ag xảy ra trước, sau đó đến Cu^{2+}, H^{+}, Fe^{2+}.')
  ]);

  E.part('de26', 'tf', [
    tf('Mỗi phát biểu sau đây là đúng hay sai?', [
      ['Kim loại càng mạnh thì thế điện cực chuẩn càng âm.', true, 'Kim loại càng mạnh (tính khử càng mạnh, càng dễ nhường electron) thì thế điện cực chuẩn của cặp M^{n+}/M càng thấp (càng âm), ví dụ Na (–2,713 V) mạnh hơn Cu (+0,340 V).'],
      ['Khi tạo thành pin điện hoá, kim loại mạnh hơn sẽ đóng vai trò là cathode.', false, 'Kim loại mạnh hơn (E° thấp hơn) nhường electron, bị oxi hoá nên là anode (cực âm), không phải cathode.'],
      ['Điện phân dd CuSO4, cứ thu được 1 mol Cu thì khối lượng dung dịch giảm 80 gam.', true, 'CuSO4 + H2O → Cu + ½O2 + H2SO4. Thu 1 mol Cu (64 g) thì đồng thời thoát 0,5 mol O2 (16 g). Khối lượng dung dịch giảm 64 + 16 = 80 g.'],
      ['Để bảo vệ đồ vật bằng kim loại, nên gắn chúng với những mảnh kim loại yếu hơn.', false, 'Phương pháp bảo vệ điện hoá (hy sinh anode) phải gắn với kim loại mạnh hơn (ví dụ gắn Zn vào vỏ tàu thép) để kim loại mạnh bị ăn mòn thay, kim loại cần bảo vệ làm cathode.']]),
    tf('Ở điều kiện chuẩn, cho bột Cu dư vào dung dịch Fe2(SO4)3 tới khi phản ứng hoàn toàn, thu được chất rắn X và dung dịch Y.', [
      ['X gồm hai kim loại.', false, 'Phản ứng: Cu + Fe2(SO4)3 → CuSO4 + 2FeSO4. Vì E°(Fe^{2+}/Fe) = –0,44 V < E°(Cu^{2+}/Cu) nên Cu không đẩy được Fe ra. Chất rắn X chỉ là Cu dư (một kim loại).'],
      ['Cu có tính khử mạnh hơn Fe^{2+} ở điều kiện chuẩn.', true, 'E°(Cu^{2+}/Cu) = +0,340 V < E°(Fe^{3+}/Fe^{2+}) = +0,771 V nên Cu khử được Fe^{3+} thành Fe^{2+}, tức Cu có tính khử mạnh hơn Fe^{2+}.'],
      ['Y gồm hai chất tan là CuSO4 và FeSO4.', true, 'Cu dư nên Fe2(SO4)3 phản ứng hết, dung dịch Y gồm CuSO4 và FeSO4.'],
      ['Trong điều kiện Fe2(SO4)3 dư thì Y gồm ba muối.', true, 'Khi Fe2(SO4)3 dư thì Cu hết, Y gồm CuSO4, FeSO4 và Fe2(SO4)3 dư (ba muối).']]),
    tf('Cho một pin Galvani Zn – Ag, sức điện động chuẩn của pin này là 1,56 V.', [
      ['Dòng điện trong dây dẫn gây ra bởi sự chuyển động có hướng của các electron.', true, 'Trong dây dẫn kim loại, dòng điện là dòng electron chuyển từ cực âm (Zn) sang cực dương (Ag).'],
      ['Dòng điện trong dung dịch gây bởi sự chuyển động có hướng của các ion dương và ion âm.', true, 'Trong dung dịch (và cầu muối), dòng điện là sự di chuyển có hướng của các cation về phía cathode và anion về phía anode.'],
      ['Thế điện chực chuẩn của Zn^{2+}/Zn là +0,76 V và của Ag^{+}/Ag là +0,90 V.', false, 'E°(Zn^{2+}/Zn) = –0,76 V (âm, không phải +0,76) và E°(Ag^{+}/Ag) = +0,80 V. Kiểm tra: E°pin = 0,80 – (–0,76) = 1,56 V. Hai giá trị trong phát biểu cho hiệu 0,90 – 0,76 = 0,14 V ≠ 1,56 V.'],
      ['Dòng electron trong pin sinh ra từ điện cực Ag.', false, 'Zn mạnh hơn Ag nên Zn là anode, bị oxi hoá (Zn → Zn^{2+} + 2e), electron sinh ra từ điện cực Zn và chạy sang điện cực Ag.']]),
    tf('Điện phân dung dịch NaCl bão hoà (với điện cực trơ, màng ngăn xốp) đến khi nồng độ NaCl giảm đi một nửa thì dừng điện phân.', [
      ['Dung dịch sau điện phân làm phenolphthalein chuyển màu hồng.', true, '2NaCl + 2H2O → 2NaOH + H2 + Cl2. Sau điện phân có NaOH (môi trường base) nên phenolphthalein hoá hồng.'],
      ['Ở cathode chỉ xảy ra quá trình khử ion Na^{+}.', false, 'Na^{+} không bị khử trong dung dịch nước. Ở cathode nước bị khử: 2H2O + 2e → H2 + 2OH^{–}.'],
      ['Số mol khí Cl2 thoát ra ở anode bằng số mol H2 thoát ra ở cathode.', true, 'NaCl chưa hết (chỉ giảm một nửa) nên Cl^{–} vẫn còn, ở anode chỉ có Cl2 (không có O2). Theo phương trình 2NaCl + 2H2O → 2NaOH + H2 + Cl2, n(Cl2) = n(H2).'],
      ['Thứ tự điện phân ở anode là H2O, Cl^{–}.', false, 'Ở anode, Cl^{–} bị oxi hoá trước (2Cl^{–} → Cl2 + 2e); chỉ khi Cl^{–} gần hết nước mới bị oxi hoá. Thứ tự là Cl^{–}, H2O.']])
  ]);

  E.part('de26', 'short', [
    sh('Cho các cặp oxi hoá – khử của kim loại và thế điện cực chuẩn tương ứng:\nCặp oxi hoá − khử: Na^{+}/Na; Ca^{2+}/Ca; Ni^{2+}/Ni; Au^{3+}/Au\nThế điện cực chuẩn (V): –2,713; –2,84; –0,257; +1,52\nTrong các kim loại trên, số kim loại tác dụng được với dung dịch HCl ở điều kiện chuẩn, giải phóng khí H2 là bao nhiêu?', 3,
      'Kim loại phản ứng với dung dịch HCl giải phóng H2 khi E° của cặp kim loại thấp hơn E°(2H^{+}/H2) = 0,000 V.\nNa (–2,713 V), Ca (–2,84 V), Ni (–0,257 V) đều < 0 nên phản ứng: 2Na + 2HCl → 2NaCl + H2; Ca + 2HCl → CaCl2 + H2; Ni + 2HCl → NiCl2 + H2.\nAu (+1,52 V) > 0 nên không phản ứng. Có 3 kim loại. Đáp số: 3.'),
    sh('Cho phản ứng oxi hóa – khử: Fe^{2+}(aq) + Ag^{+}(aq) → Fe^{3+}(aq) + Ag(s). Có bao nhiêu cặp oxi hóa – khử trong phản ứng đó?', 2,
      'Phản ứng gồm hai cặp: Fe^{3+}/Fe^{2+} (Fe^{2+} bị oxi hoá thành Fe^{3+}) và Ag^{+}/Ag (Ag^{+} bị khử thành Ag). Đáp số: 2.'),
    sh('Điện phân với điện cực trơ, có màng ngăn các dung dịch sau: KCl, CuSO4, AgNO3, CuCl2, MgCl2, NiSO4, ZnCl2. Số dung dịch sau điện phân có pH < 7 là bao nhiêu?', 3,
      'Dung dịch sau điện phân có pH < 7 khi tạo ra acid:\n• CuSO4: 2CuSO4 + 2H2O → 2Cu + O2 + 2H2SO4 (acid).\n• AgNO3: 4AgNO3 + 2H2O → 4Ag + O2 + 4HNO3 (acid).\n• NiSO4: 2NiSO4 + 2H2O → 2Ni + O2 + 2H2SO4 (acid).\nKCl, MgCl2 tạo base (KOH, Mg(OH)2 ở cathode) nên pH > 7. CuCl2 và ZnCl2 chỉ tạo kim loại và Cl2 (CuCl2 → Cu + Cl2; ZnCl2 → Zn + Cl2) nên không tạo acid, base (pH ≈ 7), không tính.\nCó 3 dung dịch: CuSO4, AgNO3, NiSO4. Đáp số: 3.'),
    sh('Lắp ráp pin điện hoá Sn − Cu ở điều kiện chuẩn. Cho biết các giá trị thế điện cực chuẩn: E°(Sn^{2+}/Sn) = –0,137 V và E°(Cu^{2+}/Cu) = +0,340 V. Sức điện động chuẩn của pin điện hoá trên là bao nhiêu volt (V)? (Làm tròn kết quả đến phần trăm).', 0.48,
      'Sn có E° thấp hơn nên là anode, Cu là cathode: Sn + Cu^{2+} → Sn^{2+} + Cu.\nE°pin = E°(cathode) – E°(anode) = +0,340 – (–0,137) = 0,477 V ≈ 0,48 V. Đáp số: 0,48.', 0.006),
    sh('Cho E°(Zn^{2+}/Zn) = –0,76 V, E°(pin Zn–Cu) = 1,10 V và E°(Ag^{+}/Ag) = +0,8 V. Suất điện động chuẩn của pin điện hóa Cu – Ag là bao nhiêu?', 0.46,
      'Pin Zn–Cu: E°pin = E°(Cu^{2+}/Cu) – E°(Zn^{2+}/Zn) = 1,10 → E°(Cu^{2+}/Cu) = 1,10 + (–0,76) = +0,34 V.\nPin Cu–Ag: E°pin = E°(Ag^{+}/Ag) – E°(Cu^{2+}/Cu) = 0,80 – 0,34 = 0,46 V. Đáp số: 0,46.'),
    sh('Điện phân 200 mL dung dịch CuSO4 nồng độ x mol/L với điện cực trơ. Sau một thời gian thu được dung dịch Y vẫn còn màu xanh, có khối lượng giảm 8 gam so với dung dịch ban đầu. Cho 16,8 gam bột Fe vào Y, sau khi các phản ứng xảy ra hoàn toàn, thu được 12,4 gam kim loại. Giá trị của x là bao nhiêu?', 1.25,
      'Điện phân: CuSO4 + H2O → Cu + ½O2 + H2SO4. Với a mol CuSO4 bị điện phân, khối lượng dung dịch giảm 64a + 16a = 80a = 8 g → a = 0,1 mol. Y chứa 0,1 mol H2SO4 và y mol CuSO4 dư (còn màu xanh).\nn(Fe) = 16,8 : 56 = 0,3 mol. Phản ứng với Y:\nFe + H2SO4 → FeSO4 + H2: 0,1 mol Fe tan, khối lượng giảm 0,1 × 56 = 5,6 g.\nFe + CuSO4 → FeSO4 + Cu: khối lượng tăng 64 – 56 = 8 g cho 1 mol → tăng 8y g.\nKhối lượng kim loại: 16,8 – 5,6 + 8y = 12,4 → y = 0,15 mol (Fe cần 0,1 + 0,15 = 0,25 < 0,3 nên Fe dư, hợp lí).\nn(CuSO4 ban đầu) = 0,1 + 0,15 = 0,25 mol → x = 0,25 : 0,2 = 1,25 M. Đáp số: 1,25.')
  ]);
})(window);
