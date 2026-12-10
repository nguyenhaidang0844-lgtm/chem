/* Đề 27 · Chương 5 – Pin điện và điện phân (số 2) (Ôn tập cuối chương 5: pin Galvani, thế điện cực chuẩn, điện phân) */
(function (g) {
  'use strict';
  var E = g.Chem.Exams;
  function mc(t, o, a, e, x) { var q = { text: t, options: o, answer: a, explain: e }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function tf(t, arr, x) { var q = { text: t, items: arr.map(function (r) { return { t: r[0], a: r[1], explain: r[2] }; }) }; if (x) for (var k in x) q[k] = x[k]; return q; }
  function sh(t, a, e, tol, x) { var q = { text: t, answer: a, explain: e, tol: tol !== undefined ? tol : 0.01 }; if (x) for (var k in x) q[k] = x[k]; return q; }
  var IMG = 'img/ck1/';

  E.part('de27', 'mcq', [
    mc('Trong pin điện hóa Zn – Cu, quá trình khử trong pin là', ['Zn^{2+} + 2e → Zn.', 'Cu → Cu^{2+} + 2e.', 'Cu^{2+} + 2e → Cu.', 'Zn → Zn^{2+} + 2e.'], 2,
      'Zn (E° = –0,763 V) là anode, bị oxi hoá: Zn → Zn^{2+} + 2e. Cu (E° = +0,340 V) là cathode, nơi xảy ra sự khử: Cu^{2+} + 2e → Cu. Quá trình khử là Cu^{2+} + 2e → Cu.', { fixed: true }),
    mc('Dãy các ion xếp theo chiều giảm dần tính oxi hoá là (biết trong dãy điện hóa, cặp Fe^{3+}/Fe^{2+} đứng trước cặp Ag^{+}/Ag):', ['Ag^{+}, Cu^{2+}, Fe^{3+}, Fe^{2+}.', 'Fe^{3+}, Cu^{2+}, Ag^{+}, Fe^{2+}.', 'Ag^{+}, Fe^{3+}, Cu^{2+}, Fe^{2+}.', 'Fe^{3+}, Ag^{+}, Cu^{2+}, Fe^{2+}.'], 2,
      'Dãy điện hoá theo thứ tự thế điện cực tăng: Cu^{2+}/Cu (+0,340) < Fe^{3+}/Fe^{2+} (+0,771) < Ag^{+}/Ag (+0,799). Dạng oxi hoá của cặp có thế càng cao thì càng mạnh: Ag^{+} > Fe^{3+} > Cu^{2+} > Fe^{2+} (Fe^{2+}/Fe có E° = –0,440 V thấp nhất).'),
    mc('Trong pin điện hoá, sự oxi hoá', ['chỉ xảy ra ở cực âm.', 'xảy ra ở cực âm và cực dương.', 'chỉ xảy ra ở cực dương.', 'không xảy ra ở cực âm và cực dương.'], 0,
      'Trong pin điện hoá, sự oxi hoá chỉ xảy ra ở anode (cực âm), sự khử chỉ xảy ra ở cathode (cực dương).'),
    mc('Ion halide hầu như không bị điện phân trong dung dịch là', ['Br^{–}.', 'F^{–}.', 'Cl^{–}.', 'I^{–}.'], 1,
      'Ở anode, Cl^{–}, Br^{–}, I^{–} bị oxi hoá thành Cl2, Br2, I2 trước nước. F^{–} có tính khử rất yếu (E°(F2/2F^{–}) = +2,87 V rất lớn), không bị oxi hoá; nước bị oxi hoá thay: 2H2O → O2 + 4H^{+} + 4e.'),
    mc('Điện phân dung dịch nào sau đây sẽ có khí thoát ra ở cả 2 điện cực (ngay lúc mới đầu bắt đầu điện phân)?', ['Cu(NO3)2.', 'FeCl2.', 'K2SO4.', 'FeSO4.'], 2,
      'K2SO4: cathode 2H2O + 2e → H2 + 2OH^{–} (khí H2); anode 2H2O → O2 + 4H^{+} + 4e (khí O2) – có khí ở cả hai điện cực. Với Cu(NO3)2, FeCl2, FeSO4, lúc đầu ở cathode kim loại (Cu, Fe) bám vào điện cực chứ chưa có khí.'),
    mc('Trong công nghiệp, việc tinh chế đồng từ đồng thô được thực hiện bằng phương pháp điện phân dung dịch với anode làm bằng', ['graphite.', 'platinum.', 'thép.', 'đồng thô.'], 3,
      'Tinh chế đồng bằng điện phân dung dịch CuSO4 với anode là đồng thô (tan): Cu → Cu^{2+} + 2e; ở cathode (đồng tinh khiết) Cu^{2+} + 2e → Cu. Các tạp chất mạnh hơn tan vào dung dịch, tạp chất yếu hơn (Ag, Au) rơi xuống thành bùn anode.'),
    mc('Kí hiệu cặp oxi hoá − khử ứng với quá trình khử: Fe^{3+} + 1e → Fe^{2+} là', ['Fe^{3+}/Fe^{2+}.', 'Fe^{2+}/Fe.', 'Fe^{3+}/Fe.', 'Fe^{2+}/Fe^{3+}.'], 0,
      'Cặp oxi hoá – khử viết theo dạng (dạng oxi hoá)/(dạng khử). Ở đây Fe^{3+} là chất oxi hoá, Fe^{2+} là chất khử liên hợp nên cặp là Fe^{3+}/Fe^{2+}.'),
    mc('Cặp oxi hoá – khử nào sau đây có giá trị thế điện cực chuẩn nhỏ hơn 0?', ['Ag^{+}/Ag.', 'Na^{+}/Na.', 'Hg^{2+}/Hg.', 'Cu^{2+}/Cu.'], 1,
      'E°(Na^{+}/Na) = –2,713 V < 0. Còn E°(Ag^{+}/Ag) = +0,799 V; E°(Hg^{2+}/Hg) = +0,854 V; E°(Cu^{2+}/Cu) = +0,340 V đều > 0 (đứng sau hydrogen).'),
    mc('Ion kim loại nào sau đây có tính oxi hóa mạnh nhất', ['Mg^{2+}.', 'Zn^{2+}.', 'Al^{3+}.', 'Cu^{2+}.'], 3,
      'E°: Mg^{2+}/Mg = –2,356 V; Al^{3+}/Al = –1,676 V; Zn^{2+}/Zn = –0,763 V; Cu^{2+}/Cu = +0,340 V. Cu^{2+} có thế cao nhất nên tính oxi hoá mạnh nhất.'),
    mc('Khi điện phân dung dịch gồm CuSO4 1,0 M và H2SO4 0,5 M, quá trình khử đầu tiên xảy ra ở cathode là', ['2H2O + 2e → H2 + 2OH^{–}.', 'Cu^{2+} + 2e → Cu.', 'SO4^{2–} + 4H^{+} + 2e → SO2 + 2H2O.', '2H^{+} + 2e → H2.'], 1,
      'Ở cathode, chất có tính oxi hoá mạnh nhất bị khử trước: Cu^{2+} (E° = +0,340 V) mạnh hơn H^{+} (0,000 V) và nước. Do đó quá trình đầu tiên là Cu^{2+} + 2e → Cu.'),
    mc('Phản ứng nào xảy ra ở cathode trong quá trình điện phân MgCl2 nóng chảy?', ['Sự oxi hoá ion Mg^{2+}.', 'Sự khử ion Mg^{2+}.', 'Sự oxi hoá ion Cl^{–}.', 'Sự khử ion Cl^{–}.'], 1,
      'Cathode (cực âm) xảy ra sự khử cation: Mg^{2+} + 2e → Mg. Anode xảy ra sự oxi hoá: 2Cl^{–} → Cl2 + 2e.'),
    mc('Khi điện phân dung dịch NaCl bằng dòng điện một chiều (với điện cực trơ, có màng ngăn xốp) thì ở cathode xảy ra quá trình', ['oxi hoá H2O thành H^{+} và O2.', 'khử Cl^{–} thành Cl2.', 'oxi hoá Cl^{–} thành Cl2.', 'khử H2O thành H2 và OH^{–}.'], 3,
      'Ở cathode xảy ra sự khử; Na^{+} không bị khử trong dung dịch nên nước bị khử: 2H2O + 2e → H2 + 2OH^{–}. Sự oxi hoá Cl^{–} thành Cl2 xảy ra ở anode.'),
    mc('Một pin điện hoá có điện cực Zn nhúng trong dung dịch ZnSO4 và điện cực Cu nhúng trong dung dịch CuSO4. Sau một thời gian pin đó phóng điện thì khối lượng', ['cả hai điện cực Zn và Cu đều tăng.', 'điện cực Zn giảm còn khối lượng điện cực Cu tăng.', 'điện cực Zn tăng còn khối lượng điện cực Cu giảm.', 'cả hai điện cực Zn và Cu đều giảm.'], 1,
      'Phản ứng của pin: Zn + Cu^{2+} → Zn^{2+} + Cu. Anode Zn tan ra (Zn → Zn^{2+} + 2e) nên khối lượng điện cực Zn giảm; ở cathode Cu^{2+} + 2e → Cu bám lên điện cực Cu nên khối lượng điện cực Cu tăng.'),
    mc('Cho các cặp oxi hoá − khử của các kim loại và thế điện cực chuẩn tương ứng:\nCặp oxi hoá − khử: Li^{+}/Li; Mg^{2+}/Mg; Zn^{2+}/Zn; Ag^{+}/Ag\nThế điện cực chuẩn, V: –3,040; –2,356; –0,762; +0,799\nTrong số các kim loại trên, kim loại có tính khử mạnh nhất là', ['Mg.', 'Zn.', 'Ag.', 'Li.'], 3,
      'Thế điện cực chuẩn càng thấp thì kim loại có tính khử càng mạnh. E°(Li^{+}/Li) = –3,040 V thấp nhất nên Li có tính khử mạnh nhất.'),
    mc('Hai kim loại X, Y và các dung dịch muối chloride của chúng có các phản ứng hóa học sau:\nX + 2YCl3 → XCl2 + 2YCl2;\nY + XCl2 → YCl2 + X.\nPhát biểu nào sau đây là đúng?', ['Kim loại X khử được ion Y^{2+}.', 'Kim loại X có tính khử mạnh hơn kim loại Y.', 'Ion Y^{3+} có tính oxi hóa mạnh hơn ion X^{2+}.', 'Ion Y^{2+} có tính oxi hóa mạnh hơn ion X^{2+}.'], 2,
      'Phản ứng 1: X + 2Y^{3+} → X^{2+} + 2Y^{2+} cho tính oxi hoá Y^{3+} > X^{2+} và tính khử X > Y^{2+}.\nPhản ứng 2: Y + X^{2+} → Y^{2+} + X cho tính oxi hoá X^{2+} > Y^{2+} và tính khử Y > X.\nVậy tính oxi hoá: Y^{3+} > X^{2+} > Y^{2+}. C đúng. A sai (Y khử được X^{2+}, nên X không khử được Y^{2+}); B sai (Y khử mạnh hơn X); D sai (X^{2+} mạnh hơn Y^{2+}).'),
    mc('Cho sức điện động chuẩn của các pin điện hoá: E°(pin T–X) = 2,46 V; E°(pin T–Y) = 2,00 V; E°(pin Z–Y) = 0,90 V (với X, Y, Z, T là 4 kim loại). Dãy sắp xếp các kim loại theo chiều tăng dần tính khử là', ['X < Y < Z < T.', 'Y < T < Z < X.', 'T < Z < Y < X.', 'Z < X < Y < Y.'], 0,
      'Quy ước pin A–B: A là anode (cực âm), B là cathode: E°pin = E°(B) – E°(A).\n• Pin T–X: E°(X) = E°(T) + 2,46.\n• Pin T–Y: E°(Y) = E°(T) + 2,00.\n• Pin Z–Y: E°(Z) = E°(Y) – 0,90 = E°(T) + 1,10.\nSo sánh: E°(X) > E°(Y) > E°(Z) > E°(T). Kim loại có E° càng thấp càng có tính khử mạnh, nên tính khử tăng dần: X < Y < Z < T.', { fixed: true }),
    mc('Cho các cặp oxi hoá – khử và thế điện cực chuẩn tương ứng:\nCặp oxi hóa – khử: Na^{+}/Na; Mg^{2+}/Mg; Al^{3+}/Al; Cu^{2+}/Cu\nThế điện cực chuẩn (V): –2,713; –2,356; –1,676; +0,34\nIon kim loại nào sau đây bị khử tại cathode khi điện phân (với điện graphite) dung dịch muối sulfate tương ứng?', ['Mg^{2+}.', 'Na^{+}.', 'Cu^{2+}.', 'Al^{3+}.'], 2,
      'Trong dung dịch nước, các ion Na^{+}, Mg^{2+}, Al^{3+} (E° rất âm, thấp hơn thế khử của nước) không bị khử, nước bị khử thay: 2H2O + 2e → H2 + 2OH^{–}. Chỉ Cu^{2+} (E° = +0,34 V) bị khử: Cu^{2+} + 2e → Cu.'),
    mc('Điện phân (với điện cực trơ) một dung dịch gồm NaCl và CuSO4 có cùng số mol, đến khi ở cathode xuất hiện bọt khí thì dừng điện phân. Trong cả quá trình điện phân trên, sản phẩm thu được ở anode là', ['khí Cl2 và H2.', 'khí Cl2 và O2.', 'chỉ có khí Cl2.', 'khí H2 và O2.'], 1,
      'Gọi số mol mỗi chất là a. Cathode: Cu^{2+} + 2e → Cu cần 2a mol electron; khi Cu^{2+} hết (nhận 2a mol e) thì bắt đầu có H2 – lúc đó dừng.\nAnode: Cl^{–} (a mol) bị oxi hoá trước: 2Cl^{–} → Cl2 + 2e, cho a mol electron và hết Cl^{–}. Cần thêm a mol electron nữa, do đó nước bị oxi hoá: 2H2O → O2 + 4H^{+} + 4e (a/4 mol O2).\nSản phẩm ở anode là Cl2 và O2.')
  ]);

  E.part('de27', 'tf', [
    tf('Pin điện hoá là một thiết bị có khả năng tạo ra năng lượng điện cho các phản ứng hoá học.', [
      ['Trong pin điện hoá, anode là cực dương, cathode là nơi xảy ra sự oxi hoá.', false, 'Trong pin điện hoá, anode là cực âm, nơi xảy ra sự oxi hoá; cathode là cực dương, nơi xảy ra sự khử. Phát biểu sai cả hai vế.'],
      ['Trong bình điện phân, anode là cực dương, nơi xảy ra quá trình khử.', false, 'Trong bình điện phân anode đúng là cực dương nhưng ở đó xảy ra sự oxi hoá (không phải sự khử).'],
      ['Trong pin điện hoá và bình điện phân, anode là nơi xảy ra quá trình oxi hoá, cathode là nơi xảy ra quá trình khử.', true, 'Ở mọi hệ điện hoá, anode là điện cực xảy ra sự oxi hoá và cathode là điện cực xảy ra sự khử.'],
      ['Các điện cực trong pin điện hoá và bình điện phân khác nhau về bản chất, giống nhau về dấu.', false, 'Ngược lại: bản chất quá trình giống nhau (anode oxi hoá, cathode khử) nhưng dấu khác nhau: pin có anode (–), cathode (+); bình điện phân có anode (+), cathode (–).']]),
    tf('Cho ba thanh kim loại X, Y và Z.\n(1) Nhúng X vào dung dịch muối của Y thấy bề mặt X đổi màu.\n(2) Nhúng Y vào dung dịch HCl thấy có bọt khí tạo thành trên bề mặt Y.\n(3) Nhúng X vào dung dịch muối của Z không thấy hiện tượng xảy ra.\n(4) Nhúng Z vào nước thu được sản phẩm gồm chất khí và dung dịch chứa chất tan.', [
      ['X, Y, Z đều đứng trước hydrogen trong dãy điện hoá.', true, 'Từ (2) Y đứng trước H. Từ (1) X đẩy được Y ra khỏi muối nên X mạnh hơn Y (X đứng trước Y), do đó cũng đứng trước H. Từ (4) Z tác dụng với nước tạo H2 và base nên Z là kim loại rất mạnh (đứng trước H).'],
      ['Z khử được ion của kim loại Y.', true, 'Từ (3): X không đẩy được Z khỏi muối nên Z mạnh hơn X; từ (1) X mạnh hơn Y. Vậy Z > X > Y, Z khử được ion kim loại Y (về mặt dãy điện hoá; trong thực tế Z tác dụng với nước trước).'],
      ['Dãy sắp xếp theo chiều giảm dần tính khử: Z > Y > X.', false, 'Đúng phải là Z > X > Y (X đẩy được Y khỏi muối nên X mạnh hơn Y), không phải Z > Y > X.'],
      ['Z khử được ion H^{+} tạo thành H2.', true, 'Z phản ứng với nước giải phóng H2 nên Z đứng trước H, khử được H^{+} thành H2 (còn dễ hơn với acid).']]),
    tf('Xét quá trình hoạt động của một pin điện hoá Cu – Ag. Cho thế điện cực chuẩn của các cặp Cu^{2+}/Cu và Ag^{+}/Ag lần lượt là +0,340 V và +0,799 V.', [
      ['Giá trị sức điện động chuẩn của pin điện hoá trên là 0,459 V.', true, 'E°pin = E°(Ag^{+}/Ag) – E°(Cu^{2+}/Cu) = 0,799 – 0,340 = 0,459 V.'],
      ['Ở anode xảy ra quá trình oxi hoá Cu, ở cathode xảy ra quá trình khử Ag^{+}.', true, 'Cu có E° thấp hơn nên là anode: Cu → Cu^{2+} + 2e; Ag là cathode: Ag^{+} + e → Ag.'],
      ['Điện cực Cu tăng khối lượng, điện cực Ag giảm khối lượng.', false, 'Ngược lại: điện cực Cu (anode) bị tan nên giảm khối lượng, điện cực Ag (cathode) có Ag bám vào nên tăng khối lượng.'],
      ['Phản ứng hoá học xảy ra trong pin: Cu + 2Ag^{+} → Cu^{2+} + 2Ag.', true, 'Cộng hai nửa phản ứng (Ag^{+} + e → Ag nhân 2): Cu + 2Ag^{+} → Cu^{2+} + 2Ag.']]),
    tf('Điện phân dung dịch chứa 0,1 mol CuSO4 và 0,2 mol NaCl (với điện cực trơ, màng ngăn xốp) đến khi nước bắt đầu bị điện phân ở cả hai điện cực.', [
      ['Dung dịch sau điện phân làm quỳ tím chuyển màu xanh.', false, 'Đến lúc nước bắt đầu điện phân ở cả hai điện cực: Cu^{2+} (0,1 mol) hết, Cl^{–} (0,2 mol) hết. Phương trình: CuSO4 + 2NaCl → Cu + Cl2 + Na2SO4. Dung dịch chỉ còn Na2SO4 (trung tính) nên quỳ tím không đổi màu.'],
      ['Thứ tự điện phân ở cathode là Cu^{2+}, H2O.', true, 'Cu^{2+} (E° = +0,340 V) bị khử trước; Na^{+} không bị khử; khi hết Cu^{2+} thì nước bị khử: 2H2O + 2e → H2 + 2OH^{–}.'],
      ['Ở anode, số mol Cl2 tạo ra gấp bốn lần số mol O2.', false, 'n(e) trao đổi ở cathode để khử hết 0,1 mol Cu^{2+} là 0,2 mol; ở anode 0,2 mol Cl^{–} → 0,1 mol Cl2 cũng cho đúng 0,2 mol e. Lúc nước bắt đầu bị điện phân ở cả hai điện cực thì ở anode chỉ có 0,1 mol Cl2, chưa có O2 (n(O2) = 0), nên không thể nói Cl2 gấp bốn lần O2.'],
      ['Thứ tự điện phân ở anode là H2O, Cl^{–}.', false, 'Ở anode, Cl^{–} bị oxi hoá trước nước (2Cl^{–} → Cl2 + 2e), sau khi hết Cl^{–} nước mới bị oxi hoá. Thứ tự đúng là Cl^{–}, H2O.']])
  ]);

  E.part('de27', 'short', [
    sh('Cho biết:\nCặp oxi hoá – khử: Cu^{2+}/Cu; Ag^{+}/Ag; Fe^{2+}/Fe; Ni^{2+}/Ni\nThế điện cực chuẩn, V: +0,340; +0,799; –0,44; –0,257\nTrong các kim loại Cu, Ag, Fe và Ni. Số kim loại khử được ion H^{+} trong dung dịch ở điều kiện chuẩn là bao nhiêu?', 2,
      'Kim loại khử được H^{+} (giải phóng H2) khi E° của cặp kim loại thấp hơn E°(2H^{+}/H2) = 0,000 V. Fe (–0,44 V) và Ni (–0,257 V) thoả mãn: Fe + 2H^{+} → Fe^{2+} + H2; Ni + 2H^{+} → Ni^{2+} + H2. Cu (+0,340 V) và Ag (+0,799 V) không khử được H^{+}. Có 2 kim loại. Đáp số: 2.'),
    sh('Cho dãy các kim loại và ion sau: Mg, Fe, Mg^{2+}, Fe^{2+} và Fe^{3+}. Có bao nhiêu cặp oxi hóa – khử có thể tạo ra từ các kim loại và ion đó?', 3,
      'Các cặp oxi hoá – khử gồm dạng oxi hoá và dạng khử liên hợp của cùng một nguyên tố: Mg^{2+}/Mg, Fe^{2+}/Fe và Fe^{3+}/Fe^{2+}. Có 3 cặp. Đáp số: 3.'),
    sh('Cho dãy các cation: Na^{+}, Mg^{2+}, Ag^{+} và Cu^{2+}. Số cation bị điện phân trong dung dịch khi sử dụng điện cực graphite là bao nhiêu?', 2,
      'Na^{+} và Mg^{2+} (E° rất âm) không bị khử trong dung dịch nước (nước bị khử thay). Ag^{+} (E° = +0,799 V) và Cu^{2+} (E° = +0,340 V) bị khử ở cathode: Ag^{+} + e → Ag; Cu^{2+} + 2e → Cu. Có 2 cation. Đáp số: 2.'),
    sh('Nếu thế khử chuẩn của điện cực dương là 0,80 V và thế khử chuẩn của điện cực âm là –0,76 V thì sức điện động chuẩn của pin Galvani tạo từ hai điện cực trên là bao nhiêu?', 1.56,
      'E°pin = E°(cực dương) – E°(cực âm) = 0,80 – (–0,76) = 1,56 V. Đáp số: 1,56.'),
    sh('Ở trạng thái chuẩn, pin Ni – Sn có sức điện động 0,12 V, pin Zn – Cu có sức điện động 1,102 V, pin Sn – Cu có sức điện động 0,597 V. Sức điện động chuẩn của pin Zn – Ni bằng bao nhiêu (V, lấy 2 số sau dấu phẩy)?', 0.385,
      'Quy ước pin A–B: E°pin = E°(B) – E°(A) (A là anode). Từ các dữ kiện của đề:\nE°(Sn) – E°(Ni) = 0,12 (1); E°(Cu) – E°(Zn) = 1,102 (2); E°(Cu) – E°(Sn) = 0,597 (3).\nPin Zn–Ni: E° = E°(Ni) – E°(Zn) = [E°(Cu) – E°(Zn)] – [E°(Cu) – E°(Sn)] – [E°(Sn) – E°(Ni)] = 1,102 – 0,597 – 0,12 = 0,385 V ≈ 0,39 V.\n(Lưu ý: với số liệu thực E°(Sn^{2+}/Sn) = –0,137 V thì pin Sn–Cu là 0,477 V và pin Zn–Ni là 0,505 V; ở đây tính theo đúng các số liệu đề cho.) Đáp số: 0,385 ≈ 0,39.', 0.006),
    sh('Điện phân V lít dung dịch CuCl2 0,5 M với điện cực trơ. Khi dừng điện phân thu được dung dịch X và 1,86 lít khí Cl2 (đkc) duy nhất ở anode. Toàn bộ dung dịch X tác dụng vừa đủ với 12,6 gam Fe. Giá trị của V là bao nhiêu?', 0.6,
      'Ở điều kiện chuẩn (đkc: 25 °C, 1 bar) 1 mol khí chiếm 24,79 L: n(Cl2) = 1,86 : 24,79 = 0,075 mol. Phương trình điện phân: CuCl2 → Cu + Cl2, do đó n(CuCl2 bị điện phân) = 0,075 mol.\nDung dịch X còn CuCl2 dư, phản ứng với Fe: Fe + CuCl2 → FeCl2 + Cu. n(Fe) = 12,6 : 56 = 0,225 mol → n(CuCl2 dư) = 0,225 mol.\nn(CuCl2 ban đầu) = 0,075 + 0,225 = 0,3 mol → V = 0,3 : 0,5 = 0,6 L. Đáp số: 0,6.')
  ]);
})(window);
