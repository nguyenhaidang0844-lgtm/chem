/* Bộ luyện tập HSG Công nghệ · định hướng Công nghiệp · TỰ SOẠN (không phải đề thi chính thức).
   Phạm vi: nâng cao Công nghệ 10, 11, 12. Mọi mục điểm là bội số của 0,25; tổng 20. */
CN.hsg({
  id: 'hsg-ind-3', track: 'ind', title: 'Đề luyện thử số 3 · Nâng cao Công nghệ 10–12', scope: 'Công nghệ 10 (Thiết kế), 11 (Cơ khí), 12 (Điện – điện tử)', time: 120, total: 20,
  qs: [
    {
      no: 1, scope: 'Công nghệ 10 · Bản vẽ kĩ thuật, thiết kế · Chương 2–3',
      text: `<p>Một <b>ống lót</b> hình trụ đường kính ngoài Ø50, chiều dài 60 mm, có lỗ đồng trục Ø30 xuyên suốt. Sau một thời gian làm việc, mặt trong ống lót mòn nhanh.</p>`,
      parts: [
        { k: 'a', text: `Trình bày cách biểu diễn ống lót đặt trục nằm ngang bằng <b>hình cắt toàn bộ</b> ở hình chiếu đứng và <b>hình chiếu cạnh</b>: nêu hình dạng, kích thước, loại nét, kí hiệu mặt cắt.`,
          ans: `<ul><li><b>Hình cắt đứng:</b> hình chữ nhật 60 × 50; phần vật liệu bị cắt là hai dải trên và dưới (từ Ø30 đến Ø50) được <b>gạch gạch</b> (đường nét liền mảnh nghiêng 45°); phần giữa Ø30 để trống; đường bao thấy vẽ <b>nét liền đậm</b>; đường trục <b>nét gạch dài chấm mảnh</b>.</li><li><b>Hình chiếu cạnh:</b> hai đường tròn đồng tâm Ø50, Ø30 nét liền đậm, có hai đường tâm vuông góc nét gạch dài chấm mảnh.</li></ul>`,
          rub: [['Hình cắt đứng đúng hình dạng, kích thước, phần trống ở giữa', 0.25], ['Gạch mặt cắt đúng, đường bao nét liền đậm, đường trục nét gạch chấm', 0.5], ['Hình chiếu cạnh: hai đường tròn đồng tâm và đường tâm', 0.5]] },
        { k: 'b', text: `Khi nào dùng <b>hình cắt bán phần</b>? Cách thể hiện với ống lót trên.`,
          ans: `<p>Dùng cho vật thể <b>đối xứng</b>: một nửa vẽ hình chiếu (thấy ngoài), nửa kia vẽ hình cắt (thấy trong), ngăn cách bằng <b>đường tâm</b> (nét gạch dài chấm mảnh). Ống lót đối xứng qua trục nên vẽ nửa trên là hình cắt, nửa dưới là hình chiếu.</p>`,
          rub: [['Nêu đúng điều kiện đối xứng', 0.25], ['Nêu đúng cách ghép hai nửa, phân cách bằng đường tâm', 0.5]] },
        { k: 'c', text: `Áp dụng quy trình thiết kế kĩ thuật để cải tiến ống lót mòn nhanh: nêu việc làm ở các bước <b>xác định vấn đề</b>, <b>đề xuất giải pháp</b> (ít nhất hai) và <b>kiểm chứng</b>.`,
          ans: `<ul><li><b>Xác định vấn đề:</b> mặt trong mòn nhanh làm trục rơ; xác định điều kiện làm việc (tải, tốc độ, bôi trơn, bụi).</li><li><b>Đề xuất giải pháp:</b> đổi sang vật liệu chống mài mòn (đồng thanh, gang xám, vật liệu composite tự bôi trơn); thêm <b>rãnh dầu</b>, lỗ tra mỡ; nhiệt luyện tăng độ cứng; lắp phớt chắn bụi.</li><li><b>Kiểm chứng:</b> chế tạo thử, chạy thử trong điều kiện thực, <b>đo độ mòn</b> sau thời gian xác định, so với yêu cầu; chưa đạt thì điều chỉnh.</li></ul>`,
          rub: [['Xác định vấn đề và điều kiện làm việc', 0.25], ['Đề xuất ít nhất hai giải pháp hợp lí', 0.5], ['Kiểm chứng bằng thử nghiệm, đo độ mòn, điều chỉnh', 0.25]] }
      ]
    },
    {
      no: 2, scope: 'Công nghệ 11 · Ô tô · Bài 21–23',
      text: `<p>Một ô tô con động cơ đặt trước, <b>cầu sau chủ động</b>. Ở tay số 3, tỉ số truyền hộp số i<sub>h</sub> = 1,4; truyền lực chính i<sub>0</sub> = 4,1; bán kính bánh xe 0,31 m; động cơ quay 2870 vòng/phút.</p>`,
      parts: [
        { k: 'a', text: `Nêu thứ tự các bộ phận truyền mô men từ động cơ đến bánh chủ động; nhiệm vụ của <b>li hợp</b> và <b>vi sai</b>.`,
          ans: `<ul><li>Động cơ → <b>li hợp → hộp số → truyền lực các đăng → truyền lực chính → vi sai → bán trục → bánh xe chủ động</b>.</li><li><b>Li hợp:</b> ngắt, nối mô men êm dịu khi khởi hành, chuyển số; tránh quá tải.</li><li><b>Vi sai:</b> cho hai bánh chủ động quay với <b>tốc độ khác nhau</b> khi quay vòng hoặc đường không bằng phẳng.</li></ul>`,
          rub: [['Thứ tự các bộ phận đúng', 0.75], ['Nhiệm vụ li hợp', 0.25], ['Nhiệm vụ vi sai', 0.25]] },
        { k: 'b', text: `Tính tỉ số truyền tổng, tốc độ quay bánh xe và vận tốc ô tô (km/h), coi bánh xe lăn không trượt.`,
          ans: `<ul><li>i = i<sub>h</sub>·i<sub>0</sub> = 1,4·4,1 = <b>5,74</b>.</li><li>n<sub>bx</sub> = 2870/5,74 = <b>500 vòng/phút</b>.</li><li>v = 2πr·n<sub>bx</sub>/60 = 2π·0,31·500/60 ≈ 16,2 m/s ≈ <b>58 km/h</b>.</li></ul>`,
          rub: [['Tỉ số truyền tổng 5,74', 0.25], ['Tốc độ bánh xe 500 vòng/phút', 0.5], ['Vận tốc xấp xỉ 58 km/h', 0.5]] },
        { k: 'c', text: `Khi xe rẽ phải, bánh nào quay nhanh hơn, vì sao? Nếu không có vi sai thì sao? Vì sao leo dốc phải về số thấp?`,
          ans: `<ul><li>Bánh <b>bên trái</b> (phía ngoài) quay nhanh hơn vì phải đi <b>quãng đường dài hơn</b> trong cùng thời gian.</li><li>Không có vi sai: một bánh bị trượt, lốp mòn, khó vào cua, hỏng bán trục.</li><li>Số thấp có tỉ số truyền lớn nên <b>mô men ở bánh xe lớn hơn</b>, đủ sức leo dốc (đổi lại tốc độ giảm).</li></ul>`,
          rub: [['Bánh ngoài (trái) quay nhanh hơn, giải thích quãng đường', 0.25], ['Hậu quả nếu không có vi sai', 0.25], ['Giải thích số thấp tăng mô men', 0.5]] }
      ]
    },
    {
      no: 3, scope: 'Công nghệ 11 · Sản xuất cơ khí, tự động hoá · Bài 11–14',
      text: `<p>Một doanh nghiệp chuyển từ gia công trên các máy rời sang hệ thống tự động có <b>robot cấp phôi</b>, máy CNC và cảm biến giám sát nối mạng.</p>`,
      parts: [
        { k: 'a', text: `Kể đủ <b>năm giai đoạn</b> của quá trình sản xuất cơ khí theo đúng thứ tự.`,
          ans: `<p><b>Chế tạo phôi → gia công tạo hình → xử lí cơ tính và bảo vệ bề mặt → lắp ráp → đóng gói.</b></p>`,
          rub: [['Nêu đúng ít nhất ba giai đoạn', 0.5], ['Đủ năm giai đoạn đúng thứ tự', 0.5]] },
        { k: 'b', text: `Phân biệt <b>dây chuyền tự động cứng</b> và <b>mềm</b>; chọn loại phù hợp cho: (i) sản xuất hàng triệu bu lông một loại; (ii) nhiều loại chi tiết, loạt nhỏ, thay đổi thường xuyên.`,
          ans: `<ul><li><b>Cứng:</b> chuyên cho một loại sản phẩm, năng suất rất cao, ổn định; đổi sản phẩm rất khó, tốn kém.</li><li><b>Mềm:</b> đổi sản phẩm bằng cách đổi <b>chương trình</b>, linh hoạt; đầu tư và bảo trì phức tạp hơn.</li><li>(i) chọn <b>cứng</b>; (ii) chọn <b>mềm</b>.</li></ul>`,
          rub: [['Đặc điểm dây chuyền cứng đúng', 0.5], ['Đặc điểm dây chuyền mềm đúng', 0.5], ['Chọn đúng cho cả hai trường hợp kèm lí do', 0.5]] },
        { k: 'c', text: `Công nghệ nào của cách mạng công nghiệp 4.0 giúp <b>dự đoán hỏng hóc</b> máy? Nêu hai biện pháp an toàn khi làm việc cùng robot.`,
          ans: `<ul><li>Cảm biến nối mạng (<b>IIoT</b>) thu dữ liệu rung, nhiệt; <b>Big Data</b> và <b>trí tuệ nhân tạo</b> phân tích, cảnh báo trước khi hỏng.</li><li>An toàn: rào chắn, cảm biến vùng và nút dừng khẩn cấp; không vào vùng làm việc khi robot đang chạy; đào tạo người vận hành; bảo dưỡng đúng quy trình.</li></ul>`,
          rub: [['Nêu đúng công nghệ và cách dự đoán hỏng hóc', 0.5], ['Hai biện pháp an toàn đúng (mỗi biện pháp 0,25)', 0.5]] }
      ]
    },
    {
      no: 4, scope: 'Công nghệ 12 · Hệ thống điện quốc gia · Bài 3–4',
      text: `<p>Một đường dây ba pha truyền công suất <b>3 MW</b> (cos φ = 0,8) đến khu công nghiệp, mỗi dây có điện trở <b>4 Ω</b>. So sánh khi truyền ở điện áp dây <b>22 kV</b> và <b>110 kV</b> (coi công suất truyền đến tải như nhau).</p>`,
      parts: [
        { k: 'a', text: `Tính dòng điện dây và tổng công suất hao phí trên ba dây ở mỗi cấp điện áp.`,
          ans: `<ul><li>I = P/(√3·U<sub>d</sub>·cos φ). Ở 22 kV: I ≈ <b>98,4 A</b>; ở 110 kV: I ≈ <b>19,7 A</b>.</li><li>ΔP = 3·I<sup>2</sup>·R. Ở 22 kV: ≈ <b>116 kW</b> (khoảng 3,9 %). Ở 110 kV: ≈ <b>4,6 kW</b> (khoảng 0,15 %).</li></ul>`,
          rub: [['Công thức dòng điện ba pha đúng', 0.25], ['I ở 22 kV xấp xỉ 98,4 A', 0.25], ['I ở 110 kV xấp xỉ 19,7 A', 0.25], ['Công thức hao phí ba dây đúng', 0.25], ['Hao phí ở 22 kV xấp xỉ 116 kW', 0.25], ['Hao phí ở 110 kV xấp xỉ 4,6 kW', 0.25]] },
        { k: 'b', text: `Nhận xét tỉ số hao phí và rút ra vai trò của trạm biến áp trong hệ thống điện.`,
          ans: `<ul><li>Tỉ số ≈ <b>25</b> lần = (110/22)<sup>2</sup>: hao phí <b>tỉ lệ nghịch với bình phương điện áp</b>.</li><li>Trạm <b>tăng áp</b> ở nguồn để truyền tải ít tổn hao; trạm <b>hạ áp</b> gần tải đưa về cấp điện áp sử dụng an toàn.</li></ul>`,
          rub: [['Tỉ số 25 và quan hệ với bình phương điện áp', 0.5], ['Nêu đúng vai trò trạm tăng áp, hạ áp', 0.5]] },
        { k: 'c', text: `Nêu các thành phần của hệ thống điện quốc gia và phân biệt <b>lưới truyền tải</b> với <b>lưới phân phối</b> theo cấp điện áp, nhiệm vụ.`,
          ans: `<ul><li>Gồm <b>nguồn điện, lưới điện, tải tiêu thụ</b>.</li><li><b>Truyền tải:</b> điện áp trên 110 kV, đưa điện từ trạm nguồn đến trạm phân phối chính. <b>Phân phối:</b> từ 110 kV trở xuống, đưa điện đến tải.</li></ul>`,
          rub: [['Nêu đủ nguồn, lưới, tải', 0.5], ['Phân biệt đúng truyền tải và phân phối', 0.5]] }
      ]
    },
    {
      no: 5, scope: 'Công nghệ 12 · Tiết kiệm điện năng · Bài 12',
      text: `<p>Một gia đình thay <b>10 bóng huỳnh quang 36 W</b> (chấn lưu tiêu thụ thêm 8 W mỗi bóng) bằng <b>10 đèn LED 18 W</b>. Mỗi ngày bật 6 giờ, một tháng 30 ngày, giá điện giả định 3000 đồng/kWh, giá mỗi đèn LED 80 000 đồng.</p>`,
      parts: [
        { k: 'a', text: `Tính điện năng và số tiền tiết kiệm mỗi tháng.`,
          ans: `<ul><li>Công suất giảm: 10·(36 + 8 − 18) = <b>260 W</b>.</li><li>A = 0,26·6·30 = <b>46,8 kWh</b>/tháng.</li><li>Tiền: 46,8·3000 = <b>140 400 đồng</b>.</li></ul>`,
          rub: [['Công suất tiết kiệm 260 W (tính cả chấn lưu)', 0.5], ['Điện năng 46,8 kWh', 0.5], ['Số tiền 140 400 đồng', 0.25]] },
        { k: 'b', text: `Sau bao lâu thì hoàn vốn mua đèn? Nhận xét.`,
          ans: `<p>Vốn: 10·80 000 = 800 000 đồng; thời gian ≈ 800 000/140 400 ≈ <b>5,7 tháng</b>. Đèn LED tuổi thọ nhiều năm nên đầu tư có lợi rõ.</p>`,
          rub: [['Thời gian hoàn vốn xấp xỉ 5,7 tháng', 0.5], ['Nhận xét hợp lí', 0.25]] },
        { k: 'c', text: `Ngoài tiền điện, việc này còn lợi ích gì? Nêu thêm ba biện pháp tiết kiệm điện thuộc ít nhất hai khâu khác nhau (thiết kế, lựa chọn, lắp đặt, sử dụng, xây dựng).`,
          ans: `<ul><li>Lợi ích: giảm đốt nhiên liệu, <b>giảm phát thải</b>; giảm tải giờ cao điểm; đèn ít toả nhiệt, ít thay, giảm rác thải chứa thuỷ ngân từ bóng huỳnh quang.</li><li>Ví dụ ba biện pháp: <i>lựa chọn</i> thiết bị có nhãn năng lượng cao; <i>xây dựng</i> tận dụng ánh sáng, gió tự nhiên, cách nhiệt mái; <i>sử dụng</i> tắt thiết bị khi không dùng, hạn chế giờ cao điểm.</li></ul>`,
          rub: [['Nêu ít nhất hai lợi ích khác ngoài tiền điện', 0.75], ['Ba biện pháp đúng thuộc ít nhất hai khâu (mỗi biện pháp 0,25)', 0.75]] }
      ]
    },
    {
      no: 6, scope: 'Công nghệ 12 · Điện tử ứng dụng · Bài 16, 19, 24–26',
      text: `<p>Thiết kế mạch <b>đèn đường tự bật khi trời tối</b> dùng quang trở, khuếch đại thuật toán, transistor và rơle.</p>`,
      parts: [
        { k: 'a', text: `Trình bày nguyên lí: cách mắc cảm biến, vai trò của khuếch đại thuật toán, transistor, rơle.`,
          ans: `<ul><li>Quang trở nối nguồn dương tới điểm giữa, điện trở cố định xuống đất: trời tối quang trở lớn, <b>điện áp điểm giữa giảm</b>.</li><li>Op-amp làm <b>mạch so sánh đảo</b>: điện áp cảm biến vào cực đảo, <b>ngưỡng chỉnh bằng biến trở</b> vào cực không đảo; tối (cảm biến thấp hơn ngưỡng) thì lối ra mức cao.</li><li>Lối ra qua điện trở vào base <b>transistor NPN</b>; transistor dẫn, <b>rơle</b> đóng tiếp điểm bật đèn 220 V.</li></ul>`,
          rub: [['Mắc cầu phân áp đúng, nêu chiều thay đổi điện áp', 0.5], ['So sánh với ngưỡng chỉnh được, mức ra đúng chiều', 0.5], ['Transistor và rơle điều khiển đèn', 0.25]] },
        { k: 'b', text: `Vì sao cần transistor và một diode mắc ngược song song cuộn rơle?`,
          ans: `<ul><li>Lối ra op-amp chỉ cấp dòng nhỏ, không đủ kéo rơle; <b>transistor</b> làm khoá khuếch đại dòng.</li><li>Khi ngắt dòng qua cuộn dây, cuộn sinh <b>điện áp tự cảm ngược</b> lớn; <b>diode</b> cho dòng đó chạy vòng, bảo vệ transistor.</li></ul>`,
          rub: [['Lí do cần transistor', 0.5], ['Vai trò diode bảo vệ', 0.25]] },
        { k: 'c', text: `Làm lại bằng vi điều khiển, viết giả mã sao cho đèn <b>không nhấp nháy</b> khi trời chạng vạng.`,
          ans: `<ul><li>Đọc <b>analogRead</b> của cầu phân áp; dùng <b>hai ngưỡng</b>: nếu giá trị &lt; ngưỡng tối (ví dụ 300) thì bật đèn; nếu &gt; ngưỡng sáng (ví dụ 400) thì tắt; ở giữa giữ nguyên.</li><li>Có thể thêm trễ thời gian hoặc lấy trung bình nhiều lần đọc trước khi quyết định.</li></ul>`,
          rub: [['Đọc cảm biến và so ngưỡng điều khiển đúng', 0.5], ['Có cơ chế chống nhấp nháy (hai ngưỡng, trễ hoặc trung bình)', 0.5]] }
      ]
    }
  ]
});
