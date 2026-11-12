/* Bộ luyện tập HSG Công nghệ · định hướng Công nghiệp · TỰ SOẠN (không phải đề thi chính thức).
   Phạm vi: Công nghệ 10 · Thiết kế và Công nghệ (Chương 1–3). Các lớp 11, 12 bổ sung ở đợt sau.
   Biểu điểm: tổng bằng 20; mọi mục là bội số của 0,25 để cộng số thực không lệch. */
CN.hsg({
  id: 'hsg-ind-1', track: 'ind', title: 'Đề luyện thử số 1 · Công nghệ 10', scope: 'Công nghệ 10 · Thiết kế và Công nghệ (Chương 1–3)', time: 120, total: 20,
  qs: [
    {
      no: 1, scope: 'Công nghệ 10 · Chương 1 · Bài 1–2',
      text: `<p>Một nồi cơm điện có bộ phận cảm biến nhiệt: khi cơm chín, nhiệt độ đáy nồi tăng vọt, cảm biến báo cho mạch điều khiển ngắt nguồn nhiệt và chuyển sang chế độ giữ ấm.</p>`,
      parts: [
        { k: 'a', text: `Phân biệt <b>công nghệ</b> với <b>thiết bị (máy móc)</b>. Lấy ví dụ minh họa từ chiếc nồi cơm điện.`,
          ans: `<ul><li><b>Công nghệ</b> là tập hợp giải pháp, quy trình, bí quyết (có thể kèm công cụ, phương tiện) để biến nguồn lực thành sản phẩm, dịch vụ; là <b>cách làm</b>.</li><li><b>Thiết bị, máy móc</b> chỉ là công cụ, phương tiện dùng để thực hiện công nghệ; một thiết bị có thể dùng trong nhiều công nghệ.</li><li>Ví dụ: nồi cơm điện là <b>thiết bị</b>; quy trình nấu cơm (tỉ lệ gạo và nước, nấu rồi giữ ấm) cùng giải pháp điều khiển nhiệt theo cảm biến là phần <b>công nghệ</b>.</li></ul>`,
          rub: [['Nêu đúng: công nghệ là giải pháp, quy trình, bí quyết (cách làm)', 0.5], ['Nêu đúng: thiết bị, máy móc là công cụ, phương tiện thực hiện công nghệ', 0.25], ['Có ví dụ đúng với nồi cơm điện (thiết bị khác công nghệ)', 0.25]] },
        { k: 'b', text: `Phân tích nồi cơm điện như một <b>hệ thống kĩ thuật</b>: chỉ rõ đầu vào, bộ phận xử lí, đầu ra; cho biết đây là hệ thống mạch hở hay mạch kín và vì sao. Nêu một thiết bị trong nhà thuộc loại còn lại.`,
          ans: `<ul><li><b>Đầu vào:</b> điện năng, gạo và nước (vật liệu), lệnh chọn chế độ của người dùng.</li><li><b>Bộ phận xử lí:</b> mâm nhiệt biến điện năng thành nhiệt, nồi nấu, mạch điều khiển.</li><li><b>Đầu ra:</b> cơm chín, cơm giữ ấm (nhiệt năng, vật liệu đã biến đổi).</li><li><b>Mạch kín:</b> có cảm biến nhiệt đưa <b>tín hiệu phản hồi</b> từ đầu ra (nhiệt độ đáy nồi) về mạch điều khiển để tự ngắt, chuyển sang giữ ấm.</li><li>Thiết bị mạch hở: quạt điện chạy một tốc độ cố định, đèn bàn bật tắt bằng công tắc (không có phản hồi).</li></ul>`,
          rub: [['Nêu đúng đầu vào (điện năng, gạo, nước, lệnh người dùng)', 0.5], ['Nêu đúng bộ phận xử lí (mâm nhiệt, nồi, mạch điều khiển)', 0.5], ['Nêu đúng đầu ra (cơm chín, giữ ấm)', 0.25], ['Kết luận mạch kín và giải thích bằng tín hiệu phản hồi từ cảm biến', 0.5], ['Nêu đúng một ví dụ thiết bị mạch hở', 0.25]] }
      ]
    },
    {
      no: 2, scope: 'Công nghệ 10 · Chương 1 · Bài 4–5',
      text: `<p>Một xưởng cơ khí nhỏ cần làm một loạt giá đỡ bằng thép và đang cân nhắc hai công nghệ: <b>(A)</b> gia công cắt gọt trên máy phay vạn năng, thợ điều khiển bằng tay; <b>(B)</b> gia công trên máy <b>CNC</b> theo chương trình lập từ phần mềm CAD/CAM. Máy CNC đắt hơn nhiều nhưng cho độ chính xác cao và ổn định, năng suất cao khi làm số lượng lớn; cần người biết lập trình và vận hành.</p>`,
      parts: [
        { k: 'a', text: `Đánh giá hai công nghệ theo <b>bốn nhóm tiêu chí</b> đánh giá công nghệ. Mỗi nhóm nêu rõ công nghệ nào có lợi thế và vì sao (có thể nêu thêm giả định hợp lí).`,
          ans: `<ul><li><b>Hiệu quả:</b> CNC có năng suất và chất lượng (đồng đều, ít phế phẩm) cao hơn khi làm loạt lớn; máy phay vạn năng chậm hơn, chất lượng phụ thuộc tay nghề.</li><li><b>Độ tin cậy:</b> CNC chính xác và ổn định nhờ chương trình; phay tay dễ sai lệch giữa các chi tiết.</li><li><b>Kinh tế:</b> máy phay vạn năng có chi phí đầu tư thấp hơn; CNC đầu tư lớn, cần thợ có kĩ năng lập trình (chi phí đào tạo), nhưng chi phí trên mỗi chi tiết giảm khi số lượng lớn.</li><li><b>Môi trường:</b> cả hai đều cắt gọt nên có phoi, tiếng ồn, dầu nhớt; CNC ít phế phẩm và tối ưu đường cắt nên ít lãng phí vật liệu, năng lượng hơn.</li></ul>`,
          rub: [['Hiệu quả: so sánh năng suất, chất lượng đúng hướng', 0.5], ['Độ tin cậy: so sánh độ chính xác, ổn định đúng hướng', 0.5], ['Kinh tế: nêu chi phí đầu tư, vận hành hoặc đào tạo và lợi nhuận', 0.5], ['Môi trường: nêu tác động (phoi, tiêu hao, phế phẩm) hợp lí', 0.5]] },
        { k: 'b', text: `Xưởng nên chọn công nghệ nào nếu (i) chỉ cần làm 5 chiếc giá; (ii) cần làm 2000 chiếc mỗi tháng? Giải thích bằng các tiêu chí ở ý a.`,
          ans: `<ul><li>(i) Làm <b>5 chiếc</b>: chọn <b>A</b> (máy phay vạn năng) vì chi phí đầu tư thấp, không cần lập trình; ưu thế về năng suất và độ chính xác của CNC chưa bù được chi phí.</li><li>(ii) Làm <b>2000 chiếc mỗi tháng</b>: chọn <b>B</b> (CNC) vì năng suất cao, chất lượng đồng đều, chi phí trên mỗi chi tiết giảm; khoản đầu tư lớn được chia cho số lượng lớn.</li><li>Ý chính: lựa chọn công nghệ phụ thuộc <b>quy mô sản xuất</b> và phải cân nhắc <b>đồng thời nhiều nhóm tiêu chí</b>; không có công nghệ nào tốt nhất trong mọi hoàn cảnh.</li></ul>`,
          rub: [['Chọn A cho 5 chiếc', 0.25], ['Nêu lí do chi phí đầu tư thấp, không cần lập trình', 0.25], ['Chọn B cho 2000 chiếc, kèm lí do năng suất hoặc chi phí trên mỗi chi tiết', 0.25], ['Kết luận: chọn công nghệ phụ thuộc quy mô và phải cân nhắc nhiều tiêu chí', 0.25]] }
      ]
    },
    {
      no: 3, scope: 'Công nghệ 10 · Chương 2 · Bài 9, 11',
      text: `<p>Một chi tiết hình hộp chữ nhật có <b>chiều dài 60 mm, chiều rộng 40 mm, chiều cao 30 mm</b>. Trên chi tiết khoan một <b>lỗ tròn Ø20 xuyên suốt theo chiều rộng</b> (từ mặt trước ra mặt sau), tâm lỗ nằm chính giữa mặt trước.</p>`,
      parts: [
        { k: 'a', text: `Trình bày ba <b>hình chiếu vuông góc</b> của chi tiết theo phương pháp chiếu góc thứ nhất: nêu vị trí, kích thước bao ngoài và cách thể hiện lỗ (loại nét) trên từng hình chiếu.`,
          ans: `<ul><li><b>Hình chiếu đứng</b> (nhìn từ trước): hình chữ nhật <b>60 × 30</b>; lỗ nhìn thấy là <b>đường tròn Ø20 vẽ nét liền đậm</b>, kèm đường tâm (nét gạch dài chấm mảnh).</li><li><b>Hình chiếu bằng</b> (nhìn từ trên, đặt <b>dưới</b> hình chiếu đứng, thẳng cột): chữ nhật <b>60 × 40</b>; lỗ bị khuất nên là <b>hai đường nét đứt mảnh</b> chạy suốt chiều rộng 40, cách nhau 20 mm, đối xứng qua đường tâm.</li><li><b>Hình chiếu cạnh</b> (nhìn từ trái, đặt <b>bên phải</b> hình chiếu đứng, ngang bằng): chữ nhật <b>40 × 30</b>; lỗ khuất nên là <b>hai đường nét đứt</b> nằm ngang, chạy suốt chiều rộng 40, cách nhau 20 mm.</li><li>Quan hệ kích thước: dài 60 (đứng = bằng), cao 30 (đứng = cạnh), rộng 40 (bằng = cạnh).</li></ul>`,
          rub: [['Hình chiếu đứng 60 × 30, lỗ là đường tròn Ø20 nét liền đậm', 0.5], ['Hình chiếu bằng 60 × 40 đặt dưới hình chiếu đứng, lỗ là hai nét đứt cách nhau 20', 0.5], ['Hình chiếu cạnh 40 × 30 đặt bên phải hình chiếu đứng, lỗ là hai nét đứt nằm ngang', 0.5], ['Nêu đúng quan hệ kích thước giữa các hình chiếu hoặc có đường tâm', 0.5]] },
        { k: 'b', text: `Vẽ <b>hình chiếu trục đo xiên góc cân</b> của chi tiết (mặt trước song song với mặt phẳng xOz). Nêu hệ số biến dạng, tính độ dài các cạnh trên hình vẽ và giải thích vì sao loại hình chiếu này thuận lợi cho chi tiết trên.`,
          ans: `<ul><li><b>Hệ số biến dạng:</b> p = r = 1, q = 0,5; các góc giữa trục: x'O'z' = 90°, x'O'y' = y'O'z' = 135°.</li><li><b>Độ dài cạnh trên hình:</b> theo trục x: 60 × 1 = <b>60 mm</b>; theo trục y: 40 × 0,5 = <b>20 mm</b>; theo trục z: 30 × 1 = <b>30 mm</b>.</li><li><b>Lí do chọn:</b> mặt trước (song song xOz) giữ <b>nguyên hình dạng thật</b> nên lỗ tròn Ø20 ở mặt trước vẫn là <b>hình tròn</b>, vẽ bằng compa nhanh và chính xác; nếu dùng trục đo vuông góc đều thì lỗ thành elip, khó vẽ hơn.</li></ul>`,
          rub: [['Nêu đúng hệ số p = r = 1, q = 0,5 và các góc 90°, 135°, 135°', 0.5], ['Tính đúng độ dài các cạnh trên hình: 60, 20, 30 mm', 0.5], ['Giải thích: mặt trước giữ nguyên hình dạng, lỗ tròn vẽ bằng compa (không phải elip)', 0.5]] }
      ]
    },
    {
      no: 4, scope: 'Công nghệ 10 · Chương 2 · Bài 13–16',
      text: `<p>Để chế tạo một bộ <b>bu lông, đai ốc, vòng đệm</b> lắp hai tấm kim loại với nhau, kĩ sư lập hồ sơ bản vẽ và vẽ trên phần mềm CAD.</p>`,
      parts: [
        { k: 'a', text: `Nêu quy ước vẽ <b>ren ngoài</b> (ren trục): loại nét của đường đỉnh ren, đường chân ren, đường giới hạn ren và vòng chân ren, trên hình chiếu nhìn vuông góc với trục và trên hình chiếu theo hướng trục.`,
          ans: `<ul><li><b>Hình chiếu nhìn vuông góc với trục</b> (hình bên): đường <b>đỉnh ren</b> nét liền đậm; đường <b>chân ren</b> nét liền mảnh; đường <b>giới hạn ren</b> nét liền đậm.</li><li><b>Hình chiếu theo hướng trục</b> (hình tròn): <b>vòng đỉnh ren</b> nét liền đậm; <b>vòng chân ren</b> nét liền mảnh, vẽ <b>hở khoảng 3/4 vòng</b>.</li><li>Ren bị che khuất: tất cả đường vẽ bằng nét đứt mảnh.</li></ul>`,
          rub: [['Hình bên: đỉnh ren và giới hạn ren nét liền đậm, chân ren nét liền mảnh', 0.5], ['Hình tròn: vòng đỉnh ren nét liền đậm, vòng chân ren nét mảnh hở 3/4 vòng', 0.5]] },
        { k: 'b', text: `Phân biệt <b>bản vẽ chi tiết</b> và <b>bản vẽ lắp</b> về đối tượng, mục đích và một nội dung riêng của mỗi loại.`,
          ans: `<ul><li><b>Bản vẽ chi tiết:</b> biểu diễn <b>một chi tiết</b>, dùng để <b>chế tạo và kiểm tra</b> chi tiết đó; có hình biểu diễn, kích thước, <b>yêu cầu kĩ thuật</b> (độ nhám, dung sai…), khung tên.</li><li><b>Bản vẽ lắp:</b> thể hiện hình dạng và vị trí tương quan của <b>một nhóm chi tiết đã ghép</b>, dùng để <b>lắp đặt, điều chỉnh, vận hành, kiểm tra</b> sản phẩm; có hình biểu diễn, kích thước chung và kích thước lắp ghép, <b>bảng kê</b> (tên chi tiết, số lượng, vật liệu), khung tên.</li><li>Nội dung riêng điển hình: bản vẽ lắp có <b>bảng kê</b>; bản vẽ chi tiết có <b>yêu cầu kĩ thuật</b>.</li></ul>`,
          rub: [['Bản vẽ chi tiết: một chi tiết, dùng chế tạo và kiểm tra; có yêu cầu kĩ thuật', 0.5], ['Bản vẽ lắp: nhóm chi tiết đã ghép, dùng lắp đặt, điều chỉnh, kiểm tra; có bảng kê', 0.5]] },
        { k: 'c', text: `Trong AutoCAD, nêu tên hai phím chức năng hay dùng khi vẽ và công dụng của chúng.`,
          ans: `<ul><li><b>F3</b>: bật tắt <b>OSNAP</b> (bắt điểm).</li><li><b>F8</b>: bật tắt <b>ORTHO</b> (vẽ đường thẳng ngang hoặc đứng).</li></ul>`,
          rub: [['Nêu đúng F3 (OSNAP, bắt điểm) và F8 (ORTHO, vẽ ngang hoặc đứng)', 0.5]] }
      ]
    },
    {
      no: 5, scope: 'Công nghệ 10 · Chương 3 · Bài 18–19',
      text: `<p>Câu lạc bộ kĩ thuật của trường nhận nhiệm vụ <b>thiết kế một giá để mũ bảo hiểm</b> đặt ở nhà xe: học sinh thường để mũ bừa bãi, mũ rơi vỡ, chỗ để chật hẹp. Ngân sách của câu lạc bộ khoảng 300 nghìn đồng; xưởng của trường chỉ có dụng cụ cầm tay và máy khoan bàn.</p>`,
      parts: [
        { k: 'a', text: `Trình bày quy trình thiết kế gồm <b>7 bước</b> cho nhiệm vụ trên: nêu đúng tên, thứ tự từng bước và một việc cụ thể phải làm ở bước đó.`,
          ans: `<ol><li><b>Xác định vấn đề:</b> mũ để bừa bãi, dễ rơi vỡ, thiếu chỗ cất; cần một giá để mũ gọn, an toàn.</li><li><b>Tìm hiểu tổng quan:</b> khảo sát các loại giá, móc treo đang dùng; hỏi ý kiến học sinh; tìm kích thước các loại mũ bảo hiểm.</li><li><b>Xác định yêu cầu:</b> chứa được số mũ cần thiết, chịu tải, không có cạnh sắc, giá thành trong 300 nghìn đồng, làm được bằng dụng cụ cầm tay và máy khoan bàn.</li><li><b>Đề xuất, đánh giá, lựa chọn giải pháp:</b> động não nhiều phương án (giá treo tường, giá đứng, giá nhiều tầng); đánh giá theo yêu cầu và nguồn lực; chọn phương án phù hợp nhất.</li><li><b>Xây dựng nguyên mẫu:</b> làm thử một đơn vị bằng vật liệu rẻ (gỗ ép, bìa cứng).</li><li><b>Kiểm chứng giải pháp:</b> treo thử mũ, kiểm tra độ vững, độ tiện, an toàn; chưa đạt thì điều chỉnh rồi thử lại.</li><li><b>Lập hồ sơ kĩ thuật:</b> bản vẽ chi tiết, bản vẽ lắp có bảng kê, thông số, cách chế tạo.</li></ol>`,
          rub: [['Bước 1 và 2: đúng tên, đúng thứ tự, có việc cụ thể gắn với giá để mũ', 0.5], ['Bước 3 và 4: đúng tên, đúng thứ tự, có việc cụ thể (yêu cầu theo ngân sách, xưởng; đề xuất nhiều phương án rồi chọn)', 0.5], ['Bước 5 và 6: đúng tên, đúng thứ tự, có việc cụ thể (nguyên mẫu, thử nghiệm)', 0.5], ['Bước 7 đúng và nêu được tính lặp: kiểm chứng chưa đạt thì điều chỉnh, thử lại', 0.5]] },
        { k: 'b', text: `Nhóm làm xong nguyên mẫu nhưng khi treo ba chiếc mũ thì giá bị nghiêng. Nhóm cần làm gì tiếp theo? Vì sao chưa nên lập hồ sơ kĩ thuật ngay?`,
          ans: `<ul><li>Tìm nguyên nhân (chân đế yếu, vị trí treo lệch tâm, vật liệu mỏng), <b>điều chỉnh giải pháp hoặc nguyên mẫu</b> (gia cố chân đế, đổi vị trí móc, dùng vật liệu dày hơn) rồi <b>thử lại</b>; lặp đến khi đạt yêu cầu.</li><li>Chưa lập hồ sơ vì hồ sơ kĩ thuật là <b>bước cuối</b>, chỉ lập khi giải pháp đã <b>kiểm chứng đạt</b> yêu cầu; hồ sơ viết từ giải pháp chưa đạt sẽ sai và gây lỗi khi chế tạo hàng loạt.</li></ul>`,
          rub: [['Nêu đúng việc cần làm: điều chỉnh giải pháp hoặc nguyên mẫu rồi thử lại', 0.5], ['Giải thích: hồ sơ kĩ thuật là bước cuối, chỉ lập sau khi kiểm chứng đạt', 0.5]] },
        { k: 'c', text: `Chọn <b>bốn yếu tố ảnh hưởng đến thiết kế</b> (có cả yếu tố về sản phẩm và yếu tố về nguồn lực) và nêu mỗi yếu tố ảnh hưởng thế nào đến thiết kế giá để mũ.`,
          ans: `<ul><li><b>Nhân trắc:</b> độ cao móc, giá phải vừa tầm với của học sinh và kích thước mũ.</li><li><b>An toàn:</b> bo tròn góc cạnh, giá không đổ khi treo nhiều mũ.</li><li><b>Thẩm mĩ:</b> màu sắc hài hòa, gọn gàng.</li><li><b>Vòng đời, phát triển bền vững:</b> ưu tiên gỗ tái chế, dễ sửa chữa, thay thế.</li><li><b>Tài chính (nguồn lực):</b> giá thành nằm trong 300 nghìn đồng.</li><li><b>Công nghệ (nguồn lực):</b> chỉ có dụng cụ cầm tay và máy khoan bàn nên chọn kết cấu ghép đơn giản.</li></ul><p>Chỉ cần chọn đủ bốn yếu tố, trong đó có ít nhất một yếu tố thuộc nhóm nguồn lực (tài chính hoặc công nghệ).</p>`,
          rub: [['Chọn đúng bốn yếu tố, có ít nhất một yếu tố thuộc nhóm nguồn lực (tài chính hoặc công nghệ)', 0.5], ['Nêu ảnh hưởng cụ thể của từng yếu tố đến thiết kế giá (ít nhất ba yếu tố đúng)', 0.5]] }
      ]
    },
    {
      no: 6, scope: 'Công nghệ 10 · Chương 3 · Bài 20–21',
      text: `<p>Nhà trường muốn thiết kế <b>thùng rác phân loại cho sân trường</b>: bền, dễ dùng, giá hợp lí và thân thiện với môi trường. Nhóm thiết kế có ba giải pháp: <b>A</b> thùng nhựa nguyên sinh, giá 400 nghìn đồng, tuổi thọ khoảng 3 năm; <b>B</b> thùng làm từ nhựa tái chế, giá 450 nghìn đồng, tuổi thọ khoảng 6 năm, ít chi tiết, dễ tháo vệ sinh; <b>C</b> thùng kim loại sơn tĩnh điện, giá 900 nghìn đồng, tuổi thọ khoảng 10 năm, nhiều ngăn phức tạp.</p>`,
      parts: [
        { k: 'a', text: `Dùng các <b>nguyên tắc thiết kế</b> (nhóm tối ưu và nhóm phát triển bền vững) để so sánh ba giải pháp và đề xuất giải pháp nên chọn; nêu rõ nguyên tắc nào ủng hộ lựa chọn của em.`,
          ans: `<ul><li>Chi phí trên mỗi năm dùng: A ≈ 400 : 3 ≈ <b>133</b> nghìn; B = 450 : 6 = <b>75</b> nghìn; C = 900 : 10 = <b>90</b> nghìn đồng mỗi năm.</li><li><b>Chọn B.</b> Ủng hộ bởi: <b>chi phí tài chính tối thiểu</b> (chi phí mỗi năm thấp nhất), <b>đơn giản hóa</b> (ít chi tiết, dễ tháo vệ sinh), <b>bảo vệ môi trường</b> và <b>tiết kiệm tài nguyên</b> (dùng nhựa tái chế, bền gấp đôi A), <b>giải pháp tối ưu</b> (không phải bền nhất nhưng cân bằng tốt các ràng buộc).</li><li>Loại A: nhựa nguyên sinh, tuổi thọ ngắn, kém bền vững. Loại C: đắt, nhiều ngăn phức tạp, trái nguyên tắc đơn giản hóa và chi phí tối thiểu.</li></ul>`,
          rub: [['Tính chi phí trên mỗi năm dùng (hoặc so sánh chi phí theo tuổi thọ) cho các giải pháp', 0.5], ['Chọn giải pháp B và nêu ít nhất hai nguyên tắc ủng hộ (đúng nhóm, đúng nội dung)', 0.5], ['Chỉ ra lí do loại A và C bằng nguyên tắc', 0.5]] },
        { k: 'b', text: `Nhóm muốn cải tiến giải pháp B. Dùng <b>SCAMPER</b> đề xuất ít nhất ba cải tiến, mỗi cải tiến ghi rõ chữ cái đã dùng và ý tưởng cụ thể.`,
          ans: `<ul><li>Ví dụ: <b>C</b> (kết hợp): gắn thêm tấm pin mặt trời nhỏ cấp điện cho cảm biến báo đầy; <b>S</b> (thay thế): thay nắp nhựa bằng nắp gỗ ép; <b>E</b> (loại bỏ): bỏ ngăn thừa, dùng chung một khung cho các ngăn; <b>P</b> (dùng vào mục đích khác): mặt bên làm bảng tuyên truyền phân loại rác; <b>R</b> (đảo ngược): mở nắp bằng bàn đạp chân thay vì nhấc tay.</li><li>Chấp nhận ý khác nếu đúng ý nghĩa chữ cái (A thích nghi, M sửa đổi).</li></ul>`,
          rub: [['Có ít nhất ba cải tiến, mỗi cải tiến ghi rõ chữ cái SCAMPER', 0.5], ['Các chữ cái dùng đúng ý nghĩa (S thay thế, C kết hợp, A thích nghi, M sửa đổi, P dùng vào mục đích khác, E loại bỏ, R đảo ngược)', 0.5], ['Ý tưởng cụ thể, khả thi, phù hợp thùng rác phân loại ở trường', 0.5]] },
        { k: 'c', text: `Nêu phương pháp hoặc phương tiện hỗ trợ phù hợp cho ba bước: <b>tìm hiểu tổng quan</b>, <b>đề xuất giải pháp</b>, <b>xây dựng nguyên mẫu</b>.`,
          ans: `<ul><li><b>Tìm hiểu tổng quan:</b> điều tra bằng bảng hỏi (học sinh, lao công), dùng công cụ tìm kiếm thông tin, khảo sát thùng rác có sẵn bằng bảng phân tích điểm mạnh, điểm yếu.</li><li><b>Đề xuất giải pháp:</b> động não, sơ đồ tư duy (và SCAMPER); đánh giá bằng phân tích ưu, nhược điểm.</li><li><b>Xây dựng nguyên mẫu:</b> phần mềm hỗ trợ mô phỏng, dụng cụ cầm tay và thiết bị gia công cơ khí, vật liệu (bìa, tấm xốp, mica), bảng kê các chi tiết của nguyên mẫu.</li></ul>`,
          rub: [['Tìm hiểu tổng quan: điều tra, công cụ tìm kiếm hoặc khảo sát giải pháp có sẵn', 0.25], ['Đề xuất giải pháp: động não, sơ đồ tư duy hoặc SCAMPER', 0.25], ['Xây dựng nguyên mẫu: phần mềm, dụng cụ cầm tay và thiết bị gia công, hoặc bảng kê', 0.25], ['Cả ba bước đều đúng và có giải thích ngắn lí do phù hợp', 0.25]] }
      ]
    }
  ]
});
