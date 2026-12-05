/* Công nghệ 10 · Trồng trọt · Chương 4 Công nghệ giống cây trồng (Bài 11–14). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết Bài 11–13 (vietjack.com); Bài 14 (thực hành) chưa có bản tóm tắt nên viết theo kĩ thuật ghép phổ biến. */
CN.chapter({
  book: 'cn10-tt', ch: 4, title: 'Công nghệ giống cây trồng',
  lead: 'Giống cây trồng và vai trò; chọn lọc, lai, gây đột biến, công nghệ gene; các cấp giống và phương pháp nhân giống; thực hành ghép.',
  lessons: [
    {
      no: 11, title: 'Khái niệm và vai trò của giống cây trồng',
      aim: 'Học xong bài này em cần: nêu khái niệm giống cây trồng; phân tích vai trò của giống trong trồng trọt.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Gọi là <b>giống</b> khi cả quần thể cây "giống nhau, khác nhóm khác và đẻ ra con vẫn như thế". Chọn được giống tốt là nắm một nửa mùa vụ.</div>

<h3>I. Khái niệm</h3>
<div class="box"><p><b>Giống cây trồng</b> là một quần thể cây trồng <b>phân biệt được</b> với quần thể khác bằng biểu hiện của ít nhất một đặc tính <b>di truyền được cho đời sau</b>; <b>đồng nhất</b> về hình thái; <b>ổn định</b> qua các chu kì nhân giống; có <b>giá trị canh tác, giá trị sử dụng</b>.</p></div>
<p>Gồm giống cây nông nghiệp, cây dược liệu, cây cảnh và <b>giống nấm ăn</b>. Giống phải <b>phù hợp khí hậu, đất trồng và tập quán canh tác</b> nơi gieo trồng.</p>

<h3>II. Vai trò</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Vai trò</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td>Tăng <b>năng suất, chất lượng</b></td><td>Giống lúa thơm ngon, ngô lai năng suất cao</td></tr>
<tr><td>Tăng khả năng <b>kháng sâu, bệnh</b></td><td>Giống lúa kháng rầy nâu, đạo ôn: bớt phun thuốc</td></tr>
<tr><td>Tăng khả năng <b>chống chịu bất lợi</b></td><td>Giống chịu hạn, chịu mặn, chịu rét</td></tr>
<tr><td><b>Mở rộng diện tích</b>, tăng vụ</td><td>Giống chịu mặn trồng được vùng ven biển; giống ngắn ngày thêm được một vụ</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Bốn dấu hiệu của giống: <b>phân biệt được, đồng nhất, ổn định, di truyền</b> + có giá trị sử dụng. Giống quyết định <b>năng suất, chất lượng, tính chống chịu</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Một nhóm cây đẹp nhờ chăm sóc tốt mà <b>đời sau không giữ được đặc điểm</b> thì chưa phải giống. Giống tốt ở vùng này <b>chưa chắc tốt</b> ở vùng khác.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Giống biểu hiện qua tương tác <b>kiểu gene × môi trường</b>: cùng một giống, môi trường khác nhau cho kiểu hình khác nhau (mức phản ứng). Trước khi trồng đại trà giống mới cần <b>khảo nghiệm</b> tại địa phương.</div>
`,
      ex: [
        { q: 'Một xã ven biển thường bị nhiễm mặn muốn chọn giống lúa. Nêu hai tiêu chí và lí do.',
          a: '<p><b>Chịu mặn</b> để sinh trưởng được trên đất nhiễm mặn; <b>thời gian sinh trưởng ngắn</b> để né mùa mặn (thu hoạch trước khi mặn xâm nhập sâu). Thêm tiêu chí chất lượng gạo phù hợp thị trường.</p>' },
        { q: 'Giải thích câu "giống là yếu tố quyết định nhưng không phải yếu tố duy nhất của năng suất".',
          a: '<p>Giống quy định <b>giới hạn năng suất, phẩm chất</b>; muốn đạt gần giới hạn đó phải có đủ nước, dinh dưỡng, ánh sáng, nhiệt độ và kĩ thuật chăm sóc phù hợp.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Dấu hiệu nào <b>bắt buộc</b> phải có ở một giống cây trồng?', o: ['Chỉ trồng được trong chậu.', 'Đặc tính ổn định, di truyền được qua các chu kì nhân giống.', 'Mỗi cây một hình dạng khác nhau.', 'Luôn phải nhập từ nước ngoài.'], a: 1, why: 'Giống phải đồng nhất, ổn định, di truyền được.' },
        { t: 'mc', lv: 1, q: 'Theo khái niệm giống cây trồng, đối tượng nào sau đây <b>cũng</b> được tính là giống?', o: ['Giống nấm ăn.', 'Giống gà.', 'Giống cá tra.', 'Giống bò sữa.'], a: 0, why: 'Giống cây trồng gồm cả giống nấm ăn.' },
        { t: 'mc', lv: 2, q: 'Giống lúa ngắn ngày góp phần', o: ['giảm số vụ trong năm.', 'làm đất bạc màu nhanh hơn.', 'bắt buộc dùng nhiều thuốc trừ sâu.', 'tăng số vụ gieo trồng trên một diện tích.'], a: 3, why: 'Thời gian sinh trưởng ngắn cho phép thêm vụ.' },
        { t: 'mc', lv: 2, q: 'Trồng giống kháng rầy nâu mang lại lợi ích rõ nhất là', o: ['lúa không cần ánh sáng.', 'tăng độ mặn của đất.', 'giảm thiệt hại do rầy và giảm lượng thuốc phải phun.', 'rút ngắn vụ còn một tuần.'], a: 2, why: 'Kháng sâu giúp bớt phun thuốc, bảo vệ môi trường.' },
        { t: 'mc', lv: 3, q: 'Giống cam ngon ở vùng đồi mát, đưa về trồng vùng trũng nóng ẩm lại cho quả chua, ít. Nguyên nhân hợp lí nhất là', o: ['giống đã biến thành loài khác.', 'giống chưa phù hợp điều kiện khí hậu, đất đai nơi mới.', 'cây cam không cần đất.', 'giống không còn chứa gene.'], a: 1, why: 'Giống phải phù hợp điều kiện sinh thái.' },
        { t: 'tf', lv: 2, q: 'Xét vai trò của giống cây trồng.', it: [
          ['Giống tốt góp phần tăng năng suất và chất lượng nông sản.', 1, 'Đúng.'],
          ['Giống chịu hạn giúp mở rộng diện tích trồng ở vùng khô hạn.', 1, 'Đúng.'],
          ['Giống tốt trồng ở đâu cũng cho năng suất như nhau.', 0, 'Sai. Còn tuỳ điều kiện môi trường, canh tác.'],
          ['Một quần thể không đồng nhất, đời sau thay đổi lung tung vẫn là giống.', 0, 'Sai. Thiếu tính đồng nhất, ổn định.']
        ] }
      ]
    },
    {
      no: 12, title: 'Một số phương pháp chọn, tạo giống cây trồng',
      aim: 'Học xong bài này em cần: so sánh chọn lọc hỗn hợp và chọn lọc cá thể; trình bày tạo giống bằng lai, gây đột biến, công nghệ gene và nêu thành tựu.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b><b>Chọn</b> là nhặt cái tốt đang có; <b>tạo</b> là làm ra tổ hợp di truyền mới (lai, đột biến, chuyển gene) rồi lại chọn.</div>

<h3>I. Phương pháp chọn giống</h3>
<figure class="fig"><svg viewBox="0 0 360 226" role="img" aria-label="So sánh chọn lọc hỗn hợp và chọn lọc cá thể: cùng chọn cây tốt, chọn lọc hỗn hợp trộn hạt rồi gieo chung, chọn lọc cá thể gieo riêng từng dòng rồi so sánh">
<rect x="60" y="6" width="240" height="30" fill="#ffd166" stroke="#2a0a14" stroke-width="2"/>
<text x="180" y="26" font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle">Ruộng giống: chọn các cây tốt</text>
<g stroke="#9b1c40" stroke-width="2" fill="none"><path d="M110 36 L90 54"/><path d="M250 36 L270 54"/><path d="M90 88 V110"/><path d="M270 88 V110"/><path d="M90 144 V166"/><path d="M270 144 V166"/></g>
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="8" y="54" width="164" height="34"/><rect x="8" y="110" width="164" height="34"/><rect x="8" y="166" width="164" height="34"/></g>
<g fill="#fff" stroke="#2a0a14" stroke-width="2"><rect x="188" y="54" width="164" height="34"/><rect x="188" y="110" width="164" height="34"/><rect x="188" y="166" width="164" height="34"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="90" y="75">Thu, TRỘN hạt chung</text><text x="90" y="131">Gieo chung một ô</text><text x="90" y="187">So với giống gốc</text><text x="270" y="75">Hạt mỗi cây để RIÊNG</text><text x="270" y="131">Mỗi dòng gieo một ô</text><text x="270" y="187">So sánh, giữ dòng tốt</text></g>
<g font-size="11" font-weight="800" fill="#9b1c40" text-anchor="middle"><text x="90" y="219">CHỌN LỌC HỖN HỢP</text><text x="270" y="219">CHỌN LỌC CÁ THỂ</text></g>
</svg></figure>
<div class="tbl"><table>
<thead><tr><th></th><th>Chọn lọc hỗn hợp</th><th>Chọn lọc cá thể</th></tr></thead>
<tbody>
<tr><td><b>Đối tượng</b></td><td>Cây tự thụ phấn (chọn <b>một lần</b>); cây giao phấn (chọn <b>nhiều lần</b>)</td><td>Chủ yếu cây <b>tự thụ phấn</b></td></tr>
<tr><td><b>Ưu điểm</b></td><td>Đơn giản, dễ làm, ít tốn kém</td><td>Nhanh đạt kết quả, độ đồng đều cao, năng suất ổn định</td></tr>
<tr><td><b>Nhược điểm</b></td><td>Hiệu quả không cao</td><td>Công phu, tốn kém, cần nhiều diện tích</td></tr>
</tbody></table></div>

<h3>II. Phương pháp tạo giống</h3>
<div class="tbl"><table>
<thead><tr><th>Phương pháp</th><th>Nguyên lí</th><th>Thành tựu</th></tr></thead>
<tbody>
<tr><td><b>Lai tạo giống thuần</b></td><td>Lai (phổ biến lai đơn) rồi chọn lọc đến khi đồng nhất, ổn định</td><td>Lúa OM 5451, LTh31, PC6</td></tr>
<tr><td><b>Tạo giống ưu thế lai</b></td><td>Lai (phổ biến lai khác dòng): con lai F<sub>1</sub> <b>vượt trội</b> bố mẹ về năng suất, phẩm chất, sức chống chịu</td><td>Lúa lai LY006, ngô lai LVN10, cà chua lai HT25</td></tr>
<tr><td><b>Gây đột biến</b></td><td>Dùng tác nhân vật lí, hoá học... làm biến đổi vật chất di truyền, rồi chọn</td><td>Táo má hồng, lạc LDH.10, đậu tương DT84</td></tr>
<tr><td><b>Công nghệ gene</b></td><td>Biến đổi gene có sẵn hoặc <b>chuyển gene</b> mới vào cây</td><td>Lúa vàng, ngô chuyển gene NK66BT, đậu tương Roundup Ready</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Hỗn hợp: <b>trộn hạt, đơn giản</b>; cá thể: <b>theo dõi từng dòng, công phu mà nhanh, đồng đều</b>. Tạo giống: <b>lai – đột biến – công nghệ gene</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Hạt F<sub>1</sub> ưu thế lai không để giống</b>: đời sau phân li, ưu thế lai giảm. Muốn tiếp tục trồng phải mua (sản xuất) hạt lai F<sub>1</sub> mới.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Ưu thế lai được giải thích chủ yếu bằng trạng thái <b>dị hợp</b> ở nhiều cặp gene (át gene lặn có hại, siêu trội). Lúa vàng được chuyển gene giúp hạt tổng hợp <b>β-carotene</b> (tiền vitamin A). Công nghệ chỉnh sửa gene (CRISPR) là hướng mới.</div>
`,
      ex: [
        { q: 'Bác Tư thấy ruộng lúa lai năng suất rất cao nên để lại hạt làm giống vụ sau. Giải thích điều có thể xảy ra.',
          a: '<p>Hạt thu được là đời F<sub>2</sub>: các tính trạng <b>phân li</b>, cây không đều, nhiều cây kém, năng suất giảm rõ vì <b>ưu thế lai giảm</b>. Nên mua hạt giống lai F<sub>1</sub> mới.</p>' },
        { q: 'So sánh phương pháp gây đột biến và công nghệ gene.',
          a: '<p>Đột biến: tác động <b>ngẫu nhiên</b>, nhiều hướng, phải sàng lọc số lượng lớn. Công nghệ gene: đưa hoặc sửa <b>đúng gene mong muốn</b>, định hướng rõ nhưng đòi hỏi kĩ thuật, thiết bị cao và quản lí an toàn sinh học.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Phương pháp chọn giống đơn giản, dễ làm, ít tốn kém là', o: ['chọn lọc hỗn hợp.', 'chọn lọc cá thể.', 'chuyển gene.', 'nuôi cấy mô.'], a: 0, why: 'Chọn lọc hỗn hợp đơn giản nhất.' },
        { t: 'mc', lv: 1, q: 'Giống đậu tương DT84 là thành tựu của phương pháp', o: ['chọn lọc hỗn hợp.', 'ghép cành.', 'gây đột biến.', 'chiết cành.'], a: 2, why: 'DT84 được tạo bằng gây đột biến.' },
        { t: 'mc', lv: 2, q: 'Với cây giao phấn, chọn lọc hỗn hợp thường tiến hành', o: ['đúng một lần.', 'nhiều lần.', 'không cần chọn.', 'chỉ trong ống nghiệm.'], a: 1, why: 'Cây giao phấn phân li nhiều nên chọn nhiều lần.' },
        { t: 'mc', lv: 2, q: 'Hiện tượng con lai có sức sống, năng suất vượt trội bố mẹ gọi là', o: ['đột biến gene.', 'thoái hoá giống.', 'phân li độc lập.', 'ưu thế lai.'], a: 3, why: 'Đó là ưu thế lai.' },
        { t: 'mc', lv: 2, q: 'Giống lúa vàng được tạo ra bằng phương pháp', o: ['chọn lọc cá thể.', 'giâm cành.', 'công nghệ gene.', 'chọn lọc hỗn hợp.'], a: 2, why: 'Lúa vàng là cây chuyển gene.' },
        { t: 'mc', lv: 3, q: 'Một viện muốn tạo nhanh dòng lúa đồng đều, ổn định từ quần thể tự thụ có nhiều dạng cây. Nên chọn', o: ['chọn lọc cá thể, theo dõi từng dòng.', 'trộn tất cả hạt rồi gieo.', 'chỉ bón thêm phân.', 'giâm cành lúa.'], a: 0, why: 'Chọn lọc cá thể cho dòng đồng đều, ổn định nhanh.' },
        { t: 'tf', lv: 2, q: 'Xét các phương pháp chọn, tạo giống.', it: [
          ['Chọn lọc cá thể cần nhiều diện tích và công theo dõi.', 1, 'Đúng.'],
          ['Chuyển gene là kĩ thuật tiêu biểu của công nghệ gene trong tạo giống.', 1, 'Đúng.'],
          ['Nên giữ hạt từ ruộng lúa lai F<sub>1</sub> làm giống nhiều vụ liền.', 0, 'Sai. Ưu thế lai giảm ở đời sau.'],
          ['Gây đột biến chỉ dùng được tác nhân sinh học.', 0, 'Sai. Dùng tác nhân vật lí, hoá học, sinh học.']
        ] }
      ]
    },
    {
      no: 13, title: 'Nhân giống cây trồng',
      aim: 'Học xong bài này em cần: nêu các cấp giống; phân biệt nhân giống hữu tính và vô tính; so sánh giâm cành, chiết cành, ghép và nuôi cấy mô.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Có giống tốt rồi phải <b>nhân thật nhiều mà vẫn giữ chất lượng</b>: đi qua từng cấp giống, bằng hạt hoặc bằng chính bộ phận của cây.</div>

<h3>I. Các cấp giống</h3>
<figure class="fig"><svg viewBox="0 0 360 100" role="img" aria-label="Chuỗi cấp giống: giống tác giả nhân thành siêu nguyên chủng, rồi nguyên chủng, rồi giống xác nhận dùng cho sản xuất đại trà">
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="2" y="16" width="74" height="52"/><rect x="96" y="16" width="74" height="52"/><rect x="190" y="16" width="74" height="52"/><rect x="284" y="16" width="74" height="52" fill="#ffd166"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="39" y="38">Giống</text><text x="39" y="54">tác giả</text><text x="133" y="38">Siêu nguyên</text><text x="133" y="54">chủng</text><text x="227" y="38">Nguyên</text><text x="227" y="54">chủng</text><text x="321" y="38">Giống</text><text x="321" y="54">xác nhận</text></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M76 42 H89"/><path d="M170 42 H183"/><path d="M264 42 H277"/></g>
<g fill="#9b1c40"><path d="M96 42 l-8 -5 v10 z"/><path d="M190 42 l-8 -5 v10 z"/><path d="M284 42 l-8 -5 v10 z"/></g>
<text x="321" y="88" font-size="11" font-weight="700" fill="#9b1c40" text-anchor="middle">↓ đại trà</text>
</svg></figure>
<div class="tbl narrow"><table>
<thead><tr><th>Cấp</th><th>Nguồn gốc, công dụng</th></tr></thead>
<tbody>
<tr><td><b>Tác giả</b></td><td>Do tác giả chọn tạo, đạt chuẩn; dùng sản xuất giống siêu nguyên chủng</td></tr>
<tr><td><b>Siêu nguyên chủng</b></td><td>Nhân từ giống tác giả theo quy trình; dùng sản xuất giống nguyên chủng</td></tr>
<tr><td><b>Nguyên chủng</b></td><td>Nhân từ siêu nguyên chủng; dùng sản xuất giống xác nhận</td></tr>
<tr><td><b>Xác nhận</b></td><td>Nhân từ nguyên chủng; dùng cho <b>sản xuất đại trà</b></td></tr>
</tbody></table></div>

<h3>II. Phương pháp nhân giống</h3>
<p><b>Hữu tính</b>: nhân bằng <b>hạt</b>; áp dụng với lúa, ngô, đậu, nhiều loại rau.</p>
<p><b>Vô tính</b>: cây con hình thành từ <b>cơ quan sinh dưỡng</b> của cây mẹ.</p>
<div class="tbl"><table>
<thead><tr><th>Cách</th><th>Ưu điểm</th><th>Nhược điểm</th></tr></thead>
<tbody>
<tr><td><b>Giâm cành</b></td><td>Đơn giản, dễ làm, hệ số nhân giống cao</td><td>Bộ rễ kém phát triển, dễ mang bệnh cây mẹ</td></tr>
<tr><td><b>Chiết cành</b></td><td>Cây con khoẻ hơn cây giâm</td><td>Bộ rễ kém, dễ mang bệnh cây mẹ, <b>hệ số nhân thấp</b></td></tr>
<tr><td><b>Ghép</b></td><td><b>Bộ rễ khoẻ</b> (nhờ gốc ghép), thích nghi tốt, sinh trưởng khoẻ</td><td>Cần kĩ thuật cao</td></tr>
<tr><td><b>Nuôi cấy mô</b></td><td>Nhân nhanh số lượng lớn, không phụ thuộc mùa vụ, đồng nhất di truyền, <b>sạch bệnh</b></td><td>Tốn kinh phí, công sức, đòi hỏi trình độ cao</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b><b>Tác giả → siêu nguyên chủng → nguyên chủng → xác nhận → đại trà</b>. Vô tính giữ nguyên đặc tính cây mẹ; nuôi cấy mô cho cây sạch bệnh, số lượng lớn.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Giống <b>xác nhận</b> mới dùng trồng đại trà, không phải giống nguyên chủng. <b>Chiết</b> thì cành ra rễ khi còn trên cây mẹ; <b>giâm</b> thì cắt rời rồi mới ra rễ.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Quy trình nuôi cấy mô: <b>chọn vật liệu</b> (mô phân sinh) → <b>khử trùng</b> → <b>tạo chồi</b> trong môi trường nhân tạo → <b>tạo rễ</b> → <b>thích ứng</b> ngoài ống nghiệm → vườn ươm. Cơ sở khoa học: <b>tính toàn năng</b> của tế bào thực vật.</div>
`,
      ex: [
        { q: 'Một vườn ươm cần hàng vạn cây chuối sạch bệnh, đồng đều trong thời gian ngắn. Chọn phương pháp nào, vì sao?',
          a: '<p><b>Nuôi cấy mô tế bào</b>: hệ số nhân rất cao, cây đồng nhất di truyền, sạch bệnh, sản xuất quanh năm. Cần phòng thí nghiệm và kĩ thuật viên nên chi phí đầu tư lớn.</p>' },
        { q: 'Vì sao cây ghép thường khoẻ hơn cây chiết cùng giống?',
          a: '<p>Cây ghép có <b>bộ rễ của gốc ghép</b> mọc từ hạt: khoẻ, ăn sâu, chịu hạn, úng, sâu bệnh tốt; phần trên mang đặc tính giống tốt. Cây chiết thường chỉ có rễ bên, kém sâu.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Cấp giống được dùng để sản xuất đại trà là', o: ['giống tác giả.', 'giống siêu nguyên chủng.', 'giống nguyên chủng.', 'giống xác nhận.'], a: 3, why: 'Giống xác nhận cung cấp cho sản xuất đại trà.' },
        { t: 'mc', lv: 2, q: 'Thứ tự nhân giống đúng là', o: ['tác giả → siêu nguyên chủng → nguyên chủng → xác nhận.', 'tác giả → nguyên chủng → siêu nguyên chủng → xác nhận.', 'xác nhận → nguyên chủng → siêu nguyên chủng → tác giả.', 'siêu nguyên chủng → tác giả → xác nhận → nguyên chủng.'], a: 0, why: 'Đi từ giống tác giả đến giống xác nhận.' },
        { t: 'mc', lv: 1, q: 'Nhân giống hữu tính là nhân giống bằng', o: ['đoạn cành.', 'hạt.', 'mắt ghép.', 'mô phân sinh.'], a: 1, why: 'Hữu tính qua hạt.' },
        { t: 'mc', lv: 2, q: 'Phương pháp nhân giống có hệ số nhân thấp nhất trong các cách sau là', o: ['giâm cành.', 'nuôi cấy mô.', 'chiết cành.', 'gieo hạt lúa.'], a: 2, why: 'Mỗi cây mẹ chỉ chiết được ít cành.' },
        { t: 'mc', lv: 3, q: 'Muốn nhân giống xoài ngon giữ nguyên đặc tính cây mẹ, đồng thời cây có bộ rễ khoẻ, nên', o: ['gieo hạt của quả xoài ngon.', 'giâm lá xoài.', 'trộn hạt nhiều giống rồi gieo.', 'ghép cành xoài ngon lên gốc ghép mọc từ hạt.'], a: 3, why: 'Ghép giữ đặc tính cành ghép và tận dụng rễ gốc ghép.' },
        { t: 'tf', lv: 2, q: 'Xét nhân giống vô tính.', it: [
          ['Cây nhân giống vô tính thường giữ được đặc tính của cây mẹ.', 1, 'Đúng.'],
          ['Cây giâm cành dễ mang theo bệnh của cây mẹ.', 1, 'Đúng.'],
          ['Nuôi cấy mô phải đợi đúng mùa hoa quả.', 0, 'Sai. Không phụ thuộc mùa vụ.'],
          ['Ghép là phương pháp đơn giản nhất, không cần tay nghề.', 0, 'Sai. Đòi hỏi kĩ thuật cao.']
        ] }
      ]
    },
    {
      no: 14, title: 'Thực hành: Nhân giống cây ăn quả bằng phương pháp ghép',
      aim: 'Học xong bài này em cần: chuẩn bị được gốc ghép, cành ghép, mắt ghép; thực hiện ghép đoạn cành, ghép mắt nhỏ có gỗ đúng kĩ thuật, an toàn; đánh giá kết quả.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Ghép giống như nối hai nửa của một cây: chỉ liền khi <b>tượng tầng khớp tượng tầng</b>, vết cắt <b>phẳng, sạch</b> và được <b>bó chặt, giữ ẩm</b>. Đây là quy trình phổ biến để ôn tập; số đo cụ thể làm theo sách và thầy cô.</div>

<h3>I. Chuẩn bị</h3>
<ul>
<li><b>Gốc ghép</b>: cây gieo từ hạt, khoẻ, sạch bệnh, đường kính thân cỡ chiếc bút chì đến ngón tay.</li>
<li><b>Cành ghép, mắt ghép</b>: lấy trên cây mẹ giống tốt, sạch bệnh; cành <b>bánh tẻ</b>, mắt ngủ mẩy.</li>
<li><b>Dụng cụ</b>: dao ghép sắc, kéo cắt cành, dây nylon, găng tay.</li>
</ul>

<h3>II. Quy trình</h3>
<figure class="fig"><svg viewBox="0 0 360 190" role="img" aria-label="Ghép đoạn cành: cành ghép vát hình nêm cắm vào gốc ghép chẻ chữ V. Ghép mắt nhỏ có gỗ: lát mắt ghép kèm gỗ mỏng đặt vào miệng ghép trên gốc ghép">
<text x="82" y="13" font-size="12" font-weight="800" fill="#9b1c40" text-anchor="middle">Ghép đoạn cành</text>
<text x="270" y="13" font-size="12" font-weight="800" fill="#9b1c40" text-anchor="middle">Ghép mắt nhỏ có gỗ</text>
<path d="M180 4 V186" stroke="#9b1c40" stroke-width="1.5" stroke-dasharray="4 4"/>
<path d="M68 182 V96 L80 124 L92 96 V182 Z" fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"/>
<path d="M68 22 H92 V62 L80 90 L68 62 Z" fill="#ffd166" stroke="#2a0a14" stroke-width="2"/>
<g fill="#9b1c40"><circle cx="67" cy="35" r="4"/><circle cx="93" cy="50" r="4"/></g>
<path d="M46 40 V100" stroke="#9b1c40" stroke-width="2.5" fill="none"/><path d="M46 108 l-5 -9 h10 z" fill="#9b1c40"/>
<g font-size="11" font-weight="700" fill="#2a0a14"><text x="102" y="38">Cành ghép</text><text x="102" y="52">(2–3 mắt)</text><text x="102" y="80">vát nêm</text><text x="102" y="150">Gốc ghép</text><text x="102" y="164">chẻ chữ V</text></g>
<path d="M258 24 H282 V182 H258 V136 L268 130 V96 L258 90 Z" fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"/>
<path d="M214 90 L224 96 V130 L214 136 Q204 113 214 90 Z" fill="#ffd166" stroke="#2a0a14" stroke-width="2"/>
<circle cx="209" cy="113" r="5" fill="#9b1c40"/>
<path d="M229 113 H246" stroke="#9b1c40" stroke-width="2.5"/><path d="M254 113 l-9 -5 v10 z" fill="#9b1c40"/>
<g font-size="11" font-weight="700" fill="#2a0a14"><g text-anchor="middle"><text x="214" y="156">Mắt ghép</text><text x="214" y="170">kèm gỗ mỏng</text></g><text x="288" y="108">Miệng</text><text x="288" y="122">ghép</text><text x="288" y="162">Gốc</text><text x="288" y="176">ghép</text></g>
</svg></figure>
<h4>1. Ghép đoạn cành</h4>
<ol>
<li>Cắt ngọn gốc ghép, chẻ dọc hoặc khoét chữ V ở đầu gốc.</li>
<li>Cắt đoạn cành ghép có 2 – 3 mắt, <b>vát hai bên thành hình nêm</b>.</li>
<li>Cắm cành vào gốc sao cho <b>tượng tầng</b> (lớp sinh gỗ ngay dưới vỏ) hai bên tiếp xúc khít.</li>
<li>Quấn dây chặt, bọc kín đầu cành để giữ ẩm, chống nước vào.</li>
</ol>
<h4>2. Ghép mắt nhỏ có gỗ</h4>
<ol>
<li>Cắt trên gốc ghép một lát vỏ kèm lớp gỗ mỏng để mở <b>miệng ghép</b>.</li>
<li>Cắt mắt ghép có kích thước tương ứng, kèm lớp gỗ mỏng.</li>
<li>Đặt mắt vào miệng ghép cho khớp, quấn dây chừa mắt.</li>
<li>Sau khoảng 2 – 3 tuần mở dây kiểm tra: mắt còn xanh là sống; cắt ngọn gốc ghép phía trên mắt để mắt nảy chồi.</li>
</ol>

<h3>III. Chăm sóc, đánh giá</h3>
<p>Che nắng, tưới giữ ẩm, tránh đọng nước vào vết ghép; <b>tỉa bỏ chồi mọc từ gốc ghép</b>. Đánh giá theo tỉ lệ cây sống, vết ghép liền, chồi khoẻ. Cẩn thận dao sắc: cắt hướng ra xa người.</p>

<div class="key"><b class="lbl">Ghi nhớ</b>Ghép thành công cần: <b>dao sắc sạch – cắt phẳng – tượng tầng khớp – bó chặt, giữ ẩm – chăm sóc, tỉa chồi gốc</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Chạm tay vào mặt cắt, để vết cắt khô lâu hoặc lấy cành quá non đều làm tỉ lệ sống thấp. Chồi mọc <b>từ gốc ghép</b> phải bỏ, nếu không nó giành dinh dưỡng của cành ghép.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Gốc ghép và cành ghép cần có <b>khả năng hoà hợp</b>, thường cùng loài hoặc cùng chi (ví dụ cam ghép trên gốc bưởi, chanh). Gốc ghép được chọn theo mục tiêu: chịu úng, chịu mặn, kháng bệnh rễ, hoặc làm cây thấp tán.</div>
`,
      ex: [
        { q: 'Sau khi ghép, cành ghép héo khô sau một tuần. Nêu ba nguyên nhân có thể.',
          a: '<p>Tượng tầng không khớp; quấn dây lỏng, hở làm mất nước hoặc nước mưa ngấm vào; dao cùn, mặt cắt dập hay bẩn gây nhiễm nấm; cành ghép quá non hoặc đã để lâu bị khô.</p>' },
        { q: 'Vì sao phải che nắng cho cây mới ghép?',
          a: '<p>Nắng gắt làm cành, mắt ghép <b>mất nước</b> khi mạch dẫn chưa nối liền; che nắng, giữ ẩm giúp mô sẹo hình thành, vết ghép liền.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 2, q: 'Điều kiện quan trọng nhất để vết ghép liền là', o: ['gốc ghép càng già càng tốt.', 'tượng tầng của cành (mắt) ghép tiếp xúc khít với tượng tầng gốc ghép.', 'cành ghép dài hơn 1 mét.', 'bôi dầu vào mặt cắt.'], a: 1, why: 'Mạch dẫn nối lại từ tượng tầng.' },
        { t: 'mc', lv: 1, q: 'Quấn dây nylon sau khi ghép nhằm', o: ['trang trí cây.', 'ngăn cây quang hợp.', 'cố định vết ghép, giữ ẩm, hạn chế nước và mầm bệnh vào.', 'làm cành ghép chết.'], a: 2, why: 'Cố định và giữ ẩm vết ghép.' },
        { t: 'mc', lv: 2, q: 'Cành ghép tốt nhất nên lấy từ', o: ['cành bánh tẻ khoẻ trên cây mẹ giống tốt, sạch bệnh.', 'cành sâu bệnh để tập miễn dịch.', 'cành quá non vừa nhú.', 'cành khô đã rụng.'], a: 0, why: 'Cành bánh tẻ, sạch bệnh cho tỉ lệ sống cao.' },
        { t: 'mc', lv: 2, q: 'Sau khi ghép mắt, thấy mắt còn xanh, đã liền, việc làm tiếp theo phù hợp là', o: ['nhổ bỏ cả cây.', 'để chồi gốc ghép phát triển tự do.', 'bóc bỏ mắt ghép.', 'cắt ngọn gốc ghép phía trên mắt để mắt nảy chồi.'], a: 3, why: 'Cắt ngọn gốc giúp dinh dưỡng dồn cho mắt ghép.' },
        { t: 'mc', lv: 3, q: 'Cây bưởi ghép mọc nhiều chồi khoẻ từ phía dưới vết ghép. Nên', o: ['giữ lại để cây rậm.', 'tỉa bỏ vì chúng giành dinh dưỡng và không mang đặc tính giống ghép.', 'bón thêm đạm cho chồi đó.', 'cắt cành ghép đi.'], a: 1, why: 'Chồi gốc ghép cạnh tranh dinh dưỡng.' },
        { t: 'tf', lv: 2, q: 'Xét thực hành ghép.', it: [
          ['Dao ghép cần sắc và sạch để mặt cắt phẳng, ít nhiễm bệnh.', 1, 'Đúng.'],
          ['Gốc ghép thường là cây mọc từ hạt có bộ rễ khoẻ.', 1, 'Đúng.'],
          ['Có thể ghép cành cam lên gốc lúa.', 0, 'Sai. Gốc và cành phải có quan hệ gần để hoà hợp.'],
          ['Sau ghép nên phơi nắng gắt để vết ghép nhanh khô.', 0, 'Sai. Cần che nắng, giữ ẩm.']
        ] }
      ]
    }
  ]
});
