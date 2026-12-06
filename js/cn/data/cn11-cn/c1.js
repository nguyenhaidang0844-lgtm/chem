/* Công nghệ 11 · Chăn nuôi · Chương 1 Giới thiệu chung về chăn nuôi (Bài 1–2). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). */
CN.chapter({
  book: 'cn11-cn', ch: 1, title: 'Giới thiệu chung về chăn nuôi',
  lead: 'Vai trò, thành tựu công nghệ cao và triển vọng của chăn nuôi; cách phân loại vật nuôi, ba phương thức chăn nuôi và xu hướng chăn nuôi bền vững, thông minh.',
  lessons: [
    {
      no: 1, title: 'Vai trò và triển vọng của chăn nuôi',
      aim: 'Học xong bài này em cần: nêu vai trò của chăn nuôi; kể được thành tựu ứng dụng công nghệ cao và triển vọng của chăn nuôi trong cách mạng công nghiệp 4.0; nêu yêu cầu đối với người lao động trong chăn nuôi.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Chăn nuôi cho ta <b>thịt, trứng, sữa</b>, nguyên liệu, sức kéo và phân bón. Công nghệ cao đang giúp trại nuôi <b>chọn giống nhanh hơn, chăm sóc chính xác hơn, ít ô nhiễm hơn</b>.</div>

<h3>I. Vai trò của chăn nuôi</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Vai trò</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td><b>Cung cấp thực phẩm giàu protein</b></td><td>Thịt lợn, thịt gà, trứng, sữa bò</td></tr>
<tr><td><b>Cung cấp nguyên liệu cho công nghiệp chế biến</b></td><td>Sữa làm phô mai, sữa chua; da, lông cho may mặc</td></tr>
<tr><td><b>Cung cấp sức kéo</b></td><td>Trâu, bò, ngựa kéo cày, kéo xe</td></tr>
<tr><td><b>Cung cấp phân bón cho trồng trọt</b></td><td>Phân chuồng ủ hoai</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 144" role="img" aria-label="Vòng liên kết trồng trọt và chăn nuôi: trồng trọt cấp thức ăn cho chăn nuôi, chăn nuôi cho thịt trứng sữa, chất thải qua ủ phân hoặc biogas thành phân bón và khí đốt">
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="10" y="50" width="90" height="44"/><rect x="260" y="50" width="90" height="44" fill="#ffd166"/><rect x="125" y="104" width="110" height="36"/></g>
<g font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="55" y="77">Trồng trọt</text><text x="305" y="77">Chăn nuôi</text><text x="180" y="127">Ủ phân, biogas</text></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M100 60 H251"/><path d="M305 94 V122 H244"/><path d="M125 122 H55 V103"/><path d="M180 104 V90"/><path d="M305 50 V28"/></g>
<g fill="#9b1c40"><path d="M260 60 l-9 -5 v10 z"/><path d="M235 122 l9 -5 v10 z"/><path d="M55 94 l-5 9 h10 z"/><path d="M180 82 l-5 9 h10 z"/><path d="M305 20 l-5 9 h10 z"/></g>
<g font-size="11" font-weight="700" fill="#9b1c40" text-anchor="middle"><text x="180" y="52">thức ăn: ngô, cỏ, phụ phẩm</text><text x="180" y="77">khí đốt</text><text x="277" y="138">chất thải</text><text x="88" y="138">phân bón</text><text x="305" y="14">thịt, trứng, sữa</text></g>
</svg><figcaption>Chăn nuôi gắn với trồng trọt: phụ phẩm thành thức ăn, chất thải thành phân bón và khí đốt.</figcaption></figure>

<h3>II. Thành tựu ứng dụng công nghệ cao trong chăn nuôi</h3>
<div class="tbl"><table>
<thead><tr><th>Lĩnh vực</th><th>Công nghệ tiêu biểu</th><th>Hiệu quả</th></tr></thead>
<tbody>
<tr><td><b>Giống vật nuôi</b></td><td><b>Cấy truyền phôi</b>, <b>thụ tinh nhân tạo</b>, <b>công nghệ gene</b></td><td>Tăng nhanh đàn bò sữa, bò thịt tốt; nâng cao chất lượng giống; lựa chọn giới tính phôi theo nhu cầu</td></tr>
<tr><td><b>Nuôi dưỡng, chăm sóc</b></td><td><b>Cảm biến, IoT, công nghệ thông tin, cơ giới hoá, tự động hoá</b></td><td>Chăm sóc khoa học, chính xác; giảm sức lao động; là nền tảng cho chăn nuôi bền vững, thông minh</td></tr>
<tr><td><b>Xử lí chất thải, bảo vệ môi trường</b></td><td><b>Biogas, đệm lót sinh học, chế phẩm vi sinh</b></td><td>Giảm ô nhiễm, tạo khí đốt và phân bón, tăng hiệu quả kinh tế</td></tr>
</tbody></table></div>

<h3>III. Triển vọng của chăn nuôi trong cách mạng công nghiệp 4.0</h3>
<ul>
<li><b>Đáp ứng nhu cầu tiêu dùng ngày càng cao</b>: mức tiêu thụ thịt, trứng, sữa bình quân đầu người của nước ta còn thấp so với thế giới và khu vực.</li>
<li><b>Đáp ứng nhu cầu xuất khẩu</b>: dân số tăng, đô thị hoá, thu nhập cao hơn làm nhu cầu thực phẩm nguồn gốc động vật tăng mạnh (dự báo khoảng 70% trong vài thập kỉ tới).</li>
<li><b>Nhờ khoa học công nghệ</b>: Internet, máy tính, cảm biến, điện toán đám mây, trí tuệ nhân tạo giúp <b>công nghiệp hoá</b> hầu hết các khâu, từ sản xuất, chế biến, bảo quản đến tiêu thụ.</li>
<li><b>Nhờ chính sách của Nhà nước</b>: Chiến lược phát triển chăn nuôi giai đoạn 2021–2030, tầm nhìn 2045 (Quyết định 1520/QĐ-TTg năm 2020): phát triển công nghệ sản xuất và chuồng trại, giết mổ và chế biến, đào tạo lao động chất lượng cao, ban hành chính sách hỗ trợ.</li>
</ul>

<h3>IV. Yêu cầu đối với người lao động trong chăn nuôi</h3>
<ul>
<li>Có <b>sức khoẻ</b> tốt, <b>chăm chỉ</b>, có <b>trách nhiệm</b> cao.</li>
<li>Có <b>kiến thức, kĩ năng</b> chăn nuôi; tuân thủ <b>an toàn lao động</b>.</li>
<li><b>Yêu thích vật nuôi</b>, chịu khó quan sát, ghi nhớ và phân biệt vật nuôi.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Vai trò: <b>thực phẩm, nguyên liệu, sức kéo, phân bón</b>. Công nghệ cao đi vào ba mảng: <b>giống</b> (phôi, thụ tinh nhân tạo, gene), <b>chăm sóc</b> (cảm biến, IoT, tự động hoá), <b>chất thải</b> (biogas, đệm lót, vi sinh).</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Đề hay trộn thành tựu giữa các mảng: <b>đệm lót sinh học, biogas</b> thuộc xử lí chất thải; <b>cấy truyền phôi, thụ tinh nhân tạo</b> thuộc giống.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Khi viết triển vọng, đừng chỉ liệt kê: nối <b>cầu</b> (dân số, thu nhập, xuất khẩu) với <b>cung</b> (giống tốt, công nghệ, chính sách) rồi nêu <b>thách thức</b> đi kèm: dịch bệnh, giá thức ăn phụ thuộc nhập khẩu, ô nhiễm chất thải, yêu cầu truy xuất nguồn gốc.</div>
`,
      ex: [
        { q: 'Nêu bốn vai trò của chăn nuôi và lấy mỗi vai trò một ví dụ ở địa phương em.',
          a: '<p>Thực phẩm (trứng gà, thịt lợn); nguyên liệu chế biến (sữa bò cho nhà máy sữa, da cho thuộc da); sức kéo (trâu cày ruộng, bò kéo xe); phân bón (phân gà, phân bò ủ hoai bón rau).</p>' },
        { q: 'Một trại lợn lắp cảm biến nhiệt độ, quạt và giàn mát tự động, đồng thời xây hầm biogas. Hãy chỉ ra công nghệ thuộc mảng nào và lợi ích của từng công nghệ.',
          a: '<p><b>Cảm biến, tự động hoá</b> thuộc nuôi dưỡng, chăm sóc: giữ nhiệt độ ổn định, giảm công theo dõi, lợn ít bị stress nhiệt. <b>Biogas</b> thuộc xử lí chất thải: giảm mùi và ô nhiễm, tạo khí đốt, bã thải dùng làm phân.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Nội dung nào sau đây là vai trò của chăn nuôi?', o: ['Cung cấp phân đạm hoá học cho trồng trọt.', 'Cung cấp thực phẩm giàu protein cho con người.', 'Cung cấp gỗ cho công nghiệp chế biến.', 'Cung cấp giống cây ăn quả cho nhà vườn.'], a: 1, why: 'Thịt, trứng, sữa là thực phẩm giàu protein.' },
        { t: 'mc', lv: 1, q: 'Công nghệ nào giúp tăng nhanh số lượng đàn bò sữa chất lượng cao?', o: ['Công nghệ biogas.', 'Công nghệ đệm lót sinh học.', 'Công nghệ cấy truyền phôi.', 'Công nghệ thuỷ canh.'], a: 2, why: 'Cấy truyền phôi nhân nhanh con của bò cái cao sản.' },
        { t: 'mc', lv: 2, q: 'Công nghệ nào vừa xử lí chất thải chăn nuôi vừa tạo ra khí đốt?', o: ['Đệm lót sinh học.', 'Cảm biến nhiệt độ chuồng nuôi.', 'Thụ tinh nhân tạo.', 'Hầm biogas.'], a: 3, why: 'Vi sinh vật phân giải chất thải trong điều kiện kị khí sinh ra khí sinh học.' },
        { t: 'mc', lv: 2, q: 'Bò đeo vòng cảm biến theo dõi hoạt động, tự gửi cảnh báo về điện thoại khi bò có dấu hiệu ốm. Đây là ứng dụng chủ yếu của', o: ['cảm biến và Internet vạn vật (IoT).', 'công nghệ gene.', 'công nghệ biogas.', 'cấy truyền phôi.'], a: 0, why: 'Thiết bị đo và truyền dữ liệu qua mạng.' },
        { t: 'mc', lv: 2, q: 'Cơ sở nào cho thấy chăn nuôi nước ta còn nhiều triển vọng?', o: ['Mức tiêu thụ thịt, trứng, sữa bình quân đầu người đã cao nhất thế giới.', 'Dân số tăng làm nhu cầu thực phẩm động vật giảm.', 'Nhu cầu trong nước và xuất khẩu còn tăng, công nghệ cao được ứng dụng ngày càng nhiều.', 'Nhà nước hạn chế đầu tư cho chăn nuôi.'], a: 2, why: 'Cầu còn lớn, có công nghệ và chính sách hỗ trợ.' },
        { t: 'mc', lv: 3, q: 'Một người muốn làm việc ở trại gà công nghiệp quy mô lớn. Bộ yêu cầu nào phù hợp nhất?', o: ['Chỉ cần vốn, không cần biết kĩ thuật.', 'Chỉ cần sức khoẻ, không cần tuân thủ an toàn lao động.', 'Chỉ cần theo dõi giá gà ngoài chợ.', 'Sức khoẻ, trách nhiệm, kiến thức và kĩ năng chăn nuôi, ý thức an toàn và bảo vệ môi trường.'], a: 3, why: 'Đó là các yêu cầu cơ bản của người lao động trong chăn nuôi.' },
        { t: 'tf', lv: 2, q: 'Xét vai trò và thành tựu của chăn nuôi.', it: [
          ['Chăn nuôi cung cấp phân bón hữu cơ cho trồng trọt.', 1, 'Đúng.'],
          ['Công nghệ gene được dùng để lựa chọn giới tính của phôi.', 1, 'Đúng.'],
          ['Đệm lót sinh học là thành tựu trong công tác giống vật nuôi.', 0, 'Sai. Đó là công nghệ xử lí chất thải, bảo vệ môi trường.'],
          ['Cơ giới hoá, tự động hoá làm tăng công lao động chăm sóc vật nuôi.', 0, 'Sai. Chúng giảm sức lao động và tăng độ chính xác.']
        ] }
      ]
    },
    {
      no: 2, title: 'Vật nuôi và phương thức chăn nuôi',
      aim: 'Học xong bài này em cần: phân loại được vật nuôi theo nguồn gốc, đặc tính sinh vật học, mục đích sử dụng; so sánh ba phương thức chăn nuôi; nêu xu hướng chăn nuôi bền vững và chăn nuôi thông minh.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Nuôi con gì và nuôi kiểu nào đi cùng nhau: giống địa phương hợp <b>chăn thả</b>, giống cao sản cần <b>chuồng khép kín</b>. Xu hướng mới là nuôi vừa có lãi, vừa <b>sạch môi trường</b>, vật nuôi được đối xử tốt.</div>

<h3>I. Phân loại vật nuôi</h3>
<div class="tbl"><table>
<thead><tr><th>Căn cứ</th><th>Nhóm</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td rowspan="2"><b>Nguồn gốc</b></td><td><b>Bản địa</b>: nuôi lâu đời, thích nghi tốt với khí hậu và tập quán địa phương</td><td>Gà Đông Tảo, gà Hồ, vịt cỏ, lợn Ba Xuyên, bò Bảy Núi, cừu Phan Rang, dê Bách Thảo</td></tr>
<tr><td><b>Ngoại nhập (nhập nội)</b>: nguồn gốc nước ngoài, đưa vào Việt Nam</td><td>Lợn Yorkshire, bò Red Sindhi, trâu Murrah, dê Boer, vịt Anh Đào, gà Plymouth, ngan Pháp</td></tr>
<tr><td rowspan="3"><b>Đặc tính sinh vật học</b></td><td>Trên cạn / dưới nước</td><td>Lợn, gà / cá, tôm</td></tr>
<tr><td>Gia súc / gia cầm; đẻ con / đẻ trứng</td><td>Trâu, lợn (đẻ con) / gà, vịt (đẻ trứng)</td></tr>
<tr><td>Dạ dày 4 túi (<b>nhai lại</b>) / dạ dày đơn</td><td>Trâu, bò, dê, cừu / lợn, ngựa</td></tr>
<tr><td><b>Mục đích sử dụng</b></td><td>Lấy thịt, trứng, sữa, lông, sức kéo, làm cảnh, xiếc, thí nghiệm</td><td>Một loài có thể nhiều mục đích: trâu vừa kéo cày vừa lấy thịt</td></tr>
</tbody></table></div>
<p>Giống bản địa là <b>nguồn gene quý</b>, cần bảo tồn, khai thác và phát triển hợp lí.</p>

<h3>II. Một số phương thức chăn nuôi chủ yếu ở Việt Nam</h3>
<div class="tbl"><table>
<thead><tr><th>Phương thức</th><th>Cách nuôi</th><th>Ưu điểm</th><th>Hạn chế</th></tr></thead>
<tbody>
<tr><td><b>Chăn thả tự do</b></td><td>Không cần chuồng trại kiên cố; vật nuôi tự đi lại, kiếm ăn, tận dụng phụ phẩm</td><td>Vốn đầu tư thấp</td><td>Năng suất thấp, khó bảo đảm an toàn sinh học, dễ xảy ra dịch bệnh</td></tr>
<tr><td><b>Chăn nuôi công nghiệp</b></td><td>Tập trung, mật độ cao, quy trình khép kín; trại đặt xa khu dân cư và đường giao thông</td><td>Năng suất cao, kiểm soát dịch bệnh tốt, hiệu quả kinh tế cao (thịt, trứng, sữa)</td><td>Vốn lớn; nguy cơ ô nhiễm môi trường nếu không xử lí chất thải</td></tr>
<tr><td><b>Bán công nghiệp</b></td><td>Nuôi trong chuồng, cho ăn đầy đủ, kết hợp chăn thả để vận động, tắm nắng, gặm cỏ</td><td>Sản phẩm chất lượng cao, vật nuôi được sống gần với tập tính tự nhiên</td><td>Cần diện tích chăn thả; kiểm soát dịch bệnh khó hơn nuôi khép kín</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 130" role="img" aria-label="Từ chăn thả tự do qua bán công nghiệp đến công nghiệp: vốn, mật độ, năng suất tăng dần; khả năng vận động tự do và chi phí thấp tăng theo chiều ngược lại">
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="4" y="8" width="108" height="46"/><rect x="126" y="8" width="108" height="46" fill="#ffd166"/><rect x="248" y="8" width="108" height="46"/></g>
<g font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="58" y="28">Chăn thả</text><text x="58" y="45">tự do</text><text x="180" y="28">Bán công</text><text x="180" y="45">nghiệp</text><text x="302" y="28">Công</text><text x="302" y="45">nghiệp</text></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M10 72 H341"/><path d="M350 104 H19"/></g>
<g fill="#9b1c40"><path d="M350 72 l-9 -5 v10 z"/><path d="M10 104 l9 -5 v10 z"/></g>
<g font-size="11" font-weight="700" fill="#2a0a14" text-anchor="middle"><text x="180" y="89">vốn, mật độ, năng suất, kiểm soát bệnh tăng</text><text x="180" y="122">vận động tự do, chi phí thấp tăng</text></g>
</svg></figure>

<h3>III. Xu hướng phát triển chăn nuôi</h3>
<h4>1. Chăn nuôi bền vững</h4>
<p>Là nền chăn nuôi <b>bền vững cả về kinh tế, môi trường và xã hội</b>. Đặc điểm: vật nuôi được chăm sóc tốt, <b>thể hiện tập tính tự nhiên</b>; thực phẩm <b>chất lượng, an toàn</b>, giá hợp lí; người chăn nuôi <b>có lãi</b>; <b>môi trường được bảo vệ</b>; hài hoà lợi ích người nuôi, người tiêu dùng, vật nuôi và môi trường.</p>
<h4>2. Chăn nuôi thông minh</h4>
<p>Là chăn nuôi <b>ứng dụng công nghệ, giải pháp giám sát</b> để quản lí hiệu quả hơn, nắm được tình hình toàn trại và lập kế hoạch chăm sóc phù hợp. Đặc điểm:</p>
<ul>
<li>Áp dụng <b>đồng bộ</b> cảm biến, trí tuệ nhân tạo, Internet vạn vật, máy móc.</li>
<li><b>Chọn công nghệ phù hợp</b> với điều kiện và khả năng của người nuôi.</li>
<li><b>Liên kết chuỗi khép kín</b> từ trang trại đến bàn ăn, liên kết các “nhà”: Nhà nước, nhà nông, nhà doanh nghiệp, nhà băng, nhà khoa học.</li>
<li>Sản phẩm <b>an toàn</b>, giá hợp lí, góp phần phát triển bền vững.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Phân loại theo <b>nguồn gốc, đặc tính sinh vật học, mục đích sử dụng</b>. Ba phương thức: <b>chăn thả tự do, công nghiệp, bán công nghiệp</b>. Hai xu hướng: <b>bền vững</b> và <b>thông minh</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Giống <b>nhập nội</b> đã nuôi nhiều năm ở Việt Nam vẫn là giống ngoại nhập khi xếp theo nguồn gốc. Chăn nuôi <b>bền vững</b> không có nghĩa là quay lại chăn thả tự do.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Câu hỏi đề xuất phương thức: nêu <b>điều kiện</b> (đất, vốn, giống, thị trường, khoảng cách dân cư) rồi chọn. Ví dụ đất vườn đồi rộng, vốn vừa, bán gà đặc sản giá cao: <b>bán công nghiệp</b>; vốn lớn, xa dân cư, cần sản lượng lớn: <b>công nghiệp</b> kèm xử lí chất thải.</div>
`,
      ex: [
        { q: 'So sánh chăn thả tự do và chăn nuôi công nghiệp về vốn, năng suất, dịch bệnh và môi trường.',
          a: '<p>Chăn thả tự do: vốn thấp, năng suất thấp, khó kiểm soát dịch bệnh, chất thải phân tán. Công nghiệp: vốn lớn, năng suất cao, kiểm soát dịch bệnh tốt nhờ khép kín, nhưng chất thải tập trung, nguy cơ ô nhiễm cao nếu không xử lí.</p>' },
        { q: 'Một trang trại muốn chuyển dần sang chăn nuôi thông minh. Đề xuất ba giải pháp và lợi ích của mỗi giải pháp.',
          a: '<p>Ví dụ: (1) cảm biến nhiệt, ẩm, khí NH<sub>3</sub> nối với quạt, giàn mát: giữ tiểu khí hậu ổn định; (2) máy cho ăn tự động ghi lượng ăn: tiết kiệm thức ăn, phát hiện sớm con ốm; (3) phần mềm quản lí đàn và truy xuất nguồn gốc: thuận lợi liên kết tiêu thụ.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Vật nuôi nào sau đây là vật nuôi bản địa?', o: ['Gà Đông Tảo.', 'Lợn Yorkshire.', 'Bò Red Sindhi.', 'Trâu Murrah.'], a: 0, why: 'Gà Đông Tảo là giống gà bản địa Việt Nam.' },
        { t: 'mc', lv: 1, q: 'Nhóm vật nuôi nào đều là gia súc nhai lại (dạ dày 4 túi)?', o: ['Lợn, ngựa, thỏ.', 'Trâu, bò, dê, cừu.', 'Gà, vịt, ngan.', 'Chó, mèo, lợn.'], a: 1, why: 'Trâu, bò, dê, cừu có dạ dày 4 ngăn và nhai lại.' },
        { t: 'mc', lv: 2, q: 'Phương thức nuôi tập trung với mật độ cao, quy trình khép kín, trại đặt xa khu dân cư là', o: ['chăn thả tự do.', 'chăn nuôi bán công nghiệp.', 'chăn nuôi nhỏ lẻ tận dụng.', 'chăn nuôi công nghiệp.'], a: 3, why: 'Đó là đặc điểm của chăn nuôi công nghiệp.' },
        { t: 'mc', lv: 2, q: 'Ưu điểm nổi bật của chăn thả tự do là', o: ['năng suất cao nhất.', 'kiểm soát dịch bệnh tốt nhất.', 'vốn đầu tư thấp, tận dụng được phụ phẩm.', 'dễ tự động hoá.'], a: 2, why: 'Không cần chuồng trại tốn kém, tận dụng thức ăn sẵn có.' },
        { t: 'mc', lv: 2, q: 'Đặc điểm nào đúng với chăn nuôi thông minh?', o: ['Phụ thuộc hoàn toàn vào thời tiết.', 'Áp dụng đồng bộ cảm biến, IoT, trí tuệ nhân tạo và liên kết chuỗi từ trang trại đến bàn ăn.', 'Không cần giám sát đàn vật nuôi.', 'Luôn chọn công nghệ đắt nhất, bất kể điều kiện.'], a: 1, why: 'Chăn nuôi thông minh dùng công nghệ giám sát, phù hợp điều kiện và liên kết chuỗi.' },
        { t: 'mc', lv: 3, q: 'Một hộ nuôi gà trong chuồng, cho ăn đầy đủ, ban ngày thả vườn để gà vận động, bới đất, tắm nắng. Đó là phương thức', o: ['chăn nuôi công nghiệp.', 'chăn thả tự do.', 'chăn nuôi bán công nghiệp.', 'nuôi lồng khép kín.'], a: 2, why: 'Kết hợp nuôi chuồng, cho ăn đủ với chăn thả: bán công nghiệp.' },
        { t: 'tf', lv: 2, q: 'Xét phân loại vật nuôi và xu hướng chăn nuôi.', it: [
          ['Bò sữa Holstein Friesian là vật nuôi ngoại nhập.', 1, 'Đúng. Giống có nguồn gốc từ Hà Lan.'],
          ['Một giống vật nuôi có thể được dùng cho nhiều mục đích khác nhau.', 1, 'Đúng.'],
          ['Chăn nuôi bền vững chỉ cần lợi nhuận cao, không cần quan tâm môi trường.', 0, 'Sai. Phải bền vững cả kinh tế, môi trường và xã hội.'],
          ['Chăn nuôi công nghiệp có thể gây ô nhiễm nghiêm trọng nếu không xử lí chất thải.', 1, 'Đúng.']
        ] }
      ]
    }
  ]
});
