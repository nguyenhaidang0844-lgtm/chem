/* Công nghệ 10 · Trồng trọt · Chương 1 Giới thiệu chung về trồng trọt (Bài 1–2). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.com). */
CN.chapter({
  book: 'cn10-tt', ch: 1, title: 'Giới thiệu chung về trồng trọt',
  lead: 'Vai trò, triển vọng của trồng trọt trong cách mạng công nghiệp 4.0; phân loại cây trồng và các yếu tố quyết định năng suất.',
  lessons: [
    {
      no: 1, title: 'Giới thiệu về trồng trọt',
      aim: 'Học xong bài này em cần: nêu vai trò, triển vọng của trồng trọt trong bối cảnh cách mạng công nghiệp 4.0; kể một số thành tựu công nghệ cao trong trồng trọt; nêu yêu cầu đối với người lao động trong trồng trọt.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Trồng trọt cho ta <b>cái ăn, nguyên liệu và hàng xuất khẩu</b>. Công nghệ cao đang biến nghề "trông trời, trông đất" thành nghề <b>đo được và điều khiển được</b>.</div>

<h3>I. Vai trò và triển vọng của trồng trọt</h3>
<h4>1. Vai trò</h4>
<div class="tbl narrow"><table>
<thead><tr><th>Vai trò</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td><b>Đảm bảo an ninh lương thực</b></td><td>Lúa gạo, ngô, khoai, sắn</td></tr>
<tr><td><b>Cung cấp thức ăn cho chăn nuôi</b></td><td>Ngô, đậu tương, cỏ trồng</td></tr>
<tr><td><b>Cung cấp nguyên liệu cho công nghiệp</b></td><td>Mía làm đường, bông lấy sợi, cao su, cà phê</td></tr>
<tr><td><b>Tạo hàng hoá xuất khẩu</b></td><td>Gạo, cà phê, chè, hồ tiêu, trái cây</td></tr>
<tr><td><b>Tạo việc làm, tăng thu nhập</b></td><td>Lao động nông thôn, dịch vụ nông nghiệp</td></tr>
</tbody></table></div>

<h4>2. Triển vọng trong cách mạng công nghiệp 4.0</h4>
<p><b>Trồng trọt công nghệ cao</b> giúp tiết kiệm chi phí, tăng năng suất và chất lượng nông sản, bảo vệ môi trường, <b>giảm lệ thuộc vào thời tiết</b> và <b>khắc phục tính mùa vụ</b>. Các công nghệ được đưa vào sản xuất: <b>Internet vạn vật (IoT), trí tuệ nhân tạo (AI), tự động hoá, công nghệ nano, công nghệ sinh học, công nghệ chiếu sáng</b>...</p>
<figure class="fig"><svg viewBox="0 0 360 124" role="img" aria-label="Sơ đồ tưới tự động: cảm biến đo độ ẩm đất gửi tín hiệu về bộ điều khiển, bộ điều khiển bật bơm và van để tưới nhỏ giọt, cảm biến đo lại để điều chỉnh">
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="2" y="20" width="74" height="50"/><rect x="96" y="20" width="74" height="50"/><rect x="190" y="20" width="74" height="50"/><rect x="284" y="20" width="74" height="50" fill="#ffd166"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="39" y="42">Cảm biến</text><text x="39" y="58">độ ẩm đất</text><text x="133" y="42">Bộ điều</text><text x="133" y="58">khiển</text><text x="227" y="42">Bơm, van</text><text x="227" y="58">tự động</text><text x="321" y="42">Tưới</text><text x="321" y="58">nhỏ giọt</text></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M76 45 H89"/><path d="M170 45 H183"/><path d="M264 45 H277"/><path d="M321 70 V96 H39 V79"/></g>
<g fill="#9b1c40"><path d="M96 45 l-8 -5 v10 z"/><path d="M190 45 l-8 -5 v10 z"/><path d="M284 45 l-8 -5 v10 z"/><path d="M39 70 l-5 9 h10 z"/></g>
<text x="180" y="116" font-size="11" font-weight="700" fill="#9b1c40" text-anchor="middle">đo lại độ ẩm → điều chỉnh lượng nước</text>
</svg><figcaption>Một vòng tưới thông minh: đo → quyết định → tưới → đo lại.</figcaption></figure>

<h3>II. Một số thành tựu trong trồng trọt</h3>
<div class="tbl"><table>
<thead><tr><th>Ở Việt Nam</th><th>Trên thế giới</th></tr></thead>
<tbody>
<tr><td><b>Cơ giới hoá</b>: máy làm đất, máy cấy, máy gặt đập liên hợp</td><td><b>Nhật Bản</b>: nhà máy trồng xà lách dùng đèn LED ở Miyagi</td></tr>
<tr><td>Trồng cây trong <b>nhà kính, nhà lưới</b></td><td><b>Hà Lan</b>: vườn hoa tulip Keukenhof rộng khoảng 32 ha</td></tr>
<tr><td><b>Thuỷ canh, khí canh</b> (trồng không dùng đất)</td><td><b>Hoa Kỳ</b>: các trang trại táo quy mô lớn ở California</td></tr>
<tr><td><b>Tưới tự động, tiết kiệm nước</b>: nhỏ giọt, phun sương, phun mưa</td><td><b>Dubai (UAE)</b>: vườn hoa giữa sa mạc rộng khoảng 72 000 m<sup>2</sup></td></tr>
</tbody></table></div>

<h3>III. Yêu cầu đối với người lao động trong trồng trọt</h3>
<ul>
<li>Có <b>sức khoẻ</b>, chăm chỉ, có trách nhiệm với công việc.</li>
<li>Có <b>kiến thức, kĩ năng</b> trồng trọt, biết vận hành máy móc, thiết bị.</li>
<li>Có ý thức <b>an toàn lao động</b> và <b>bảo vệ môi trường</b>.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Vai trò: <b>lương thực, thức ăn chăn nuôi, nguyên liệu công nghiệp, xuất khẩu, việc làm</b>. Triển vọng 4.0: công nghệ cao giúp <b>tăng năng suất, chất lượng, bảo vệ môi trường, ít lệ thuộc thời tiết, trồng được trái vụ</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Công nghệ cao <b>không</b> có nghĩa là bỏ con người ra ngoài: người trồng phải có kiến thức để cài đặt, theo dõi, xử lí khi cảm biến hay bơm trục trặc.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>So sánh khi trả lời câu tự luận: trồng trọt truyền thống <b>vốn thấp, phụ thuộc thời tiết, sản lượng bấp bênh</b>; trồng trọt công nghệ cao <b>vốn đầu tư lớn, cần trình độ, nhưng chủ động môi trường, năng suất ổn định, truy xuất nguồn gốc dễ hơn</b>. Đề xuất mô hình phải đi kèm điều kiện vốn, thị trường tiêu thụ và nhân lực.</div>
`,
      ex: [
        { q: 'Vì sao nói trồng trọt góp phần đảm bảo an ninh lương thực? Nêu thêm hai vai trò khác kèm ví dụ ở địa phương em.',
          a: '<p>Trồng trọt tạo ra lúa, ngô, khoai... là nguồn lương thực chính, giúp cả nước đủ ăn kể cả khi có thiên tai, dịch bệnh hay biến động giá. Vai trò khác, ví dụ: cung cấp thức ăn chăn nuôi (ngô, cỏ voi cho bò), tạo hàng xuất khẩu (cà phê, sầu riêng, hồ tiêu).</p>' },
        { q: 'Một nông trại lắp cảm biến độ ẩm đất, tự bật tưới nhỏ giọt khi đất khô. Nêu công nghệ được dùng và hai lợi ích.',
          a: '<p>Ứng dụng <b>IoT và tự động hoá</b> kết hợp công nghệ <b>tưới tiết kiệm</b>. Lợi ích: tiết kiệm nước và công lao động; giữ độ ẩm ổn định nên cây sinh trưởng đều, năng suất, chất lượng tốt hơn.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Sản phẩm trồng trọt nào là nguyên liệu chính cho ngành công nghiệp sản xuất đường?', o: ['Mía.', 'Lúa nếp.', 'Cải bắp.', 'Hoa hồng.'], a: 0, why: 'Mía là nguyên liệu của công nghiệp đường.' },
        { t: 'mc', lv: 1, q: 'Nội dung nào <b>không</b> phải vai trò của trồng trọt?', o: ['Cung cấp lương thực cho con người.', 'Cung cấp thức ăn cho chăn nuôi.', 'Cung cấp con giống cho trại lợn.', 'Cung cấp nông sản để xuất khẩu.'], a: 2, why: 'Con giống vật nuôi là sản phẩm của chăn nuôi.' },
        { t: 'mc', lv: 2, q: 'Trồng rau quanh năm trong nhà kính có điều khiển nhiệt độ và đèn chiếu sáng thể hiện rõ ưu thế nào của trồng trọt công nghệ cao?', o: ['Không cần vốn đầu tư.', 'Không cần người có chuyên môn.', 'Chỉ trồng được một vụ mỗi năm.', 'Giảm lệ thuộc thời tiết, khắc phục tính mùa vụ.'], a: 3, why: 'Chủ động môi trường nên trồng được trái vụ, ít phụ thuộc thời tiết.' },
        { t: 'mc', lv: 2, q: 'Hệ thống tưới điều khiển bằng cảm biến độ ẩm và điện thoại qua Internet là ứng dụng chủ yếu của', o: ['công nghệ đúc kim loại.', 'Internet vạn vật (IoT) và tự động hoá.', 'công nghệ luyện kim.', 'công nghệ xẻ gỗ.'], a: 1, why: 'Thiết bị đo gửi dữ liệu qua mạng và điều khiển tự động: IoT.' },
        { t: 'mc', lv: 3, q: 'Một hộ chuyển từ trồng lúa sang trồng rau thuỷ canh trong nhà màng. Yêu cầu nào đối với người lao động trở nên quan trọng hơn?', o: ['Chỉ cần sức khoẻ để cuốc đất.', 'Không cần quan tâm an toàn lao động.', 'Biết vận hành thiết bị và quản lí dung dịch dinh dưỡng.', 'Chỉ cần kinh nghiệm xem lịch thời vụ cũ.'], a: 2, why: 'Thuỷ canh đòi hỏi kiến thức, kĩ năng vận hành, theo dõi pH, nồng độ dinh dưỡng.' },
        { t: 'tf', lv: 2, q: 'Xét thành tựu và triển vọng của trồng trọt.', it: [
          ['Tưới nhỏ giọt, phun sương là các kĩ thuật tưới tiết kiệm nước.', 1, 'Đúng.'],
          ['Thuỷ canh và khí canh đã được ứng dụng ở Việt Nam.', 1, 'Đúng.'],
          ['Nhà máy trồng xà lách chiếu đèn LED ở Miyagi là thành tựu của Nhật Bản.', 1, 'Đúng.'],
          ['Trong cách mạng công nghiệp 4.0, trồng trọt không cần dữ liệu hay trí tuệ nhân tạo.', 0, 'Sai. IoT, AI, tự động hoá là các công nghệ chủ lực.']
        ] }
      ]
    },
    {
      no: 2, title: 'Cây trồng và các yếu tố chính trong trồng trọt',
      aim: 'Học xong bài này em cần: phân loại được cây trồng theo nguồn gốc, đặc tính sinh vật học và mục đích sử dụng; phân tích được vai trò của giống, ánh sáng, nhiệt độ, nước, đất, dinh dưỡng và kĩ thuật canh tác.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Cùng một giống mà nơi được mùa, nơi mất mùa: năng suất là kết quả của <b>giống × môi trường</b> (ánh sáng, nhiệt, nước, đất, dinh dưỡng) <b>× cách chăm sóc</b>.</div>

<h3>I. Phân loại cây trồng</h3>
<div class="tbl"><table>
<thead><tr><th>Căn cứ</th><th>Nhóm</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td rowspan="3"><b>Nguồn gốc</b></td><td>Cây ôn đới</td><td>Dâu tây, mận, lê, táo tây</td></tr>
<tr><td>Cây nhiệt đới</td><td>Xoài, ổi, chôm chôm, sầu riêng</td></tr>
<tr><td>Cây á nhiệt đới</td><td>Bơ</td></tr>
<tr><td rowspan="3"><b>Đặc tính sinh vật học</b></td><td>Chu kì sống: hằng năm / lâu năm</td><td>Lúa, đậu / cà phê, cao su, nhãn</td></tr>
<tr><td>Thân: thân thảo / thân gỗ</td><td>Lúa, rau cải / xoài, cao su</td></tr>
<tr><td>Số lá mầm: một / hai lá mầm</td><td>Lúa, ngô / đậu, lạc, cà chua</td></tr>
<tr><td><b>Mục đích sử dụng</b></td><td>Lương thực, ăn quả, rau, công nghiệp, dược liệu, lấy gỗ, hoa cảnh</td><td>Lúa; cam; cải; mía; đinh lăng; keo; cúc</td></tr>
</tbody></table></div>

<h3>II. Cây trồng và các yếu tố chính</h3>
<figure class="fig"><svg viewBox="0 0 360 196" role="img" aria-label="Bảy yếu tố chính tác động đến cây trồng: giống, ánh sáng, nhiệt độ, nước và độ ẩm, đất, dinh dưỡng, kĩ thuật canh tác">
<g stroke="#9b1c40" stroke-width="2"><path d="M180 36 V78"/><path d="M106 64 L146 94"/><path d="M106 120 H138"/><path d="M106 176 L146 146"/><path d="M254 64 L214 94"/><path d="M254 120 H222"/><path d="M254 176 L214 146"/></g>
<circle cx="180" cy="120" r="42" fill="#ffd166" stroke="#2a0a14" stroke-width="2.5"/>
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="132" y="6" width="96" height="30"/><rect x="10" y="49" width="96" height="30"/><rect x="10" y="105" width="96" height="30"/><rect x="10" y="161" width="96" height="30"/><rect x="254" y="49" width="96" height="30"/><rect x="254" y="105" width="96" height="30"/><rect x="254" y="158" width="96" height="37"/></g>
<g font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="180" y="26">Giống</text><text x="58" y="69">Ánh sáng</text><text x="58" y="125">Nhiệt độ</text><text x="58" y="181">Nước, độ ẩm</text><text x="302" y="69">Đất</text><text x="302" y="125">Dinh dưỡng</text><text x="302" y="173" font-size="11">Kĩ thuật</text><text x="302" y="190" font-size="11">canh tác</text><text x="180" y="114" font-size="13">CÂY</text><text x="180" y="134" font-size="13">TRỒNG</text></g>
</svg></figure>
<div class="tbl narrow"><table>
<thead><tr><th>Yếu tố</th><th>Vai trò, lưu ý</th></tr></thead>
<tbody>
<tr><td><b>Giống</b></td><td>Quyết định trước hết <b>năng suất, phẩm chất, khả năng chống chịu</b></td></tr>
<tr><td><b>Ánh sáng</b></td><td>Năng lượng cho <b>quang hợp</b>; <b>độ dài chiếu sáng</b> ảnh hưởng đến ra hoa</td></tr>
<tr><td><b>Nhiệt độ</b></td><td>Chi phối quang hợp, hô hấp, sinh trưởng; đa số cây trồng thích hợp trong khoảng <b>15–40 °C</b> (tuỳ loài)</td></tr>
<tr><td><b>Nước, độ ẩm</b></td><td>Thành phần của cây, hoà tan và vận chuyển dinh dưỡng; thiếu thì héo, thừa thì úng rễ</td></tr>
<tr><td><b>Đất</b></td><td>Giữ cây <b>đứng vững</b>; dự trữ, cung cấp <b>nước, dinh dưỡng, không khí</b></td></tr>
<tr><td><b>Dinh dưỡng</b></td><td>Đa lượng N, P, K; trung lượng Ca, Mg, S; vi lượng Fe, Zn, B, Mn, Cu, Mo...</td></tr>
<tr><td><b>Kĩ thuật canh tác</b></td><td>Làm đất, thời vụ, mật độ, tưới, bón, phòng trừ sâu bệnh: khai thác tối đa tiềm năng giống</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Ba cách phân loại: <b>nguồn gốc, đặc tính sinh vật học, mục đích sử dụng</b>. Bảy yếu tố: <b>giống, ánh sáng, nhiệt độ, nước và độ ẩm, đất, dinh dưỡng, kĩ thuật canh tác</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Một cây thuộc <b>nhiều nhóm cùng lúc</b>: ngô là cây hằng năm, thân thảo, một lá mầm, dùng làm lương thực và thức ăn chăn nuôi. Đề hỏi theo căn cứ nào thì xếp theo căn cứ ấy.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b><b>Quang chu kì</b>: cây ngày ngắn (hoa cúc) ra hoa khi đêm đủ dài; cây ngày dài (thanh long) ra hoa khi đêm đủ ngắn. Vì thế người trồng thanh long <b>thắp đèn ban đêm</b> để ra hoa trái vụ, còn người trồng cúc thắp đèn để <b>hãm ra hoa</b>, cho cành dài.</div>
`,
      ex: [
        { q: 'Xếp cây lạc (đậu phộng) vào các nhóm theo đặc tính sinh vật học và mục đích sử dụng.',
          a: '<p>Theo đặc tính sinh vật học: cây <b>hằng năm</b>, <b>thân thảo</b>, <b>hai lá mầm</b>. Theo mục đích sử dụng: cây lấy hạt làm thực phẩm và nguyên liệu ép dầu (cây công nghiệp ngắn ngày).</p>' },
        { q: 'Vì sao cùng một giống lúa, vụ đông xuân ở đồng bằng sông Cửu Long thường cho năng suất cao hơn vụ hè thu?',
          a: '<p>Vụ đông xuân <b>nhiều nắng</b> (quang hợp mạnh), nước chủ động, ít mưa bão làm đổ ngã, sâu bệnh thường nhẹ hơn; hè thu mưa nhiều, ít nắng, nóng ẩm dễ phát sinh bệnh. Giống như nhau, khác biệt do <b>yếu tố môi trường</b>.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Xét theo nguồn gốc, cây nào sau đây thuộc nhóm cây ôn đới?', o: ['Xoài.', 'Ổi.', 'Dâu tây.', 'Chôm chôm.'], a: 2, why: 'Dâu tây có nguồn gốc vùng ôn đới; ba cây còn lại là cây nhiệt đới.' },
        { t: 'mc', lv: 1, q: 'Cây nào sau đây là cây một lá mầm?', o: ['Ngô.', 'Lạc.', 'Đậu tương.', 'Cà chua.'], a: 0, why: 'Ngô thuộc cây một lá mầm.' },
        { t: 'mc', lv: 2, q: 'Yếu tố cung cấp năng lượng trực tiếp cho quang hợp là', o: ['nước.', 'ánh sáng.', 'đất.', 'phân kali.'], a: 1, why: 'Ánh sáng là nguồn năng lượng của quang hợp.' },
        { t: 'mc', lv: 2, q: 'Phát biểu nào nêu đúng vai trò của đất trồng?', o: ['Tự quang hợp thay cho cây.', 'Chỉ giữ cây đứng vững, không cung cấp gì khác.', 'Quyết định đặc tính di truyền của giống.', 'Giữ cây đứng vững; dự trữ, cung cấp nước, dinh dưỡng và không khí.'], a: 3, why: 'Đất vừa là giá đỡ vừa là kho nước, dinh dưỡng, không khí cho rễ.' },
        { t: 'mc', lv: 3, q: 'Nhà vườn thắp đèn ban đêm cho thanh long ra hoa trái vụ là đã tác động vào yếu tố', o: ['độ ẩm đất.', 'thời gian chiếu sáng.', 'thành phần cơ giới đất.', 'giống cây.'], a: 1, why: 'Thanh long là cây ngày dài; kéo dài thời gian chiếu sáng kích thích ra hoa.' },
        { t: 'mc', lv: 3, q: 'Hai ruộng trồng cùng giống, cùng loại đất, cùng thời tiết; ruộng bón phân cân đối và tưới đúng lúc cho năng suất cao hơn hẳn. Yếu tố tạo ra khác biệt là', o: ['giống.', 'ánh sáng.', 'kĩ thuật canh tác.', 'nhiệt độ không khí.'], a: 2, why: 'Khác nhau ở cách bón, tưới: kĩ thuật canh tác.' },
        { t: 'tf', lv: 2, q: 'Xét phân loại cây trồng và các yếu tố trồng trọt.', it: [
          ['Lúa là cây hằng năm, thân thảo, một lá mầm.', 1, 'Đúng.'],
          ['Cà phê và cao su là cây lâu năm.', 1, 'Đúng.'],
          ['Đa số cây trồng sinh trưởng tốt ở mọi mức nhiệt, kể cả trên 50 °C.', 0, 'Sai. Mỗi loài có khoảng nhiệt thích hợp, thường trong khoảng 15–40 °C.'],
          ['Giống tốt thì không cần chăm sóc vẫn đạt năng suất tối đa.', 0, 'Sai. Tiềm năng giống chỉ phát huy khi đủ điều kiện môi trường và canh tác đúng.']
        ] }
      ]
    }
  ]
});
