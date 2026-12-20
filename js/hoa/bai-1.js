/* Săn quái Hóa 12 · Chương 1 và 2: ester, xà phòng, đường, tinh bột. Cách khai báo: xem đầu js/hoa/loi.js */
(function (g) {
  'use strict';
  var SQ = g.SanQuai, so = SQ.so, H = SQ.hien;
  function lam(x, dp) { return g.Chem.round(x, dp); }

  // ======================================================== ESTER – CHẤT BÉO
  var ALC = [['CH3OH', 'methyl alcohol', 32, 74, 'methyl acetate'], ['C2H5OH', 'ethyl alcohol', 46, 88, 'ethyl acetate'], ['C5H11OH', 'isoamyl alcohol', 88, 130, 'isoamyl acetate (dầu chuối)']];
  SQ.bai({
    id: 'ester', quai: 'Quái Dầu Chuối', loi: 'Thơm mùi isoamyl acetate, trơn tuột như dầu.',
    meo: [
      { k: 'ten', t: 'Đọc tên ester', meo: 'Nhìn *sau chữ O* đọc trước, phần acid đọc sau, đuôi *–ate*.',
        ro: 'CH3COO–C2H5: sau O là C2H5 nên đọc ethyl; phần acid CH3COO là của acetic acid nên đọc acetate. Ghép lại: ethyl acetate.',
        q: '21m1 22m1 24m1 25m1 29m1',
        hoi: [
          ['chon', 'CH3CH2COOCH3 đọc là gì?', ['methyl propionate', 'ethyl acetate', 'propyl acetate', 'methyl acetate'], 'Sau O là CH3: methyl. Phần acid CH3CH2COO: propionate.'],
          ['ghep', 'Nối công thức với tên', [['HCOOCH3', 'methyl formate'], ['CH3COOC2H5', 'ethyl acetate'], ['C2H5COOCH3', 'methyl propionate'], ['CH3COOC3H7', 'propyl acetate']], 'HCOO là formate, CH3COO là acetate, C2H5COO là propionate.']
        ] },
      { k: 'mui', t: 'Mùi của ester', meo: 'Bé *A-mi* ăn chuối, bé *Bơ* ăn dứa, cô *Ben* cài hoa nhài.',
        ro: 'Iso*amyl* acetate: chuối chín. Ethyl *butyrate* (butyric acid có trong bơ) và ethyl propionate: dứa. *Ben*zyl acetate: hoa nhài. Còn methyl salicylate là mùi dầu gió.',
        q: '21m1 24s6',
        hoi: [
          ['ghep', 'Nối ester với mùi', [['isoamyl acetate', 'chuối chín'], ['ethyl butyrate', 'dứa'], ['benzyl acetate', 'hoa nhài'], ['methyl salicylate', 'dầu gió']]],
          ['chon', 'Dầu chuối là ester nào?', ['isoamyl acetate', 'ethyl butyrate', 'benzyl acetate', 'methyl salicylate'], 'Bé A-mi ăn chuối: isoamyl.']
        ] },
      { k: 'beo', t: 'Thế nào mới là chất béo', meo: 'Một glycerol ôm *3 acid béo*. Acid phải *dài* (12 tới 24 C) mới gọi là béo.',
        ro: '(CH3COO)3C3H5 cũng là ester của glycerol, nhưng acetic acid chỉ có 2 C nên không phải chất béo.',
        q: '21m3 23m2',
        hoi: [
          ['chon', 'Chất nào là chất béo?', ['(C17H33COO)3C3H5', '(CH3COO)3C3H5', 'C17H33COOC2H5', 'C3H5(OH)3'], 'Triolein: glycerol ôm 3 gốc oleic C17. Ba chất kia: acid quá ngắn, không có glycerol, không có acid béo.'],
          ['loai', 'Chất béo hay không?', ['Chất béo', 'Không phải'], [['(C15H31COO)3C3H5', 0], ['(C17H35COO)3C3H5', 0], ['(HCOO)3C3H5', 1], ['C17H35COOCH3', 1]]]
        ] },
      { k: 'no', t: 'Gốc acid béo no hay không no', meo: 'C17 mà H *35* là no, *33* có một nối đôi, *31* có hai nối đôi.',
        ro: 'Bớt 2 H là thêm 1 nối đôi: stearic C17H35, oleic C17H33, linoleic C17H31. Palmitic C15H31 cũng no, chỉ ngắn hơn. No thì rắn (mỡ); không no thì lỏng (dầu) và làm mất màu nước bromine.',
        q: '23m2',
        hoi: [
          ['loai', 'Chất nào làm mất màu nước bromine?', ['Mất màu', 'Không'], [['(C17H33COO)3C3H5', 0], ['(C17H31COO)3C3H5', 0], ['(C17H35COO)3C3H5', 1], ['(C15H31COO)3C3H5', 1]]],
          ['chon', 'Gốc C17H31– có mấy liên kết C=C?', ['Hai', 'Không có', 'Một', 'Ba'], '35 là no, bớt 4 H còn 31 nên có 2 nối đôi.']
        ] },
      { k: 'dauMo', t: 'Dầu thành mỡ', meo: 'Dầu muốn đông lại thì *bơm H2*.',
        ro: 'Hydrogen hóa (Ni, t°, p): H2 cộng vào C=C, chất béo lỏng không no thành chất béo rắn no. Bơ nhân tạo làm theo cách này.',
        q: '24m3',
        hoi: [['chon', 'Làm bơ nhân tạo từ dầu thực vật bằng phản ứng nào?', ['Hydrogen hóa', 'Xà phòng hóa', 'Ester hóa', 'Thủy phân trong acid'], 'Cộng H2 vào nối đôi thì dầu đông lại.']] },
      { k: 'thuyphan', t: 'Thủy phân: acid khác kiềm', meo: 'Acid thì *lưng chừng*, kiềm thì *sạch bách*.',
        ro: 'Trong acid: phản ứng thuận nghịch, còn ester thừa, ra RCOOH. Trong kiềm (xà phòng hóa): một chiều, ester hết sạch, ra muối RCOONa hoặc RCOOK.',
        q: '24m2 22t1 23m2',
        hoi: [
          ['loai', 'Của phản ứng nào?', ['Trong acid', 'Trong kiềm'], [['Thuận nghịch', 0], ['Một chiều', 1], ['Ra RCOOH', 0], ['Ra muối RCOONa', 1], ['Lớp ester tan hết', 1]]],
          ['chon', 'CH3COOC2H5 đun với KOH dư thu được', ['CH3COOK và C2H5OH', 'CH3COOH và C2H5OH', 'C2H5COOK và CH3OH', 'CH3COOK và CH3OH'], 'Kiềm dư nên acid thành muối hết, không còn CH3COOH.']
        ] },
      { k: 'sauO', t: 'Ester này ra alcohol gì', meo: 'Sau O là gì thì ra *alcohol đó*. Riêng *–OCH=CH2* ra aldehyde.',
        ro: '–OCH3 ra CH3OH, –OC2H5 ra C2H5OH. Còn CH2=CH–OH không bền, tự đổi thành CH3CHO.',
        q: '23s3 29m1',
        hoi: [
          ['loai', 'Thủy phân trong NaOH có ra CH3OH không?', ['Ra CH3OH', 'Ra chất khác'], [['HCOOCH3', 0], ['CH2=CHCOOCH3', 0], ['CH3COOCH=CH2', 1], ['C2H5COOC2H5', 1]], 'Chỉ cần nhìn phần sau O.'],
          ['chon', 'CH3COOCH=CH2 + NaOH cho CH3COONa và', ['CH3CHO', 'C2H5OH', 'CH3OH', 'C2H4'], 'Vinyl alcohol không bền, chuyển thành acetaldehyde.']
        ] },
      { k: 'dieuche', t: 'Điều chế ethyl acetate', meo: 'Bình cầu phải đủ ba món: *acid, alcohol, H2SO4 đặc*.',
        ro: 'H2SO4 đặc vừa xúc tác vừa hút nước nên kéo phản ứng về phía ester. Ester bay hơi, qua ống sinh hàn thì ngưng tụ lại ở bình hứng.',
        q: '24m4',
        hoi: [
          ['chon', 'Bình cầu điều chế ethyl acetate chứa gì?', ['CH3COOH, C2H5OH, H2SO4 đặc', 'CH3COOH, C2H5OH', 'CH3COOH, CH3OH, H2SO4 đặc', 'CH3COONa, C2H5OH, NaOH'], 'Thiếu H2SO4 đặc là thiếu một món.'],
          ['chon', 'H2SO4 đặc để làm gì?', ['Vừa xúc tác vừa hút nước', 'Chỉ để làm nóng bình', 'Trung hòa ester', 'Giúp ester tan trong nước']]
        ] },
      { k: 'tan', t: 'Ester và nước', meo: 'Đuôi càng *dài* càng *ghét nước*.',
        ro: 'Ester ít tan và nhẹ hơn nước nên nổi lên trên. Trong cùng một dãy, ester nhiều C nhất là chất tan kém nhất.',
        q: '25m12 22t1',
        hoi: [
          ['xep', 'Xếp độ tan trong nước giảm dần', ['HCOOC2H5', 'CH3COOC2H5', 'C2H5COOC2H5', 'C3H7COOC2H5'], 'Gốc hydrocarbon dài dần nên tan kém dần.'],
          ['chon', 'Đổ ethyl acetate vào nước, lắc rồi để yên thì', ['ester nổi thành lớp trên', 'ester chìm xuống đáy', 'tan hết, trong suốt', 'sủi bọt khí']]
        ] },
      { k: 'dot', t: 'Đốt cháy ester', meo: 'Đốt ester *no, đơn chức, mạch hở*: CO2 bằng H2O. Thiếu một chữ là *dính bẫy*.',
        ro: 'C_{n}H_{2n}O2 có H gấp đôi C nên ra bao nhiêu mol CO2 thì ra bấy nhiêu mol H2O. Ester no đa chức ít H hơn nên CO2 nhiều hơn H2O.',
        q: '25m17 29m17',
        hoi: [
          ['chon', 'Câu nào đúng?', ['Đốt ester no, đơn chức, mạch hở được số mol CO2 bằng số mol H2O', 'Đốt ester no, mạch hở nào cũng được số mol CO2 bằng số mol H2O', 'Đốt ester nào cũng được số mol CO2 bằng số mol H2O', 'Đốt ester nào cũng được số mol H2O lớn hơn số mol CO2'], 'Câu thứ hai thiếu chữ “đơn chức”, đề 29 gài đúng chỗ này.'],
          ['so', 'Đốt 0,1 mol CH3COOCH3 được bao nhiêu mol H2O?', 0.3, 'mol', 'C3H6O2 có 3 C và 6 H: 0,3 mol CO2 và 0,3 mol H2O.']
        ] },
      { k: 'hcoo', t: 'Ester biết tráng bạc', meo: '*HCOO–* là aldehyde trá hình.',
        ro: 'HCOO–R có sẵn nhóm H–C=O nên ester của formic acid tráng bạc được như aldehyde. Các ester khác thì không.',
        q: '25m17',
        hoi: [['chon', 'Ester nào tráng bạc được?', ['HCOOCH3', 'CH3COOCH3', 'CH3COOC2H5', 'C2H5COOCH3']]] },
      { k: 'k', t: 'Độ bất bão hòa k', meo: 'k = (2C + 2 − H) : 2. Vòng benzene *ăn sẵn 4*, mỗi C=O *thêm 1*.',
        ro: 'Aspirin C9H8O4: (18 + 2 − 8) : 2 = 6, đúng bằng 4 của vòng cộng 2 nhóm C=O. Có –COOH và –OH phenol là tạp chức (nhiều loại nhóm), không phải đa chức (nhiều nhóm giống nhau).',
        q: '25t1',
        hoi: [
          ['so', 'Salicylic acid C7H6O3 có k bằng mấy?', 5, '', '(14 + 2 − 6) : 2 = 5, tức 4 của vòng và 1 của C=O.'],
          ['chon', 'HO–C6H4–COOH thuộc loại', ['tạp chức', 'đa chức', 'đơn chức', 'hydrocarbon'], 'Hai loại nhóm khác nhau: –OH phenol và –COOH.']
        ] },
      { k: 'M', t: 'M của ester quen mặt', meo: '60, 74, *88*, 102: thêm một CH2 là cộng 14.',
        ro: 'HCOOCH3 60, CH3COOCH3 74, CH3COOC2H5 88, C2H5COOC2H5 102. Ethyl acetate là con số phát tài: 88.',
        q: '22s1',
        hoi: [['so', 'Phân tử khối của ethyl acetate?', 88], ['so', 'Phân tử khối của methyl acetate?', 74, '', '88 bớt một CH2 còn 74.']] }
    ],
    cach: [
      { k: 'hieusuat', t: 'Hiệu suất ester hóa', dau: 'Đề cho khối lượng *cả acid lẫn alcohol*, rồi cho khối lượng ester thu được.',
        buoc: ['Đổi cả hai chất ra mol', 'Chọn chất ít mol hơn', 'Tính khối lượng ester theo chất đó', 'Lấy thực tế chia lý thuyết, nhân 100%'],
        q: '24s6', mau: { a: 12, i: 2, b: 13.2, e: 11.7 },
        rand: function (r) {
          var i = r.int(0, 2), x = ALC[i], n1 = r.pick([0.2, 0.25, 0.3, 0.4, 0.5]), n2 = r.pick([0.15, 0.2, 0.25, 0.3, 0.4].filter(function (n) { return n !== n1; }));
          return { a: lam(60 * n1, 2), i: i, b: lam(x[2] * n2, 2), e: lam(Math.min(n1, n2) * x[3] * r.pick([50, 60, 65, 70, 75, 80]) / 100, 2) };
        },
        lam: function (p) {
          var x = ALC[p.i], n1 = p.a / 60, n2 = p.b / x[2], it = Math.min(n1, n2), lt = it * x[3], hs = p.e / lt * 100;
          return { de: 'Đun ' + H(p.a) + ' g acetic acid với ' + H(p.b) + ' g ' + x[1] + ' (' + x[0] + '), có H2SO4 đặc. Thu được ' + H(p.e) + ' g ' + x[4] + '. Hiệu suất phản ứng là bao nhiêu %?',
            b: [so('Số mol CH3COOH (M = 60)?', n1, 'mol', H(p.a) + ' : 60 = ' + H(n1) + ' mol'),
              so('Số mol ' + x[0] + ' (M = ' + x[2] + ')?', n2, 'mol', H(p.b) + ' : ' + x[2] + ' = ' + H(n2) + ' mol'),
              ['chon', 'Tính ester theo chất nào?', n1 < n2 ? ['CH3COOH', x[0]] : [x[0], 'CH3COOH'], 'Chất ít mol hơn (' + H(it) + ' mol) hết trước nên quyết định lượng ester.'],
              so('Nếu phản ứng hoàn toàn thì được bao nhiêu gam ester (M = ' + x[3] + ')?', lt, 'g', H(it) + ' × ' + x[3] + ' = ' + H(lt) + ' g'),
              so('Vậy hiệu suất là bao nhiêu %?', hs, '%', H(p.e) + ' : ' + H(lt) + ' × 100% = ' + H(lam(hs, 1)) + '%', 0.7)] };
        } },
      { k: 'nguoc', t: 'Cần bao nhiêu nguyên liệu', dau: 'Đề cho lượng *sản phẩm*, hỏi lượng *nguyên liệu*. Nhớ: *xuôi thì nhân, ngược thì chia* hiệu suất.',
        buoc: ['Tính tổng khối lượng sản phẩm cần có', 'Đổi sang nguyên liệu theo tỉ lệ M', 'Đi ngược nên chia cho hiệu suất'],
        q: '25s5', mau: { hop: 1000000, chai: 12, g: 2.16, hs: 80 },
        rand: function (r) { return { hop: r.pick([200000, 500000, 800000, 1500000]), chai: r.pick([6, 10, 12]), g: r.pick([1.8, 2.16, 2.4, 1.52]), hs: r.pick([70, 75, 80, 85, 90]) }; },
        lam: function (p) {
          var sp = p.hop * p.chai * p.g / 1e6, lt = sp * 138 / 152, m = lt / (p.hs / 100);
          return { de: 'Mỗi chai dầu gió có ' + H(p.g) + ' g methyl salicylate. Cần làm ' + H(p.hop) + ' hộp, mỗi hộp ' + p.chai + ' chai.\nHOC6H4COOH (M = 138) + CH3OH ⇌ HOC6H4COOCH3 (M = 152) + H2O, hiệu suất ' + p.hs + '%.\nCần bao nhiêu tấn salicylic acid? Làm tròn đến hàng phần mười.',
            b: [so('Tổng khối lượng methyl salicylate là bao nhiêu tấn?', sp, 'tấn', H(p.hop) + ' × ' + p.chai + ' × ' + H(p.g) + ' g = ' + H(sp) + ' tấn'),
              so('Nếu hiệu suất 100% thì cần bao nhiêu tấn salicylic acid?', lt, 'tấn', 'Cứ 152 g sản phẩm cần 138 g acid: ' + H(sp) + ' × 138 : 152 = ' + H(lt) + ' tấn'),
              ['chon', 'Giờ xử lý hiệu suất ' + p.hs + '% thế nào?', ['Chia cho ' + H(p.hs / 100), 'Nhân với ' + H(p.hs / 100)], 'Phản ứng bị hao hụt nên phải cho vào nhiều hơn lý thuyết: chia.'],
              so('Vậy cần bao nhiêu tấn salicylic acid?', m, 'tấn', H(lt) + ' : ' + H(p.hs / 100) + ' = ' + H(lam(m, 1)) + ' tấn', Math.max(0.06, m * 0.006))] };
        } },
      { k: 'haichang', t: 'Hai phản ứng nối nhau', dau: 'Có phản ứng (a), (b) và *mỗi cái một hiệu suất*. Đi lùi từng chặng, mỗi chặng chia một lần.',
        buoc: ['Đổi sản phẩm ra mol', 'Lùi qua phản ứng (b), chia hiệu suất (b)', 'Lùi tiếp qua phản ứng (a), chia hiệu suất (a)', 'Gom khí của các phản ứng rồi nhân 24,79'],
        q: '29m18', mau: { v: 2000, a: 80, b: 80, hoi: 'CO' },
        rand: function (r) { return { v: r.pick([1000, 1500, 2000, 3000]), a: r.pick([75, 80, 85, 90]), b: r.pick([70, 75, 80, 90]), hoi: r.pick(['H2', 'CO']) }; },
        lam: function (p) {
          var n = p.v * 1.05 / 60, nb = n / (p.b / 100), na = nb / (p.a / 100), k = p.hoi === 'H2' ? 2 * na : na + nb, V = k * 24.79;
          return { de: 'Làm acetic acid từ khí than:\n(a) CO + 2H2 → CH3OH, hiệu suất ' + p.a + '%\n(b) CH3OH + CO → CH3COOH, hiệu suất ' + p.b + '%\nMuốn có ' + H(p.v) + ' lít CH3COOH (D = 1,05 g/mL) thì cần bao nhiêu m³ khí ' + p.hoi + ' (đkc)? Làm tròn đến hàng đơn vị.',
            b: [so('Số kmol CH3COOH cần có?', n, 'kmol', H(p.v) + ' × 1,05 : 60 = ' + H(n) + ' kmol'),
              so('Lùi qua (b): cần bao nhiêu kmol CH3OH?', nb, 'kmol', H(n) + ' : ' + H(p.b / 100) + ' = ' + H(nb) + ' kmol. Phản ứng (b) cũng tốn đúng ngần ấy CO.'),
              so('Lùi qua (a): cần bao nhiêu kmol CO cho phản ứng (a)?', na, 'kmol', H(nb) + ' : ' + H(p.a / 100) + ' = ' + H(na) + ' kmol'),
              so('Tổng số kmol ' + p.hoi + '?', k, 'kmol', p.hoi === 'H2' ? 'Một CO đi với 2H2: 2 × ' + H(na) + ' = ' + H(k) + ' kmol' : 'CO dùng ở cả (a) và (b): ' + H(na) + ' + ' + H(nb) + ' = ' + H(k) + ' kmol'),
              so('Vậy cần bao nhiêu m³ ' + p.hoi + '?', V, 'm³', H(k) + ' × 24,79 = ' + H(V) + ' m³')] };
        } }
    ]
  });

  // ======================================================== XÀ PHÒNG
  var BEO = [['triolein', '(C17H33COO)3C3H5', 884, 'C17H33COONa', 304], ['tristearin', '(C17H35COO)3C3H5', 890, 'C17H35COONa', 306], ['tripalmitin', '(C15H31COO)3C3H5', 806, 'C15H31COONa', 278]];
  SQ.bai({
    id: 'xaphong', quai: 'Trùm Bọt', loi: 'Đầu thích nước, đuôi thích dầu, ghét nhất nước cứng.',
    meo: [
      { k: 'lagi', t: 'Xà phòng là gì', meo: 'Xà phòng = *acid béo* + *Na* hoặc *K*.',
        ro: 'C17H35COONa là xà phòng. CH3COONa thì không, vì acetic acid không phải acid béo. Muối calcium của acid béo không tan nên cũng không dùng được. Việc chính của xà phòng là tẩy rửa.',
        q: '21m2 29m2 25m14',
        hoi: [
          ['chon', 'Chất nào là xà phòng?', ['C17H35COONa', 'CH3COONa', '(C17H35COO)2Ca', 'CH3[CH2]11C6H4SO3Na'], 'Phải vừa là acid béo vừa là muối Na hoặc K.'],
          ['chon', 'Kim loại trong xà phòng là', ['sodium hoặc potassium', 'chỉ sodium', 'calcium', 'magnesium']]
        ] },
      { k: 'nongnoc', t: 'Vì sao xà phòng kéo được vết dầu', meo: 'Phân tử xà phòng là *con nòng nọc*: đầu thích nước, đuôi thích dầu.',
        ro: 'Đuôi hydrocarbon dài (kị nước) cắm vào vết dầu, đầu –COO^{–}Na^{+} (ưa nước) quay ra ngoài. Nước kéo cái đầu, cả đám dầu trôi theo.',
        q: '22m17 25m14 25m2',
        hoi: [
          ['loai', 'Đầu hay đuôi?', ['Đầu ưa nước', 'Đuôi kị nước'], [['–COO^{–}Na^{+}', 0], ['–SO3^{–}Na^{+}', 0], ['C17H35–', 1], ['Cắm vào vết dầu', 1], ['Quay ra phía nước', 0]]],
          ['chon', 'Phần nào của xà phòng chui vào vết dầu?', ['Đuôi hydrocarbon kị nước', 'Đầu –COONa ưa nước', 'Cả hai phần', 'Ion Na^{+}'], 'Dầu ưa dầu: đuôi hydrocarbon giống dầu nên cắm vào được.']
        ] },
      { k: 'cung', t: 'Xà phòng và nước cứng', meo: 'Xà phòng gặp *nước cứng* là *vón cục*. Chất giặt tổng hợp thì không sao.',
        ro: 'Ca^{2+}, Mg^{2+} trong nước cứng kết tủa với gốc acid béo, vừa mất bọt vừa bám cặn lên vải. Bù lại, xà phòng dễ bị vi sinh vật phân hủy, còn chất giặt tổng hợp khó phân hủy hơn.',
        q: '22m17 25m14 22m14',
        hoi: [
          ['loai', 'Của ai?', ['Xà phòng', 'Chất giặt rửa tổng hợp'], [['Vón cục trong nước cứng', 0], ['Vẫn giặt tốt trong nước cứng', 1], ['Dễ phân hủy sinh học', 0], ['Khó phân hủy hơn', 1]]],
          ['chon', 'Xà phòng mất tác dụng trong nước cứng vì tạo ra', ['muối Ca, Mg của acid béo không tan', 'glycerol', 'acid béo tự do', 'khí CO2']]
        ] },
      { k: 'S', t: 'Nhận mặt chất giặt rửa tổng hợp', meo: 'Thấy *S* là *tổng hợp*: –OSO3Na hoặc –C6H4SO3Na, và đuôi phải dài.',
        ro: 'Xà phòng kết thúc bằng –COONa, –COOK. Chất giặt tổng hợp kết thúc bằng –SO3Na. C2H5OSO3Na có S nhưng đuôi cụt ngủn nên không giặt được.',
        q: '22m14 24m5 29s1 25m2',
        hoi: [
          ['loai', 'Xếp vào nhóm nào?', ['Xà phòng', 'Giặt rửa tổng hợp', 'Không phải cả hai'], [['C15H31COOK', 0], ['CH3[CH2]11OSO3Na', 1], ['CH3[CH2]11C6H4SO3Na', 1], ['C2H5OSO3Na', 2], ['C17H35COONa', 0]]],
          ['chon', 'CH3[CH2]11C6H4SO3Na là', ['chất giặt rửa tổng hợp', 'xà phòng', 'chất béo', 'chất giặt rửa tự nhiên'], 'Đuôi dài, đầu có S.']
        ] },
      { k: 'daunhot', t: 'Dầu ăn khác dầu nhớt', meo: 'Dầu *ăn* là ester, dầu *nhớt* là hydrocarbon. NaOH chỉ xử được dầu ăn.',
        ro: 'Dầu luyn, dầu nhớt không bị thủy phân nên acid hay kiềm đều bó tay. Phải dùng chất giặt rửa để kéo nó ra khỏi vải.',
        q: '25m2',
        hoi: [
          ['loai', 'Bản chất là gì?', ['Chất béo (ester)', 'Hydrocarbon'], [['Dầu ăn', 0], ['Mỡ heo', 0], ['Dầu nhớt', 1], ['Dầu hỏa', 1]]],
          ['chon', 'Áo dính dầu nhớt, tẩy bằng gì?', ['Chất giặt rửa tổng hợp', 'Dung dịch NaOH', 'Dung dịch HCl', 'Nước muối']]
        ] },
      { k: 'nguon', t: 'Cái gì làm từ dầu mỏ', meo: 'Trong nhà tắm, chỉ *bồ hòn, bồ kết* là không ra từ dầu mỏ.',
        ro: 'Từ dầu mỏ tách được alkane, rồi đi tiếp tới acid béo, xà phòng, glycerol (từ propylene) và chất giặt rửa tổng hợp. Chất giặt rửa tự nhiên thì lấy từ cây.',
        q: '24s1',
        hoi: [['loai', 'Lấy từ đâu?', ['Làm được từ dầu mỏ', 'Lấy từ cây'], [['Chất giặt rửa tổng hợp', 0], ['Glycerol', 0], ['Nước bồ kết', 1], ['Nước bồ hòn', 1], ['Acid béo', 0]], 'Acid béo: oxi hóa alkane mạch dài. Glycerol: đi từ propylene.']] }
    ],
    cach: [
      { k: 'muoi', t: 'Từ chất béo ra xà phòng', dau: 'Cho khối lượng chất béo, hỏi khối lượng muối. Nhớ *1 béo ra 3 muối*.',
        buoc: ['Đổi chất béo ra mol', 'Nhân 3 ra mol muối', 'Nhân M ra khối lượng muối', 'Đi xuôi nên nhân hiệu suất'],
        q: '23s4', mau: { i: 0, m: 88.4, hs: 75 },
        rand: function (r) { var i = r.int(0, 2); return { i: i, m: lam(BEO[i][2] * r.pick([0.05, 0.1, 0.15, 0.2, 0.25]), 2), hs: r.pick([70, 75, 80, 85, 90]) }; },
        lam: function (p) {
          var x = BEO[p.i], n = p.m / x[2], lt = 3 * n * x[4], m = lt * p.hs / 100;
          return { de: 'Đun ' + H(p.m) + ' kg ' + x[0] + ' ' + x[1] + ' với NaOH dư. Hiệu suất ' + p.hs + '%. Thu được bao nhiêu kg ' + x[3] + '? Làm tròn đến hàng phần mười.',
            b: [so('Số kmol ' + x[0] + ' (M = ' + x[2] + ')?', n, 'kmol', H(p.m) + ' : ' + x[2] + ' = ' + H(n) + ' kmol'),
              so('Vậy được bao nhiêu kmol muối?', 3 * n, 'kmol', 'Một chất béo có 3 gốc acid: 3 × ' + H(n) + ' = ' + H(3 * n) + ' kmol'),
              so('Lý thuyết được bao nhiêu kg ' + x[3] + ' (M = ' + x[4] + ')?', lt, 'kg', H(3 * n) + ' × ' + x[4] + ' = ' + H(lt) + ' kg'),
              so('Thực tế, với hiệu suất ' + p.hs + '%, được bao nhiêu kg?', m, 'kg', H(lt) + ' × ' + H(p.hs / 100) + ' = ' + H(lam(m, 1)) + ' kg')] };
        } },
      { k: 'btkl', t: 'Bảo toàn khối lượng khi xà phòng hóa', dau: 'Cho chất béo, số mol KOH vừa đủ và *khối lượng glycerol*. KOH nhiều hơn 3 lần glycerol nghĩa là có *acid béo tự do*.',
        buoc: ['Glycerol: m chia 92', 'KOH phản ứng với chất béo: gấp 3 glycerol', 'KOH còn lại phản ứng với acid béo tự do, sinh bấy nhiêu H2O', 'Bảo toàn khối lượng: béo + KOH = muối + glycerol + H2O', 'Chia phần trăm muối trong xà phòng'],
        q: '21s6', mau: { m: 30, n: 0.1, b: 'KOH', g: 2.944, pc: 65 },
        rand: function (r) {
          var gl = r.pick([0.02, 0.03, 0.04, 0.05]), ac = r.pick([0.003, 0.004, 0.005, 0.006]);
          return { m: lam(880 * gl + 280 * ac, 1), n: lam(3 * gl + ac, 3), b: r.pick(['KOH', 'NaOH']), g: lam(92 * gl, 3), pc: r.pick([60, 65, 70, 72, 75]) };
        },
        lam: function (p) {
          var M = p.b === 'KOH' ? 56 : 40, gl = p.g / 92, n2 = p.n - 3 * gl, mm = p.m + p.n * M - p.g - 18 * n2, xp = mm / (p.pc / 100);
          return { de: 'Xà phòng hóa hoàn toàn ' + H(p.m) + ' g chất béo bằng dung dịch chứa vừa đủ ' + H(p.n) + ' mol ' + p.b + ', được muối và ' + H(p.g) + ' g glycerol. Muối chiếm ' + p.pc + '% khối lượng xà phòng. Thu được bao nhiêu gam xà phòng? Làm tròn đến hàng phần mười.',
            b: [so('Số mol glycerol (M = 92)?', gl, 'mol', H(p.g) + ' : 92 = ' + H(gl) + ' mol'),
              so('Chất béo đã dùng bao nhiêu mol ' + p.b + '?', 3 * gl, 'mol', '3 × ' + H(gl) + ' = ' + H(3 * gl) + ' mol'),
              so('Số mol H2O sinh ra?', n2, 'mol', p.b + ' còn lại ' + H(p.n) + ' − ' + H(3 * gl) + ' = ' + H(n2) + ' mol, phản ứng với acid béo tự do: RCOOH + ' + p.b + ' → muối + H2O', 0.0002),
              so('Khối lượng muối?', mm, 'g', H(p.m) + ' + ' + H(p.n) + ' × ' + M + ' − ' + H(p.g) + ' − ' + H(n2) + ' × 18 = ' + H(lam(mm, 3)) + ' g'),
              so('Vậy khối lượng xà phòng?', xp, 'g', H(lam(mm, 3)) + ' : ' + H(p.pc / 100) + ' = ' + H(lam(xp, 1)) + ' g')] };
        } }
    ]
  });

  // ======================================================== ĐƯỜNG
  SQ.bai({
    id: 'duong', quai: 'Kẹo Bốn Mặt', loi: 'Glucose, fructose, saccharose, maltose: mỗi mặt một vị.',
    meo: [
      { k: 'nhom', t: 'Đi một mình, đi đôi, đi cả đoàn', meo: '*Glu, Fruc* đi một mình. *Sac, Mal* đi đôi. *Tinh bột, cellulose* đi cả đoàn.',
        ro: 'Monosaccharide C6H12O6 không thủy phân được. Disaccharide C12H22O11 cắt ra 2. Polysaccharide (C6H10O5)n cắt ra rất nhiều glucose.',
        q: '23m1 24m6 29m4 22m3',
        hoi: [
          ['loai', 'Monosaccharide, disaccharide hay polysaccharide?', ['Mono-', 'Di-', 'Poly-'], [['Glucose', 0], ['Fructose', 0], ['Saccharose', 1], ['Maltose', 1], ['Tinh bột', 2], ['Cellulose', 2]]],
          ['chon', 'Chất nào là disaccharide?', ['Maltose', 'Fructose', 'Cellulose', 'Tinh bột']]
        ] },
      { k: 'ct', t: 'Vì sao là H22O11', meo: 'Hai C6H12O6 nắm tay nhau thì *rơi ra một H2O*: C12H22O11.',
        ro: 'Saccharose và maltose cùng công thức C12H22O11 nên là đồng phân của nhau, M = 342.',
        q: '22m3',
        hoi: [
          ['chon', 'Công thức phân tử của maltose?', ['C12H22O11', 'C12H24O12', 'C6H12O6', '(C6H10O5)n'], '2 × C6H12O6 bớt một H2O.'],
          ['so', 'Phân tử khối của saccharose?', 342, '', '2 × 180 − 18 = 342.']
        ] },
      { k: 'odau', t: 'Đường nào ở đâu', meo: '*Nho* chín: glucose. *Mật ong*: fructose. *Mía*: saccharose. Mạch nha (*malt*): maltose.',
        ro: 'Glucose còn là đường truyền dịch, vì vào thẳng máu dùng được ngay. Mía là nguồn làm đường nhiều nhất thế giới, sau đó tới củ cải đường.',
        q: '22m4 25m13 24m7 21t2 24t2',
        hoi: [
          ['ghep', 'Nối đường với nơi có nhiều', [['Glucose', 'Nho chín'], ['Fructose', 'Mật ong'], ['Saccharose', 'Cây mía'], ['Maltose', 'Mạch nha']]],
          ['chon', 'Dịch truyền cho người kiệt sức là dung dịch', ['glucose', 'saccharose', 'maltose', 'tinh bột'], 'Glucose vào máu là dùng được, mấy chất kia phải cắt nhỏ trước.']
        ] },
      { k: 'cho', t: 'Glucose khác fructose chỗ nào', meo: 'Glucose là *aldehyde*: –CHO ở đầu mạch. Fructose là *ketone*: C=O ở vị trí số 2.',
        ro: 'Glucose CH2OH[CHOH]4CHO. Fructose CH2OH[CHOH]3COCH2OH. Glucose cộng thêm H2 thì thành sorbitol CH2OH[CHOH]4CH2OH. Nhờ –CHO mà glucose dùng để tráng ruột phích.',
        q: '29m3 22m7 21m5 29m17',
        hoi: [
          ['ghep', 'Nối công thức với tên', [['CH2OH[CHOH]4CHO', 'glucose'], ['CH2OH[CHOH]3COCH2OH', 'fructose'], ['CH2OH[CHOH]4CH2OH', 'sorbitol'], ['[C6H7O2(OH)3]n', 'cellulose']]],
          ['chon', 'Ruột phích được tráng bạc bằng chất nào?', ['glucose', 'saccharose', 'ethanol', 'acetic acid'], 'Cần nhóm –CHO.']
        ] },
      { k: 'brom', t: 'Phân biệt glucose với fructose', meo: 'Nước *bromine* chỉ ăn *glucose*, chê fructose.',
        ro: 'Tráng bạc thì cả hai đều được, vì trong môi trường kiềm fructose đổi thành glucose. Nước bromine không có kiềm nên fructose chịu thua.',
        q: '21t2 24t2 25m18',
        hoi: [
          ['loai', 'Phản ứng này của ai?', ['Chỉ glucose', 'Cả glucose và fructose'], [['Làm mất màu nước bromine', 0], ['Tráng bạc', 1], ['Hòa tan Cu(OH)2 ra xanh lam', 1], ['Có nhóm –CHO ở mạch hở', 0]]],
          ['chon', 'Thuốc thử phân biệt glucose với fructose là', ['nước bromine', 'AgNO3 trong NH3', 'Cu(OH)2 ở nhiệt độ thường', 'dung dịch iodine']]
        ] },
      { k: 'sac', t: 'Saccharose ghép thế nào', meo: 'A–G, B–F: *A*lpha *G*lucose nắm tay *B*eta *F*ructose, C1 nối C2.',
        ro: 'Hai đầu có tính khử đều bị khóa vào mối nối nên saccharose không tráng bạc, không làm mất màu nước bromine, không ra đỏ gạch. Đề hay đảo α với β, hoặc đảo C1 với C2.',
        q: '21t2 24t2 25m18 22m7',
        hoi: [
          ['chon', 'Saccharose gồm', ['α-glucose (C1) nối β-fructose (C2)', 'β-glucose (C1) nối α-fructose (C2)', 'α-glucose (C2) nối β-fructose (C1)', 'hai gốc α-glucose'], 'A–G, B–F, 1 nối 2.'],
          ['chon', 'Đường nào KHÔNG tráng bạc?', ['saccharose', 'glucose', 'fructose', 'maltose'], 'Saccharose khóa cả hai đầu.']
        ] },
      { k: 'hemi', t: 'Hemiacetal hay hemiketal', meo: '*Aldehyde* khép vòng ra hemi*acetal*, *ketone* khép vòng ra hemi*ketal*.',
        ro: 'Glucose và maltose có –OH hemiacetal, fructose có –OH hemiketal: cả ba đều mở vòng được. Saccharose khóa cả hai đầu nên không còn gì để mở.',
        q: '21m5 25s2',
        hoi: [
          ['loai', 'Trong phân tử có nhóm nào?', ['–OH hemiacetal', '–OH hemiketal', 'Không có'], [['Glucose', 0], ['Maltose', 0], ['Fructose', 1], ['Saccharose', 2]]],
          ['so', 'Trong glucose, fructose, saccharose, maltose có mấy chất mở vòng được?', 3, 'chất', 'Trừ saccharose.']
        ] },
      { k: 'ca', t: 'α hay β', meo: '*α* là con *cá* lội dưới nước, *β* là con *bướm* bay trên trời.',
        ro: 'Chữ α nhìn giống con cá. Nhìn –OH ở đầu vòng (C1 của glucose, C2 của fructose): quay xuống là α, quay lên là β. Glucose vòng 6 cạnh, fructose thường là vòng 5 cạnh.',
        q: '25m3',
        hoi: [
          ['chon', 'Vòng 5 cạnh, –OH ở C2 quay xuống dưới là', ['α-fructose', 'β-fructose', 'α-glucose', 'β-glucose'], '5 cạnh là fructose, quay xuống là cá: α.'],
          ['loai', 'α hay β?', ['α', 'β'], [['–OH quay xuống', 0], ['–OH quay lên', 1], ['Con cá', 0], ['Con bướm', 1]]]
        ] },
      { k: 'cat', t: 'Thủy phân đường đôi', meo: 'Sac ra *Glu + Fruc*. Mal ra *Glu + Glu*.',
        ro: 'Vắt chanh vào nước đường rồi đun: acid cắt saccharose thành glucose và fructose. Fructose rất ngọt nên nước đường ngọt hơn chứ không nhạt đi.',
        q: '23m4 25m13 21t2',
        hoi: [
          ['chon', 'Đun nước đường với ít nước chanh thì', ['ngọt hơn', 'nhạt hơn', 'hóa xanh tím', 'có kết tủa đỏ gạch']],
          ['chon', 'Thủy phân hoàn toàn maltose được', ['chỉ glucose', 'glucose và fructose', 'chỉ fructose', 'glucose và saccharose']]
        ] },
      { k: 'oh', t: 'Đếm nhóm –OH', meo: '*5 + 5 − 2 = 8*: saccharose mất 2 nhóm –OH để nắm tay.',
        ro: 'Glucose 5 nhóm –OH, fructose 5 nhóm. Nối nhau mất một H2O, tức là mất 2 nhóm –OH: một thành cầu –O–, một đi theo nước.',
        q: '25m18',
        hoi: [['so', 'Phân tử saccharose có mấy nhóm –OH?', 8, 'nhóm'], ['so', 'Glucose mạch hở có mấy nhóm –OH?', 5, 'nhóm', 'CH2OH một nhóm, [CHOH]4 bốn nhóm.']] },
      { k: 'cuoh', t: 'Cu(OH)2 lạnh và nóng', meo: 'Lạnh ra *xanh lam* nhờ nhiều –OH. Nóng ra *đỏ gạch* nhờ –CHO.',
        ro: 'Saccharose, glycerol có nhiều –OH cạnh nhau nên hòa tan Cu(OH)2 thành dung dịch xanh lam, nhưng không có –CHO nên đun nóng không ra Cu2O đỏ gạch.',
        q: '24t2 24m8 25m17',
        hoi: [
          ['loai', 'Gặp Cu(OH)2 trong kiềm thì', ['Chỉ xanh lam, đun không đỏ', 'Xanh lam, đun ra đỏ gạch'], [['Saccharose', 0], ['Glycerol', 0], ['Glucose', 1], ['Maltose', 1], ['Fructose', 1]]],
          ['chon', 'Kết tủa đỏ gạch khi đun nóng là', ['Cu2O', 'Cu(OH)2', 'CuO', 'Cu'], 'Nhóm –CHO khử Cu(OH)2 thành Cu2O.']
        ] }
    ],
    cach: [
      { k: 'guong', t: 'Saccharose tráng gương', dau: 'Saccharose phải *thủy phân xong mới tráng bạc*. Nhớ: *1 sac ra 2 đường ra 4 Ag*.',
        buoc: ['Đổi saccharose ra mol (chia 342)', 'Thủy phân: nhân hiệu suất, nhân 2', 'Tráng bạc: nhân hiệu suất, nhân 2 Ag', 'Đổi ra gam bạc (nhân 108)', 'Chia cho khối lượng bạc của một gương'],
        q: '24s5', mau: { m: 150.9, a: 80, b: 80, s: 10000 },
        rand: function (r) { return { m: r.pick([102.6, 171, 205.2, 256.5, 342]), a: r.pick([75, 80, 85, 90]), b: r.pick([75, 80, 90]), s: r.pick([5000, 8000, 10000, 12000]) }; },
        lam: function (p) {
          var n = p.m / 342, d = n * 2 * p.a / 100, ag = d * 2 * p.b / 100, m = ag * 108, mot = p.s * 1e-5 * 10.49, k = m / mot;
          return { de: 'Thủy phân ' + H(p.m) + ' g saccharose (hiệu suất ' + p.a + '%) rồi đem cả dung dịch đi tráng bạc (hiệu suất ' + p.b + '%). Mỗi gương rộng ' + H(p.s) + ' cm², lớp bạc dày 10^{–5} cm, khối lượng riêng của bạc 10,49 g/cm³. Tráng được bao nhiêu gương? Lấy số nguyên gần nhất.',
            b: [so('Số mol saccharose?', n, 'mol', H(p.m) + ' : 342 = ' + H(n) + ' mol'),
              so('Thủy phân xong được tất cả bao nhiêu mol glucose + fructose?', d, 'mol', H(n) + ' × ' + H(p.a / 100) + ' × 2 = ' + H(d) + ' mol'),
              so('Được bao nhiêu mol Ag?', ag, 'mol', 'Mỗi đường cho 2 Ag: ' + H(d) + ' × 2 × ' + H(p.b / 100) + ' = ' + H(ag) + ' mol'),
              so('Được bao nhiêu gam Ag?', m, 'g', H(ag) + ' × 108 = ' + H(m) + ' g'),
              so('Một gương cần bao nhiêu gam Ag?', mot, 'g', H(p.s) + ' × 10^{–5} × 10,49 = ' + H(mot) + ' g'),
              so('Vậy tráng được bao nhiêu gương?', Math.round(k), 'gương', H(m) + ' : ' + H(mot) + ' ≈ ' + Math.round(k), Math.max(1, k * 0.006))] };
        } }
    ]
  });

  // ======================================================== TINH BỘT – CELLULOSE
  var NL = [['mùn cưa', 'cellulose', [40, 50]], ['gạo', 'tinh bột', [75, 80]], ['khoai mì', 'tinh bột', [20, 25, 30]]];
  SQ.bai({
    id: 'tinhbot', quai: 'Khoai Tím', loi: 'Nhỏ một giọt iodine vào là tím mặt.',
    meo: [
      { k: 'loxo', t: 'Iodine và hồ tinh bột', meo: 'Tinh bột là cái *lò xo* ngậm iodine: nguội thì *xanh tím*, nóng duỗi ra thì *mất màu*.',
        ro: 'Mạch amylose xoắn lại, giữ I2 trong lòng nên có màu xanh tím. Đun nóng, mạch duỗi ra, I2 thoát, mất màu. Để nguội, mạch xoắn lại, màu trở về. Cellulose không xoắn nên không có màu.',
        q: '22m18 25m4 25t2 24m8 29s2',
        hoi: [
          ['xep', 'Nhỏ iodine vào hồ tinh bột, đun nóng, rồi để nguội. Xếp màu theo thứ tự', ['Xanh tím', 'Mất màu', 'Xanh tím trở lại']],
          ['chon', 'Nhỏ iodine lên lát chuối xanh thấy', ['màu xanh tím', 'màu đỏ gạch', 'kết tủa trắng', 'không đổi màu'], 'Chuối xanh chứa nhiều tinh bột, chuối chín thì nhiều đường.']
        ] },
      { k: 'nhanh', t: 'Amylose, amylopectin, cellulose', meo: '*Tên dài* thì *lắm nhánh*: amylopectin có thêm mối nối α-1,6.',
        ro: 'Amylose: chỉ α-1,4, không nhánh. Amylopectin: α-1,4 và α-1,6, có nhánh. Cellulose: chỉ β-1,4, mạch thẳng nên kéo thành sợi.',
        q: '22t2 25m18',
        hoi: [
          ['loai', 'Của chất nào?', ['Amylose', 'Amylopectin', 'Cellulose'], [['Chỉ có α-1,4', 0], ['Có cả α-1,4 và α-1,6', 1], ['Chỉ có β-1,4', 2], ['Mạch phân nhánh', 1], ['Sợi bông, gỗ', 2]]],
          ['chon', 'Nhìn hình thấy chỗ rẽ nhánh α-1,6 thì đó là', ['amylopectin', 'amylose', 'cellulose', 'maltose']]
        ] },
      { k: 'catra', t: 'Cắt ra được gì', meo: 'Cắt tới cùng, tinh bột hay cellulose đều *chỉ ra glucose*. Còn glucose thì *hết chỗ cắt*.',
        ro: 'Cắt dở dang thì có thể gặp maltose (hai glucose còn dính nhau). Monosaccharide như glucose, fructose không bị thủy phân.',
        q: '22s2 24m8 22t2 29s2',
        hoi: [
          ['loai', 'Thủy phân hoàn toàn thì', ['Chỉ ra glucose', 'Ra glucose và fructose', 'Không thủy phân'], [['Amylose', 0], ['Cellulose', 0], ['Maltose', 0], ['Saccharose', 1], ['Fructose', 2]]],
          ['chon', 'Thủy phân tinh bột dở dang có thể thu được', ['glucose và maltose', 'glucose và fructose', 'saccharose', 'cellulose']]
        ] },
      { k: 'no', t: 'Cellulose gặp HNO3', meo: '*N*itrate thì *N*ổ, *A*cetate thì may *Á*o.',
        ro: 'Cellulose + HNO3 đặc (H2SO4 đặc, t°) ra cellulose trinitrate [C6H7O2(ONO2)3]n, là thuốc súng không khói. Đây là phản ứng ester hóa ở 3 nhóm –OH. Với acetic anhydride thì ra cellulose triacetate, kéo thành tơ acetate.',
        q: '22m15 23t1',
        hoi: [
          ['ghep', 'Nối cho đúng', [['Cellulose trinitrate', 'Thuốc súng không khói'], ['Cellulose triacetate', 'Tơ acetate'], ['Cellulose + HNO3 đặc', 'Phản ứng ester hóa']]],
          ['chon', 'Rửa cellulose trinitrate bằng nước rồi NaHCO3 loãng để', ['loại hết acid còn dính', 'làm trắng sản phẩm', 'thủy phân sản phẩm', 'gắn thêm nhóm –ONO2']]
        ] },
      { k: 'lacay', t: 'Lá cây làm gì với CO2', meo: 'Lá cây: *CO2 + H2O*, thêm nắng, ra *tinh bột + O2*.',
        ro: '6nCO2 + 5nH2O → (C6H10O5)n + 6nO2 (ánh sáng, diệp lục). Cây cất đường dưới dạng tinh bột, nhỏ iodine là lộ ngay.',
        q: '25m4',
        hoi: [['chon', 'Polymer sinh ra khi cây quang hợp, nhỏ iodine thì hóa xanh tím, là', ['tinh bột', 'cellulose', 'saccharose', 'glycogen'], 'Saccharose không phải polymer, cellulose không tạo màu với iodine.']] },
      { k: 'ki', t: 'Bromine, chlorine gặp KI', meo: '*Cl2, Br2* đuổi I^{–} ra thành I2, hồ tinh bột *báo động xanh tím*.',
        ro: 'Br2 + 2KI → 2KBr + I2. Halogen mạnh hơn giành electron của I^{–}. I2 vừa sinh ra là hồ tinh bột hóa xanh tím; đun nóng thì mất màu.',
        q: '25t2',
        hoi: [['chon', 'Nhỏ nước chlorine vào dung dịch KI có hồ tinh bột thấy', ['màu xanh tím', 'màu đỏ gạch', 'kết tủa trắng', 'không có gì'], 'Cl2 + 2KI → 2KCl + I2.']] },
      { k: 'com', t: 'Tinh bột có ngọt không', meo: 'Nhai cơm *lâu mới ngọt*: ngọt là của đường bị cắt ra, tinh bột thì *không ngọt*.',
        ro: 'Enzyme trong nước bọt cắt tinh bột thành maltose. Tinh bột cũng không tan trong nước lạnh, gặp nước nóng mới thành hồ.',
        q: '29s2',
        hoi: [['loai', 'Đúng hay sai với tinh bột?', ['Đúng', 'Sai'], [['Là polysaccharide', 0], ['Có vị ngọt', 1], ['Không tan trong nước lạnh', 0], ['Thủy phân ra fructose', 1], ['Dùng để nấu rượu', 0]]]] },
      { k: 'sodt', t: 'Ba con số của lò rượu', meo: 'Số điện thoại lò rượu: *162 – 180 – 92*.',
        ro: '162 g tinh bột (hoặc cellulose) ra 180 g glucose, lên men ra 92 g ethanol (2 × 46). Thuộc ba số này thì khỏi viết lại phương trình.',
        q: '21m17 23s5 22t2',
        hoi: [
          ['ghep', 'Nối chất với con số', [['Tinh bột', '162'], ['Glucose', '180'], ['Ethanol', '92']]],
          ['so', '81 g tinh bột thủy phân hết được bao nhiêu gam glucose?', 90, 'g', '81 là một nửa của 162 nên được một nửa của 180.']
        ] }
    ],
    cach: [
      { k: 'glucose', t: 'Nguyên liệu ra glucose', dau: 'Cho lượng *glucose*, hỏi lượng mùn cưa, gạo, khoai. Đi ngược nên *chia hết*: chia hiệu suất, chia độ tinh khiết.',
        buoc: ['Đổi glucose về tinh bột: nhân 162/180', 'Đi ngược nên chia hiệu suất', 'Nguyên liệu lẫn tạp chất: chia tiếp phần trăm'],
        q: '21m17', mau: { m: 80, i: 0, pc: 50, hs: 80 },
        rand: function (r) { var i = r.int(0, 2); return { m: r.pick([45, 72, 90, 108, 135, 180]), i: i, pc: r.pick(NL[i][2]), hs: r.pick([60, 75, 80, 90]) }; },
        lam: function (p) {
          var x = NL[p.i], lt = p.m * 162 / 180, tt = lt / (p.hs / 100), m = tt / (p.pc / 100);
          return { de: 'Từ m kg ' + x[0] + ' chứa ' + p.pc + '% ' + x[1] + ' (còn lại là tạp chất trơ) sản xuất được ' + H(p.m) + ' kg glucose, hiệu suất cả quá trình ' + p.hs + '%. Tính m.',
            b: [so('Lý thuyết cần bao nhiêu kg ' + x[1] + '?', lt, 'kg', H(p.m) + ' × 162 : 180 = ' + H(lt) + ' kg'),
              so('Hiệu suất ' + p.hs + '% thì phải dùng bao nhiêu kg ' + x[1] + '?', tt, 'kg', H(lt) + ' : ' + H(p.hs / 100) + ' = ' + H(tt) + ' kg'),
              so('Vậy m bằng bao nhiêu kg?', m, 'kg', H(tt) + ' : ' + H(p.pc / 100) + ' = ' + H(m) + ' kg')] };
        } },
      { k: 'ruou', t: 'Tinh bột ra ethanol', dau: 'Đi *xuôi* từ tinh bột ra rượu hoặc xăng sinh học: *nhân* hiệu suất, chỉ lúc cuối mới chia độ rượu.',
        buoc: ['Lấy phần tinh bột nguyên chất', 'Nhân 92/162 ra ethanol lý thuyết', 'Nhân hiệu suất', 'Chia khối lượng riêng ra thể tích ethanol', 'Chia độ rượu hoặc phần trăm ethanol trong xăng'],
        q: '23s5 22t2', mau: { m: 1, pc: 75, hs: 75, k: 5 },
        rand: function (r) { return { m: r.pick([1, 2, 5, 10]), pc: r.pick([70, 75, 80, 90]), hs: r.pick([60, 70, 75, 80]), k: r.pick([5, 10, 30, 40, 46]) }; },
        lam: function (p) {
          var tb = p.m * 1000 * p.pc / 100, lt = tb * 92 / 162, tt = lt * p.hs / 100, v = tt / 0.8, V = v / (p.k / 100), xang = p.k <= 10;
          return { de: 'Lên men ' + H(p.m) + ' tấn ngũ cốc chứa ' + p.pc + '% tinh bột, hiệu suất cả quá trình ' + p.hs + '%. Ethanol có D = 0,8 g/mL. ' + (xang ? 'Đem toàn bộ ethanol pha xăng sinh học chứa ' + p.k + '% ethanol về thể tích. Được bao nhiêu lít xăng?' : 'Được bao nhiêu lít rượu ' + p.k + '°?') + ' Làm tròn đến hàng đơn vị.',
            b: [so('Có bao nhiêu kg tinh bột nguyên chất?', tb, 'kg', H(p.m * 1000) + ' × ' + H(p.pc / 100) + ' = ' + H(tb) + ' kg'),
              so('Lý thuyết được bao nhiêu kg ethanol?', lt, 'kg', '162 kg tinh bột ra 92 kg ethanol: ' + H(tb) + ' × 92 : 162 = ' + H(lt) + ' kg'),
              so('Thực tế được bao nhiêu kg ethanol?', tt, 'kg', H(lt) + ' × ' + H(p.hs / 100) + ' = ' + H(tt) + ' kg'),
              so('Đó là bao nhiêu lít ethanol nguyên chất?', v, 'L', H(tt) + ' : 0,8 = ' + H(v) + ' L'),
              so(xang ? 'Vậy pha được bao nhiêu lít xăng?' : 'Vậy được bao nhiêu lít rượu?', V, 'L', H(v) + ' : ' + H(p.k / 100) + ' = ' + H(V) + ' L')] };
        } }
    ]
  });
})(window);
