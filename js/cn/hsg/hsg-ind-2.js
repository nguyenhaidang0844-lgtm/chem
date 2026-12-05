/* Bộ luyện tập HSG Công nghệ · định hướng Công nghiệp · TỰ SOẠN (không phải đề thi chính thức).
   Phạm vi: tổng hợp Công nghệ 11 (Cơ khí) và 12 (Điện – điện tử). Mọi mục điểm là bội số của 0,25; tổng 20. */
CN.hsg({
  id: 'hsg-ind-2', track: 'ind', title: 'Đề luyện thử số 2 · Tổng hợp cơ khí, điện, điện tử', scope: 'Công nghệ 11 (Cơ khí) và Công nghệ 12 (Điện – điện tử)', time: 120, total: 20,
  qs: [
    {
      no: 1, scope: 'Công nghệ 11 · Cơ khí chế tạo · Bài 3–9',
      text: `<p>Một xưởng cần chế tạo một <b>trục bậc bằng thép</b> dùng trong hộp giảm tốc: hai đầu Ø30 lắp ổ lăn, đoạn giữa Ø40 lắp bánh răng, có <b>rãnh then</b>. Trục chịu uốn, xoắn; cổ trục lắp ổ cần nhẵn và chống mòn.</p>`,
      parts: [
        { k: 'a', text: `Nêu yêu cầu đối với vật liệu làm trục theo ba nhóm yêu cầu (sử dụng, công nghệ, kinh tế) và đề xuất một loại vật liệu.`,
          ans: `<ul><li><b>Sử dụng:</b> đủ bền, dẻo dai khi chịu uốn, xoắn, va đập; bề mặt cổ trục đạt độ cứng, chống mài mòn.</li><li><b>Công nghệ:</b> gia công cắt gọt được, nhiệt luyện được (tôi, ram).</li><li><b>Kinh tế:</b> giá hợp lí, dễ mua, chi phí gia công chấp nhận được.</li><li><b>Đề xuất:</b> thép carbon chất lượng tốt (ví dụ C45) hoặc thép hợp kim khi tải lớn, vì vừa bền dai, gia công tốt, tôi được bề mặt.</li></ul>`,
          rub: [['Nêu đúng yêu cầu sử dụng (bền, dai, cứng bề mặt, chống mòn)', 0.25], ['Nêu đúng yêu cầu công nghệ (gia công, nhiệt luyện được)', 0.25], ['Nêu đúng yêu cầu kinh tế', 0.25], ['Đề xuất thép carbon hoặc thép hợp kim phù hợp và có lí do', 0.25]] },
        { k: 'b', text: `Phôi trục có thể lấy từ <b>đúc</b> hoặc từ <b>thép thanh cán, rèn</b>. Em chọn cách nào? Giải thích.`,
          ans: `<ul><li>Chọn <b>phôi thép thanh cán hoặc phôi rèn</b>.</li><li>Kim loại cán, rèn <b>chặt, thớ liên tục</b> dọc trục nên cơ tính cao, chịu uốn xoắn tốt.</li><li>Phôi đúc dễ có <b>rỗ khí, rỗ co, nứt</b>, cơ tính kém hơn; đúc hợp với chi tiết hình phức tạp, chịu tải tĩnh như vỏ hộp.</li><li>Trục bậc có hình đơn giản, chênh đường kính nhỏ nên cắt từ thép thanh cũng tiết kiệm khi số lượng ít.</li></ul>`,
          rub: [['Chọn phôi thép thanh cán hoặc rèn', 0.25], ['Giải thích cơ tính của phôi cán, rèn (chặt, thớ liên tục)', 0.5], ['Nêu nhược điểm phôi đúc (rỗ, cơ tính kém) hoặc phạm vi dùng của đúc', 0.5]] },
        { k: 'c', text: `Lập trình tự các nguyên công chính để chế tạo trục đạt yêu cầu.`,
          ans: `<ol><li>Cắt phôi, <b>tiện mặt đầu, khoan lỗ tâm</b> làm chuẩn.</li><li><b>Tiện thô</b> các bậc, rồi <b>tiện tinh</b>, vát mép (đảo đầu để tiện đủ hai phía).</li><li><b>Phay rãnh then</b> trên đoạn Ø40.</li><li><b>Nhiệt luyện</b> cổ trục (tôi bề mặt, ram), <b>mài</b> cổ trục đạt độ nhám, kích thước; kiểm tra bằng panme, thước cặp, đo độ đảo.</li></ol>`,
          rub: [['Có tiện mặt đầu, khoan lỗ tâm làm chuẩn', 0.25], ['Tiện thô rồi tiện tinh các bậc đúng thứ tự', 0.5], ['Phay rãnh then sau khi tiện', 0.25], ['Nhiệt luyện, mài và kiểm tra', 0.25]] }
      ]
    },
    {
      no: 2, scope: 'Công nghệ 11 · Cơ khí động lực · Bài 17–19',
      text: `<p>Một động cơ xăng <b>4 kì, 4 xi lanh</b> có đường kính xi lanh D = 75 mm, hành trình S = 90 mm, thể tích buồng cháy mỗi xi lanh V<sub>c</sub> = 44 cm<sup>3</sup>. Khi quay n = 3000 vòng/phút, mô men có ích M<sub>e</sub> = 120 N·m.</p>`,
      parts: [
        { k: 'a', text: `Tính thể tích công tác một xi lanh, thể tích công tác của động cơ và tỉ số nén.`,
          ans: `<ul><li>V<sub>s</sub> = πD<sup>2</sup>S/4 = π·7,5<sup>2</sup>·9/4 ≈ <b>398 cm<sup>3</sup></b>.</li><li>V<sub>đc</sub> = 4·V<sub>s</sub> ≈ <b>1590 cm<sup>3</sup></b> (khoảng 1,6 lít).</li><li>ε = (V<sub>c</sub> + V<sub>s</sub>)/V<sub>c</sub> = (44 + 398)/44 ≈ <b>10</b>.</li></ul>`,
          rub: [['Tính đúng Vs ≈ 398 cm3', 0.5], ['Tính đúng thể tích công tác động cơ ≈ 1590 cm3', 0.25], ['Tính đúng tỉ số nén ≈ 10 (đúng công thức)', 0.5]] },
        { k: 'b', text: `Tính công suất có ích của động cơ ở chế độ trên.`,
          ans: `<p>N<sub>e</sub> ≈ M<sub>e</sub>·n/9550 = 120·3000/9550 ≈ <b>37,7 kW</b>.</p>`,
          rub: [['Viết đúng công thức liên hệ công suất, mô men, số vòng quay', 0.25], ['Kết quả đúng ≈ 37,7 kW', 0.5]] },
        { k: 'c', text: `Ở chế độ trên, trong một phút mỗi xi lanh sinh công bao nhiêu lần? Cả động cơ bao nhiêu lần?`,
          ans: `<p>4 kì: mỗi xi lanh sinh công 1 lần trong 2 vòng quay, nên 3000/2 = <b>1500 lần/phút</b>. Cả 4 xi lanh: <b>6000 lần/phút</b>.</p>`,
          rub: [['Mỗi xi lanh 1500 lần/phút, giải thích 2 vòng một chu trình', 0.25], ['Cả động cơ 6000 lần/phút', 0.25]] },
        { k: 'd', text: `So với động cơ xăng này, động cơ Diesel 4 kì khác thế nào về nạp, tạo hỗn hợp, đốt cháy? Vì sao Diesel cần tỉ số nén cao hơn?`,
          ans: `<ul><li>Kì nạp Diesel <b>chỉ nạp không khí</b>.</li><li>Cuối kì nén <b>phun nhiên liệu áp suất cao</b> vào buồng cháy, hỗn hợp hình thành trong xi lanh và <b>tự cháy</b>.</li><li>Không có bu gi; có bơm cao áp, vòi phun.</li><li>Tỉ số nén cao (khoảng 15–22) để không khí cuối kì nén đủ <b>nóng</b> cho nhiên liệu tự bốc cháy.</li></ul>`,
          rub: [['Nạp không khí', 0.25], ['Phun nhiên liệu cuối kì nén, tự cháy', 0.25], ['Không có bu gi; có bơm cao áp, vòi phun', 0.25], ['Giải thích tỉ số nén cao để đủ nhiệt độ tự cháy', 0.25]] }
      ]
    },
    {
      no: 3, scope: 'Công nghệ 12 · Mạch điện ba pha · Bài 3, 7',
      text: `<p>Một xưởng được cấp điện từ mạng ba pha bốn dây <b>220/380 V</b>. Tải gồm: một lò sấy ba pha gồm ba điện trở R = 38 Ω <b>nối tam giác</b>; hệ chiếu sáng gồm các đèn 220 V chia cho ba pha.</p>`,
      parts: [
        { k: 'a', text: `Tính điện áp, dòng điện qua mỗi điện trở, dòng dây và công suất của lò sấy.`,
          ans: `<ul><li>Nối tam giác: U<sub>p</sub> = U<sub>d</sub> = <b>380 V</b>.</li><li>I<sub>p</sub> = 380/38 = <b>10 A</b>.</li><li>I<sub>d</sub> = √3·10 ≈ <b>17,3 A</b>.</li><li>P = 3·U<sub>p</sub>·I<sub>p</sub> = 3·380·10 = <b>11,4 kW</b>.</li></ul>`,
          rub: [['Xác định đúng điện áp trên mỗi điện trở 380 V', 0.25], ['Dòng pha 10 A', 0.25], ['Dòng dây xấp xỉ 17,3 A', 0.25], ['Công suất 11,4 kW', 0.5]] },
        { k: 'b', text: `Mỗi pha cấp cho đèn 2,2 kW (coi cos φ = 1). Đèn được mắc thế nào? Tính dòng mỗi pha và dòng trên dây trung tính. Nêu vai trò dây trung tính.`,
          ans: `<ul><li>Đèn mắc giữa <b>dây pha và dây trung tính</b> (U = 220 V), ba nhóm tạo thành hình sao có trung tính.</li><li>I = 2200/220 = <b>10 A</b> mỗi pha.</li><li>Ba pha cân bằng nên <b>dòng trung tính bằng 0</b>.</li><li>Vai trò: giữ <b>điện áp pha ổn định 220 V</b> kể cả khi tải các pha không cân bằng, dẫn dòng chênh lệch.</li></ul>`,
          rub: [['Mắc giữa dây pha và trung tính, 220 V', 0.25], ['Dòng mỗi pha 10 A', 0.25], ['Dòng trung tính bằng 0 khi cân bằng', 0.25], ['Nêu đúng vai trò dây trung tính', 0.5]] },
        { k: 'c', text: `Sự cố: nhóm đèn pha C tắt hết, đồng thời <b>dây trung tính bị đứt</b>; nhóm pha A còn 550 W, nhóm pha B 2200 W. Tính điện áp trên mỗi nhóm A, B và rút ra kết luận.`,
          ans: `<ul><li>Hai nhóm A, B trở thành <b>mắc nối tiếp</b> giữa hai dây pha, điện áp 380 V.</li><li>R<sub>A</sub> = 220<sup>2</sup>/550 = <b>88 Ω</b>; R<sub>B</sub> = 220<sup>2</sup>/2200 = <b>22 Ω</b>.</li><li>I = 380/110 ≈ 3,45 A; U<sub>A</sub> ≈ <b>304 V</b>, U<sub>B</sub> ≈ <b>76 V</b>.</li><li>Nhóm công suất nhỏ bị <b>quá áp</b> (dễ cháy), nhóm kia thiếu áp. Vì vậy không được đặt cầu chì, công tắc trên dây trung tính.</li></ul>`,
          rub: [['Nhận ra hai nhóm mắc nối tiếp vào điện áp dây 380 V', 0.25], ['Tính đúng điện trở hai nhóm 88 Ω và 22 Ω', 0.25], ['Tính đúng UA xấp xỉ 304 V, UB xấp xỉ 76 V', 0.25], ['Kết luận nhóm ít tải quá áp; không đặt thiết bị đóng cắt trên dây trung tính', 0.25]] }
      ]
    },
    {
      no: 4, scope: 'Công nghệ 12 · Điện trong gia đình, an toàn, tiết kiệm · Bài 9–12',
      text: `<p>Một nhánh ổ cắm trong bếp (220 V) cấp đồng thời: bếp từ 1800 W, nồi cơm điện 700 W (coi cos φ = 1) và tủ lạnh 150 W (cos φ = 0,8).</p>`,
      parts: [
        { k: 'a', text: `Ước tính tổng dòng làm việc (cộng dòng các thiết bị) và chọn aptomat cho nhánh trong các loại 10 A, 16 A, 40 A, biết nên có dự phòng khoảng 25 %. Giải thích.`,
          ans: `<ul><li>Bếp từ: 1800/220 ≈ 8,2 A; nồi cơm: 700/220 ≈ 3,2 A; tủ lạnh: 150/(220·0,8) ≈ 0,85 A.</li><li>Tổng ≈ <b>12,2 A</b>; có dự phòng 25 % khoảng 15,3 A.</li><li>Chọn <b>16 A</b>: 10 A sẽ cắt khi dùng bình thường; 40 A quá lớn, dây có thể quá tải mà aptomat không cắt.</li></ul>`,
          rub: [['Tính đúng dòng từng thiết bị (kể đến cos φ của tủ lạnh)', 0.5], ['Tổng dòng xấp xỉ 12,2 A', 0.25], ['Chọn 16 A và nêu lí do', 0.25]] },
        { k: 'b', text: `Mô tả cách đấu mạch điều khiển <b>một đèn cầu thang bằng hai công tắc ba cực</b> và cho biết đèn sáng trong những trạng thái nào.`,
          ans: `<ul><li>Dây pha (sau cầu chì, aptomat) vào <b>cực chung</b> công tắc 1; hai cực còn lại của công tắc 1 nối tương ứng với hai cực của công tắc 2; <b>cực chung công tắc 2</b> nối đèn, đầu kia của đèn về dây trung tính.</li><li>Đèn <b>sáng khi hai công tắc cùng vị trí</b> (1–1 hoặc 2–2), tắt khi khác vị trí; bật bất kì công tắc nào đều đổi trạng thái đèn.</li></ul>`,
          rub: [['Mô tả đúng sơ đồ đấu dây (pha vào cực chung CT1, hai dây liên lạc, cực chung CT2 ra đèn, đèn về trung tính)', 0.5], ['Nêu đúng các trạng thái đèn sáng, tắt', 0.5]] },
        { k: 'c', text: `Vì sao cầu chì, công tắc đặt trên dây pha? Vì sao ổ cắm trong bếp nên có bảo vệ chống dòng rò? Nêu hai biện pháp tiết kiệm điện trong bếp.`,
          ans: `<ul><li>Đặt trên <b>dây pha</b> để khi ngắt thì thiết bị <b>không còn điện áp nguy hiểm</b> so với đất.</li><li>Bếp ẩm dễ rò điện qua người xuống đất; thiết bị <b>chống dòng rò</b> cắt nhanh khi có dòng rò.</li><li>Tiết kiệm: chọn thiết bị dán nhãn năng lượng hiệu suất cao; dùng nồi vừa vùng bếp, đậy vung; không mở tủ lạnh lâu; rút nồi cơm khi không cần giữ ấm.</li></ul>`,
          rub: [['Giải thích đúng vị trí trên dây pha', 0.25], ['Giải thích đúng vai trò chống dòng rò', 0.25], ['Nêu đúng hai biện pháp tiết kiệm điện (mỗi biện pháp 0,25)', 0.5]] }
      ]
    },
    {
      no: 5, scope: 'Công nghệ 12 · Linh kiện, khuếch đại thuật toán · Bài 15, 19',
      text: `<p>Cảm biến nhiệt cho tín hiệu <b>0–50 mV</b>; cần khuếch đại thành <b>0–5 V</b> (cùng dấu) để đưa vào vi điều khiển.</p>`,
      parts: [
        { k: 'a', text: `Tính hệ số khuếch đại cần thiết, chọn sơ đồ dùng khuếch đại thuật toán và tính R<sub>2</sub> khi R<sub>1</sub> = 1 kΩ.`,
          ans: `<ul><li>G = 5/0,05 = <b>100</b>.</li><li>Chọn <b>khuếch đại không đảo</b> vì tín hiệu ra cùng pha (cùng dấu dương).</li><li>1 + R<sub>2</sub>/R<sub>1</sub> = 100 nên R<sub>2</sub> = <b>99 kΩ</b> (thực tế dùng 100 kΩ hoặc biến trở hiệu chỉnh).</li></ul>`,
          rub: [['Tính đúng G = 100', 0.25], ['Chọn mạch không đảo và giải thích', 0.5], ['Tính đúng R2 = 99 kΩ', 0.5]] },
        { k: 'b', text: `Nếu dùng mạch <b>khuếch đại đảo</b> với R<sub>1</sub> = 1 kΩ thì R<sub>2</sub> bằng bao nhiêu để |G| = 100? Gặp khó khăn gì và khắc phục thế nào?`,
          ans: `<ul><li>R<sub>2</sub> = <b>100 kΩ</b>.</li><li>Tín hiệu ra <b>âm</b> (0 đến −5 V), vi điều khiển không đọc được.</li><li>Khắc phục: thêm tầng <b>khuếch đại đảo thứ hai hệ số −1</b> (hai điện trở bằng nhau) hoặc dùng mạch không đảo.</li></ul>`,
          rub: [['R2 = 100 kΩ', 0.25], ['Nêu được tín hiệu ra âm không phù hợp', 0.25], ['Đề xuất cách khắc phục đúng', 0.5]] },
        { k: 'c', text: `Viết mã vạch màu (4 vạch, sai số ±5 %) của R<sub>1</sub> = 1 kΩ và R<sub>2</sub> = 99 kΩ.`,
          ans: `<ul><li>1 kΩ = 10 × 10<sup>2</sup>: <b>nâu – đen – đỏ – vàng kim</b>.</li><li>99 kΩ = 99 × 10<sup>3</sup>: <b>trắng – trắng – cam – vàng kim</b>.</li></ul>`,
          rub: [['Mã màu 1 kΩ đúng', 0.25], ['Mã màu 99 kΩ đúng', 0.25]] },
        { k: 'd', text: `Với R<sub>1</sub>, R<sub>2</sub> đều sai số ±5 %, hệ số khuếch đại nằm trong khoảng nào? Đề xuất cách giảm sai lệch.`,
          ans: `<ul><li>G<sub>max</sub> = 1 + 99·1,05/0,95 ≈ <b>110</b>.</li><li>G<sub>min</sub> = 1 + 99·0,95/1,05 ≈ <b>91</b>.</li><li>Giảm sai lệch: dùng điện trở sai số 1 % hoặc nhỏ hơn, hoặc thêm biến trở để hiệu chỉnh.</li></ul>`,
          rub: [['Tính đúng G lớn nhất xấp xỉ 110', 0.25], ['Tính đúng G nhỏ nhất xấp xỉ 91', 0.25], ['Đề xuất giảm sai lệch hợp lí', 0.25]] }
      ]
    },
    {
      no: 6, scope: 'Công nghệ 12 · Điện tử số, vi điều khiển · Bài 21–25',
      text: `<p>Một kho hàng đặt ba cảm biến khói A, B, C (bằng 1 khi phát hiện). Để tránh báo động giả, còi Y chỉ kêu khi <b>ít nhất hai</b> cảm biến cùng phát hiện.</p>`,
      parts: [
        { k: 'a', text: `Lập bảng chân lí và viết hàm logic rút gọn của Y.`,
          ans: `<div class="tbl narrow"><table><thead><tr><th>A B C</th><th>Y</th></tr></thead><tbody><tr><td>0 0 0</td><td>0</td></tr><tr><td>0 0 1</td><td>0</td></tr><tr><td>0 1 0</td><td>0</td></tr><tr><td>0 1 1</td><td>1</td></tr><tr><td>1 0 0</td><td>0</td></tr><tr><td>1 0 1</td><td>1</td></tr><tr><td>1 1 0</td><td>1</td></tr><tr><td>1 1 1</td><td>1</td></tr></tbody></table></div><p><b>Y = A·B + B·C + C·A</b>.</p>`,
          rub: [['Bảng chân lí đúng cả 8 tổ hợp', 0.5], ['Hàm rút gọn đúng Y = AB + BC + CA', 0.5]] },
        { k: 'b', text: `Biến đổi để chỉ dùng cổng <b>NAND</b> và nêu số cổng, cách nối.`,
          ans: `<ul><li>Y = đảo[ đảo(AB) · đảo(BC) · đảo(CA) ] (định lí De Morgan).</li><li>Dùng <b>ba cổng NAND hai lối vào</b> (cho đảo AB, đảo BC, đảo CA) nối tới <b>một cổng NAND ba lối vào</b> cho Y.</li></ul>`,
          rub: [['Áp dụng đúng De Morgan', 0.5], ['Nêu đúng số cổng NAND và cách nối', 0.5]] },
        { k: 'c', text: `Nếu thay bằng vi điều khiển: các khối nào tham gia? Viết thuật toán (giả mã).`,
          ans: `<ul><li><b>Khối đầu vào</b> đọc A, B, C qua cổng số; <b>CPU</b> xử lí theo chương trình trong ROM; <b>khối đầu ra</b> bật tắt còi qua cổng số (có transistor lái).</li><li>Giả mã: lặp: đọc A, B, C → dem = A + B + C → nếu dem ≥ 2 thì bật còi, ngược lại tắt còi → đợi một khoảng ngắn.</li></ul>`,
          rub: [['Nêu đúng vai trò khối vào, CPU (bộ nhớ), khối ra', 0.5], ['Thuật toán đúng: đọc, đếm, so với 2, điều khiển còi, lặp lại', 0.5]] }
      ]
    }
  ]
});
