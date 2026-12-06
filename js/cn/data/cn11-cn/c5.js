/* Công nghệ 11 · Chăn nuôi · Chương 5 Công nghệ chăn nuôi (Bài 16–20). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me); các bước trong hình lấy từ phần giải câu hỏi (vietjack.com).
   Số liệu quy trình (nhiệt độ, thời gian, khoảng cách) theo các trang tóm tắt, cần đối chiếu SGK. */
CN.chapter({
  book: 'cn11-cn', ch: 5, title: 'Công nghệ chăn nuôi',
  lead: 'Chuồng nuôi và vệ sinh; quy trình nuôi gà đẻ, lợn thịt, bò sữa; chăn nuôi theo VietGAP; chăn nuôi công nghệ cao; bảo quản và chế biến thịt, trứng, sữa.',
  lessons: [
    {
      no: 16, title: 'Chuồng nuôi và biện pháp vệ sinh trong chăn nuôi',
      aim: 'Học xong bài này em cần: nêu yêu cầu chung của chuồng nuôi; so sánh chuồng hở, chuồng kín, chuồng kín – hở linh hoạt; đề xuất biện pháp vệ sinh chuồng nuôi.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Chuồng nuôi là “chiếc áo khí hậu” của vật nuôi: <b>đặt đúng chỗ, quay đúng hướng, nền khô</b>, và chọn kiểu <b>hở, kín hay linh hoạt</b> theo vốn và quy mô.</div>

<h3>I. Chuồng nuôi</h3>
<p>Chuồng nuôi tạo <b>tiểu khí hậu</b> cho vật nuôi sống và sản xuất; chuồng tốt giúp vật nuôi thoải mái, ít bệnh, năng suất và chất lượng cao, tiết kiệm chi phí.</p>
<h4>1. Yêu cầu chung</h4>
<div class="tbl narrow"><table>
<thead><tr><th>Yếu tố</th><th>Yêu cầu</th></tr></thead>
<tbody>
<tr><td><b>Vị trí</b></td><td>Yên tĩnh, xa khu dân cư, đường giao thông; cách biệt nhà ở</td></tr>
<tr><td><b>Hướng</b></td><td>Nam hoặc đông nam: đón gió mát, nắng phù hợp</td></tr>
<tr><td><b>Nền</b></td><td>Khô ráo, ấm, chắc, dốc vừa để thoát nước, cao hơn đất xung quanh</td></tr>
<tr><td><b>Kiến trúc</b></td><td>Hợp sinh lí từng loài; thuận chăm sóc, quản lí, thu gom chất thải, cơ giới hoá</td></tr>
</tbody></table></div>
<h4>2. Các kiểu chuồng phổ biến</h4>
<div class="tbl"><table>
<thead><tr><th>Kiểu chuồng</th><th>Đặc điểm</th><th>Ưu điểm</th><th>Hạn chế</th></tr></thead>
<tbody>
<tr><td><b>Chuồng hở</b></td><td>Thông thoáng tự nhiên, tiểu khí hậu phụ thuộc bên ngoài</td><td>Dễ làm, vốn thấp, hợp giống địa phương, chăn nuôi hữu cơ</td><td>Khó kiểm soát khí hậu, an toàn sinh học; không hợp nuôi công nghiệp</td></tr>
<tr><td><b>Chuồng kín</b></td><td>Kín như đường hầm; thiết bị chủ động nhiệt, ẩm, gió, sáng</td><td>Không phụ thuộc mùa vụ, năng suất cao, giảm chi phí thức ăn, ít bệnh; hợp quy mô lớn</td><td>Đầu tư lớn, cần điện nước hiện đại; ảnh hưởng đối xử nhân đạo</td></tr>
<tr><td><b>Kín – hở linh hoạt</b></td><td>Chuồng kín có cửa sổ đóng mở được</td><td>Trời đẹp mở cửa, tiết kiệm điện nước</td><td>Đầu tư ban đầu lớn; chỉ hợp nuôi công nghiệp, bán công nghiệp</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 132" role="img" aria-label="Chuồng kín kiểu đường hầm: tấm làm mát ở một đầu, quạt hút ở đầu kia, không khí mát chạy dọc chuồng">
<path d="M50 40 L180 12 L310 40 Z" fill="#9b1c40" stroke="#2a0a14" stroke-width="2"/>
<rect x="60" y="40" width="240" height="70" fill="#fff" stroke="#2a0a14" stroke-width="2.5"/>
<rect x="60" y="46" width="18" height="58" fill="#ffd166" stroke="#2a0a14" stroke-width="1.5"/>
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><circle cx="288" cy="60" r="10"/><circle cx="288" cy="90" r="10"/></g>
<g stroke="#2a0a14" stroke-width="1.5"><path d="M282 54 L294 66 M294 54 L282 66 M282 84 L294 96 M294 84 L282 96"/></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M84 58 H260"/><path d="M84 96 H260"/></g>
<g fill="#9b1c40"><path d="M270 58 l-10 -5 v10 z"/><path d="M270 96 l-10 -5 v10 z"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="174" y="81">gió mát chạy dọc chuồng</text><text x="72" y="126">tấm làm mát</text><text x="288" y="126">quạt hút</text></g>
</svg><figcaption>Quạt hút một đầu kéo không khí qua tấm làm mát đầu kia.</figcaption></figure>
<h4>3. Chuồng hở cho một số vật nuôi</h4>
<div class="tbl"><table>
<thead><tr><th>Bộ phận</th><th>Gà thịt</th><th>Lợn thịt</th><th>Bò</th></tr></thead>
<tbody>
<tr><td><b>Nền</b></td><td>Cao, láng xi măng, chia ô, trải độn lót</td><td>Cao, dốc về rãnh thoát nước, chia ô</td><td>Bê tông dày, phẳng, không đọng nước, chia ô</td></tr>
<tr><td><b>Tường</b></td><td>Xây thấp khoảng 50 cm, trên là lưới B40 hoặc song tre, có bạt che</td><td>Chắc, nhẵn, cao khoảng 0,8 m, có rèm/bạt cơ động</td><td>Chắc, nhẵn, cao khoảng 80 cm, có bạt cơ động</td></tr>
<tr><td><b>Mái</b></td><td>Kiểu 4 mái, đủ cao, thoáng</td><td>Cách nhiệt, cao, 4 mái</td><td>Mái hở kiểu 4 mái, đủ cao</td></tr>
</tbody></table></div>

<h3>II. Vệ sinh chuồng nuôi và bảo vệ môi trường</h3>
<p>Quét dọn sạch, <b>tiêu độc, khử trùng định kì</b>, <b>thu gom, xử lí chất thải kịp thời</b>; quy hoạch khu nuôi, thiết kế chuồng tốt và áp dụng quy trình chăn nuôi tiên tiến.</p>

<div class="key"><b class="lbl">Ghi nhớ</b>Hướng <b>nam, đông nam</b>; nền <b>khô, dốc vừa, cao hơn đất</b>. <b>Hở</b>: rẻ, khó kiểm soát. <b>Kín</b>: chủ động khí hậu, tốn kém. <b>Linh hoạt</b>: kín có cửa sổ mở được.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Chuồng kín không phải bịt kín không khí: nó có <b>hệ thống quạt, làm mát</b> chủ động đưa không khí vào ra.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Chọn kiểu chuồng theo bài toán: vốn, giống (cao sản chịu nóng kém → kín), khí hậu, quy mô, nguồn điện, yêu cầu đối xử nhân đạo. Chuồng kín mất điện lâu rất nguy hiểm, bắt buộc có <b>máy phát dự phòng</b> và cảnh báo.</div>
`,
      ex: [
        { q: 'Trại gà ở vùng nắng nóng, vốn khá, muốn nuôi giống thịt cao sản quy mô lớn. Chọn kiểu chuồng nào và lưu ý gì?',
          a: '<p><b>Chuồng kín</b> có giàn mát, quạt hút để chủ động nhiệt, ẩm. Lưu ý nguồn điện ổn định, máy phát dự phòng, cảm biến cảnh báo, xử lí phân, khí thải và mật độ hợp lí.</p>' },
        { q: 'Vì sao nền chuồng cần cao hơn đất xung quanh và có độ dốc vừa phải?',
          a: '<p>Tránh nước mưa tràn vào, thoát nước tiểu, nước rửa nhanh nên nền khô, giảm mầm bệnh, mùi; dốc quá mức thì vật nuôi dễ trượt ngã.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Hướng chuồng nuôi thường được khuyến cáo là', o: ['tây hoặc tây bắc.', 'bắc hoặc đông bắc.', 'nam hoặc đông nam.', 'tuỳ ý, không quan trọng.'], a: 2, why: 'Đón gió mát, tránh nắng gắt buổi chiều và gió lạnh.' },
        { t: 'mc', lv: 1, q: 'Kiểu chuồng có tiểu khí hậu phụ thuộc chủ yếu vào môi trường bên ngoài là', o: ['chuồng hở.', 'chuồng kín.', 'chuồng kín có máy lạnh.', 'chuồng nhiều tầng khép kín.'], a: 0, why: 'Chuồng hở thông thoáng tự nhiên.' },
        { t: 'mc', lv: 2, q: 'Hạn chế chính của chuồng kín là', o: ['không kiểm soát được nhiệt độ.', 'dịch bệnh luôn nhiều hơn chuồng hở.', 'chỉ nuôi được giống địa phương.', 'vốn đầu tư lớn, phụ thuộc điện, nước hiện đại.'], a: 3, why: 'Cần thiết bị và năng lượng.' },
        { t: 'mc', lv: 2, q: 'Ưu điểm của chuồng kín – hở linh hoạt là', o: ['rẻ nhất trong các kiểu chuồng.', 'khi thời tiết thuận lợi có thể mở cửa, tiết kiệm điện nước.', 'không cần xử lí chất thải.', 'phù hợp nhất cho chăn thả tự do.'], a: 1, why: 'Đóng mở linh hoạt theo thời tiết.' },
        { t: 'mc', lv: 1, q: 'Nền chuồng nuôi đạt yêu cầu cần', o: ['thấp hơn mặt đất xung quanh.', 'đọng nước để mát.', 'khô ráo, chắc, có độ dốc vừa để thoát nước.', 'trơn nhẵn như kính.'], a: 2, why: 'Khô, chắc, thoát nước tốt.' },
        { t: 'mc', lv: 3, q: 'Một hộ nuôi vịt bản địa theo hướng hữu cơ, vốn ít, vườn rộng, khí hậu ôn hoà. Kiểu chuồng hợp lí là', o: ['chuồng kín công nghiệp.', 'chuồng hở.', 'chuồng lạnh nhiều tầng.', 'nuôi hoàn toàn trong lồng kín.'], a: 1, why: 'Vốn thấp, giống địa phương, hữu cơ: chuồng hở.' },
        { t: 'tf', lv: 2, q: 'Xét chuồng nuôi.', it: [
          ['Chuồng nuôi tốt giúp tiết kiệm chi phí và nâng cao năng suất.', 1, 'Đúng.'],
          ['Chuồng kín giúp vật nuôi ít bị ảnh hưởng bởi mùa vụ, thời tiết.', 1, 'Đúng.'],
          ['Chuồng hở phù hợp nhất cho chăn nuôi công nghiệp quy mô lớn.', 0, 'Sai. Chuồng kín mới phù hợp.'],
          ['Chuồng nuôi nên xây liền với phòng ngủ của người để tiện chăm sóc.', 0, 'Sai. Phải cách biệt nhà ở.']
        ] }
      ]
    },
    {
      no: 17, title: 'Nuôi dưỡng và chăm sóc vật nuôi',
      aim: 'Học xong bài này em cần: trình bày quy trình nuôi dưỡng, chăm sóc gà đẻ trứng, lợn thịt, bò sữa; vận dụng vào tình huống thực tế.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Mỗi vật nuôi một “thời khoá biểu”: gà đẻ cần <b>calcium và ánh sáng</b>, lợn thịt cần <b>ăn theo giai đoạn</b>, bò sữa cần <b>mát, yên tĩnh, vắt đúng quy trình</b>.</div>

<h3>I. Gà đẻ trứng</h3>
<ul>
<li><b>Chuồng, mật độ</b>: nơi yên tĩnh, có ổ đẻ chắc, dễ thu, không vỡ trứng; nuôi nền khoảng <b>3–3,5 con/m<sup>2</sup></b>, điều chỉnh theo mùa.</li>
<li><b>Thức ăn</b>: protein <b>15–17%</b>, <b>calcium 3–3,5%</b> để tạo vỏ trứng; cho ăn 2 lần/ngày, máng ăn, uống riêng; bổ sung bột vỏ trứng, bột xương; nước sạch tự do.</li>
<li><b>Chăm sóc</b>: vệ sinh máng hằng ngày; nhiệt, ẩm phù hợp; chiếu sáng <b>14–16 giờ/ngày</b>; tách gà ốm, tiêm vaccine; thu trứng <b>3–4 lần/ngày</b>.</li>
</ul>

<h3>II. Lợn thịt</h3>
<ul>
<li><b>Chuồng</b>: nền xi măng, hoặc nền xi măng kết hợp <b>độn chuồng</b> (xi măng khoảng 1/3 diện tích): giảm ô nhiễm, mát mùa hè.</li>
<li><b>Thức ăn</b>: phù hợp giai đoạn, sạch, không mốc, độc tố; cho ăn theo khối lượng cơ thể hoặc ăn tự do bằng máng tự động; nước sạch qua vòi uống tự động.</li>
<li><b>Chăm sóc</b>: ấm mùa đông, mát mùa hè; vệ sinh hằng ngày; quan sát, tách con ốm; tiêm vaccine.</li>
</ul>

<h3>III. Bò sữa</h3>
<ul>
<li>Nuôi chuồng thông thoáng tự nhiên, theo phương thức <b>bán công nghiệp hoặc công nghiệp</b>.</li>
<li><b>Thức ăn</b>: <b>thô</b> (cỏ xanh, cỏ khô, rơm, ủ chua, củ quả), <b>tinh</b> (hạt ngũ cốc, khô dầu đậu tương, bã bia, thức ăn hỗn hợp), <b>bổ sung</b> (khoáng, vitamin, trộn đều với thức ăn).</li>
<li><b>Chống nóng</b>: chuồng hợp lí; quạt, phun nước, tường nước; cây bóng mát; tắm khi nóng.</li>
<li><b>Giảm stress</b>: ổn định nhiệt, ẩm, ánh sáng, âm thanh, cách đối xử; ghi chép sức khoẻ, tiêm phòng.</li>
<li><b>Khai thác sữa</b> bằng tay, máy hoặc robot theo quy trình ổn định, vệ sinh trước và sau khi vắt.</li>
</ul>
<figure class="fig"><svg viewBox="0 0 360 134" role="img" aria-label="Chế độ chiếu sáng trong ngày: gà đẻ khoảng 14 đến 16 giờ sáng; bò đang vắt sữa 16 giờ sáng 8 giờ tối; bò cạn sữa 8 giờ sáng 16 giờ tối">
<g font-size="11" font-weight="800" fill="#2a0a14"><text x="4" y="27">Gà đẻ</text><text x="4" y="65">Bò vắt sữa</text><text x="4" y="103">Bò cạn sữa</text></g>
<g stroke="#2a0a14" stroke-width="1.5"><rect x="88" y="10" width="264" height="26" fill="#9b1c40"/><rect x="88" y="10" width="165" height="26" fill="#ffd166"/><rect x="88" y="48" width="264" height="26" fill="#9b1c40"/><rect x="88" y="48" width="176" height="26" fill="#ffd166"/><rect x="88" y="86" width="264" height="26" fill="#9b1c40"/><rect x="88" y="86" width="88" height="26" fill="#ffd166"/></g>
<g font-size="11" font-weight="800" text-anchor="middle"><text x="170" y="27" fill="#2a0a14">sáng 14–16 h</text><text x="176" y="65" fill="#2a0a14">sáng 16 h</text><text x="308" y="65" fill="#fff">tối 8 h</text><text x="132" y="103" fill="#2a0a14">sáng 8 h</text><text x="264" y="103" fill="#fff">tối 16 h</text></g>
<text x="220" y="129" font-size="11" font-weight="700" fill="#2a0a14" text-anchor="middle">mỗi thanh = 24 giờ</text>
</svg></figure>

<div class="key"><b class="lbl">Ghi nhớ</b>Gà đẻ: <b>Ca 3–3,5%, sáng 14–16 h, thu trứng 3–4 lần</b>. Lợn thịt: <b>ăn theo giai đoạn, nước tự do</b>. Bò sữa: <b>thức ăn thô, tinh, bổ sung; chống nóng; bò vắt sữa sáng 16 h</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Bò <b>đang vắt sữa</b> cần 16 giờ sáng; bò <b>cạn sữa</b> ngược lại: 8 giờ sáng, 16 giờ tối.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Giải thích sinh lí: calcium cao vì mỗi vỏ trứng cần khoảng 2 g calcium; ánh sáng kích thích tuyến yên tiết hormone sinh dục nên gà đẻ đều. Bò sữa sinh nhiều nhiệt khi lên men dạ cỏ nên dễ <b>stress nhiệt</b>, giảm ăn và giảm sữa.</div>
`,
      ex: [
        { q: 'Đàn gà đẻ xuất hiện trứng vỏ mỏng, dễ vỡ. Nêu nguyên nhân có thể và cách khắc phục.',
          a: '<p>Thiếu calcium, vitamin D<sub>3</sub>, hoặc phosphorus mất cân đối; trời nóng gà thở gấp. Khắc phục: khẩu phần 3–3,5% Ca, bổ sung bột vỏ sò, bột xương, vitamin; chống nóng; cung cấp đủ nước.</p>' },
        { q: 'Vì sao không nên thay đổi giờ vắt sữa và người vắt đột ngột?',
          a: '<p>Bò quen phản xạ tiết sữa theo giờ và thao tác; thay đổi đột ngột gây stress, ức chế hormone oxytocin nên sữa tiết kém, dễ viêm vú do vắt không kiệt.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Để vỏ trứng chắc, thức ăn cho gà đẻ cần đặc biệt đủ', o: ['chất xơ.', 'muối ăn.', 'calcium.', 'tinh dầu.'], a: 2, why: 'Vỏ trứng chủ yếu là calcium carbonate.' },
        { t: 'mc', lv: 1, q: 'Thức ăn thô cho bò sữa gồm', o: ['khô dầu đậu tương, bã bia.', 'premix vitamin.', 'bột cá, bột thịt.', 'cỏ xanh, cỏ khô, rơm, thức ăn ủ chua.'], a: 3, why: 'Thức ăn nhiều xơ là thức ăn thô.' },
        { t: 'mc', lv: 2, q: 'Chế độ chiếu sáng khuyến cáo cho bò đang vắt sữa là', o: ['16 giờ sáng, 8 giờ tối.', '8 giờ sáng, 16 giờ tối.', '24 giờ sáng.', 'tối hoàn toàn.'], a: 0, why: 'Bò vắt sữa cần ngày dài.' },
        { t: 'mc', lv: 2, q: 'Biện pháp chống nóng phù hợp cho bò sữa là', o: ['che kín chuồng, không cho gió vào.', 'phun nước, quạt, trồng cây bóng mát.', 'cho uống ít nước.', 'nhốt dày hơn cho mát.'], a: 1, why: 'Tăng thoát nhiệt.' },
        { t: 'mc', lv: 2, q: 'Mật độ nuôi gà đẻ trứng trên nền thường khoảng', o: ['15–20 con/m<sup>2</sup>.', '3–3,5 con/m<sup>2</sup>.', '1 con/10 m<sup>2</sup>.', '30 con/m<sup>2</sup>.'], a: 1, why: 'Khoảng 3–3,5 con/m<sup>2</sup>.' },
        { t: 'mc', lv: 3, q: 'Đàn lợn thịt ăn kém, thở gấp, nằm chồng lên nhau né nắng trong những ngày nóng đỉnh điểm. Biện pháp ưu tiên là', o: ['đóng kín cửa chuồng.', 'cho ăn nhiều hơn vào giữa trưa.', 'tăng mật độ nuôi.', 'chống nóng: thông gió, làm mát, đủ nước, cho ăn lúc mát.'], a: 3, why: 'Dấu hiệu stress nhiệt.' },
        { t: 'tf', lv: 2, q: 'Xét quy trình nuôi dưỡng, chăm sóc.', it: [
          ['Gà đẻ cần chiếu sáng khoảng 14–16 giờ mỗi ngày.', 1, 'Đúng.'],
          ['Cần tách vật nuôi ốm ra khỏi đàn để điều trị.', 1, 'Đúng.'],
          ['Thức ăn có nấm mốc nhẹ vẫn dùng tốt cho lợn thịt.', 0, 'Sai. Nấm mốc sinh độc tố.'],
          ['Chỉ cần vệ sinh trước khi vắt sữa, sau vắt không cần.', 0, 'Sai. Phải vệ sinh cả trước và sau.']
        ] }
      ]
    },
    {
      no: 18, title: 'Chăn nuôi theo tiêu chuẩn VietGAP',
      aim: 'Học xong bài này em cần: nêu khái niệm VietGAP chăn nuôi; trình bày các bước của quy trình và ý nghĩa của ghi chép, truy xuất nguồn gốc.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>VietGAP là bộ “luật chơi” để sản phẩm <b>an toàn, truy được nguồn gốc</b>: làm đúng từ chuồng, giống, thức ăn, thú y, chất thải, và <b>ghi chép tất cả</b>.</div>

<h3>I. Khái niệm</h3>
<p><b>VietGAP</b> (Vietnamese Good Agricultural Practices) là thực hành sản xuất nông nghiệp tốt ở Việt Nam. Trong chăn nuôi (còn gọi <b>VietGAHP</b>) là quy trình thực hành chăn nuôi tốt nhằm bảo đảm <b>chất lượng, an toàn thực phẩm</b>, <b>lợi ích người sản xuất và tiêu dùng</b>, <b>bảo vệ môi trường</b> và <b>truy xuất nguồn gốc</b>.</p>

<h3>II. Quy trình</h3>
<div class="tbl"><table>
<thead><tr><th>Bước</th><th>Yêu cầu chính</th></tr></thead>
<tbody>
<tr><td><b>1. Chuồng trại, thiết bị</b></td><td>Cách khu dân cư, đường giao thông <b>tối thiểu 100 m</b>; đủ nước sạch; khu chức năng riêng, có khu xử lí chất thải; <b>hố/phòng khử trùng</b> ở cổng và khu chuồng; <b>tường rào</b>; chuồng có sơ đồ thiết kế, thoáng, dễ vệ sinh</td></tr>
<tr><td><b>2. Con giống</b></td><td>Nguồn gốc rõ, tiêm vaccine đủ; quản lí <b>“cùng vào – cùng ra”</b> (ưu tiên cả khu, rồi từng dãy, chuồng, ô)</td></tr>
<tr><td><b>3. Nuôi dưỡng, chăm sóc</b></td><td>Thức ăn, nước an toàn; mặc bảo hộ, khử trùng khi vào trại; phun khử trùng, vệ sinh cống rãnh định kì; rửa, khử trùng chuồng trước và sau mỗi đợt</td></tr>
<tr><td><b>4. Quản lí dịch bệnh</b></td><td>Có kế hoạch phòng dịch; theo dõi, phòng trị đúng quy trình; <b>hồ sơ</b> bệnh và thuốc</td></tr>
<tr><td><b>5. Chất thải, môi trường</b></td><td>Thu gom chất thải rắn hằng ngày; chất thải lỏng theo đường riêng tới khu xử lí trước khi thải</td></tr>
<tr><td><b>6. Ghi chép, truy xuất</b></td><td>Có sổ ghi chép đầy đủ; lưu hồ sơ <b>ít nhất 12 tháng</b></td></tr>
<tr><td><b>7. Kiểm tra nội bộ</b></td><td><b>Ít nhất 1 lần/năm</b>, rà soát từng hoạt động so với quy trình</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>VietGAHP: <b>an toàn, lợi ích, môi trường, truy xuất</b>. Số cần nhớ: <b>100 m</b>, hồ sơ <b>12 tháng</b>, tự kiểm tra <b>1 lần/năm</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>VietGAP không cấm dùng thuốc thú y; nó yêu cầu dùng <b>đúng quy định, ghi chép đầy đủ</b> và ngừng thuốc đủ thời gian trước khi xuất sản phẩm.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Truy xuất nguồn gốc hoạt động như “lần ngược”: từ miếng thịt ở siêu thị → lò mổ → trại → lô giống, thức ăn, thuốc. Khi có sự cố, chỉ cần thu hồi đúng lô, đỡ thiệt hại cho cả ngành.</div>
`,
      ex: [
        { q: 'Vì sao phải ghi chép thuốc thú y đã dùng cho đàn?',
          a: '<p>Để biết thời điểm hết thời gian <b>ngừng thuốc</b> trước khi giết mổ, vắt sữa, thu trứng, tránh tồn dư; làm căn cứ truy xuất, đánh giá hiệu quả điều trị, tránh kháng thuốc.</p>' },
        { q: 'Một trại lợn đặt cạnh đường liên xã, không có hố sát trùng ở cổng. Chỉ ra điểm chưa đạt VietGAP và hướng khắc phục.',
          a: '<p>Vị trí quá gần đường (cần tối thiểu 100 m) và thiếu hố khử trùng. Khắc phục: nếu không di dời được thì khó đạt chuẩn; bổ sung hố, phòng khử trùng, tường rào, quy định ra vào, bảo hộ.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'VietGAP là viết tắt cụm từ chỉ', o: ['thực hành sản xuất nông nghiệp tốt ở Việt Nam.', 'hệ thống tưới tự động Việt Nam.', 'giống vật nuôi mới.', 'thuốc phòng bệnh cho gia súc.'], a: 0, why: 'Vietnamese Good Agricultural Practices.' },
        { t: 'mc', lv: 1, q: 'Theo quy trình VietGAP chăn nuôi, hồ sơ ghi chép phải được lưu tại trại ít nhất', o: ['1 tháng.', '3 tháng.', '6 tháng.', '12 tháng.'], a: 3, why: 'Lưu tối thiểu 12 tháng.', fix: 1 },
        { t: 'mc', lv: 2, q: 'Trang trại VietGAP cần cách khu dân cư, đường giao thông tối thiểu khoảng', o: ['5 m.', '100 m.', '10 km.', '1 m.'], a: 1, why: 'Tối thiểu 100 m.' },
        { t: 'mc', lv: 2, q: 'Nội dung nào thuộc bước quản lí chất thải theo VietGAP?', o: ['Chọn con giống rõ nguồn gốc.', 'Kiểm tra nội bộ hằng năm.', 'Thu gom chất thải rắn hằng ngày, dẫn nước thải đến khu xử lí riêng.', 'Cho ăn tự do.'], a: 2, why: 'Chất thải rắn, lỏng được xử lí.' },
        { t: 'mc', lv: 2, q: 'Lợi ích đặc trưng của truy xuất nguồn gốc là', o: ['làm vật nuôi lớn nhanh hơn.', 'xác định được nơi và quá trình sản xuất ra sản phẩm.', 'không cần tiêm vaccine.', 'thay thế vệ sinh chuồng.'], a: 1, why: 'Truy ngược lô sản phẩm.' },
        { t: 'mc', lv: 3, q: 'Một trại muốn chuyển đàn gà theo “cùng vào – cùng ra”. Cách làm đúng là', o: ['mỗi tuần nhập thêm vài con vào chung đàn cũ.', 'nhập và xuất đồng loạt theo khu hoặc dãy chuồng, sau đó vệ sinh, để trống chuồng.', 'giữ lại con yếu để nuôi chung lứa mới.', 'nhập giống không rõ nguồn gốc cho rẻ.'], a: 1, why: 'Cắt đường lây giữa các lứa.' },
        { t: 'tf', lv: 2, q: 'Xét chăn nuôi theo VietGAP.', it: [
          ['VietGAP chăn nuôi hướng tới an toàn thực phẩm và bảo vệ môi trường.', 1, 'Đúng.'],
          ['Cần mặc bảo hộ và khử trùng khi vào trang trại.', 1, 'Đúng.'],
          ['Kiểm tra nội bộ chỉ cần làm 5 năm một lần.', 0, 'Sai. Ít nhất 1 lần/năm.'],
          ['Chất thải lỏng được xả thẳng ra kênh để tiết kiệm.', 0, 'Sai. Phải xử lí trước khi thải.']
        ] }
      ]
    },
    {
      no: 19, title: 'Chăn nuôi công nghệ cao',
      aim: 'Học xong bài này em cần: nêu khái niệm chăn nuôi công nghệ cao; mô tả một số mô hình; phân tích lợi ích và điều kiện áp dụng.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Robot đưa cơm cho bò, băng tải nhặt trứng, chip trên tai lợn nái báo “con này ăn kém”: người nuôi chuyển từ <b>làm tay</b> sang <b>quản lí bằng dữ liệu</b>.</div>

<h3>I. Khái niệm</h3>
<p><b>Chăn nuôi công nghệ cao</b> là mô hình <b>kết hợp nhiều công nghệ hiện đại</b> để nâng cao hiệu quả, giảm tác động môi trường, giải phóng sức lao động: <b>tự động hoá</b> (cho ăn, tắm mát, vệ sinh, phát hiện bệnh, thu sản phẩm), <b>IoT, chip sinh học</b>...</p>

<h3>II. Một số mô hình</h3>
<div class="tbl"><table>
<thead><tr><th>Mô hình</th><th>Hoạt động</th></tr></thead>
<tbody>
<tr><td><b>Gà đẻ thu trứng tự động</b></td><td>Trứng theo băng chuyền về khu tập kết; robot loại trứng không đạt; trứng đạt được diệt khuẩn, phân cỡ, in thông tin, đóng gói; dữ liệu theo từng ô, dãy, nhà giúp xử lí sự cố</td></tr>
<tr><td><b>Robot trong nuôi bò</b></td><td>Robot rải thức ăn cho từng ô, có cảm biến chống va chạm; máy massage tự động; có thể vắt sữa bằng robot</td></tr>
<tr><td><b>Lợn nái gắn chip</b></td><td>Nái chửa nuôi nhóm, tự do đi lại; chip ở tai ghi thông tin; trung tâm dùng <b>Big data, AI</b> quyết định lượng ăn, báo cáo sức khoẻ từng con</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 166" role="img" aria-label="Vòng dữ liệu lợn nái gắn chip: chip ở tai gửi thông tin về trung tâm phân tích Big data và AI, hệ thống quyết định lượng thức ăn và cảnh báo sức khoẻ cho từng con">
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="6" y="14" width="104" height="48"/><rect x="128" y="14" width="104" height="48" fill="#ffd166"/><rect x="250" y="14" width="104" height="48"/><rect x="128" y="96" width="104" height="48"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="58" y="34">Lợn nái</text><text x="58" y="50">gắn chip tai</text><text x="180" y="34">Trung tâm</text><text x="180" y="50">Big data, AI</text><text x="302" y="34">Máy cho ăn</text><text x="302" y="50">đúng lượng</text><text x="180" y="116">Cảnh báo sức</text><text x="180" y="132">khoẻ cho người</text></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M110 38 H119"/><path d="M232 38 H241"/><path d="M180 62 V87"/><path d="M302 62 V157 H58 V71"/></g>
<g fill="#9b1c40"><path d="M128 38 l-9 -5 v10 z"/><path d="M250 38 l-9 -5 v10 z"/><path d="M180 96 l-5 -9 h10 z"/><path d="M58 62 l-5 9 h10 z"/></g>
</svg></figure>
<div class="tbl narrow"><table>
<thead><tr><th>Lợi ích</th><th>Khó khăn</th></tr></thead>
<tbody>
<tr><td>Năng suất, chất lượng cao; giảm lao động; phát hiện sớm bệnh; giảm ô nhiễm; truy xuất nguồn gốc</td><td>Vốn đầu tư lớn; cần nhân lực biết vận hành; phụ thuộc điện, mạng; chi phí bảo trì</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Chăn nuôi công nghệ cao = <b>nhiều công nghệ phối hợp</b> (tự động, IoT, AI, chip) để <b>hiệu quả, ít ô nhiễm, ít công</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Mua một máy cho ăn tự động chưa phải chăn nuôi công nghệ cao đúng nghĩa; cần <b>kết hợp đồng bộ</b> các công nghệ và quản lí dữ liệu.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Khi đề xuất mô hình cho địa phương, chọn <b>đúng mắt xích đau nhất</b> trước (ví dụ nóng và dịch bệnh) rồi mở rộng, tính thời gian hoàn vốn; công nghệ đắt mà đàn quá nhỏ thì không hiệu quả.</div>
`,
      ex: [
        { q: 'Nêu lợi ích của việc gắn chip cho lợn nái nuôi nhóm so với nuôi nhốt cũi.',
          a: '<p>Vừa cho lợn đi lại tự do (đối xử tốt, vận động), vừa quản lí được từng cá thể: cho ăn đúng lượng theo thể trạng, phát hiện sớm con ăn ít, ốm; giảm công và giảm lãng phí thức ăn.</p>' },
        { q: 'Một hộ nuôi 20 con gà đẻ có nên đầu tư dây chuyền thu trứng tự động không? Vì sao?',
          a: '<p>Không hợp lí: vốn rất lớn so với quy mô, không hoàn vốn được. Nên dùng giải pháp đơn giản (máng uống tự động, đèn hẹn giờ, camera) và mở rộng quy mô khi có thị trường.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Mục tiêu của chăn nuôi công nghệ cao <b>không</b> bao gồm', o: ['nâng cao hiệu quả chăn nuôi.', 'giảm tác động đến môi trường.', 'giải phóng sức lao động.', 'tăng lao động thủ công nặng nhọc.'], a: 3, why: 'Công nghệ cao làm giảm lao động thủ công.' },
        { t: 'mc', lv: 1, q: 'Trong mô hình gà đẻ thu trứng tự động, robot được dùng để', o: ['tiêm vaccine cho người.', 'loại bỏ trứng không đạt yêu cầu.', 'ấp trứng bằng hơi nước.', 'dọn rác sinh hoạt.'], a: 1, why: 'Sàng lọc trứng.' },
        { t: 'mc', lv: 2, q: 'Công nghệ phân tích dữ liệu chip tai lợn nái để quyết định lượng ăn là', o: ['biogas.', 'cấy truyền phôi.', 'Big data và trí tuệ nhân tạo.', 'đệm lót sinh học.'], a: 2, why: 'Xử lí dữ liệu lớn bằng AI.' },
        { t: 'mc', lv: 2, q: 'Robot rải thức ăn cho bò được trang bị máy dò va chạm nhằm', o: ['dừng hoặc đổi hướng khi gặp chướng ngại.', 'đo hàm lượng mỡ sữa.', 'làm mát chuồng.', 'tiêm thuốc.'], a: 0, why: 'Bảo đảm an toàn khi di chuyển.' },
        { t: 'mc', lv: 3, q: 'Khó khăn lớn khi nông hộ nhỏ áp dụng công nghệ cao đồng bộ là', o: ['vốn đầu tư lớn và yêu cầu trình độ vận hành.', 'làm tăng ô nhiễm chắc chắn.', 'không thể truy xuất nguồn gốc.', 'cần nhiều lao động chân tay hơn.'], a: 0, why: 'Rào cản vốn và kĩ năng.' },
        { t: 'mc', lv: 3, q: 'Trại muốn phát hiện sớm lợn bị sốt trong đàn lớn mà không bắt từng con. Giải pháp công nghệ phù hợp nhất là', o: ['đợi đến khi lợn bỏ ăn nhiều ngày.', 'tăng mật độ để dễ quan sát.', 'camera nhiệt, cảm biến gắn trên vật nuôi nối với phần mềm cảnh báo.', 'chỉ cân đàn mỗi tháng.'], a: 2, why: 'Giám sát liên tục, cảnh báo sớm.' },
        { t: 'tf', lv: 2, q: 'Xét chăn nuôi công nghệ cao.', it: [
          ['Chăn nuôi công nghệ cao kết hợp nhiều công nghệ hiện đại.', 1, 'Đúng.'],
          ['Dữ liệu theo từng ô chuồng giúp người nuôi điều chỉnh khi có sự cố.', 1, 'Đúng.'],
          ['Trang trại công nghệ cao không cần nhân lực có kĩ thuật.', 0, 'Sai. Cần người vận hành, phân tích.'],
          ['Gắn chip cho phép chăm sóc theo từng cá thể.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 20, title: 'Bảo quản và chế biến sản phẩm chăn nuôi',
      aim: 'Học xong bài này em cần: nêu vai trò của bảo quản, chế biến; trình bày bảo quản lạnh, lạnh đông, thanh trùng, tiệt trùng; quy trình sản xuất thịt hộp và sữa lên men.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Thịt, trứng, sữa hỏng rất nhanh. Chặn vi sinh vật bằng <b>nhiệt thấp</b> (lạnh, lạnh đông) hoặc <b>nhiệt cao</b> (thanh trùng, tiệt trùng), rồi <b>chế biến</b> để ngon, lâu hỏng, bán được giá.</div>

<h3>I. Bảo quản sản phẩm chăn nuôi</h3>
<p>Là áp dụng biện pháp làm <b>chậm hư hỏng</b>, kéo dài thời gian dùng mà vẫn giữ chất lượng. Vai trò: dùng hiệu quả hơn, tăng xuất khẩu, nguyên liệu cho chế biến, <b>ổn định giá</b>, cung ứng khi thiếu.</p>
<h4>1. Bảo quản bằng nhiệt độ thấp</h4>
<div class="tbl"><table>
<thead><tr><th></th><th>Bảo quản lạnh</th><th>Bảo quản lạnh đông</th></tr></thead>
<tbody>
<tr><td><b>Nhiệt độ</b></td><td>Thấp hơn môi trường nhưng <b>cao hơn điểm đóng băng</b> của nước trong sản phẩm</td><td><b>Thấp hơn điểm đóng băng</b> (dưới 0 °C)</td></tr>
<tr><td><b>Thời gian</b></td><td>Ngắn</td><td>Dài</td></tr>
<tr><td><b>Đối tượng</b></td><td>Sữa, thịt, trứng</td><td>Chủ yếu là thịt</td></tr>
</tbody></table></div>
<p>Sữa tươi từ trang trại: <b>lọc</b> bỏ tạp chất → chứa trong <b>bồn/thùng lạnh</b> → vận chuyển bằng <b>xe lạnh</b> đến nhà máy.</p>
<h4>2. Xử lí nhiệt độ cao với sữa</h4>
<div class="tbl"><table>
<thead><tr><th></th><th>Thanh trùng</th><th>Tiệt trùng</th></tr></thead>
<tbody>
<tr><td><b>Các bước</b></td><td>Chuẩn bị (sơ chế, tiêu chuẩn hoá) → gia nhiệt → làm nguội, đóng gói → bảo quản</td><td>Chuẩn bị → gia nhiệt → đóng gói vô trùng → bảo quản</td></tr>
<tr><td><b>Nhiệt, thời gian</b></td><td>Khoảng <b>70–75 °C</b>, 15–20 giây</td><td>Khoảng <b>125–140 °C</b>, 3–20 giây</td></tr>
<tr><td><b>Bảo quản</b></td><td>Lạnh <b>4–6 °C</b>, thời gian ngắn</td><td>Nhiệt độ thường, khoảng <b>3–6 tháng</b> hoặc lâu hơn</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 108" role="img" aria-label="Thang nhiệt độ: lạnh đông dưới 0 độ, bảo quản lạnh trên 0 độ, thanh trùng sữa 70 đến 75 độ, tiệt trùng hộp 100 đến 121 độ, tiệt trùng sữa 125 đến 140 độ">
<rect x="10" y="49" width="346" height="14" fill="#ffe6ee" stroke="#2a0a14" stroke-width="1.5"/>
<g stroke="#2a0a14" stroke-width="1.5"><rect x="20" y="49" width="40" height="14" fill="#9b1c40"/><rect x="60" y="49" width="20" height="14" fill="#fff"/><rect x="200" y="49" width="10" height="14" fill="#ffd166"/><rect x="260" y="49" width="42" height="14" fill="#c8301a"/><rect x="310" y="49" width="30" height="14" fill="#ffd166"/></g>
<g stroke="#2a0a14" stroke-width="1"><path d="M40 63 V70"/><path d="M70 42 V49"/><path d="M205 63 V70"/><path d="M281 42 V49"/><path d="M325 63 V70"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="70" y="22">bảo quản lạnh</text><text x="70" y="37">trên 0 °C</text><text x="281" y="22">tiệt trùng hộp</text><text x="281" y="37">100–121 °C</text><text x="40" y="83">lạnh đông</text><text x="40" y="98">dưới 0 °C</text><text x="198" y="83">thanh trùng</text><text x="198" y="98">70–75 °C</text><text x="316" y="83">tiệt trùng sữa</text><text x="316" y="98">125–140 °C</text></g>
</svg></figure>

<h3>II. Chế biến sản phẩm chăn nuôi</h3>
<p>Là dùng một hay nhiều phương pháp, kể cả thêm gia vị, phụ gia, để biến nguyên liệu tươi thành thực phẩm. Vai trò: <b>dễ tiêu hơn, ngon hơn</b>, <b>diệt mầm bệnh</b>, <b>bảo quản lâu</b>, <b>đa dạng sản phẩm, tăng giá trị kinh tế</b>.</p>
<h4>1. Thịt hộp (chế biến bằng nhiệt)</h4>
<p>Nguyên lí: nhiệt cao làm biến tính protein, tạo hương vị mới. Quy trình: <b>sơ chế</b> (làm sạch, bỏ da, xương, làm nhỏ, thêm gia vị) → <b>xử lí nhiệt</b> làm chín → <b>đóng hộp, bài khí, ghép mí</b> → <b>tiệt trùng</b> khoảng 100–121 °C, khoảng 15 phút → <b>làm nguội</b> (khoảng 18–20 °C), dán nhãn, bảo quản.</p>
<h4>2. Sữa lên men (sữa chua)</h4>
<p>Chuẩn bị sữa (tươi, thanh trùng hoặc tiệt trùng) và men giống → phối trộn <b>sữa : men = 9 : 1</b> → rót hộp → đóng nắp → <b>ủ</b> → bảo quản (lạnh), sử dụng.</p>

<div class="key"><b class="lbl">Ghi nhớ</b>Lạnh: trên điểm đóng băng, ngắn hạn. Lạnh đông: dưới 0 °C, dài hạn. Thanh trùng <b>70–75 °C</b>, cất lạnh. Tiệt trùng <b>125–140 °C</b>, để thường vài tháng.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Sữa <b>thanh trùng</b> không diệt hết vi sinh vật nên <b>phải giữ lạnh</b>, không để trên kệ nhiệt độ thường.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Bài khí trước khi ghép mí hộp thịt nhằm đuổi oxygen: giảm oxi hoá, hạn chế vi sinh vật hiếu khí, tránh hộp phồng khi gia nhiệt. Tiệt trùng ở trên 100 °C để diệt <b>bào tử</b> vi khuẩn kị khí như <i>Clostridium botulinum</i>.</div>
`,
      ex: [
        { q: 'Giải thích vì sao sữa tiệt trùng để được lâu hơn sữa thanh trùng.',
          a: '<p>Nhiệt tiệt trùng cao hơn nhiều (125–140 °C) diệt gần hết vi sinh vật kể cả bào tử, lại đóng gói vô trùng nên không bị nhiễm lại; thanh trùng chỉ diệt phần lớn vi khuẩn gây bệnh, còn lại vẫn phát triển nên phải giữ lạnh.</p>' },
        { q: 'Vì sao quy trình làm sữa chua cần ủ ấm rồi mới làm lạnh?',
          a: '<p>Vi khuẩn lactic trong men giống cần nhiệt độ ấm để lên men đường sữa thành lactic acid, làm sữa đông tụ; đạt độ chua thì làm lạnh để hãm lên men, giữ hương vị, tránh quá chua và nhiễm khuẩn.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Phương pháp bảo quản lạnh đông hạ nhiệt độ sản phẩm', o: ['cao hơn nhiệt độ môi trường.', 'thấp hơn điểm đóng băng của nước trong sản phẩm.', 'bằng 100 °C.', 'khoảng 25–30 °C.'], a: 1, why: 'Nước trong sản phẩm đóng băng.' },
        { t: 'mc', lv: 1, q: 'Sữa thanh trùng cần được bảo quản ở khoảng', o: ['25–30 °C.', '40–45 °C.', '60–70 °C.', '4–6 °C.'], a: 3, why: 'Phải bảo quản lạnh.', fix: 1 },
        { t: 'mc', lv: 2, q: 'Nhiệt độ tiệt trùng sữa thường khoảng', o: ['40–50 °C.', '60–65 °C.', '125–140 °C.', '200–250 °C.'], a: 2, why: 'Nhiệt rất cao trong vài giây.', fix: 1 },
        { t: 'mc', lv: 2, q: 'Bước ngay sau khi đóng hộp, ghép mí trong sản xuất thịt hộp là', o: ['sơ chế nguyên liệu.', 'tiệt trùng hộp.', 'bỏ xương.', 'thêm gia vị.'], a: 1, why: 'Hộp kín rồi mới tiệt trùng.' },
        { t: 'mc', lv: 2, q: 'Trong sản xuất sữa lên men, tỉ lệ phối trộn sữa : men giống thường là', o: ['9 : 1.', '1 : 9.', '1 : 1.', '100 : 50.'], a: 0, why: 'Khoảng 9 phần sữa, 1 phần men.' },
        { t: 'mc', lv: 3, q: 'Một cửa hàng cần dự trữ thịt lợn dùng sau 3 tháng. Phương pháp phù hợp nhất là', o: ['để ngoài quầy mát.', 'bảo quản lạnh ở khoảng 8 °C.', 'bảo quản lạnh đông.', 'ngâm trong nước sạch.'], a: 2, why: 'Dài ngày cần lạnh đông.' },
        { t: 'tf', lv: 2, q: 'Xét bảo quản và chế biến.', it: [
          ['Nhiệt độ thấp ức chế hoạt động của vi sinh vật.', 1, 'Đúng.'],
          ['Chế biến có thể làm tăng giá trị kinh tế của sản phẩm chăn nuôi.', 1, 'Đúng.'],
          ['Bảo quản lạnh phù hợp lưu trữ thịt nhiều tháng.', 0, 'Sai. Bảo quản lạnh chỉ ngắn ngày.'],
          ['Bài khí khi đóng hộp giúp giảm oxygen trong hộp.', 1, 'Đúng.']
        ] }
      ]
    }
  ]
});
