/* Công nghệ 12 · Điện – điện tử · Chương 1 Giới thiệu chung về kĩ thuật điện (Bài 1–2). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). */
CN.chapter({
  book: 'cn12-ddt', ch: 1, title: 'Giới thiệu chung về kĩ thuật điện',
  lead: 'Kĩ thuật điện gồm những lĩnh vực nào, vai trò và triển vọng trong sản xuất, đời sống; năm nhóm ngành nghề, yêu cầu trình độ, năng lực và nơi làm việc.',
  lessons: [
    {
      no: 1, title: 'Giới thiệu tổng quan về kĩ thuật điện',
      aim: 'Học xong bài này em cần: nêu khái niệm kĩ thuật điện; trình bày vai trò của kĩ thuật điện trong sản xuất và đời sống; nêu được triển vọng phát triển.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Dòng điện đi một vòng đời: được <b>sản xuất</b> ở nhà máy, <b>truyền tải và phân phối</b> qua lưới, rồi được <b>sử dụng</b> trong máy móc và đồ gia dụng. Kĩ thuật điện lo cả ba chặng ấy.</div>

<h3>I. Khái niệm</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Lĩnh vực</th><th>Nội dung</th></tr></thead>
<tbody>
<tr><td><b>Sản xuất điện</b></td><td>Chuyển đổi các dạng năng lượng khác thành điện năng</td></tr>
<tr><td><b>Truyền tải và phân phối điện</b></td><td>Đưa điện từ nguồn đến nơi tiêu thụ qua lưới điện</td></tr>
<tr><td><b>Sử dụng điện</b></td><td>Biến điện năng thành các dạng năng lượng khác phục vụ sản xuất, đời sống</td></tr>
</tbody></table></div>

<h3>II. Vị trí, vai trò</h3>
<div class="tbl"><table>
<thead><tr><th>Trong sản xuất</th><th>Trong đời sống</th></tr></thead>
<tbody>
<tr><td><b>Cung cấp điện năng</b> – nguồn năng lượng chính</td><td><b>Cung cấp điện cho thiết bị</b>, biến điện thành năng lượng hữu ích</td></tr>
<tr><td><b>Cung cấp thiết bị điện</b> thay một phần hoặc toàn bộ con người, tăng năng suất, chất lượng, an toàn</td><td><b>Nâng cao chất lượng cuộc sống</b>: tiện nghi, tinh thần phong phú, an toàn hơn</td></tr>
<tr><td><b>Điều khiển, tự động hóa</b> sản xuất: kĩ thuật điện ở trung tâm hệ điều khiển</td><td><b>Phục vụ cộng đồng</b>: vui chơi giải trí, điều khiển giao thông, thiết bị chăm sóc sức khỏe</td></tr>
</tbody></table></div>

<h3>III. Triển vọng phát triển</h3>
<ul>
<li><b>Trong sản xuất:</b> điện từ <b>năng lượng tái tạo</b> (giảm phụ thuộc nhiên liệu hóa thạch, giảm khí nhà kính); <b>lưới điện thông minh</b>, hệ thống dự trữ điện; <b>vật liệu mới</b> (siêu dẫn, quang điện, cách điện, chống cháy…); <b>nhà máy thông minh</b>, điều khiển tối ưu.</li>
<li><b>Trong đời sống:</b> thiết bị gia dụng <b>thông minh, tiết kiệm năng lượng</b> kết nối thành hệ sinh thái; <b>phương tiện giao thông dùng điện</b>, công nghệ pin.</li>
</ul>
<div class="key"><b class="lbl">Ghi nhớ</b>Ba lĩnh vực: <b>sản xuất – truyền tải, phân phối – sử dụng</b> điện. Triển vọng: <b>tái tạo, lưới thông minh, vật liệu mới, nhà máy thông minh; đồ gia dụng thông minh, xe điện</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Điện năng không phải nguồn năng lượng <b>sơ cấp</b>: nó được chuyển đổi từ than, khí, nước, gió, mặt trời, hạt nhân… Vì vậy câu "sản xuất điện là chuyển năng lượng khác thành điện năng" mới đúng.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b><b>Lưới điện thông minh</b> dùng công tơ điện tử, truyền thông hai chiều và điều khiển tự động để cân bằng cung cầu khi nguồn gió, mặt trời biến động; đi kèm <b>hệ lưu trữ</b> (pin, thủy điện tích năng). Nêu được vì sao cần lưu trữ khi tăng tỉ trọng tái tạo là điểm cộng.</div>
`,
      ex: [
        { q: 'Với một nhà máy may, nêu ba biểu hiện vai trò của kĩ thuật điện trong sản xuất.',
          a: '<ul><li>Cấp điện cho máy may, chiếu sáng, điều hòa.</li><li>Cung cấp thiết bị điện (động cơ, máy cắt vải tự động) thay thao tác tay, tăng năng suất, chất lượng.</li><li>Điều khiển, tự động hóa dây chuyền (cảm biến, bộ điều khiển) giúp vận hành tối ưu, an toàn.</li></ul>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Quá trình chuyển đổi các dạng năng lượng khác thành điện năng gọi là', o: ['sản xuất điện.', 'truyền tải điện.', 'sử dụng điện.', 'phân phối điện.'], a: 0, why: 'Đó là sản xuất điện.' },
        { t: 'mc', lv: 1, q: 'Đưa điện từ nguồn đến nơi tiêu thụ qua lưới điện thuộc lĩnh vực', o: ['sản xuất điện.', 'sử dụng điện.', 'truyền tải và phân phối điện.', 'lắp ráp điện tử.'], a: 2, why: 'Truyền tải, phân phối đưa điện tới nơi tiêu thụ.' },
        { t: 'mc', lv: 2, q: 'Phát biểu nào thể hiện vai trò của kĩ thuật điện trong sản xuất?', o: ['Làm cho phim ảnh hay hơn.', 'Đóng vai trò trung tâm trong hệ thống điều khiển, tự động hóa.', 'Giúp học sinh viết đẹp.', 'Thay thế hoàn toàn nguyên vật liệu.'], a: 1, why: 'Kĩ thuật điện là trung tâm của điều khiển, tự động hóa sản xuất.' },
        { t: 'mc', lv: 2, q: 'Triển vọng giúp giảm phụ thuộc nhiên liệu hóa thạch và phát thải khí nhà kính là', o: ['tăng số nhà máy nhiệt điện than.', 'bỏ lưới điện.', 'dùng bóng đèn sợi đốt.', 'phát triển điện từ năng lượng tái tạo.'], a: 3, why: 'Năng lượng tái tạo giảm nhiên liệu hóa thạch, khí nhà kính.' },
        { t: 'mc', lv: 3, q: 'Một hộ gia đình lắp ổ cắm điều khiển qua điện thoại, tự tắt khi không dùng. Đây là biểu hiện của xu hướng', o: ['thiết bị điện gia dụng thông minh, tiết kiệm năng lượng.', 'sản xuất nhiệt điện.', 'truyền tải điện cao áp.', 'khai thác than.'], a: 0, why: 'Thiết bị thông minh, kết nối, tiết kiệm điện.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về kĩ thuật điện.', it: [
          ['Kĩ thuật điện chỉ bao gồm sản xuất điện.', 0, 'Sai. Gồm cả truyền tải, phân phối và sử dụng điện.'],
          ['Vật liệu siêu dẫn, vật liệu quang điện là hướng phát triển vật liệu mới cho kĩ thuật điện.', 1, 'Đúng.'],
          ['Xe điện và công nghệ pin là xu thế phát triển trong đời sống.', 1, 'Đúng.'],
          ['Thiết bị điện trong sản xuất giúp tăng năng suất và an toàn.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 2, title: 'Ngành nghề trong lĩnh vực kĩ thuật điện',
      aim: 'Học xong bài này em cần: nêu được năm nhóm nghề trong lĩnh vực kĩ thuật điện, công việc, vị trí, yêu cầu trình độ, năng lực và môi trường làm việc.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Một công trình điện cần người <b>thiết kế</b>, người <b>chế tạo thiết bị</b>, người <b>lắp đặt</b>, người <b>vận hành</b> và người <b>bảo dưỡng, sửa chữa</b>.</div>

<h3>I. Năm nhóm nghề</h3>
<div class="tbl"><table>
<thead><tr><th>Nhóm</th><th>Công việc chính, sản phẩm</th><th>Vị trí, trình độ</th><th>Môi trường làm việc</th></tr></thead>
<tbody>
<tr><td><b>Thiết kế điện</b></td><td>Phân tích, tính toán, chọn vật liệu, thiết bị cho hệ thống, thiết bị điện; sản phẩm: <b>sơ đồ mạch điện, tài liệu kĩ thuật</b></td><td>Kĩ sư (đại học), kĩ thuật viên (trung cấp, cao đẳng)</td><td>Công ti tư vấn, thiết kế; xây lắp; năng lượng; trường, viện</td></tr>
<tr><td><b>Sản xuất, chế tạo thiết bị điện</b></td><td>Dùng dây chuyền, máy, công cụ tạo thiết bị từ vật liệu, linh kiện theo quy trình</td><td>Kĩ sư sản xuất, quản lí; thợ sản xuất</td><td>Nhà máy thiết bị điện, pin, ắc quy, dây dẫn, đèn, đồ điện dân dụng</td></tr>
<tr><td><b>Lắp đặt điện</b></td><td>Thi công, kết nối đường dây, thiết bị theo <b>hồ sơ thiết kế</b>, quy chuẩn, an toàn</td><td>Kĩ sư thi công, kĩ thuật viên lắp đặt, thợ điện (sơ cấp)</td><td>Công ti điện lực, chiếu sáng đô thị, xây lắp; ban quản lí tòa nhà</td></tr>
<tr><td><b>Vận hành điện</b></td><td>Duy trì chế độ làm việc bình thường, bảo đảm chất lượng, độ tin cậy, kinh tế</td><td>Kĩ sư, kĩ thuật viên</td><td>Công ti điện lực, chiếu sáng; quản lí hệ thống điện nhà máy, tòa nhà</td></tr>
<tr><td><b>Bảo dưỡng và sửa chữa điện</b></td><td><b>Bảo dưỡng</b>: giữ thiết bị hoạt động bình thường, tránh hỏng; <b>sửa chữa</b>: phục hồi khi hỏng</td><td>Kĩ sư, kĩ thuật viên, thợ điện</td><td>Công ti dịch vụ sửa chữa; vận hành lưới, mạng điện</td></tr>
</tbody></table></div>

<h3>II. Yêu cầu năng lực chung và riêng</h3>
<ul>
<li><b>Chung:</b> kiến thức chuyên môn về kĩ thuật điện, hệ thống và thiết bị điện; sử dụng đúng dụng cụ bảo hộ; <b>tuân thủ quy chuẩn kĩ thuật và an toàn điện</b>.</li>
<li><b>Thiết kế:</b> phương pháp tính toán, quy chuẩn; thành thạo <b>phần mềm thiết kế điện</b>; giải quyết vấn đề, sáng tạo.</li>
<li><b>Lắp đặt:</b> <b>đọc sơ đồ</b>, kĩ năng lắp đặt, dùng thiết bị đo kiểm.</li>
<li><b>Vận hành:</b> nắm thông số, quy trình vận hành; tư duy logic, nhận biết nguy hiểm tiềm ẩn.</li>
<li><b>Bảo dưỡng, sửa chữa:</b> dùng thiết bị đo, <b>chẩn đoán lỗi</b>, suy luận logic.</li>
</ul>
<div class="key"><b class="lbl">Ghi nhớ</b>5 nhóm: <b>thiết kế – sản xuất, chế tạo – lắp đặt – vận hành – bảo dưỡng, sửa chữa</b>. Kĩ sư: đại học; kĩ thuật viên: trung cấp, cao đẳng; thợ: sơ cấp trở lên.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Vận hành</b> giữ hệ thống chạy đúng chế độ; <b>bảo dưỡng</b> giữ cho không hỏng; <b>sửa chữa</b> phục hồi khi đã hỏng.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Năng lượng tái tạo mở ra vị trí mới: thiết kế điện mặt trời áp mái, vận hành nhà máy điện gió, bảo dưỡng pin lưu trữ. Câu trả lời định hướng nghề nên gắn <b>nghề – năng lực bản thân – xu hướng</b>.</div>
`,
      ex: [
        { q: 'Công nhân đo thấy aptomat tổng của tòa nhà phát nóng bất thường, thay mới và siết lại đầu nối. Công việc thuộc nhóm nghề nào? Cần năng lực gì?',
          a: '<p><b>Bảo dưỡng và sửa chữa điện</b>: dùng thiết bị đo, chẩn đoán lỗi, hiểu thiết bị, tư duy logic, dùng bảo hộ và tuân thủ an toàn điện.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Sản phẩm của công việc thiết kế điện là', o: ['sơ đồ mạch điện và tài liệu kĩ thuật.', 'dây điện thành phẩm.', 'hóa đơn tiền điện.', 'đường dây đã lắp xong.'], a: 0, why: 'Thiết kế điện tạo bản vẽ sơ đồ mạch và tài liệu kĩ thuật.' },
        { t: 'mc', lv: 1, q: 'Hoạt động duy trì chế độ làm việc bình thường của hệ thống điện đáp ứng chất lượng, tin cậy, kinh tế là', o: ['lắp đặt điện.', 'sản xuất thiết bị điện.', 'vận hành điện.', 'thiết kế điện.'], a: 2, why: 'Đó là vận hành điện.' },
        { t: 'mc', lv: 2, q: 'Thi công, kết nối đường dây và thiết bị theo hồ sơ thiết kế thuộc', o: ['thiết kế điện.', 'lắp đặt điện.', 'vận hành điện.', 'sửa chữa điện.'], a: 1, why: 'Lắp đặt điện là thi công theo thiết kế.' },
        { t: 'mc', lv: 2, q: 'Phục hồi thiết bị điện đã hỏng trở lại hoạt động bình thường là', o: ['bảo dưỡng.', 'thiết kế.', 'truyền tải.', 'sửa chữa.'], a: 3, why: 'Sửa chữa phục hồi thiết bị.' },
        { t: 'mc', lv: 3, q: 'Một bạn giỏi toán, tin học, thích dùng phần mềm vẽ sơ đồ và tính toán chọn dây dẫn. Nhóm nghề phù hợp nhất là', o: ['thiết kế điện.', 'thợ lắp đặt sơ cấp.', 'nhân viên ghi chỉ số.', 'sản xuất thủ công.'], a: 0, why: 'Thiết kế điện cần tính toán, phần mềm.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về nghề trong lĩnh vực kĩ thuật điện.', it: [
          ['Kĩ sư điện cần tốt nghiệp đại học ngành kĩ thuật điện.', 1, 'Đúng.'],
          ['Người lắp đặt điện không cần đọc được sơ đồ thiết kế.', 0, 'Sai. Cần kĩ năng đọc hiểu sơ đồ.'],
          ['Sản xuất pin và ắc quy thuộc môi trường làm việc của nhóm sản xuất, chế tạo thiết bị điện.', 1, 'Đúng.'],
          ['Bảo dưỡng nhằm giữ cho thiết bị hoạt động bình thường, tránh hỏng hóc.', 1, 'Đúng.']
        ] }
      ]
    }
  ]
});
