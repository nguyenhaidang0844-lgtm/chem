/* Săn quái Hóa 12 · Chương 5: thế điện cực, pin Galvani, điện phân. Cách khai báo: xem đầu js/hoa/loi.js */
(function (g) {
  'use strict';
  var SQ = g.SanQuai, so = SQ.so, H = SQ.hien, E = SQ.the;
  function lam(x, dp) { return g.Chem.round(x, dp); }
  // [kim loại, ion, E°, nguyên tử khối, số electron]
  var KL = [['Mg', 'Mg^{2+}', -2.356, 24, 2], ['Al', 'Al^{3+}', -1.676, 27, 3], ['Zn', 'Zn^{2+}', -0.763, 65, 2], ['Fe', 'Fe^{2+}', -0.44, 56, 2], ['Ni', 'Ni^{2+}', -0.257, 59, 2],
    ['Sn', 'Sn^{2+}', -0.137, 119, 2], ['Pb', 'Pb^{2+}', -0.126, 207, 2], ['Cu', 'Cu^{2+}', 0.34, 64, 2], ['Ag', 'Ag^{+}', 0.799, 108, 1]];
  function kl(t) { return KL.filter(function (x) { return x[0] === t; })[0]; }
  function cap(x) { return x[1] + '/' + x[0]; }

  // ======================================================== THẾ ĐIỆN CỰC
  var CAP = [['Zn^{2+}', 'Zn', -0.763], ['Fe^{2+}', 'Fe', -0.44], ['Ni^{2+}', 'Ni', -0.257], ['Sn^{2+}', 'Sn', -0.137], ['Cu^{2+}', 'Cu', 0.34], ['Fe^{3+}', 'Fe^{2+}', 0.771], ['Ag^{+}', 'Ag', 0.799]];
  SQ.bai({
    id: 'thedc', quai: 'Đinh Gỉ', loi: 'Thua kẽm, thắng đồng.',
    meo: [
      { k: 'kna', t: 'Dãy điện hóa', meo: '“*Khi Nào Cần May Áo Giáp Sắt Nhớ Sang Phố Hỏi Cửa Hàng Á Phi Âu*”',
        ro: 'K, Na, Ca, Mg, Al, Zn (giáp), Fe (sắt), Ni, Sn, Pb, H, Cu, Hg, Ag, Pt, Au. Đi từ trái sang phải: kim loại yếu dần, ion mạnh dần. Khi đề cho số E° thì cứ theo số của đề.',
        q: '26m8 27m8 27m9 29m12 26m2',
        hoi: [
          ['xep', 'Xếp theo dãy điện hóa, kim loại yếu dần', ['Mg', 'Al', 'Zn', 'Fe', 'Ni', 'Cu', 'Ag'], 'May Áo Giáp Sắt Nhớ … Cửa … Á.'],
          ['chon', 'Trong câu thần chú, chữ “Hỏi” là', ['H (hydrogen)', 'Hg', 'Cu', 'Pb'], 'Hỏi là hydrogen, vạch số 0 của dãy. Hg là chữ “Hàng”.']
        ] },
      { k: 'lon', t: 'Đọc số E°', meo: 'E° *lớn* thì *ion* dữ. E° *nhỏ* thì *kim loại* dữ.',
        ro: 'Ag^{+}/Ag = +0,80 V: ion Ag^{+} oxi hóa rất mạnh, còn bạc thì hiền khô. Na^{+}/Na = –2,71 V thì ngược lại: Na khử rất mạnh, Na^{+} trơ ra.',
        q: '21m9 23m7 26m8 26m14 27m9 27m14 29m12 29s6 26t1',
        hoi: [
          ['chon', 'E° của cặp M^{n+}/M càng lớn thì', ['M khử càng yếu, M^{n+} oxi hóa càng mạnh', 'M khử càng mạnh, M^{n+} oxi hóa càng yếu', 'cả hai càng mạnh', 'cả hai càng yếu']],
          ['xep', 'Xếp tính khử giảm dần', ['Mg (–2,36 V)', 'Zn (–0,76 V)', 'Fe (–0,44 V)', 'Cu (+0,34 V)'], 'E° càng âm thì kim loại càng dữ.']
        ] },
      { k: 'satba', t: 'Chỗ ngồi của Fe^{3+}', meo: '*Sắt ba* ngồi giữa *Đồng* và *Bạc*.',
        ro: 'Cu^{2+}/Cu 0,34 V; Fe^{3+}/Fe^{2+} 0,77 V; Ag^{+}/Ag 0,80 V. Nên Cu tan được trong muối Fe^{3+} (ra Cu^{2+} và Fe^{2+}, không ra Fe), còn Ag^{+} thì oxi hóa được cả Fe^{2+}.',
        q: '27m2 26t2 21s4 26m9',
        hoi: [
          ['xep', 'Xếp tính oxi hóa tăng dần', ['Fe^{2+}', 'Cu^{2+}', 'Fe^{3+}', 'Ag^{+}']],
          ['chon', 'Cho Cu dư vào dung dịch Fe2(SO4)3. Dung dịch thu được có', ['CuSO4 và FeSO4', 'chỉ CuSO4', 'CuSO4 và Fe2(SO4)3', 'chỉ FeSO4'], 'Cu + Fe2(SO4)3 → CuSO4 + 2FeSO4. Cu không đẩy được Fe ra.']
        ] },
      { k: 'duoi', t: 'Ai đuổi được ai', meo: 'Kim loại *E° nhỏ* đuổi được ion *E° lớn*. Ngược lại thì đứng im.',
        ro: 'Fe (–0,44) gặp Cu^{2+} (+0,34): chạy. Cu gặp Fe^{2+}: không. Tính nhanh: lấy E° của chất oxi hóa trừ E° của chất khử, ra số dương là chạy.',
        q: '21m11 26m2 29m13 21s4 26t2',
        hoi: [
          ['loai', 'Có phản ứng không?', ['Có', 'Không'], [['Fe + CuCl2', 0], ['Cu + FeCl2', 1], ['Zn + FeSO4', 0], ['Cu + FeCl3', 0], ['Ag + Cu(NO3)2', 1]], 'Coi chừng FeCl3: sắt ba ngồi trên đồng nên Cu tan được.'],
          ['chon', 'Fe tác dụng được với cả hai dung dịch nào?', ['CuSO4 và HCl', 'MgCl2 và HCl', 'ZnCl2 và CuSO4', 'NaCl và HCl']]
        ] },
      { k: 'nuocbien', t: 'Vạch số 0', meo: '*H* là *mực nước biển*, E° = 0. Kim loại nằm *dưới mực* thì sủi bọt với acid.',
        ro: 'E°(2H^{+}/H2) = 0 V theo quy ước. Zn, Fe, Ni, Sn có E° âm nên đẩy được H2 ra khỏi dung dịch HCl. Cu, Ag, Au có E° dương nên không.',
        q: '26m7 27m8 29m13 26s1 27s1',
        hoi: [
          ['loai', 'Thả vào dung dịch HCl thì', ['Sủi H2', 'Không có gì'], [['Zn', 0], ['Ni', 0], ['Fe', 0], ['Cu', 1], ['Ag', 1], ['Au', 1]]],
          ['chon', 'Cặp nào được quy ước E° = 0 V?', ['2H^{+}/H2', 'Na^{+}/Na', 'Cu^{2+}/Cu', 'Cl2/2Cl^{–}']]
        ] },
      { k: 'chuan', t: 'Điện cực chuẩn', meo: 'Chuẩn là *1 M, 25 °C*, nhúng vào *muối của chính nó*.',
        ro: 'Điện cực Zn chuẩn: thanh Zn trong ZnSO4 1 M. Ở mặt thanh kim loại luôn có cân bằng M ⇌ M^{n+} + ne giữa dạng khử và dạng oxi hóa.',
        q: '25m10 26m4 21m10',
        hoi: [
          ['chon', 'Điện cực Cu chuẩn: nhúng thanh Cu vào', ['CuSO4 1 M', 'ZnSO4 1 M', 'H2SO4 1 M', 'CuSO4 0,1 M']],
          ['chon', 'Ở mặt thanh kim loại nhúng trong muối của nó', ['có cân bằng giữa dạng oxi hóa và dạng khử', 'chỉ có kim loại tan ra', 'chỉ có ion bám vào', 'không có gì xảy ra']]
        ] },
      { k: 'cap', t: 'Viết cặp oxi hóa – khử', meo: 'Cặp viết *oxi hóa trên, khử dưới*: điện tích lớn nằm trên.',
        ro: 'Fe^{3+} + 1e → Fe^{2+} thì cặp là Fe^{3+}/Fe^{2+}. Muốn đếm số cặp thì ghép các dạng liền nhau của cùng một nguyên tố.',
        q: '27m7 26s2 27s2',
        hoi: [
          ['chon', 'Cặp ứng với Fe^{3+} + 1e → Fe^{2+} là', ['Fe^{3+}/Fe^{2+}', 'Fe^{2+}/Fe^{3+}', 'Fe^{3+}/Fe', 'Fe^{2+}/Fe']],
          ['so', 'Cu, Ag, Cu^{2+}, Ag^{+} ghép được mấy cặp oxi hóa – khử?', 2, 'cặp', 'Cu^{2+}/Cu và Ag^{+}/Ag.']
        ] },
      { k: 'vesi', t: 'Thuê vệ sĩ cho sắt', meo: 'Muốn giữ sắt, thuê *vệ sĩ E° nhỏ hơn*: nó tan thay cho sắt.',
        ro: 'Zn, Mg, Cr, Mn có E° nhỏ hơn –0,44 V nên bị ăn mòn trước (anode hi sinh). Gắn Cu, Ag thì ngược lại, sắt gỉ nhanh hơn.',
        q: '25s1 26t1',
        hoi: [['loai', 'Gắn kim loại này vào ống sắt thì', ['Bảo vệ được sắt', 'Sắt gỉ nhanh hơn'], [['Zn', 0], ['Mg', 0], ['Mn', 0], ['Cu', 1], ['Ag', 1]]]] },
      { k: 'trongnuoc', t: 'Ion nào ra được kim loại trong nước', meo: 'Trong nước, *từ Al trở về trước* đừng mơ ra kim loại.',
        ro: 'K^{+}, Na^{+}, Ca^{2+}, Mg^{2+}, Al^{3+} có E° quá âm nên nước giành electron trước. Trong đám còn lại, ai E° lớn nhất thì bị khử trước: Ag^{+}, rồi Cu^{2+}, rồi H^{+}.',
        q: '27m17 26m18 27s3 26m5',
        hoi: [
          ['loai', 'Điện phân dung dịch thì ở cathode', ['Ra kim loại', 'Nước bị khử thay'], [['Ag^{+}', 0], ['Cu^{2+}', 0], ['Na^{+}', 1], ['Mg^{2+}', 1], ['Al^{3+}', 1]]],
          ['chon', 'Dung dịch có Ag^{+}, Cu^{2+}, H^{+}, Fe^{2+} cùng nồng độ. Ion bị khử đầu tiên ở cathode là', ['Ag^{+}', 'Cu^{2+}', 'H^{+}', 'Fe^{2+}'], 'E° lớn nhất thì được xử trước.']
        ] }
    ],
    cach: [
      { k: 'xep3', t: 'Xếp hạng kim loại từ thí nghiệm', dau: 'Cho vài phản ứng “X + muối của Y”, hỏi *thứ tự mạnh yếu*. Đẩy được là *thắng*, đứng im là *thua*.',
        buoc: ['Đọc từng phản ứng: đẩy được thì mạnh hơn, đứng im thì yếu hơn', 'Viết mỗi kết quả thành một dấu lớn hơn', 'Nối các dấu thành một dãy'],
        q: '25m15 27t2 27m15', mau: { o: ['Z', 'Y', 'X'], d: [['X', 'Y'], ['Z', 'Y']] },
        rand: function (r) {
          var o = r.shuffle(r.int(0, 1) ? ['X', 'Y', 'Z'] : ['X', 'Y', 'Z', 'T']), d = [], i;
          for (i = 0; i < o.length - 1; i++) d.push(r.int(0, 1) ? [o[i], o[i + 1]] : [o[i + 1], o[i]]);
          return { o: o, d: r.shuffle(d) };
        },
        lam: function (p) {
          function thang(x) { return p.o.indexOf(x[0]) < p.o.indexOf(x[1]); }
          return { de: 'Cho các kim loại ' + p.o.slice().sort().join(', ') + ' (đều hóa trị II) và các thí nghiệm:\n' + p.d.map(function (x) { return thang(x) ? x[0] + ' + ' + x[1] + 'SO4 → ' + x[1] + ' + ' + x[0] + 'SO4' : x[0] + ' + ' + x[1] + 'SO4 → không phản ứng'; }).join('\n') + '\nXếp các kim loại theo tính khử giảm dần.',
            b: p.d.map(function (x) {
              var t = thang(x), a = x[0] + ' mạnh hơn ' + x[1], b = x[1] + ' mạnh hơn ' + x[0];
              return ['chon', x[0] + ' + ' + x[1] + 'SO4 ' + (t ? 'đẩy ra ' + x[1] : 'không phản ứng') + '. Vậy', t ? [a, b] : [b, a], t ? x[0] + ' đẩy được ' + x[1] + ' ra khỏi muối nên ' + x[0] + ' > ' + x[1] + '.' : x[0] + ' không đẩy nổi ' + x[1] + ' nên ' + x[1] + ' > ' + x[0] + '.'];
            }).concat([['xep', 'Xếp tính khử giảm dần', p.o, p.o.join(' > ')]]) };
        } },
      { k: 'chay', t: 'Phản ứng có xảy ra không', dau: 'Cho *bảng E°* và một phản ứng, hỏi có chạy theo chiều thuận không.', cuoi: 2,
        buoc: ['Tìm chất oxi hóa (nhận electron), lấy E° của cặp chứa nó', 'Tìm chất khử (nhường electron), lấy E° của cặp chứa nó', 'E° oxi hóa trừ E° khử: dương thì chạy'],
        q: '21s4 21m11 26t2', mau: { k: 5, o: 6 },
        rand: function (r) { var k = r.int(0, 6), o = r.int(0, 6); while (o === k || (k === 5 && o === 1) || (k === 1 && o === 5)) o = r.int(0, 6); return { k: k, o: o }; },
        lam: function (p) {
          var k = CAP[p.k], o = CAP[p.o], d = o[2] - k[2], c = d > 0, kq = ['Có, hiệu E° dương', 'Không, hiệu E° âm'];
          return { de: 'Cho E°(' + k[0] + '/' + k[1] + ') = ' + E(k[2]) + ' V và E°(' + o[0] + '/' + o[1] + ') = ' + E(o[2]) + ' V. Ở điều kiện chuẩn, ' + k[1] + ' có phản ứng với ' + o[0] + ' không?',
            b: [['chon', 'Nếu phản ứng thì chất nhường electron (chất khử) là', [k[1], o[0]], k[1] + ' là dạng khử của cặp ' + k[0] + '/' + k[1] + ', nhường electron thành ' + k[0] + '.'],
              so('E° của chất oxi hóa trừ E° của chất khử bằng bao nhiêu?', d, 'V', E(o[2]) + ' − (' + E(k[2]) + ') = ' + E(d) + ' V', 0.0055),
              ['chon', 'Vậy ' + k[1] + ' có phản ứng với ' + o[0] + ' không?', c ? kq : [kq[1], kq[0]], c ? 'Hiệu dương thì phản ứng chạy.' : 'Hiệu âm thì đứng im.']] };
        } }
    ]
  });

  // ======================================================== PIN
  SQ.bai({
    id: 'pin', quai: 'Chanh Giật Điện', loi: 'Cắm hai thanh kim loại khác nhau vào là có điện.',
    meo: [
      { k: 'ao', t: 'Anode, cathode làm việc gì', meo: 'Nguyên âm đi với nguyên âm: *A*node – *O*xi hóa. Phụ âm đi với phụ âm: *C*athode – *K*hử.',
        ro: 'Câu này đúng cho cả pin lẫn bình điện phân. Pin Zn – Cu: anode Zn → Zn^{2+} + 2e; cathode Cu^{2+} + 2e → Cu.',
        q: '23m6 24m17 26m1 27m1 27m3 21m16 27t1 27t3 29m14',
        hoi: [
          ['loai', 'Xảy ra ở cực nào?', ['Anode', 'Cathode'], [['Sự oxi hóa', 0], ['Sự khử', 1], ['Zn → Zn^{2+} + 2e', 0], ['Cu^{2+} + 2e → Cu', 1], ['2Cl^{–} → Cl2 + 2e', 0]]],
          ['chon', 'Pin Ni – Cu: quá trình ở anode là', ['Ni → Ni^{2+} + 2e', 'Cu → Cu^{2+} + 2e', 'Cu^{2+} + 2e → Cu', 'Ni^{2+} + 2e → Ni'], 'Ni mạnh hơn Cu nên là anode, bị oxi hóa.']
        ] },
      { k: 'am', t: 'Dấu của hai cực', meo: 'Trong pin: *A*node *Â*m. Qua bình điện phân thì *đổi dấu*, việc vẫn y nguyên.',
        ro: 'Pin: anode (–), cathode (+). Bình điện phân: anode nối với cực dương của nguồn nên là (+), cathode là (–). Anode lúc nào cũng oxi hóa, cathode lúc nào cũng khử.',
        q: '27t1 27m3 29t3 26m1',
        hoi: [['loai', 'Mang dấu gì?', ['Cực âm (–)', 'Cực dương (+)'], [['Anode của pin', 0], ['Cathode của pin', 1], ['Anode của bình điện phân', 1], ['Cathode của bình điện phân', 0]]]] },
      { k: 'anmon', t: 'Thanh nào mòn', meo: '*A*node bị *Ă*n mòn, cathode được *bồi thêm*.',
        ro: 'Pin Zn – Cu: Zn tan ra nên nhẹ đi, Cu bám vào nên nặng thêm. Số mol bằng nhau nhưng số gam thì không: tan 65 g Zn chỉ bám 64 g Cu.',
        q: '27m13 27t3 29t3 21t3 22t4',
        hoi: [
          ['chon', 'Pin Zn – Cu chạy một lúc thì', ['Zn nhẹ đi, Cu nặng thêm', 'Zn nặng thêm, Cu nhẹ đi', 'cả hai cùng nhẹ đi', 'cả hai cùng nặng thêm']],
          ['so', 'Pin Zn – Cu: tan 6,5 g Zn thì bám bao nhiêu gam Cu?', 6.4, 'g', '6,5 g Zn là 0,1 mol, bám 0,1 mol Cu = 6,4 g.', 0.01]
        ] },
      { k: 'elec', t: 'Electron chạy đi đâu', meo: 'Electron chạy *từ âm sang dương* qua dây dẫn. Chiều dòng điện thì *vẽ ngược lại*.',
        ro: 'Electron sinh ra ở anode (kim loại mạnh hơn), theo dây sang cathode. Trong dung dịch không có electron chạy, chỉ có ion di chuyển.',
        q: '29t3 26t3 22t4',
        hoi: [
          ['chon', 'Pin Zn – Ag: ở mạch ngoài, electron chạy', ['từ Zn sang Ag', 'từ Ag sang Zn', 'qua màng ngăn', 'qua lại hai chiều'], 'Zn mạnh hơn nên là cực âm, nơi sinh ra electron.'],
          ['loai', 'Chạy ở đâu?', ['Trong dây dẫn', 'Trong dung dịch'], [['Electron', 0], ['Ion Zn^{2+}', 1], ['Ion SO4^{2–}', 1]]]
        ] },
      { k: 'anion', t: 'Ion đi về cực nào', meo: '*An*ion về *An*ode, *Cat*ion về *Cat*hode.',
        ro: 'Pin Zn – Cu: bên Zn dư Zn^{2+}, bên Cu thiếu Cu^{2+}, nên SO4^{2–} chạy từ bình CuSO4 sang bình ZnSO4 để cân bằng điện. Nồng độ SO4^{2–} tăng ở bình ZnSO4, giảm ở bình CuSO4.',
        q: '21t3 22t4 26t3',
        hoi: [['chon', 'Pin Zn – Cu có màng chỉ cho anion đi qua. Khi pin chạy, nồng độ SO4^{2–}', ['tăng bên ZnSO4, giảm bên CuSO4', 'giảm bên ZnSO4, tăng bên CuSO4', 'tăng cả hai bên', 'không đổi'], 'Anion về anode, mà anode là Zn.']] },
      { k: 'lontru', t: 'Sức điện động', meo: 'E° pin = *lớn trừ nhỏ*, lúc nào cũng ra số dương.',
        ro: 'E° pin = E°(cathode) – E°(anode). Trừ số âm thành cộng: 0,80 – (–0,76) = 1,56 V. Muốn pin mạnh nhất thì ghép cặp có E° cao nhất với cặp thấp nhất.',
        q: '22m2 23m12 26s4 27s4 22s5 29m15 26t3',
        hoi: [
          ['so', 'E°(Fe^{2+}/Fe) = –0,44 V; E°(Ag^{+}/Ag) = +0,80 V. E° của pin Fe – Ag?', 1.24, 'V', '0,80 − (–0,44) = 1,24 V.', 0.006],
          ['chon', 'Mg (–2,36 V), Fe (–0,44 V), Cu (+0,34 V), Ag (+0,80 V). Pin nào có E° lớn nhất?', ['Mg – Ag', 'Mg – Cu', 'Fe – Ag', 'Fe – Cu'], 'Thấp nhất ghép với cao nhất.']
        ] },
      { k: 'truoc', t: 'Pin viết là A – B', meo: 'Viết pin A – B: ai đứng *trước* là *anode*.',
        ro: 'Pin Cu – Ag: Cu là anode, Ag là cathode. E° pin = E° của ông đứng sau trừ E° của ông đứng trước. Nên ông đứng trước luôn khử mạnh hơn.',
        q: '26m16 27m16 26s5 27s5 29m15',
        hoi: [['chon', 'Pin T – X có E° = 2,46 V. Vậy', ['E° của X cao hơn E° của T 2,46 V', 'E° của T cao hơn E° của X 2,46 V', 'E° của X bằng 2,46 V', 'E° của T bằng 2,46 V'], 'Ông sau trừ ông trước ra 2,46.']] },
      { k: 'acquy', t: 'Acquy', meo: 'Acquy là *pin biết sạc*: xả thì như pin, cắm sạc thì phản ứng chạy ngược.',
        ro: 'Dùng lại được nhiều lần nhưng hết điện là phải sạc, không chạy liên tục mãi. Acquy chì có Pb và H2SO4 nên vứt bừa là ô nhiễm.',
        q: '21m18',
        hoi: [['loai', 'Đúng hay sai về acquy?', ['Đúng', 'Sai'], [['Sạc lại được nhiều lần', 0], ['Không gây ô nhiễm', 1], ['Chạy liên tục mãi không cần sạc', 1], ['Lúc xả giống pin Galvani', 0]]]] },
      { k: 'doi', t: 'Pin và bình điện phân', meo: 'Pin: *hóa ra điện*, tự chạy, yếu dần. Điện phân: *điện ép hóa* chạy.',
        ro: 'Pin đổi hóa năng thành điện năng nhờ phản ứng oxi hóa – khử tự diễn biến. Chạy càng lâu, nồng độ thay đổi, sức điện động giảm dần tới khi hết pin.',
        q: '25t4 29m14 27t1',
        hoi: [['loai', 'Của pin hay của bình điện phân?', ['Pin Galvani', 'Bình điện phân'], [['Hóa năng thành điện năng', 0], ['Điện năng thành hóa năng', 1], ['Phản ứng tự diễn biến', 0], ['Phải có nguồn điện ngoài', 1], ['Sức điện động giảm dần khi chạy', 0]]]] }
    ],
    cach: [
      { k: 'sdd', t: 'Tính E° của pin', dau: 'Cho *E° của hai kim loại*, hỏi sức điện động chuẩn.',
        buoc: ['E° lớn làm cathode, E° nhỏ làm anode', 'E° pin = E°(cathode) − E°(anode)', 'Trừ số âm thành cộng, kết quả phải dương'],
        q: '26s4 23m12 27s4 22s5 22m2', mau: { a: 'Sn', b: 'Cu' },
        rand: function (r) { var a = r.pick(KL), b = r.pick(KL); while (Math.abs(a[2] - b[2]) < 0.2) b = r.pick(KL); return { a: a[0], b: b[0] }; },
        lam: function (p) {
          var x = kl(p.a), y = kl(p.b), c = x[2] > y[2] ? x : y, a = c === x ? y : x, e = c[2] - a[2];
          return { de: 'E°(' + cap(x) + ') = ' + E(x[2]) + ' V; E°(' + cap(y) + ') = ' + E(y[2]) + ' V. Sức điện động chuẩn của pin ghép từ hai kim loại này là bao nhiêu volt?',
            b: [['chon', 'Kim loại nào làm cathode (cực dương)?', [c[0], a[0]], 'E° của ' + c[0] + ' lớn hơn nên ' + c[0] + ' là cathode, ' + a[0] + ' là anode.'],
              so('Vậy E° pin bằng bao nhiêu volt?', e, 'V', E(c[2]) + ' − (' + E(a[2]) + ') = ' + H(lam(e, 3)) + ' V', 0.0055)] };
        } },
      { k: 'timE', t: 'Biết E° pin, tìm E° kim loại', dau: 'Cho E° của *một pin* và E° của một kim loại trong đó, rồi hỏi một *pin khác*.',
        buoc: ['Viết E° pin = E°(cathode) − E°(anode) cho pin đã biết', 'Chuyển vế, tìm E° chưa biết', 'Thay vào pin mới'],
        q: '29m15 26s5', mau: { a: 'Cu', u: 'Ag', b: 'Fe' },
        rand: function (r) {
          var x = r.shuffle(KL).filter(function (_, i) { return i < 9; }), a = x[0], u, b;
          u = x.filter(function (y) { return Math.abs(y[2] - a[2]) > 0.2; })[0]; b = x.filter(function (y) { return y !== a && y !== u && Math.abs(y[2] - u[2]) > 0.2; })[0];
          return { a: a[0], u: u[0], b: b[0] };
        },
        lam: function (p) {
          var a = kl(p.a), u = kl(p.u), b = kl(p.b);
          function pin(x, y) { var an = x[2] < y[2] ? x : y, ca = an === x ? y : x; return { ten: an[0] + ' – ' + ca[0], e: lam(ca[2] - an[2], 3), an: an, ca: ca }; }
          var p1 = pin(a, u), p2 = pin(u, b), uc = p1.ca === u;
          return { de: 'Pin ' + p1.ten + ' có sức điện động chuẩn ' + H(p1.e) + ' V. Biết E°(' + cap(a) + ') = ' + E(a[2]) + ' V, E°(' + cap(b) + ') = ' + E(b[2]) + ' V. Tính sức điện động chuẩn của pin ' + p2.ten + '.',
            b: [['chon', 'Trong pin ' + p1.ten + ', ' + u[0] + ' là', uc ? ['cathode', 'anode'] : ['anode', 'cathode'], 'Đứng ' + (uc ? 'sau là cathode' : 'trước là anode') + '.'],
              so('E°(' + cap(u) + ') bằng bao nhiêu?', u[2], 'V', uc ? 'E°(' + u[0] + ') = ' + H(p1.e) + ' + (' + E(a[2]) + ') = ' + E(u[2]) + ' V' : 'E°(' + u[0] + ') = ' + E(a[2]) + ' − ' + H(p1.e) + ' = ' + E(u[2]) + ' V', 0.0055),
              so('Vậy E° của pin ' + p2.ten + '?', p2.e, 'V', E(p2.ca[2]) + ' − (' + E(p2.an[2]) + ') = ' + H(p2.e) + ' V', 0.0055)] };
        } },
      { k: 'truc', t: 'Xếp tính khử từ nhiều pin', dau: 'Cho E° của *vài pin*, hỏi thứ tự tính khử. Vẽ một *trục số*, đặt từng kim loại lên.',
        buoc: ['Pin A – B: B nằm bên phải A một đoạn bằng E° pin', 'Đặt lần lượt các kim loại lên trục số', 'Bên trái (E° nhỏ) khử mạnh, bên phải khử yếu', 'Đọc lại đề hỏi tăng hay giảm dần'],
        q: '26m16 27m16', mau: { o: ['Y', 'Z', 'Cu', 'X'], v: [0, 1.93, 2.71, 3.17], d: [[2, 3], [0, 2], [1, 2]], t: 1 },
        rand: function (r) {
          var o = r.shuffle(['X', 'Y', 'Z', 'T']), v = [0], i; for (i = 1; i < 4; i++) v.push(lam(v[i - 1] + r.int(25, 160) / 100, 2));
          var d = r.pick([[[0, 2], [1, 2], [2, 3]], [[0, 3], [0, 2], [1, 2]], [[0, 1], [1, 3], [2, 3]], [[0, 3], [1, 3], [1, 2]]]);
          return { o: o, v: v, d: r.shuffle(d), t: r.int(0, 1) };
        },
        lam: function (p) {
          var ds = p.t ? p.o.slice().reverse() : p.o.slice();
          return { de: 'Cho sức điện động chuẩn: ' + p.d.map(function (x) { return 'pin ' + p.o[x[0]] + ' – ' + p.o[x[1]] + ' ' + H(lam(p.v[x[1]] - p.v[x[0]], 2)) + ' V'; }).join('; ') + '. Xếp bốn kim loại theo tính khử ' + (p.t ? 'tăng dần' : 'giảm dần') + '.',
            b: p.d.map(function (x) { var a = p.o[x[0]], b = p.o[x[1]]; return ['chon', 'Pin ' + a + ' – ' + b + ': trên trục số E°, ' + b + ' nằm', ['bên phải ' + a, 'bên trái ' + a], 'E°(' + b + ') = E°(' + a + ') + ' + H(lam(p.v[x[1]] - p.v[x[0]], 2)) + '.']; })
              .concat([['xep', 'Đặt lên trục số: xếp E° từ nhỏ tới lớn', p.o, p.o.map(function (x, i) { return x + (i ? ' (+' + H(p.v[i]) + ')' : ' (0)'); }).join(' < ')],
                ['xep', 'Vậy xếp tính khử ' + (p.t ? 'tăng dần' : 'giảm dần'), ds, 'E° nhỏ thì khử mạnh: ' + ds.join(p.t ? ' < ' : ' > ')]]) };
        } },
      { k: 'cong', t: 'Cộng trừ các pin', dau: 'Cho E° của ba pin, hỏi *pin thứ tư* mà không cho E° kim loại nào. Coi mỗi pin là *một đoạn đường*.',
        buoc: ['Viết mỗi pin A – B thành đoạn đường từ A tới B', 'Cộng hai đoạn nối nhau thành đoạn dài', 'Lấy đoạn dài nhất trừ phần thừa'],
        q: '27s5', mau: { o: ['Zn', 'Ni', 'Sn', 'Cu'], d: [0.385, 0.12, 0.597] },
        rand: function (r) { return { o: r.shuffle(['X', 'Y', 'Z', 'T']), d: [r.int(15, 120) / 100, r.int(10, 90) / 100, r.int(15, 120) / 100] }; },
        lam: function (p) {
          var o = p.o, t = lam(p.d[0] + p.d[1] + p.d[2], 3), n = lam(p.d[1] + p.d[2], 3);
          return { de: 'Sức điện động chuẩn của pin ' + o[1] + ' – ' + o[2] + ' là ' + H(p.d[1]) + ' V, pin ' + o[0] + ' – ' + o[3] + ' là ' + H(t) + ' V, pin ' + o[2] + ' – ' + o[3] + ' là ' + H(p.d[2]) + ' V. Sức điện động chuẩn của pin ' + o[0] + ' – ' + o[1] + ' là bao nhiêu?',
            b: [so('Đoạn từ ' + o[1] + ' tới ' + o[3] + ' dài bao nhiêu?', n, 'V', 'Đi ' + o[1] + ' tới ' + o[2] + ' rồi tới ' + o[3] + ': ' + H(p.d[1]) + ' + ' + H(p.d[2]) + ' = ' + H(n) + ' V', 0.0055),
              so('Vậy đoạn từ ' + o[0] + ' tới ' + o[1] + ' (pin ' + o[0] + ' – ' + o[1] + ')?', p.d[0], 'V', 'Cả đoạn ' + o[0] + ' tới ' + o[3] + ' dài ' + H(t) + ': ' + H(t) + ' − ' + H(n) + ' = ' + H(p.d[0]) + ' V', 0.0055)] };
        } },
      { k: 'den', t: 'Pin thắp đèn được bao lâu', dau: 'Cho *kim loại hao mòn* và cường độ dòng điện, hỏi thời gian. Công thức: Q = I·t = n(e)·F.',
        buoc: ['Mol electron = mol kim loại × số electron nhường', 'Q = mol electron × 96 500', 't = Q chia I, ra giây', 'Chia 3600 ra giờ'],
        q: '22t4', mau: { k: 'Zn', n: 0.2, i: 0.02 },
        rand: function (r) { return { k: r.pick(['Zn', 'Mg', 'Al', 'Fe', 'Ni']), n: r.pick([0.05, 0.1, 0.15, 0.2, 0.3]), i: r.pick([0.02, 0.05, 0.1, 0.2, 0.5]) }; },
        lam: function (p) {
          var x = kl(p.k), ne = p.n * x[4], q = ne * 96500, t = q / p.i, h = t / 3600;
          return { de: 'Pin có anode bằng ' + x[0] + ' thắp một bóng đèn với dòng I = ' + H(p.i) + ' A. Khi ' + x[0] + ' hao mòn ' + H(p.n) + ' mol (thành ' + x[1] + ') thì đèn đã sáng được bao nhiêu giờ? (F = 96 500 C/mol)',
            b: [so('Số mol electron đi qua dây?', ne, 'mol', x[0] + ' → ' + x[1] + ' + ' + x[4] + 'e: ' + H(p.n) + ' × ' + x[4] + ' = ' + H(ne) + ' mol. Quên nhân ' + x[4] + ' là sai cả bài.'),
              so('Điện lượng Q?', q, 'C', H(ne) + ' × 96 500 = ' + H(q) + ' C'),
              so('Thời gian tính bằng giây?', t, 'giây', H(q) + ' : ' + H(p.i) + ' = ' + H(t) + ' giây'),
              so('Vậy là bao nhiêu giờ?', h, 'giờ', H(t) + ' : 3600 = ' + H(lam(h, 1)) + ' giờ')] };
        } }
    ]
  });

  // ======================================================== ĐIỆN PHÂN
  SQ.bai({
    id: 'dienphan', quai: 'Sét Con', loi: 'Phóng điện một cái là muối tách làm đôi.',
    meo: [
      { k: 'catod', t: 'Hàng đợi ở cathode', meo: 'Cathode ưu tiên E° lớn: *Bạc, Sắt ba, Đồng, H^{+}*, rồi mới tới nước.',
        ro: 'Fe^{3+} nhận 1e chỉ về Fe^{2+}, đợi hết Cu^{2+} rồi Fe^{2+} mới thành Fe. Nước luôn đứng cuối hàng.',
        q: '26m9 26m10 27m10 29m16 27t4 26m18',
        hoi: [
          ['xep', 'Xếp thứ tự bị khử ở cathode', ['Ag^{+}', 'Fe^{3+}', 'Cu^{2+}', 'H2O']],
          ['chon', 'Điện phân dung dịch có CuSO4 và H2SO4, quá trình đầu tiên ở cathode là', ['Cu^{2+} + 2e → Cu', '2H^{+} + 2e → H2', '2H2O + 2e → H2 + 2OH^{–}', 'SO4^{2–} bị khử thành SO2']]
        ] },
      { k: 'vocan', t: 'Ion chỉ đứng xem ở cathode', meo: '*K, Na, Ca, Mg, Al* trong nước chỉ đứng xem, *nước bị khử thay*.',
        ro: '2H2O + 2e → H2 + 2OH^{–}. Vì vậy điện phân dung dịch NaCl không bao giờ ra Na. Muốn ra Na, Mg, Al thì phải điện phân nóng chảy.',
        q: '26m5 27s3 26m12 27m12 25m11 23t4 26t4 27m17',
        hoi: [
          ['loai', 'Điện phân dung dịch thì ion này', ['Ra kim loại', 'Đứng xem'], [['Cu^{2+}', 0], ['Ag^{+}', 0], ['Na^{+}', 1], ['K^{+}', 1], ['Mg^{2+}', 1]]],
          ['chon', 'Điện phân dung dịch NaCl, ở cathode xảy ra', ['khử H2O ra H2 và OH^{–}', 'khử Na^{+} ra Na', 'oxi hóa Cl^{–} ra Cl2', 'oxi hóa H2O ra O2']]
        ] },
      { k: 'anod', t: 'Hàng đợi ở anode', meo: 'Anode: *Cl^{–}, Br^{–}, I^{–}* đi trước, nước đi sau. *NO3^{–}, SO4^{2–}, F^{–}* chỉ đứng xem.',
        ro: '2Cl^{–} → Cl2 + 2e. Hết Cl^{–} rồi mới tới nước: 2H2O → O2 + 4H^{+} + 4e. Dung dịch chỉ có NO3^{–} hoặc SO4^{2–} thì nước bị oxi hóa ngay từ đầu.',
        q: '26m6 26m11 27m4 27m18 26t4 27t4',
        hoi: [
          ['loai', 'Ở anode (điện cực trơ), ion này', ['Bị oxi hóa', 'Đứng xem'], [['Cl^{–}', 0], ['Br^{–}', 0], ['I^{–}', 0], ['SO4^{2–}', 1], ['NO3^{–}', 1], ['F^{–}', 1]]],
          ['chon', 'Dung dịch nào thì nước bị oxi hóa ở anode ngay từ đầu?', ['AgNO3', 'CuCl2', 'ZnCl2', 'NaCl'], 'NO3^{–} chỉ đứng xem.']
        ] },
      { k: 'nuoc', t: 'Nước ở mỗi cực cho ra gì', meo: 'Nước ở *A*node ra O2 và *a*cid. Nước ở *C*athode ra H2 và *k*iềm.',
        ro: 'Anode: 2H2O → O2 + 4H^{+} + 4e. Cathode: 2H2O + 2e → H2 + 2OH^{–}. A đi với A, C đi với K.',
        q: '26m11 27m12 26s3 25m16 29t4',
        hoi: [['loai', 'Nước sinh ra chất này ở cực nào?', ['Anode', 'Cathode'], [['O2', 0], ['H^{+}', 0], ['H2', 1], ['OH^{–}', 1]]]] },
      { k: 'javel', t: 'Điện phân dung dịch NaCl', meo: 'NaCl có vách ngăn: *H2* một bên, *Cl2* một bên, *NaOH* ở lại. Bỏ vách là ra *nước Javel*.',
        ro: '2NaCl + 2H2O → 2NaOH + H2 + Cl2, số mol H2 bằng số mol Cl2. Dung dịch có NaOH nên phenolphthalein hóa hồng. Không có màng ngăn thì Cl2 gặp NaOH ra NaClO, tẩy màu.',
        q: '25m11 25m16 26m12 26m17 23t4 26t4',
        hoi: [
          ['ghep', 'Điện phân dung dịch NaCl, cái gì ở đâu?', [['Khí ở cathode', 'H2'], ['Khí ở anode', 'Cl2'], ['Ở lại trong dung dịch', 'NaOH'], ['Khi bỏ màng ngăn', 'Nước Javel']]],
          ['chon', 'Dung dịch NaCl sau khi điện phân (có màng ngăn) làm phenolphthalein', ['hóa hồng', 'hóa xanh', 'không đổi màu', 'hóa vàng'], 'Vì có NaOH.']
        ] },
      { k: 'muoi', t: 'Điện phân xong ra acid hay kiềm', meo: '*Cu, Ag, Ni* đi với *SO4, NO3* thì ra *acid*. *Na, K* đi với *Cl* thì ra *kiềm*. CuCl2 thì huề.',
        ro: 'CuSO4: cathode ra Cu, anode nước ra H^{+}, còn lại H2SO4. NaCl: cathode nước ra OH^{–}, còn lại NaOH. CuCl2, ZnCl2: ra kim loại và Cl2, không còn gì dư. MgCl2 thì giống NaCl, ra kiềm. Na2SO4: nước tách cả hai bên nên vẫn trung tính.',
        q: '26s3 25m16 29t4 27t4',
        hoi: [
          ['loai', 'Sau điện phân, dung dịch có', ['pH < 7', 'pH > 7', 'pH gần 7'], [['CuSO4', 0], ['AgNO3', 0], ['NiSO4', 0], ['NaCl', 1], ['KCl', 1], ['CuCl2', 2], ['Na2SO4', 2]], 'Điện cực trơ, có màng ngăn.'],
          ['chon', 'Điện phân hết CuSO4 rồi thả Mg vào dung dịch thì', ['có khí H2 thoát ra', 'không có gì', 'có khí Cl2 thoát ra', 'có Cu bám vào Mg'], 'Trong dung dịch giờ là H2SO4.']
        ] },
      { k: 'chay', t: 'Điện phân nóng chảy', meo: 'Nóng chảy thì *không có nước* đỡ đòn: ion nào cũng phải làm việc.',
        ro: 'CaCl2 nóng chảy: cathode Ca^{2+} + 2e → Ca, anode 2Cl^{–} → Cl2 + 2e. Nhớ cathode vẫn là khử, anode vẫn là oxi hóa.',
        q: '26m3 27m11',
        hoi: [
          ['chon', 'Điện phân MgCl2 nóng chảy, ở cathode xảy ra', ['sự khử Mg^{2+}', 'sự oxi hóa Mg^{2+}', 'sự khử H2O', 'sự oxi hóa Cl^{–}']],
          ['chon', 'Điện phân CaCl2 nóng chảy, ở anode xảy ra', ['sự oxi hóa Cl^{–}', 'sự khử Cl^{–}', 'sự khử Ca^{2+}', 'sự oxi hóa Ca^{2+}']]
        ] },
      { k: 'dongtho', t: 'Anode bằng đồng', meo: 'Anode *bằng đồng* thì *chính nó tan*: đồng bẩn mòn đi, đồng sạch mọc ở cathode.',
        ro: 'Tinh chế đồng: anode là đồng thô, cathode là đồng tinh khiết, dung dịch CuSO4. Dù anode bằng đồng hay graphite thì cathode vẫn là Cu^{2+} + 2e → Cu.',
        q: '26m13 27m6',
        hoi: [['chon', 'Tinh chế đồng bằng điện phân, anode làm bằng', ['đồng thô', 'graphite', 'platinum', 'đồng tinh khiết'], 'Đồng thô phải tan ra thì mới lọc được.']] },
      { k: 'haikhi', t: 'Khí sủi ở cả hai cực', meo: 'Muốn *sủi khí hai bên* ngay từ đầu thì dung dịch *không được có ion kim loại đứng sau Al*.',
        ro: 'K2SO4, Na2SO4 thực chất là điện phân nước: H2 một bên, O2 một bên. Có Cu^{2+}, Ag^{+}, Fe^{2+} thì kim loại bám vào cathode trước, chưa có khí.',
        q: '27m5 29t4',
        hoi: [['loai', 'Vừa bấm điện thì', ['Khí sủi hai bên', 'Cathode có kim loại bám'], [['K2SO4', 0], ['NaCl', 0], ['Cu(NO3)2', 1], ['AgNO3', 1], ['FeCl2', 1]]]] },
      { k: 'tamuoi', t: 'Dung dịch CuSO4 nhẹ đi bao nhiêu', meo: 'Điện phân CuSO4, dung dịch mất đúng một *CuO: 80 g* cho mỗi mol Cu.',
        ro: '64 g Cu bám vào cathode, 16 g oxygen (nửa mol O2) bay khỏi anode. Đề cho “khối lượng dung dịch giảm” thì chia 80 ngay.',
        q: '26s6 26t1',
        hoi: [['so', 'Dung dịch CuSO4 giảm 8 g thì đã có bao nhiêu mol Cu bám vào?', 0.1, 'mol', '8 : 80 = 0,1 mol.'], ['so', 'Điện phân CuSO4 ra 0,2 mol Cu thì dung dịch nhẹ đi bao nhiêu gam?', 16, 'g', '0,2 × 80 = 16 g.']] },
      { k: 'faraday', t: 'Công thức Faraday', meo: '“*Ă*n *Í*t *T*hôi, *N*hớ *Ph*ở”: m = A·I·t : (n·F).',
        ro: 'A là nguyên tử khối, I tính bằng ampe, t tính bằng giây, n là số electron, F = 96 500. Riêng số mol electron đi qua là I·t : F.',
        q: '29t4 22t4',
        hoi: [
          ['chon', 'Trong m = A·I·t : (n·F), t tính bằng', ['giây', 'phút', 'giờ', 'ngày']],
          ['so', 'Dòng 1,93 A chạy 1000 giây thì có bao nhiêu mol electron đi qua?', 0.02, 'mol', '1,93 × 1000 : 96 500 = 0,02 mol.', 0.0002]
        ] }
    ],
    cach: [
      { k: 'ait', t: 'Khối lượng kim loại theo Faraday', dau: 'Cho *cường độ dòng điện và thời gian*, hỏi khối lượng kim loại bám vào cathode.',
        buoc: ['Đổi thời gian ra giây', 'Mol electron = I·t : 96 500', 'Mol kim loại = mol electron chia số electron', 'Nhân nguyên tử khối'],
        q: '29t4', mau: { k: 'Cu', i: 5, p: 64.3333333 },
        rand: function (r) { return { k: r.pick(['Cu', 'Ag', 'Zn', 'Ni']), i: r.pick([1.93, 3.86, 5, 9.65, 2.5]), p: r.pick([10, 20, 30, 50, 60]) }; },
        lam: function (p) {
          var x = kl(p.k), s = Math.round(p.p * 60), ne = p.i * s / 96500, n = ne / x[4], m = n * x[3], ph = Math.floor(s / 60), gi = s % 60;
          return { de: 'Điện phân dung dịch muối ' + x[1] + ' với dòng ' + H(p.i) + ' A trong ' + ph + ' phút' + (gi ? ' ' + gi + ' giây' : '') + ', chỉ có ' + x[0] + ' bám vào cathode. Được bao nhiêu gam ' + x[0] + ' (M = ' + x[3] + ')?',
            b: [so('Thời gian là bao nhiêu giây?', s, 'giây', ph + ' × 60' + (gi ? ' + ' + gi : '') + ' = ' + H(s) + ' giây', 0.5),
              so('Số mol electron đi qua?', ne, 'mol', H(p.i) + ' × ' + H(s) + ' : 96 500 = ' + H(ne) + ' mol'),
              so('Số mol ' + x[0] + '?', n, 'mol', x[1] + ' + ' + x[4] + 'e → ' + x[0] + ': ' + H(ne) + ' : ' + x[4] + ' = ' + H(n) + ' mol'),
              so('Vậy được bao nhiêu gam ' + x[0] + '?', m, 'g', H(n) + ' × ' + x[3] + ' = ' + H(lam(m, 2)) + ' g')] };
        } },
      { k: 'bte', t: 'Bảo toàn electron giữa hai cực', dau: 'Cho *kim loại ở cathode*, hỏi *khí ở anode*. Cathode nhận bao nhiêu electron thì anode phải nhường bấy nhiêu.',
        buoc: ['Mol kim loại ở cathode', 'Nhân số electron', 'Anode nhường đúng bấy nhiêu: O2 chia 4, Cl2 chia 2', 'Nhân 24,79 ra lít'],
        q: '29t4', mau: { k: 'Cu', m: 6.4, kh: 'O2' },
        rand: function (r) { var x = kl(r.pick(['Cu', 'Ag', 'Ni', 'Zn'])); return { k: x[0], m: lam(x[3] * r.pick([0.05, 0.1, 0.15, 0.2, 0.3]), 2), kh: x[0] === 'Ag' ? 'O2' : r.pick(['O2', 'Cl2']) }; },
        lam: function (p) {
          var x = kl(p.k), n = p.m / x[3], ne = n * x[4], c = p.kh === 'O2' ? 4 : 2, nk = ne / c, V = nk * 24.79, muoi = p.kh === 'Cl2' ? x[0] + 'Cl2' : p.k === 'Ag' ? 'AgNO3' : x[0] + 'SO4';
          return { de: 'Điện phân dung dịch ' + muoi + ' (điện cực trơ), cathode bám ' + H(p.m) + ' g ' + x[0] + ', anode chỉ có khí ' + p.kh + '. Khí ở anode là bao nhiêu lít (đkc)?',
            b: [so('Số mol ' + x[0] + ' (M = ' + x[3] + ')?', n, 'mol', H(p.m) + ' : ' + x[3] + ' = ' + H(n) + ' mol'),
              so('Cathode đã nhận bao nhiêu mol electron?', ne, 'mol', x[1] + ' nhận ' + x[4] + 'e: ' + H(n) + ' × ' + x[4] + ' = ' + H(ne) + ' mol'),
              so('Số mol khí ' + p.kh + ' ở anode?', nk, 'mol', (p.kh === 'O2' ? '2H2O → O2 + 4H^{+} + 4e' : '2Cl^{–} → Cl2 + 2e') + ': ' + H(ne) + ' : ' + c + ' = ' + H(nk) + ' mol'),
              so('Vậy là bao nhiêu lít?', V, 'L', H(nk) + ' × 24,79 = ' + H(lam(V, 2)) + ' L')] };
        } },
      { k: 'so2a', t: 'Dung dịch CuSO4 lẫn NaCl', dau: 'Điện phân *hỗn hợp CuSO4 và NaCl* tới khi cathode vừa sủi khí, hỏi anode có khí gì. So số electron hai bên.', cuoi: 1,
        buoc: ['Cathode: Cu^{2+} cần 2 electron mỗi ion', 'Anode: Cl^{–} nhường 1 electron mỗi ion', 'Cl^{–} không đủ electron thì nước nhường thêm, có O2', 'Cl^{–} đủ thì anode chỉ có Cl2'],
        q: '27m18 27t4', mau: { a: 0.1, b: 0.1 },
        rand: function (r) { var a = r.pick([0.1, 0.15, 0.2, 0.25]); return { a: a, b: lam(a * r.pick([0.5, 1, 1.6, 2, 2.4, 3]), 3) }; },
        lam: function (p) {
          var can = 2 * p.a, co = p.b, o2 = can > co + 1e-9;
          return { de: 'Điện phân (điện cực trơ) dung dịch chứa ' + H(p.a) + ' mol CuSO4 và ' + H(p.b) + ' mol NaCl tới khi cathode vừa xuất hiện bọt khí thì dừng. Anode đã thu được những khí nào?',
            b: [so('Khử hết ' + H(p.a) + ' mol Cu^{2+} cần bao nhiêu mol electron?', can, 'mol', '2 × ' + H(p.a) + ' = ' + H(can) + ' mol'),
              so(H(p.b) + ' mol Cl^{–} nhường tối đa bao nhiêu mol electron?', co, 'mol', 'Mỗi Cl^{–} nhường 1e: ' + H(co) + ' mol'),
              ['chon', 'Vậy anode đã thu được', o2 ? ['Cl2 và O2', 'chỉ Cl2', 'chỉ O2', 'Cl2 và H2'] : ['chỉ Cl2', 'Cl2 và O2', 'chỉ O2', 'Cl2 và H2'], o2 ? 'Cần ' + H(can) + ' mà Cl^{–} chỉ có ' + H(co) + ': thiếu nên nước nhường nốt, ra O2.' : 'Cần ' + H(can) + ', Cl^{–} có ' + H(co) + ': đủ rồi nên nước ở anode chưa phải làm gì.']] };
        } },
      { k: 'fe', t: 'Điện phân CuSO4 rồi thả Fe vào', dau: 'Cho *khối lượng dung dịch giảm*, rồi thả *Fe* vào phần còn lại, biết khối lượng kim loại sau cùng.',
        buoc: ['Khối lượng giảm chia 80 ra mol CuSO4 đã điện phân', 'Bấy nhiêu mol H2SO4 sinh ra, làm tan bấy nhiêu mol Fe (giảm 56 mỗi mol)', 'Fe đổi lấy Cu: tăng 8 mỗi mol', 'Tìm CuSO4 dư, cộng lại, chia thể tích'],
        q: '26s6', mau: { a: 0.1, y: 0.15, v: 200, f: 0.3 },
        rand: function (r) { var a = r.pick([0.05, 0.1, 0.15]), y = r.pick([0.05, 0.1, 0.15, 0.2]); return { a: a, y: y, v: r.pick([200, 250, 400, 500]), f: lam(a + y + r.pick([0.05, 0.1]), 2) }; },
        lam: function (p) {
          var mf = p.f * 56, k = mf - 56 * p.a + 8 * p.y, x = (p.a + p.y) / (p.v / 1000);
          return { de: 'Điện phân ' + p.v + ' mL dung dịch CuSO4 x mol/L (điện cực trơ) một thời gian, dung dịch còn màu xanh và nhẹ đi ' + H(80 * p.a) + ' g. Thả ' + H(mf) + ' g bột Fe vào, phản ứng xong thu được ' + H(k) + ' g kim loại. Tính x.',
            b: [so('Bao nhiêu mol CuSO4 đã bị điện phân?', p.a, 'mol', 'Mất một CuO là 80 g: ' + H(80 * p.a) + ' : 80 = ' + H(p.a) + ' mol. Cũng sinh ra ' + H(p.a) + ' mol H2SO4.'),
              so('Acid làm khối lượng Fe giảm bao nhiêu gam?', 56 * p.a, 'g', 'Fe + H2SO4 → FeSO4 + H2: ' + H(p.a) + ' × 56 = ' + H(56 * p.a) + ' g'),
              so('CuSO4 còn dư bao nhiêu mol? (Mỗi mol Fe đổi lấy Cu tăng 64 − 56 = 8 g)', p.y, 'mol', H(mf) + ' − ' + H(56 * p.a) + ' + 8y = ' + H(k) + ', suy ra y = ' + H(p.y) + ' mol'),
              so('Vậy x bằng bao nhiêu?', x, 'M', '(' + H(p.a) + ' + ' + H(p.y) + ') : ' + H(p.v / 1000) + ' = ' + H(x) + ' M')] };
        } },
      { k: 'cucl', t: 'Điện phân CuCl2 rồi thả Fe vào', dau: 'Cho *thể tích Cl2* ở anode, phần CuCl2 còn lại *vừa đủ với Fe*. Hai phần cộng lại là ban đầu.',
        buoc: ['Mol Cl2 = mol CuCl2 đã điện phân', 'Mol Fe = mol CuCl2 còn dư', 'Cộng hai phần, chia nồng độ'],
        q: '27s6', mau: { a: 0.075, b: 0.225, c: 0.5 },
        rand: function (r) { return { a: r.pick([0.05, 0.075, 0.1, 0.15]), b: r.pick([0.1, 0.15, 0.2, 0.25]), c: r.pick([0.25, 0.4, 0.5, 1]) }; },
        lam: function (p) {
          var V = lam(p.a * 24.79, 2), v = (p.a + p.b) / p.c;
          return { de: 'Điện phân V lít dung dịch CuCl2 ' + H(p.c) + ' M (điện cực trơ). Khi dừng, anode thu được ' + H(V) + ' lít khí Cl2 (đkc). Dung dịch còn lại tác dụng vừa đủ với ' + H(56 * p.b) + ' g Fe. Tính V.',
            b: [so('Bao nhiêu mol CuCl2 đã bị điện phân?', p.a, 'mol', 'CuCl2 → Cu + Cl2: ' + H(V) + ' : 24,79 = ' + H(p.a) + ' mol'),
              so('Bao nhiêu mol CuCl2 còn dư?', p.b, 'mol', 'Fe + CuCl2 → FeCl2 + Cu: ' + H(56 * p.b) + ' : 56 = ' + H(p.b) + ' mol'),
              so('Vậy V bằng bao nhiêu lít?', v, 'L', '(' + H(p.a) + ' + ' + H(p.b) + ') : ' + H(p.c) + ' = ' + H(v) + ' L')] };
        } }
    ]
  });
})(window);
