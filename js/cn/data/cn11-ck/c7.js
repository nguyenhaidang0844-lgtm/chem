/* Công nghệ 11 · Cơ khí · Chương 7 Ô tô (Bài 21–25) và bài Tổng ôn. Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). Thao tác li hợp trên trang nguồn viết không rõ, đã viết lại theo thực hành: cắt dứt khoát, đóng từ từ khi khởi hành. */
CN.chapter({
  book: 'cn11-ck', ch: 7, title: 'Ô tô',
  lead: 'Vai trò và cấu tạo chung của ô tô; hệ thống truyền lực; bánh xe và hệ thống treo; hệ thống lái; hệ thống phanh và an toàn giao thông; cuối chương là bài tổng ôn cả sách.',
  lessons: [
    {
      no: 21, title: 'Khái quát chung về ô tô',
      aim: 'Học xong bài này em cần: nêu được vai trò (cả mặt tích cực và tiêu cực) của ô tô; kể được các bộ phận chính của ô tô dùng động cơ đốt trong và chức năng từng bộ phận.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Ô tô giống một cơ thể: <b>động cơ</b> là tim, <b>truyền lực</b> là mạch máu đưa sức đến chân, <b>bánh xe và treo</b> là đôi chân, <b>lái</b> chọn hướng, <b>phanh</b> hãm lại, <b>khung vỏ</b> là bộ xương.</div>

<h3>I. Vai trò của ô tô</h3>
<ul>
<li>Là <b>phương tiện giao thông vận tải chính trên đường bộ</b>, giúp cơ giới hóa hoạt động sản xuất.</li>
<li>Mặt trái: <b>tai nạn giao thông, ô nhiễm môi trường, cạn kiệt tài nguyên</b>; người dùng cần có trách nhiệm với xã hội và môi trường.</li>
</ul>

<h3>II. Cấu tạo chung (ô tô dùng động cơ đốt trong)</h3>
<p>Công nghiệp ô tô ra đời cuối thế kỉ XIX. Ô tô điện ngày càng phổ biến, nhưng ô tô dùng động cơ đốt trong vẫn là chủ yếu.</p>
<div class="tbl"><table>
<thead><tr><th>Bộ phận</th><th>Chức năng</th></tr></thead>
<tbody>
<tr><td><b>Động cơ</b></td><td>Tạo mô men chủ động để xe chuyển động</td></tr>
<tr><td><b>Hệ thống truyền lực</b></td><td>Truyền, biến đổi mô men đến bánh xe: li hợp, hộp số, trục các đăng, truyền lực chính, bộ vi sai</td></tr>
<tr><td><b>Bánh xe và hệ thống treo</b></td><td>Đỡ trọng lượng xe, nhận lực từ mặt đường, giúp xe êm và an toàn</td></tr>
<tr><td><b>Hệ thống lái</b></td><td>Điều khiển hướng chuyển động</td></tr>
<tr><td><b>Hệ thống phanh</b></td><td>Giảm tốc, dừng xe: cơ cấu phanh và dẫn động phanh</td></tr>
<tr><td><b>Khung vỏ</b></td><td>Giá đỡ chính lắp các bộ phận; tạo khoang động cơ, khoang người, khoang hàng</td></tr>
<tr><td><b>Hệ thống điện, điện tử</b></td><td>Cung cấp điện, điều khiển; kèm điều hòa và thiết bị tiện nghi</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b><b>Động cơ – truyền lực – bánh xe, treo – lái – phanh – khung vỏ – điện, điện tử.</b> Mô men do động cơ tạo, truyền lực đưa đến bánh xe chủ động.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Li hợp, vi sai</b> thuộc hệ thống truyền lực, không thuộc hệ thống lái. Giảm chấn thuộc hệ thống <b>treo</b>, không thuộc phanh.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>So với ô tô xăng, <b>ô tô điện</b> thay động cơ và thùng xăng bằng <b>động cơ điện và bộ pin</b>, không khí thải tại chỗ, ít chi tiết truyền lực, có <b>phanh tái sinh</b> thu hồi năng lượng; hạn chế là thời gian sạc, khối lượng pin và xử lí pin thải.</div>
`,
      ex: [
        { q: 'Ghép bộ phận với chức năng: (a) khung vỏ; (b) hệ thống treo; (c) hộp số.', a: '<p>(a) Giá đỡ lắp các bộ phận, tạo khoang. (b) Giảm va đập từ mặt đường, giúp xe êm. (c) Thay đổi tỉ số truyền, đổi chiều để lùi, ngắt lâu dài dòng truyền.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bộ phận tạo nguồn mô men chủ động cho ô tô là', o: ['động cơ.', 'hệ thống phanh.', 'khung vỏ.', 'hệ thống lái.'], a: 0, why: 'Động cơ tạo mô men chủ động.' },
        { t: 'mc', lv: 1, q: 'Li hợp, hộp số, trục các đăng thuộc', o: ['hệ thống treo.', 'hệ thống lái.', 'hệ thống truyền lực.', 'hệ thống làm mát.'], a: 2, why: 'Đó là các bộ phận của hệ thống truyền lực.' },
        { t: 'mc', lv: 2, q: 'Tác động tiêu cực của ô tô là', o: ['cơ giới hóa sản xuất.', 'vận chuyển hàng hóa nhanh.', 'tăng tiện nghi đi lại.', 'gây ô nhiễm môi trường và tai nạn giao thông.'], a: 3, why: 'Mặt trái: tai nạn, ô nhiễm, cạn tài nguyên.' },
        { t: 'mc', lv: 2, q: 'Bộ phận làm giá đỡ để lắp đặt các bộ phận khác và tạo khoang hành khách là', o: ['bánh đà.', 'khung vỏ.', 'bộ vi sai.', 'bàn đạp phanh.'], a: 1, why: 'Khung vỏ là giá đỡ chính.' },
        { t: 'mc', lv: 3, q: 'Xe bị xóc mạnh, rung lắc kéo dài khi qua ổ gà. Hệ thống cần kiểm tra trước tiên là', o: ['hệ thống đánh lửa.', 'hệ thống treo.', 'hệ thống nhiên liệu.', 'hệ thống khởi động.'], a: 1, why: 'Hệ thống treo có nhiệm vụ giảm va đập, dập tắt dao động.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về ô tô.', it: [
          ['Ô tô là phương tiện vận tải chính trên đường bộ.', 1, 'Đúng.'],
          ['Hệ thống lái điều khiển hướng chuyển động của xe.', 1, 'Đúng.'],
          ['Ngành công nghiệp ô tô ra đời vào đầu thế kỉ XXI.', 0, 'Sai. Ra đời từ cuối thế kỉ XIX.'],
          ['Hệ thống phanh gồm cơ cấu phanh và dẫn động điều khiển phanh.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 22, title: 'Hệ thống truyền lực',
      aim: 'Học xong bài này em cần: nêu cấu tạo hệ thống truyền lực; trình bày nhiệm vụ, cấu tạo, nguyên lí của li hợp, hộp số, truyền lực chính và vi sai; biết cách sử dụng, bảo dưỡng.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Sức mạnh động cơ đi một chặng đường: <b>li hợp</b> (đóng, ngắt) → <b>hộp số</b> (chọn mạnh hay nhanh, tiến hay lùi) → <b>trục các đăng</b> → <b>truyền lực chính, vi sai</b> → bánh xe.</div>

<h3>I. Cấu tạo chung</h3>
<figure class="fig"><svg viewBox="0 0 320 430" width="320" role="img" aria-label="Sơ đồ truyền mô men từ động cơ đến bánh xe chủ động">
<defs><marker id="arw-l22" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#2a0a14"/></marker></defs>
<g stroke="#2a0a14" stroke-width="3"><rect x="40" y="12" width="240" height="44" fill="#7a1633"/><rect x="40" y="84" width="240" height="44" fill="#fff3f7"/><rect x="40" y="156" width="240" height="44" fill="#ffe6ee"/><rect x="40" y="228" width="240" height="44" fill="#fff3f7"/><rect x="40" y="300" width="240" height="44" fill="#ffe6ee"/><rect x="40" y="372" width="240" height="44" fill="#ffd166"/></g>
<g stroke="#2a0a14" stroke-width="3"><line x1="160" y1="57" x2="160" y2="82" marker-end="url(#arw-l22)"/><line x1="160" y1="129" x2="160" y2="154" marker-end="url(#arw-l22)"/><line x1="160" y1="201" x2="160" y2="226" marker-end="url(#arw-l22)"/><line x1="160" y1="273" x2="160" y2="298" marker-end="url(#arw-l22)"/><line x1="160" y1="345" x2="160" y2="370" marker-end="url(#arw-l22)"/></g>
<g font-size="15" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="160" y="39" fill="#ffffff">Động cơ</text><text x="160" y="111">Li hợp</text><text x="160" y="183">Hộp số</text><text x="160" y="255">Trục các đăng</text><text x="160" y="327">Truyền lực chính, vi sai</text><text x="160" y="399">Bán trục, bánh xe chủ động</text></g>
</svg><figcaption>Dòng truyền mô men trên ô tô con cầu sau chủ động. Xe cầu trước, động cơ ngang: truyền lực chính và vi sai liền với hộp số, không cần trục các đăng dọc.</figcaption></figure>

<h3>II. Li hợp</h3>
<ul>
<li><b>Nhiệm vụ:</b> <b>ngắt tạm thời</b> dòng truyền mô men để dừng xe, chuyển số; <b>nối êm dịu</b>; bảo vệ động cơ và hệ truyền lực khi quá tải.</li>
<li><b>Phổ biến trên ô tô con:</b> li hợp <b>ma sát khô một đĩa, thường đóng</b>. Đĩa ma sát nằm giữa <b>bánh đà</b> và <b>đĩa ép</b>, quay cùng trục li hợp và trượt được dọc trục.</li>
<li><b>Hoạt động:</b> bình thường đĩa ma sát bị ép chặt → truyền mô men; đạp bàn đạp, dẫn động tách đĩa ép → ngắt. Đĩa ma sát mòn dần nên cần điều chỉnh hành trình bàn đạp; có thể có bộ trợ lực.</li>
</ul>

<h3>III. Hộp số</h3>
<ul>
<li><b>Nhiệm vụ:</b> <b>thay đổi tỉ số truyền</b> (mô men, vận tốc bánh xe); <b>ngắt lâu dài</b> dòng mô men (số mo); <b>đảo chiều</b> để lùi.</li>
<li><b>Hộp số thường ba trục:</b> sơ cấp, trung gian, thứ cấp; xe con phổ biến loại <b>hai trục</b>. Số lùi nhờ thêm <b>bánh răng trung gian số lùi</b> làm trục thứ cấp đổi chiều.</li>
<li><b>Hộp số tự động:</b> các bộ bánh răng thường xuyên ăn khớp, <b>bộ điều khiển điện tử</b> quyết định chuyển số, người lái chọn chế độ bằng cần số.</li>
</ul>

<h3>IV. Truyền lực chính và bộ vi sai</h3>
<ul>
<li><b>Truyền lực chính:</b> nhận mô men từ hộp số, <b>tăng mô men</b>, đổi phương quay nếu cần; gồm bánh răng chủ động và bị động.</li>
<li><b>Bộ vi sai</b> (phổ biến là bánh răng côn): chia mô men cho hai bánh chủ động và cho phép chúng <b>quay với vận tốc khác nhau</b>; khi vào đường vòng, bánh răng hành tinh tự quay quanh trục của nó.</li>
</ul>

<h3>V. Sử dụng, bảo dưỡng</h3>
<ul>
<li>Cắt li hợp <b>nhanh, dứt khoát</b>; khi khởi hành đóng li hợp <b>từ từ, êm dịu</b>.</li>
<li>Kiểm tra cần số ở vị trí trung gian trước khi nổ máy; chuyển số khi đã cắt li hợp; <b>chỉ vào số lùi khi xe dừng hẳn</b>.</li>
<li>Xe số tự động: dừng hẳn bằng phanh rồi mới đưa cần về <b>P</b>.</li>
<li>Kiểm tra hành trình bàn đạp li hợp, thay dầu, thay đĩa ma sát khi mòn; có tiếng ồn, khó vào số thì đưa đến xưởng.</li>
</ul>
<div class="key"><b class="lbl">Ghi nhớ</b>Li hợp: <b>ngắt tạm thời</b>. Hộp số: <b>đổi tỉ số, ngắt lâu dài, lùi</b>. Truyền lực chính: <b>tăng mô men</b>. Vi sai: <b>cho hai bánh quay khác tốc độ</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>"Ngắt <b>tạm thời</b>" là li hợp; "ngắt <b>lâu dài</b>" là hộp số (số mo). Vi sai không làm tăng tốc xe mà <b>chia mô men</b> và cho bánh quay khác tốc độ.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Tỉ số truyền tổng i = i<sub>h</sub> · i<sub>0</sub> (hộp số × truyền lực chính). Số thấp có i lớn: bánh xe quay chậm nhưng <b>mô men lớn</b> (leo dốc); số cao ngược lại. Ví dụ động cơ 3000 vòng/phút, i<sub>h</sub> = 3,5, i<sub>0</sub> = 4: bánh xe quay 3000 / 14 ≈ 214 vòng/phút.</div>
`,
      ex: [
        { q: 'Động cơ quay 2800 vòng/phút, đang ở số có i<sub>h</sub> = 2, truyền lực chính i<sub>0</sub> = 4, bánh xe bán kính 0,3 m. Tính số vòng quay bánh xe và vận tốc xe (km/h).',
          a: '<p>n<sub>bx</sub> = 2800 / (2 · 4) = <b>350 vòng/phút</b>. v = 2π · 0,3 · 350 / 60 ≈ 11 m/s ≈ <b>39,6 km/h</b>.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bộ phận có nhiệm vụ ngắt tạm thời dòng truyền mô men từ động cơ đến hộp số là', o: ['vi sai.', 'trục các đăng.', 'li hợp.', 'truyền lực chính.'], a: 2, why: 'Li hợp ngắt tạm thời để dừng xe, chuyển số.' },
        { t: 'mc', lv: 1, q: 'Bộ vi sai có nhiệm vụ', o: ['cho hai bánh xe chủ động quay với vận tốc khác nhau khi cần.', 'đốt cháy nhiên liệu.', 'phanh xe.', 'giảm chấn.'], a: 0, why: 'Vi sai phân phối mô men và cho hai bánh quay khác tốc độ.' },
        { t: 'mc', lv: 2, q: 'Muốn ô tô chạy lùi, bộ phận thực hiện đảo chiều mô men là', o: ['li hợp.', 'hộp số.', 'bánh đà.', 'hệ thống treo.'], a: 1, why: 'Hộp số đảo chiều nhờ bánh răng trung gian số lùi.' },
        { t: 'mc', lv: 2, q: 'Trong li hợp ma sát khô một đĩa, đĩa ma sát nằm giữa', o: ['hộp số và vi sai.', 'trục các đăng và bán trục.', 'má phanh và trống phanh.', 'bánh đà và đĩa ép.'], a: 3, why: 'Đĩa ma sát bị kẹp giữa bánh đà và đĩa ép.' },
        { t: 'mc', lv: 3, q: 'Hộp số i<sub>h</sub> = 3, truyền lực chính i<sub>0</sub> = 4, động cơ quay 2400 vòng/phút. Bánh xe chủ động quay', o: ['800 vòng/phút.', '200 vòng/phút.', '600 vòng/phút.', '28 800 vòng/phút.'], a: 1, why: 'n = 2400 / (3 · 4) = 200 vòng/phút.' },
        { t: 'tf', lv: 2, q: 'Xét việc sử dụng hệ thống truyền lực.', it: [
          ['Chỉ nên vào số lùi khi xe đã dừng hẳn.', 1, 'Đúng.'],
          ['Khi khởi hành nên đóng li hợp thật đột ngột.', 0, 'Sai. Đóng li hợp từ từ, êm dịu.'],
          ['Hộp số tự động do bộ điều khiển điện tử quyết định việc chuyển số.', 1, 'Đúng.'],
          ['Truyền lực chính thường nằm chung cụm với vi sai.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 23, title: 'Bánh xe và hệ thống treo',
      aim: 'Học xong bài này em cần: nêu cấu tạo bánh xe; trình bày nhiệm vụ, phân loại, cấu tạo, nguyên lí hệ thống treo; biết kiểm tra, bảo dưỡng lốp và hệ thống treo.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Bánh xe <b>chạm đất</b>; hệ thống treo là <b>lò xo và bộ giảm chấn</b> giữa bánh và thân xe, để ổ gà không "đánh" thẳng vào người ngồi.</div>

<h3>I. Bánh xe</h3>
<ul>
<li>Tiếp xúc mặt đường, đỡ trọng lượng và nhận phản lực. Gồm <b>vành, lốp, van khí</b>, có thể có săm.</li>
<li><b>Vành:</b> xe con thường bằng hợp kim nhôm liền khối với đĩa; xe tải, xe khách vành thép rời hàn với đĩa.</li>
<li><b>Lốp:</b> cao su nhiều lớp (lớp sợi mành, tanh lốp, hoa lốp); áp suất khí giữ lốp bám chặt vành.</li>
</ul>

<h3>II. Hệ thống treo</h3>
<p><b>Nhiệm vụ:</b> giảm va đập giữa bánh xe và mặt đường, giúp xe êm và an toàn.</p>
<div class="tbl narrow"><table>
<thead><tr><th>Loại</th><th>Thường dùng</th></tr></thead>
<tbody>
<tr><td><b>Treo độc lập</b></td><td>Ô tô con</td></tr>
<tr><td><b>Treo phụ thuộc</b></td><td>Ô tô tải</td></tr>
</tbody></table></div>
<div class="tbl"><table>
<thead><tr><th>Bộ phận</th><th>Nhiệm vụ</th><th>Gồm</th></tr></thead>
<tbody>
<tr><td><b>Đàn hồi</b></td><td>Nối đàn hồi bánh xe với thân xe, giảm va đập</td><td>Lò xo xoắn, nhíp lá, bóng khí nén</td></tr>
<tr><td><b>Giảm chấn</b></td><td>Tạo lực cản, <b>dập tắt nhanh dao động</b></td><td>Ống giảm chấn thủy lực</td></tr>
<tr><td><b>Liên kết</b></td><td>Truyền phản lực của đường lên thân xe, giữ bánh đúng vị trí</td><td>Thanh đòn, khớp nối; ở treo phụ thuộc nhíp lá thường kiêm vai trò này</td></tr>
</tbody></table></div>

<h3>III. Sử dụng, bảo dưỡng</h3>
<ul>
<li>Kiểm tra khớp nối; <b>thay giảm chấn khi chảy dầu</b>.</li>
<li>Giữ đúng <b>áp suất lốp</b>; lốp mòn nhiều thì thay đúng kích cỡ, chỉ số.</li>
<li><b>Đảo lốp</b> sau khoảng <b>10 000 km</b>: trước phải ↔ sau trái, trước trái ↔ sau phải.</li>
<li>Lốp mòn lệch một bên: kiểm tra, chỉnh <b>góc đặt bánh xe</b>.</li>
</ul>
<div class="key"><b class="lbl">Ghi nhớ</b>Treo = <b>đàn hồi + giảm chấn + liên kết</b>. Độc lập: xe con; phụ thuộc: xe tải. Đảo lốp khoảng 10 000 km.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Lò xo</b> giảm va đập; <b>giảm chấn</b> dập tắt dao động. Không có giảm chấn thì xe sẽ nhún kéo dài dù lò xo còn tốt.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Treo độc lập cho mỗi bánh chuyển động riêng nên <b>bám đường, êm hơn</b> nhưng cấu tạo phức tạp; treo phụ thuộc hai bánh nối bằng dầm cầu cứng, <b>chịu tải tốt, bền, đơn giản</b>. Câu hỏi chọn loại treo hãy nêu tải trọng, độ êm, chi phí.</div>
`,
      ex: [
        { q: 'Vì sao xe tải thường dùng treo phụ thuộc với nhíp lá?',
          a: '<p>Xe tải cần <b>chịu tải lớn, bền, đơn giản, rẻ, dễ sửa</b>; nhíp lá vừa là bộ phận đàn hồi vừa làm liên kết, ma sát giữa các lá còn góp phần giảm dao động.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bộ phận dập tắt nhanh dao động của bánh xe và thân xe là', o: ['lò xo xoắn.', 'bộ phận giảm chấn.', 'vành bánh xe.', 'van khí.'], a: 1, why: 'Giảm chấn tạo lực cản dập tắt dao động.' },
        { t: 'mc', lv: 1, q: 'Hệ thống treo độc lập thường dùng trên', o: ['ô tô tải nặng.', 'rơ moóc.', 'máy kéo nông nghiệp.', 'ô tô con.'], a: 3, why: 'Treo độc lập phổ biến trên ô tô con.' },
        { t: 'mc', lv: 2, q: 'Bộ phận đàn hồi của hệ thống treo KHÔNG phải là', o: ['lò xo xoắn.', 'nhíp lá.', 'đĩa phanh.', 'bóng khí nén.'], a: 2, why: 'Đĩa phanh thuộc cơ cấu phanh.' },
        { t: 'mc', lv: 2, q: 'Quãng đường khuyến nghị để đảo vị trí lốp là khoảng', o: ['10 000 km.', '100 km.', '200 000 km.', '500 km.'], a: 0, why: 'Đảo lốp sau mỗi khoảng 10 000 km để mòn đều.' },
        { t: 'mc', lv: 3, q: 'Lốp trước mòn nhiều ở mép ngoài, mép trong còn dày. Việc cần làm là', o: ['bơm lốp quá căng cho đều.', 'kiểm tra và điều chỉnh góc đặt bánh xe.', 'đổ thêm dầu phanh.', 'thay bu gi.'], a: 1, why: 'Mòn lệch một bên thường do góc đặt bánh xe sai.' },
        { t: 'tf', lv: 2, q: 'Xét bánh xe và hệ thống treo.', it: [
          ['Bánh xe gồm vành, lốp, van khí và có thể có săm.', 1, 'Đúng.'],
          ['Giảm chấn chảy dầu vẫn dùng tốt, không cần thay.', 0, 'Sai. Chảy dầu là dấu hiệu cần thay.'],
          ['Áp suất lốp cần được kiểm tra thường xuyên.', 1, 'Đúng.'],
          ['Nhíp lá trong treo phụ thuộc thường đảm nhận cả vai trò liên kết.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 24, title: 'Hệ thống lái',
      aim: 'Học xong bài này em cần: trình bày cấu tạo, nguyên lí của cơ cấu lái, dẫn động lái, trợ lực lái; nhận biết hiện tượng bất thường và việc bảo dưỡng.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Xoay vành lái một vòng, bánh trước chỉ xoay một góc nhỏ: <b>cơ cấu lái</b> giảm tốc để tay không phải gồng; <b>trợ lực</b> đỡ thêm sức.</div>

<h3>I. Cấu tạo và nguyên lí</h3>
<div class="tbl"><table>
<thead><tr><th>Bộ phận</th><th>Nhiệm vụ</th><th>Cấu tạo, hoạt động</th></tr></thead>
<tbody>
<tr><td><b>Cơ cấu lái</b></td><td>Tạo <b>tỉ số truyền chính</b> của hệ thống lái</td><td>Phổ biến trên xe con: <b>bánh răng – thanh răng</b>; quay vành lái, bánh răng quay đẩy thanh răng, thanh đòn xoay bánh dẫn hướng cùng chiều vành lái</td></tr>
<tr><td><b>Dẫn động lái</b></td><td>Truyền chuyển động từ vành lái đến cơ cấu lái và đến bánh dẫn hướng</td><td>Phía trước: vành lái, trục, <b>khớp các đăng</b>; phía sau: <b>thanh đòn, khớp cầu</b></td></tr>
<tr><td><b>Trợ lực lái</b></td><td>Giảm lực người lái phải tác dụng</td><td>Điện: dùng nhiều trên xe con; <b>thủy lực phổ biến nhất</b>: bơm trợ lực, cụm van phân phối, đường ống, pít tông trợ lực</td></tr>
</tbody></table></div>
<p><b>Trợ lực thủy lực:</b> đi thẳng, dầu tuần hoàn về bơm; quay vành lái, van phân phối dẫn dầu áp suất cao vào một phía pít tông trợ lực, cùng chiều với lực tay lái.</p>

<h3>II. Sử dụng, bảo dưỡng</h3>
<ul>
<li><b>Bất thường:</b> tay lái nặng; độ rơ vành lái lớn; xe không tự giữ hướng thẳng trên đường phẳng; đèn cảnh báo hệ thống lái sáng.</li>
<li><b>Bảo dưỡng:</b> kiểm tra, điều chỉnh độ rơ; kiểm tra mức dầu trợ lực và hoạt động trợ lực; kiểm tra, chỉnh các khớp nối.</li>
</ul>
<div class="key"><b class="lbl">Ghi nhớ</b>Ba phần: <b>cơ cấu lái – dẫn động lái – trợ lực lái</b>. Xe con phổ biến cơ cấu <b>bánh răng – thanh răng</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Trợ lực lái <b>không quyết định hướng</b>; nó chỉ giảm lực tay. Mất trợ lực xe vẫn lái được nhưng nặng.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Trợ lực lái điện (EPS) chỉ tiêu thụ năng lượng khi đánh lái nên <b>tiết kiệm nhiên liệu</b> hơn trợ lực thủy lực (bơm quay liên tục), lại cho phép các chức năng hỗ trợ giữ làn, tự đỗ xe.</div>
`,
      ex: [
        { q: 'Đang chạy trên đường phẳng, xe bị lệch dần sang phải dù giữ vành lái thẳng. Nêu hai nguyên nhân cần kiểm tra.',
          a: '<p>Góc đặt bánh xe sai hoặc áp suất lốp hai bên chênh lệch; ngoài ra khớp, thanh đòn lái bị rơ, cong.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Cơ cấu lái phổ biến trên ô tô con là', o: ['bánh vít – trục vít.', 'bánh răng – thanh răng.', 'đĩa – xích.', 'cam – con đội.'], a: 1, why: 'Xe con thường dùng cơ cấu bánh răng – thanh răng.' },
        { t: 'mc', lv: 1, q: 'Bộ phận giúp giảm lực người lái tác dụng lên vành lái là', o: ['hệ thống trợ lực lái.', 'bộ vi sai.', 'bộ phận giảm chấn.', 'li hợp.'], a: 0, why: 'Trợ lực lái giảm lực cần tác dụng.' },
        { t: 'mc', lv: 2, q: 'Bộ phận chính của trợ lực lái thủy lực gồm', o: ['bu gi, ắc quy.', 'đĩa phanh, má phanh.', 'trục cam, xu páp.', 'bơm trợ lực, cụm van phân phối, ống dẫn, pít tông trợ lực.'], a: 3, why: 'Đó là các bộ phận của trợ lực thủy lực.' },
        { t: 'mc', lv: 2, q: 'Hiện tượng nào cho thấy hệ thống lái cần kiểm tra?', o: ['Đèn pha sáng yếu.', 'Điều hòa không mát.', 'Độ rơ vành lái lớn bất thường.', 'Gạt mưa kêu.'], a: 2, why: 'Độ rơ lớn là dấu hiệu bất thường của hệ thống lái.' },
        { t: 'mc', lv: 3, q: 'Khi động cơ tắt (bơm trợ lực thủy lực ngừng), người lái sẽ thấy', o: ['không thể xoay vành lái được nữa.', 'vành lái nặng hơn nhiều.', 'vành lái nhẹ bẫng.', 'xe tự lái.'], a: 1, why: 'Mất trợ lực nên phải dùng lực lớn hơn, nhưng dẫn động cơ khí vẫn còn.' },
        { t: 'tf', lv: 2, q: 'Xét hệ thống lái.', it: [
          ['Cơ cấu lái tạo ra tỉ số truyền chính của hệ thống lái.', 1, 'Đúng.'],
          ['Dẫn động lái dùng khớp các đăng, thanh đòn, khớp cầu.', 1, 'Đúng.'],
          ['Bánh dẫn hướng quay ngược chiều với vành lái.', 0, 'Sai. Quay theo cùng chiều vành lái.'],
          ['Cần kiểm tra mức dầu trợ lực lái khi bảo dưỡng xe dùng trợ lực thủy lực.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 25, title: 'Hệ thống phanh và an toàn khi tham gia giao thông',
      aim: 'Học xong bài này em cần: trình bày cấu tạo, nguyên lí hệ thống phanh thủy lực và khí nén; biết kiểm tra, bảo dưỡng phanh; nêu các quy định, khuyến cáo an toàn khi dùng ô tô.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Phanh biến động năng của xe thành <b>nhiệt do ma sát</b> giữa phần quay (đĩa, trống) và phần đứng yên (má phanh). Xe con thường dùng <b>dầu</b> truyền lực, xe tải lớn dùng <b>khí nén</b>.</div>

<h3>I. Phanh thủy lực</h3>
<ul>
<li><b>Cấu tạo:</b> cơ cấu phanh (trước, sau) và dẫn động điều khiển (<b>xi lanh chính</b>, đường ống dầu).</li>
<li><b>Cơ cấu phanh:</b> tạo mô men phanh bằng ma sát giữa chi tiết <b>quay</b> (đĩa phanh, trống phanh) và chi tiết <b>cố định</b> (má phanh). Hai loại: <b>phanh đĩa</b> và <b>phanh tang trống</b>.</li>
<li><b>Hoạt động (phanh đĩa):</b> đạp bàn đạp → pít tông xi lanh chính đẩy dầu → xi lanh công tác đẩy pít tông ép má phanh vào đĩa. Xi lanh chính có <b>hai pít tông, hai khoang dầu</b> nối hai nhánh riêng → tăng an toàn.</li>
<li>Cơ cấu phanh đĩa <b>tự điều chỉnh khe hở</b> má – đĩa.</li>
</ul>

<h3>II. Phanh khí nén</h3>
<ul>
<li><b>Cấu tạo:</b> máy nén khí, đường ống, <b>bình chứa khí</b>, <b>van phân phối</b>, bàn đạp; cơ cấu phanh tang trống (trống phanh, hai guốc phanh, <b>cam ép</b>).</li>
<li><b>Hoạt động:</b> máy nén nạp khí vào bình; đạp phanh → van phân phối mở → khí vào bầu phanh làm quay cam ép → guốc phanh ép vào trống.</li>
<li>Loại này <b>không tự điều chỉnh khe hở</b>, phải kiểm tra, chỉnh khi bảo dưỡng.</li>
</ul>
<div class="tbl narrow"><table>
<thead><tr><th></th><th>Thủy lực</th><th>Khí nén</th></tr></thead>
<tbody>
<tr><td><b>Môi chất dẫn động</b></td><td>Dầu phanh</td><td>Khí nén</td></tr>
<tr><td><b>Nguồn lực</b></td><td>Chân người (thường có trợ lực)</td><td>Máy nén khí; người chỉ điều khiển van</td></tr>
<tr><td><b>Thường gặp</b></td><td>Xe con, xe tải nhỏ</td><td>Xe tải, xe khách lớn</td></tr>
</tbody></table></div>

<h3>III. Sử dụng, bảo dưỡng phanh</h3>
<ul>
<li>Trước khi đi: quan sát tín hiệu cảnh báo, thử phanh; bất thường thì khắc phục trước.</li>
<li>Đèn phanh cảnh báo sáng: kiểm tra lực bàn đạp, hiệu lực phanh; bàn đạp nhẹ bất thường hoặc phanh kém thì <b>dừng xe sửa ngay</b>.</li>
<li>Kiểm tra định kì mức dầu phanh và đèn phanh.</li>
</ul>

<h3>IV. An toàn khi tham gia giao thông</h3>
<ul>
<li><b>Quy định:</b> không lái xe khi có nồng độ cồn; thắt dây an toàn; đi đúng làn, chấp hành báo hiệu; xe chạy chậm hơn đi bên phải; đúng tốc độ, giữ khoảng cách; báo hiệu khi vượt; dừng đỗ đúng nơi.</li>
<li><b>Người trên xe:</b> ngồi đúng tư thế; quan sát trước, sau trước khi mở cửa.</li>
<li><b>Người lái:</b> kiểm tra xe, áp suất lốp; chỉnh ghế, gương, thắt đai; đường trơn đi chậm, tránh phanh gấp; không đánh lái gấp ở tốc độ cao; <b>xuống đèo dốc dài dùng số thấp</b>; đỗ xe kéo phanh đỗ.</li>
</ul>
<div class="key"><b class="lbl">Ghi nhớ</b>Phanh đĩa thủy lực <b>tự chỉnh khe hở</b>; phanh khí nén tang trống <b>không tự chỉnh</b>. Xuống dốc dài: <b>số thấp</b> để phanh bằng động cơ.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Đạp phanh liên tục khi xuống đèo dài làm phanh <b>quá nhiệt, mất hiệu lực</b>; phải dùng số thấp. Phanh khí nén: lực ép guốc đến từ <b>khí nén</b>, không phải trực tiếp từ chân.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Hệ thống <b>chống bó cứng phanh ABS</b> điều chỉnh áp suất dầu hàng chục lần mỗi giây để bánh không trượt, giữ khả năng lái khi phanh gấp. Quãng đường phanh tỉ lệ gần với <b>bình phương vận tốc</b>: tốc độ tăng gấp đôi, quãng phanh tăng khoảng bốn lần.</div>
`,
      ex: [
        { q: 'Vì sao xi lanh phanh chính có hai pít tông tạo hai khoang dầu?',
          a: '<p>Hai khoang cấp dầu cho hai nhánh phanh riêng: nếu một nhánh bị rò, <b>nhánh còn lại vẫn phanh được</b>, tăng độ tin cậy và an toàn.</p>' },
        { q: 'Xe chạy 40 km/h cần quãng phanh 10 m. Ước tính quãng phanh khi chạy 80 km/h (cùng điều kiện).',
          a: '<p>Quãng phanh tỉ lệ khoảng với v<sup>2</sup>: tăng gấp đôi tốc độ → gấp 4: <b>khoảng 40 m</b>.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Hai loại cơ cấu phanh thông dụng là', o: ['phanh đĩa và phanh tang trống.', 'phanh gió và phanh tay.', 'phanh cam và phanh xích.', 'phanh nước và phanh dầu.'], a: 0, why: 'Hai loại cơ cấu phanh: đĩa và tang trống.' },
        { t: 'mc', lv: 1, q: 'Trong phanh khí nén, bộ phận mở đường khí đến cơ cấu phanh khi đạp bàn đạp là', o: ['bơm dầu.', 'van hằng nhiệt.', 'van phân phối.', 'bộ vi sai.'], a: 2, why: 'Đạp phanh mở van phân phối cho khí nén tới bầu phanh.' },
        { t: 'mc', lv: 2, q: 'Cơ cấu phanh nào được thiết kế tự điều chỉnh khe hở giữa má phanh và đĩa?', o: ['Phanh khí nén tang trống.', 'Phanh đĩa thủy lực.', 'Phanh tay cơ khí kiểu cũ.', 'Phanh xích.'], a: 1, why: 'Phanh đĩa tự điều chỉnh khe hở.' },
        { t: 'mc', lv: 2, q: 'Khi xuống đèo dốc dài, người lái nên', o: ['tắt máy để tiết kiệm xăng.', 'đạp phanh liên tục suốt dốc.', 'về số mo cho xe trôi.', 'dùng số truyền thấp.'], a: 3, why: 'Số thấp tận dụng phanh bằng động cơ, tránh phanh quá nhiệt.' },
        { t: 'mc', lv: 3, q: 'Bàn đạp phanh bỗng nhẹ bẫng và đèn cảnh báo phanh sáng. Xử lí đúng là', o: ['chạy nhanh về nhà.', 'dừng xe an toàn và sửa chữa ngay.', 'tắt đèn cảnh báo rồi đi tiếp.', 'chỉ bơm thêm lốp.'], a: 1, why: 'Lực bàn đạp nhẹ bất thường là nguy cơ mất phanh.' },
        { t: 'tf', lv: 2, q: 'Xét an toàn khi tham gia giao thông bằng ô tô.', it: [
          ['Người ngồi trên ô tô cần thắt dây an toàn.', 1, 'Đúng.'],
          ['Được lái xe nếu chỉ uống một chút rượu bia.', 0, 'Sai. Không lái xe khi có nồng độ cồn.'],
          ['Phanh khí nén không tự điều chỉnh khe hở má – trống phanh.', 1, 'Đúng.'],
          ['Trên đường trơn nên đi chậm và tránh phanh gấp.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 0, title: 'Tổng ôn Công nghệ 11 · Cơ khí',
      aim: 'Hệ thống lại toàn bộ Công nghệ cơ khí 11: sơ đồ tư duy bảy chương, các con số và công thức cần nhớ, những cặp khái niệm dễ nhầm và câu hỏi tổng hợp.',
      html: `
<div class="tip"><b class="lbl">Cách dùng bài này</b>Xem sơ đồ tư duy, học bảng công thức và số liệu, đọc phần dễ nhầm rồi tự kiểm tra bằng câu hỏi tổng hợp.</div>

<h3>I. Sơ đồ tư duy cả sách</h3>
<div class="mind">
<div class="mind-c">Công nghệ 11 · Cơ khí<small>cơ khí chế tạo và cơ khí động lực</small></div>
<div class="node"><h5>Ch.1 · Cơ khí chế tạo (Bài 1–2)</h5><ul><li>Quy trình 5 bước: bản vẽ → phôi → gia công → xử lí bề mặt → lắp ráp</li><li>4 nhóm nghề: thiết kế, gia công, lắp ráp, bảo dưỡng</li></ul></div>
<div class="node"><h5>Ch.2 · Vật liệu (Bài 3–6)</h5><ul><li>Yêu cầu: sử dụng, công nghệ, kinh tế</li><li>Kim loại (gang, thép, màu) · phi kim (nhiệt dẻo, nhiệt rắn, cao su)</li><li>Mới: nano, composite, cơ tính biến thiên, nhớ hình</li></ul></div>
<div class="node"><h5>Ch.3 · Gia công (Bài 7–10)</h5><ul><li>Không phoi / có phoi; truyền thống / hiện đại</li><li>Đúc, hàn, khoan, tiện, phay</li><li>Lập quy trình: tìm hiểu chi tiết → phôi → trình tự</li></ul></div>
<div class="node"><h5>Ch.4 · Sản xuất (Bài 11–14)</h5><ul><li>5 giai đoạn: phôi → tạo hình → cơ tính, bề mặt → lắp → đóng gói</li><li>Robot; dây chuyền cứng, mềm; 4.0: IIoT, Big Data, AI</li><li>An toàn lao động, bảo vệ môi trường</li></ul></div>
<div class="node"><h5>Ch.5–6 · Động lực, động cơ (Bài 15–20)</h5><ul><li>Nguồn động lực → truyền lực → máy công tác</li><li>4 kì: nạp, nén, cháy – giãn nở, thải</li><li>2 cơ cấu + các hệ thống: bôi trơn, làm mát, nhiên liệu, khởi động, đánh lửa, khí thải</li></ul></div>
<div class="node"><h5>Ch.7 · Ô tô (Bài 21–25)</h5><ul><li>Truyền lực: li hợp, hộp số, các đăng, truyền lực chính, vi sai</li><li>Treo: đàn hồi, giảm chấn, liên kết</li><li>Lái: cơ cấu, dẫn động, trợ lực; phanh thủy lực, khí nén</li></ul></div>
</div>

<h3>II. Công thức và số liệu cần nhớ</h3>
<div class="tbl"><table>
<thead><tr><th>Nội dung</th><th>Công thức, số liệu</th><th class="c">Bài</th></tr></thead>
<tbody>
<tr><td><b>Gang – thép</b></td><td>Mốc carbon 2,14 % (gang lớn hơn, thép nhỏ hơn)</td><td class="c">4</td></tr>
<tr><td><b>Khối lượng riêng nhựa</b></td><td>Khoảng 0,9 – 2 g/cm<sup>3</sup></td><td class="c">5</td></tr>
<tr><td><b>Vận tốc cắt tiện</b></td><td>V<sub>c</sub> = πDn/1000 (m/phút)</td><td class="c">8</td></tr>
<tr><td><b>Thể tích</b></td><td>V<sub>a</sub> = V<sub>c</sub> + V<sub>s</sub>; V<sub>s</sub> = πD<sup>2</sup>S/4; S = 2R</td><td class="c">18</td></tr>
<tr><td><b>Tỉ số nén</b></td><td>ε = V<sub>a</sub>/V<sub>c</sub></td><td class="c">18</td></tr>
<tr><td><b>Công suất</b></td><td>N<sub>e</sub> ≈ M<sub>e</sub>n/9550 (kW); g<sub>e</sub> = G<sub>nl</sub>/N<sub>e</sub>; η<sub>e</sub> thường 15 – 50 %</td><td class="c">18</td></tr>
<tr><td><b>Chu trình</b></td><td>4 kì: 2 vòng trục khuỷu; 2 kì: 1 vòng; trục cam = 1/2 trục khuỷu</td><td class="c">18–19</td></tr>
<tr><td><b>Van hằng nhiệt</b></td><td>Dưới 80 °C không qua két; trên khoảng 95 °C qua két hoàn toàn</td><td class="c">20</td></tr>
<tr><td><b>Tỉ số truyền ô tô</b></td><td>n<sub>bx</sub> = n<sub>đc</sub> / (i<sub>h</sub> · i<sub>0</sub>)</td><td class="c">22</td></tr>
<tr><td><b>Đảo lốp</b></td><td>Khoảng 10 000 km</td><td class="c">23</td></tr>
</tbody></table></div>

<h3>III. Những cặp dễ nhầm</h3>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><ul>
<li><b>Quy trình chế tạo 5 bước</b> (Bài 1) khác <b>quá trình sản xuất 5 giai đoạn</b> (Bài 11).</li>
<li><b>Nhiệt dẻo</b> tái chế được; <b>nhiệt rắn</b> không.</li>
<li><b>Tiện</b>: phôi quay; <b>phay</b>: dao quay.</li>
<li><b>Diesel</b> nạp không khí, tự cháy; <b>xăng</b> cần bu gi.</li>
<li><b>Li hợp</b> ngắt tạm thời; <b>hộp số</b> ngắt lâu dài, đổi số, lùi.</li>
<li><b>Lò xo</b> giảm va đập; <b>giảm chấn</b> dập dao động.</li>
</ul></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Ba chuỗi nên thuộc: quy trình chế tạo; bốn kì động cơ; dòng truyền lực động cơ → li hợp → hộp số → các đăng → truyền lực chính, vi sai → bánh xe.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Đề tự luận hay nối nhiều chương: ví dụ "chế tạo trục khuỷu" cần chọn vật liệu (thép hợp kim, gang cầu), phương pháp phôi (rèn khuôn hoặc đúc), gia công (tiện, phay, khoan lỗ dầu), xử lí bề mặt (tôi cao tần cổ trục), kiểm tra, rồi lắp vào động cơ. Trả lời theo mạch <b>vật liệu → phôi → gia công → xử lí → kiểm tra → lắp</b>.</div>
`,
      ex: [
        { q: 'Động cơ 4 xi lanh, D = 75 mm, S = 88 mm, ε = 10. Tính V<sub>s</sub>, V<sub>c</sub> và thể tích công tác của động cơ.',
          a: '<p>V<sub>s</sub> = π · 7,5<sup>2</sup> · 8,8 / 4 ≈ <b>388,8 cm<sup>3</sup></b>. Từ ε = (V<sub>c</sub> + V<sub>s</sub>)/V<sub>c</sub> = 10 → V<sub>c</sub> = V<sub>s</sub>/9 ≈ <b>43,2 cm<sup>3</sup></b>. V<sub>đc</sub> = 4 V<sub>s</sub> ≈ <b>1555 cm<sup>3</sup></b>.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 2, q: 'Chi tiết dạng hộp phức tạp như thân động cơ thường được tạo phôi bằng', o: ['kéo sợi.', 'phay từ thanh nhỏ.', 'đúc.', 'cán nóng.'], a: 2, why: 'Đúc tạo được hình dạng phức tạp, khối lượng lớn.' },
        { t: 'mc', lv: 2, q: 'Dây chuyền sản xuất tự động phù hợp khi mẫu mã sản phẩm thay đổi thường xuyên là', o: ['dây chuyền mềm.', 'dây chuyền cứng.', 'sản xuất thủ công đơn chiếc.', 'dây chuyền cam cơ khí.'], a: 0, why: 'Dây chuyền mềm linh hoạt nhờ điều khiển số.' },
        { t: 'mc', lv: 3, q: 'Động cơ có S = 90 mm. Bán kính quay trục khuỷu là', o: ['90 mm.', '180 mm.', '30 mm.', '45 mm.'], a: 3, why: 'R = S/2 = 45 mm.' },
        { t: 'mc', lv: 3, q: 'Xi lanh có V<sub>s</sub> = 400 cm<sup>3</sup>, ε = 9. Thể tích buồng cháy bằng', o: ['40 cm<sup>3</sup>.', '50 cm<sup>3</sup>.', '45 cm<sup>3</sup>.', '3600 cm<sup>3</sup>.'], a: 1, why: 'ε = 1 + Vs/Vc → Vc = 400/8 = 50 cm3.' },
        { t: 'mc', lv: 2, q: 'Thứ tự đúng của dòng truyền mô men trên ô tô cầu sau chủ động là', o: ['động cơ → li hợp → hộp số → trục các đăng → truyền lực chính, vi sai → bánh xe.', 'động cơ → hộp số → li hợp → bánh xe.', 'li hợp → động cơ → vi sai → hộp số → bánh xe.', 'động cơ → vi sai → li hợp → trục các đăng → bánh xe.'], a: 0, why: 'Đúng trình tự: động cơ, li hợp, hộp số, các đăng, truyền lực chính và vi sai, bán trục, bánh xe.' },
        { t: 'mc', lv: 2, q: 'Vật liệu thích hợp làm cánh tuabin gió lớn, nhẹ, bền là', o: ['gang xám.', 'chì.', 'composite.', 'cao su non.'], a: 2, why: 'Composite nhẹ, bền, chống ăn mòn.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu tổng hợp Công nghệ 11 cơ khí.', it: [
          ['Rèn, dập, cán thuộc gia công không phoi.', 1, 'Đúng.'],
          ['Trong động cơ 4 kì, trục cam quay nhanh gấp đôi trục khuỷu.', 0, 'Sai. Trục cam quay bằng một nửa.'],
          ['Hệ thống treo độc lập thường dùng cho ô tô con.', 1, 'Đúng.'],
          ['Xử lí bề mặt là bước đầu tiên của quá trình sản xuất cơ khí.', 0, 'Sai. Bước đầu là chế tạo phôi.']
        ] }
      ]
    }
  ]
});
