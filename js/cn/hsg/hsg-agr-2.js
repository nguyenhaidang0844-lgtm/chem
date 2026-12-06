/* Bộ luyện tập HSG Công nghệ · định hướng Nông nghiệp · TỰ SOẠN (không phải đề thi chính thức).
   Phạm vi: Công nghệ 11 · Chăn nuôi và Công nghệ 12 · Lâm nghiệp – Thủy sản. Số liệu tính toán trong đề là số giả định để luyện tập.
   Biểu điểm: tổng bằng 20; mọi mục là bội số của 0,25 để cộng số thực không lệch. */
CN.hsg({
  id: 'hsg-agr-2', track: 'agr', title: 'Đề luyện thử số 2 · Tổng hợp chăn nuôi, lâm nghiệp, thủy sản', scope: 'Công nghệ 11 · Chăn nuôi · Công nghệ 12 · Lâm nghiệp – Thủy sản', time: 120, total: 20,
  qs: [
    {
      no: 1, scope: 'Công nghệ 11 · Chương 2 · Bài 4, 6',
      text: `<p>Một trang trại bò sữa chỉ có vài bò cái cho sản lượng sữa rất cao và muốn <b>nhân nhanh</b> đàn từ các con này, đồng thời chọn một bò đực giống tốt để phối.</p>`,
      parts: [
        { k: 'a', text: `Trình bày các bước <b>cấy truyền phôi</b> áp dụng cho trang trại.`,
          ans: `<ol><li>Chọn <b>bò cho phôi</b> (cao sản) và <b>bò nhận phôi</b> (khỏe, sinh sản tốt).</li><li><b>Gây động dục đồng pha</b> cho cả hai.</li><li><b>Gây rụng nhiều trứng</b> ở bò cho phôi, rồi phối giống hoặc thụ tinh nhân tạo.</li><li><b>Thu phôi</b> từ bò cho phôi.</li><li><b>Cấy phôi</b> vào bò nhận để mang thai và đẻ; bò cho phôi trở lại chu kì bình thường.</li></ol>`,
          rub: [['Chọn bò cho, bò nhận và gây động dục đồng pha', 0.25], ['Gây rụng nhiều trứng ở bò cho phôi rồi phối giống', 0.25], ['Thu phôi và cấy phôi vào bò nhận', 0.25], ['Trình bày đúng thứ tự các bước', 0.25]] },
        { k: 'b', text: `Vì sao phải <b>gây động dục đồng pha</b>? Bê sinh ra mang đặc điểm di truyền của những con nào?`,
          ans: `<ul><li>Đồng pha để trạng thái sinh lí tử cung của <b>bò nhận phù hợp với tuổi phôi</b>; lệch pha thì phôi khó làm tổ.</li><li>Bê mang vật chất di truyền của <b>bò cho phôi và bò đực phối</b>, không mang gene của bò nhận.</li></ul>`,
          rub: [['Giải thích đúng vai trò đồng pha (tử cung phù hợp để phôi làm tổ)', 0.5], ['Nêu đúng bê mang gene của bò cho phôi và đực phối', 0.25]] },
        { k: 'c', text: `Trang trại muốn các bê sinh ra chủ yếu là <b>bê cái</b>. Nêu công nghệ phù hợp và các bước thực hiện.`,
          ans: `<ul><li><b>Xác định giới tính phôi</b> trước khi cấy, chỉ cấy phôi cái.</li><li>Các bước: <b>lấy mẫu tế bào phôi → tách chiết DNA → PCR với mồi đặc hiệu → điện di sản phẩm → đối chiếu</b> để xác định giới tính.</li></ul>`,
          rub: [['Nêu đúng công nghệ xác định giới tính phôi', 0.25], ['Nêu đủ và đúng thứ tự các bước', 0.5]] },
        { k: 'd', text: `Vì sao bò đực giống hướng sữa cần được đánh giá <b>qua đời sau</b>?`,
          ans: `<ul><li>Tính trạng cho sữa <b>chỉ biểu hiện ở con cái</b>, không thể đo trực tiếp trên con đực.</li><li>Một đực giống (nhất là khi thụ tinh nhân tạo) có <b>rất nhiều con</b>, chọn sai sẽ ảnh hưởng cả đàn.</li></ul>`,
          rub: [['Nêu tính trạng sữa chỉ thể hiện ở con cái', 0.25], ['Nêu một đực giống ảnh hưởng đến rất nhiều đời con', 0.25]] }
      ]
    },
    {
      no: 2, scope: 'Công nghệ 11 · Chương 3 · Bài 7–10',
      text: `<p>Một hộ chăn nuôi cần phối trộn <b>500 kg</b> thức ăn hỗn hợp có <b>16% protein</b> từ <b>ngô (10% protein)</b> và <b>thức ăn đậm đặc (40% protein)</b>. Hộ cũng muốn dự trữ thân cây ngô sau thu hoạch cho đàn bò.</p>`,
      parts: [
        { k: 'a', text: `Phân biệt <b>tiêu chuẩn ăn</b> và <b>khẩu phần ăn</b>.`,
          ans: `<ul><li><b>Tiêu chuẩn ăn:</b> lượng chất dinh dưỡng, năng lượng vật nuôi cần trong một ngày đêm.</li><li><b>Khẩu phần ăn:</b> cụ thể hóa tiêu chuẩn ăn bằng <b>loại thức ăn và khối lượng</b> mỗi loại.</li></ul>`,
          rub: [['Nêu đúng tiêu chuẩn ăn', 0.25], ['Nêu đúng khẩu phần ăn', 0.25]] },
        { k: 'b', text: `Dùng phương pháp <b>hình vuông Pearson</b> (hoặc lập hệ phương trình) tính khối lượng ngô và thức ăn đậm đặc cần dùng.`,
          ans: `<ul><li>Phần ngô = 40 − 16 = <b>24</b>; phần đậm đặc = 16 − 10 = <b>6</b>; tổng 30 phần.</li><li>Ngô = 500 × 24 : 30 = <b>400 kg</b>; đậm đặc = 500 × 6 : 30 = <b>100 kg</b>.</li><li>Kiểm tra: (400 × 10% + 100 × 40%) : 500 = 16%.</li></ul>`,
          rub: [['Tính đúng số phần của mỗi nguyên liệu (hoặc lập đúng hệ phương trình)', 0.5], ['Tính đúng 400 kg ngô và 100 kg thức ăn đậm đặc', 0.5]] },
        { k: 'c', text: `Trình bày cách <b>ủ chua</b> thân cây ngô và giải thích vì sao thức ăn ủ chua giữ được lâu.`,
          ans: `<ul><li>Quy trình: <b>cắt ngắn</b>, làm héo bớt, <b>trộn muối, cám</b> (hoặc rỉ mật), cho vào hố, túi, <b>nén chặt, bịt kín</b>; ủ khoảng <b>3 tuần</b>.</li><li>Trong điều kiện <b>kị khí</b>, vi khuẩn lactic chuyển đường thành <b>acid lactic</b>, <b>pH giảm</b>, ức chế vi khuẩn gây thối và nấm mốc.</li></ul>`,
          rub: [['Nêu đúng các bước chính (cắt ngắn, trộn, nén chặt, bịt kín, thời gian ủ)', 0.5], ['Giải thích: lên men lactic kị khí, pH giảm ức chế vi sinh vật gây hỏng', 0.5]] },
        { k: 'd', text: `Một số bao cám trong kho bị ẩm mốc. Chủ hộ định phơi khô lại rồi cho ăn. Nhận xét và đề xuất cách bảo quản đúng.`,
          ans: `<ul><li>Không nên: <b>độc tố nấm mốc</b> (aflatoxin) <b>không mất đi khi phơi</b>; phải loại bỏ.</li><li>Bảo quản: sản phẩm khô (nước còn khoảng 10–15%), kho mát, thoáng, kê trên kệ cách nền, cách tường, dùng trước lô nhập trước.</li></ul>`,
          rub: [['Nêu độc tố nấm mốc không mất khi phơi nên phải loại bỏ', 0.25], ['Nêu đúng cách bảo quản (khô, thoáng, kê kệ)', 0.25]] }
      ]
    },
    {
      no: 3, scope: 'Công nghệ 11 · Chương 4 · Bài 14–15',
      text: `<p>Nhiều trâu bò trong xã <b>sốt cao, chảy nhiều dãi, có mụn nước ở miệng và kẽ móng, đi khập khiễng</b>. Vài ngày sau, một số đàn lợn gần đó cũng có biểu hiện tương tự.</p>`,
      parts: [
        { k: 'a', text: `Chẩn đoán bệnh, nêu tác nhân và giải thích vì sao lợn cũng mắc.`,
          ans: `<ul><li>Bệnh <b>lở mồm long móng</b>.</li><li>Tác nhân: <b>virus RNA họ Picornaviridae</b>.</li><li>Bệnh lây cho các loài <b>động vật guốc chẵn</b> (trâu, bò, dê, cừu, lợn) và lây rất nhanh, rộng.</li></ul>`,
          rub: [['Chẩn đoán đúng lở mồm long móng', 0.25], ['Nêu đúng tác nhân virus (RNA, Picornaviridae)', 0.25], ['Giải thích lợn thuộc nhóm guốc chẵn nên mắc được', 0.5]] },
        { k: 'b', text: `Lập kế hoạch xử lí ổ dịch gồm ít nhất năm việc phải làm.`,
          ans: `<ul><li><b>Khai báo</b> ngay cho cơ quan thú y.</li><li><b>Cấm mua bán, vận chuyển</b> gia súc ra vào vùng dịch.</li><li><b>Cách li triệt để</b> con bệnh; vệ sinh, <b>tiêu độc khử trùng</b> chuồng, bãi chăn, phương tiện.</li><li>Gia súc chết hoặc tiêu hủy: <b>chôn sâu giữa hai lớp vôi</b>, xa khu dân cư, nguồn nước.</li><li><b>Tiêm vaccine</b> đúng type cho đàn xung quanh; giết mổ chỉ tại nơi thú y quy định.</li></ul>`,
          rub: [['Khai báo cơ quan thú y', 0.25], ['Cấm mua bán, vận chuyển trong vùng dịch', 0.25], ['Cách li và tiêu độc khử trùng', 0.25], ['Xử lí xác: chôn sâu giữa hai lớp vôi, xa nguồn nước', 0.25], ['Tiêm vaccine theo khuyến cáo thú y', 0.25]] },
        { k: 'c', text: `Một con bê khác sốt cao, khó thở, sưng vùng hầu, niêm mạc tụ huyết từng mảng. Nghi bệnh gì? Vì sao bệnh này dùng được kháng sinh còn bệnh ở ý a thì không?`,
          ans: `<ul><li>Nghi <b>tụ huyết trùng</b> do vi khuẩn <i>Pasteurella multocida</i>.</li><li><b>Kháng sinh tiêu diệt vi khuẩn</b>, dùng theo chỉ định thú y kèm thuốc trợ sức; lở mồm long móng do <b>virus</b>, kháng sinh không có tác dụng, chưa có thuốc đặc trị.</li></ul>`,
          rub: [['Nêu đúng bệnh tụ huyết trùng và tác nhân vi khuẩn', 0.25], ['Giải thích kháng sinh chỉ có tác dụng với vi khuẩn, không diệt virus', 0.5]] },
        { k: 'd', text: `Để phát hiện sớm một <b>virus RNA</b> bằng PCR, cần thực hiện những bước nào?`,
          ans: `<ul><li>Lấy mẫu bệnh phẩm → <b>tách chiết RNA</b> → <b>tổng hợp cDNA</b> (phiên mã ngược) → <b>PCR</b> khuếch đại → <b>điện di</b> đọc kết quả.</li><li>Phải tổng hợp cDNA vì PCR thông thường nhân bản trên khuôn DNA.</li></ul>`,
          rub: [['Nêu đủ các bước theo thứ tự', 0.25], ['Giải thích vì sao cần tổng hợp cDNA', 0.25]] }
      ]
    },
    {
      no: 4, scope: 'Công nghệ 11 · Chương 5–6 · Bài 18, 20, 22',
      text: `<p>Một gia đình dự định mở trại <b>200 lợn thịt</b> theo tiêu chuẩn VietGAP trên khu đất cạnh đường liên xã. Chuồng được dội rửa hằng ngày nên chất thải chủ yếu ở dạng lỏng. Một trại bò sữa lân cận muốn tự chế biến sữa.</p>`,
      parts: [
        { k: 'a', text: `Nêu yêu cầu của VietGAP chăn nuôi về: khoảng cách đến khu dân cư, đường giao thông; thời gian lưu hồ sơ; tần suất kiểm tra nội bộ.`,
          ans: `<ul><li>Cách khu dân cư, đường giao thông <b>tối thiểu 100 m</b>.</li><li>Lưu hồ sơ <b>ít nhất 12 tháng</b>.</li><li>Kiểm tra nội bộ <b>ít nhất 1 lần/năm</b>.</li></ul>`,
          rub: [['Khoảng cách tối thiểu 100 m', 0.25], ['Lưu hồ sơ ít nhất 12 tháng', 0.25], ['Kiểm tra nội bộ ít nhất 1 lần/năm', 0.25]] },
        { k: 'b', text: `Chọn biện pháp xử lí chất thải phù hợp, nêu nguyên lí và sản phẩm thu được. Vì sao nước ra khỏi công trình xử lí vẫn chưa được xả thẳng ra ao hồ?`,
          ans: `<ul><li>Chọn <b>bể biogas kết hợp hồ sinh học</b>.</li><li>Nguyên lí: vi sinh vật <b>phân hủy kị khí</b> chất hữu cơ, tạo <b>khí sinh học</b> (đun nấu, phát điện); bã, nước làm phân, tưới cây.</li><li>Nước sau biogas vẫn <b>giàu dinh dưỡng và còn mầm bệnh</b> nên cần xử lí tiếp ở hồ sinh học.</li></ul>`,
          rub: [['Chọn bể biogas (kết hợp hồ sinh học)', 0.25], ['Nêu nguyên lí phân hủy kị khí và sản phẩm khí sinh học, phân bón', 0.5], ['Giải thích nước sau biogas còn dinh dưỡng, mầm bệnh', 0.25]] },
        { k: 'c', text: `Phân biệt <b>sữa thanh trùng</b> và <b>sữa tiệt trùng</b> về nhiệt độ xử lí và cách bảo quản.`,
          ans: `<ul><li><b>Thanh trùng:</b> khoảng <b>70–75 °C</b> trong thời gian ngắn; chưa diệt hết vi sinh vật nên <b>phải giữ lạnh</b>, dùng trong thời gian ngắn.</li><li><b>Tiệt trùng:</b> khoảng <b>125–140 °C</b> trong vài giây; bảo quản được ở nhiệt độ thường nhiều tháng khi bao bì kín.</li></ul>`,
          rub: [['Nhiệt độ thanh trùng đúng', 0.25], ['Nhiệt độ tiệt trùng đúng', 0.25], ['Cách bảo quản đúng cho cả hai', 0.25]] }
      ]
    },
    {
      no: 5, scope: 'Công nghệ 12 · Chương 1–3 · Bài 2, 4–7',
      text: `<p>Một chủ rừng trồng <b>3 ha</b> keo trên đất dốc với khoảng cách <b>cây cách cây 2 m, hàng cách hàng 2,5 m</b>. Sau 25 ngày kiểm tra, còn <b>4 920 cây sống</b>. Phía trên đồi là một khoảnh rừng phòng hộ đầu nguồn.</p>`,
      parts: [
        { k: 'a', text: `Tính số cây đã trồng và tỉ lệ sống. Có cần trồng dặm không? Nếu có, cần bao nhiêu cây để đủ mật độ ban đầu?`,
          ans: `<ul><li>Mỗi cây chiếm 2 × 2,5 = 5 m<sup>2</sup>; số cây = 30 000 : 5 = <b>6 000 cây</b>.</li><li>Tỉ lệ sống = 4 920 : 6 000 = <b>82%</b>.</li><li>Dưới <b>85%</b> nên <b>phải trồng dặm</b>.</li><li>Số cây dặm = 6 000 − 4 920 = <b>1 080 cây</b>.</li></ul>`,
          rub: [['Tính đúng số cây trồng 6 000', 0.5], ['Tính đúng tỉ lệ sống 82%', 0.25], ['Kết luận trồng dặm vì dưới 85%', 0.25], ['Tính đúng số cây dặm 1 080', 0.25]] },
        { k: 'b', text: `Rừng keo đang ở giai đoạn non cần được chăm sóc thế nào? Vì sao rừng trồng lấy <b>gỗ nguyên liệu giấy</b> được khai thác sớm hơn rừng lấy <b>gỗ xẻ</b>?`,
          ans: `<ul><li>Giai đoạn non: cây lớn mạnh nhưng sức chống chịu yếu: <b>làm cỏ</b> (trong khoảng 3 năm đầu), xới vun, <b>bón phân</b>, phòng trừ sâu bệnh, chống cháy, chống gia súc phá.</li><li>Tuổi khai thác theo <b>mục đích sử dụng</b>: gỗ giấy chỉ cần khối lượng gỗ nhỏ, thu khi sinh khối đạt yêu cầu; gỗ xẻ cần thân <b>đường kính lớn</b>, phải nuôi lâu hơn.</li></ul>`,
          rub: [['Nêu đúng ít nhất ba việc chăm sóc giai đoạn non', 0.5], ['Giải thích tuổi khai thác theo mục đích sử dụng gỗ', 0.5]] },
        { k: 'c', text: `Phân biệt khai thác <b>trắng</b>, khai thác <b>dần</b> và khai thác <b>chọn</b>. Nên áp dụng phương thức nào cho rừng phòng hộ trên đất dốc (nếu được phép khai thác)? Giải thích.`,
          ans: `<ul><li><b>Trắng:</b> chặt toàn bộ trong một lần rồi trồng lại.</li><li><b>Dần:</b> chặt hết cây qua <b>nhiều đợt</b>, tận dụng tái sinh tự nhiên.</li><li><b>Chọn:</b> chỉ chặt cây thành thục, cây cần loại bỏ, <b>luôn giữ lại rừng</b>.</li><li>Chọn <b>khai thác chọn</b>: khai thác trắng làm mất tán đột ngột, gây <b>xói mòn, lũ quét</b> trên đất dốc, mất chức năng phòng hộ.</li></ul>`,
          rub: [['Phân biệt đúng ba phương thức', 0.5], ['Chọn khai thác chọn cho rừng phòng hộ', 0.25], ['Giải thích nguy cơ xói mòn, lũ quét, mất chức năng phòng hộ', 0.5]] },
        { k: 'd', text: `Nêu hai nguyên nhân chủ yếu làm suy thoái tài nguyên rừng và một biện pháp khắc phục cho mỗi nguyên nhân.`,
          ans: `<ul><li>Ví dụ: <b>khai thác bừa bãi</b> → quản lí, khai thác đúng pháp luật, trồng lại rừng; <b>cháy rừng</b> → phòng cháy, cấm đốt nương tùy tiện, lực lượng trực.</li><li>Chấp nhận: chăn thả tự do, phá rừng trồng cây khác, kèm biện pháp phù hợp.</li></ul>`,
          rub: [['Nguyên nhân thứ nhất và biện pháp đúng', 0.25], ['Nguyên nhân thứ hai và biện pháp đúng', 0.25]] }
      ]
    },
    {
      no: 6, scope: 'Công nghệ 12 · Chương 5, 7–9 · Bài 10–12, 16, 19, 24',
      text: `<p>Một lồng cá rô phi trên hồ chứa thả <b>4 000 con</b>, trung bình <b>50 g/con</b>. Sau 7 tháng còn <b>3 600 con</b>, trung bình <b>1,1 kg/con</b>; cả vụ dùng <b>5 640 kg</b> thức ăn viên.</p>`,
      parts: [
        { k: 'a', text: `Tháng đầu cho ăn bằng <b>6% khối lượng đàn</b> mỗi ngày, chia 2 bữa. Tính lượng thức ăn mỗi ngày và mỗi bữa lúc mới thả.`,
          ans: `<ul><li>Khối lượng đàn: 4 000 × 0,05 = <b>200 kg</b>.</li><li>Mỗi ngày: 6% × 200 = <b>12 kg</b>; mỗi bữa: <b>6 kg</b>.</li></ul>`,
          rub: [['Tính đúng khối lượng đàn 200 kg', 0.25], ['Tính đúng 12 kg mỗi ngày', 0.25], ['Tính đúng 6 kg mỗi bữa', 0.25]] },
        { k: 'b', text: `Tính tỉ lệ sống, khối lượng cá tăng thêm và <b>FCR</b> cả vụ. Nhận xét so với vụ trước có FCR = 1,8.`,
          ans: `<ul><li>Tỉ lệ sống: 3 600 : 4 000 = <b>90%</b>.</li><li>Khối lượng thu: 3 600 × 1,1 = 3 960 kg; tăng thêm: 3 960 − 200 = <b>3 760 kg</b>.</li><li>FCR = 5 640 : 3 760 = <b>1,5</b>.</li><li>Thấp hơn 1,8: dùng thức ăn hiệu quả hơn, chi phí và chất thải ít hơn.</li></ul>`,
          rub: [['Tính đúng tỉ lệ sống 90%', 0.25], ['Tính đúng khối lượng tăng thêm 3 760 kg', 0.5], ['Tính đúng FCR = 1,5', 0.25], ['Nhận xét đúng so với FCR 1,8', 0.25]] },
        { k: 'c', text: `Giữa mùa hè, một số cá da sẫm, bơi tách đàn, <b>mắt lồi</b>, bơi xoay tròn. Nêu bệnh nghi ngờ, tác nhân và cách xử lí.`,
          ans: `<ul><li><b>Bệnh lồi mắt</b> (xuất huyết) do liên cầu khuẩn <b><i>Streptococcus agalactiae</i></b> (Gram dương).</li><li>Xử lí: loại cá chết, gửi mẫu xét nghiệm, khử trùng nước; <b>trộn thuốc diệt khuẩn được phép vào thức ăn 5–7 ngày</b>, bổ sung vitamin C; sau đó bổ sung chế phẩm vi sinh; ngừng thuốc đủ thời gian trước khi bán.</li></ul>`,
          rub: [['Nêu đúng bệnh và tác nhân', 0.5], ['Xử lí đúng: khử trùng, trộn thuốc diệt khuẩn đúng thời gian, vitamin hoặc chế phẩm vi sinh', 0.5]] },
        { k: 'd', text: `Ao tôm bên cạnh có <b>pH 9</b> vào buổi chiều nắng và NH<sub>3</sub> tăng cao. Giải thích, nêu biện pháp xử lí và vai trò của vi khuẩn <i>Nitrosomonas</i>, <i>Nitrobacter</i>.`,
          ans: `<ul><li>pH và nhiệt độ cao làm cân bằng NH<sub>4</sub><sup>+</sup> ⇌ NH<sub>3</sub> + H<sup>+</sup> chuyển sang <b>NH<sub>3</sub> (độc)</b>.</li><li>Biện pháp: giảm cho ăn, thay một phần nước, tăng quạt nước, kiểm soát tảo, dùng chế phẩm vi sinh.</li><li><i>Nitrosomonas</i> chuyển NH<sub>3</sub> thành <b>NO<sub>2</sub><sup>−</sup></b>; <i>Nitrobacter</i> chuyển NO<sub>2</sub><sup>−</sup> thành <b>NO<sub>3</sub><sup>−</sup></b> ít độc.</li></ul>`,
          rub: [['Giải thích đúng NH₃ tăng khi pH, nhiệt độ cao', 0.25], ['Nêu biện pháp xử lí hợp lí', 0.25], ['Nêu đúng vai trò của cả hai vi khuẩn', 0.5]] }
      ]
    }
  ]
});
