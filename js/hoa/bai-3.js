/* Săn quái Hóa 12 · Chương 4: đại cương polymer, vật liệu polymer. Cách khai báo: xem đầu js/hoa/loi.js */
(function (g) {
  'use strict';
  var SQ = g.SanQuai, so = SQ.so, H = SQ.hien;
  function lam(x, dp) { return g.Chem.round(x, dp); }

  // ======================================================== ĐẠI CƯƠNG POLYMER
  // [tên, mắt xích, M mắt xích]
  var POLY = [['cellulose triacetate', '[C6H7O2(OOCCH3)3]n', 288], ['polyethylene', '–(CH2–CH2)n–', 28], ['polypropylene', '–(CH2–CH(CH3))n–', 42], ['poly(vinyl chloride)', '–(CH2–CHCl)n–', 62.5],
    ['polystyrene', '–(CH2–CH(C6H5))n–', 104], ['cellulose', '(C6H10O5)n', 162], ['nylon-6', '–(NH–[CH2]5–CO)n–', 113], ['polyacrylonitrile', '–(CH2–CH(CN))n–', 53], ['poly(methyl methacrylate)', '–(CH2–C(CH3)(COOCH3))n–', 100]];
  // [đoạn lặp, monomer, tên monomer, M]
  var MONO = [['–CH2–CH(C6H5)–', 'CH2=CH–C6H5', 'styrene', 104], ['–CH2–CH(CH3)–', 'CH2=CH–CH3', 'propylene', 42], ['–CH2–CHCl–', 'CH2=CHCl', 'vinyl chloride', 62.5], ['–CH2–CH(CN)–', 'CH2=CH–CN', 'acrylonitrile', 53],
    ['–CH2–CH(OOCCH3)–', 'CH2=CH–OOCCH3', 'vinyl acetate', 86], ['–CF2–CF2–', 'CF2=CF2', 'tetrafluoroethylene', 100]];
  SQ.bai({
    id: 'polymer', quai: 'Rắn Mắt Xích', loi: 'Dài n mắt. Cắt được, nối thêm được.',
    meo: [
      { k: 'ngung', t: 'Trùng hợp hay trùng ngưng', meo: 'Trùng *ngưng* là ngưng tụ, *nhỏ ra nước*. Trùng *hợp* chỉ hợp lại, không rơi gì.',
        ro: 'Trùng ngưng: monomer có ít nhất hai nhóm chức, ghép lại và tách H2O (nylon-6,6, PET, poly(phenol formaldehyde)). Trùng hợp: monomer có nối đôi, cộng vào nhau (PE, PVC, PS, PMMA, polyacrylonitrile).',
        q: '24m13 21m4 29s5 21t4',
        hoi: [
          ['loai', 'Làm ra bằng phản ứng nào?', ['Trùng hợp', 'Trùng ngưng'], [['Polyethylene', 0], ['Polyacrylonitrile', 0], ['PVC', 0], ['Nylon-6,6', 1], ['PET', 1], ['Poly(phenol formaldehyde)', 1]]],
          ['chon', 'Ghép monomer thành polymer, kèm theo tách ra H2O, là phản ứng', ['trùng ngưng', 'trùng hợp', 'thủy phân', 'lưu hóa'], 'Ngưng thì nhỏ ra nước.']
        ] },
      { k: 'dk', t: 'Ai trùng hợp được', meo: 'Phải có *C=C* hoặc *vòng kém bền*. Benzene bền quá nên chịu thua.',
        ro: 'Caprolactam là vòng 7 cạnh kém bền, mở vòng ra nylon-6. Còn H2N[CH2]5COOH thì trùng ngưng, cũng ra nylon-6. CH4, CH3OH không có gì để mở nên không trùng hợp.',
        q: '21s2 24s3',
        hoi: [
          ['loai', 'Trùng hợp được không?', ['Được', 'Không'], [['CH2=CH2', 0], ['CF2=CF2', 0], ['CH2=CHCl', 0], ['Caprolactam', 0], ['Benzene', 1], ['CH3OH', 1]]],
          ['chon', 'Caprolactam trùng hợp được vì', ['có vòng kém bền, mở ra được', 'có liên kết C=C', 'có sẵn –NH2 và –COOH ở hai đầu', 'có vòng benzene']]
        ] },
      { k: 'gach', t: 'Từ polymer lùi về monomer', meo: 'Tháo *hai gạch nối* ở hai đầu, dồn vào giữa thành *C=C*.',
        ro: '–(CH2–CHCl)n– lùi về CH2=CHCl. –(CH2–CH(C6H5))n– lùi về styrene. PMMA lùi về methyl methacrylate CH2=C(CH3)COOCH3.',
        q: '25m8 22m9 22s6 21m8 24m14',
        hoi: [
          ['ghep', 'Nối polymer với monomer', [['–(CH2–CH2)n–', 'CH2=CH2'], ['–(CH2–CHCl)n–', 'CH2=CHCl'], ['–(CH2–CH(CH3))n–', 'CH2=CH–CH3'], ['–(CH2–CH(C6H5))n–', 'CH2=CH–C6H5']]],
          ['chon', 'PMMA được trùng hợp từ', ['CH2=C(CH3)COOCH3', 'CH3COOCH=CH2', 'CH2=CHCOOC2H5', 'CH2=C(CH3)COOC2H5'], 'Methyl methacrylate: gốc methyl gắn vào O.']
        ] },
      { k: 'cgt', t: 'Cắt, giữ hay tăng mạch', meo: '*Cắt*: thủy phân, nhiệt phân. *Tăng*: lưu hóa. *Giữ*: chỉ thay đồ treo bên hông.',
        ro: 'Thủy phân tinh bột, trâu bò tiêu hóa cỏ, nung polystyrene ra styrene đều là cắt mạch. Poly(vinyl acetate) + NaOH ra poly(vinyl alcohol) chỉ đổi nhóm bên hông nên giữ nguyên mạch.',
        q: '21m12 22m10 23m5 24m15',
        hoi: [
          ['loai', 'Mạch polymer thế nào?', ['Cắt mạch', 'Giữ nguyên', 'Tăng mạch'], [['Thủy phân cellulose', 0], ['Nung polystyrene ra styrene', 0], ['Poly(vinyl acetate) + NaOH', 1], ['Lưu hóa cao su', 2], ['Trâu bò tiêu hóa cỏ', 0]]],
          ['chon', 'Nung polystyrene thu được styrene là phản ứng', ['cắt mạch polymer', 'giữ nguyên mạch polymer', 'tăng mạch polymer', 'trùng ngưng']]
        ] },
      { k: 'xich', t: 'Polymer là gì', meo: 'Phân tử khối *lớn*, do nhiều *mắt xích* nối lại như dây xích xe đạp.',
        ro: 'Chữ n ở ngoài ngoặc là số mắt xích, gọi là độ polymer hóa. Muốn tìm n thì lấy M của cả mạch chia cho M của một mắt xích.',
        q: '23m3 21s1',
        hoi: [
          ['chon', 'Polymer là chất có phân tử khối', ['lớn, do nhiều mắt xích nối nhau', 'nhỏ, do nhiều mắt xích nối nhau', 'lớn, do nhiều ion hút nhau', 'nhỏ, do nhiều phân tử H2O nối nhau']],
          ['so', 'Một mạch polyethylene –(CH2–CH2)n– có M = 28 000. n bằng mấy?', 1000, '', '28 000 : 28 = 1000.', 1]
        ] }
    ],
    cach: [
      { k: 'n', t: 'Đếm số mắt xích', dau: 'Cho *M của cả mạch*, hỏi có bao nhiêu mắt xích.',
        buoc: ['Viết công thức một mắt xích', 'Cộng ra M của một mắt xích', 'n = M cả mạch chia M một mắt xích'],
        q: '21s1', mau: { i: 0, n: 1200 },
        rand: function (r) { return { i: r.int(1, 8), n: r.int(4, 40) * 50 }; },
        lam: function (p) {
          var x = POLY[p.i], m = x[2] * p.n;
          return { de: 'Một đoạn mạch ' + x[0] + ' ' + x[1] + ' có phân tử khối ' + H(m) + '. Đoạn này có bao nhiêu mắt xích?',
            b: [so('M của một mắt xích?', x[2], '', 'Cộng khối lượng các nguyên tử trong ngoặc: ' + H(x[2]) + '.', 0.3),
              so('Vậy có bao nhiêu mắt xích?', p.n, 'mắt xích', H(m) + ' : ' + H(x[2]) + ' = ' + H(p.n), 1)] };
        } },
      { k: 'mono', t: 'Nhìn mạch tìm monomer', dau: 'Cho *hình một đoạn mạch polymer*, hỏi monomer hoặc phân tử khối của monomer.',
        buoc: ['Tìm đoạn lặp lại', 'Tháo hai gạch nối ở hai đầu, dồn vào giữa thành C=C', 'Cộng M của monomer (bằng đúng M mắt xích)'],
        q: '22s6 25m8', mau: { i: 0 },
        rand: function (r) { return { i: r.int(1, 5) }; },
        lam: function (p) {
          var x = MONO[p.i], d = x[0].replace(/^–|–$/g, ''), khac = MONO.filter(function (y) { return y !== x; });
          return { de: 'Đoạn mạch của một polymer: …–' + [d, d, d].join('–') + '–… Monomer tạo nên polymer này có phân tử khối bằng bao nhiêu?',
            b: [['chon', 'Đoạn lặp lại là', [x[0], khac[0][0], khac[1][0], khac[2][0]], 'Cứ hết một đoạn ' + x[0] + ' thì mạch lặp lại.'],
              ['chon', 'Tháo gạch nối, được monomer nào?', [x[1], khac[0][1], khac[1][1], khac[2][1]], 'Dồn hai gạch vào giữa hai C của mạch chính: ' + x[1] + ' (' + x[2] + ').'],
              so('Vậy phân tử khối của monomer?', x[3], '', 'Trùng hợp không rơi gì nên M monomer bằng M mắt xích: ' + H(x[3]) + '.', 0.3)] };
        } }
    ]
  });

  // ======================================================== VẬT LIỆU POLYMER
  // [tên, công thức mắt xích, C, M]
  var CC = [['PET –OC–C6H4–COO–CH2CH2–O–', 'C10H8O4', 10, 192], ['polystyrene –CH2–CH(C6H5)–', 'C8H8', 8, 104], ['PVC –CH2–CHCl–', 'C2H3Cl', 2, 62.5], ['PMMA –CH2–C(CH3)(COOCH3)–', 'C5H8O2', 5, 100], ['nylon-6 –NH–[CH2]5–CO–', 'C6H11ON', 6, 113], ['cellulose', 'C6H10O5', 6, 162]];
  // [C, H, polymer]
  var HC = [[3, 6, 'polypropylene'], [2, 4, 'polyethylene'], [4, 6, 'polybuta-1,3-diene'], [5, 8, 'polyisoprene'], [8, 8, 'polystyrene']];
  SQ.bai({
    id: 'vatlieu', quai: 'Chai Số 1', loi: 'Đáy in số 1. Họ nhà nhựa có đủ 6 số.',
    meo: [
      { k: 'pho', t: 'Con số dưới đáy hộp nhựa', meo: '“*P*hở *H*à Nội *V*ừa *L*ên *P*hố *S*ài Gòn”',
        ro: '1 *P*ET, 2 *H*DPE, 3 P*V*C, 4 *L*DPE, 5 *P*P, 6 P*S*. HDPE và LDPE đều là polyethylene, trùng hợp từ CH2=CH2: H là cao, nhựa cứng làm can; L là thấp, nhựa mềm làm túi.',
        q: '24m14 21m8 21t4 23t3',
        hoi: [
          ['xep', 'Xếp từ số 1 tới số 6', ['PET', 'HDPE', 'PVC', 'LDPE', 'PP', 'PS'], 'Phở, Hà Nội, Vừa, Lên, Phố, Sài Gòn.'],
          ['chon', 'Hộp nhựa in số 5 được trùng hợp từ', ['CH2=CH–CH3', 'CH2=CH2', 'CH2=CH–C6H5', 'CH2=CHCl'], 'Số 5 là chữ Phố: PP, polypropylene.']
        ] },
      { k: 'via', t: 'Tơ tự nhiên, nhân tạo, tổng hợp', meo: 'Nhân tạo chỉ có *Vi–A*: *vi*sco và *a*cetate, đều chế từ cellulose.',
        ro: 'Tự nhiên: bông, len, tơ tằm. Nhân tạo (bán tổng hợp): visco, cellulose acetate. Tổng hợp: nylon, capron, nitron, tơ làm từ PET.',
        q: '24m16 29m10 22m13 23m9 23s2 21t4',
        hoi: [
          ['loai', 'Tơ loại nào?', ['Tự nhiên', 'Nhân tạo', 'Tổng hợp'], [['Bông', 0], ['Tơ tằm', 0], ['Visco', 1], ['Tơ acetate', 1], ['Nylon-6,6', 2], ['Nitron', 2], ['Capron', 2]]],
          ['chon', 'Chất nào là polymer nhân tạo?', ['tơ acetate', 'capron', 'cellulose', 'polyethylene'], 'Vi–A: visco và acetate.']
        ] },
      { k: 'amide', t: 'Tơ polyamide', meo: '*Nylon, capron* là polyamide: có –CO–NH–, *sợ cả acid lẫn kiềm*. Nitron chỉ giống tên.',
        ro: 'Nitron là polyacrylonitrile, mạch toàn C–C. Len và tơ tằm cũng có –CO–NH– nhưng là tơ tự nhiên. Mối nối amide bị acid và kiềm cắt nên đồ nylon kị nước giặt quá kiềm.',
        q: '23m9 23s2 22m13',
        hoi: [['loai', 'Có phải polyamide không?', ['Polyamide', 'Không'], [['Nylon-6,6', 0], ['Capron (nylon-6)', 0], ['Nitron', 1], ['Visco', 1], ['Tơ từ PET', 1]]]] },
      { k: 'pet', t: 'PET', meo: 'PET là poly*ester*: terephthalic acid + *e*thylene glycol, trùng ngưng.',
        ro: 'Mối nối –CO–O– cũng bị acid và kiềm cắt. Tơ PET là tơ tổng hợp. Ethylene glycol làm trực tiếp từ ethylene (KMnO4 loãng, lạnh); nó có hai –OH cạnh nhau nên hòa tan Cu(OH)2 ra xanh lam.',
        q: '21t4 23t3',
        hoi: [
          ['chon', 'PET thuộc loại', ['polyester', 'polyamide', 'polyethylene', 'polymer nhân tạo'], 'Mối nối là –CO–O–.'],
          ['loai', 'Đúng hay sai về PET?', ['Đúng', 'Sai'], [['Điều chế bằng trùng ngưng', 0], ['Là polyamide', 1], ['Bền trong acid và kiềm', 1], ['Tơ PET là tơ tổng hợp', 0], ['Tái chế được', 0]]]
        ] },
      { k: 'buna', t: 'Buna-S, buna-N', meo: 'Buna-*S* là *S*tyrene, buna-*N* là acrylo*n*itrile. Không chữ nào là lưu huỳnh.',
        ro: 'Buna: trùng hợp buta-1,3-diene. Buna-S, buna-N: đồng trùng hợp buta-1,3-diene với styrene hoặc acrylonitrile. Cao su thiên nhiên là polyisoprene. Lưu huỳnh chỉ dùng để lưu hóa.',
        q: '24t4 29t1',
        hoi: [['ghep', 'Cao su này làm từ gì?', [['Buna-S', 'buta-1,3-diene + styrene'], ['Buna-N', 'buta-1,3-diene + acrylonitrile'], ['Cao su thiên nhiên', 'polyisoprene'], ['Buna', 'chỉ buta-1,3-diene']]]] },
      { k: 'khau', t: 'Lưu hóa cao su', meo: 'Lưu hóa là *khâu* các mạch cao su bằng *chỉ –S–S–* thành *tấm lưới*.',
        ro: 'Cầu nối là disulfide, cấu trúc là mạng không gian (không phải mạch nhánh). Khâu xong thì cao su bền hơn, đàn hồi hơn, chịu nhiệt hơn, khó tan hơn.',
        q: '22m11 23m18 29t1 24t4 22m10',
        hoi: [
          ['chon', 'Cao su lưu hóa có cấu trúc', ['mạng không gian', 'mạch phân nhánh', 'mạch thẳng', 'mạch vòng']],
          ['chon', 'Cầu nối giữa các mạch trong cao su lưu hóa là', ['disulfide –S–S–', 'sulfide –S–', 'disulfate', 'liên kết ester']]
        ] },
      { k: 'betong', t: 'Composite', meo: 'Composite như *bê tông cốt thép*: *cốt* chịu lực, *nền* ôm lấy cốt.',
        ro: 'Phải có ít nhất hai thành phần: vật liệu nền (liên tục, kết dính) và vật liệu cốt (sợi hoặc hạt, chịu lực). Vì vậy không có composite nào chỉ gồm mỗi polymer.',
        q: '22m12 21m14',
        hoi: [
          ['loai', 'Nền hay cốt?', ['Vật liệu nền', 'Vật liệu cốt'], [['Nhựa bao quanh, kết dính', 0], ['Sợi thủy tinh', 1], ['Sợi carbon', 1], ['Phần chịu lực chính', 1], ['Phần liên tục', 0]]],
          ['chon', 'Câu nào SAI về composite?', ['Có loại chỉ gồm mỗi polymer', 'Có vật liệu nền và vật liệu cốt', 'Sợi thủy tinh hay dùng làm cốt', 'Nền giữ cho các thành phần dính với nhau']]
        ] },
      { k: 'viecnay', t: 'Vật liệu nào việc nấy', meo: 'Chất *dẻo* để nặn, *tơ* để dệt, *cao su* để co giãn, *keo* để dán.',
        ro: 'Polyacrylonitrile kéo sợi làm tơ nitron (len giả), không làm chất dẻo. Poly(urea-formaldehyde) là keo dán, gắn các bề mặt lại. Chỉ cao su mới có tính đàn hồi.',
        q: '21m13 29m9 23m15 22m13 29m10',
        hoi: [
          ['ghep', 'Dùng làm gì?', [['Polyethylene', 'Chất dẻo'], ['Polyacrylonitrile', 'Tơ'], ['Polybuta-1,3-diene', 'Cao su'], ['Poly(urea-formaldehyde)', 'Keo dán']]],
          ['chon', 'Vật liệu nào có tính đàn hồi?', ['cao su buna', 'tơ nitron', 'keo epoxy', 'PVC']]
        ] },
      { k: 'kinh', t: 'Thủy tinh hữu cơ', meo: 'Tấm kính nhựa trong suốt là *PMMA*: poly(*m*ethyl *m*eth*a*crylate).',
        ro: 'Còn gọi là plexiglas, cho hơn 90% ánh sáng đi qua, nhẹ và khó vỡ hơn kính thường. Trùng hợp từ CH2=C(CH3)COOCH3.',
        q: '29m11 22m9',
        hoi: [['chon', 'Thủy tinh hữu cơ (plexiglas) là', ['PMMA', 'PVC', 'PET', 'PS']]] },
      { k: 'lai', t: 'Dùng lại chai nhựa', meo: 'Chai cũ thành chậu cây là *tái sử dụng*.',
        ro: 'Dùng lại hoặc nấu chảy làm món khác là tái sử dụng, tái chế. Mang túi vải đi chợ, không lấy ống hút là giảm dùng nhựa.',
        q: '25m9',
        hoi: [['loai', 'Đây là biện pháp nào?', ['Tái sử dụng, tái chế', 'Giảm dùng nhựa'], [['Cắt chai cũ làm chậu cây', 0], ['Nấu chảy chai cũ kéo thành sợi', 0], ['Mang túi vải đi chợ', 1], ['Không lấy ống hút nhựa', 1]]]] }
    ],
    cach: [
      { k: 'ptc', t: 'Phần trăm C trong mắt xích', dau: 'Hỏi *phần trăm khối lượng carbon* trong một mắt xích.',
        buoc: ['Đếm số C trong mắt xích', 'Tính M của mắt xích', '%C = 12 × số C : M'],
        q: '21t4 23t3', mau: { i: 0 },
        rand: function (r) { return { i: r.int(1, 5) }; },
        lam: function (p) {
          var x = CC[p.i], k = 1200 * x[2] / x[3];
          return { de: 'Tính phần trăm khối lượng carbon trong một mắt xích ' + x[0] + '. Làm tròn đến hàng phần mười.',
            b: [so('Một mắt xích có mấy C?', x[2], '', 'Gom lại được ' + x[1] + '.', 0.1),
              so('M của mắt xích ' + x[1] + '?', x[3], '', 'M = ' + H(x[3]), 0.3),
              so('Vậy %C là bao nhiêu?', k, '%', '12 × ' + x[2] + ' : ' + H(x[3]) + ' × 100% = ' + H(lam(k, 1)) + '%', 0.15)] };
        } },
      { k: 'ctpt', t: 'Từ phần trăm ra công thức', dau: 'Cho *%C, %H và phân tử khối* của monomer, hỏi tên polymer.',
        buoc: ['Số C = M × %C : 12', 'Số H = M × %H : 1', 'Ghép thành công thức, đọc ra monomer và polymer'],
        q: '21m15', mau: { i: 0 },
        rand: function (r) { return { i: r.int(1, 4) }; },
        lam: function (p) {
          var x = HC[p.i], m = 12 * x[0] + x[1], c = lam(1200 * x[0] / m, 2), h = lam(100 * x[1] / m, 2), khac = HC.filter(function (y) { return y !== x; });
          return { de: 'Monomer của polymer X có ' + H(c) + '% C và ' + H(h) + '% H về khối lượng, phân tử khối ' + m + '. X là polymer nào?',
            b: [so('Một phân tử monomer có mấy C?', x[0], '', m + ' × ' + H(c) + '% : 12 = ' + x[0], 0.1),
              so('Có mấy H?', x[1], '', m + ' × ' + H(h) + '% : 1 = ' + x[1], 0.1),
              ['chon', 'Monomer C' + x[0] + 'H' + x[1] + ' tạo ra polymer nào?', [x[2], khac[0][2], khac[1][2], khac[2][2]], 'Monomer C' + x[0] + 'H' + x[1] + ' trùng hợp thành ' + x[2] + '.']] };
        } }
    ]
  });
})(window);
