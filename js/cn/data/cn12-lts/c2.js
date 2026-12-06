/* Công nghệ 12 · Lâm nghiệp – Thủy sản · Chương 2 Trồng và chăm sóc rừng (Bài 3–5). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). Mốc thời gian các giai đoạn cây rừng, thời vụ, kích thước hố, ngưỡng 85% theo trang tóm tắt,
   cần đối chiếu SGK. Phần “Mở rộng cho HSG” bổ sung từ kiến thức chung. */
CN.chapter({
  book: 'cn12-lts', ch: 2, title: 'Trồng và chăm sóc rừng',
  lead: 'Vai trò, nhiệm vụ của trồng và chăm sóc rừng; quy luật sinh trưởng, phát triển của cây rừng qua bốn giai đoạn; kĩ thuật gieo, trồng và chăm sóc.',
  lessons: [
    {
      no: 3, title: 'Vai trò, nhiệm vụ của trồng và chăm sóc rừng',
      aim: 'Học xong bài này em cần: phân biệt vai trò, nhiệm vụ của trồng rừng và của chăm sóc rừng.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b><b>Trồng</b> là đưa rừng trở lại; <b>chăm sóc</b> là giữ cho cây con sống và lớn. Trồng mà không chăm thì phần lớn cây con bị cỏ dại, sâu bệnh “ăn mất”.</div>

<h3>I. Vai trò</h3>
<div class="tbl"><table>
<thead><tr><th>Trồng rừng</th><th>Chăm sóc rừng</th></tr></thead>
<tbody>
<tr><td>Phủ xanh đất trống, đồi núi trọc</td><td>Giảm cạnh tranh ánh sáng, nước, dinh dưỡng của cây dại</td></tr>
<tr><td>Cung cấp lâm sản</td><td>Tạo không gian sinh trưởng, duy trì tốc độ lớn của cây rừng</td></tr>
<tr><td>Phòng hộ, bảo vệ môi trường</td><td>Hạn chế tác hại của sâu, bệnh</td></tr>
</tbody></table></div>

<h3>II. Nhiệm vụ</h3>
<h4>1. Trồng rừng</h4>
<ul>
<li>Thường xuyên phủ xanh diện tích rừng.</li>
<li>Cung cấp nguyên liệu cho đời sống và xuất khẩu.</li>
<li>Chống xói mòn, điều hoà dòng chảy, chắn gió, chắn cát bay, bảo vệ môi trường.</li>
<li>Trồng <b>rừng đặc dụng</b> ở vườn quốc gia, khu bảo tồn, di tích lịch sử, khu nghỉ dưỡng.</li>
</ul>
<h4>2. Chăm sóc rừng</h4>
<ul>
<li>Tạo điều kiện cho cây sinh trưởng, phát triển: <b>làm cỏ, vun xới, bón phân, tưới nước</b>.</li>
<li><b>Tỉa cành</b>.</li>
<li><b>Trồng dặm, tỉa thưa</b> để giữ mật độ.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Trồng rừng: <b>phủ xanh, lâm sản, phòng hộ, rừng đặc dụng</b>. Chăm sóc: <b>bớt cạnh tranh, đủ không gian, ít sâu bệnh</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Tỉa thưa không phải phá rừng: bỏ bớt cây kém để cây còn lại <b>đủ không gian, dinh dưỡng</b> mà lớn nhanh, gỗ tốt.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Trồng rừng còn là giải pháp ứng phó biến đổi khí hậu: cây hấp thụ CO<sub>2</sub> và tích luỹ carbon trong gỗ, rễ, đất. Việt Nam từng triển khai <b>đề án trồng một tỉ cây xanh giai đoạn 2021–2025</b>.</div>
`,
      ex: [
        { q: 'Vì sao nói chăm sóc quyết định thành công của trồng rừng?',
          a: '<p>Cây con mới trồng rễ chưa lan, tán nhỏ, dễ bị cỏ dại che sáng, tranh nước, dinh dưỡng và bị sâu bệnh. Chăm sóc kịp thời làm tăng tỉ lệ sống, cây lớn đều, rừng sớm khép tán, ổn định và cho sản phẩm.</p>' },
        { q: 'Trồng rừng ở dải cát ven biển miền Trung nhằm những nhiệm vụ nào là chính?',
          a: '<p><b>Phòng hộ</b>: chắn gió, chắn cát bay, giữ đất và nước ngọt, bảo vệ ruộng, làng; đồng thời phủ xanh đất trống, cải thiện môi trường và có thể khai thác có kiểm soát củi, gỗ.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Vai trò nào sau đây là của trồng rừng?', o: ['Phủ xanh đất trống, đồi núi trọc.', 'Làm cỏ quanh gốc cây.', 'Tỉa cành, tạo tán.', 'Phòng bệnh cho thuỷ sản.'], a: 0, why: 'Trồng rừng tạo mới diện tích rừng.' },
        { t: 'mc', lv: 1, q: 'Chăm sóc rừng giúp cây rừng', o: ['phải cạnh tranh nhiều hơn với cỏ dại.', 'giảm cạnh tranh ánh sáng, nước, dinh dưỡng với cây dại.', 'dễ nhiễm sâu bệnh hơn.', 'chậm lớn để gỗ cứng hơn.'], a: 1, why: 'Loại bỏ đối thủ cạnh tranh.' },
        { t: 'mc', lv: 2, q: 'Công việc nào thuộc nhiệm vụ chăm sóc rừng?', o: ['Lập vườn quốc gia mới.', 'Xuất khẩu đồ gỗ.', 'Phủ xanh đồi trọc.', 'Trồng dặm và tỉa thưa.'], a: 3, why: 'Giữ mật độ rừng trồng.' },
        { t: 'mc', lv: 2, q: 'Rừng trồng ở vườn quốc gia, khu bảo tồn, di tích lịch sử chủ yếu là', o: ['rừng nguyên liệu giấy.', 'rừng lấy củi ngắn ngày.', 'rừng đặc dụng.', 'vườn cao su thương mại.'], a: 2, why: 'Phục vụ bảo tồn, cảnh quan, nghiên cứu.' },
        { t: 'mc', lv: 2, q: 'Vì sao rừng mới trồng cần được chăm sóc kịp thời?', o: ['Cây non còn yếu, dễ bị cỏ dại lấn át và sâu bệnh tấn công.', 'Cây non không cần nước.', 'Cỏ dại giúp cây rừng lớn nhanh.', 'Chăm sóc làm cây chết dần.'], a: 0, why: 'Giai đoạn non chống chịu kém.' },
        { t: 'mc', lv: 3, q: 'Một quả đồi dốc vừa khai thác trắng, mùa mưa sắp đến. Trồng lại rừng ngay đáp ứng trước hết nhiệm vụ', o: ['tăng sản lượng gỗ khai thác trong năm.', 'chống xói mòn đất, điều hoà dòng chảy.', 'xây khu vui chơi giải trí.', 'mở rộng bãi chăn thả.'], a: 1, why: 'Đất dốc trống dễ bị xói mòn, lũ.' },
        { t: 'tf', lv: 1, q: 'Xét vai trò, nhiệm vụ trồng và chăm sóc rừng.', it: [
          ['Trồng rừng cung cấp lâm sản cho đời sống và xuất khẩu.', 1, 'Đúng.'],
          ['Tỉa cành, tỉa thưa thuộc công việc chăm sóc rừng.', 1, 'Đúng.'],
          ['Chăm sóc rừng không liên quan gì đến sâu bệnh.', 0, 'Sai. Chăm sóc giúp hạn chế sâu, bệnh.'],
          ['Trồng rừng chỉ để lấy gỗ, không có ý nghĩa môi trường.', 0, 'Sai. Còn phòng hộ, bảo vệ môi trường.']
        ] }
      ]
    },
    {
      no: 4, title: 'Quy luật sinh trưởng và phát triển của cây rừng',
      aim: 'Học xong bài này em cần: phân biệt sinh trưởng và phát triển; nêu đặc điểm bốn giai đoạn của cây rừng và vận dụng vào chăm sóc, khai thác.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Cây rừng cũng có <b>tuổi thơ, tuổi dậy thì, tuổi chín chắn và tuổi già</b>. Mỗi tuổi cần cách đối xử khác nhau.</div>

<h3>I. Sinh trưởng và phát triển</h3>
<ul>
<li><b>Sinh trưởng</b>: sự <b>tăng kích thước và khối lượng</b> của cây. Có nhóm sinh trưởng nhanh và nhóm sinh trưởng chậm.</li>
<li><b>Phát triển</b>: quá trình <b>biến đổi về chất và phát sinh các cơ quan</b> trong suốt đời cây.</li>
<li>Hai quá trình gắn bó chặt chẽ.</li>
</ul>

<h3>II. Bốn giai đoạn</h3>
<figure class="fig"><svg viewBox="0 0 360 158" role="img" aria-label="Tốc độ sinh trưởng qua bốn giai đoạn: tăng ở giai đoạn non, cao ở gần thành thục, chậm lại khi thành thục và gần ngừng khi già cỗi">
<g stroke="#2a0a14" stroke-width="1.5"><path d="M10 118 H350"/></g>
<g stroke="#9b1c40" stroke-width="1.5" stroke-dasharray="4 4"><path d="M100 22 V118"/><path d="M180 22 V118"/><path d="M270 22 V118"/></g>
<path d="M10 100 C40 80 70 52 100 44 C125 36 150 26 170 30 C200 38 235 66 270 82 C300 96 330 112 350 115" fill="none" stroke="#c8301a" stroke-width="3.5"/>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="55" y="134">Non</text><text x="140" y="134">Gần</text><text x="140" y="150">thành thục</text><text x="225" y="134">Thành thục</text><text x="310" y="134">Già cỗi</text><text x="100" y="14">ra hoa lần đầu</text></g>
</svg><figcaption>Minh hoạ tốc độ sinh trưởng thay đổi theo giai đoạn.</figcaption></figure>
<div class="tbl"><table>
<thead><tr><th>Giai đoạn</th><th>Thời gian</th><th>Đặc điểm</th></tr></thead>
<tbody>
<tr><td><b>Non</b></td><td>Hạt nảy mầm → trước khi ra hoa lần đầu</td><td>Sinh trưởng mạnh, đáp ứng tốt với chăm sóc; <b>chống chịu kém</b></td></tr>
<tr><td><b>Gần thành thục</b></td><td>Khoảng 3–5 năm kể từ lần ra hoa đầu</td><td>Sinh trưởng mạnh, hoa quả tăng dần, tán hình thành, đề kháng cao; một số tính trạng năng suất, chất lượng <b>chưa ổn định</b></td></tr>
<tr><td><b>Thành thục</b></td><td>Khoảng 5–10 năm kể từ lần ra hoa đầu</td><td>Sinh trưởng chậm lại, tán định hình; năng suất, chất lượng <b>ổn định</b>; <b>ra hoa, đậu quả mạnh nhất</b></td></tr>
<tr><td><b>Già cỗi</b></td><td>Cuối chu kì</td><td>Tăng trưởng giảm rồi ngừng; trao đổi chất chậm; ra hoa quả giảm, hạt kém; <b>đề kháng yếu</b>, dễ sâu bệnh, chết</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Non: <b>lớn mạnh, yếu sức chống</b>. Gần thành thục: <b>vẫn lớn mạnh, bắt đầu sai hoa quả</b>. Thành thục: <b>ổn định, ra quả mạnh nhất</b>. Già cỗi: <b>ngừng lớn, dễ bệnh</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>“Ra hoa, đậu quả <b>mạnh nhất</b>” thuộc giai đoạn <b>thành thục</b>, không phải gần thành thục (lượng hoa quả mới tăng dần).</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Vận dụng: tập trung làm cỏ, bón phân, phòng sâu bệnh ở giai đoạn non; thu <b>hạt giống</b> từ cây mẹ thành thục; khai thác gỗ khi rừng đạt tuổi thành thục theo mục đích (gỗ nguyên liệu giấy khai thác sớm hơn gỗ xẻ), tránh để già cỗi gây hao hụt.</div>
`,
      ex: [
        { q: 'Dựa vào quy luật, giải thích vì sao nên dồn công chăm sóc rừng trong những năm đầu.',
          a: '<p>Giai đoạn non cây sinh trưởng mạnh và đáp ứng tốt với chăm sóc nên đầu tư hiệu quả cao; đồng thời cây chống chịu kém, dễ chết vì cỏ dại, hạn, sâu bệnh, nên chăm sóc quyết định tỉ lệ sống.</p>' },
        { q: 'Một rừng gỗ để quá lâu, nhiều cây bị mục, sâu đục thân. Giải thích và đề xuất.',
          a: '<p>Rừng đã bước vào giai đoạn <b>già cỗi</b>: tăng trưởng gần ngừng, đề kháng yếu. Nên khai thác (theo quy định) ở tuổi thành thục, tỉa bỏ cây già bệnh và trồng lại.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Sinh trưởng của cây rừng là', o: ['sự tăng lên về kích thước và khối lượng của cây.', 'sự phát sinh cơ quan sinh sản.', 'sự biến đổi về chất của cây.', 'sự rụng lá theo mùa.'], a: 0, why: 'Tăng về lượng.' },
        { t: 'mc', lv: 1, q: 'Giai đoạn non của cây rừng được tính từ khi', o: ['cây bắt đầu già cỗi đến khi chết.', 'cây ra hoa lần đầu đến vài năm sau.', 'hạt nảy mầm đến trước khi ra hoa lần thứ nhất.', 'cây định hình tán đến khi khai thác.'], a: 2, why: 'Trước lần ra hoa đầu tiên.' },
        { t: 'mc', lv: 2, q: 'Giai đoạn cây chống chịu kém, mẫn cảm với bất lợi nhưng đáp ứng tốt với chăm sóc là', o: ['giai đoạn già cỗi.', 'giai đoạn non.', 'giai đoạn thành thục.', 'giai đoạn gần thành thục.'], a: 1, why: 'Đặc điểm của giai đoạn non.' },
        { t: 'mc', lv: 2, q: 'Cây ra hoa, đậu quả mạnh nhất, năng suất và chất lượng lâm sản ổn định ở giai đoạn', o: ['non.', 'gần thành thục.', 'thành thục.', 'già cỗi.'], a: 2, why: 'Giai đoạn thành thục.', fix: 1 },
        { t: 'mc', lv: 2, q: 'Đặc điểm của cây rừng ở giai đoạn già cỗi là', o: ['sinh trưởng mạnh nhất.', 'ra nhiều hoa, hạt rất tốt.', 'tăng trưởng giảm rồi ngừng, dễ bị sâu bệnh.', 'sức đề kháng cao nhất.'], a: 2, why: 'Trao đổi chất chậm, đề kháng yếu.' },
        { t: 'mc', lv: 3, q: 'Muốn thu được nhiều hạt giống chất lượng tốt, nên chọn cây mẹ ở giai đoạn', o: ['non.', 'thành thục.', 'già cỗi.', 'vừa nảy mầm.'], a: 1, why: 'Ra hoa quả mạnh, tính trạng ổn định.' },
        { t: 'tf', lv: 2, q: 'Xét sinh trưởng và phát triển của cây rừng.', it: [
          ['Sinh trưởng và phát triển có quan hệ chặt chẽ với nhau.', 1, 'Đúng.'],
          ['Phát triển gồm sự biến đổi về chất và phát sinh cơ quan.', 1, 'Đúng.'],
          ['Giai đoạn gần thành thục, mọi tính trạng năng suất đã ổn định hoàn toàn.', 0, 'Sai. Một số tính trạng còn chưa ổn định.'],
          ['Tất cả cây rừng sinh trưởng nhanh như nhau.', 0, 'Sai. Có nhóm nhanh, nhóm chậm.']
        ] }
      ]
    },
    {
      no: 5, title: 'Kĩ thuật trồng và chăm sóc rừng',
      aim: 'Học xong bài này em cần: nêu thời vụ trồng rừng; so sánh gieo hạt thẳng và trồng cây con; trình bày các công việc chăm sóc rừng.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Trồng đúng <b>mùa mưa ẩm</b>, chọn <b>gieo hạt</b> hay <b>cây con</b>, rồi chăm: <b>cỏ, phân, nước, tỉa, dặm</b>.</div>

<h3>I. Trồng rừng</h3>
<h4>1. Thời vụ</h4>
<p>Trồng đúng thời vụ giúp cây có <b>tỉ lệ sống cao</b>, sinh trưởng tốt.</p>
<div class="tbl narrow"><table>
<thead><tr><th>Vùng</th><th>Thời vụ</th></tr></thead>
<tbody>
<tr><td><b>Miền Bắc</b></td><td>Xuân, hè (tháng 2–7)</td></tr>
<tr><td><b>Miền Trung</b></td><td>Mùa mưa (tháng 9–12)</td></tr>
<tr><td><b>Miền Nam</b></td><td>Mùa mưa (tháng 5–11)</td></tr>
</tbody></table></div>
<h4>2. Hai cách trồng</h4>
<div class="tbl"><table>
<thead><tr><th></th><th>Gieo hạt thẳng</th><th>Trồng bằng cây con</th></tr></thead>
<tbody>
<tr><td><b>Cách làm</b></td><td>Làm đất toàn diện hoặc cục bộ; hạt tốt, xử lí trước gieo; gieo toàn diện hoặc cục bộ (theo hàng, theo khóm)</td><td>Đào hố 30×30×30 hoặc 40×40×40 cm, bón lót phân hữu cơ, NPK; cây khoẻ, đạt tuổi, chiều cao, đường kính cổ rễ; cây rễ trần hoặc có bầu</td></tr>
<tr><td><b>Ưu điểm</b></td><td>Hợp đặc tính cây; rễ phát triển tự nhiên; làm được trên diện rộng</td><td>Tỉ lệ sống cao; tiết kiệm hạt; giảm số lần, thời gian chăm sóc</td></tr>
<tr><td><b>Nhược điểm</b></td><td>Chăm sóc nhiều lần; tốn hạt; cây con dễ bị côn trùng cắn</td><td>Sản xuất cây con phức tạp, tốn kém, vận chuyển đắt; cây dễ tổn thương, rễ có thể biến dạng</td></tr>
</tbody></table></div>
<p>Trồng <b>rễ trần</b>: tạo lỗ trong hố → đặt cây → lấp đất, nén, vun gốc. Trồng <b>có bầu</b> theo sơ đồ:</p>
<figure class="fig"><svg viewBox="0 0 360 118" role="img" aria-label="Sáu bước trồng cây con có bầu: tạo lỗ, bỏ vỏ bầu, đặt bầu, lấp nén đất lần một, lấp nén đất lần hai, vun gốc">
<g stroke="#2a0a14" stroke-width="2"><rect x="6" y="8" width="104" height="40" fill="#ffd166"/><rect x="128" y="8" width="104" height="40" fill="#ffe6ee"/><rect x="250" y="8" width="104" height="40" fill="#ffe6ee"/><rect x="250" y="70" width="104" height="40" fill="#ffe6ee"/><rect x="128" y="70" width="104" height="40" fill="#ffe6ee"/><rect x="6" y="70" width="104" height="40" fill="#ffd166"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="58" y="32">1. Tạo lỗ</text><text x="180" y="32">2. Bỏ vỏ bầu</text><text x="302" y="32">3. Đặt bầu</text><text x="302" y="94">4. Lấp, nén 1</text><text x="180" y="94">5. Lấp, nén 2</text><text x="58" y="94">6. Vun gốc</text></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M110 28 H119"/><path d="M232 28 H241"/><path d="M302 48 V61"/><path d="M250 90 H241"/><path d="M128 90 H119"/></g>
<g fill="#9b1c40"><path d="M128 28 l-9 -5 v10 z"/><path d="M250 28 l-9 -5 v10 z"/><path d="M302 70 l-5 -9 h10 z"/><path d="M232 90 l9 -5 v10 z"/><path d="M110 90 l9 -5 v10 z"/></g>
</svg></figure>

<h3>II. Chăm sóc rừng</h3>
<p>Mục đích: <b>tăng tỉ lệ sống</b>, cây sinh trưởng tốt, rừng sớm ổn định và cho sản phẩm.</p>
<div class="tbl"><table>
<thead><tr><th>Công việc</th><th>Yêu cầu, tác dụng</th></tr></thead>
<tbody>
<tr><td><b>Làm cỏ, vun xới</b></td><td>Định kì khoảng <b>3 năm</b> liên tục sau trồng, ngay trước đợt cỏ mọc mạnh hoặc trước bón thúc; đất tơi, thấm nước, hết cỏ tranh ăn, mất nơi ẩn của sâu bệnh. Đất bằng làm <b>toàn diện</b>, đất dốc làm <b>cục bộ</b></td></tr>
<tr><td><b>Bón phân thúc</b></td><td>Tăng độ phì, năng suất, chất lượng; loại, lượng, lúc, cách bón tuỳ lập địa, loài, giai đoạn</td></tr>
<tr><td><b>Tưới nước</b></td><td>Tăng tỉ lệ sống; lượng, số lần tuỳ rễ nông sâu, quy luật sinh trưởng, lập địa</td></tr>
<tr><td><b>Tỉa cành</b></td><td>Đầu mùa khô, ngày khô ráo; cây lớn nhanh, ít khuyết tật, gỗ tốt</td></tr>
<tr><td><b>Tỉa thưa</b></td><td>Giữ mật độ rừng hợp lí</td></tr>
<tr><td><b>Trồng dặm</b></td><td>Bù cây chết theo tỉ lệ sống</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 128" role="img" aria-label="Quyết định trồng dặm: sau 20 đến 30 ngày kiểm tra, tỉ lệ sống dưới 85 phần trăm phải trồng dặm; trên 85 phần trăm chỉ dặm nơi cây chết tập trung">
<g stroke="#2a0a14" stroke-width="2"><rect x="70" y="4" width="220" height="34" fill="#ffd166"/><rect x="4" y="72" width="170" height="52" fill="#ffe6ee"/><rect x="186" y="72" width="170" height="52" fill="#fff"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="180" y="25">Sau 20–30 ngày: đếm cây sống</text><text x="89" y="94">Dưới 85%:</text><text x="89" y="110">phải trồng dặm</text><text x="271" y="94">Trên 85%:</text><text x="271" y="110">dặm nơi chết tập trung</text></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M180 38 V54 H89 V63"/><path d="M180 54 H271 V63"/></g>
<g fill="#9b1c40"><path d="M89 72 l-5 -9 h10 z"/><path d="M271 72 l-5 -9 h10 z"/></g>
</svg><figcaption>Sau 1 năm mà tỉ lệ sống chưa đạt 85% thì tiếp tục trồng dặm.</figcaption></figure>

<div class="key"><b class="lbl">Ghi nhớ</b>Thời vụ: Bắc <b>2–7</b>, Trung <b>9–12</b>, Nam <b>5–11</b>. Cây con: <b>sống cao, tốn kém</b>. Làm cỏ <b>3 năm</b>; trồng dặm khi <b>dưới 85%</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Trồng cây có bầu phải <b>rạch, bỏ vỏ bầu</b> nylon nhưng <b>giữ nguyên đất bầu</b>; để cả vỏ thì rễ không vươn ra được.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Chọn phương thức: gieo thẳng hợp loài hạt dễ nảy mầm, nơi địa hình rộng, khó vận chuyển cây; trồng cây con hợp nơi khắc nghiệt hoặc giống quý. Trên đất dốc: làm đất cục bộ, trồng theo đường đồng mức để hạn chế xói mòn.</div>
`,
      ex: [
        { q: 'So sánh gieo hạt thẳng và trồng cây con. Khi nào nên gieo thẳng?',
          a: '<p>Gieo thẳng: rẻ khâu cây giống, rễ tự nhiên, làm rộng được, nhưng tốn hạt, chăm nhiều, dễ bị côn trùng. Cây con: sống cao, ít chăm nhưng đắt, phức tạp. Gieo thẳng khi hạt sẵn, dễ mọc, đất còn ẩm tốt, diện tích rộng, khó vận chuyển cây con.</p>' },
        { q: 'Lô rừng keo sau trồng 1 tháng có tỉ lệ sống 90% nhưng cây chết dồn ở một góc. Xử lí thế nào?',
          a: '<p>Tỉ lệ sống trên 85% nên chỉ cần <b>trồng dặm ở góc cây chết tập trung</b>; tìm nguyên nhân (úng, mối, đất xấu) để khắc phục trước khi dặm.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Thời vụ trồng rừng ở miền Bắc thường là', o: ['tháng 2 đến tháng 7.', 'tháng 9 đến tháng 12.', 'tháng 11 đến tháng 1.', 'chỉ trong tháng 12.'], a: 0, why: 'Vụ xuân, hè.', fix: 1 },
        { t: 'mc', lv: 1, q: 'Ưu điểm của trồng rừng bằng cây con so với gieo hạt thẳng là', o: ['chi phí thấp hơn nhiều.', 'không cần vườn ươm.', 'tỉ lệ sống cao, tiết kiệm hạt giống.', 'vận chuyển giống rẻ hơn.'], a: 2, why: 'Cây con đã qua giai đoạn yếu nhất.' },
        { t: 'mc', lv: 2, q: 'Thao tác đúng khi trồng cây con có bầu là', o: ['đặt nguyên cả vỏ bầu nylon xuống hố.', 'rạch, bỏ vỏ bầu rồi đặt bầu cây vào lỗ trong hố.', 'rũ hết đất bầu cho thành rễ trần.', 'chỉ lấp đất một lớp mỏng, không nén.'], a: 1, why: 'Bỏ vỏ nhưng giữ đất bầu.' },
        { t: 'mc', lv: 2, q: 'Làm cỏ, vun xới cho rừng mới trồng cần định kì trong khoảng', o: ['1 tuần.', '1 tháng.', '3 năm liên tục.', '30 năm.'], a: 2, why: 'Khoảng 3 năm đầu.', fix: 1 },
        { t: 'mc', lv: 2, q: 'Kiểm tra sau trồng 25 ngày, tỉ lệ sống đạt 70%. Cần', o: ['trồng dặm ngay.', 'không làm gì thêm.', 'chặt bỏ số cây còn lại.', 'chỉ bón thêm phân.'], a: 0, why: 'Dưới 85% phải trồng dặm.' },
        { t: 'mc', lv: 3, q: 'Trên đất dốc, cách làm cỏ, vun xới hợp lí để hạn chế xói mòn là', o: ['cày xới toàn bộ sườn dốc.', 'đốt sạch thực bì rồi để đất trống.', 'bỏ hẳn việc làm cỏ.', 'làm cỏ, vun xới cục bộ quanh gốc.'], a: 3, why: 'Giữ thảm cỏ giữa các hàng.' },
        { t: 'tf', lv: 2, q: 'Xét kĩ thuật trồng, chăm sóc rừng.', it: [
          ['Gieo hạt thẳng cho bộ rễ phát triển tự nhiên.', 1, 'Đúng.'],
          ['Nên tỉa cành vào những ngày mưa ẩm kéo dài.', 0, 'Sai. Tỉa đầu mùa khô, ngày khô ráo.'],
          ['Tưới nước giúp nâng cao tỉ lệ sống của cây rừng.', 1, 'Đúng.'],
          ['Mọi loài cây rừng đều bón thúc cùng loại, cùng liều phân.', 0, 'Sai. Tuỳ lập địa, loài, giai đoạn.']
        ] }
      ]
    }
  ]
});
