/* Công nghệ 10 · Trồng trọt · Chương 6 Kĩ thuật trồng trọt (Bài 19–22). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết Bài 19–21 (vietjack.com); Bài 22 (dự án) chưa có bản tóm tắt nên viết theo quy trình trồng hoa chậu phổ biến. */
CN.chapter({
  book: 'cn10-tt', ch: 6, title: 'Kĩ thuật trồng trọt',
  lead: 'Quy trình trồng trọt và cơ giới hoá; công nghệ cao khi thu hoạch, bảo quản; chế biến sản phẩm; dự án trồng hoa trong chậu.',
  lessons: [
    {
      no: 19, title: 'Quy trình trồng trọt và cơ giới hoá trong trồng trọt',
      aim: 'Học xong bài này em cần: trình bày các bước của quy trình trồng trọt; nêu ứng dụng và lợi ích của cơ giới hoá trong từng khâu.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Một vụ trồng là một <b>dây chuyền bốn khâu</b>; cơ giới hoá thay cuốc, liềm bằng máy ở từng khâu.</div>

<h3>I. Quy trình trồng trọt</h3>
<div class="box"><p><b>Quy trình trồng trọt</b> là chuỗi công việc được tiến hành theo <b>một trình tự nhất định</b> khi trồng trọt.</p></div>
<figure class="fig"><svg viewBox="0 0 360 92" role="img" aria-label="Bốn bước của quy trình trồng trọt: làm đất và bón lót, gieo trồng, chăm sóc và phòng trừ sâu bệnh, thu hoạch">
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="2" y="16" width="74" height="60"/><rect x="96" y="16" width="74" height="60"/><rect x="190" y="16" width="74" height="60"/><rect x="284" y="16" width="74" height="60" fill="#ffd166"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="39" y="42">Làm đất,</text><text x="39" y="58">bón lót</text><text x="133" y="42">Gieo hạt,</text><text x="133" y="58">trồng cây</text><text x="227" y="34">Chăm sóc,</text><text x="227" y="50">trừ sâu</text><text x="227" y="66">bệnh</text><text x="321" y="49">Thu hoạch</text></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M76 46 H89"/><path d="M170 46 H183"/><path d="M264 46 H277"/></g>
<g fill="#9b1c40"><path d="M96 46 l-8 -5 v10 z"/><path d="M190 46 l-8 -5 v10 z"/><path d="M284 46 l-8 -5 v10 z"/></g>
</svg></figure>
<div class="tbl"><table>
<thead><tr><th>Bước</th><th>Công việc</th><th>Mục đích, yêu cầu</th></tr></thead>
<tbody>
<tr><td><b>Làm đất, bón lót</b></td><td>Cày, bừa, đập đất, lên luống, đào hố; bón lót theo hốc, theo hàng hoặc rải mặt ruộng</td><td>Đất tơi xốp, sạch cỏ, hạn chế sâu bệnh trong đất; cung cấp sẵn dinh dưỡng cho rễ</td></tr>
<tr><td><b>Gieo hạt, trồng cây con</b></td><td>Gieo thẳng (lúa, ngô, cải...); hoặc trồng cây con từ vườn ươm</td><td>Trồng cây con giúp tránh điều kiện bất lợi, rút ngắn thời gian ngoài ruộng, tăng hiệu quả dùng đất</td></tr>
<tr><td><b>Chăm sóc, phòng trừ sâu bệnh</b></td><td>Tưới, tiêu, bón thúc, tỉa cành...; vệ sinh đồng ruộng, giống kháng, thuốc bảo vệ thực vật</td><td>Tạo điều kiện cho cây phát triển, hạn chế tối đa sâu bệnh</td></tr>
<tr><td><b>Thu hoạch</b></td><td>Dùng dụng cụ, máy phù hợp từng loại cây</td><td><b>Đúng thời điểm, đúng phương pháp, nhanh gọn, cẩn thận</b></td></tr>
</tbody></table></div>

<h3>II. Cơ giới hoá trong trồng trọt</h3>
<div class="tbl"><table>
<thead><tr><th>Khâu</th><th>Máy, thiết bị</th><th>Lợi ích</th></tr></thead>
<tbody>
<tr><td><b>Làm đất</b> (phổ biến nhất)</td><td>Máy cày, máy bừa, máy lên luống, máy khoan hố</td><td>Rút ngắn thời gian, giải phóng sức lao động</td></tr>
<tr><td><b>Gieo trồng</b></td><td>Máy gieo hạt, máy cấy, máy trồng cây</td><td>Tiết kiệm giống, đảm bảo mật độ, kịp mùa vụ, tăng năng suất</td></tr>
<tr><td><b>Chăm sóc, phòng trừ</b></td><td>Hệ thống tưới, máy phun thuốc, máy bay không người lái</td><td>Giảm độc hại cho người, giảm công, tiết kiệm nước, phân; hiệu quả kinh tế cao</td></tr>
<tr><td><b>Thu hoạch</b></td><td>Máy gặt đập liên hợp, máy thu hoạch ngô, mía...</td><td>Nhanh, giảm tổn thất ngoài đồng, kịp làm vụ sau</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Bốn bước: <b>làm đất – gieo trồng – chăm sóc, phòng trừ – thu hoạch</b>. Cơ giới hoá giúp <b>tăng năng suất lao động, đúng thời vụ, giảm tổn thất</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Bón <b>lót</b> làm trước khi gieo trồng; bón <b>thúc</b> trong quá trình chăm sóc. Phòng trừ sâu bệnh diễn ra <b>suốt vụ</b>, không phải chỉ khi sắp thu hoạch.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Cơ giới hoá hiệu quả cần <b>cánh đồng lớn, bằng phẳng, đồng nhất giống và thời vụ</b>; ruộng manh mún khó đưa máy vào. Dồn điền đổi thửa, liên kết hợp tác xã là điều kiện tổ chức thường được nêu.</div>
`,
      ex: [
        { q: 'Vì sao nhiều vùng rau gieo hạt trong vườn ươm rồi mới trồng cây con ra ruộng?',
          a: '<p>Vườn ươm <b>che chắn mưa nắng, sâu bệnh</b>, dễ chăm sóc nên cây con khoẻ, đều; rút ngắn thời gian cây chiếm đất ngoài ruộng, <b>tăng số vụ</b>, tiết kiệm hạt giống.</p>' },
        { q: 'Nêu hai lợi ích và một hạn chế của việc dùng máy bay không người lái phun thuốc.',
          a: '<p>Lợi ích: người phun không tiếp xúc trực tiếp với thuốc; phun nhanh, đều, tiết kiệm nước, thuốc. Hạn chế: chi phí mua, thuê cao, cần người điều khiển được đào tạo, phụ thuộc gió, mưa.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bước đầu tiên trong quy trình trồng trọt cơ bản là', o: ['thu hoạch.', 'tỉa cành.', 'bón thúc.', 'làm đất, bón lót.'], a: 3, why: 'Chuẩn bị đất trước khi gieo trồng.' },
        { t: 'mc', lv: 1, q: 'Bón lót là bón phân', o: ['vào đất trước khi gieo trồng.', 'khi cây đang ra hoa.', 'sau khi thu hoạch xong và bỏ hoang.', 'trực tiếp lên quả sắp hái.'], a: 0, why: 'Bón lót trước gieo trồng.' },
        { t: 'mc', lv: 2, q: 'Khâu cơ giới hoá phổ biến nhất trên thế giới là', o: ['tỉa hoa.', 'ghép cành.', 'làm đất.', 'bọc quả.'], a: 2, why: 'Làm đất được cơ giới hoá rộng nhất.' },
        { t: 'mc', lv: 2, q: 'Yêu cầu khi thu hoạch sản phẩm trồng trọt là', o: ['càng chậm càng tốt.', 'đúng thời điểm, đúng phương pháp, nhanh gọn, cẩn thận.', 'thu khi quả đã thối.', 'ném sản phẩm xuống đất cho nhanh.'], a: 1, why: 'Thu đúng lúc, đúng cách giảm tổn thất.' },
        { t: 'mc', lv: 3, q: 'Ruộng lúa chín đúng đợt mưa bão sắp đến. Giải pháp cơ giới hoá có lợi nhất là', o: ['gặt tay từng ít một trong hai tuần.', 'dùng máy gặt đập liên hợp thu nhanh, giảm tổn thất.', 'tưới thêm nước cho ruộng.', 'bón thêm đạm.'], a: 1, why: 'Máy gặt đập liên hợp thu hoạch nhanh, kịp trước bão.' },
        { t: 'tf', lv: 2, q: 'Xét quy trình và cơ giới hoá.', it: [
          ['Làm đất giúp hạn chế sâu bệnh tồn tại trong đất.', 1, 'Đúng.'],
          ['Máy gieo hạt giúp đảm bảo mật độ và tiết kiệm giống.', 1, 'Đúng.'],
          ['Cơ giới hoá trong thu hoạch làm tăng tổn thất so với thu thủ công chậm.', 0, 'Sai. Giảm tổn thất nhờ thu nhanh, đúng thời điểm.'],
          ['Phòng trừ sâu bệnh chỉ cần làm sau thu hoạch.', 0, 'Sai. Làm trong suốt quá trình trồng.']
        ] }
      ]
    },
    {
      no: 20, title: 'Công nghệ cao trong thu hoạch và bảo quản sản phẩm trồng trọt',
      aim: 'Học xong bài này em cần: nêu ứng dụng công nghệ cao trong thu hoạch; so sánh bảo quản bằng silo, kho lạnh, chiếu xạ, khí quyển điều chỉnh, plasma lạnh.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Nông sản sau thu hoạch <b>vẫn còn sống</b>: hô hấp, mất nước, bị vi sinh vật tấn công. Mọi cách bảo quản đều tìm cách <b>kìm hãm</b> ba việc đó.</div>

<h3>I. Công nghệ cao trong thu hoạch</h3>
<p>Ứng dụng <b>tự động hoá, cảm biến, trí tuệ nhân tạo</b> (ví dụ robot nhận ra quả chín rồi hái): thu <b>nhanh, chính xác</b>, tiết kiệm công, <b>giảm tổn thất</b>.</p>

<h3>II. Công nghệ cao trong bảo quản</h3>
<div class="tbl"><table>
<thead><tr><th>Công nghệ</th><th>Nguyên lí, đối tượng</th><th>Ưu điểm</th><th>Nhược điểm</th></tr></thead>
<tbody>
<tr><td><b>Kho silo</b></td><td>Chứa số lượng lớn sản phẩm <b>khô</b>: thóc, ngô, đỗ</td><td>Lượng lớn, lâu; nhập, xuất tự động; ngăn động vật, vi sinh vật, môi trường; tiết kiệm công, mặt bằng</td><td>Đầu tư cao</td></tr>
<tr><td><b>Kho lạnh</b></td><td>Nhiệt độ thấp ức chế vi sinh vật, côn trùng và quá trình sinh hoá: <b>rau, quả, hoa</b></td><td>Bảo quản lâu, giữ chất lượng, dễ thiết kế, tăng giá trị</td><td>Chi phí cao, tốn điện</td></tr>
<tr><td><b>Chiếu xạ</b></td><td><b>Bức xạ ion hoá</b> xuyên qua sản phẩm diệt vi khuẩn, kí sinh trùng</td><td>Xử lí lượng lớn, thực phẩm an toàn, ngăn lây lan dịch hại</td><td>Không diệt hết vi sinh vật, virus; thiết bị đắt, người vận hành trình độ cao, an toàn nghiêm ngặt</td></tr>
<tr><td><b>Khí quyển điều chỉnh</b></td><td><b>Loại bỏ hoặc bổ sung khí</b> để đổi thành phần không khí quanh sản phẩm: rau, quả</td><td>Hiệu quả cao, lâu, chất lượng tốt</td><td>Hệ thống phức tạp, tốn kém, vận hành khó</td></tr>
<tr><td><b>Plasma lạnh</b></td><td>Chùm plasma diệt nấm, vi sinh vật <b>trên bề mặt</b> mà không đổi cấu trúc, thành phần bên trong</td><td>Giữ hương vị, độ tươi; không độc; nhanh, công suất lớn</td><td><b>Chỉ khử trùng bề mặt</b></td></tr>
</tbody></table></div>
<div class="eq">C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6O<sub>2</sub> → 6CO<sub>2</sub> + 6H<sub>2</sub>O + năng lượng<span class="nm">hô hấp làm hao chất khô: giảm nhiệt, giảm O₂, tăng CO₂ đều làm chậm phản ứng này</span></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Sản phẩm khô, số lượng lớn: <b>silo</b>; rau quả hoa tươi: <b>kho lạnh, khí quyển điều chỉnh</b>; khử khuẩn: <b>chiếu xạ</b> (xuyên sâu), <b>plasma lạnh</b> (bề mặt).</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Chiếu xạ <b>không làm thực phẩm nhiễm phóng xạ</b> khi đúng liều, nhưng cũng <b>không diệt được hết</b> vi sinh vật, virus. Kho lạnh không phải càng lạnh càng tốt: nhiều quả nhiệt đới (chuối) bị <b>tổn thương lạnh</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Khí quyển điều chỉnh khi bao gói bằng màng chọn lọc gọi là <b>MAP</b>. Quả hô hấp đột biến (chuối, xoài) chín nhanh khi có khí <b>ethylene</b>: bảo quản cần hút ethylene; ngược lại muốn chín đồng loạt thì ủ với ethylene.</div>
`,
      ex: [
        { q: 'Hợp tác xã trồng thóc và rau xà lách. Chọn công nghệ bảo quản cho từng loại và giải thích.',
          a: '<p>Thóc khô, lượng lớn: <b>kho silo</b> (bảo quản lâu, tự động nhập xuất, chống chuột, mọt, ẩm). Xà lách tươi dễ héo, hô hấp mạnh: <b>kho lạnh</b> (có thể kết hợp khí quyển điều chỉnh) để chậm hô hấp, hạn chế vi sinh vật.</p>' },
        { q: 'Vì sao hạ nhiệt độ làm rau quả tươi lâu hơn?',
          a: '<p>Nhiệt độ thấp làm <b>enzyme hoạt động chậm</b> nên hô hấp, chín, già hoá chậm; vi sinh vật, côn trùng ngừng hoặc giảm hoạt động; thoát hơi nước cũng giảm khi giữ ẩm tốt.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Kho silo thích hợp bảo quản', o: ['hoa tươi.', 'dâu tây chín.', 'thóc, ngô, đỗ khô.', 'rau muống tươi.'], a: 2, why: 'Silo dành cho sản phẩm dạng khô số lượng lớn.' },
        { t: 'mc', lv: 2, q: 'Công nghệ bảo quản dùng bức xạ ion hoá xuyên qua sản phẩm là', o: ['chiếu xạ.', 'kho lạnh.', 'plasma lạnh.', 'kho silo.'], a: 0, why: 'Đúng nguyên lí chiếu xạ.' },
        { t: 'mc', lv: 2, q: 'Hạn chế chính của công nghệ plasma lạnh là', o: ['làm nấu chín sản phẩm.', 'để lại chất độc cho người dùng.', 'rất mất thời gian.', 'chỉ khử trùng được bề mặt.'], a: 3, why: 'Plasma chỉ tác động bề mặt.' },
        { t: 'mc', lv: 2, q: 'Bảo quản bằng khí quyển điều chỉnh tác động chủ yếu vào', o: ['màu của bao bì.', 'thành phần khí xung quanh sản phẩm.', 'độ cứng của kho.', 'giống cây ban đầu.'], a: 1, why: 'Thay đổi thành phần khí để kéo dài thời gian bảo quản.' },
        { t: 'mc', lv: 3, q: 'Vì sao giảm nồng độ O<sub>2</sub> trong kho giúp quả lâu hỏng?', o: ['O<sub>2</sub> là chất độc cho quả.', 'Hô hấp của quả và vi sinh vật hiếu khí bị chậm lại.', 'Quả bắt đầu quang hợp mạnh.', 'Nước trong quả bay hơi nhanh hơn.'], a: 1, why: 'Ít O<sub>2</sub> làm hô hấp hiếu khí chậm.' },
        { t: 'tf', lv: 2, q: 'Xét công nghệ thu hoạch, bảo quản.', it: [
          ['Robot hái quả có thể dùng cảm biến và trí tuệ nhân tạo.', 1, 'Đúng.'],
          ['Kho lạnh tiêu tốn nhiều điện năng.', 1, 'Đúng.'],
          ['Chiếu xạ diệt hoàn toàn mọi virus.', 0, 'Sai. Không diệt được hoàn toàn.'],
          ['Mọi loại quả đều bảo quản tốt nhất ở gần 0 °C.', 0, 'Sai. Quả nhiệt đới có thể bị tổn thương lạnh.']
        ] }
      ]
    },
    {
      no: 21, title: 'Chế biến sản phẩm trồng trọt',
      aim: 'Học xong bài này em cần: nêu mục đích chế biến; trình bày các phương pháp thông thường và công nghệ cao trong chế biến sản phẩm trồng trọt.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Chế biến biến "hàng tươi dễ hỏng, bán rẻ" thành <b>hàng để lâu, nhiều món, giá cao hơn</b>.</div>

<h3>I. Mục đích</h3>
<ul>
<li>Duy trì, <b>nâng cao chất lượng và giá trị</b> sản phẩm.</li>
<li><b>Đa dạng</b> sản phẩm, đáp ứng nhu cầu.</li>
<li><b>Kéo dài thời gian sử dụng</b>, thuận tiện bảo quản.</li>
<li>Tăng thu nhập, phục vụ sản xuất.</li>
</ul>

<h3>II. Phương pháp thông thường</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Phương pháp</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td><b>Sấy khô</b> (sấy lò)</td><td>Mít, chuối, khoai lang sấy</td></tr>
<tr><td><b>Nghiền bột mịn, làm tinh bột</b></td><td>Tinh bột nghệ, tinh bột sắn, bột gạo</td></tr>
<tr><td><b>Muối chua</b> (vi sinh vật lên men)</td><td>Dưa cải, cà muối: giữ lâu hơn, thơm ngon hơn</td></tr>
</tbody></table></div>
<div class="eq">Củ sắn → rửa, gọt → nghiền → lọc bỏ bã → lắng lấy tinh bột → phơi, sấy → đóng gói<span class="nm">quy trình làm tinh bột phổ biến</span></div>

<h3>III. Công nghệ cao trong chế biến</h3>
<div class="tbl"><table>
<thead><tr><th>Công nghệ</th><th>Nguyên lí</th><th>Ưu điểm</th><th>Nhược điểm</th></tr></thead>
<tbody>
<tr><td><b>Sấy lạnh</b></td><td>Không khí <b>rất khô</b> ở nhiệt độ <b>thấp</b> hơn sấy thường</td><td>Giữ màu, mùi vị, hình dạng; bảo quản lâu</td><td>Đầu tư lớn, phạm vi ứng dụng hẹp</td></tr>
<tr><td><b>Áp suất cao</b></td><td>Nước tinh khiết ở <b>áp suất cao, 4 – 10 °C</b> làm bất hoạt vi khuẩn, virus, nấm</td><td>Không dùng hoá chất; giữ vitamin, dinh dưỡng, cấu trúc; tác động đều; ít tốn năng lượng; dùng lâu hơn</td><td>Đắt; sau xử lí vẫn phải giữ lạnh; kém hiệu quả với rau</td></tr>
<tr><td><b>Chiên chân không</b></td><td>Chiên trong môi trường <b>chân không</b> (nước sôi ở nhiệt độ thấp)</td><td>Sản phẩm giòn, giữ màu, mùi vị, dinh dưỡng, bảo quản được lâu</td><td>Đầu tư lớn, hợp quy mô chế biến lớn</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Thông thường: <b>sấy khô, nghiền bột/tinh bột, muối chua</b>. Công nghệ cao: <b>sấy lạnh, áp suất cao, chiên chân không</b>: cùng mục tiêu giữ chất lượng, kéo dài thời gian dùng.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Áp suất cao</b> xử lí ở nhiệt độ thấp (4 – 10 °C), không phải tiệt trùng bằng nhiệt như đồ hộp. <b>Muối chua</b> dựa vào lên men, không phải sấy.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Muối chua: vi khuẩn lactic chuyển đường thành <b>acid lactic</b> (C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> → 2CH<sub>3</sub>CHOHCOOH), pH giảm ức chế vi khuẩn gây thối. Chiên chân không: áp suất thấp làm nước sôi dưới 100 °C nên dầu chiên ở nhiệt độ thấp hơn, giảm biến đổi chất.</div>
`,
      ex: [
        { q: 'Mùa vải chín rộ, giá rẻ. Đề xuất hai cách chế biến để tăng giá trị và giải thích.',
          a: '<p><b>Sấy</b> (vải khô, hoặc sấy lạnh giữ màu và vị) giúp để lâu, bán trái vụ; <b>đóng hộp, làm nước ép</b> đa dạng sản phẩm. Cả hai giảm hư hỏng, tăng giá bán, mở rộng thị trường.</p>' },
        { q: 'So sánh sấy thường và sấy lạnh.',
          a: '<p>Sấy thường: không khí nóng, rẻ, nhanh phổ biến nhưng dễ mất màu, mùi, vitamin. Sấy lạnh: không khí khô ở nhiệt độ thấp, giữ màu, mùi vị, hình dạng tốt hơn nhưng thiết bị đắt, ít loại sản phẩm áp dụng.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Phương pháp chế biến dựa vào hoạt động lên men của vi sinh vật là', o: ['sấy khô.', 'muối chua.', 'chiên chân không.', 'nghiền bột.'], a: 1, why: 'Muối chua là lên men lactic.' },
        { t: 'mc', lv: 1, q: 'Mục đích nào <b>không</b> thuộc chế biến sản phẩm trồng trọt?', o: ['Tăng giá trị sản phẩm.', 'Kéo dài thời gian sử dụng.', 'Đa dạng sản phẩm.', 'Làm sản phẩm nhanh hỏng hơn.'], a: 3, why: 'Chế biến nhằm giảm hư hỏng.' },
        { t: 'mc', lv: 2, q: 'Công nghệ sấy bằng không khí rất khô ở nhiệt độ thấp là', o: ['sấy lạnh.', 'sấy lò than.', 'phơi nắng.', 'chiên ngập dầu.'], a: 0, why: 'Đó là sấy lạnh.' },
        { t: 'mc', lv: 2, q: 'Nhiệt độ thường dùng trong công nghệ xử lí áp suất cao là', o: ['−40 – −30 °C.', '4 – 10 °C.', '60 – 70 °C.', '121 °C.'], a: 1, fix: 1, why: 'Xử lí ở 4 – 10 °C.' },
        { t: 'mc', lv: 3, q: 'Xưởng muốn làm mít giòn giữ màu vàng đẹp, vị tự nhiên, vốn đầu tư lớn được. Công nghệ phù hợp là', o: ['phơi trên đường nhựa.', 'muối chua.', 'chiên chân không hoặc sấy lạnh.', 'nghiền tinh bột.'], a: 2, why: 'Cả hai giữ màu, mùi vị tốt.' },
        { t: 'tf', lv: 2, q: 'Xét chế biến sản phẩm trồng trọt.', it: [
          ['Làm tinh bột nghệ là một cách chế biến.', 1, 'Đúng.'],
          ['Xử lí áp suất cao không cần dùng hoá chất bảo quản.', 1, 'Đúng.'],
          ['Sản phẩm sau xử lí áp suất cao để ngoài nắng được cả năm.', 0, 'Sai. Vẫn cần bảo quản lạnh.'],
          ['Chiên chân không phù hợp nhất với quy mô gia đình rất nhỏ.', 0, 'Sai. Thiết bị đắt, hợp quy mô lớn.']
        ] }
      ]
    },
    {
      no: 22, title: 'Dự án trồng hoa trong chậu',
      aim: 'Học xong bài này em cần: lập kế hoạch và thực hiện dự án trồng hoa trong chậu; tính chi phí, đánh giá kết quả và báo cáo.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Làm như một người làm vườn thật: <b>chọn hoa → chuẩn bị chậu, giá thể → trồng → chăm → đánh giá, tính tiền lời lỗ</b>. Đây là khung dự án để tham khảo; yêu cầu cụ thể theo sách và giáo viên.</div>

<h3>I. Lập kế hoạch</h3>
<div class="tbl"><table>
<thead><tr><th>Nội dung</th><th>Gợi ý</th></tr></thead>
<tbody>
<tr><td>Chọn loại hoa</td><td>Dễ trồng, hợp mùa và vị trí nắng: hoa mười giờ, dừa cạn, vạn thọ, cúc</td></tr>
<tr><td>Chậu</td><td>Cỡ vừa với bộ rễ, <b>có lỗ thoát nước</b></td></tr>
<tr><td>Giá thể</td><td>Đất sạch + xơ dừa đã xử lí + trấu hun + phân hữu cơ hoai (phối theo nhu cầu cây)</td></tr>
<tr><td>Giống</td><td>Hạt hoặc cây con khoẻ, sạch bệnh</td></tr>
<tr><td>Lịch, phân công</td><td>Lịch tưới, bón, ghi nhật kí; phân việc từng người</td></tr>
<tr><td>Chi phí dự kiến</td><td>Chậu, giá thể, giống, phân, dụng cụ</td></tr>
</tbody></table></div>

<h3>II. Thực hiện</h3>
<ol>
<li>Cho giá thể vào chậu (chừa mép khoảng 2 – 3 cm).</li>
<li>Gieo hạt hoặc trồng cây con, nén nhẹ gốc.</li>
<li>Tưới giữ ẩm, đặt nơi đủ sáng theo loại hoa.</li>
<li>Bón thúc đúng thời điểm, tỉa ngọn để nhiều nhánh, nhiều hoa.</li>
<li>Theo dõi sâu bệnh: ưu tiên bắt tay, chế phẩm sinh học.</li>
</ol>

<h3>III. Đánh giá, báo cáo</h3>
<p>Tỉ lệ cây sống, số hoa, hình thức chậu; <b>chi phí – doanh thu – lợi nhuận</b>; bài học rút ra, đề xuất cải tiến. Báo cáo kèm ảnh theo các mốc.</p>
<div class="eq">Lợi nhuận = Doanh thu − Tổng chi phí<span class="nm">hiệu quả = lợi nhuận : tổng chi phí</span></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Dự án gồm: <b>kế hoạch – chuẩn bị – trồng, chăm sóc – đánh giá, báo cáo</b>. Chậu phải <b>thoát nước</b>, giá thể <b>tơi xốp, sạch</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Tưới quá nhiều làm <b>úng rễ</b>; trồng hoa ưa nắng (mười giờ) ở chỗ râm sẽ ít hoa. Khi tính lãi phải tính cả công và hao hụt cây chết.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Đề dạng thiết kế dự án thường chấm theo: <b>mục tiêu rõ – phương án kĩ thuật có cơ sở – kế hoạch, kinh phí – tiêu chí đánh giá – an toàn, môi trường</b>. Nêu được biện pháp ra hoa đúng dịp (bấm ngọn, điều khiển ánh sáng) sẽ được điểm sáng tạo.</div>
`,
      ex: [
        { q: 'Nhóm trồng 20 chậu vạn thọ, chi phí: chậu, giá thể 200 000 đ; giống 40 000 đ; phân, khác 60 000 đ. Bán được 18 chậu, mỗi chậu 25 000 đ. Tính lợi nhuận và hiệu quả.',
          a: '<p>Tổng chi = 300 000 đ. Doanh thu = 18 × 25 000 = 450 000 đ. Lợi nhuận = <b>150 000 đ</b>. Hiệu quả = 150 000 : 300 000 = <b>50%</b>.</p>' },
        { q: 'Cây hoa dừa cạn vàng lá, rễ thối sau tuần mưa. Nêu nguyên nhân và cách khắc phục.',
          a: '<p><b>Úng nước</b> làm rễ thiếu oxygen, nấm phát triển. Khắc phục: kiểm tra lỗ thoát, trộn thêm trấu hun, perlite cho thoáng, giảm tưới, đưa chậu nơi che mưa, cắt rễ thối.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Chậu trồng hoa cần có lỗ ở đáy để', o: ['trang trí.', 'thoát nước, tránh úng rễ.', 'cho sâu vào đất.', 'làm đất khô cứng.'], a: 1, why: 'Thoát nước thừa.' },
        { t: 'mc', lv: 2, q: 'Giá thể trồng hoa chậu tốt thường là', o: ['đất sét nén chặt.', 'cát biển nhiễm mặn.', 'phân tươi nguyên chất.', 'hỗn hợp đất sạch, xơ dừa xử lí, trấu hun, phân hoai.'], a: 3, why: 'Tơi xốp, thoáng, đủ dinh dưỡng.' },
        { t: 'mc', lv: 2, q: 'Bước nên làm <b>đầu tiên</b> trong dự án trồng hoa trong chậu là', o: ['lập kế hoạch: chọn hoa, vật liệu, lịch, kinh phí.', 'bán hoa.', 'viết báo cáo tổng kết.', 'bón thúc.'], a: 0, why: 'Dự án bắt đầu từ kế hoạch.' },
        { t: 'mc', lv: 3, q: 'Tổng chi 400 000 đ, doanh thu 520 000 đ. Lợi nhuận là', o: ['80 000 đ.', '100 000 đ.', '120 000 đ.', '920 000 đ.'], a: 2, fix: 1, why: '520 000 − 400 000 = 120 000 đ.' },
        { t: 'mc', lv: 3, q: 'Muốn cây hoa nhiều nhánh, nhiều nụ, biện pháp thường dùng là', o: ['để cây thiếu sáng.', 'bấm ngọn đúng thời điểm.', 'không tưới nước.', 'đổ muối vào chậu.'], a: 1, why: 'Bấm ngọn phá ưu thế đỉnh, kích thích chồi bên.' },
        { t: 'tf', lv: 2, q: 'Xét dự án trồng hoa.', it: [
          ['Nên chọn loại hoa phù hợp mùa và lượng ánh sáng nơi trồng.', 1, 'Đúng.'],
          ['Ghi nhật kí giúp đánh giá và rút kinh nghiệm.', 1, 'Đúng.'],
          ['Tưới càng nhiều thì cây hoa càng khoẻ.', 0, 'Sai. Thừa nước gây úng.'],
          ['Khi tính lợi nhuận không cần tính chi phí giống.', 0, 'Sai. Phải tính đủ chi phí.']
        ] }
      ]
    }
  ]
});
