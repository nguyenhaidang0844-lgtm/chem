/* Công nghệ 11 · Cơ khí · Chương 4 Sản xuất cơ khí (Bài 11–14). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). */
CN.chapter({
  book: 'cn11-ck', ch: 4, title: 'Sản xuất cơ khí',
  lead: 'Năm giai đoạn của quá trình sản xuất cơ khí; robot công nghiệp và dây chuyền tự động cứng, mềm; tự động hóa thời cách mạng công nghiệp 4.0; an toàn lao động và bảo vệ môi trường.',
  lessons: [
    {
      no: 11, title: 'Quá trình sản xuất cơ khí',
      aim: 'Học xong bài này em cần: nêu được khái niệm quá trình sản xuất cơ khí; kể đúng năm giai đoạn, yêu cầu, phương pháp và cách kiểm tra của từng giai đoạn.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Một sản phẩm cơ khí đi qua các phân xưởng như đi qua năm "trạm": <b>phôi → tạo hình → xử lí cơ tính, bề mặt → lắp ráp → đóng gói</b>. Mỗi trạm có yêu cầu và cách kiểm tra riêng.</div>

<h3>I. Khái quát</h3>
<div class="box"><p><b>Quá trình sản xuất cơ khí</b> là quá trình tác động vào vật liệu bằng công cụ để tạo ra sản phẩm đáp ứng nhu cầu sản xuất và đời sống. Gồm nhiều bước, nhiều công đoạn ở các phân xưởng chức năng; thay đổi tùy độ phức tạp và yêu cầu sản phẩm.</p></div>

<h3>II. Các giai đoạn</h3>
<div class="tbl"><table>
<thead><tr><th class="c">#</th><th>Giai đoạn</th><th>Yêu cầu</th><th>Phương pháp</th><th>Kiểm tra</th></tr></thead>
<tbody>
<tr><td class="c"><b>1</b></td><td><b>Chế tạo phôi</b> (phôi là đầu vào, mang tính quy ước)</td><td>Đúng vật liệu, hình dạng, cơ tính cho bước sau</td><td>Đúc, gia công áp lực, hàn</td><td>Ngoại quan và chất lượng bên trong</td></tr>
<tr><td class="c"><b>2</b></td><td><b>Gia công tạo hình</b></td><td>Đạt hình dạng, kích thước, độ nhẵn; hiệu quả kinh tế</td><td>Tiện, phay, khoan…; rèn, dập, cán, kéo…</td><td>Panme, thước cặp, đồng hồ đo (kích thước, hình dạng, vị trí, độ bóng)</td></tr>
<tr><td class="c"><b>3</b></td><td><b>Xử lí cơ tính, bảo vệ bề mặt</b></td><td>Độ cứng, chiều sâu lớp cứng, ứng suất dư; độ nhẵn, chất lượng lớp phủ</td><td>Nhiệt luyện (tôi, ram, ủ), hóa nhiệt (thấm carbon, thấm cyanide); sơn, mạ</td><td>Máy đo độ cứng, máy đo độ nhám</td></tr>
<tr><td class="c"><b>4</b></td><td><b>Lắp ráp sản phẩm</b></td><td>Đạt yêu cầu kĩ thuật sau lắp và năng suất lắp</td><td>Lắp lẫn hoàn toàn, lắp chọn, lắp sửa</td><td>Vị trí tương quan giữa các chi tiết</td></tr>
<tr><td class="c"><b>5</b></td><td><b>Đóng gói</b></td><td>Bảo vệ sản phẩm, thuận tiện vận chuyển, không ảnh hưởng chất lượng</td><td>Thủ công; tự động bằng máy, robot</td><td>Bao bọc, cố định đúng vị trí</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b><b>5 giai đoạn:</b> chế tạo phôi → gia công tạo hình → xử lí cơ tính và bảo vệ bề mặt → lắp ráp → đóng gói. <b>3 phương pháp lắp:</b> lắp lẫn hoàn toàn, lắp chọn, lắp sửa.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Bài 1 nêu <b>quy trình chế tạo 5 bước</b> (bắt đầu từ đọc bản vẽ); bài này nêu <b>quá trình sản xuất 5 giai đoạn</b> (bắt đầu từ chế tạo phôi, kết thúc ở đóng gói). Đọc kĩ câu hỏi đang hỏi cái nào.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Ba phương pháp lắp khác nhau ở mức độ phải can thiệp: <b>lắp lẫn hoàn toàn</b> (lấy bất kì chi tiết cùng loại lắp được ngay, cần gia công chính xác, hợp sản xuất loạt lớn); <b>lắp chọn</b> (phân nhóm theo kích thước thực rồi ghép nhóm tương ứng); <b>lắp sửa</b> (sửa thêm một chi tiết khi lắp, hợp sản xuất đơn chiếc).</div>
`,
      ex: [
        { q: 'Mô tả năm giai đoạn sản xuất cho một trục thép của máy bơm (chịu mài mòn ở cổ trục).',
          a: '<ol><li>Phôi: thép thanh cắt đoạn hoặc rèn; kiểm tra nứt, rỗ.</li><li>Gia công: tiện thô, tiện tinh, phay rãnh then; đo bằng panme, thước cặp.</li><li>Xử lí: tôi bề mặt cổ trục (hoặc thấm carbon) rồi ram, mài cổ trục; đo độ cứng, độ nhám.</li><li>Lắp ráp: lắp bạc, ổ lăn, bánh công tác; kiểm tra độ đảo.</li><li>Đóng gói: bôi dầu chống gỉ, bọc, cố định trong hộp.</li></ol>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Giai đoạn đầu tiên của quá trình sản xuất cơ khí là', o: ['lắp ráp.', 'chế tạo phôi.', 'đóng gói.', 'xử lí bề mặt.'], a: 1, why: 'Phôi là đầu vào của quá trình sản xuất.' },
        { t: 'mc', lv: 1, q: 'Phương pháp lắp ráp nào KHÔNG nằm trong ba phương pháp được nêu?', o: ['Lắp lẫn hoàn toàn.', 'Lắp chọn.', 'Lắp sửa.', 'Lắp bằng mắt thường không cần kiểm tra.'], a: 3, why: 'Ba phương pháp: lắp lẫn hoàn toàn, lắp chọn, lắp sửa.' },
        { t: 'mc', lv: 2, q: 'Tôi, ram, ủ thuộc nhóm phương pháp ở giai đoạn', o: ['chế tạo phôi.', 'đóng gói.', 'xử lí cơ tính và bảo vệ bề mặt.', 'lắp ráp.'], a: 2, why: 'Nhiệt luyện nhằm đạt cơ tính, thuộc giai đoạn xử lí cơ tính và bảo vệ bề mặt.' },
        { t: 'mc', lv: 2, q: 'Để đo kích thước chi tiết sau gia công tạo hình, người ta thường dùng', o: ['panme, thước cặp, đồng hồ đo.', 'máy đo độ ồn.', 'nhiệt kế.', 'ampe kế.'], a: 0, why: 'Panme, thước cặp, đồng hồ đo kiểm tra kích thước, hình dạng.' },
        { t: 'mc', lv: 3, q: 'Một xưởng phân các chốt và bạc vào ba nhóm theo kích thước đo được rồi ghép chốt nhóm nào với bạc nhóm đó. Đó là phương pháp', o: ['lắp lẫn hoàn toàn.', 'lắp chọn.', 'lắp sửa.', 'đóng gói tự động.'], a: 1, why: 'Phân nhóm theo kích thước thực rồi ghép tương ứng là lắp chọn.' },
        { t: 'tf', lv: 2, q: 'Xét quá trình sản xuất cơ khí.', it: [
          ['Quá trình sản xuất có thể khác nhau tùy độ phức tạp và yêu cầu của sản phẩm.', 1, 'Đúng.'],
          ['Thấm carbon, thấm cyanide là phương pháp xử lí cơ tính bằng hóa học.', 1, 'Đúng.'],
          ['Đóng gói chỉ thực hiện bằng tay, không thể tự động hóa.', 0, 'Sai. Có đóng gói tự động bằng máy, robot.'],
          ['Sơn, mạ kim loại dùng để bảo vệ bề mặt.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 12, title: 'Dây chuyền sản xuất tự động với sự tham gia của robot',
      aim: 'Học xong bài này em cần: nêu được khái niệm, đặc điểm, vai trò và phân loại robot công nghiệp; phân biệt dây chuyền sản xuất tự động cứng và mềm; chỉ ra vai trò của robot trên từng loại dây chuyền.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Dây chuyền <b>cứng</b> giống máy hát một bài: làm một loại sản phẩm rất nhanh, rất ổn định. Dây chuyền <b>mềm</b> giống điện thoại đổi bài theo lệnh: linh hoạt, đổi sản phẩm bằng chương trình.</div>

<h3>I. Robot công nghiệp</h3>
<div class="box"><p><b>Robot</b> là máy có thể <b>tự động thực hiện công việc theo chương trình</b> điều khiển từ máy tính hoặc vi mạch điện tử. <b>Robot công nghiệp</b> thực hiện các nhiệm vụ trong quá trình sản xuất.</p></div>
<p><b>Vai trò:</b> thay người làm thao tác phức tạp, trong môi trường độc hại; nhanh, chính xác; tăng năng suất, tiết kiệm không gian, chi phí; giảm sai sót, bảo đảm an toàn, giải phóng sức lao động.</p>
<p><b>Phân loại theo công dụng:</b> robot <b>hàn</b>, <b>lắp ráp</b>, <b>gia công</b>, <b>vận chuyển</b>, <b>đóng gói</b>.</p>

<h3>II. Dây chuyền sản xuất tự động</h3>
<ul>
<li><b>Dây chuyền sản xuất:</b> tập hợp hoạt động thực hiện công việc <b>tuần tự, liên tục</b>; sản xuất dây chuyền có quy mô lớn, mỗi vị trí làm một công đoạn.</li>
<li><b>Dây chuyền sản xuất tự động:</b> tổ hợp các máy, thiết bị tự động để sản xuất, chế tạo, lắp ráp sản phẩm.</li>
<li><b>Thành phần cơ bản:</b> robot hỗ trợ, robot chức năng, máy công tác, băng tải và thiết bị vận chuyển di động (xe nâng, xe tự hành).</li>
</ul>
<div class="tbl"><table>
<thead><tr><th></th><th>Tự động cứng</th><th>Tự động mềm</th></tr></thead>
<tbody>
<tr><td><b>Điều khiển</b></td><td>Cơ cấu cơ khí (như cơ cấu cam)</td><td>Kĩ thuật số qua máy tính</td></tr>
<tr><td><b>Sản phẩm</b></td><td>Khó đổi loại sản phẩm</td><td>Sản xuất nhiều loại sản phẩm</td></tr>
<tr><td><b>Độ linh hoạt</b></td><td>Thấp</td><td>Cao</td></tr>
<tr><td><b>Năng suất, ổn định</b></td><td>Năng suất cao, rất ổn định</td><td>Năng suất cao, ổn định thấp hơn (nhiều linh kiện điện tử)</td></tr>
<tr><td><b>Vốn đầu tư</b></td><td>Không quá lớn</td><td>Cao</td></tr>
<tr><td><b>Robot</b></td><td>Hỗ trợ một số hoạt động</td><td>Robot hỗ trợ (cấp phôi, lấy chi tiết, vận chuyển) và robot chức năng (hàn, sơn, lắp ráp)</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Cứng: <b>cơ khí (cam)</b>, ổn định, rẻ hơn, kém linh hoạt. Mềm: <b>điều khiển số</b>, linh hoạt, đắt, ổn định thấp hơn. Robot phân loại theo <b>công dụng</b>: hàn, lắp ráp, gia công, vận chuyển, đóng gói.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Dây chuyền mềm <b>không phải</b> lúc nào cũng ổn định hơn: nhiều linh kiện điện tử nên độ ổn định thấp hơn dây chuyền cứng.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Chọn loại dây chuyền theo <b>sản lượng và độ đa dạng</b>: sản xuất một loại chi tiết với số lượng rất lớn, lâu dài → cứng; mẫu mã thay đổi thường xuyên, loạt vừa và nhỏ → mềm. Nêu được tiêu chí chọn, không chỉ liệt kê đặc điểm.</div>
`,
      ex: [
        { q: 'Một nhà máy sản xuất vỏ điện thoại thay mẫu 4 lần mỗi năm. Nên chọn dây chuyền nào? Giải thích.',
          a: '<p>Dây chuyền <b>tự động mềm</b>: đổi sản phẩm bằng chương trình máy tính, linh hoạt cao, phù hợp mẫu mã thay đổi; chấp nhận vốn đầu tư cao.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Phân loại robot trong hệ thống sản xuất tự động dựa trên', o: ['công dụng của robot.', 'màu sắc robot.', 'tên nhà sản xuất.', 'chiều cao robot.'], a: 0, why: 'Phân theo công dụng: hàn, lắp ráp, gia công, vận chuyển, đóng gói.' },
        { t: 'mc', lv: 1, q: 'Dây chuyền sản xuất tự động cứng được điều khiển chủ yếu bởi', o: ['trí tuệ nhân tạo qua đám mây.', 'phần mềm đổi sản phẩm linh hoạt.', 'cơ cấu cơ khí như cơ cấu cam.', 'công nhân bấm từng nút.'], a: 2, why: 'Tự động cứng dùng cơ cấu cơ khí (cam).' },
        { t: 'mc', lv: 2, q: 'Ưu điểm nổi bật của dây chuyền tự động mềm so với cứng là', o: ['độ ổn định cao hơn.', 'vốn đầu tư thấp hơn.', 'không cần máy tính.', 'linh hoạt, dễ thay đổi sản phẩm.'], a: 3, why: 'Tự động mềm linh hoạt cao nhờ điều khiển số.' },
        { t: 'mc', lv: 2, q: 'Robot cấp phôi, lấy chi tiết trên dây chuyền thuộc nhóm', o: ['robot chức năng.', 'robot hỗ trợ.', 'robot giải trí.', 'robot y tế.'], a: 1, why: 'Cấp phôi, lấy chi tiết, vận chuyển là robot hỗ trợ.' },
        { t: 'mc', lv: 3, q: 'Công việc nào đặc biệt nên giao cho robot trong xưởng cơ khí?', o: ['Phỏng vấn nhân viên mới.', 'Sơn trong buồng đầy hơi dung môi độc.', 'Soạn hợp đồng.', 'Quyết định chiến lược công ty.'], a: 1, why: 'Robot thay người trong môi trường độc hại, đảm bảo an toàn.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về robot và dây chuyền tự động.', it: [
          ['Dây chuyền tự động cứng có độ linh hoạt thấp khi thay đổi chương trình sản xuất.', 1, 'Đúng.'],
          ['Dây chuyền tự động mềm có chi phí đầu tư cao.', 1, 'Đúng.'],
          ['Băng tải, xe tự hành là thành phần của dây chuyền sản xuất tự động.', 1, 'Đúng.'],
          ['Robot công nghiệp không giúp giảm sai sót trong sản xuất.', 0, 'Sai. Robot làm nhanh, chính xác, giảm sai sót.']
        ] }
      ]
    },
    {
      no: 13, title: 'Tự động hóa quá trình sản xuất dưới tác động của cách mạng công nghiệp lần thứ 4',
      aim: 'Học xong bài này em cần: nêu được các công nghệ nổi bật của cách mạng công nghiệp 4.0 trong sản xuất; trình bày tác động của chúng; phân biệt gia công, giám sát, điều khiển và lập lịch thông minh.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Máy móc thời 4.0 không chỉ <b>chạy</b> mà còn <b>"kể" tình trạng của mình</b>: cảm biến gửi dữ liệu, trí tuệ nhân tạo đoán trước hỏng hóc, người quản lí điều khiển qua điện thoại.</div>

<h3>I. Công nghệ nổi bật</h3>
<p>Cách mạng công nghiệp lần thứ 4 gồm các lĩnh vực <b>kĩ thuật số, công nghệ sinh học và vật lí</b>; cốt lõi trong dây chuyền sản xuất là kĩ thuật số:</p>
<div class="tbl narrow"><table>
<thead><tr><th>Công nghệ</th><th>Vai trò</th></tr></thead>
<tbody>
<tr><td><b>IoT / IIoT</b></td><td>IoT kết nối vạn vật trong đời sống; <b>IIoT</b> dùng trong công nghiệp để thu thập thông số thiết bị, máy móc</td></tr>
<tr><td><b>Dữ liệu lớn (Big Data)</b></td><td>Dữ liệu thu qua IIoT được tập hợp, xử lí, lưu trữ, hiển thị</td></tr>
<tr><td><b>Trí tuệ nhân tạo (AI)</b></td><td>Khai thác dữ liệu, hỗ trợ ra quyết định, ví dụ dự đoán tình trạng, thời điểm bảo dưỡng, thay linh kiện</td></tr>
</tbody></table></div>
<p><b>Tác động tốt:</b> tăng năng suất; giảm thời gian chu kì sản xuất; tận dụng tối đa tài nguyên; tăng khả năng tùy chỉnh sản phẩm; nâng cao chất lượng.</p>

<h3>II. Bốn ứng dụng thông minh</h3>
<div class="tbl"><table>
<thead><tr><th>Ứng dụng</th><th>Nội dung chính</th></tr></thead>
<tbody>
<tr><td><b>Gia công thông minh</b></td><td>Dùng <b>hệ thống vật lí – không gian mạng (CPS)</b>: mỗi đối tượng thật có một <b>đối tượng ảo</b> dựng bằng mô phỏng; IoT thu thập dữ liệu, AI lập mô hình dự báo; đối tượng ảo dùng để mô phỏng, dự đoán, ra quyết định</td></tr>
<tr><td><b>Giám sát thông minh</b></td><td>Nhiều <b>cảm biến</b> thu dữ liệu (năng lượng, nhiệt độ, rung, tốc độ) theo thời gian thực, hiển thị trực quan và <b>cảnh báo bất thường</b>; giám sát tiêu thụ năng lượng tốt hơn</td></tr>
<tr><td><b>Điều khiển thông minh</b></td><td>Quản lí, điều hành máy qua <b>nền tảng đám mây</b>; có thể tắt máy, robot bằng điện thoại, quyết định có hiệu lực ngay tại xưởng</td></tr>
<tr><td><b>Lập lịch thông minh</b></td><td>Dựa trên dữ liệu cảm biến, trạng thái máy và thuật toán để <b>điều chỉnh kế hoạch sản xuất linh hoạt</b></td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Bộ ba số: <b>IIoT (thu thập) – Big Data (lưu trữ, xử lí) – AI (ra quyết định)</b>. Bốn ứng dụng: <b>gia công – giám sát – điều khiển – lập lịch</b> thông minh. CPS = đối tượng thật + đối tượng ảo.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>"Giám sát" là <b>thu và hiển thị dữ liệu, cảnh báo</b>; "điều khiển" là <b>ra lệnh</b> (qua đám mây); "lập lịch" là <b>sắp lại kế hoạch sản xuất</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Mô hình ảo song hành với máy thật thường được gọi là <b>"bản sao số" (digital twin)</b>: thử chế độ cắt mới trên bản ảo trước khi làm thật giúp giảm phế phẩm, tránh va dao. Đây là cách nói mở rộng giúp bài làm sâu hơn, bên cạnh thuật ngữ CPS của sách.</div>
`,
      ex: [
        { q: 'Cảm biến rung trên máy phay báo tăng bất thường; hệ thống tự đề xuất thay ổ trục vào cuối ca và đổi đơn hàng sang máy khác. Chỉ ra các công nghệ và ứng dụng thông minh xuất hiện.',
          a: '<ul><li><b>IIoT</b> thu thập dữ liệu rung; <b>Big Data</b> lưu, xử lí; <b>AI</b> dự đoán thời điểm hỏng.</li><li><b>Giám sát thông minh</b> (cảnh báo bất thường) và <b>lập lịch thông minh</b> (chuyển đơn hàng, đổi kế hoạch).</li></ul>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Trong công nghiệp, công nghệ dùng để thu thập thông số của thiết bị, máy móc là', o: ['IIoT.', 'in lưới.', 'rèn khuôn.', 'đúc li tâm.'], a: 0, why: 'IIoT (Internet vạn vật công nghiệp) thu thập thông số máy móc.' },
        { t: 'mc', lv: 1, q: 'Trí tuệ nhân tạo trong sản xuất có thể dùng để', o: ['thay thế hoàn toàn vật liệu thép.', 'dự đoán tình trạng, thời điểm bảo dưỡng thiết bị.', 'sơn bằng tay.', 'cắt phôi bằng cưa tay.'], a: 1, why: 'AI khai thác dữ liệu để dự đoán, hỗ trợ ra quyết định.' },
        { t: 'mc', lv: 2, q: 'Hệ thống trong đó mỗi đối tượng vật lí được đối ứng với một đối tượng ảo xây dựng bằng mô phỏng là', o: ['băng tải cơ.', 'cơ cấu cam.', 'hệ thống vật lí – không gian mạng (CPS).', 'đồ gá chuyên dùng.'], a: 2, why: 'CPS liên kết đối tượng thật với đối tượng ảo.' },
        { t: 'mc', lv: 2, q: 'Việc người quản lí tắt robot ở xưởng từ điện thoại qua nền tảng đám mây thuộc', o: ['gia công không phoi.', 'đúc áp lực.', 'lắp sửa.', 'điều khiển thông minh.'], a: 3, why: 'Điều hành máy qua đám mây là điều khiển thông minh.' },
        { t: 'mc', lv: 3, q: 'Hệ thống tự sắp lại thứ tự đơn hàng khi một máy phải dừng bảo dưỡng. Đó là', o: ['giám sát môi trường.', 'lập lịch thông minh.', 'đóng gói tự động.', 'nhiệt luyện thông minh.'], a: 1, why: 'Điều chỉnh kế hoạch sản xuất linh hoạt dựa trên trạng thái máy là lập lịch thông minh.' },
        { t: 'tf', lv: 2, q: 'Xét tác động của cách mạng công nghiệp 4.0 trong sản xuất cơ khí.', it: [
          ['Giúp tăng năng suất và giảm thời gian chu kì sản xuất.', 1, 'Đúng.'],
          ['Làm giảm khả năng tùy chỉnh sản phẩm theo yêu cầu.', 0, 'Sai. Khả năng tùy chỉnh tăng lên.'],
          ['Giám sát thông minh có thể thu dữ liệu năng lượng, nhiệt độ, rung, tốc độ theo thời gian thực.', 1, 'Đúng.'],
          ['IoT và IIoT hoàn toàn không liên quan đến dữ liệu.', 0, 'Sai. Chúng là công cụ thu thập dữ liệu.']
        ] }
      ]
    },
    {
      no: 14, title: 'An toàn lao động và bảo vệ môi trường trong sản xuất cơ khí',
      aim: 'Học xong bài này em cần: nêu khái niệm an toàn lao động, tai nạn lao động, bệnh nghề nghiệp; nhận diện yếu tố gây mất an toàn và ô nhiễm trong sản xuất cơ khí; đề xuất biện pháp phòng ngừa.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Xưởng cơ khí có <b>máy quay, điện, phoi bay, nhiệt, hóa chất</b>. Biết nhận ra nguy cơ và chặn nó trước khi gây hại là mục tiêu của bài này.</div>

<h3>I. An toàn lao động</h3>
<div class="tbl"><table>
<thead><tr><th>Khái niệm</th><th>Nội dung</th></tr></thead>
<tbody>
<tr><td><b>An toàn lao động</b></td><td>Giải pháp phòng, chống tác động của yếu tố nguy hiểm để không xảy ra thương tật, tử vong khi lao động</td></tr>
<tr><td><b>Tai nạn lao động</b></td><td>Tai nạn khi lao động do tác động <b>đột ngột</b> của yếu tố nguy hiểm, làm chết người hoặc tổn thương, hủy hoại chức năng cơ thể</td></tr>
<tr><td><b>Bệnh nghề nghiệp</b></td><td>Bệnh phát sinh do <b>điều kiện lao động có hại</b> của nghề tác động lên người lao động</td></tr>
</tbody></table></div>
<p><b>Yếu tố gây mất an toàn:</b></p>
<ul>
<li><b>Bộ phận chuyển động</b> của máy: va đập, cuốn kẹp.</li>
<li><b>Điện:</b> điện giật (mức độ tùy cường độ dòng điện, thời gian tiếp xúc).</li>
<li><b>Vật văng bắn:</b> phoi, phôi, dao.</li>
<li><b>Nổ:</b> nổ vật lí và nổ hóa học.</li>
<li><b>Nguồn nhiệt:</b> đúc, nhiệt luyện, cán nóng.</li>
<li><b>Hóa chất:</b> cháy, nổ, nhiễm độc.</li>
</ul>

<h3>II. Bảo vệ môi trường</h3>
<p>Mục đích: giữ môi trường <b>trong và ngoài</b> nhà máy sạch, bảo đảm vệ sinh công nghiệp. Yếu tố ô nhiễm: <b>vật lí, hóa học, vi sinh vật</b>; gây ô nhiễm <b>nước, không khí, đất</b>.</p>
<div class="tbl"><table>
<thead><tr><th>Yếu tố</th><th>Nguồn và chất gây ô nhiễm</th></tr></thead>
<tbody>
<tr><td><b>Khói bụi</b> (trực tiếp)</td><td>Luyện kim, đúc, nhiệt luyện, mài, hàn, cắt: oxide kim loại, CO, khí NO<sub>x</sub></td></tr>
<tr><td><b>Nước thải</b> (trực tiếp)</td><td>Nước làm mát, dung dịch làm sạch, sơn mạ: hóa chất, hạt kim loại</td></tr>
<tr><td><b>Chất thải rắn</b> (trực tiếp)</td><td>Bao bì hóa chất, giẻ lau dính dầu, thiết bị điện tử hỏng, kim loại nặng…</td></tr>
<tr><td><b>Gián tiếp</b></td><td>Phát triển khu công nghiệp không hợp lí (san lấp, mất cây xanh, xử lí thải không đồng bộ); vận chuyển, sinh hoạt</td></tr>
</tbody></table></div>

<h3>III. Biện pháp phòng ngừa</h3>
<ol>
<li><b>Đổi mới công nghệ, thiết bị:</b> vừa tăng năng suất, chất lượng vừa giảm nguy cơ; ví dụ thay thổi khí áp lực làm sạch phôi đúc bằng <b>phun bi trong buồng kín</b>.</li>
<li><b>Biện pháp kĩ thuật an toàn:</b> <b>che chắn</b> vùng nguy hiểm; <b>thông gió, làm mát, lọc bụi</b>; bố trí <b>khoảng cách an toàn</b>; dùng <b>phương tiện bảo hộ</b> (găng, mũ, kính…).</li>
</ol>
<div class="key"><b class="lbl">Ghi nhớ</b>Tai nạn lao động: <b>đột ngột</b>. Bệnh nghề nghiệp: do <b>điều kiện làm việc có hại</b> tích lũy. Nguồn thải chính: <b>khói bụi, nước thải, chất thải rắn</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Điếc do làm việc lâu trong xưởng ồn là <b>bệnh nghề nghiệp</b>, không phải tai nạn lao động. Dùng bảo hộ là cần thiết nhưng <b>che chắn, đổi công nghệ</b> mới loại trừ nguy cơ từ gốc.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Sắp biện pháp theo thứ bậc hiệu quả: <b>loại bỏ nguy cơ (đổi công nghệ) → cách li, che chắn → biện pháp quản lí, huấn luyện → bảo hộ cá nhân</b>. Khi đề xuất cho một tình huống, nêu biện pháp ở nhiều tầng sẽ thuyết phục hơn.</div>
`,
      ex: [
        { q: 'Phân xưởng mài có nhiều bụi, tia lửa và tiếng ồn. Đề xuất ba biện pháp bảo vệ người lao động và môi trường.',
          a: '<ul><li>Lắp <b>hệ thống hút, lọc bụi</b> tại máy mài (bảo vệ người và không khí).</li><li><b>Tấm che</b> chắn tia lửa, mảnh đá mài; bố trí khoảng cách giữa các máy.</li><li>Trang bị <b>kính, khẩu trang lọc bụi, nút tai</b>; thu gom bụi mài, xử lí đúng quy định.</li></ul>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bệnh phát sinh do điều kiện lao động có hại của nghề nghiệp gọi là', o: ['tai nạn lao động.', 'bệnh truyền nhiễm.', 'bệnh nghề nghiệp.', 'chấn thương thể thao.'], a: 2, why: 'Đó là bệnh nghề nghiệp.' },
        { t: 'mc', lv: 1, q: 'Phoi, phôi, mảnh dao bay ra thuộc yếu tố nguy hiểm', o: ['vật văng bắn.', 'điện giật.', 'nổ hóa học.', 'vi sinh vật.'], a: 0, why: 'Đó là nguy cơ vật văng bắn.' },
        { t: 'mc', lv: 2, q: 'Nước làm mát và dung dịch sơn mạ thải ra chứa nhiều hóa chất, hạt kim loại thuộc nguồn ô nhiễm', o: ['khói bụi.', 'tiếng ồn.', 'chất thải rắn.', 'nước thải.'], a: 3, why: 'Đây là nước thải trong sản xuất cơ khí.' },
        { t: 'mc', lv: 2, q: 'Thay công nghệ thổi khí áp lực làm sạch phôi đúc bằng phun bi trong buồng kín là biện pháp', o: ['đổi mới công nghệ, thiết bị.', 'chỉ dùng bảo hộ cá nhân.', 'tăng ca.', 'giảm lương.'], a: 0, why: 'Đó là thay đổi công nghệ, thiết bị để giảm ô nhiễm và nguy cơ.' },
        { t: 'mc', lv: 3, q: 'Công nhân bị mảnh đá mài vỡ bắn vào mắt trong ca làm. Đây là', o: ['bệnh nghề nghiệp.', 'ô nhiễm đất.', 'tai nạn lao động.', 'ô nhiễm vi sinh.'], a: 2, why: 'Tác động đột ngột gây tổn thương trong khi lao động là tai nạn lao động.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về an toàn lao động và môi trường.', it: [
          ['Nổ trong sản xuất cơ khí gồm nổ vật lí và nổ hóa học.', 1, 'Đúng.'],
          ['Mức nguy hiểm của điện giật phụ thuộc độ lớn dòng điện và thời gian tiếp xúc.', 1, 'Đúng.'],
          ['Hàn, mài, nhiệt luyện không sinh khói bụi.', 0, 'Sai. Đây là các nguồn phát sinh khói bụi.'],
          ['Che chắn, thông gió, khoảng cách an toàn là biện pháp kĩ thuật an toàn.', 1, 'Đúng.']
        ] }
      ]
    }
  ]
});
