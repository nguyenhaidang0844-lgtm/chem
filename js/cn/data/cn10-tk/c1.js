/* Công nghệ 10 · Thiết kế và Công nghệ · Chương 1 (Bài 1–7). Tên chương/bài phải trùng js/cn/books.js. */
CN.chapter({
  book: 'cn10-tk', ch: 1, title: 'Đại cương về công nghệ',
  lead: 'Khoa học, kĩ thuật và công nghệ là gì và liên quan với nhau ra sao; hệ thống kĩ thuật, các công nghệ phổ biến và công nghệ mới, cách đánh giá công nghệ, các cuộc cách mạng công nghiệp và ngành nghề kĩ thuật, công nghệ.',
  lessons: [
    {
      no: 1, title: 'Công nghệ và đời sống',
      aim: 'Học xong bài này em cần: nêu được khái niệm khoa học, kĩ thuật, công nghệ và mối quan hệ giữa chúng; phân tích được tác động tích cực và tiêu cực của công nghệ đối với tự nhiên, con người và xã hội.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Khoa học trả lời câu hỏi <b>"vì sao?"</b>, kĩ thuật trả lời <b>"làm thế nào để thiết kế và chế tạo?"</b>, còn công nghệ là <b>cách làm cụ thể</b> (giải pháp, quy trình, bí quyết) để biến nguồn lực thành sản phẩm hoặc dịch vụ.</div>

<h3>I. Khái quát về khoa học, kĩ thuật và công nghệ</h3>
<h4>1. Khoa học</h4>
<div class="box">
<p><b>Khoa học</b> là hệ thống tri thức về <b>quy luật vận động</b> của vật chất, của tự nhiên, xã hội và tư duy, được xây dựng từ quan sát và thực nghiệm.</p>
<p>Mục đích của khoa học là <b>nhận thức, mô tả, giải thích và dự đoán</b> các hiện tượng. Khoa học tự nhiên gồm vật lí, hóa học, sinh học, thiên văn học và khoa học Trái Đất.</p>
</div>
<h4>2. Kĩ thuật</h4>
<div class="box">
<p><b>Kĩ thuật</b> là việc <b>vận dụng các nguyên lí khoa học</b> để thiết kế, chế tạo và vận hành máy móc, thiết bị, công trình, hệ thống phục vụ con người.</p>
<p>Các lĩnh vực kĩ thuật thường gặp: cơ khí, điện, xây dựng, kĩ thuật hóa học.</p>
</div>
<h4>3. Công nghệ</h4>
<div class="box">
<p><b>Công nghệ</b> là tập hợp các <b>giải pháp, quy trình và bí quyết kĩ thuật</b>, có hoặc không kèm công cụ, phương tiện, dùng để <b>biến đổi nguồn lực thành sản phẩm hoặc dịch vụ</b>.</p>
</div>
<div class="key"><b class="lbl">Ghi nhớ</b>Công nghệ gồm <b>giải pháp + quy trình + bí quyết</b> (có thể kèm công cụ, phương tiện); mục tiêu là <b>biến đổi nguồn lực thành sản phẩm, dịch vụ</b>. Cụm "có hoặc không kèm công cụ, phương tiện" cho thấy công nghệ <b>không đồng nghĩa</b> với máy móc.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Đừng đồng nhất <b>công nghệ</b> với <b>máy móc, thiết bị</b>. Máy móc, thiết bị chỉ là công cụ, phương tiện; còn công nghệ là cách làm (giải pháp, quy trình, bí quyết). Một chiếc máy có thể được dùng trong nhiều công nghệ khác nhau.</div>

<h4>4. Phân biệt ba khái niệm</h4>
<div class="tbl"><table>
<thead><tr><th></th><th>Khoa học</th><th>Kĩ thuật</th><th>Công nghệ</th></tr></thead>
<tbody>
<tr><td><b>Là gì</b></td><td>Hệ thống tri thức về quy luật của tự nhiên, xã hội, tư duy</td><td>Vận dụng nguyên lí khoa học để thiết kế, chế tạo, vận hành</td><td>Giải pháp, quy trình, bí quyết biến nguồn lực thành sản phẩm, dịch vụ</td></tr>
<tr><td><b>Trả lời câu hỏi</b></td><td>Vì sao? Quy luật là gì?</td><td>Thiết kế và chế tạo như thế nào?</td><td>Tạo ra sản phẩm bằng cách nào?</td></tr>
<tr><td><b>Ví dụ</b></td><td>Định luật Ôm, cấu tạo nguyên tử</td><td>Thiết kế động cơ điện, cầu, nhà</td><td>Quy trình luyện thép, công nghệ hàn, công nghệ in 3D</td></tr>
</tbody></table></div>

<h4>5. Mối quan hệ giữa khoa học, kĩ thuật và công nghệ</h4>
<div class="cols">
<div class="box"><p><b>Khoa học → kĩ thuật, công nghệ</b></p><p>Khoa học là <b>cơ sở</b> để phát triển kĩ thuật và công nghệ: hiểu quy luật thì mới thiết kế và tạo ra được thiết bị, quy trình.</p></div>
<div class="box"><p><b>Kĩ thuật, công nghệ → khoa học</b></p><p>Kĩ thuật và công nghệ tạo ra thiết bị đo lường, phân tích giúp khoa học phát triển (kính hiển vi điện tử, máy gia tốc hạt, siêu máy tính). Kĩ thuật dựa trên công nghệ hiện có để tạo ra công nghệ mới.</p></div>
</div>

<h3>II. Công nghệ với tự nhiên, con người và xã hội</h3>
<div class="tbl"><table>
<thead><tr><th>Đối tượng</th><th>Tác động tích cực</th><th>Tác động tiêu cực</th></tr></thead>
<tbody>
<tr><td><b>Tự nhiên</b></td><td>Giúp khám phá tự nhiên sâu hơn; xử lí ô nhiễm, phòng chống thiên tai, ứng phó với biến đổi khí hậu</td><td>Khai thác quá mức làm cạn kiệt tài nguyên; gây ô nhiễm, suy thoái môi trường</td></tr>
<tr><td><b>Con người</b></td><td>Mang lại tiện nghi; nâng cao năng suất lao động; giảm lao động nặng nhọc</td><td>Tự động hóa có thể thay thế lao động giản đơn, gây thất nghiệp hoặc buộc phải chuyển nghề</td></tr>
<tr><td><b>Xã hội</b></td><td>Thúc đẩy phát triển kinh tế; hỗ trợ quản lí xã hội</td><td>Nguy cơ lệ thuộc vào công nghệ; ảnh hưởng đến lối sống</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Công nghệ là <b>con dao hai lưỡi</b>: luôn xét <b>cả hai mặt</b> (tích cực, tiêu cực) trên <b>cả ba bình diện</b> (tự nhiên, con người, xã hội). Câu hỏi chỉ nêu một mặt thường là bẫy.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Khi đề tự luận yêu cầu <b>đánh giá tác động của một công nghệ</b>, trình bày theo bốn ý: (1) công nghệ đó biến đổi nguồn lực gì thành sản phẩm gì; (2) xét lần lượt tự nhiên, con người, xã hội; (3) mỗi bình diện nêu cả mặt tích cực và tiêu cực, kèm ví dụ cụ thể; (4) đề xuất cách phát huy mặt tốt và hạn chế mặt xấu. Ví dụ điện mặt trời: giảm phát thải so với nhiệt điện than (tích cực với tự nhiên) nhưng cần diện tích đất lớn và phải xử lí tấm pin hết hạn (tiêu cực với tự nhiên).</div>
`,
      ex: [
        { q: 'Dùng ví dụ chiếc điện thoại thông minh để phân biệt khoa học, kĩ thuật và công nghệ.',
          a: '<ul><li><b>Khoa học:</b> các quy luật vật lí làm nền tảng như điện từ học, vật lí chất rắn, truyền sóng.</li><li><b>Kĩ thuật:</b> vận dụng các quy luật đó để thiết kế mạch điện, vi xử lí, pin, ăng-ten và chế tạo ra chiếc máy.</li><li><b>Công nghệ:</b> các giải pháp, quy trình để tạo ra và vận hành: quy trình sản xuất chip bán dẫn, công nghệ màn hình cảm ứng, công nghệ mạng di động.</li></ul><p>Chiếc điện thoại là <b>sản phẩm</b>; công nghệ là <b>cách làm ra và vận hành</b> nó.</p>' },
        { q: 'Nêu hai tác động tích cực và hai tác động tiêu cực của công nghệ tự động hóa đối với con người và xã hội.',
          a: '<p><b>Tích cực:</b> tăng năng suất và chất lượng sản phẩm; giảm lao động nặng nhọc, độc hại cho con người.</p><p><b>Tiêu cực:</b> một số công việc giản đơn bị máy thay thế nên người lao động có thể mất việc hoặc phải đào tạo lại; xã hội có nguy cơ lệ thuộc vào công nghệ.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Công nghệ là', o: ['hệ thống tri thức về quy luật vận động của vật chất, tự nhiên, xã hội và tư duy.', 'việc vận dụng nguyên lí khoa học để thiết kế, chế tạo máy móc, thiết bị, công trình.', 'tập hợp giải pháp, quy trình, bí quyết kĩ thuật, có hoặc không kèm công cụ, phương tiện, dùng để biến đổi nguồn lực thành sản phẩm hoặc dịch vụ.', 'toàn bộ máy móc, thiết bị được dùng trong sản xuất.'], a: 2, why: 'Phương án 1 là định nghĩa khoa học, phương án 2 là kĩ thuật. Phương án 4 sai vì công nghệ có thể không kèm công cụ, phương tiện.' },
        { t: 'mc', lv: 1, q: 'Hệ thống tri thức về quy luật vận động của vật chất, tự nhiên, xã hội và tư duy được gọi là', o: ['Kĩ thuật.', 'Khoa học.', 'Công nghệ.', 'Sản xuất.'], a: 1, why: 'Đó là định nghĩa khoa học; mục đích của khoa học là nhận thức, mô tả, giải thích và dự đoán các hiện tượng.' },
        { t: 'mc', lv: 1, q: 'Vận dụng các nguyên lí khoa học để thiết kế, chế tạo, vận hành máy móc, thiết bị, công trình là', o: ['Khoa học.', 'Công nghệ.', 'Thương mại.', 'Kĩ thuật.'], a: 3, why: 'Đây là định nghĩa kĩ thuật. Công nghệ là giải pháp, quy trình, bí quyết biến nguồn lực thành sản phẩm, dịch vụ.' },
        { t: 'mc', lv: 2, q: 'Phát biểu nào sau đây về mối quan hệ giữa khoa học, kĩ thuật và công nghệ là đúng?', o: ['Khoa học là cơ sở để phát triển kĩ thuật và công nghệ; kĩ thuật và công nghệ cung cấp thiết bị, phương pháp giúp khoa học phát triển.', 'Khoa học phát triển độc lập, không cần công nghệ hỗ trợ.', 'Công nghệ ra đời trước và quyết định các quy luật khoa học.', 'Kĩ thuật là lĩnh vực không liên quan đến khoa học.'], a: 0, why: 'Giữa chúng có quan hệ hai chiều: khoa học là nền tảng, còn kĩ thuật và công nghệ tạo ra thiết bị đo lường, phân tích giúp khoa học tiến lên (ví dụ kính hiển vi điện tử).' },
        { t: 'mc', lv: 2, q: 'Hoạt động nào sau đây là tác động tiêu cực của công nghệ đối với tự nhiên?', o: ['Dùng vệ tinh để dự báo bão.', 'Xử lí nước thải bằng công nghệ sinh học.', 'Khai thác khoáng sản quá mức làm cạn kiệt tài nguyên.', 'Dùng điện mặt trời thay một phần nhiệt điện than.'], a: 2, why: 'Khai thác quá mức làm cạn kiệt tài nguyên là mặt tiêu cực. Ba phương án còn lại là ví dụ về phòng chống thiên tai, xử lí ô nhiễm và giảm phát thải.' },
        { t: 'mc', lv: 3, q: 'Một nhà máy đưa dây chuyền tự động có robot vào sản xuất: năng suất tăng mạnh nhưng một số công nhân làm việc giản đơn phải chuyển nghề. Tình huống này cho thấy', o: ['công nghệ chỉ có tác động tích cực đối với con người.', 'công nghệ có thể vừa mang lại lợi ích vừa gây tác động tiêu cực đối với con người và xã hội.', 'công nghệ luôn làm giảm năng suất lao động.', 'công nghệ không ảnh hưởng đến việc làm của người lao động.'], a: 1, why: 'Năng suất tăng là mặt tích cực; công nhân phải chuyển nghề là mặt tiêu cực. Công nghệ cần được xét cả hai mặt.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về khoa học, kĩ thuật và công nghệ.', it: [
          ['Công nghệ luôn phải gắn với máy móc, thiết bị cụ thể.', 0, 'Sai. Công nghệ là giải pháp, quy trình, bí quyết kĩ thuật có hoặc không kèm công cụ, phương tiện.'],
          ['Khoa học tự nhiên gồm vật lí, hóa học, sinh học, thiên văn học và khoa học Trái Đất.', 1, 'Đúng. Đây là các lĩnh vực của khoa học tự nhiên.'],
          ['Mục đích của khoa học là nhận thức, mô tả, giải thích và dự đoán các hiện tượng.', 1, 'Đúng. Đó là mục đích của khoa học, dựa trên quan sát và thực nghiệm.'],
          ['Công nghệ chỉ mang lại tác động tích cực đối với xã hội.', 0, 'Sai. Công nghệ còn có thể gây lệ thuộc, ảnh hưởng đến lối sống và việc làm.']
        ] }
      ]
    }
  ]
});
