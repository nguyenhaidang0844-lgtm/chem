/* Công nghệ 12 · Lâm nghiệp – Thủy sản · Chương 1 Giới thiệu chung về lâm nghiệp (Bài 1–2). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). Phần “Mở rộng cho HSG” (ba loại rừng, độ che phủ, chi trả dịch vụ môi trường rừng)
   bổ sung từ kiến thức chung. */
CN.chapter({
  book: 'cn12-lts', ch: 1, title: 'Giới thiệu chung về lâm nghiệp',
  lead: 'Vai trò, triển vọng và đặc trưng của lâm nghiệp; yêu cầu với người lao động; các hoạt động lâm nghiệp cơ bản; nguyên nhân suy thoái rừng và giải pháp.',
  lessons: [
    {
      no: 1, title: 'Vai trò và triển vọng của lâm nghiệp',
      aim: 'Học xong bài này em cần: nêu vai trò, triển vọng và đặc trưng cơ bản của sản xuất lâm nghiệp; nêu yêu cầu đối với người lao động trong lâm nghiệp.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Rừng vừa là <b>kho nguyên liệu</b> vừa là <b>lá chắn</b>: cho gỗ, thuốc, việc làm, đồng thời giữ nước, giữ đất, chắn sóng gió. Nhưng cây rừng lớn rất chậm, nên làm lâm nghiệp phải tính <b>đường dài</b>.</div>

<h3>I. Vai trò của lâm nghiệp</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Phương diện</th><th>Vai trò</th></tr></thead>
<tbody>
<tr><td><b>Đời sống, kinh tế</b></td><td>Lâm sản, đặc sản cho tiêu dùng và xuất khẩu; nguyên liệu cho công nghiệp, nông nghiệp, xây dựng; dược liệu quý</td></tr>
<tr><td><b>Xã hội</b></td><td>Tạo việc làm, thu nhập ổn định đời sống; gắn với đời sống tinh thần của đồng bào dân tộc thiểu số</td></tr>
<tr><td><b>Phòng hộ</b></td><td>Điều hoà dòng chảy, chống xói mòn, giảm lũ lụt, hạn hán; chắn sóng, gió, cát bay, chống xâm nhập mặn</td></tr>
<tr><td><b>Môi trường</b></td><td>Làm sạch không khí, giảm tiếng ồn, điều hoà khí hậu; bảo tồn đa dạng sinh học</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 178" role="img" aria-label="Sơ đồ vai trò của rừng: kinh tế, phòng hộ, môi trường và xã hội">
<g stroke="#9b1c40" stroke-width="2.5"><path d="M180 89 L122 52"/><path d="M180 89 L238 52"/><path d="M180 89 L122 126"/><path d="M180 89 L238 126"/></g>
<circle cx="180" cy="89" r="32" fill="#9b1c40" stroke="#2a0a14" stroke-width="2"/>
<g stroke="#2a0a14" stroke-width="2" fill="#ffe6ee"><rect x="4" y="6" width="130" height="54"/><rect x="226" y="6" width="130" height="54"/><rect x="4" y="118" width="130" height="54"/><rect x="226" y="118" width="130" height="54"/></g>
<text x="180" y="93" font-size="13" font-weight="800" fill="#fff" text-anchor="middle">RỪNG</text>
<g font-size="11" font-weight="800" fill="#9b1c40" text-anchor="middle"><text x="69" y="22">Kinh tế</text><text x="291" y="22">Phòng hộ</text><text x="69" y="134">Môi trường</text><text x="291" y="134">Xã hội</text></g>
<g font-size="11" font-weight="700" fill="#2a0a14" text-anchor="middle"><text x="69" y="38">gỗ, lâm sản,</text><text x="69" y="53">dược liệu</text><text x="291" y="38">giữ đất, nước,</text><text x="291" y="53">chắn sóng gió</text><text x="69" y="150">khí hậu, không khí,</text><text x="69" y="165">đa dạng sinh học</text><text x="291" y="150">việc làm, đời sống</text><text x="291" y="165">đồng bào</text></g>
</svg></figure>

<h3>II. Triển vọng của lâm nghiệp</h3>
<ul>
<li><b>Bảo tồn đa dạng sinh học, bảo vệ môi trường sinh thái</b>: giữ và phát triển diện tích, sự đa dạng của tài nguyên rừng.</li>
<li><b>Phục vụ tiêu dùng và xuất khẩu</b>: công nghiệp chế biến gỗ trở thành ngành kinh tế quan trọng; xây dựng thương hiệu gỗ Việt; phấn đấu vào nhóm nước hàng đầu thế giới về sản xuất, chế biến, xuất khẩu gỗ và sản phẩm gỗ.</li>
<li><b>Thực hiện chức năng xã hội của rừng</b> (mục tiêu chiến lược):
<ul>
<li>Lao động lâm nghiệp được đào tạo nghề: <b>45%</b> (2025), <b>50%</b> (2030).</li>
<li>Hộ miền núi, dân tộc thiểu số vùng rừng tham gia sản xuất lâm nghiệp hàng hoá: <b>50%</b> (2025), <b>80%</b> (2030).</li>
<li>Thu nhập bình quân của người dân tộc thiểu số năm 2025 tăng <b>trên 2 lần</b> so với 2020.</li>
<li>Tầm nhìn 2050: góp phần xây dựng đất nước an toàn, thịnh vượng, giữ vững quốc phòng, an ninh.</li>
</ul></li>
</ul>

<h3>III. Đặc trưng cơ bản của sản xuất lâm nghiệp</h3>
<div class="tbl"><table>
<thead><tr><th>Đặc trưng</th><th>Cần làm gì cho phù hợp</th></tr></thead>
<tbody>
<tr><td><b>Đối tượng là cơ thể sống, chu kì sinh trưởng dài</b></td><td>Chọn cây hợp thời hạn được giao, thuê rừng; kế hoạch theo giai đoạn sinh trưởng; xen cây ngắn ngày; chọn lọc, duy trì, nhập nội, lai tạo giống</td></tr>
<tr><td><b>Địa bàn rộng, giao thông và cơ sở vật chất khó khăn</b></td><td>Giao đất, giao rừng cho hộ, cá nhân, cộng đồng, tổ chức; điều tra, theo dõi khí hậu và tài nguyên rừng; xây dựng cơ sở kĩ thuật hợp từng vùng</td></tr>
<tr><td><b>Đa dạng sản phẩm, nhiều lợi ích đặc thù</b></td><td>Hoạt động gồm quản lí, trồng, bảo vệ, phát triển, sử dụng rừng, chế biến; sản phẩm là gỗ, lâm sản ngoài gỗ, hàng chế biến; tuân thủ pháp luật và điều ước quốc tế</td></tr>
<tr><td><b>Tính thời vụ cao</b> (theo mùa và theo các năm của chu kì)</td><td>Tổ chức lao động hợp lí; cung ứng vật tư, máy móc kịp thời; xen canh, phát triển dịch vụ lâm nghiệp</td></tr>
</tbody></table></div>

<h3>IV. Yêu cầu đối với người lao động</h3>
<ul>
<li>Sức khoẻ tốt, chăm chỉ, chịu khó, có trách nhiệm.</li>
<li>Hiểu quy luật phát sinh, phát triển của cây rừng.</li>
<li>Có kiến thức, kĩ năng trồng, chăm sóc, khai thác, bảo vệ rừng bền vững; vận hành được thiết bị, máy móc.</li>
<li>Tuân thủ an toàn lao động, công ước quốc tế; có ý thức bảo vệ môi trường.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Rừng: <b>lâm sản, việc làm, phòng hộ, môi trường</b>. Đặc trưng: <b>cơ thể sống chu kì dài · địa bàn rộng, khó khăn · đa dạng sản phẩm, lợi ích · thời vụ cao</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Lâm nghiệp không chỉ là <b>khai thác gỗ</b>: nó gồm cả quản lí, trồng, bảo vệ, phát triển, sử dụng rừng và chế biến lâm sản.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Luật Lâm nghiệp 2017 chia rừng thành <b>rừng đặc dụng</b> (bảo tồn thiên nhiên, nghiên cứu, du lịch), <b>rừng phòng hộ</b> (giữ nguồn nước, đất, chống thiên tai) và <b>rừng sản xuất</b> (cung cấp lâm sản). Độ che phủ rừng của Việt Nam hiện khoảng 42%.</div>
`,
      ex: [
        { q: 'Vì sao trồng rừng gỗ lớn gặp nhiều rủi ro? Đề xuất cách giảm rủi ro cho hộ trồng rừng.',
          a: '<p>Chu kì dài (hàng chục năm) nên vốn đọng lâu, dễ gặp bão, cháy, sâu bệnh, giá biến động. Giảm rủi ro: được giao, thuê đất lâu dài; xen cây ngắn ngày, nuôi ong, trồng dược liệu dưới tán; chọn giống tốt; phòng cháy; liên kết doanh nghiệp, làm chứng chỉ quản lí rừng bền vững.</p>' },
        { q: 'Một vùng ven biển bị cát bay lấn ruộng, nước mặn vào sâu. Rừng đóng vai trò gì ở đây?',
          a: '<p>Vai trò <b>phòng hộ</b>: đai rừng chắn gió, chắn cát (như phi lao) trên bãi cát; rừng ngập mặn (đước, vẹt, mắm) chắn sóng, giảm xâm nhập mặn, giữ bãi bồi và bảo vệ khu dân cư.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Vai trò nào của lâm nghiệp liên quan trực tiếp đến phòng hộ?', o: ['Cung cấp nguyên liệu cho công nghiệp.', 'Điều hoà dòng chảy, chống xói mòn, giảm lũ.', 'Cung cấp gỗ cho xuất khẩu.', 'Cung cấp dược liệu quý.'], a: 1, why: 'Giữ đất, giữ nước là chức năng phòng hộ.' },
        { t: 'mc', lv: 1, q: 'Đặc trưng cơ bản của sản xuất lâm nghiệp là', o: ['đối tượng sản xuất là vật vô tri, chu kì ngắn.', 'địa bàn nhỏ hẹp, giao thông thuận lợi.', 'không chịu ảnh hưởng của mùa vụ.', 'đối tượng là cơ thể sống có chu kì sinh trưởng dài.'], a: 3, why: 'Cây rừng sống lâu năm.' },
        { t: 'mc', lv: 2, q: 'Cách làm phù hợp để bớt khó khăn do chu kì sinh trưởng dài của cây rừng là', o: ['xen canh cây ngắn ngày để lấy ngắn nuôi dài.', 'khai thác rừng non càng sớm càng tốt.', 'bỏ chăm sóc để giảm chi phí.', 'dùng mãi một giống cũ, không chọn lọc.'], a: 0, why: 'Có thu nhập trong lúc chờ gỗ.' },
        { t: 'mc', lv: 2, q: 'Rừng ngập mặn ven biển có vai trò nổi bật là', o: ['cung cấp khoáng sản.', 'làm tăng độ mặn cho đồng ruộng.', 'chắn sóng, chống xâm nhập mặn, bảo vệ khu dân cư.', 'làm gió thổi vào bờ mạnh hơn.'], a: 2, why: 'Rừng phòng hộ chắn sóng.' },
        { t: 'mc', lv: 2, q: 'Biểu hiện nào <b>không</b> đáp ứng yêu cầu đối với người lao động lâm nghiệp?', o: ['Có sức khoẻ tốt.', 'Khai thác tuỳ ý, bỏ qua quy định để tăng thu nhập.', 'Hiểu quy luật sinh trưởng của cây rừng.', 'Biết vận hành thiết bị chăm sóc rừng.'], a: 1, why: 'Phải tuân thủ pháp luật, an toàn.' },
        { t: 'mc', lv: 3, q: 'Giao đất, giao rừng cho hộ gia đình, cộng đồng là giải pháp phù hợp với địa bàn rộng vì', o: ['Nhà nước không còn phải quản lí rừng.', 'người dân được tự ý chuyển rừng thành đất ở.', 'rừng được khai thác trắng nhanh hơn.', 'người tại chỗ gắn quyền lợi, trách nhiệm với việc giữ và phát triển rừng.'], a: 3, why: 'Có chủ cụ thể ở gần rừng.' },
        { t: 'tf', lv: 2, q: 'Xét đặc điểm của lâm nghiệp.', it: [
          ['Lâm nghiệp góp phần bảo tồn đa dạng sinh học.', 1, 'Đúng.'],
          ['Cây rừng sống lâu năm nên sản xuất lâm nghiệp không có tính thời vụ.', 0, 'Sai. Tính thời vụ cao: theo mùa và theo năm trong chu kì.'],
          ['Công nghiệp chế biến gỗ gắn chặt với xuất khẩu.', 1, 'Đúng.'],
          ['Sản phẩm của lâm nghiệp chỉ gồm gỗ.', 0, 'Sai. Còn lâm sản ngoài gỗ và sản phẩm chế biến.']
        ] }
      ]
    },
    {
      no: 2, title: 'Các hoạt động lâm nghiệp cơ bản và nguyên nhân chủ yếu làm suy thoái tài nguyên rừng',
      aim: 'Học xong bài này em cần: kể tên, phân biệt các hoạt động lâm nghiệp cơ bản; phân tích nguyên nhân suy thoái tài nguyên rừng và giải pháp khắc phục.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Một cánh rừng được <b>quản lí → bảo vệ → phát triển → sử dụng → chế biến, buôn bán</b>. Rừng suy thoái khi con người lấy ra nhiều hơn rừng kịp bù lại.</div>

<h3>I. Một số hoạt động lâm nghiệp cơ bản</h3>
<div class="tbl"><table>
<thead><tr><th>Hoạt động</th><th>Nội dung</th></tr></thead>
<tbody>
<tr><td><b>Quản lí rừng</b></td><td>Giao rừng; cho thuê rừng; chuyển loại rừng, chuyển mục đích sử dụng rừng; thu hồi rừng</td></tr>
<tr><td><b>Bảo vệ rừng</b></td><td>Bảo vệ thực vật, động vật rừng; phòng cháy, chữa cháy; phòng, trừ sinh vật gây hại</td></tr>
<tr><td><b>Phát triển rừng</b></td><td>Phát triển giống cây lâm nghiệp; duy trì diện tích, cấu trúc rừng; biện pháp lâm sinh; trồng cấy thực vật, gây nuôi động vật rừng; trồng cây phân tán; xây dựng hạ tầng</td></tr>
<tr><td><b>Sử dụng rừng</b></td><td>Khai thác lâm sản; nghiên cứu, giảng dạy, thực tập; du lịch sinh thái, nghỉ dưỡng; ổn định đời sống dân cư; sản xuất lâm – nông – ngư kết hợp</td></tr>
<tr><td><b>Chế biến, thương mại lâm sản</b></td><td>Chính sách phát triển chế biến, thị trường; hệ thống bảo đảm gỗ hợp pháp; quản lí buôn bán lâm sản, mẫu vật loài hoang dã</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 118" role="img" aria-label="Năm nhóm hoạt động lâm nghiệp: quản lí rừng, bảo vệ rừng, phát triển rừng, sử dụng rừng, chế biến và thương mại lâm sản">
<g stroke="#2a0a14" stroke-width="2"><rect x="6" y="8" width="104" height="40" fill="#ffd166"/><rect x="128" y="8" width="104" height="40" fill="#ffe6ee"/><rect x="250" y="8" width="104" height="40" fill="#ffe6ee"/><rect x="250" y="70" width="104" height="40" fill="#ffe6ee"/><rect x="128" y="70" width="104" height="40" fill="#fff"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="58" y="32">Quản lí rừng</text><text x="180" y="32">Bảo vệ rừng</text><text x="302" y="32">Phát triển rừng</text><text x="302" y="94">Sử dụng rừng</text><text x="180" y="86">Chế biến,</text><text x="180" y="102">thương mại</text></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M110 28 H119"/><path d="M232 28 H241"/><path d="M302 48 V61"/><path d="M250 90 H241"/></g>
<g fill="#9b1c40"><path d="M128 28 l-9 -5 v10 z"/><path d="M250 28 l-9 -5 v10 z"/><path d="M302 70 l-5 -9 h10 z"/><path d="M232 90 l9 -5 v10 z"/></g>
</svg></figure>

<h3>II. Nguyên nhân chủ yếu làm suy thoái tài nguyên rừng</h3>
<ul>
<li><b>Khai thác không hợp lí</b> gỗ và lâm sản; phá rừng, khai thác trái phép.</li>
<li><b>Chăn thả gia súc</b>, chặt phá rừng mở đồng cỏ.</li>
<li><b>Cháy rừng</b>.</li>
<li><b>Phá rừng trồng cây công nghiệp, cây đặc sản</b>; chuyển mục đích sử dụng rừng cho dự án kinh tế.</li>
</ul>
<p>Hậu quả: giảm diện tích rừng, giảm số lượng thực vật, động vật, mất cân bằng sinh thái, ô nhiễm môi trường.</p>

<h3>III. Giải pháp khắc phục</h3>
<div class="tbl"><table>
<thead><tr><th>Giải pháp</th><th>Mục đích chính</th></tr></thead>
<tbody>
<tr><td><b>Lập quy hoạch, kế hoạch</b> bảo vệ và phát triển rừng</td><td>Đồng bộ, dân chủ, công khai; khai thác tiết kiệm, bền vững; bảo vệ hệ sinh thái, di tích, danh lam</td></tr>
<tr><td><b>Giao, cho thuê, thu hồi</b> rừng và đất trồng rừng</td><td>Nâng quyền lợi, trách nhiệm chủ rừng; khai thác tiềm năng đất; tạo việc làm, tăng thu nhập</td></tr>
<tr><td><b>Quy chế pháp lí riêng</b> cho từng loại rừng</td><td>Kiểm soát suy thoái, bảo đảm vốn rừng bền vững và đa dạng loại rừng</td></tr>
<tr><td><b>Kiểm soát động, thực vật hoang dã</b> quý hiếm</td><td>Tạo môi trường sống; nghiêm cấm khai thác, săn bắt, vận chuyển, mua bán trái phép</td></tr>
<tr><td><b>Hệ thống cơ quan quản lí</b> từ trung ương đến địa phương</td><td>Phân công, phối hợp; chỉ đạo, tuyên truyền, kiểm tra, xử lí vi phạm</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Hoạt động: <b>quản lí, bảo vệ, phát triển, sử dụng, chế biến – thương mại</b>. Suy thoái do <b>khai thác bừa, chăn thả, cháy, phá rừng trồng cây khác</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Giao, cho thuê, thu hồi rừng</b> là quản lí; <b>phòng cháy, trừ sâu bệnh</b> là bảo vệ; <b>trồng cây phân tán</b> là phát triển; <b>du lịch sinh thái</b> là sử dụng.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Phân biệt <b>mất rừng</b> (diện tích giảm) với <b>suy thoái rừng</b> (còn tán nhưng trữ lượng, đa dạng giảm). Một công cụ kinh tế giữ rừng là <b>chi trả dịch vụ môi trường rừng</b>: thuỷ điện, cấp nước, du lịch trả tiền cho người bảo vệ rừng.</div>
`,
      ex: [
        { q: 'Xếp các việc sau vào đúng hoạt động lâm nghiệp: cho thuê rừng; tuần tra phòng cháy; trồng cây phân tán; mở tuyến du lịch sinh thái.',
          a: '<p>Cho thuê rừng: <b>quản lí</b>; tuần tra phòng cháy: <b>bảo vệ</b>; trồng cây phân tán: <b>phát triển</b>; du lịch sinh thái: <b>sử dụng</b> rừng.</p>' },
        { q: 'Một huyện miền núi bị phá rừng tự phát để trồng cà phê. Đề xuất giải pháp.',
          a: '<p>Quy hoạch rõ ranh giới rừng và vùng trồng cà phê; giao khoán rừng gắn thu nhập; nông lâm kết hợp, trồng dược liệu dưới tán, chi trả dịch vụ môi trường rừng làm sinh kế thay thế; tuần tra, xử lí vi phạm; tuyên truyền tại thôn bản.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Việc nào sau đây thuộc hoạt động quản lí rừng?', o: ['Phòng và chữa cháy rừng.', 'Khai thác lâm sản.', 'Giao rừng, cho thuê rừng.', 'Trồng cây phân tán.'], a: 2, why: 'Giao, thuê, thu hồi, chuyển loại rừng là quản lí.' },
        { t: 'mc', lv: 1, q: 'Việc nào sau đây thuộc hoạt động bảo vệ rừng?', o: ['Phòng, trừ sinh vật gây hại rừng.', 'Chuyển mục đích sử dụng rừng.', 'Du lịch sinh thái trong rừng.', 'Xây dựng thị trường lâm sản.'], a: 0, why: 'Trừ sâu bệnh để giữ rừng.' },
        { t: 'mc', lv: 2, q: 'Nghiên cứu khoa học, du lịch sinh thái trong rừng thuộc hoạt động', o: ['quản lí rừng.', 'sử dụng rừng.', 'chế biến lâm sản.', 'thương mại lâm sản.'], a: 1, why: 'Khai thác giá trị của rừng.' },
        { t: 'mc', lv: 2, q: 'Rừng bị chặt để mở rộng đồng cỏ là do', o: ['trồng cây phân tán.', 'giao rừng cho cộng đồng.', 'công tác phòng cháy.', 'chăn thả gia súc không kiểm soát.'], a: 3, why: 'Chăn thả gia súc là một nguyên nhân suy thoái.' },
        { t: 'mc', lv: 2, q: 'Mục đích của giao, cho thuê rừng và đất trồng rừng là', o: ['xoá bỏ trách nhiệm của chủ rừng.', 'giảm việc làm ở miền núi.', 'gắn quyền lợi, trách nhiệm của chủ rừng và tạo việc làm.', 'khuyến khích đốt rừng làm rẫy.'], a: 2, why: 'Rừng có chủ thì được chăm giữ.' },
        { t: 'mc', lv: 3, q: 'Địa phương liên tục phát hiện bẫy thú và buôn bán động vật quý. Giải pháp nhằm trực tiếp vào vấn đề là', o: ['kiểm soát loài hoang dã quý hiếm: cấm, ngăn chặn săn bắt, vận chuyển, mua bán.', 'mở rộng bãi chăn thả trong rừng.', 'cho khai thác trắng khu rừng.', 'giảm tuần tra để tiết kiệm kinh phí.'], a: 0, why: 'Đánh đúng hành vi vi phạm.' },
        { t: 'tf', lv: 2, q: 'Xét hoạt động lâm nghiệp và suy thoái rừng.', it: [
          ['Xây dựng hạ tầng phục vụ bảo vệ và phát triển rừng thuộc phát triển rừng.', 1, 'Đúng.'],
          ['Cháy rừng làm giảm diện tích rừng và gây ô nhiễm môi trường.', 1, 'Đúng.'],
          ['Phá rừng tự nhiên trồng cây công nghiệp không làm suy thoái rừng.', 0, 'Sai. Đây là một nguyên nhân chủ yếu.'],
          ['Quản lí rừng cần hệ thống cơ quan từ trung ương đến địa phương.', 1, 'Đúng.']
        ] }
      ]
    }
  ]
});
