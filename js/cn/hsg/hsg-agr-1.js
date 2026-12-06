/* Bộ luyện tập HSG Công nghệ · định hướng Nông nghiệp · TỰ SOẠN (không phải đề thi chính thức).
   Phạm vi: Công nghệ 10 · Công nghệ trồng trọt (Chương 1–8). Số liệu tính toán trong đề là số giả định để luyện tập.
   Biểu điểm: tổng bằng 20; mọi mục là bội số của 0,25 để cộng số thực không lệch. */
CN.hsg({
  id: 'hsg-agr-1', track: 'agr', title: 'Đề luyện thử số 1 · Công nghệ 10', scope: 'Công nghệ 10 · Công nghệ trồng trọt (Chương 1–8)', time: 120, total: 20,
  qs: [
    {
      no: 1, scope: 'Công nghệ 10 · Chương 1 · Bài 1–2',
      text: `<p>Ở Bình Thuận, nhiều nhà vườn <b>thắp đèn ban đêm</b> cho thanh long để cây ra hoa, kết quả trái vụ. Trong khi đó, người trồng cúc ở Đà Lạt cũng thắp đèn ban đêm nhưng nhằm <b>kìm hãm</b> cây ra hoa để cành dài hơn.</p>`,
      parts: [
        { k: 'a', text: `Xếp cây <b>thanh long</b> và cây <b>ngô</b> vào các nhóm theo ba căn cứ phân loại cây trồng: nguồn gốc, đặc tính sinh vật học (chu kì sống) và mục đích sử dụng. Vì sao một cây có thể thuộc nhiều nhóm?`,
          ans: `<ul><li><b>Thanh long:</b> nguồn gốc cây <b>nhiệt đới</b>; chu kì sống <b>lâu năm</b>; mục đích <b>ăn quả</b>.</li><li><b>Ngô:</b> nguồn gốc nhiệt đới; <b>hằng năm</b>, thân thảo, một lá mầm; mục đích <b>lương thực</b> và thức ăn chăn nuôi.</li><li>Một cây thuộc nhiều nhóm vì mỗi cách phân loại dựa trên <b>một căn cứ khác nhau</b>, và một loài có thể được dùng cho <b>nhiều mục đích</b>.</li></ul>`,
          rub: [['Xếp đúng thanh long: cây nhiệt đới, lâu năm, ăn quả', 0.5], ['Xếp đúng ngô: hằng năm, lương thực (và thức ăn chăn nuôi)', 0.5], ['Giải thích: mỗi căn cứ phân loại khác nhau nên một cây thuộc nhiều nhóm', 0.25]] },
        { k: 'b', text: `Giải thích vì sao cùng là thắp đèn ban đêm nhưng thanh long <b>ra hoa</b> còn hoa cúc lại <b>chậm ra hoa</b>.`,
          ans: `<ul><li>Cả hai phụ thuộc <b>độ dài chiếu sáng</b> (quang chu kì). Thắp đèn ban đêm làm <b>đêm dài bị ngắt thành đêm ngắn</b>.</li><li><b>Thanh long</b> là cây <b>ngày dài</b> (ra hoa khi đêm đủ ngắn) nên đèn kích thích ra hoa trái vụ.</li><li><b>Cúc</b> là cây <b>ngày ngắn</b> (ra hoa khi đêm đủ dài) nên đèn <b>hãm ra hoa</b>, cây tiếp tục vươn cao, cho cành dài.</li></ul>`,
          rub: [['Nêu đúng yếu tố tác động: độ dài chiếu sáng (đèn làm đêm ngắn lại)', 0.5], ['Giải thích đúng thanh long là cây ngày dài, cúc là cây ngày ngắn và hệ quả', 0.5]] },
        { k: 'c', text: `Ngoài ánh sáng, nhà vườn cần quản lí những yếu tố nào khi ép thanh long ra hoa trái vụ? Chọn hai yếu tố, nêu rõ cách quản lí.`,
          ans: `<ul><li><b>Nước, độ ẩm:</b> tưới đủ khi cây ra hoa, nuôi quả; tránh úng gốc trong mùa mưa.</li><li><b>Dinh dưỡng:</b> bón cân đối N, P, K và phân hữu cơ trước và sau khi chong đèn để cây đủ sức nuôi quả.</li><li><b>Kĩ thuật canh tác:</b> tỉa cành, chọn cành đủ tuổi, phòng trừ sâu bệnh.</li><li>Chấp nhận <b>nhiệt độ, đất, giống</b> nếu nêu cách quản lí hợp lí.</li></ul>`,
          rub: [['Nêu đúng hai yếu tố cần quản lí (ngoài ánh sáng)', 0.25], ['Nêu cách quản lí hợp lí cho cả hai yếu tố', 0.5]] }
      ]
    },
    {
      no: 2, scope: 'Công nghệ 10 · Chương 2 · Bài 3–4',
      text: `<p>Một ruộng lúa vùng ven biển có kết quả phân tích: tổng muối tan <b>4,0‰</b>, <b>pH = 5,8</b>. Gần đây lúa sinh trưởng kém, lá cháy mép, năng suất giảm.</p>`,
      parts: [
        { k: 'a', text: `Xếp loại đất trên theo <b>độ mặn</b> và <b>độ chua</b>; nêu rõ ngưỡng dùng để kết luận.`,
          ans: `<ul><li>Tổng muối tan 4,0‰ <b>lớn hơn 2,56‰</b> nên là <b>đất mặn</b>.</li><li>pH 5,8 <b>nhỏ hơn 6,6</b> nên là <b>đất chua</b> (khoảng trung tính là 6,6–7,5).</li></ul>`,
          rub: [['Kết luận đất mặn, nêu ngưỡng 2,56‰', 0.5], ['Kết luận đất chua, nêu ngưỡng pH 6,6 (hoặc khoảng trung tính 6,6–7,5)', 0.5]] },
        { k: 'b', text: `Đề xuất ba biện pháp cải tạo đất mặn cho ruộng này. Giải thích cơ chế của việc <b>bón vôi</b> và cho biết vì sao <b>không nên cày lật, phơi ải</b>.`,
          ans: `<ul><li>Biện pháp: <b>đắp đê ngăn mặn, xây dựng kênh mương</b> tưới tiêu để rửa mặn; bón <b>phân hữu cơ</b> và <b>vôi</b>; <b>cày không lật</b>, tránh để mặn bốc lên; trồng cây, giống chịu mặn.</li><li>Cơ chế bón vôi: ion <b>Ca<sup>2+</sup> đẩy Na<sup>+</sup></b> khỏi keo đất ra dung dịch, sau đó <b>rửa trôi Na<sup>+</sup></b> bằng nước ngọt.</li><li>Không cày lật, phơi ải vì lớp đất sâu giàu muối bị đưa lên mặt, nước bốc hơi kéo muối theo mao quản lên tầng mặt.</li></ul>`,
          rub: [['Nêu đúng ba biện pháp cải tạo (mỗi biện pháp 0,25)', 0.75], ['Giải thích: Ca²⁺ đẩy Na⁺ khỏi keo đất rồi rửa trôi', 0.5], ['Giải thích vì sao không cày lật, phơi ải (đưa muối lên tầng mặt)', 0.25]] },
        { k: 'c', text: `Vì sao ở đa số đất trồng, đạm dạng <b>nitrate</b> (NO<sub>3</sub><sup>−</sup>) dễ bị rửa trôi hơn đạm dạng <b>ammonium</b> (NH<sub>4</sub><sup>+</sup>)?`,
          ans: `<ul><li>Đa số keo đất mang <b>điện âm</b> nên <b>hấp phụ được cation NH<sub>4</sub><sup>+</sup></b> trên bề mặt keo.</li><li>Anion NO<sub>3</sub><sup>−</sup> cùng dấu điện với keo nên <b>không được giữ lại</b>, nằm trong dung dịch đất và trôi theo nước.</li></ul>`,
          rub: [['Nêu keo đất mang điện âm giữ được NH₄⁺', 0.25], ['Nêu NO₃⁻ không được keo giữ nên dễ rửa trôi', 0.25]] }
      ]
    },
    {
      no: 3, scope: 'Công nghệ 10 · Chương 3 · Bài 7–8',
      text: `<p>Một hộ trồng lúa cần bón cho 1 ha: <b>92 kg N</b>, <b>64 kg P<sub>2</sub>O<sub>5</sub></b> và <b>60 kg K<sub>2</sub>O</b>. Trên thị trường có: urea (46% N), superphosphate (16% P<sub>2</sub>O<sub>5</sub>), kali chloride KCl (60% K<sub>2</sub>O). Kế hoạch: <b>bón lót</b> toàn bộ lân, 30% đạm, 40% kali; phần còn lại <b>bón thúc</b>.</p>`,
      parts: [
        { k: 'a', text: `Tính khối lượng mỗi loại phân cần mua cho 1 ha.`,
          ans: `<ul><li>Urea: 92 : 0,46 = <b>200 kg</b>.</li><li>Superphosphate: 64 : 0,16 = <b>400 kg</b>.</li><li>KCl: 60 : 0,60 = <b>100 kg</b>.</li></ul>`,
          rub: [['Tính đúng urea 200 kg', 0.5], ['Tính đúng superphosphate 400 kg', 0.5], ['Tính đúng KCl 100 kg', 0.5]] },
        { k: 'b', text: `Tính lượng từng loại phân dùng khi bón lót và khi bón thúc. Giải thích vì sao <b>lân</b> được bón lót toàn bộ còn <b>đạm, kali</b> được chia ra bón thúc.`,
          ans: `<ul><li><b>Bón lót:</b> superphosphate 400 kg; urea 30% × 200 = <b>60 kg</b>; KCl 40% × 100 = <b>40 kg</b>.</li><li><b>Bón thúc:</b> urea 200 − 60 = <b>140 kg</b>; KCl 100 − 40 = <b>60 kg</b>.</li><li>Lân <b>ít tan, phân giải chậm</b>, cần thời gian cho cây sử dụng và cần cho rễ phát triển sớm nên bón lót.</li><li>Đạm, kali <b>tan nhanh</b>, dễ rửa trôi (đạm còn bay hơi), cây cần nhiều ở các giai đoạn sinh trưởng sau nên chia ra bón thúc.</li></ul>`,
          rub: [['Tính đúng lượng bón lót: 400 kg lân, 60 kg urea, 40 kg KCl', 0.25], ['Tính đúng lượng bón thúc: 140 kg urea, 60 kg KCl', 0.25], ['Giải thích lân ít tan, chậm tiêu nên bón lót', 0.25], ['Giải thích đạm, kali dễ tan, dễ mất, cây cần theo giai đoạn nên bón thúc', 0.5]] },
        { k: 'c', text: `Người nhà định trộn <b>đạm ammonium sulfate</b> với <b>vôi</b> để bón một lần cho tiện. Nêu hậu quả, viết phương trình ion minh họa.`,
          ans: `<ul><li>Mất đạm: môi trường kiềm của vôi làm NH<sub>4</sub><sup>+</sup> chuyển thành khí NH<sub>3</sub> bay đi.</li><li>Phương trình: NH<sub>4</sub><sup>+</sup> + OH<sup>−</sup> → NH<sub>3</sub>↑ + H<sub>2</sub>O.</li><li>Khắc phục: bón vôi riêng, cách thời điểm bón đạm.</li></ul>`,
          rub: [['Nêu hậu quả mất đạm do khí NH₃ bay đi', 0.25], ['Viết đúng phương trình NH₄⁺ + OH⁻ → NH₃ + H₂O', 0.25], ['Đề xuất bón riêng, cách thời điểm', 0.25]] }
      ]
    },
    {
      no: 4, scope: 'Công nghệ 10 · Chương 4 · Bài 11–13',
      text: `<p>Một nông dân thu được vụ ngô lai F<sub>1</sub> rất đồng đều, năng suất cao nên <b>giữ lại hạt</b> để gieo vụ sau. Vụ sau cây cao thấp không đều, bắp nhỏ, năng suất giảm rõ.</p>`,
      parts: [
        { k: 'a', text: `Giải thích hiện tượng trên và đưa ra lời khuyên cho người nông dân.`,
          ans: `<ul><li>F<sub>1</sub> mang nhiều cặp gene <b>dị hợp</b> nên có <b>ưu thế lai</b>.</li><li>Dùng hạt F<sub>1</sub> làm giống, đời sau (F<sub>2</sub>) <b>phân li</b>, tỉ lệ dị hợp giảm, cây không đồng đều, ưu thế lai giảm.</li><li>Lời khuyên: <b>mua hạt lai F<sub>1</sub> mới</b> cho mỗi vụ từ cơ sở sản xuất giống có uy tín.</li></ul>`,
          rub: [['Nêu F₁ dị hợp, có ưu thế lai', 0.25], ['Giải thích đời sau phân li, không đồng đều, ưu thế lai giảm', 0.5], ['Khuyên mua hạt lai F₁ mới cho vụ sau', 0.25]] },
        { k: 'b', text: `Viết sơ đồ hệ thống sản xuất hạt giống theo cấp, cho biết cấp giống nào được đưa ra <b>sản xuất đại trà</b>.`,
          ans: `<ul><li>Hạt giống <b>tác giả → siêu nguyên chủng → nguyên chủng → xác nhận</b>.</li><li>Hạt giống <b>xác nhận</b> được đưa ra sản xuất đại trà.</li></ul>`,
          rub: [['Viết đúng thứ tự bốn cấp', 0.5], ['Nêu đúng cấp xác nhận dùng cho sản xuất đại trà', 0.25]] },
        { k: 'c', text: `Một công ty cần hàng vạn cây chuối giống <b>sạch bệnh, đồng đều</b> trong thời gian ngắn. Chọn phương pháp nhân giống phù hợp và nêu cơ sở khoa học.`,
          ans: `<ul><li>Chọn <b>nuôi cấy mô tế bào</b>: nhân nhanh số lượng lớn, cây đồng đều, sạch bệnh, giữ nguyên đặc tính cây mẹ.</li><li>Cơ sở: <b>tính toàn năng</b> của tế bào thực vật (một tế bào, mô có thể phát triển thành cây hoàn chỉnh trong môi trường thích hợp).</li></ul>`,
          rub: [['Chọn nuôi cấy mô và nêu ưu điểm phù hợp yêu cầu', 0.5], ['Nêu cơ sở: tính toàn năng của tế bào', 0.25]] }
      ]
    },
    {
      no: 5, scope: 'Công nghệ 10 · Chương 5 · Bài 16–18',
      text: `<p>Trong một xã: cánh đồng lúa xuất hiện từng đám <b>cháy khô</b>, dưới gốc có rất nhiều côn trùng nhỏ màu nâu; vườn cam có cây lá vàng loang lổ, gân xanh, quả nhỏ, lệch, rụng sớm.</p>`,
      parts: [
        { k: 'a', text: `Chẩn đoán đối tượng gây hại trên lúa; nêu kiểu biến thái và giai đoạn gây hại. Vì sao cần phòng trừ đối tượng này ngay cả khi mật độ chưa gây cháy?`,
          ans: `<ul><li>Đối tượng: <b>rầy nâu</b> (<i>Nilaparvata lugens</i>) gây hiện tượng <b>cháy rầy</b>.</li><li><b>Biến thái không hoàn toàn</b>; cả <b>rầy non và rầy trưởng thành</b> đều chích hút nhựa.</li><li>Rầy nâu còn là <b>môi giới truyền virus</b> gây bệnh vàng lùn, lùn xoắn lá.</li></ul>`,
          rub: [['Chẩn đoán đúng rầy nâu (cháy rầy)', 0.25], ['Nêu biến thái không hoàn toàn, cả rầy non và trưởng thành gây hại', 0.5], ['Nêu vai trò môi giới truyền virus', 0.25]] },
        { k: 'b', text: `Bệnh trên cam nhiều khả năng là bệnh gì? Nêu tác nhân, đường lây chính và ba biện pháp quản lí.`,
          ans: `<ul><li>Bệnh <b>vàng lá gân xanh (greening)</b>.</li><li>Tác nhân: <b>vi khuẩn</b> <i>Candidatus Liberibacter asiaticus</i>; lây qua <b>rầy chổng cánh</b> và <b>cây giống nhiễm bệnh</b> (chiết, ghép).</li><li>Quản lí: trồng <b>giống sạch bệnh</b>; <b>phòng trừ rầy chổng cánh</b>; <b>phát hiện, loại bỏ cây bệnh</b>; chăm sóc cây khỏe. Bệnh hiện chưa có thuốc chữa.</li></ul>`,
          rub: [['Nêu đúng bệnh greening, tác nhân vi khuẩn', 0.25], ['Nêu đúng đường lây: rầy chổng cánh, cây giống bệnh', 0.5], ['Nêu đủ ba biện pháp quản lí đúng', 0.5]] },
        { k: 'c', text: `Xây dựng phương án <b>quản lí tổng hợp (IPM)</b> cho rầy nâu: nêu ít nhất một biện pháp thuộc mỗi nhóm canh tác, sinh học, hóa học; cho biết mục tiêu của IPM và yêu cầu khi buộc phải phun thuốc.`,
          ans: `<ul><li><b>Canh tác:</b> vệ sinh đồng ruộng, gieo sạ đúng lịch, mật độ vừa phải, bón phân cân đối (không thừa đạm), luân canh.</li><li><b>Sinh học:</b> bảo vệ thiên địch (nhện, bọ rùa, ong kí sinh), dùng nấm xanh <i>Metarhizium</i>, nấm bạch cương; có thể thêm bẫy đèn (cơ giới, vật lí).</li><li><b>Hóa học:</b> chỉ khi mật độ vượt ngưỡng; tuân thủ <b>4 đúng</b> (đúng thuốc, đúng liều lượng và nồng độ, đúng lúc, đúng cách) và <b>thời gian cách li</b>.</li><li>Mục tiêu IPM: giữ sâu bệnh <b>dưới ngưỡng thiệt hại kinh tế</b>, không nhằm diệt sạch.</li></ul>`,
          rub: [['Biện pháp canh tác đúng', 0.25], ['Biện pháp sinh học đúng', 0.25], ['Biện pháp hóa học kèm nguyên tắc 4 đúng và thời gian cách li', 0.5], ['Nêu mục tiêu giữ dưới ngưỡng thiệt hại kinh tế', 0.25]] },
        { k: 'd', text: `So sánh chế phẩm <b>vi khuẩn</b> (Bt) và chế phẩm <b>virus</b> trừ sâu về cách sản xuất. Vì sao sau khi phun, sâu không chết ngay?`,
          ans: `<ul><li>Bt: vi khuẩn được <b>lên men trong môi trường nhân tạo</b>.</li><li>Virus: chỉ nhân lên trong <b>tế bào sống</b> nên phải <b>nuôi sâu vật chủ</b>, gây nhiễm rồi thu dịch virus.</li><li>Sâu không chết ngay vì vi sinh vật cần thời gian xâm nhập, sinh độc tố hoặc nhân lên; sâu thường ngừng ăn trước, chết sau vài ngày.</li></ul>`,
          rub: [['Nêu đúng cách sản xuất chế phẩm vi khuẩn và virus (virus cần vật chủ sống)', 0.25], ['Giải thích sâu chết sau vài ngày do vi sinh vật cần thời gian gây bệnh', 0.25]] }
      ]
    },
    {
      no: 6, scope: 'Công nghệ 10 · Chương 6–8 · Bài 20, 24–28',
      text: `<p>Một hợp tác xã ở ngoại thành có nhà màng trồng xà lách <b>thủy canh hồi lưu</b>, đồng thời còn khoảng vài tấn <b>rơm rạ</b> sau mỗi vụ lúa và một kho chứa chuối xuất khẩu.</p>`,
      parts: [
        { k: 'a', text: `Phân biệt <b>thủy canh</b> và <b>khí canh</b>. Trong hệ hồi lưu, người trồng đo thấy <b>EC của dung dịch tăng dần</b> trong ngày nóng: điều đó cho biết gì và cần xử lí thế nào?`,
          ans: `<ul><li><b>Thủy canh:</b> rễ ngâm trong <b>dung dịch dinh dưỡng</b>. <b>Khí canh:</b> rễ ở trong <b>không khí</b>, được phun sương dung dịch dinh dưỡng.</li><li>EC tăng: cây <b>hút nước nhanh hơn</b> hút muối, dung dịch bị cô đặc.</li><li>Xử lí: <b>bổ sung nước sạch</b> đưa EC về mức phù hợp, theo dõi thêm pH (khoảng 5,5–6,5), che mát dung dịch.</li></ul>`,
          rub: [['Phân biệt đúng thủy canh và khí canh', 0.5], ['Giải thích EC tăng do cây hút nước nhanh hơn hút dinh dưỡng', 0.5], ['Xử lí đúng: bổ sung nước, theo dõi pH', 0.25]] },
        { k: 'b', text: `Thiết kế hệ thống <b>IoT</b> điều khiển tưới cho nhà màng theo <b>ba tầng</b>, kèm một ví dụ ngưỡng điều khiển.`,
          ans: `<ul><li><b>Tầng cảm biến:</b> nhiệt độ, độ ẩm, ánh sáng, EC, pH.</li><li><b>Tầng truyền dữ liệu:</b> Wi-Fi, LoRa hoặc 4G gửi dữ liệu về máy chủ.</li><li><b>Tầng xử lí, điều khiển:</b> máy chủ, ứng dụng so với ngưỡng rồi ra lệnh bơm, quạt, rèm.</li><li>Ví dụ ngưỡng: nhiệt độ trong nhà màng trên 32 °C thì bật quạt và phun sương; ngưỡng cụ thể tùy cây.</li></ul>`,
          rub: [['Tầng cảm biến đúng', 0.25], ['Tầng truyền dữ liệu đúng', 0.25], ['Tầng xử lí, điều khiển đúng', 0.5], ['Có ví dụ ngưỡng điều khiển hợp lí', 0.25]] },
        { k: 'c', text: `Vì sao không nên đốt rơm rạ ngoài đồng? Đề xuất hai cách tận dụng và nêu rõ thời điểm thu hoạch nếu chọn trồng <b>nấm rơm</b>.`,
          ans: `<ul><li>Đốt rơm gây <b>khói bụi, khí CO<sub>2</sub>, CO</b>, ảnh hưởng sức khỏe, giao thông; mất chất hữu cơ, hại vi sinh vật đất.</li><li>Tận dụng: <b>trồng nấm rơm</b>; <b>ủ phân hữu cơ vi sinh</b>; ủ làm thức ăn cho trâu bò; làm giá thể, che phủ gốc.</li><li>Nấm rơm thu khi quả thể ở <b>giai đoạn hình trứng</b>, chưa xòe mũ.</li></ul>`,
          rub: [['Nêu tác hại của đốt rơm (ít nhất hai)', 0.25], ['Nêu đúng hai cách tận dụng', 0.5], ['Thu nấm ở giai đoạn hình trứng', 0.25]] },
        { k: 'd', text: `Vì sao không nên đưa chuối vào kho lạnh ở nhiệt độ quá thấp? Muốn chuối trong kho chín đồng loạt trước khi bán thì dùng khí nào?`,
          ans: `<ul><li>Chuối là quả nhiệt đới, nhiệt độ quá thấp gây <b>tổn thương lạnh</b> (vỏ thâm, chín không đều, mất chất lượng).</li><li>Ủ với khí <b>ethylene</b> để chín đồng loạt.</li></ul>`,
          rub: [['Giải thích tổn thương lạnh ở quả nhiệt đới', 0.25], ['Nêu đúng khí ethylene', 0.25]] }
      ]
    }
  ]
});
