/* Săn quái Hóa 12 · Chương 3: amine, amino acid, peptide và protein. Cách khai báo: xem đầu js/hoa/loi.js */
(function (g) {
  'use strict';
  var SQ = g.SanQuai, so = SQ.so, H = SQ.hien;
  function lam(x, dp) { return g.Chem.round(x, dp); }

  // ======================================================== AMINE
  var GOC = [0, 1, 1, 2, 4, 8], TENGOC = ['', 'CH3', 'C2H5', 'C3H7', 'C4H9', 'C5H11'];
  // Các cách chia n carbon cho b gốc (không kể thứ tự)
  function chia(n, b, max) {
    if (b === 0) return n === 0 ? [[]] : [];
    var out = [], i;
    for (i = Math.min(n - b + 1, max || n); i >= 1; i--) chia(n - i, b - 1, i).forEach(function (x) { out.push([i].concat(x)); });
    return out;
  }
  // Số cách chọn gốc cho một cách chia: hai gốc cùng cỡ thì chọn lặp không kể thứ tự
  function demChia(c) {
    var k = {}, t = 1; c.forEach(function (x) { k[x] = (k[x] || 0) + 1; });
    Object.keys(k).forEach(function (x) { var n = GOC[x], m = k[x], a = 1, i; for (i = 0; i < m; i++) a = a * (n + i) / (i + 1); t *= a; });
    return t;
  }
  var AMIN = [['methylamine', 'CH3NH2', 31], ['ethylamine', 'C2H5NH2', 45], ['propylamine', 'C3H7NH2', 59], ['aniline', 'C6H5NH2', 93]];
  SQ.bai({
    id: 'amine', quai: 'Cá Ươn', loi: 'Tanh nồng mùi amine, sợ nhất là chanh.',
    meo: [
      { k: 'bac', t: 'Bậc của amine', meo: 'Đếm *số gốc cắm vào N*: một gốc bậc 1, hai gốc bậc 2, ba gốc bậc 3.',
        ro: 'Đừng đếm kiểu alcohol. Isopropylamine (CH3)2CH–NH2 nhìn rẽ nhánh nhưng N chỉ nối một gốc nên vẫn bậc 1. Aniline C6H5NH2 cũng bậc 1.',
        q: '24m18 22s3 22m8 25s3',
        hoi: [
          ['loai', 'Amine bậc mấy?', ['Bậc 1', 'Bậc 2', 'Bậc 3'], [['CH3NH2', 0], ['(CH3)2NH', 1], ['(CH3)3N', 2], ['(CH3)2CHNH2', 0], ['C6H5NH2', 0], ['CH3NHC2H5', 1]]],
          ['chon', 'Isopropylamine (CH3)2CH–NH2 là amine', ['bậc 1', 'bậc 2', 'bậc 3', 'thơm'], 'N chỉ cắm một gốc isopropyl.']
        ] },
      { k: 'ct', t: 'Công thức chung', meo: 'Amine no, đơn chức, mạch hở là C_{n}H_{2n+3}N: alkane có 2n + 2, *thêm N thì thêm 1 H*.',
        ro: 'n = 1: CH5N, tức CH3NH2. n = 2: C2H7N. n = 4: C4H11N. Aniline C6H7N là amine thơm, theo công thức C_{n}H_{2n–5}N.',
        q: '21m7 25s3 23m14',
        hoi: [
          ['so', 'Amine no, đơn chức, mạch hở có 3 C thì có mấy H?', 9, '', '2 × 3 + 3 = 9: C3H9N.'],
          ['chon', 'Công thức nào là amine no, đơn chức, mạch hở?', ['C4H11N', 'C4H9N', 'C4H8N2', 'C4H7N'], '2 × 4 + 3 = 11.']
        ] },
      { k: 'quy', t: 'Quỳ tím và tính base', meo: '*Aniline nhát*, quỳ không đổi màu. Amine mạch hở và NH3 thì quỳ *xanh*.',
        ro: 'Vòng benzene kéo mất cặp electron của N nên aniline là base rất yếu. Gốc alkyl thì đẩy electron vào nên amine mạch hở mạnh hơn NH3. Lysine có hai –NH2 nên quỳ cũng xanh.',
        q: '24m9 22m8 29t2',
        hoi: [
          ['loai', 'Nhúng quỳ tím vào thì', ['Hóa xanh', 'Không đổi'], [['CH3NH2', 0], ['NH3', 0], ['Lysine', 0], ['Aniline', 1], ['Glycine', 1]]],
          ['xep', 'Xếp tính base tăng dần', ['C6H5NH2', 'NH3', 'CH3NH2', '(CH3)2NH'], 'Aniline yếu nhất; càng nhiều gốc methyl đẩy electron (tới bậc 2) càng mạnh.']
        ] },
      { k: 'tuyet', t: 'Aniline với nước bromine', meo: 'Aniline gặp *nước bromine* là *tuyết rơi*: kết tủa trắng.',
        ro: 'Nhóm –NH2 làm vòng benzene dễ bị thế, ra ngay 2,4,6-tribromoaniline màu trắng, không cần xúc tác. Đề hay đổi thành “kết tủa vàng” để gài.',
        q: '22m8 24m11',
        hoi: [['chon', 'Nhỏ nước bromine vào aniline thấy', ['kết tủa trắng', 'kết tủa vàng', 'dung dịch xanh lam', 'sủi bọt khí']]] },
      { k: 'khi', t: 'Khí hay lỏng', meo: 'Bốn đứa *khí*, mùi khai: *methyl, dimethyl, trimethyl, ethyl*. Aniline thì *lỏng* và lì trong nước.',
        ro: 'Amine nhỏ tan tốt nhờ liên kết hydrogen với nước. Aniline có vòng benzene to, kị nước nên ít tan, để yên là tách lớp.',
        q: '29m5 22m8 21s3',
        hoi: [
          ['loai', 'Ở điều kiện thường là', ['Khí', 'Lỏng'], [['Methylamine', 0], ['Dimethylamine', 0], ['Trimethylamine', 0], ['Ethylamine', 0], ['Aniline', 1]]],
          ['loai', 'Bỏ vào nước thì', ['Tan tốt', 'Ít tan'], [['Alanine', 0], ['Glycine', 0], ['Methylamine', 0], ['Glucose', 0], ['Aniline', 1]], 'Aniline có gốc phenyl kị nước lớn.']
        ] },
      { k: 'thom', t: 'Amine thơm', meo: 'Amine thơm: N phải *cắm thẳng* vào vòng benzene.',
        ro: 'C6H5NH2 (aniline) là amine thơm. C6H5CH2NH2 có vòng nhưng N nằm cách một nhóm CH2 nên không tính.',
        q: '23m8',
        hoi: [['loai', 'Amine thơm hay không?', ['Amine thơm', 'Không phải'], [['C6H5NH2', 0], ['CH3C6H4NH2', 0], ['C6H5CH2NH2', 1], ['C2H5NH2', 1], ['(CH3)2NH', 1]]]] },
      { k: 'nylon', t: 'Amine để làm gì', meo: 'Hai đầu *NH2* bắt tay hai đầu *COOH* thì ra *polyamide* (nylon).',
        ro: 'Hexamethylenediamine H2N[CH2]6NH2 + adipic acid HOOC[CH2]4COOH → nylon-6,6. Hai số 6 là số C của mỗi bên.',
        q: '25m5',
        hoi: [['chon', 'Diamine trùng ngưng với acid hai chức cho', ['polyamide', 'poly(vinyl chloride)', 'tơ acetate', 'polyethylene'], 'Mối nối –CO–NH– là amide.']] },
      { k: 'chanh', t: 'Vắt chanh lên cá', meo: 'Cá tanh vì *amine*. Vắt *chanh* (acid) thì amine thành *muối*, hết tanh.',
        ro: 'Amine là base: C2H5NH2 + HCl → C2H5NH3Cl. Amine có một nhóm N thì phản ứng với HCl theo tỉ lệ 1 : 1.',
        q: '23m14 24s2',
        hoi: [
          ['chon', 'Khử mùi tanh của cá nên dùng', ['giấm hoặc chanh', 'nước vôi trong', 'xà phòng', 'nước muối'], 'Cần acid để biến amine thành muối.'],
          ['so', '0,2 mol ethylamine phản ứng vừa đủ với bao nhiêu mol HCl?', 0.2, 'mol']
        ] },
      { k: 'goc', t: 'Số dạng của gốc alkyl', meo: 'Gốc 1, 2, 3, 4, 5 C có *1 – 1 – 2 – 4 – 8* dạng.',
        ro: 'CH3 một dạng, C2H5 một, C3H7 hai (propyl, isopropyl), C4H9 bốn, C5H11 tám: từ C2 tới C5 cứ gấp đôi (C6 thì hết đúng). Thuộc dãy này thì đếm đồng phân amine rất nhanh.',
        q: '25s3',
        hoi: [
          ['ghep', 'Nối gốc với số dạng', [['CH3', '1 dạng'], ['C3H7', '2 dạng'], ['C4H9', '4 dạng'], ['C5H11', '8 dạng']]],
          ['so', 'C4H11N có mấy đồng phân amine bậc 1?', 4, '', 'Amine bậc 1 là C4H9–NH2, gốc C4H9 có 4 dạng.']
        ] }
    ],
    cach: [
      { k: 'dem', t: 'Đếm đồng phân amine', dau: 'Đề hỏi *số đồng phân amine bậc 1, 2 hoặc 3* của C_{n}H_{2n+3}N.',
        buoc: ['Vẽ khung: bậc 2 là N nối hai gốc', 'Chia số C cho các gốc', 'Mỗi cách chia: nhân số dạng của từng gốc', 'Cộng lại'],
        q: '25s3', mau: { n: 4, b: 2 },
        rand: function (r) { var x = r.pick([[3, 1], [3, 2], [4, 1], [4, 3], [5, 1], [5, 2], [5, 3], [4, 2]]); return { n: x[0], b: x[1] }; },
        lam: function (p) {
          var ds = chia(p.n, p.b), tong = ds.reduce(function (a, c) { return a + demChia(c); }, 0), khung = ['', 'R–NH2', 'R–NH–R’', 'R–N(R’)–R’’'];
          function ten(c) { return c.map(function (x) { return TENGOC[x]; }).join(' + '); }
          var b = [['chon', 'Amine bậc ' + p.b + ' có khung nào?', [khung[p.b]].concat(khung.slice(1).filter(function (x) { return x !== khung[p.b]; })), 'Bậc ' + p.b + ': N nối ' + p.b + ' gốc.']];
          if (ds.length > 1) ds.forEach(function (c) { b.push(so('Chia thành ' + ten(c) + ': mấy chất?', demChia(c), 'chất', 'Số dạng: ' + c.map(function (x) { return TENGOC[x] + ' có ' + GOC[x]; }).join(', ') + '.', 0.01)); });
          b.push(so('Vậy có tất cả mấy đồng phân amine bậc ' + p.b + '?', tong, 'đồng phân', ds.length > 1 ? ds.map(demChia).join(' + ') + ' = ' + tong : 'Chỉ có một cách chia: ' + ten(ds[0]) + ', được ' + tong + ' chất.', 0.01));
          return { de: 'Công thức C' + p.n + 'H' + (2 * p.n + 3) + 'N có mấy đồng phân amine bậc ' + p.b + '?', b: b };
        } },
      { k: 'hcl', t: 'Amine tác dụng với HCl', dau: 'Cho khối lượng amine một nhóm N và nồng độ HCl. Tỉ lệ luôn là *1 : 1*.',
        buoc: ['Đổi amine ra mol', 'Số mol HCl bằng số mol amine', 'Thể tích = mol chia nồng độ, đổi ra mL'],
        q: '23m14', mau: { i: 1, m: 9, c: 1 },
        rand: function (r) { var i = r.int(0, 3); return { i: i, m: lam(AMIN[i][2] * r.pick([0.05, 0.1, 0.15, 0.2, 0.25]), 2), c: r.pick([0.5, 1, 2]) }; },
        lam: function (p) {
          var x = AMIN[p.i], n = p.m / x[2], v = n / p.c * 1000;
          return { de: H(p.m) + ' g ' + x[0] + ' (' + x[1] + ') tác dụng vừa đủ với bao nhiêu mL dung dịch HCl ' + H(p.c) + ' M?',
            b: [so('Số mol ' + x[0] + ' (M = ' + x[2] + ')?', n, 'mol', H(p.m) + ' : ' + x[2] + ' = ' + H(n) + ' mol'),
              so('Số mol HCl cần dùng?', n, 'mol', 'Một nhóm N bắt một H^{+}, tỉ lệ 1 : 1.'),
              so('Vậy cần bao nhiêu mL dung dịch HCl?', v, 'mL', H(n) + ' : ' + H(p.c) + ' = ' + H(n / p.c) + ' L = ' + H(v) + ' mL')] };
        } }
    ]
  });

  // ======================================================== AMINO ACID
  var AA = [['Glutamic acid', 3.2, '1 nhóm –NH2, 2 nhóm –COOH'], ['Lysine', 9.7, '2 nhóm –NH2, 1 nhóm –COOH'], ['Glycine', 6, '1 nhóm –NH2, 1 nhóm –COOH'], ['Alanine', 6, '1 nhóm –NH2, 1 nhóm –COOH']];
  SQ.bai({
    id: 'aminoacid', quai: 'Hũ Bột Ngọt', loi: 'Có hai tay: một tay bắt acid, một tay bắt kiềm.',
    meo: [
      { k: 'haitay', t: 'Hai tay của amino acid', meo: 'Amino acid có *hai tay*: –NH2 bắt acid, –COOH bắt kiềm.',
        ro: 'Vì vậy nó lưỡng tính. Tay –COOH còn bắt được alcohol (ester hóa), và bắt –NH2 của phân tử khác (trùng ngưng thành peptide). Với NaCl thì không có gì.',
        q: '25m6 24m10 24s2 29s4 22t3 25t3',
        hoi: [
          ['loai', 'Có tác dụng với glycine không?', ['Có', 'Không'], [['HCl', 0], ['NaOH', 0], ['C2H5OH (có HCl khí)', 0], ['KOH', 0], ['NaCl', 1]]],
          ['chon', 'Chất nào KHÔNG tác dụng với HCl?', ['acetic acid', 'glycine', 'methylamine', 'glutamic acid'], 'Không có –NH2 thì không có tay bắt acid.']
        ] },
      { k: 'nam', t: 'Năm gương mặt phải thuộc', meo: '*Gly 75*, thêm CH2 ra *Ala 89*, thêm hai CH2 nữa ra *Val 117*. *Lys 146*, *Glu 147*.',
        ro: 'Gly H2NCH2COOH. Ala CH3CH(NH2)COOH. Val (CH3)2CHCH(NH2)COOH. Lys H2N[CH2]4CH(NH2)COOH. Glu HOOC[CH2]2CH(NH2)COOH.',
        q: '23m10 22m5 29t2',
        hoi: [
          ['ghep', 'Nối công thức với tên', [['CH3CH(NH2)COOH', 'Alanine'], ['H2NCH2COOH', 'Glycine'], ['H2N[CH2]4CH(NH2)COOH', 'Lysine'], ['HOOC[CH2]2CH(NH2)COOH', 'Glutamic acid']]],
          ['ghep', 'Nối với phân tử khối', [['Gly', '75'], ['Ala', '89'], ['Val', '117'], ['Glu', '147']]]
        ] },
      { k: 'quy', t: 'Quỳ tím với amino acid', meo: '*Glu thừa COOH* nên quỳ *đỏ*. *Lys thừa NH2* nên quỳ *xanh*. Gly, Ala, Val hòa nhau.',
        ro: 'Đếm số nhóm: –COOH nhiều hơn thì chua, –NH2 nhiều hơn thì kiềm, bằng nhau thì quỳ không đổi màu.',
        q: '22m5 24t3 24m9',
        hoi: [
          ['loai', 'Nhúng quỳ tím vào thì', ['Đỏ', 'Xanh', 'Không đổi'], [['Glutamic acid', 0], ['Lysine', 1], ['Glycine', 2], ['Alanine', 2], ['Valine', 2]]],
          ['chon', 'Amino acid nào có 2 nhóm –NH2?', ['Lysine', 'Glutamic acid', 'Valine', 'Alanine']]
        ] },
      { k: 'ph', t: 'pH thấp, pH cao', meo: 'pH thấp *dư H^{+}* thì ôm thêm, thành ion *dương*. pH cao *thiếu H^{+}* thì nhả ra, thành ion *âm*.',
        ro: 'Ở giữa là ion lưỡng cực, có cả –NH3^{+} và –COO^{–}. Nhìn nhóm acid: còn nguyên –COOH là đang ở pH thấp.',
        q: '29m6 22t3 24t3',
        hoi: [
          ['ghep', 'Alanine ở mỗi pH có dạng nào?', [['pH rất thấp', 'CH3CH(NH3^{+})COOH'], ['pH trung gian', 'CH3CH(NH3^{+})COO^{–}'], ['pH rất cao', 'CH3CH(NH2)COO^{–}']]],
          ['chon', 'Ở pH rất thấp, glycine là', ['ion dương H3N^{+}CH2COOH', 'ion âm H2NCH2COO^{–}', 'ion lưỡng cực H3N^{+}CH2COO^{–}', 'phân tử H2NCH2COOH'], 'Dư H^{+} thì cả hai nhóm đều ôm H^{+}.']
        ] },
      { k: 'dien', t: 'Điện di ở pH 6', meo: 'Ở pH 6: *Lys về cực âm*, *Glu về cực dương*, Gly với Ala đứng yên.',
        ro: 'Trái dấu hút nhau. Glu có pI khoảng 3,2 nên ở pH 6 đã nhả H^{+}, mang điện âm, chạy về cực dương. Lys có pI khoảng 9,7 nên còn ôm H^{+}, mang điện dương.',
        q: '22t3 24t3',
        hoi: [
          ['loai', 'Ở pH 6, chạy về đâu?', ['Cực âm', 'Cực dương', 'Đứng yên'], [['Lysine', 0], ['Glutamic acid', 1], ['Glycine', 2], ['Alanine', 2]]],
          ['chon', 'Ở pH 6, glutamic acid chạy về', ['cực dương, vì nó mang điện âm', 'cực âm, vì nó mang điện dương', 'cực âm, vì –NH2 nhận H^{+}', 'không cực nào'], 'pH 6 cao hơn pI 3,2 nên thiếu H^{+}, thành ion âm.']
        ] },
      { k: 'ran', t: 'Rắn hay lỏng', meo: 'Amino acid là *muối tự thân*: rắn, nóng chảy cao, dễ tan trong nước.',
        ro: '–COOH đưa H^{+} cho –NH2 ngay trong một phân tử, thành ion lưỡng cực. Các ion hút nhau chặt như muối ăn nên kết tinh thành chất rắn.',
        q: '22t3 24t3 25t3 21s3',
        hoi: [['chon', 'Ở điều kiện thường, glutamic acid là', ['chất rắn, tan trong nước', 'chất lỏng, nhiệt độ sôi thấp', 'chất khí, mùi khai', 'chất rắn, không tan trong nước']]] },
      { k: 'tenso', t: 'Tên thay thế hay tên bán hệ thống', meo: 'Tên thay thế dùng *số*. Thấy *α, β* là tên bán hệ thống.',
        ro: 'Alanine: 2-aminopropanoic acid (thay thế), α-aminopropionic acid (bán hệ thống). Glutamic acid: 2-aminopentanedioic acid (thay thế), α-aminoglutaric acid (bán hệ thống).',
        q: '24t3 23m10',
        hoi: [['loai', 'Đây là loại tên nào?', ['Tên thay thế', 'Tên bán hệ thống'], [['2-aminopropanoic acid', 0], ['α-aminopropionic acid', 1], ['2-aminopentanedioic acid', 0], ['α-aminoglutaric acid', 1]]]] },
      { k: 'gach', t: 'Cái gì không thủy phân được', meo: 'Thủy phân là *cắt*. Amino acid là *viên gạch cuối cùng*, hết chỗ cắt.',
        ro: 'Peptide, protein, ester, chất béo, đường đôi đều có mối nối để cắt. Amino acid và monosaccharide thì không.',
        q: '24m10 24m8',
        hoi: [['loai', 'Thủy phân được không?', ['Được', 'Không'], [['Protein', 0], ['Gly–Ala', 0], ['Ethyl acetate', 0], ['Alanine', 1], ['Glucose', 1]]]] },
      { k: 'msg', t: 'Bột ngọt là gì', meo: 'Bột ngọt = *Glu đổi một H lấy một Na*.',
        ro: 'Monosodium glutamate HOOC[CH2]2CH(NH2)COONa, M = 169. Mono nghĩa là chỉ một Na. Tinh thể thường ngậm thêm 1 H2O, M = 187.',
        q: '22t3',
        hoi: [['chon', 'Bột ngọt là muối monosodium của', ['glutamic acid', 'lysine', 'glycine', 'alanine']]] },
      { k: 'chuno', t: 'Chữ “no” và chữ “chỉ”', meo: 'Có *C=C* là hết “no”. Có *nhóm lạ* là hết chữ “chỉ”.',
        ro: 'Alliin CH2=CH–CH2–S(=O)–CH2–CH(NH2)–COOH vẫn là amino acid, nhưng không no (có C=C) và còn nhóm S=O. Allicin mất cả –NH2 lẫn –COOH nên không còn là amino acid.',
        q: '25t3 29m17',
        hoi: [['chon', 'Alliin CH2=CH–CH2–S(=O)–CH2–CH(NH2)–COOH là amino acid', ['không no', 'no, mạch hở', 'thơm', 'có 2 nhóm –COOH'], 'Có liên kết C=C ở đầu mạch.']] }
    ],
    cach: [
      { k: 'huong', t: 'Amino acid chạy về cực nào', dau: 'Cho *pH của dung dịch* và pI (hoặc công thức amino acid), hỏi nó dịch chuyển về đâu trong điện trường.',
        buoc: ['So pH với pI', 'pH lớn hơn pI: thiếu H^{+}, thành ion âm; nhỏ hơn: dư H^{+}, thành ion dương', 'Trái dấu hút nhau: ion âm về cực dương, ion dương về cực âm'],
        q: '22t3 24t3', mau: { i: 0, ph: 6 },
        rand: function (r) { var i = r.int(0, 3), ds = [1, 2, 6, 7, 11, 12].filter(function (x) { return Math.abs(x - AA[i][1]) >= 2 || (x === 6 && AA[i][1] === 6); }); return { i: i, ph: r.pick(ds) }; },
        lam: function (p) {
          var x = AA[p.i], s = p.ph > x[1] ? 1 : p.ph < x[1] ? -1 : 0;
          var a = ['lớn hơn pI', 'nhỏ hơn pI', 'bằng pI'], b = ['thiếu H^{+}, thành ion âm', 'dư H^{+}, thành ion dương', 'là ion lưỡng cực, điện tích bằng 0'], c = ['cực dương', 'cực âm', 'không cực nào'];
          var k = s === 1 ? 0 : s === -1 ? 1 : 2;
          function dau(ds) { return [ds[k]].concat(ds.filter(function (_, i) { return i !== k; })); }
          return { de: x[0] + ' có ' + x[2] + ', pI khoảng ' + H(x[1]) + '. Đặt trong điện trường ở pH = ' + p.ph + ', nó chạy về cực nào?',
            b: [['chon', 'pH đang thế nào so với pI?', dau(a), p.ph + (s === 1 ? ' > ' : s === -1 ? ' < ' : ' = ') + H(x[1])],
              ['chon', 'Vậy nó', dau(b), s === 1 ? 'pH cao hơn pI thì H^{+} bị lấy đi, còn lại –COO^{–}.' : s === -1 ? 'pH thấp hơn pI thì H^{+} dồn vào, thành –NH3^{+}.' : 'Số điện dương và âm bằng nhau.'],
              ['chon', 'Nó chạy về', dau(c), s === 0 ? 'Điện tích bằng 0 nên đứng yên.' : 'Trái dấu thì hút nhau.']] };
        } },
      { k: 'ketinh', t: 'Làm nguội cho kết tinh', dau: 'Cho độ tan ở hai nhiệt độ và tinh thể *ngậm nước*, hỏi bao nhiêu tinh thể tách ra.',
        buoc: ['Tính chất tan trong dung dịch nóng', 'Đặt x là khối lượng tinh thể ngậm nước', 'Lấy dung dịch và chất tan ban đầu trừ phần nằm trong tinh thể', 'Phần còn lại vẫn bão hòa: lập tỉ lệ theo độ tan lúc nguội, giải x'],
        q: '22t3', mau: { m: 1000, a: 112, b: 74 },
        rand: function (r) { return { m: r.pick([500, 800, 1000, 2000]), a: r.pick([105, 108, 112, 116, 120]), b: r.pick([68, 70, 74, 76]) }; },
        lam: function (p) {
          var c = p.m * p.a / (100 + p.a), t = p.b / (100 + p.b), x = (c - p.m * t) / (169 / 187 - t);
          return { de: 'Độ tan của bột ngọt (MSG, M = 169) là ' + p.a + ' g/100 g nước ở 60 °C và ' + p.b + ' g/100 g nước ở 25 °C. Làm nguội ' + H(p.m) + ' kg dung dịch bão hòa từ 60 °C xuống 25 °C thì tách ra bao nhiêu kg tinh thể MSG.H2O (M = 187)?',
            b: [so('Trong ' + H(p.m) + ' kg dung dịch nóng có bao nhiêu kg MSG?', c, 'kg', 'Cứ ' + (100 + p.a) + ' g dung dịch có ' + p.a + ' g MSG: ' + H(p.m) + ' × ' + p.a + ' : ' + (100 + p.a) + ' = ' + H(c) + ' kg'),
              ['chon', 'Gọi x là khối lượng tinh thể MSG.H2O. MSG nằm trong đó là', ['x × 169/187', 'x', 'x × 187/169', 'x × 18/187'], 'Trong 187 g tinh thể có 169 g MSG, còn lại là nước.'],
              ['chon', 'Dung dịch còn lại nặng', ['(' + H(p.m) + ' − x) kg', H(p.m) + ' kg', '(' + H(p.m) + ' + x) kg', '(' + H(p.m) + ' − ' + H(c) + ') kg'], 'Cả MSG lẫn nước trong tinh thể đều rời dung dịch.'],
              so('Giải ra x bằng bao nhiêu kg?', x, 'kg', '(' + H(c) + ' − x × 169/187) : (' + H(p.m) + ' − x) = ' + p.b + ' : ' + (100 + p.b) + ', được x ≈ ' + H(lam(x, 1)) + ' kg', Math.max(1, x * 0.01))] };
        } }
    ]
  });

  // ======================================================== PEPTIDE – PROTEIN
  var M = { Gly: 75, Ala: 89, Val: 117 }, BO = ['Gly', 'Ala', 'Val', 'Lys', 'Glu', 'Ser', 'Phe'];
  function dem(s, x) { return s.filter(function (y) { return y === x; }).length; }
  // Số α-amino acid no, một –NH2, một –COOH theo số C
  var LOAI = { 2: 1, 3: 1, 4: 2, 5: 3 };
  function cachChia3(c) { var o = []; for (var i = 2; i <= 5; i++) for (var j = i; j <= 5; j++) { var k = c - i - j; if (k >= j && k <= 5) o.push([i, j, k]); } return o; }
  function demTri(x) {
    var n = LOAI[x[0]] * LOAI[x[1]] * LOAI[x[2]];
    if (x[0] === x[1] && x[1] === x[2]) return Math.pow(LOAI[x[0]], 3);
    if (x[0] === x[1] || x[1] === x[2]) return 3 * n;
    return 6 * n;
  }
  SQ.bai({
    id: 'peptide', quai: 'Trứng Cáu', loi: 'Luộc thì đông, gặp Cu(OH)2 thì tím mặt.',
    meo: [
      { k: 'namtay', t: 'Đếm liên kết peptide', meo: '*n người* nắm tay thành hàng thì có *n − 1* cái nắm tay.',
        ro: 'Dipeptide 2 gốc, 1 liên kết. Tripeptide 3 gốc, 2 liên kết. Tetrapeptide 4 gốc, 3 liên kết. Tên gọi đếm theo số gốc, không đếm theo số liên kết.',
        q: '22m6 22s4 23s1 23m11 23t2',
        hoi: [
          ['so', 'Ala–Gly–Val–Gly–Ala có mấy liên kết peptide?', 4, '', '5 gốc thì 4 cái nắm tay.'],
          ['chon', 'Peptide mạch hở có 3 liên kết peptide là', ['tetrapeptide', 'tripeptide', 'dipeptide', 'pentapeptide'], '3 cái nắm tay cần 4 người.']
        ] },
      { k: 'conh', t: 'Liên kết nào mới là peptide', meo: '*–CO–NH–* nối hai *α-amino acid* mới được gọi là liên kết peptide.',
        ro: 'Nylon-6,6 cũng có –CO–NH– nhưng không làm từ α-amino acid, nên là polyamide chứ không phải polypeptide. Protein đơn giản cắt hết chỉ ra α-amino acid.',
        q: '25m7 29m7 23m13 29m17',
        hoi: [
          ['chon', 'Thủy phân hoàn toàn protein đơn giản thu được', ['α-amino acid', 'acid béo', 'monosaccharide', 'nucleotide']],
          ['loai', 'Xếp vào nhóm', ['Protein', 'Polyamide, không phải protein'], [['Lòng trắng trứng', 0], ['Tơ tằm', 0], ['Nylon-6,6', 1], ['Capron', 1]]]
        ] },
      { k: 'tritim', t: 'Phản ứng màu biuret', meo: 'Từ *TRI* trở lên mới *TÍM*.',
        ro: 'Phải có ít nhất 2 liên kết peptide mới ôm được Cu^{2+}. Dipeptide chỉ có 1 nên không tím. Lúc làm: CuSO4 + NaOH ra kết tủa Cu(OH)2 xanh lam trước, thêm protein vào mới thành dung dịch tím.',
        q: '22m16 24t1 29m8 24m11 23t2',
        hoi: [
          ['loai', 'Gặp Cu(OH)2 trong kiềm thì', ['Tím', 'Không tím'], [['Gly–Ala', 1], ['Gly–Ala–Val', 0], ['Lòng trắng trứng', 0], ['Glycine', 1], ['Ala–Ala–Gly', 0]]],
          ['chon', 'Phân biệt Ala–Ala–Gly với Gly–Ala bằng', ['Cu(OH)2 trong kiềm', 'dung dịch NaOH', 'dung dịch HCl', 'dung dịch NaCl'], 'Tri thì tím, đi thì không.']
        ] },
      { k: 'mau', t: 'Trứng đổi màu', meo: 'Trứng gặp *HNO3* thì *vàng*, gặp *Cu(OH)2* thì *tím*, gặp lửa thì *khét mùi tóc*.',
        ro: 'Màu đỏ gạch là của Cu2O, do nhóm –CHO tạo ra khi đun nóng, không liên quan tới protein. Đề hay tráo tím với đỏ gạch.',
        q: '29m8 24m11',
        hoi: [
          ['ghep', 'Lòng trắng trứng gặp gì thì ra gì?', [['HNO3 đặc', 'Kết tủa vàng'], ['Cu(OH)2 trong kiềm', 'Màu tím'], ['Đun nóng', 'Đông tụ'], ['Đốt cháy', 'Khét như tóc cháy']]],
          ['chon', 'Trộn lòng trắng trứng, NaOH và ít CuSO4 thì thấy', ['màu tím', 'màu đỏ gạch', 'kết tủa vàng', 'kết tủa trắng']]
        ] },
      { k: 'luoc', t: 'Luộc trứng là gì', meo: '*Luộc trứng* là đông tụ: đặc lại, không quay về được, nhưng *vẫn là protein*.',
        ro: 'Nhiệt, acid, kiềm, muối kim loại nặng đều làm protein biến tính. Nấu riêu cua, làm đậu hũ cũng là đông tụ. Không có amino acid nào rơi ra.',
        q: '23m16 29m8',
        hoi: [['chon', 'Đun nóng lòng trắng trứng, hiện tượng chính là', ['protein đông tụ', 'protein tan hết thành amino acid', 'sủi bọt CO2', 'có kết tủa bạc']]] },
      { k: 'bamuoibay', t: 'Enzyme và nhiệt độ', meo: 'Enzyme chạy nhanh nhất ở *37 °C*. Nóng quá là *chín*, nghỉ việc.',
        ro: 'Từ 0 tới 37 °C tốc độ tăng dần. Quá 37 °C, enzyme (bản chất là protein) biến tính nên tốc độ tụt, tới khoảng 50 °C thì hết hẳn.',
        q: '21t1',
        hoi: [
          ['chon', 'Quá 37 °C, phản ứng có enzyme chậm lại vì', ['enzyme bị biến tính', 'chất phản ứng đã hết', 'enzyme bay hơi', 'nhiệt độ cao làm mọi phản ứng chậm lại']],
          ['xep', 'Xếp tốc độ phản ứng có enzyme tăng dần', ['50 °C', '10 °C', '37 °C'], 'Ở 50 °C enzyme đã chín, tốc độ gần bằng 0.']
        ] },
      { k: 'viec', t: 'Protein làm việc gì', meo: 'Protein *chở đồ, xúc tác, giữ pH*. Còn acid béo là việc của *chất béo*.',
        ro: 'Hemoglobin chở oxygen, enzyme xúc tác phản ứng, protein trong máu giúp giữ pH ổn định. Acid béo thiết yếu thì lấy từ dầu mỡ.',
        q: '24m12',
        hoi: [['loai', 'Có phải việc của protein không?', ['Việc của protein', 'Không phải'], [['Chở oxygen trong máu', 0], ['Xúc tác phản ứng sinh hóa', 0], ['Giữ pH của máu', 0], ['Cung cấp acid béo thiết yếu', 1]]]] },
      { k: 'mam', t: 'Nước mắm ngọt từ đâu', meo: '*Ủ mắm* là cắt protein của cá thành *amino acid*, nên nước mắm ngọt thịt.',
        ro: 'Tương, chao, nước tương cũng vậy, chỉ đổi cá thành đậu nành. Enzyme của vi sinh vật cắt liên kết –CO–NH–. Đun với acid hoặc kiềm cũng cắt được.',
        q: '21m6 22m6',
        hoi: [['chon', 'Làm nước mắm, tương, chao là quá trình', ['thủy phân protein', 'thủy phân chất béo', 'lên men tinh bột', 'đông tụ protein']]] },
      { k: 'nc', t: 'Đầu N, đầu C', meo: 'Đầu *N đứng trái*, đầu *C đứng phải*. Đổi chỗ là thành chất khác.',
        ro: 'Gly–Ala khác Ala–Gly. Thứ tự quan trọng nên từ 2 loại amino acid ghép được 2 × 2 = 4 dipeptide, tính cả Gly–Gly và Ala–Ala.',
        q: '23t2 29s3 21s5',
        hoi: [
          ['so', 'Từ Gly và Val ghép được mấy dipeptide mạch hở?', 4, 'chất', 'Gly–Gly, Val–Val, Gly–Val, Val–Gly.'],
          ['chon', 'Gly–Ala và Ala–Gly là', ['hai chất đồng phân', 'cùng một chất', 'hai chất đồng đẳng', 'hai amino acid'], 'Cùng công thức phân tử, khác thứ tự nối.']
        ] },
      { k: 'demo', t: 'Đếm N và O trong peptide', meo: 'Peptide của Gly, Ala, Val có *n gốc* thì có *n N* và *n + 1 O*.',
        ro: 'Mỗi amino acid góp 2 O, mỗi mối nối mất 1 O theo nước: 2n − (n − 1) = n + 1. Nên thấy N3O4 là biết tripeptide.',
        q: '23t2 21s5',
        hoi: [
          ['so', 'Gly–Ala–Val có mấy nguyên tử O?', 4, 'O', '3 gốc thì 3 + 1 = 4.'],
          ['chon', 'Peptide C7H13N3O4 (tạo từ Gly, Ala) là', ['tripeptide', 'dipeptide', 'tetrapeptide', 'pentapeptide'], 'Có 3 N nên có 3 gốc.']
        ] },
      { k: 'koh', t: 'Peptide ăn bao nhiêu kiềm', meo: 'Cắt hết rồi *mỗi amino acid ăn một KOH*: n gốc thì n KOH.',
        ro: '1 mol Ala–Gly–Ala ăn 3 mol KOH, ra 3 mol muối và chỉ 1 mol H2O. Quy tắc này đúng khi mỗi amino acid có một –COOH.',
        q: '24s4',
        hoi: [['so', '1 mol Gly–Ala–Val–Gly phản ứng tối đa với mấy mol NaOH?', 4, 'mol'], ['so', '0,1 mol Gly–Ala–Gly phản ứng tối đa với bao nhiêu mol KOH?', 0.3, 'mol']] },
      { k: 'bonlo', t: 'Bốn lọ mất nhãn', meo: '*Iodine* tìm tinh bột, *Cu(OH)2* tìm protein, *AgNO3/NH3* tìm glucose, *nước bromine* tìm aniline.',
        ro: 'Xanh tím, tím, bạc sáng, kết tủa trắng. Gặp bảng thuốc thử thì lần theo từng màu, loại được là chốt ngay.',
        q: '24m11',
        hoi: [['ghep', 'Dấu hiệu này là của chất nào?', [['Iodine: xanh tím', 'Hồ tinh bột'], ['Cu(OH)2: tím', 'Lòng trắng trứng'], ['AgNO3/NH3: bạc sáng', 'Glucose'], ['Nước bromine: trắng', 'Aniline']]]] },
      { k: 'hno', t: 'Amine với nitrous acid', meo: 'Gặp HNO2: amine mạch hở *sủi N2*, aniline *để lạnh thì im*.',
        ro: 'Ở 0 – 5 °C, aniline + HNO2 + HCl ra muối diazonium tan trong nước, không có bọt khí. Alkylamine bậc 1 + HNO2 ở nhiệt độ thường ra alcohol và N2.',
        q: '29t2',
        hoi: [['loai', 'Có sủi bọt khí không?', ['Sủi N2', 'Không có khí'], [['C2H5NH2 + HNO2, nhiệt độ thường', 0], ['CH3NH2 + HNO2, nhiệt độ thường', 0], ['Aniline + HNO2 + HCl, 5 °C', 1]]]] },
      { k: 'tron', t: 'Protein nào tan được', meo: '*Tròn* thì tan, *sợi* thì không.',
        ro: 'Albumin (lòng trắng trứng), hemoglobin (máu) hình cầu, tan thành dung dịch keo. Keratin (tóc, móng), tơ tằm, collagen hình sợi, không tan. Tóc mà tan được thì gội đầu xong hết tóc.',
        q: '29t2',
        hoi: [['loai', 'Bỏ vào nước thì', ['Tan thành dung dịch keo', 'Không tan'], [['Albumin', 0], ['Hemoglobin', 0], ['Keratin (tóc)', 1], ['Tơ tằm', 1]]]] },
      { k: 'dam', t: 'Tính đạm trong bữa ăn', meo: 'Số gam đạm = *món ăn × phần trăm đạm*, xong cộng lại.',
        ro: '150 g gà loại 25% đạm: 37,5 g. 200 g cá hồi loại 22%: 44 g. 50 g phô mai loại 7%: 3,5 g. Tổng 85 g.',
        q: '25s6',
        hoi: [['so', '200 g cá hồi, cứ 100 g có 22 g protein. Có bao nhiêu gam protein?', 44, 'g']] }
    ],
    cach: [
      { k: 'M', t: 'Phân tử khối của peptide', dau: 'Cho thứ tự các amino acid, hỏi *M của peptide*. Cộng hết rồi *trừ 18 cho mỗi cái nắm tay*.',
        buoc: ['Cộng M các amino acid', 'Đếm số liên kết peptide: n − 1', 'Trừ 18 cho mỗi liên kết'],
        q: '23m17', mau: { s: ['Gly', 'Ala', 'Val'] },
        rand: function (r) { var n = r.int(3, 5), s = []; while (s.length < n) s.push(r.pick(['Gly', 'Ala', 'Val'])); return { s: s }; },
        lam: function (p) {
          var t = p.s.reduce(function (a, x) { return a + M[x]; }, 0), k = p.s.length - 1, m = t - 18 * k;
          return { de: 'Phân tử khối của ' + p.s.join('–') + ' là bao nhiêu? (Gly 75, Ala 89, Val 117)',
            b: [so('Tổng M của ' + p.s.length + ' amino acid?', t, '', p.s.map(function (x) { return M[x]; }).join(' + ') + ' = ' + t, 0.5),
              so('Có mấy liên kết peptide?', k, '', p.s.length + ' gốc thì ' + k + ' liên kết.', 0.1),
              so('Vậy M của peptide?', m, '', t + ' − ' + k + ' × 18 = ' + m, 0.5)] };
        } },
      { k: 'hon', t: 'Hỗn hợp hai peptide', dau: 'Cho *tổng mol hai peptide* và *tổng mol amino acid* sau khi thủy phân. Lập hệ hai phương trình.',
        buoc: ['Đặt x, y là số mol hai peptide', 'Một phương trình cho số mol peptide', 'Một phương trình cho số mol amino acid (nhân số gốc)', 'Giải hệ, đếm amino acid đề hỏi rồi nhân M'],
        q: '23s6', mau: { a: ['Gly', 'Ala'], b: ['Gly', 'Ala', 'Ala'], x: 0.04, y: 0.06, h: 'Ala' },
        rand: function (r) {
          var c = r.pick([[['Gly', 'Ala'], ['Gly', 'Ala', 'Ala'], 'Gly'], [['Ala', 'Val'], ['Gly', 'Ala', 'Gly'], 'Ala'], [['Gly', 'Gly'], ['Ala', 'Gly', 'Val'], 'Gly'], [['Gly', 'Ala', 'Ala'], ['Ala', 'Gly', 'Ala', 'Val'], 'Ala'], [['Gly', 'Val'], ['Gly', 'Ala', 'Gly'], 'Gly']]);
          return { a: c[0], b: c[1], x: r.int(2, 9) / 100, y: r.int(2, 9) / 100, h: c[2] };
        },
        lam: function (p) {
          var na = p.a.length, nb = p.b.length, s = p.x + p.y, t = na * p.x + nb * p.y, k = dem(p.a, p.h) * p.x + dem(p.b, p.h) * p.y, m = k * M[p.h];
          var A = p.a.join('–'), B = p.b.join('–');
          return { de: 'Hỗn hợp gồm ' + A + ' và ' + B + ' có tổng số mol ' + H(s) + ' mol. Thủy phân hoàn toàn thu được ' + H(t) + ' mol amino acid. Tính khối lượng ' + p.h + ' thu được (M = ' + M[p.h] + '), làm tròn đến hàng phần mười.',
            b: [['chon', 'Gọi x, y là số mol ' + A + ' và ' + B + '. Hệ phương trình là', ['x + y = ' + H(s) + '; ' + na + 'x + ' + nb + 'y = ' + H(t), 'x + y = ' + H(t) + '; ' + na + 'x + ' + nb + 'y = ' + H(s), 'x + y = ' + H(s) + '; ' + nb + 'x + ' + na + 'y = ' + H(t)], A + ' cắt ra ' + na + ' amino acid, ' + B + ' cắt ra ' + nb + '.'],
              so('Số mol ' + B + ' (y)?', p.y, 'mol', 'y = ' + H(t) + ' − ' + na + ' × ' + H(s) + ' = ' + H(p.y) + ', suy ra x = ' + H(p.x)),
              so('Số mol ' + p.h + '?', k, 'mol', dem(p.a, p.h) + ' × ' + H(p.x) + ' + ' + dem(p.b, p.h) + ' × ' + H(p.y) + ' = ' + H(k) + ' mol'),
              so('Vậy khối lượng ' + p.h + '?', m, 'g', H(k) + ' × ' + M[p.h] + ' = ' + H(lam(m, 1)) + ' g', Math.max(0.06, m * 0.006))] };
        } },
      { k: 'demtri', t: 'Đếm tripeptide theo công thức', dau: 'Cho công thức phân tử có *N3O4*, hỏi có mấy tripeptide. Chia số C cho 3 amino acid, *mỗi cái ít nhất 2 C*.',
        buoc: ['Công thức có N3O4 nên là tripeptide', 'Chia số C cho 3 amino acid, mỗi cái ít nhất 2 C', 'Mỗi cách chia: nhân số loại amino acid với số cách xếp chỗ', 'Cộng lại'],
        q: '21s5', mau: { c: 8 },
        rand: function (r) { return { c: r.pick([6, 7, 8, 9]) }; },
        lam: function (p) {
          var ds = cachChia3(p.c), t = ds.reduce(function (a, x) { return a + demTri(x); }, 0), ten = function (x) { return x.join(' + '); };
          var sai = [['2 + 2 + ' + (p.c - 3), '1 + 2 + ' + (p.c - 3)], ['1 + 1 + ' + (p.c - 2)], ['0 + ' + (p.c - 4) + ' + 4']].map(function (x) { return x[x.length - 1]; });
          var b = [['chon', 'Chia ' + p.c + ' C cho 3 amino acid thế nào?', [ds.map(ten).join(' hoặc ')].concat(sai), 'Amino acid nhỏ nhất là Gly, đã có 2 C.']];
          ds.forEach(function (x) { b.push(so('Trường hợp ' + ten(x) + ': mấy tripeptide?', demTri(x), 'chất', 'Số loại α-amino acid: 2 C có 1 (Gly), 3 C có 1 (Ala), 4 C có 2, 5 C có 3. Số cách xếp chỗ: ' + (x[0] === x[2] ? '1' : x[0] === x[1] || x[1] === x[2] ? '3' : '6') + '.', 0.1)); });
          if (ds.length > 1) b.push(so('Vậy có tất cả mấy tripeptide?', t, 'chất', ds.map(demTri).join(' + ') + ' = ' + t, 0.1));
          return { de: 'Có mấy tripeptide mạch hở ứng với công thức C' + p.c + 'H' + (2 * p.c - 1) + 'N3O4? (Tạo từ α-amino acid no, mỗi chất một –NH2 và một –COOH.)', b: b };
        } },
      { k: 'domino', t: 'Ghép mạch peptide', dau: 'Cho các *mảnh cắt ra từ peptide*, hỏi trình tự. Chơi như *domino*: chồng đầu này lên đuôi kia.',
        buoc: ['Tìm gốc đứng đầu: chỉ xuất hiện bên trái, không bao giờ bên phải', 'Đặt mảnh có gốc đó vào đầu N', 'Nối tiếp mảnh bắt đầu bằng gốc cuối vừa đặt', 'Đọc lại cả chuỗi, đếm vị trí đề hỏi'],
        q: '29s3', mau: { kieu: 'cat', manh: [['Arg', 'Pro', 'Pro', 'Gly', 'Phe'], ['Ser', 'Pro', 'Phe'], ['Arg']], h: 'Ser' },
        rand: function (r) { var s = r.shuffle(BO).slice(0, 5); return { kieu: 'chong', s: s, t: r.shuffle([0, 1, 2, 3]) }; },
        lam: function (p) {
          if (p.kieu === 'cat') {
            var ch = [].concat.apply([], p.manh), vt = ch.indexOf(p.h) + 1, mh = p.manh.map(function (x) { return x.join('–'); });
            return { de: 'Một nonapeptide có amino acid ở *hai đầu giống nhau*. Cắt bằng enzyme được ba mảnh: ' + mh[0] + ', ' + mh[1] + ' và ' + mh[2] + '. ' + p.h + ' đứng thứ mấy tính từ đầu N?',
              b: [['chon', 'Hai đầu giống nhau thì đó phải là', ['Arg', 'Phe', 'Ser', 'Pro'], 'Arg vừa đứng đầu một mảnh, vừa có một mảnh chỉ toàn Arg để đứng cuối.'],
                ['xep', 'Xếp ba mảnh từ đầu N sang đầu C', mh, 'Mảnh dài bắt đầu bằng Arg đứng trước, Arg lẻ đứng cuối, mảnh còn lại vào giữa.'],
                so(p.h + ' ở vị trí thứ mấy?', vt, '', ch.join('–') + ': ' + p.h + ' đứng thứ ' + vt + '.', 0.1)] };
          }
          var dt = p.t.map(function (i) { return p.s[i] + '–' + p.s[i + 1]; });
          return { de: 'Thủy phân không hoàn toàn một pentapeptide mạch hở (5 gốc khác nhau) thu được các dipeptide: ' + dt.join(', ') + '. Tìm trình tự từ đầu N sang đầu C.',
            b: [['chon', 'Gốc nào chỉ đứng bên trái, không bao giờ đứng bên phải?', p.s.slice(0, 4), p.s[0] + ' không nằm sau gốc nào nên là đầu N.'],
              ['xep', 'Nối domino từ đầu N', p.s, p.s.join('–')]] };
        } }
    ]
  });
})(window);
