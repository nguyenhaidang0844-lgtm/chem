/* Công nghệ 11 · Cơ khí · Chương 2 Vật liệu cơ khí (Bài 3–6). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). Chỗ trang nguồn sai vật lí đã sửa (dẫn điện do electron tự do; mẫu dẹt nhiều khi đập là dẻo hơn). */
CN.chapter({
  book: 'cn11-ck', ch: 2, title: 'Vật liệu cơ khí',
  lead: 'Yêu cầu và phân loại vật liệu cơ khí; kim loại và hợp kim; vật liệu phi kim loại; vật liệu mới như nano, composite, cơ tính biến thiên và hợp kim nhớ hình.',
  lessons: [
    {
      no: 3, title: 'Tổng quan về vật liệu cơ khí',
      aim: 'Học xong bài này em cần: nêu được khái niệm vật liệu cơ khí; trình bày ba yêu cầu chung đối với vật liệu cơ khí; phân loại được vật liệu cơ khí thành ba nhóm; bước đầu chọn vật liệu cho một chi tiết dựa trên yêu cầu.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Muốn làm một chi tiết phải trả lời: <b>nó cần chịu gì</b> (lực, nhiệt, ăn mòn), <b>gia công kiểu gì</b> và <b>tốn bao nhiêu</b>. Ba câu hỏi ấy chính là ba yêu cầu đối với vật liệu cơ khí.</div>

<h3>I. Khái niệm vật liệu cơ khí</h3>
<div class="box"><p><b>Vật liệu cơ khí</b> là vật liệu dùng trong <b>sản xuất cơ khí</b> (thiết bị, máy móc…) và nhiều lĩnh vực khác như giao thông, y tế, xây dựng, kĩ thuật điện, công nghiệp hóa học. Chúng rất đa dạng: kim loại, chất dẻo, composite…</p></div>

<h3>II. Yêu cầu chung đối với vật liệu cơ khí</h3>
<div class="tbl"><table>
<thead><tr><th>Yêu cầu</th><th>Nội dung</th><th>Ví dụ câu hỏi khi chọn</th></tr></thead>
<tbody>
<tr><td><b>Tính sử dụng</b></td><td>Đáp ứng điều kiện làm việc qua <b>tính chất cơ học, vật lí, hóa học</b></td><td>Chịu được tải, nhiệt, mài mòn, ăn mòn không?</td></tr>
<tr><td><b>Tính công nghệ</b></td><td>Có thể <b>gia công bằng nhiều phương pháp</b> để đạt chất lượng sản phẩm</td><td>Đúc, rèn, hàn, cắt gọt được không?</td></tr>
<tr><td><b>Tính kinh tế</b></td><td>Chi phí hợp lí nhưng vẫn đạt yêu cầu sử dụng và công nghệ</td><td>Giá vật liệu và gia công có phù hợp?</td></tr>
</tbody></table></div>

<h3>III. Phân loại vật liệu cơ khí</h3>
<p>Theo <b>cấu tạo và tính chất</b>, vật liệu cơ khí chia thành <b>3 nhóm</b>:</p>
<div class="tbl narrow"><table>
<thead><tr><th>Nhóm</th><th>Gồm</th></tr></thead>
<tbody>
<tr><td><b>Kim loại và hợp kim</b></td><td>Thép, gang, nhôm, đồng, nickel… và hợp kim của chúng; dùng chủ yếu trong cơ khí</td></tr>
<tr><td><b>Phi kim loại</b></td><td>Chất dẻo, cao su, gỗ…</td></tr>
<tr><td><b>Vật liệu mới</b></td><td>Ngoài danh mục truyền thống: vật liệu nano, composite, polymer tiên tiến…; tính chất vượt trội, có thể thay đổi đặc tính khi bị kích thích bên ngoài</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Ba yêu cầu: <b>sử dụng – công nghệ – kinh tế</b>. Ba nhóm: <b>kim loại và hợp kim – phi kim loại – vật liệu mới</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>"Tính sử dụng" gồm tính chất <b>cơ, lí, hóa</b>; còn khả năng đúc, rèn, hàn, cắt gọt thuộc <b>tính công nghệ</b>. Đừng đổi chỗ hai yêu cầu này.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Chọn vật liệu là bài toán <b>cân bằng ba yêu cầu</b>. Ví dụ bánh răng: trong hộp số ô tô chọn <b>thép hợp kim nhiệt luyện</b> vì tải lớn, chịu mài mòn; trong máy in lại chọn <b>nhựa nhiệt dẻo</b> vì tải nhỏ, cần êm, nhẹ, đúc phun hàng loạt rẻ. Bài tự luận nên nêu rõ điều kiện làm việc rồi lần lượt đối chiếu từng yêu cầu.</div>
`,
      ex: [
        { q: 'Chọn vật liệu cho lưỡi dao tiện cắt thép và cho vỏ cách điện của ổ cắm. Giải thích theo ba yêu cầu.',
          a: '<ul><li><b>Lưỡi dao tiện:</b> thép dụng cụ (hoặc hợp kim cứng): cứng, chịu mài mòn, chịu nhiệt (tính sử dụng); nhiệt luyện, mài được (công nghệ); giá hợp lí so với tuổi bền.</li><li><b>Vỏ ổ cắm:</b> nhựa (thường là nhựa nhiệt rắn hoặc nhựa chịu nhiệt): cách điện, chịu nhiệt; ép khuôn dễ, rẻ khi sản xuất loạt.</li></ul>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Yêu cầu chung đối với vật liệu cơ khí gồm', o: ['tính sử dụng, tính công nghệ, tính kinh tế.', 'tính thẩm mĩ, tính thời trang, tính giải trí.', 'tính cơ học, tính lịch sử, tính xã hội.', 'chỉ cần giá rẻ.'], a: 0, why: 'Vật liệu cơ khí phải đáp ứng tính sử dụng, tính công nghệ và tính kinh tế.' },
        { t: 'mc', lv: 1, q: 'Dựa trên cấu tạo và tính chất, vật liệu cơ khí được chia thành mấy nhóm?', o: ['2.', '4.', '3.', '5.'], a: 2, why: 'Ba nhóm: kim loại và hợp kim, phi kim loại, vật liệu mới.' },
        { t: 'mc', lv: 2, q: 'Khả năng gia công vật liệu bằng nhiều phương pháp để đảm bảo chất lượng sản phẩm là yêu cầu về', o: ['tính sử dụng.', 'tính công nghệ.', 'tính kinh tế.', 'tính thẩm mĩ.'], a: 1, why: 'Đó là tính công nghệ.' },
        { t: 'mc', lv: 2, q: 'Vật liệu nào sau đây thuộc nhóm vật liệu mới?', o: ['Gang xám.', 'Cao su thiên nhiên.', 'Thép carbon.', 'Vật liệu nano.'], a: 3, why: 'Vật liệu nano, composite, polymer tiên tiến là vật liệu mới.' },
        { t: 'mc', lv: 3, q: 'Một chi tiết làm việc trong môi trường nước biển. Khi chọn vật liệu cần ưu tiên tính chất nào trong yêu cầu sử dụng?', o: ['Khả năng chống ăn mòn (tính chất hóa học).', 'Màu sắc đẹp.', 'Dễ mua ở địa phương.', 'Khối lượng riêng càng lớn càng tốt.'], a: 0, why: 'Môi trường nước biển ăn mòn mạnh nên tính chống ăn mòn là yêu cầu sử dụng quan trọng.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về vật liệu cơ khí.', it: [
          ['Vật liệu cơ khí chỉ dùng trong sản xuất cơ khí, không dùng ở lĩnh vực khác.', 0, 'Sai. Còn dùng trong xây dựng, điện, y tế, giao thông, hóa học…'],
          ['Tính chất cơ học, vật lí, hóa học thuộc yêu cầu về tính sử dụng.', 1, 'Đúng.'],
          ['Chất dẻo, cao su, gỗ thuộc nhóm vật liệu phi kim loại.', 1, 'Đúng.'],
          ['Vật liệu mới là các vật liệu truyền thống được dùng lâu đời.', 0, 'Sai. Vật liệu mới nằm ngoài danh mục vật liệu truyền thống.']
        ] }
      ]
    },
    {
      no: 4, title: 'Vật liệu kim loại và hợp kim',
      aim: 'Học xong bài này em cần: phân loại được vật liệu kim loại và hợp kim; trình bày tính chất cơ bản của chúng; nêu đặc điểm, ứng dụng của một số kim loại, hợp kim thông dụng; biết cách nhận biết đơn giản tính chất vật liệu.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Trong xưởng cơ khí, <b>sắt và hợp kim sắt</b> (thép, gang) là "vật liệu chủ lực" vì rẻ và bền; <b>kim loại màu</b> (nhôm, đồng, nickel…) được chọn khi cần nhẹ, dẫn điện, chống ăn mòn hoặc đẹp.</div>

<h3>I. Phân loại</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Nhóm</th><th>Gồm</th><th>Đặc điểm chung</th></tr></thead>
<tbody>
<tr><td><b>Sắt và hợp kim của sắt</b></td><td>Fe, thép, gang</td><td>Rẻ hơn, dùng nhiều nhất trong cơ khí</td></tr>
<tr><td><b>Kim loại và hợp kim màu</b></td><td>Al, Cu, Ni, Zn, Cr… và hợp kim</td><td>Độ bền, độ dẻo, chống ăn mòn, tính trang trí tốt</td></tr>
</tbody></table></div>

<h3>II. Tính chất cơ bản</h3>
<ul>
<li><b>Cơ học:</b> dẻo, đàn hồi, có độ bền kéo, bền nén, độ cứng; có ánh kim, dát mỏng được. Khác nhau tùy thành phần.</li>
<li><b>Vật lí:</b> khối lượng riêng, nhiệt độ nóng chảy, tính giãn nở, <b>dẫn nhiệt, dẫn điện</b> (nhờ electron tự do), từ tính (chỉ một số kim loại như sắt, nickel).</li>
<li><b>Hóa học:</b> sắt và hợp kim sắt <b>dễ bị oxi hóa, ăn mòn</b> trong môi trường acid, muối; phần lớn kim loại màu khó bị oxi hóa, không gỉ.</li>
<li><b>Công nghệ:</b> xem bảng dưới.</li>
</ul>
<div class="tbl narrow"><table>
<thead><tr><th>Vật liệu</th><th>Tính công nghệ</th></tr></thead>
<tbody>
<tr><td><b>Thép</b></td><td>Rèn, cắt gọt, đột dập, hàn, mài tốt; <b>đúc kém</b></td></tr>
<tr><td><b>Gang</b></td><td><b>Đúc tốt</b>; không rèn, dập được</td></tr>
<tr><td><b>Kim loại và hợp kim màu</b></td><td>Rèn, dập, cán, ép, cắt gọt tốt (vì dẻo); đồng và hợp kim đồng đúc tốt</td></tr>
</tbody></table></div>

<h3>III. Một số vật liệu thông dụng</h3>
<div class="tbl"><table>
<thead><tr><th>Vật liệu</th><th>Thành phần</th><th>Tính chất nổi bật</th><th>Ứng dụng</th></tr></thead>
<tbody>
<tr><td><b>Gang</b></td><td>Fe + C, C &gt; 2,14 % (thường đến khoảng 4,3 %)</td><td>Giòn, màu xám, đúc tốt, không rèn dập được</td><td>Vỏ động cơ, vỏ máy công nghiệp, bạc trượt</td></tr>
<tr><td><b>Thép carbon</b></td><td>Fe + C (&lt; 2,14 %), có Si, Mn, P, S</td><td>Cơ tính tổng hợp cao, biến dạng dẻo tốt, chống ăn mòn kém</td><td>"Xương sống" công nghiệp: dụng cụ cắt, khuôn dập, dụng cụ đo</td></tr>
<tr><td><b>Thép hợp kim</b></td><td>Thép thêm Mn, Si, Cr, Ni, Ti…</td><td>Nhiệt luyện tốt, bền ở nhiệt độ cao, chống ăn mòn tốt</td><td>Chi tiết chịu lực, chịu nhiệt, chịu ăn mòn</td></tr>
<tr><td><b>Nhôm, hợp kim nhôm</b></td><td>Al + Cu, Mn, Si, Mg…</td><td>Nhẹ, dẻo, dẫn điện và nhiệt tốt; hợp kim cứng, bền, chống ăn mòn hơn nhôm nguyên chất</td><td>Máy bay, đóng tàu, khuôn mẫu, chi tiết cần nhẹ</td></tr>
<tr><td><b>Đồng, hợp kim đồng</b></td><td>Cu + nguyên tố khác (Sn, Zn…)</td><td>Dẻo, bền, dẫn điện, dẫn nhiệt tốt</td><td>Ổ trượt, bánh răng, bánh vít</td></tr>
<tr><td><b>Nickel, hợp kim nickel</b></td><td>Ni + nguyên tố khác</td><td>Chống mài mòn, chống ăn mòn tốt</td><td>Thép không gỉ, nam châm</td></tr>
</tbody></table></div>

<h3>IV. Nhận biết đơn giản tính chất vật liệu</h3>
<ol>
<li><b>Quan sát màu sắc và mặt gãy</b> của mẫu.</li>
<li><b>Bẻ đoạn dây</b> bằng tay để so tính cứng, tính dẻo.</li>
<li><b>Đập búa</b> vào đầu mẫu: mẫu bị <b>dẹt nhiều hơn là dẻo hơn</b> (kém cứng hơn).</li>
<li>Đập mạnh: mẫu <b>dễ gãy, vỡ là giòn hơn</b>.</li>
<li><b>Xác định khối lượng riêng</b> (khối lượng của một đơn vị thể tích) để biết nặng, nhẹ.</li>
</ol>
<div class="key"><b class="lbl">Ghi nhớ</b>Mốc carbon <b>2,14 %</b>: dưới là <b>thép</b>, trên là <b>gang</b>. Gang <b>đúc tốt, giòn, không rèn</b>; thép <b>rèn, hàn tốt, đúc kém</b>; sắt thép dễ gỉ, kim loại màu chống ăn mòn tốt hơn.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><ul>
<li>Gang <b>không rèn, không dập</b> được dù cứng.</li>
<li>Không phải kim loại nào cũng có <b>từ tính</b> (nhôm, đồng không bị nam châm hút).</li>
<li>Đập búa mà mẫu <b>bẹp nhiều</b> nghĩa là <b>mềm, dẻo</b>, không phải cứng.</li>
</ul></div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Nhôm có khối lượng riêng khoảng <b>2,7 g/cm<sup>3</sup></b>, thép khoảng <b>7,8 g/cm<sup>3</sup></b>: cùng thể tích, chi tiết nhôm nhẹ gần bằng một phần ba. Thay thép bằng hợp kim nhôm trong thân vỏ xe giúp <b>giảm khối lượng, tiết kiệm nhiên liệu</b>, đổi lại giá cao hơn và khó hàn hơn. Nêu được cả lợi và hạn chế là điểm cộng.</div>
`,
      ex: [
        { q: 'Một chi tiết bằng thép dài 200 mm, tiết diện 20 mm × 10 mm. Tính khối lượng; nếu thay bằng hợp kim nhôm (2,7 g/cm<sup>3</sup>) thì nhẹ hơn bao nhiêu gam? Lấy khối lượng riêng thép 7,8 g/cm<sup>3</sup>.',
          a: '<p>Thể tích V = 20 × 2 × 1 = 40 cm<sup>3</sup>. Khối lượng thép m<sub>1</sub> = 40 × 7,8 = <b>312 g</b>; hợp kim nhôm m<sub>2</sub> = 40 × 2,7 = <b>108 g</b>. Nhẹ hơn <b>204 g</b>.</p>' },
        { q: 'Vì sao thân động cơ cỡ lớn thường đúc bằng gang mà không rèn?',
          a: '<p>Gang <b>đúc tốt</b> nên dễ tạo hình khối phức tạp (nhiều hốc, đường nước, đường dầu), giá rẻ, chịu mài mòn và giảm rung tốt; gang <b>không rèn, dập được</b> nên phải đúc.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Gang là hợp kim của sắt và carbon với hàm lượng carbon', o: ['nhỏ hơn 0,1 %.', 'khoảng 10 %.', 'lớn hơn 2,14 %.', 'lớn hơn 20 %.'], a: 2, why: 'Gang có hàm lượng carbon lớn hơn 2,14 %; thép carbon có dưới 2,14 %.' },
        { t: 'mc', lv: 1, q: 'Kim loại nào sau đây thuộc nhóm kim loại màu?', o: ['Nhôm.', 'Gang.', 'Thép carbon.', 'Sắt.'], a: 0, why: 'Nhôm, đồng, nickel, kẽm, chromium và hợp kim của chúng là kim loại, hợp kim màu.' },
        { t: 'mc', lv: 2, q: 'Vật liệu có tính đúc tốt nhưng không rèn, dập được là', o: ['thép carbon.', 'gang.', 'nhôm nguyên chất.', 'đồng nguyên chất.'], a: 1, why: 'Gang đúc tốt nhưng giòn, không rèn dập được.' },
        { t: 'mc', lv: 2, q: 'Thép không gỉ và nam châm là ứng dụng tiêu biểu của', o: ['kẽm.', 'chì.', 'gang xám.', 'nickel và hợp kim nickel.'], a: 3, why: 'Nickel chống mài mòn, chống ăn mòn tốt, dùng trong thép không gỉ và nam châm.' },
        { t: 'mc', lv: 3, q: 'Đập búa cùng lực vào đầu hai mẫu kim loại kích thước bằng nhau, mẫu X bẹp nhiều hơn mẫu Y. Kết luận đúng là', o: ['X cứng hơn Y.', 'X dẻo hơn, kém cứng hơn Y.', 'X giòn hơn Y.', 'X có khối lượng riêng lớn hơn.'], a: 1, why: 'Biến dạng nhiều hơn chứng tỏ mềm, dẻo hơn.' },
        { t: 'mc', lv: 2, q: 'Phát biểu đúng về thép là', o: ['đúc tốt hơn gang.', 'rèn, hàn, cắt gọt tốt.', 'không thể gia công cắt gọt.', 'không bao giờ bị gỉ.'], a: 1, why: 'Thép rèn, cắt gọt, đột dập, hàn, mài tốt nhưng đúc kém và dễ bị ăn mòn.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về kim loại và hợp kim.', it: [
          ['Sắt và hợp kim của sắt thường rẻ hơn kim loại và hợp kim màu nên dùng nhiều hơn trong cơ khí.', 1, 'Đúng.'],
          ['Hợp kim nhôm cứng và bền hơn, chống ăn mòn tốt hơn nhôm nguyên chất.', 1, 'Đúng theo bài.'],
          ['Thép carbon có khả năng chống ăn mòn rất tốt.', 0, 'Sai. Thép carbon chống ăn mòn kém.'],
          ['Mọi kim loại đều bị nam châm hút.', 0, 'Sai. Chỉ một số kim loại có từ tính mạnh như sắt, nickel; nhôm, đồng không bị hút.']
        ] }
      ]
    },
    {
      no: 5, title: 'Vật liệu phi kim loại',
      aim: 'Học xong bài này em cần: nêu được đặc điểm, tính chất cơ bản của vật liệu phi kim loại; phân biệt nhựa nhiệt dẻo, nhựa nhiệt rắn và cao su; nêu ứng dụng trong cơ khí; biết cách nhận biết đơn giản.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Vỏ điện thoại, bánh răng máy in, lốp xe… đều không phải kim loại. Vật liệu phi kim được chuộng vì <b>nhẹ, cách điện, cách nhiệt, chịu ăn mòn</b>, ngày càng thay kim loại để giảm khối lượng máy.</div>

<h3>I. Tính chất cơ bản</h3>
<div class="tbl"><table>
<thead><tr><th>Tính chất</th><th>Nội dung</th></tr></thead>
<tbody>
<tr><td><b>Cơ học</b></td><td>Đàn hồi, tính dẻo thường kém kim loại; nói chung mềm hơn kim loại và hợp kim (trừ kim cương)</td></tr>
<tr><td><b>Vật lí</b></td><td>Khối lượng riêng nhỏ; <b>cách điện, cách nhiệt</b>; nóng chảy ở nhiệt độ tương đối thấp</td></tr>
<tr><td><b>Hóa học</b></td><td>Không bị oxi hóa, ăn mòn trong acid, muối như kim loại; nhưng <b>bị lão hóa</b> do nhiệt, ẩm, tia cực tím, ozone, vi sinh vật…</td></tr>
<tr><td><b>Công nghệ</b></td><td>Chất dẻo gia công bằng đùn, đúc phun, đúc thổi, ép: <b>đùn</b> cho nhựa nhiệt dẻo và cao su; <b>đúc phun</b> cho nhiệt dẻo, nhiệt rắn, cao su; <b>đúc thổi</b> cho nhiệt dẻo</td></tr>
</tbody></table></div>

<h3>II. Một số vật liệu phi kim loại thông dụng</h3>
<div class="tbl"><table>
<thead><tr><th></th><th>Nhựa nhiệt dẻo</th><th>Nhựa nhiệt rắn</th><th>Cao su</th></tr></thead>
<tbody>
<tr><td><b>Đặc điểm</b></td><td>Hợp chất cao phân tử; <b>chảy lỏng khi nóng, rắn lại khi nguội</b>, lặp lại được</td><td>Hợp chất cao phân tử; <b>hóa rắn</b> sau khi ép nóng, <b>không nóng chảy hay hòa tan lại</b></td><td>Cao su thiên nhiên và nhân tạo; <b>đàn hồi rất cao</b> (giãn tới 700 – 800 %)</td></tr>
<tr><td><b>Tính chất</b></td><td>Nóng chảy thấp, nhẹ, cách điện, khó oxi hóa; dễ pha màu, dễ gia công, <b>tái chế được</b></td><td>Chịu nhiệt cao, bền, nhẹ, cách điện, cách nhiệt; <b>không tái sinh được</b></td><td>Cách nhiệt, cách âm, giảm chấn tốt</td></tr>
<tr><td><b>Ứng dụng</b></td><td>Bánh răng, ổ trượt, bu lông, ốc vít nhựa</td><td>Chi tiết máy bay, tàu thuyền, ô tô; ống, bể chứa hóa chất; thanh chịu nhiệt của bếp, lò điện</td><td>Săm lốp, ống dẫn, khớp trục đàn hồi, đai truyền, vòng đệm, vật cách điện</td></tr>
</tbody></table></div>

<h3>III. Nhận biết đơn giản</h3>
<ul>
<li><b>Quan sát độ trong:</b> nhiều nhựa trong suốt (PS, PMMA, PC, PVC trong); nhiều nhựa đục (HDPE, LDPE, PP, PTFE, PA).</li>
<li><b>Khối lượng riêng:</b> nhẹ, khoảng <b>0,9 – 2 g/cm<sup>3</sup></b>.</li>
<li><b>Đập búa:</b> nhựa nhiệt rắn <b>giòn, dễ vỡ</b>; nhựa nhiệt dẻo mềm và cao su không vỡ.</li>
</ul>
<div class="key"><b class="lbl">Ghi nhớ</b><b>Nhiệt dẻo:</b> nóng chảy lại được → tái chế. <b>Nhiệt rắn:</b> rắn một lần → không tái chế, chịu nhiệt tốt, giòn. <b>Cao su:</b> đàn hồi cao, giảm chấn.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Phi kim loại "không gỉ" nhưng <b>vẫn hỏng theo thời gian vì lão hóa</b>. Nhựa <b>nhiệt rắn</b> không thể nung chảy để làm lại.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Liên hệ môi trường: vì tái chế được, <b>nhựa nhiệt dẻo</b> (chai PET, hộp PP…) thích hợp cho kinh tế tuần hoàn; sản phẩm nhiệt rắn khó tái chế nên cần thiết kế để <b>dùng lâu, dễ tháo rời</b> phần nhiệt rắn khỏi phần còn lại. Đây là cách nối kiến thức vật liệu với nguyên tắc phát triển bền vững.</div>
`,
      ex: [
        { q: 'Giải thích vì sao tay cầm nồi thường làm bằng nhựa nhiệt rắn thay vì nhựa nhiệt dẻo.',
          a: '<p>Tay cầm ở gần nguồn nhiệt: nhựa <b>nhiệt rắn chịu nhiệt cao, không nóng chảy lại</b>, cách nhiệt, cách điện; nhựa nhiệt dẻo sẽ mềm chảy khi nóng.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Loại nhựa nóng chảy khi nung nóng, rắn lại khi nguội và có khả năng tái chế là', o: ['nhựa nhiệt rắn.', 'cao su lưu hóa.', 'nhựa nhiệt dẻo.', 'gốm kĩ thuật.'], a: 2, why: 'Nhựa nhiệt dẻo chảy khi nóng, rắn khi nguội, tái chế được.' },
        { t: 'mc', lv: 1, q: 'Nhựa nhiệt rắn có đặc điểm', o: ['không nóng chảy hay hòa tan trở lại được sau khi đã hóa rắn.', 'chảy lỏng và rắn lại nhiều lần.', 'dẫn điện tốt.', 'đàn hồi giãn 800 %.'], a: 0, why: 'Nhựa nhiệt rắn sau khi hóa rắn không nóng chảy lại được.' },
        { t: 'mc', lv: 2, q: 'Vật liệu dùng làm vòng đệm, đai truyền, săm lốp nhờ tính đàn hồi cao là', o: ['nhựa nhiệt rắn.', 'cao su.', 'gang.', 'thép hợp kim.'], a: 1, why: 'Cao su đàn hồi cao, giảm chấn tốt.' },
        { t: 'mc', lv: 2, q: 'Tính chất vật lí thường gặp của vật liệu phi kim loại là', o: ['dẫn điện rất tốt.', 'khối lượng riêng lớn hơn thép.', 'ánh kim và dát mỏng.', 'cách điện, cách nhiệt, khối lượng riêng nhỏ.'], a: 3, why: 'Phi kim loại thường nhẹ, cách điện, cách nhiệt.' },
        { t: 'mc', lv: 3, q: 'Đập búa vào ba mẫu: mẫu 1 vỡ vụn, mẫu 2 chỉ móp nhẹ, mẫu 3 nảy lại nguyên dạng. Mẫu 1 nhiều khả năng là', o: ['cao su.', 'nhựa nhiệt dẻo mềm.', 'nhựa nhiệt rắn.', 'đồng.'], a: 2, why: 'Nhựa nhiệt rắn thường giòn, dễ vỡ khi va đập.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về vật liệu phi kim loại.', it: [
          ['Vật liệu phi kim loại bị lão hóa dưới tác dụng của nhiệt, ẩm, tia cực tím.', 1, 'Đúng.'],
          ['Đúc phun dùng được cho nhựa nhiệt dẻo, nhựa nhiệt rắn và cao su.', 1, 'Đúng.'],
          ['Nhựa nhiệt rắn tái chế dễ dàng bằng cách nung chảy.', 0, 'Sai. Nhựa nhiệt rắn không nóng chảy lại được.'],
          ['Cao su có tính cách âm và giảm chấn kém.', 0, 'Sai. Cao su cách âm, giảm chấn tốt.']
        ] }
      ]
    },
    {
      no: 6, title: 'Vật liệu mới',
      aim: 'Học xong bài này em cần: nêu được khái niệm vật liệu mới; trình bày đặc điểm, ứng dụng của vật liệu nano, composite, vật liệu cơ tính biến thiên và hợp kim nhớ hình.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Vật liệu mới là câu trả lời cho yêu cầu <b>"nhẹ hơn nhưng bền hơn"</b>, hay thậm chí <b>"tự đổi hình dạng"</b>. Bốn loại tiêu biểu: nano, composite, cơ tính biến thiên, hợp kim nhớ hình.</div>

<h3>I. Khái niệm</h3>
<div class="box"><p><b>Vật liệu mới</b> là vật liệu <b>không thuộc danh mục vật liệu truyền thống</b> đang dùng, thường có cơ tính, tính chất vật lí, hóa học <b>vượt trội</b>; một số còn <b>thay đổi tính chất, hình dạng theo môi trường</b> để thích nghi.</p></div>

<h3>II. Một số vật liệu mới</h3>
<div class="tbl"><table>
<thead><tr><th>Loại</th><th>Đặc điểm</th><th>Ứng dụng cơ khí</th></tr></thead>
<tbody>
<tr><td><b>Vật liệu nano</b></td><td>Cấu trúc hạt cỡ <b>nanômét</b>; tính chất lí, hóa, sinh khác hẳn kích thước thường (bền, nhẹ hơn; dẫn điện, truyền nhiệt, phản xạ ánh sáng tốt hơn…)</td><td>Vật liệu siêu nhẹ siêu bền cho ô tô, máy bay, tàu vũ trụ; robot cỡ nhỏ; lớp phủ chống mài mòn, ăn mòn cho trục, bạc</td></tr>
<tr><td><b>Composite</b></td><td>Tổ hợp từ <b>hai hay nhiều vật liệu</b>: <b>cốt</b> (tăng bền) và <b>nền</b> (liên kết cốt); cứng, bền, chịu nhiệt, chống mài mòn, ăn mòn, <b>khối lượng riêng nhỏ</b></td><td>Vỏ máy bay, ô tô, tàu thủy; dụng cụ cắt, trục truyền, bánh răng; chi tiết robot; bình chịu áp lực, cánh tuabin gió, ống dẫn</td></tr>
<tr><td><b>Cơ tính biến thiên</b></td><td>Composite tiên tiến có <b>tính chất thay đổi liên tục trong không gian</b> (đổi dần tỉ lệ, cấu trúc thành phần); tránh được ăn mòn, mỏi, đứt gãy, <b>bong tách lớp</b></td><td>Động cơ tên lửa, thân máy bay, tàu vũ trụ; linh kiện động cơ, lớp cản nhiệt; dụng cụ cắt</td></tr>
<tr><td><b>Hợp kim nhớ hình</b></td><td>"Nhớ" hình dạng ban đầu: bị biến dạng vẫn <b>khôi phục</b> qua quá trình cơ – nhiệt thích hợp; điển hình <b>nitinol</b> (Ni – Ti)</td><td>Cơ cấu cỡ micro của robot; bộ truyền động trên ô tô thay truyền động điện từ; cánh máy bay đổi hình dạng</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Composite = <b>cốt + nền</b>. Cơ tính biến thiên = tính chất <b>đổi liên tục</b>, khỏi bong lớp. Nhớ hình tiêu biểu = <b>nitinol (nickel + titanium)</b>. Nano = kích thước <b>nanômét</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Composite không phải hợp kim: các thành phần composite <b>vẫn giữ ranh giới</b> cốt và nền. Vật liệu cơ tính biến thiên khác composite thường ở chỗ <b>không có mặt phân cách đột ngột</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Vì sao lớp cản nhiệt của động cơ nên dùng vật liệu cơ tính biến thiên? Mặt tiếp xúc khí cháy cần <b>gốm chịu nhiệt</b>, mặt trong cần <b>kim loại bền, dai</b>; nếu dán hai lớp, độ giãn nở khác nhau gây <b>nứt, bong</b>; chuyển dần tỉ lệ gốm – kim loại làm ứng suất phân bố đều hơn. Trình bày được mạch "yêu cầu → hạn chế của cách cũ → ưu điểm vật liệu mới" là cách trả lời tốt.</div>
`,
      ex: [
        { q: 'Cần cánh tuabin gió dài, nhẹ, bền, chống ăn mòn. Vật liệu mới nào phù hợp? Nêu vai trò của cốt và nền.',
          a: '<p><b>Composite</b> (ví dụ sợi thủy tinh hoặc sợi carbon trong nền nhựa): <b>cốt</b> sợi tăng độ bền, độ cứng; <b>nền</b> nhựa liên kết, giữ hình dạng, bảo vệ sợi khỏi môi trường; khối lượng riêng nhỏ, chống ăn mòn.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Trong vật liệu composite, vật liệu có nhiệm vụ liên kết vật liệu cốt lại với nhau là', o: ['vật liệu nền.', 'vật liệu cốt.', 'vật liệu phủ.', 'vật liệu dẫn điện.'], a: 0, why: 'Nền liên kết cốt; cốt làm tăng độ bền.' },
        { t: 'mc', lv: 1, q: 'Hợp kim nhớ hình điển hình nhất là nitinol, gồm', o: ['nhôm và đồng.', 'sắt và carbon.', 'nickel và titanium.', 'kẽm và chì.'], a: 2, why: 'Nitinol là hợp kim của nickel và titanium.' },
        { t: 'mc', lv: 2, q: 'Vật liệu composite tiên tiến có tính chất thay đổi liên tục trong không gian là', o: ['hợp kim nhớ hình.', 'vật liệu có cơ tính biến thiên.', 'nhựa nhiệt dẻo.', 'thép carbon.'], a: 1, why: 'Đó là vật liệu có cơ tính biến thiên.' },
        { t: 'mc', lv: 2, q: 'Vật liệu nano được dùng làm lớp phủ trên trục, bạc chủ yếu để', o: ['tăng khối lượng chi tiết.', 'làm chi tiết dẫn nhiệt kém.', 'tạo màu trang trí.', 'chống mài mòn, ăn mòn.'], a: 3, why: 'Lớp phủ nano giúp chống mài mòn, ăn mòn.' },
        { t: 'mc', lv: 3, q: 'Một chi tiết bị cong khi va chạm, được hơ nóng nhẹ thì trở về đúng hình ban đầu. Chi tiết nhiều khả năng làm bằng', o: ['gang xám.', 'hợp kim nhớ hình.', 'nhựa nhiệt rắn.', 'gỗ ép.'], a: 1, why: 'Khôi phục hình dạng ban đầu qua quá trình cơ – nhiệt là đặc trưng của hợp kim nhớ hình.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về vật liệu mới.', it: [
          ['Vật liệu composite được tổ hợp từ hai hay nhiều vật liệu thành phần khác nhau.', 1, 'Đúng.'],
          ['Composite thường có khối lượng riêng lớn hơn thép.', 0, 'Sai. Composite có khối lượng riêng nhỏ.'],
          ['Vật liệu nano có cấu trúc hạt kích thước cỡ nanômét nên có tính chất khác vật liệu kích thước thường.', 1, 'Đúng.'],
          ['Vật liệu mới là vật liệu truyền thống đã được dùng hàng trăm năm.', 0, 'Sai. Đó là vật liệu ngoài danh mục truyền thống.']
        ] }
      ]
    }
  ]
});
