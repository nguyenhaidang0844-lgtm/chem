/* Bộ luyện tập HSG Công nghệ · định hướng Nông nghiệp · TỰ SOẠN (không phải đề thi chính thức).
   Phạm vi: Công nghệ 10 · Trồng trọt, Công nghệ 11 · Chăn nuôi, Công nghệ 12 · Lâm nghiệp – Thủy sản (câu hỏi tích hợp, vận dụng cao).
   Số liệu tính toán trong đề là số giả định để luyện tập. Biểu điểm: tổng bằng 20; mọi mục là bội số của 0,25 để cộng số thực không lệch. */
CN.hsg({
  id: 'hsg-agr-3', track: 'agr', title: 'Đề luyện thử số 3 · Nâng cao Công nghệ 10–12', scope: 'Công nghệ 10–12 · định hướng Nông nghiệp (tích hợp)', time: 120, total: 20,
  qs: [
    {
      no: 1, scope: 'Công nghệ 10 · Chương 2 · Bài 4, 6 · Chương 3 · Bài 8',
      text: `<p>Mẫu đất ở một vùng trũng đo được <b>pH<sub>H2O</sub> = 4,6</b> và <b>pH<sub>KCl</sub> = 3,8</b>. Chủ ruộng bón một lượng vôi lớn rồi bón ngay <b>đạm ammonium sulfate</b> cùng ngày.</p>`,
      parts: [
        { k: 'a', text: `Giải thích vì sao <b>pH<sub>KCl</sub> thấp hơn pH<sub>H2O</sub></b>; mỗi giá trị phản ánh dạng độ chua nào?`,
          ans: `<ul><li>Ion <b>K<sup>+</sup></b> của dung dịch KCl <b>đẩy H<sup>+</sup> và Al<sup>3+</sup></b> đang bám trên keo đất ra dung dịch, nên dung dịch chua hơn.</li><li>pH<sub>H2O</sub> chủ yếu phản ánh <b>độ chua hoạt tính</b> (H<sup>+</sup> trong dung dịch đất).</li><li>pH<sub>KCl</sub> phản ánh cả <b>độ chua tiềm tàng (trao đổi)</b> trên keo đất.</li></ul>`,
          rub: [['Giải thích K⁺ đẩy H⁺, Al³⁺ từ keo đất ra dung dịch', 0.5], ['pH nước phản ánh độ chua hoạt tính', 0.25], ['pH KCl phản ánh cả độ chua tiềm tàng', 0.25]] },
        { k: 'b', text: `Đất này nhiều khả năng là <b>đất phèn</b>. Nêu nguyên nhân hình thành độ chua mạnh và ba biện pháp cải tạo.`,
          ans: `<ul><li>Nguyên nhân: <b>pyrite (FeS<sub>2</sub>) bị oxi hóa</b> khi đất thoáng khí, sinh <b>H<sub>2</sub>SO<sub>4</sub></b>.</li><li>Biện pháp: <b>giữ ngập nước</b> để hạn chế oxi hóa; <b>rửa phèn</b> bằng nước ngọt; <b>bón vôi và phân lân</b>; <b>lên líp</b> khi trồng cây cạn; chọn giống chịu phèn.</li></ul>`,
          rub: [['Nêu đúng nguyên nhân: pyrite bị oxi hóa sinh acid sulfuric', 0.5], ['Nêu đúng ba biện pháp cải tạo (mỗi biện pháp 0,25)', 0.75]] },
        { k: 'c', text: `Nhận xét cách bón vôi rồi bón ngay đạm ammonium; viết phương trình ion và đề xuất cách làm đúng.`,
          ans: `<ul><li>Sai: môi trường kiềm do vôi làm <b>mất đạm</b>.</li><li>NH<sub>4</sub><sup>+</sup> + OH<sup>−</sup> → NH<sub>3</sub>↑ + H<sub>2</sub>O.</li><li>Bón vôi trước, <b>cách một thời gian</b> mới bón đạm.</li></ul>`,
          rub: [['Nhận xét mất đạm', 0.25], ['Viết đúng phương trình ion', 0.25], ['Đề xuất bón cách thời điểm', 0.25]] }
      ]
    },
    {
      no: 2, scope: 'Công nghệ 10 · Chương 3 · Bài 7–9',
      text: `<p>Một ruộng ngô cần bón cho 1 ha: <b>100 kg N</b>, <b>60 kg P<sub>2</sub>O<sub>5</sub></b> và <b>45 kg K<sub>2</sub>O</b>. Chủ ruộng có phân hỗn hợp <b>NPK 20-20-15</b> và urea (46% N), đồng thời trồng xen đậu tương.</p>`,
      parts: [
        { k: 'a', text: `Dùng NPK 20-20-15 để cung cấp đủ P<sub>2</sub>O<sub>5</sub>, phần đạm còn thiếu bổ sung bằng urea. Tính khối lượng mỗi loại phân (làm tròn đến kg).`,
          ans: `<ul><li>NPK: 60 : 0,20 = <b>300 kg</b>.</li><li>300 kg NPK cung cấp N = 300 × 20% = 60 kg; K<sub>2</sub>O = 300 × 15% = <b>45 kg</b> (đủ).</li><li>N còn thiếu: 100 − 60 = 40 kg; urea = 40 : 0,46 ≈ <b>87 kg</b>.</li></ul>`,
          rub: [['Tính đúng 300 kg NPK', 0.5], ['Tính đúng N, K₂O đã cung cấp và nhận ra kali đã đủ', 0.5], ['Tính đúng khoảng 87 kg urea', 0.5]] },
        { k: 'b', text: `Tính khối lượng <b>nguyên tố</b> P và K có trong lượng NPK trên (P = 31, K = 39, O = 16).`,
          ans: `<ul><li>%P trong P<sub>2</sub>O<sub>5</sub> = 62 : 142 ≈ 43,66%; m<sub>P</sub> = 60 × 62 : 142 ≈ <b>26,2 kg</b>.</li><li>%K trong K<sub>2</sub>O = 78 : 94 ≈ 82,98%; m<sub>K</sub> = 45 × 78 : 94 ≈ <b>37,3 kg</b>.</li></ul>`,
          rub: [['Lập đúng tỉ lệ quy đổi oxide sang nguyên tố', 0.25], ['Tính đúng khối lượng P', 0.25], ['Tính đúng khối lượng K', 0.25]] },
        { k: 'c', text: `Có thể dùng chế phẩm vi sinh nào cho đậu tương để giảm đạm hóa học? Vì sao phải chọn đúng loại và lưu ý gì khi dùng?`,
          ans: `<ul><li>Phân vi sinh cố định đạm <b>Nitragin</b> chứa vi khuẩn <i>Rhizobium</i> cộng sinh tạo nốt sần.</li><li><i>Rhizobium</i> có tính <b>chuyên hóa</b>: nốt sần hình thành tốt khi đúng chủng cho đúng loài đậu.</li><li>Không trộn chung với thuốc trừ nấm, diệt khuẩn; tránh nắng; dùng trong hạn.</li></ul>`,
          rub: [['Nêu đúng chế phẩm hoặc vi khuẩn cố định đạm cộng sinh', 0.25], ['Giải thích tính chuyên hóa', 0.25], ['Nêu đúng lưu ý sử dụng, bảo quản', 0.25]] }
      ]
    },
    {
      no: 3, scope: 'Công nghệ 10 · Bài 13 · Công nghệ 11 · Bài 6 · Công nghệ 12 · Bài 15',
      text: `<p>Ba đơn vị ứng dụng công nghệ sinh học trong sản xuất giống: một vườn ươm <b>nuôi cấy mô</b> lan, một trại bò <b>cấy truyền phôi</b>, một trại cá tạo đàn <b>rô phi toàn đực</b>.</p>`,
      parts: [
        { k: 'a', text: `So sánh nuôi cấy mô cây trồng và cấy truyền phôi ở bò về bản chất và đặc điểm di truyền của đời con.`,
          ans: `<ul><li><b>Nuôi cấy mô:</b> nhân giống <b>vô tính</b> từ mô, tế bào cây mẹ dựa trên <b>tính toàn năng</b>; cây con <b>giống cây mẹ</b> về di truyền.</li><li><b>Cấy truyền phôi:</b> phôi hình thành qua <b>thụ tinh</b> (trứng bò cho và tinh trùng đực giống) được cấy sang bò nhận; bê mang gene của <b>bò cho phôi và đực phối</b>.</li><li>Khác biệt: các cây mô đồng nhất như nhau; các bê từ nhiều phôi khác nhau <b>không giống hệt nhau</b> và đều không mang gene bò nhận.</li></ul>`,
          rub: [['Nêu đúng bản chất và di truyền của nuôi cấy mô', 0.5], ['Nêu đúng bản chất và di truyền của cấy truyền phôi', 0.5], ['Chỉ ra khác biệt về tính đồng nhất của đời con', 0.25]] },
        { k: 'b', text: `Vì sao trại cá muốn đàn rô phi <b>toàn đực</b>? Nêu cách tạo bằng hormone, thời điểm xử lí và giải thích.`,
          ans: `<ul><li>Cá đực <b>lớn nhanh hơn</b>; đàn đơn tính <b>không sinh sản tự phát</b> trong ao, tránh quá đông, cỡ cá nhỏ.</li><li>Trộn hormone <b>17α-methyltestosterone</b> vào thức ăn, cho cá bột ăn khoảng <b>21 ngày</b>.</li><li>Bắt đầu <b>ngay khi cá bột tiêu hết noãn hoàng</b>, lúc giới tính <b>chưa biệt hóa</b>; phải tuân thủ quy định an toàn thực phẩm, môi trường.</li></ul>`,
          rub: [['Nêu ít nhất hai lợi ích của đàn toàn đực', 0.5], ['Nêu đúng hormone và thời gian xử lí', 0.5], ['Giải thích thời điểm khi giới tính chưa biệt hóa', 0.25]] },
        { k: 'c', text: `<b>Chỉ thị phân tử</b> là gì? Nêu một kĩ thuật xác định và giải thích vì sao nó đặc biệt có ích khi chọn đực giống cho tính trạng sữa, trứng.`,
          ans: `<ul><li>Là <b>đoạn DNA liên kết với gene</b> quy định tính trạng, dùng nhận biết cá thể mang gene mong muốn từ sớm.</li><li>Kĩ thuật: <b>PCR</b>, giải trình tự gene hoặc cắt bằng enzyme giới hạn.</li><li>Con đực <b>không biểu hiện</b> tính trạng sữa, trứng; chỉ thị phân tử giúp chọn ngay khi còn nhỏ, không phải chờ đời sau.</li><li>Lợi ích chung: rút ngắn thời gian, giảm chi phí, công sức.</li></ul>`,
          rub: [['Nêu đúng khái niệm', 0.25], ['Nêu một kĩ thuật đúng', 0.25], ['Giải thích đúng với tính trạng chỉ biểu hiện ở con cái', 0.25], ['Nêu lợi ích rút ngắn thời gian, giảm chi phí', 0.25]] }
      ]
    },
    {
      no: 4, scope: 'Công nghệ 10 · Chương 8 · Công nghệ 11 · Chương 6',
      text: `<p>Một hộ có <b>2 ha lúa</b>, <b>50 lợn thịt</b> và một <b>ao cá</b>. Hiện rơm rạ bị đốt ngoài đồng, nước rửa chuồng xả thẳng ra ao; vài tuần nay nước ao xanh đặc tảo và cá hay <b>chết lúc rạng sáng</b>.</p>`,
      parts: [
        { k: 'a', text: `Giải thích chuỗi hiện tượng dẫn đến cá chết lúc rạng sáng.`,
          ans: `<ul><li>Nước rửa chuồng giàu <b>N, P</b> và chất hữu cơ gây <b>phú dưỡng</b>: tảo bùng phát.</li><li>Ban đêm tảo không quang hợp mà <b>hô hấp</b>, cộng vi sinh vật <b>phân hủy</b> xác tảo, chất thải dùng hết <b>oxygen</b>; oxygen thấp nhất lúc rạng sáng nên cá chết.</li></ul>`,
          rub: [['Nêu phú dưỡng do thừa N, P làm tảo bùng phát', 0.5], ['Giải thích oxygen cạn ban đêm, thấp nhất rạng sáng', 0.5]] },
        { k: 'b', text: `Đề xuất mô hình <b>nông nghiệp tuần hoàn</b> kết nối lúa – lợn – nấm – cá, chỉ rõ đầu ra của khâu này là đầu vào của khâu nào.`,
          ans: `<ul><li>Phân, nước thải lợn → <b>bể biogas</b> → khí đun, phát điện; bã, nước sau bể → <b>phân bón</b> cho ruộng; nước qua <b>hồ sinh học</b> đạt chuẩn mới vào ao. Phân rắn có thể <b>ủ compost</b>.</li><li>Rơm rạ → <b>trồng nấm rơm</b> (hoặc ủ làm thức ăn trâu bò); bã rơm sau nấm → ủ <b>phân hữu cơ</b> bón lại ruộng.</li><li>Lúa → cám, tấm làm thức ăn lợn, cá.</li><li>Lợi ích: giảm ô nhiễm và khí thải, tiết kiệm phân bón, chất đốt, thêm thu nhập.</li></ul>`,
          rub: [['Xử lí chất thải lợn bằng biogas, hồ sinh học hoặc compost', 0.5], ['Tận dụng rơm rạ (nấm, thức ăn, phân) thay vì đốt', 0.5], ['Chỉ rõ vòng khép kín đầu ra thành đầu vào', 0.25], ['Nêu lợi ích môi trường và kinh tế', 0.25]] }
      ]
    },
    {
      no: 5, scope: 'Công nghệ 10 · Bài 18 · Công nghệ 11 · Bài 15 · Công nghệ 12 · Bài 24–25',
      text: `<p>Trong một tuần, xã ghi nhận: ao tôm có tôm nổi tầng mặt, <b>vỏ có đốm trắng</b>; một đàn lợn chết nghi <b>dịch tả lợn cổ điển</b>; một người trồng rau định phun <b>cùng một loại thuốc hóa học</b> liên tục hằng tuần để trừ sâu tơ.</p>`,
      parts: [
        { k: 'a', text: `Vì sao không dùng kháng sinh để trị hai bệnh ở tôm và lợn? Nêu ba việc phải làm ngay với ao tôm bệnh.`,
          ans: `<ul><li>Cả hai do <b>virus</b>; kháng sinh chỉ tác động lên <b>vi khuẩn</b>.</li><li>Ao tôm: <b>không xả nước chưa khử trùng</b>; <b>vớt, tiêu hủy</b> tôm chết, không đưa tôm ra khỏi vùng nuôi; <b>khử trùng</b> dụng cụ, phương tiện; báo cơ quan chuyên môn.</li></ul>`,
          rub: [['Nêu bệnh do virus, kháng sinh không có tác dụng', 0.5], ['Nêu đúng ba việc cần làm cho ao tôm (mỗi việc 0,25)', 0.75]] },
        { k: 'b', text: `So sánh <b>kit chẩn đoán nhanh</b> và <b>PCR</b>; nêu khác biệt khi dùng PCR phát hiện virus <b>RNA</b>.`,
          ans: `<ul><li><b>Kit:</b> làm tại ao, trại, thao tác đơn giản, kết quả sau khoảng 15 phút; dùng sàng lọc.</li><li><b>PCR:</b> nhạy, chính xác hơn nhưng cần phòng thí nghiệm, thiết bị, thời gian; quy trình: thu mẫu → tách vật chất di truyền → nhân đoạn gene đặc hiệu → điện di.</li><li>Với virus RNA phải <b>phiên mã ngược tạo cDNA</b> trước khi PCR (RT-PCR).</li></ul>`,
          rub: [['So sánh đúng kit và PCR (ít nhất hai tiêu chí)', 0.5], ['Nêu đúng quy trình PCR', 0.25], ['Nêu bước tổng hợp cDNA với virus RNA', 0.25]] },
        { k: 'c', text: `Nêu nguyên lí và hai ưu điểm của <b>vaccine DNA tái tổ hợp</b>.`,
          ans: `<ul><li>Gene mã hóa <b>kháng nguyên</b> của mầm bệnh được gắn vào <b>plasmid</b>, đưa vào vật nuôi để cơ thể tự tạo kháng nguyên và đáp ứng miễn dịch.</li><li>Ưu điểm: <b>an toàn</b> (không đưa mầm bệnh sống), sản xuất <b>nhanh, giá rẻ, quy mô lớn</b>.</li></ul>`,
          rub: [['Nêu đúng nguyên lí (gene kháng nguyên trong plasmid)', 0.25], ['Nêu đúng hai ưu điểm', 0.5]] },
        { k: 'd', text: `Nhận xét kế hoạch phun thuốc của người trồng rau và đề xuất phương án phù hợp hơn.`,
          ans: `<ul><li>Phun một loại thuốc liên tục làm sâu <b>kháng thuốc</b>, diệt <b>thiên địch</b>, <b>tồn dư</b> trên rau, ô nhiễm môi trường.</li><li>Phương án: áp dụng <b>IPM</b>: thăm đồng, vệ sinh, luân canh; <b>chế phẩm Bt</b> hoặc virus, nấm trừ sâu; bảo vệ thiên địch; chỉ phun thuốc hóa học khi cần, luân phiên nhóm thuốc, đúng 4 đúng và thời gian cách li.</li></ul>`,
          rub: [['Nêu ít nhất hai hậu quả', 0.5], ['Đề xuất IPM với chế phẩm sinh học và dùng thuốc đúng nguyên tắc', 0.5]] }
      ]
    },
    {
      no: 6, scope: 'Công nghệ 12 · Chương 8 · Bài 19, 21',
      text: `<p>Một trại nuôi <b>tôm thẻ chân trắng ba giai đoạn</b>. Ao giai đoạn 3 rộng <b>2 000 m<sup>2</sup></b>, thả <b>120 con/m<sup>2</sup></b> tôm cỡ <b>200 con/kg</b>; cuối vụ tỉ lệ sống <b>85%</b>, tôm đạt <b>40 con/kg</b>; hệ số chuyển hóa thức ăn giai đoạn này <b>FCR = 1,2</b>.</p>`,
      parts: [
        { k: 'a', text: `Tính số tôm thả, khối lượng tôm thả, số tôm còn sống và sản lượng thu được.`,
          ans: `<ul><li>Số tôm thả: 2 000 × 120 = <b>240 000 con</b>.</li><li>Khối lượng thả: 240 000 : 200 = <b>1 200 kg</b>.</li><li>Số sống: 85% × 240 000 = <b>204 000 con</b>.</li><li>Sản lượng: 204 000 : 40 = <b>5 100 kg</b>.</li></ul>`,
          rub: [['Tính đúng số tôm thả', 0.25], ['Tính đúng khối lượng tôm thả', 0.25], ['Tính đúng số tôm còn sống', 0.25], ['Tính đúng sản lượng 5 100 kg', 0.5]] },
        { k: 'b', text: `Tính lượng thức ăn đã dùng trong giai đoạn 3.`,
          ans: `<ul><li>Khối lượng tăng thêm: 5 100 − 1 200 = <b>3 900 kg</b>.</li><li>Thức ăn: 1,2 × 3 900 = <b>4 680 kg</b>.</li></ul>`,
          rub: [['Tính đúng khối lượng tăng thêm', 0.25], ['Tính đúng lượng thức ăn 4 680 kg', 0.5]] },
        { k: 'c', text: `Vì sao chia vụ nuôi thành ba giai đoạn và <b>mật độ giảm dần</b>?`,
          ans: `<ul><li>Chia giai đoạn giúp tôm <b>lớn nhanh</b>, <b>giảm rủi ro dịch bệnh</b> và chi phí, tăng tỉ lệ sống, năng suất; tận dụng ao.</li><li>Tôm càng lớn cần nhiều <b>không gian, oxygen</b> và thải nhiều hơn nên phải giảm mật độ.</li></ul>`,
          rub: [['Nêu ít nhất hai lợi ích của nuôi ba giai đoạn', 0.5], ['Giải thích mật độ giảm dần theo cỡ tôm', 0.5]] },
        { k: 'd', text: `Trại muốn <b>tiết kiệm nước</b>. So sánh nguyên lí <b>RAS</b> và <b>Biofloc</b>; vì sao người nuôi Biofloc bổ sung rỉ đường và phải đề phòng mất điện?`,
          ans: `<ul><li><b>RAS:</b> nước ra khỏi bể qua <b>lọc cơ học, lọc sinh học</b> rồi quay lại bể.</li><li><b>Biofloc:</b> tạo hạt <b>floc</b> (vi khuẩn, tảo, nguyên sinh động vật) lơ lửng ngay trong bể, xử lí chất thải tại chỗ.</li><li>Rỉ đường cung cấp <b>carbon</b> để vi khuẩn dị dưỡng hấp thu amonia, tạo sinh khối giàu protein làm thức ăn.</li><li>Mất điện: <b>ngừng sục khí</b>, oxygen cạn nhanh, floc lắng, tôm có thể chết hàng loạt.</li></ul>`,
          rub: [['Nêu đúng nguyên lí RAS', 0.25], ['Nêu đúng nguyên lí Biofloc', 0.25], ['Giải thích vai trò bổ sung carbon', 0.25], ['Giải thích rủi ro khi mất điện', 0.25]] }
      ]
    }
  ]
});
