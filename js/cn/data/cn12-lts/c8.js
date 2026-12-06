/* Công nghệ 12 · Lâm nghiệp – Thủy sản · Chương 8 Công nghệ nuôi thủy sản (Bài 19–22). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). Mật độ, cỡ thu hoạch ba giai đoạn tôm thẻ theo trang tóm tắt, cần đối chiếu SGK.
   Trang nguồn ghi độ mặn bãi ngao “15% đến 25%”, đúng đơn vị là phần nghìn (‰). Phần “Mở rộng cho HSG” bổ sung từ kiến thức chung. */
CN.chapter({
  book: 'cn12-lts', ch: 8, title: 'Công nghệ nuôi thủy sản',
  lead: 'Nuôi cá rô phi lồng, tôm thẻ chân trắng trong ao, ngao Bến Tre ngoài bãi triều; nuôi theo VietGAP; công nghệ RAS, Biofloc; bảo quản và chế biến sản phẩm.',
  lessons: [
    {
      no: 19, title: 'Công nghệ nuôi một số loài thủy sản phổ biến ở Việt Nam',
      aim: 'Học xong bài này em cần: trình bày kĩ thuật chuẩn bị, thả giống, chăm sóc, thu hoạch cá rô phi nuôi lồng, tôm thẻ chân trắng và ngao Bến Tre.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Ba “ngôi nhà” khác nhau: cá rô phi ở <b>lồng</b> trên sông, hồ; tôm thẻ ở <b>ao</b> qua ba giai đoạn; ngao nằm trong <b>bãi triều</b> và tự lọc thức ăn. Đối tượng nào cũng đi đủ bốn chặng: <b>chuẩn bị → thả giống → chăm sóc → thu hoạch</b>.</div>

<h3>I. Cá rô phi nuôi trong lồng</h3>
<figure class="fig"><svg viewBox="0 0 360 150" role="img" aria-label="Sơ đồ một ô lồng nuôi cá rô phi gồm phao nhựa nâng khung, lưới lửng phía mặt nước và lồng lưới hai lớp sâu 3 mét">
<rect x="4" y="36" width="178" height="110" fill="#ffe6ee"/>
<path d="M4 36 H182" stroke="#9b1c40" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
<g stroke="#2a0a14" stroke-width="2"><rect x="36" y="44" width="112" height="88" fill="none"/><rect x="22" y="26" width="30" height="20" rx="6" fill="#ffd166"/><rect x="132" y="26" width="30" height="20" rx="6" fill="#ffd166"/></g>
<path d="M36 64 H148" stroke="#9b1c40" stroke-width="2" stroke-dasharray="3 3" fill="none"/>
<g fill="#9b1c40"><ellipse cx="68" cy="88" rx="9" ry="5"/><path d="M76 88 L85 83 V93 Z"/><ellipse cx="108" cy="106" rx="9" ry="5"/><path d="M116 106 L125 101 V111 Z"/><ellipse cx="88" cy="120" rx="7" ry="4"/><path d="M94 120 L101 116 V124 Z"/></g>
<g stroke="#2a0a14" stroke-width="1.5" fill="none"><path d="M162 30 L190 19"/><path d="M149 54 H190"/><path d="M149 96 H190"/><path d="M149 128 H190"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14"><text x="194" y="22">phao: thùng nhựa ~200 L</text><text x="194" y="58">lưới lửng ~80 cm</text><text x="194" y="100">lồng lưới 2 lớp</text><text x="194" y="132">sâu 3 m</text></g>
</svg></figure>
<h4>1. Chuẩn bị lồng</h4>
<p>Đặt lồng ở vùng được quy hoạch trên sông, hồ chứa, hồ thuỷ điện; nước sạch, lưu thông; xa nơi tàu thuyền đi lại, neo đậu.</p>
<div class="tbl"><table>
<thead><tr><th>Yêu cầu</th><th>Trên sông</th><th>Trên hồ chứa</th></tr></thead>
<tbody>
<tr><td>Vị trí</td><td>Thoáng gió, mặt nước rộng, dòng chảy ổn định <b>0,2–0,3 m/s</b></td><td>Thoáng gió, cách bờ <b>trên 15 m</b>, tránh eo ngách rợp cây</td></tr>
<tr><td>Mỗi cụm</td><td>Dưới <b>40</b> ô lồng</td><td>Dưới <b>30</b> ô lồng</td></tr>
<tr><td>Cụm cách cụm</td><td><b>50–100 m</b></td><td><b>150–200 m</b></td></tr>
<tr><td>Diện tích</td><td>Tổng diện tích lồng dưới <b>0,2%</b> mặt sông</td><td></td></tr>
</tbody></table></div>
<p>Lồng khung ống thép không gỉ, <b>lưới 2 lớp</b> sâu 3 m, thêm lưới lửng sâu khoảng 80 cm phía mặt; cỡ <b>6 × 6 × 3 m (108 m³)</b> hoặc <b>9 × 6 × 3 m (162 m³)</b>; mỗi ô dùng 8–12 phao, neo bằng dây dù. Cụm lồng có chỗ ăn nghỉ cho công nhân, kho thức ăn và thuốc, phao cứu sinh.</p>

<h4>2. Chọn và thả giống</h4>
<ul>
<li>Cá khoẻ, đồng đều, màu sáng, phản ứng nhanh, không mang mầm bệnh.</li>
<li>Thả vào <b>tháng 3–4</b>, lúc sáng sớm hoặc chiều mát.</li>
<li>Tắm cá bằng <b>nước muối loãng 2% trong 5–10 phút</b>, thả từ từ cho cá quen nước.</li>
</ul>

<h4>3. Chăm sóc, quản lí</h4>
<div class="tbl"><table>
<thead><tr><th>Giai đoạn</th><th>Viên nổi</th><th>Lượng ăn mỗi ngày</th></tr></thead>
<tbody>
<tr><td>Mới thả</td><td>Protein <b>30–35%</b>, cỡ 1–2 mm</td><td>1–2 tháng đầu: <b>5–7%</b> khối lượng cá</td></tr>
<tr><td>Cá lớn</td><td>Protein <b>28–30%</b>, cỡ 3–4 mm</td><td>Các tháng sau: <b>3–5%</b> khối lượng cá</td></tr>
</tbody></table></div>
<ul>
<li>Cho ăn <b>2 lần/ngày</b>: 8–9 giờ và 15–16 giờ, bằng tay hoặc máy tự động.</li>
<li>Vệ sinh lưới <b>1 tuần/lần (mùa hè)</b>, <b>2 tuần/lần (mùa đông)</b>; vớt rác, xử lí cá chết đúng quy định.</li>
<li>Phòng bệnh là chính: treo túi vôi hoặc thuốc sát trùng tan chậm khi nước xấu; bổ sung vitamin C, vitamin tổng hợp, men tiêu hoá; định kì trộn thuốc diệt kí sinh trùng.</li>
<li>Khi có dịch: loại cá chết, cá bệnh nặng; gửi mẫu xét nghiệm; sát trùng lưới, dụng cụ, nước; chỉ dùng thuốc được phép.</li>
</ul>

<h4>4. Thu hoạch</h4>
<p>Sau <b>6–8 tháng</b>, cá đạt trên <b>1 kg/con</b>. Ngừng cho ăn <b>1–2 ngày</b> trước thu; kéo dồn cá nhẹ nhàng; không bán cá chưa hết thời gian ngừng thuốc; vận chuyển trong nước sạch, mát, đủ oxygen, nên tiêu thụ trong ngày.</p>

<h3>II. Tôm thẻ chân trắng nuôi trong ao: ba giai đoạn</h3>
<figure class="fig"><svg viewBox="0 0 360 146" role="img" aria-label="Ba giai đoạn nuôi tôm thẻ chân trắng, mật độ thưa dần và cỡ tôm lớn dần">
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="4" y="22" width="104" height="84"/><rect x="128" y="22" width="104" height="84"/><rect x="252" y="22" width="104" height="84"/></g>
<g fill="#9b1c40"><g><circle cx="16" cy="34" r="2.5"/><circle cx="32" cy="34" r="2.5"/><circle cx="48" cy="34" r="2.5"/><circle cx="64" cy="34" r="2.5"/><circle cx="80" cy="34" r="2.5"/><circle cx="96" cy="34" r="2.5"/><circle cx="16" cy="49" r="2.5"/><circle cx="32" cy="49" r="2.5"/><circle cx="48" cy="49" r="2.5"/><circle cx="64" cy="49" r="2.5"/><circle cx="80" cy="49" r="2.5"/><circle cx="96" cy="49" r="2.5"/><circle cx="16" cy="64" r="2.5"/><circle cx="32" cy="64" r="2.5"/><circle cx="48" cy="64" r="2.5"/><circle cx="64" cy="64" r="2.5"/><circle cx="80" cy="64" r="2.5"/><circle cx="96" cy="64" r="2.5"/><circle cx="16" cy="79" r="2.5"/><circle cx="32" cy="79" r="2.5"/><circle cx="48" cy="79" r="2.5"/><circle cx="64" cy="79" r="2.5"/><circle cx="80" cy="79" r="2.5"/><circle cx="96" cy="79" r="2.5"/><circle cx="16" cy="94" r="2.5"/><circle cx="32" cy="94" r="2.5"/><circle cx="48" cy="94" r="2.5"/><circle cx="64" cy="94" r="2.5"/><circle cx="80" cy="94" r="2.5"/><circle cx="96" cy="94" r="2.5"/></g>
<g><circle cx="142" cy="36" r="3.5"/><circle cx="166" cy="36" r="3.5"/><circle cx="190" cy="36" r="3.5"/><circle cx="214" cy="36" r="3.5"/><circle cx="142" cy="55" r="3.5"/><circle cx="166" cy="55" r="3.5"/><circle cx="190" cy="55" r="3.5"/><circle cx="214" cy="55" r="3.5"/><circle cx="142" cy="74" r="3.5"/><circle cx="166" cy="74" r="3.5"/><circle cx="190" cy="74" r="3.5"/><circle cx="214" cy="74" r="3.5"/><circle cx="142" cy="92" r="3.5"/><circle cx="166" cy="92" r="3.5"/><circle cx="190" cy="92" r="3.5"/><circle cx="214" cy="92" r="3.5"/></g>
<g><circle cx="272" cy="40" r="5.5"/><circle cx="304" cy="40" r="5.5"/><circle cx="336" cy="40" r="5.5"/><circle cx="272" cy="64" r="5.5"/><circle cx="304" cy="64" r="5.5"/><circle cx="336" cy="64" r="5.5"/><circle cx="272" cy="88" r="5.5"/><circle cx="304" cy="88" r="5.5"/><circle cx="336" cy="88" r="5.5"/></g></g>
<g stroke="#2a0a14" stroke-width="2" fill="#2a0a14"><path d="M110 64 H121" fill="none"/><path d="M119 59 L126 64 L119 69 Z"/><path d="M234 64 H245" fill="none"/><path d="M243 59 L250 64 L243 69 Z"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="56" y="15">Giai đoạn 1</text><text x="180" y="15">Giai đoạn 2</text><text x="304" y="15">Giai đoạn 3</text><text x="56" y="122">500–1 000/m²</text><text x="180" y="122">250–500/m²</text><text x="304" y="122">100–150/m²</text></g>
<g font-size="11" font-weight="800" fill="#9b1c40" text-anchor="middle"><text x="56" y="139">→ 800–1 000/kg</text><text x="180" y="139">→ 200/kg</text><text x="304" y="139">→ 30–50/kg</text></g>
</svg></figure>
<p>Chia vụ thành ba ao giúp tôm lớn nhanh, giảm rủi ro dịch bệnh và chi phí, tăng tỉ lệ sống, năng suất.</p>
<ul>
<li><b>Ao</b>: 3 ao, mỗi ao <b>1 000–2 000 m²</b>; ao giai đoạn 1, 2 nên có mái che mùa nóng. Ao đất phải cải tạo; ao lót bạt xịt rửa, khử trùng. Nước cấp phải lọc, khử trùng.</li>
<li><b>Giống</b>: dài <b>9–11 mm</b>, từ trại đủ điều kiện; thả sáng sớm hoặc chiều mát.</li>
<li><b>Chăm sóc</b>: thức ăn công nghiệp giàu protein, <b>4–6 lần/ngày</b>; xi phông hút chất thải, cấp bù nước; khoảng <b>4–5 ngày thay 20–30%</b> nước; dùng chế phẩm vi sinh.</li>
</ul>
<div class="tbl"><table>
<thead><tr><th>Giai đoạn</th><th>Thời gian</th><th>Cỡ tôm cuối giai đoạn</th></tr></thead>
<tbody>
<tr><td>1 (ương)</td><td>25–30 ngày</td><td>800–1 000 con/kg</td></tr>
<tr><td>2</td><td>25–30 ngày</td><td>khoảng 200 con/kg</td></tr>
<tr><td>3</td><td>khoảng 30 ngày</td><td><b>30–50 con/kg</b> (thương phẩm)</td></tr>
</tbody></table></div>
<p>Khi thu: xả khoảng <b>50% nước</b> rồi kéo lưới.</p>

<h3>III. Ngao Bến Tre nuôi ngoài bãi triều</h3>
<ul>
<li><b>Chọn bãi</b>: eo vịnh sóng gió nhỏ, triều lên xuống êm, thoáng, có nước ngọt đổ vào; đáy <b>cát bùn</b>; độ mặn <b>15–25‰</b>; thời gian phơi bãi <b>không quá 8 giờ/ngày</b>; không ô nhiễm.</li>
<li><b>Chuẩn bị</b>: dọn rác, làm tơi và san phẳng đáy, tạo rãnh thoát nước, quây lưới.</li>
<li><b>Thả giống</b>: ngao khoẻ, vỏ sáng bóng, không dập vỡ, đồng cỡ; thả <b>tháng 4–6</b> và <b>9–10</b>, khi bãi ngập khoảng 10 cm, rải đều.</li>
<li><b>Chăm sóc</b>: <b>không cho ăn</b>; san thưa định kì; kiểm tra lưới, loại địch hại, rác, ngao chết.</li>
<li><b>Thu hoạch</b>: sau <b>12–18 tháng</b>, cỡ <b>30–50 con/kg</b>; thu tỉa hoặc thu toàn bộ khi triều rút.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Rô phi lồng: <b>6–8 tháng, trên 1 kg</b>. Tôm thẻ ao: <b>3 giai đoạn</b>, mật độ <b>giảm dần</b>. Ngao: <b>không cho ăn</b>, thu sau <b>12–18 tháng</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Lượng thức ăn tính theo <b>% khối lượng đàn cá</b>, không theo số con. Cá lớn ăn <b>tỉ lệ thấp hơn</b> cá nhỏ.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Ngao là động vật <b>ăn lọc</b>: hút nước, giữ lại tảo và mùn bã hữu cơ. Vì vậy nuôi ngao gần như không đưa thêm chất thải vào môi trường, nhưng bãi nuôi phải sạch vì ngao cũng tích tụ chất độc trong nước.</div>
`,
      ex: [
        { q: 'Một lồng cá rô phi mới thả có 2 000 con, trung bình 50 g/con. Với mức ăn 6% khối lượng đàn, mỗi bữa cần bao nhiêu thức ăn?',
          a: '<p>Khối lượng đàn = 2 000 × 0,05 kg = 100 kg. Thức ăn một ngày = 6% × 100 = <b>6 kg</b>; chia 2 bữa, mỗi bữa <b>3 kg</b>.</p>' },
        { q: 'Ao tôm giai đoạn 3 rộng 1 500 m², thả 120 con/m², tỉ lệ sống 80%, thu cỡ 40 con/kg. Ước tính sản lượng.',
          a: '<p>Số tôm thả = 1 500 × 120 = 180 000 con. Số sống = 80% × 180 000 = 144 000 con. Sản lượng = 144 000 : 40 = <b>3 600 kg</b> (3,6 tấn).</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Đặt lồng cá rô phi trên sông, dòng chảy thích hợp khoảng', o: ['nước đứng hoàn toàn.', '0,2–0,3 m/s.', '2–3 m/s.', 'trên 5 m/s.'], a: 1, fix: 1, why: 'Đủ lưu thông mà cá không bị cuốn mệt.' },
        { t: 'mc', lv: 2, q: 'Trước khi thả cá rô phi giống vào lồng nên', o: ['tắm cá trong nước muối loãng 2% khoảng 5–10 phút.', 'phơi cá ngoài nắng khoảng 10 phút.', 'cho cá nhịn thở trong túi buộc kín.', 'ngâm cá trong nước vôi đặc.'], a: 0, why: 'Loại bớt mầm bệnh, kí sinh trùng.' },
        { t: 'mc', lv: 3, q: 'Lồng có 1 500 con cá rô phi, trung bình 400 g/con, ở tháng nuôi thứ 4. Lượng thức ăn mỗi ngày phù hợp là', o: ['2–4 kg.', '6–9 kg.', '18–30 kg.', '60–90 kg.'], a: 2, fix: 1, why: 'Đàn nặng 600 kg, mức 3–5% là 18–30 kg.' },
        { t: 'mc', lv: 1, q: 'Qua ba giai đoạn nuôi tôm thẻ chân trắng, mật độ thả', o: ['tăng dần.', 'giữ nguyên.', 'cao nhất ở giai đoạn 3.', 'giảm dần.'], a: 3, why: 'Tôm lớn cần nhiều không gian hơn.' },
        { t: 'mc', lv: 2, q: 'Bãi triều phù hợp để nuôi ngao Bến Tre có', o: ['đáy đá, sóng lớn, độ mặn 35‰.', 'đáy cát bùn, độ mặn 15–25‰, phơi bãi không quá 8 giờ/ngày.', 'nước tù đọng, đáy bùn thối.', 'nước ngọt hoàn toàn, phơi bãi 20 giờ/ngày.'], a: 1, why: 'Đáy cát bùn để ngao vùi mình.' },
        { t: 'mc', lv: 3, q: 'Nuôi ngao ngoài bãi triều không cần cho ăn vì', o: ['ngao không cần dinh dưỡng.', 'ngao tự quang hợp.', 'ngao ăn lọc tảo, mùn bã hữu cơ có sẵn trong nước triều.', 'thức ăn cả vụ đã được trộn sẵn vào cát.'], a: 2, why: 'Nước triều liên tục mang thức ăn đến.' },
        { t: 'tf', lv: 2, q: 'Xét kĩ thuật nuôi cá rô phi lồng và tôm thẻ chân trắng.', it: [
          ['Lồng trên hồ chứa nên cách bờ trên 15 m.', 1, 'Đúng.'],
          ['Mùa hè nên vệ sinh lưới lồng mỗi tuần một lần.', 1, 'Đúng.'],
          ['Cá còn trong thời gian ngừng thuốc vẫn bán được nếu trông khoẻ.', 0, 'Sai. Phải đủ thời gian quy định.'],
          ['Chia ba giai đoạn nuôi tôm làm rủi ro dịch bệnh tăng lên.', 0, 'Sai. Giúp giảm rủi ro.']
        ] }
      ]
    },
    {
      no: 20, title: 'Nuôi thủy sản theo tiêu chuẩn VietGAP',
      aim: 'Học xong bài này em cần: nêu khái niệm, lợi ích của VietGAP trong nuôi thủy sản và các bước của quy trình.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>VietGAP giống một <b>“hộ chiếu” cho con cá, con tôm</b>: nuôi ở đâu, ăn gì, dùng thuốc gì đều được <b>ghi lại</b>, người mua truy ngược được.</div>

<h3>I. Khái niệm, lợi ích</h3>
<p><b>VietGAP trong nuôi trồng thủy sản</b> là quy phạm thực hành nhằm bảo đảm <b>an toàn thực phẩm</b>, giảm <b>dịch bệnh</b>, giảm <b>ô nhiễm môi trường</b>, bảo đảm <b>trách nhiệm xã hội</b>, <b>truy xuất nguồn gốc</b>, hướng tới phát triển bền vững.</p>
<div class="tbl"><table>
<thead><tr><th>Đối tượng</th><th>Lợi ích</th></tr></thead>
<tbody>
<tr><td><b>Cơ sở nuôi</b></td><td>Giảm chi phí, chất lượng ổn định, quan hệ tốt với người lao động và cộng đồng</td></tr>
<tr><td><b>Người tiêu dùng, xã hội</b></td><td>Biết rõ nguồn gốc, có cơ sở chọn thực phẩm an toàn</td></tr>
<tr><td><b>Người lao động</b></td><td>Làm việc an toàn, vệ sinh; được đào tạo, nâng cao tay nghề</td></tr>
<tr><td><b>Cơ sở chế biến</b></td><td>Nguyên liệu bảo đảm, giảm chi phí kiểm tra, dễ xuất khẩu</td></tr>
</tbody></table></div>

<h3>II. Quy trình</h3>
<figure class="fig"><svg viewBox="0 0 360 104" role="img" aria-label="Bảy bước nuôi thủy sản theo VietGAP: chuẩn bị nơi nuôi, chọn thả giống, quản lí chăm sóc, thu hoạch, xử lí chất thải, hồ sơ truy xuất, kiểm tra nội bộ">
<g stroke="#2a0a14" stroke-width="2"><rect x="2" y="4" width="80" height="42" fill="#ffe6ee"/><rect x="94" y="4" width="80" height="42" fill="#ffe6ee"/><rect x="186" y="4" width="80" height="42" fill="#ffe6ee"/><rect x="278" y="4" width="80" height="42" fill="#ffe6ee"/><rect x="278" y="60" width="80" height="42" fill="#ffd166"/><rect x="186" y="60" width="80" height="42" fill="#ffd166"/><rect x="94" y="60" width="80" height="42" fill="#ffd166"/></g>
<g stroke="#9b1c40" stroke-width="2" fill="none"><path d="M82 25 H90"/><path d="M174 25 H182"/><path d="M266 25 H274"/><path d="M318 46 V56"/><path d="M278 81 H270"/><path d="M186 81 H178"/></g>
<g fill="#9b1c40"><path d="M87 21 L94 25 L87 29 Z"/><path d="M179 21 L186 25 L179 29 Z"/><path d="M271 21 L278 25 L271 29 Z"/><path d="M314 53 L318 60 L322 53 Z"/><path d="M273 77 L266 81 L273 85 Z"/><path d="M181 77 L174 81 L181 85 Z"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="42" y="22">1. Chuẩn bị</text><text x="42" y="38">nơi nuôi</text><text x="134" y="22">2. Chọn,</text><text x="134" y="38">thả giống</text><text x="226" y="22">3. Quản lí,</text><text x="226" y="38">chăm sóc</text><text x="318" y="22">4. Thu</text><text x="318" y="38">hoạch</text><text x="318" y="78">5. Xử lí</text><text x="318" y="94">chất thải</text><text x="226" y="78">6. Hồ sơ,</text><text x="226" y="94">truy xuất</text><text x="134" y="78">7. Kiểm tra</text><text x="134" y="94">nội bộ</text></g>
</svg></figure>
<ul>
<li><b>Chuẩn bị nơi nuôi</b>: địa điểm trong quy hoạch, không có nguy cơ mất an toàn; nạo vét bùn, phát quang bờ, bón vôi, phơi đáy; cấp nước sạch qua lưới lọc; chuẩn bị dụng cụ; <b>nhận diện, phòng ngừa mối nguy</b> (thực phẩm, môi trường, lao động).</li>
<li><b>Giống</b>: nguồn gốc rõ ràng, đạt chất lượng; vận chuyển nhẹ nhàng; <b>khử trùng</b> trước khi thả; đúng mật độ, mùa vụ.</li>
<li><b>Thức ăn</b>: rõ nguồn gốc, bao gói đúng, không mốc, không quá hạn; <b>không dùng hormone, chất kích thích tăng trưởng</b>; cho ăn sáng sớm hoặc chiều mát.</li>
<li><b>Môi trường</b>: theo dõi thường xuyên, dùng chế phẩm sinh học, quạt nước tăng oxygen.</li>
<li><b>Dịch bệnh</b>: lập kế hoạch, phòng tổng hợp, trị đúng quy trình, <b>ghi hồ sơ</b> bệnh và thuốc đã dùng.</li>
<li><b>Thu hoạch</b> bằng phương tiện chuyên dụng, ghi số lượng, ngày giờ, nơi đi và nơi đến.</li>
<li><b>Chất thải</b> được thu gom, phân loại, xử lí đúng quy định và có ghi chép.</li>
<li><b>Kiểm tra nội bộ</b> ít nhất <b>1 lần mỗi năm</b>.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>VietGAP = <b>an toàn thực phẩm + dịch bệnh + môi trường + trách nhiệm xã hội + truy xuất nguồn gốc</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>VietGAP <b>không cấm mọi loại thuốc</b>: được dùng thuốc cho phép, đúng quy trình và phải ghi chép. Cái bị cấm là hormone, chất kích thích tăng trưởng và hoá chất ngoài danh mục.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Truy xuất nguồn gốc nối được lô sản phẩm → ao nuôi → lô giống, thức ăn, thuốc. Khi phát hiện tồn dư kháng sinh, cơ sở khoanh đúng lô có vấn đề thay vì huỷ cả vùng.</div>
`,
      ex: [
        { q: 'Một hộ nuôi cá tra muốn đạt VietGAP cần ghi những gì vào sổ nhật kí?',
          a: '<p>Nguồn gốc giống, ngày thả, mật độ; nguồn gốc, lượng thức ăn; thuốc, hoá chất (loại, nguồn gốc, cách dùng); biến động môi trường, dịch bệnh; số lượng, ngày giờ, nơi chuyển đi khi thu hoạch; việc thu gom, xử lí chất thải.</p>' },
        { q: 'Vì sao VietGAP quan tâm cả đến người lao động?',
          a: '<p>Đó là phần <b>trách nhiệm xã hội</b>: người lao động được làm việc an toàn, vệ sinh, được đào tạo. Họ làm đúng quy trình thì sản phẩm mới an toàn và ổn định.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'VietGAP trong nuôi trồng thủy sản là', o: ['một loại thức ăn công nghiệp.', 'một giống cá mới chọn tạo.', 'một loại thuốc trị bệnh.', 'quy phạm thực hành nuôi bảo đảm an toàn thực phẩm, môi trường, xã hội và truy xuất nguồn gốc.'], a: 3, why: 'Là bộ quy phạm thực hành.' },
        { t: 'mc', lv: 1, q: 'Bước đầu tiên của quy trình nuôi theo VietGAP là', o: ['chuẩn bị nơi nuôi.', 'thu hoạch.', 'kiểm tra nội bộ.', 'xử lí chất thải.'], a: 0, why: 'Chọn địa điểm, cải tạo, cấp nước.' },
        { t: 'mc', lv: 2, q: 'Về thức ăn, yêu cầu đúng theo VietGAP là', o: ['dùng thức ăn quá hạn nếu giá rẻ.', 'trộn hormone để cá lớn nhanh.', 'không dùng hormone, chất kích thích tăng trưởng.', 'cho ăn đúng giữa trưa nắng.'], a: 2, why: 'Bảo đảm an toàn thực phẩm.' },
        { t: 'mc', lv: 2, q: 'Kiểm tra nội bộ trong nuôi theo VietGAP được thực hiện', o: ['khi nào có dịch mới làm.', 'ít nhất 1 lần mỗi năm.', '5 năm một lần.', 'không bắt buộc.'], a: 1, why: 'Để tự phát hiện, sửa lỗi.' },
        { t: 'mc', lv: 2, q: 'Lợi ích của VietGAP đối với cơ sở chế biến thủy sản là', o: ['không cần kiểm tra nguyên liệu nữa.', 'nguyên liệu bảo đảm, giảm chi phí kiểm tra, dễ xuất khẩu.', 'được dùng nguyên liệu không rõ nguồn gốc.', 'không phải trả tiền nguyên liệu.'], a: 1, why: 'Nguyên liệu đã được kiểm soát từ ao.' },
        { t: 'mc', lv: 3, q: 'Một lô tôm bị phát hiện tồn dư kháng sinh. Nhờ yêu cầu nào của VietGAP có thể tìm ra ao nuôi và thuốc đã dùng?', o: ['Quạt nước tăng oxygen.', 'Cho ăn vào chiều mát.', 'Ghi chép, lưu hồ sơ, truy xuất nguồn gốc.', 'Phát quang bờ ao.'], a: 2, why: 'Sổ nhật kí nối sản phẩm với quá trình nuôi.' },
        { t: 'tf', lv: 1, q: 'Xét quy trình nuôi thủy sản theo VietGAP.', it: [
          ['Con giống cần có nguồn gốc rõ ràng và được khử trùng trước khi thả.', 1, 'Đúng.'],
          ['Chất thải từ ao nuôi được xả thẳng ra kênh.', 0, 'Sai. Phải thu gom, xử lí.'],
          ['Cần nhận diện, phòng ngừa mối nguy về an toàn thực phẩm, môi trường, lao động.', 1, 'Đúng.'],
          ['VietGAP chỉ có lợi cho người nuôi, không liên quan người tiêu dùng.', 0, 'Sai. Người tiêu dùng biết rõ nguồn gốc.']
        ] }
      ]
    },
    {
      no: 21, title: 'Một số ứng dụng công nghệ cao trong nuôi thủy sản',
      aim: 'Học xong bài này em cần: mô tả công nghệ nuôi tuần hoàn (RAS) và Biofloc, nêu ưu, nhược điểm và đối tượng áp dụng.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Cả hai đều tìm cách <b>nuôi mà ít phải thay nước</b>. RAS đưa nước ra một <b>dây chuyền lọc</b> rồi trả về; Biofloc nuôi sẵn một “đội vi sinh” <b>ngay trong bể</b>.</div>

<h3>I. Công nghệ nuôi tuần hoàn (RAS)</h3>
<p><b>RAS</b> là công nghệ nuôi <b>tái sử dụng nguồn nước</b> sau khi lọc và xử lí.</p>
<figure class="fig"><svg viewBox="0 0 360 112" role="img" aria-label="Vòng tuần hoàn nước trong hệ RAS: bể nuôi, lọc cơ học bằng trống lọc, bể chứa, lọc sinh học có vi khuẩn, bể nước sạch rồi quay về bể nuôi">
<g stroke="#2a0a14" stroke-width="2"><rect x="2" y="4" width="104" height="42" fill="#9b1c40"/><rect x="128" y="4" width="104" height="42" fill="#ffe6ee"/><rect x="254" y="4" width="104" height="42" fill="#ffe6ee"/><rect x="254" y="66" width="104" height="42" fill="#ffd166"/><rect x="128" y="66" width="104" height="42" fill="#ffe6ee"/></g>
<g stroke="#9b1c40" stroke-width="2" fill="none"><path d="M106 25 H122"/><path d="M232 25 H248"/><path d="M306 46 V60"/><path d="M254 87 H238"/><path d="M128 87 H54 V52"/></g>
<g fill="#9b1c40"><path d="M120 21 L128 25 L120 29 Z"/><path d="M246 21 L254 25 L246 29 Z"/><path d="M302 58 L306 66 L310 58 Z"/><path d="M240 83 L232 87 L240 91 Z"/><path d="M50 54 L54 46 L58 54 Z"/></g>
<text x="54" y="29" font-size="12" font-weight="800" fill="#fff" text-anchor="middle">1. Bể nuôi</text>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="180" y="22">2. Lọc cơ học</text><text x="180" y="38">trống lọc</text><text x="306" y="22">3. Bể chứa</text><text x="306" y="38">chất hoà tan</text><text x="306" y="84">4. Lọc sinh học</text><text x="306" y="100">có vi khuẩn</text><text x="180" y="84">5. Bể chứa</text><text x="180" y="100">nước sạch</text></g>
</svg></figure>
<div class="tbl narrow"><table>
<thead><tr><th>Ưu điểm</th><th>Hạn chế</th></tr></thead>
<tbody>
<tr><td>Năng suất cao, tiết kiệm nước</td><td>Đầu tư ban đầu cao</td></tr>
<tr><td>An toàn sinh học, hạn chế mầm bệnh xâm nhập</td><td>Tốn điện khi vận hành</td></tr>
<tr><td>Hạn chế ô nhiễm môi trường</td><td>Cần người có trình độ</td></tr>
<tr><td>Kiểm soát được an toàn thực phẩm</td><td>Chỉ hợp loài giá trị kinh tế cao</td></tr>
</tbody></table></div>
<p>Áp dụng cho cá chình, cá hồi, cá tầm, tôm hùm…; nơi <b>khan hiếm nước sạch</b>, <b>hạn chế diện tích</b>.</p>

<h3>II. Công nghệ Biofloc</h3>
<p><b>Biofloc</b> dùng tập hợp <b>vi khuẩn, tảo, động vật nguyên sinh…</b> kết thành <b>hạt lơ lửng</b> trong nước để cải thiện chất lượng nước, xử lí chất thải và ngăn dịch bệnh trong nuôi <b>thâm canh</b>.</p>
<ul>
<li><b>Ưu điểm</b>: ngăn mầm bệnh theo nước vào (ít thay nước), an toàn sinh học, dùng nước hiệu quả, <b>giảm hệ số chuyển đổi thức ăn</b>, tăng năng suất, lợi nhuận.</li>
<li><b>Nhược điểm</b>: đầu tư lớn; <b>sục khí liên tục</b> nên cần điện ổn định, tốn năng lượng; người nuôi phải được đào tạo.</li>
<li><b>Đã áp dụng thành công</b>: <b>tôm thẻ chân trắng</b>, <b>cá rô phi</b>.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b><b>RAS</b>: lọc <b>cơ học → sinh học</b> rồi quay về bể. <b>Biofloc</b>: hạt vi sinh <b>lơ lửng trong bể</b>, sục khí không ngừng.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Lọc <b>cơ học</b> giữ chất thải <b>rắn</b>; amonia, nitrite <b>hoà tan</b> phải nhờ vi khuẩn ở <b>lọc sinh học</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Người nuôi Biofloc thường bổ sung <b>nguồn carbon</b> (rỉ đường, tinh bột) để vi khuẩn dị dưỡng hấp thu amonia, tạo sinh khối giàu protein; tôm, cá ăn lại hạt floc nên giảm lượng thức ăn phải mua.</div>
`,
      ex: [
        { q: 'Vì sao RAS thường chỉ áp dụng cho những loài giá trị kinh tế cao?',
          a: '<p>RAS tốn vốn đầu tư (bể, thiết bị lọc), điện vận hành và nhân lực trình độ cao. Chỉ sản phẩm giá cao (cá hồi, cá tầm, tôm hùm…) mới đủ bù chi phí và có lãi.</p>' },
        { q: 'Vì sao hệ Biofloc mất điện vài giờ có thể làm tôm, cá chết hàng loạt?',
          a: '<p>Mật độ nuôi cao, lại thêm khối vi sinh vật trong floc cùng hô hấp. Ngừng sục khí, oxygen tụt rất nhanh, floc lắng xuống đáy phân huỷ yếm khí sinh khí độc. Vì vậy cần nguồn điện dự phòng.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'RAS là công nghệ nuôi', o: ['thay toàn bộ nước mỗi giờ.', 'ngoài bãi triều không cần thức ăn.', 'tái sử dụng nguồn nước sau khi lọc, xử lí.', 'chỉ dùng nước mưa.'], a: 2, why: 'Nước đi vòng tuần hoàn.' },
        { t: 'mc', lv: 2, q: 'Trong hệ RAS, nước rời bể nuôi trước hết đi qua', o: ['bộ phận lọc cơ học (trống lọc).', 'bộ phận lọc sinh học.', 'bể chứa nước sạch.', 'ao phơi nắng.'], a: 0, why: 'Giữ lại chất thải rắn trước.' },
        { t: 'mc', lv: 2, q: 'Bộ phận dùng giá thể mang vi khuẩn để xử lí chất độc hoà tan là', o: ['trống lọc.', 'bể nuôi.', 'máy cho ăn.', 'bể lọc sinh học.'], a: 3, why: 'Vi khuẩn chuyển amonia thành dạng ít độc.' },
        { t: 'mc', lv: 1, q: 'Công nghệ Biofloc dựa trên', o: ['đèn chiếu sáng ban đêm.', 'tập hợp vi khuẩn, tảo, động vật nguyên sinh kết thành hạt lơ lửng.', 'lớp cát lót đáy ao.', 'lưới che nắng.'], a: 1, why: 'Hạt floc vừa làm sạch nước vừa làm thức ăn.' },
        { t: 'mc', lv: 2, q: 'Hạn chế chung của RAS và Biofloc là', o: ['không kiểm soát được mầm bệnh.', 'tốn rất nhiều nước.', 'đầu tư lớn, tốn điện, đòi hỏi trình độ kĩ thuật.', 'năng suất thấp hơn quảng canh.'], a: 2, why: 'Công nghệ cao, chi phí cao.' },
        { t: 'mc', lv: 3, q: 'Ở nơi khan hiếm nước sạch, muốn nuôi cá tầm, phương án hợp lí là', o: ['nuôi quảng canh trong ruộng.', 'nuôi lồng nơi sông đang lũ.', 'nuôi ở bãi triều như ngao.', 'nuôi bằng công nghệ RAS.'], a: 3, why: 'Tiết kiệm nước, kiểm soát được môi trường.' },
        { t: 'tf', lv: 2, q: 'Xét công nghệ cao trong nuôi thủy sản.', it: [
          ['Biofloc giúp cải thiện hệ số chuyển đổi thức ăn.', 1, 'Đúng.'],
          ['Trong hệ Biofloc có thể tắt sục khí suốt đêm.', 0, 'Sai. Phải sục khí liên tục.'],
          ['RAS hạn chế ô nhiễm môi trường và mầm bệnh xâm nhập.', 1, 'Đúng.'],
          ['RAS rẻ nên hợp để nuôi mọi loài giá trị thấp.', 0, 'Sai. Chi phí cao, chỉ hợp loài giá trị cao.']
        ] }
      ]
    },
    {
      no: 22, title: 'Bảo quản và chế biến sản phẩm thủy sản',
      aim: 'Học xong bài này em cần: trình bày các phương pháp bảo quản, chế biến sản phẩm thủy sản và một số ứng dụng công nghệ cao.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Tôm cá hỏng nhanh vì <b>enzyme</b> và <b>vi sinh vật</b>. Bảo quản là <b>kìm</b> chúng lại (lạnh, khô, mặn); chế biến là biến nguyên liệu thành <b>món mới</b> để được lâu, đáng giá hơn.</div>

<h3>I. Bảo quản</h3>
<div class="tbl"><table>
<thead><tr><th>Phương pháp</th><th>Nguyên lí, cách làm</th><th>Điều kiện, thời gian</th></tr></thead>
<tbody>
<tr><td><b>Bảo quản lạnh</b></td><td>Nhiệt độ thấp ức chế enzyme, vi sinh vật; ướp đá, tủ lạnh, kho lạnh</td><td>Dưới <b>4 °C</b>; vài ngày đến vài tháng</td></tr>
<tr><td><b>Làm khô</b></td><td>Phơi nắng hoặc sấy tới độ khô thích hợp, đóng túi kín, hút chân không</td><td>Nhiệt độ thường hoặc tủ lạnh; <b>6 tháng – 1 năm</b></td></tr>
<tr><td><b>Ướp muối</b></td><td>Chênh lệch nồng độ muối ức chế vi sinh vật; ướp muối khô hoặc ngâm nước muối (cá, tôm)</td><td>Nhiệt độ thường hoặc tủ lạnh</td></tr>
</tbody></table></div>

<h4>Công nghệ cao</h4>
<ul>
<li><b>Nano UFB</b> (cá ngừ đại dương): tạo <b>bóng khí nitrogen cỡ nano</b> đẩy oxygen hoà tan ra khỏi nước → hạn chế vi khuẩn hiếu khí và oxy hoá → cá tươi lâu, không hao khối lượng. Quy trình: tạo nước biển lạnh tuần hoàn → chạy thiết bị tạo bọt nitrogen nano → khai thác cá → sơ chế → bảo quản → bốc dỡ.</li>
<li><b>Hầm tàu bằng polyurethane (PU)</b>: cách nhiệt tốt, bám dính cao, nhẹ, ít thấm nước, đàn hồi, <b>không mối nối</b>, dễ thi công; giữ hải sản khoảng <b>20 ngày</b>, tàu đi được ngư trường xa.</li>
</ul>

<h3>II. Chế biến</h3>
<div class="tbl"><table>
<thead><tr><th>Sản phẩm</th><th>Các bước chính</th></tr></thead>
<tbody>
<tr><td><b>Nước mắm truyền thống</b></td><td>Chuẩn bị nguyên liệu → <b>ủ chượp</b> → rút và lọc mắm → đóng chai</td></tr>
<tr><td><b>Tôm chua</b></td><td>Chuẩn bị, sơ chế → chuẩn bị gia vị → ngâm tôm cùng gia vị</td></tr>
<tr><td><b>Cá phi lê đông lạnh</b></td><td>Chọn, sơ chế → phi lê → rửa, sửa miếng → phân loại, phân cỡ → <b>cấp đông</b> → bao gói, đóng thùng → bảo quản</td></tr>
<tr><td><b>Surimi từ mực đại dương</b> (công nghệ sinh học)</td><td>Mực nguyên con → sơ chế → xử lí → tách nước → <b>tạo gel</b> → surimi → cấp đông</td></tr>
</tbody></table></div>
<p><b>Cá phi lê</b> là phần thịt cắt dọc một bên thân, song song xương sống, từ ngực đến đuôi.</p>

<h4>Thủy sản đóng hộp</h4>
<p>Sản phẩm đã xử lí, đóng trong <b>hộp kín</b> và <b>thanh trùng</b> để diệt hoặc kìm hãm vi sinh vật có thể làm hỏng hay gây độc.</p>
<figure class="fig"><svg viewBox="0 0 360 138" role="img" aria-label="Chín bước chế biến thủy sản đóng hộp, nổi bật bước bài khí ghép mí và thanh trùng">
<g stroke="#2a0a14" stroke-width="2" fill="#ffe6ee"><rect x="2" y="2" width="104" height="38"/><rect x="128" y="2" width="104" height="38"/><rect x="254" y="2" width="104" height="38"/><rect x="254" y="50" width="104" height="38"/><rect x="128" y="50" width="104" height="38" fill="#ffd166"/><rect x="2" y="50" width="104" height="38" fill="#ffd166"/><rect x="2" y="98" width="104" height="38"/><rect x="128" y="98" width="104" height="38"/><rect x="254" y="98" width="104" height="38"/></g>
<g stroke="#9b1c40" stroke-width="2" fill="none"><path d="M106 21 H122"/><path d="M232 21 H248"/><path d="M306 40 V45"/><path d="M254 69 H238"/><path d="M128 69 H112"/><path d="M54 88 V93"/><path d="M106 117 H122"/><path d="M232 117 H248"/></g>
<g fill="#9b1c40"><path d="M121 17 L128 21 L121 25 Z"/><path d="M247 17 L254 21 L247 25 Z"/><path d="M302 43 L306 50 L310 43 Z"/><path d="M239 65 L232 69 L239 73 Z"/><path d="M113 65 L106 69 L113 73 Z"/><path d="M50 91 L54 98 L58 91 Z"/><path d="M121 113 L128 117 L121 121 Z"/><path d="M247 113 L254 117 L247 121 Z"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="54" y="18">1. Chọn,</text><text x="54" y="33">rửa</text><text x="180" y="18">2. Chế biến</text><text x="180" y="33">cơ học</text><text x="306" y="18">3. Gia nhiệt</text><text x="306" y="33">sơ bộ</text><text x="306" y="66">4. Vào hộp,</text><text x="306" y="81">thêm phụ liệu</text><text x="180" y="66">5. Bài khí,</text><text x="180" y="81">ghép mí</text><text x="54" y="66">6. Thanh</text><text x="54" y="81">trùng</text><text x="54" y="121">7. Bảo ôn</text><text x="180" y="114">8. Dán nhãn,</text><text x="180" y="129">đóng thùng</text><text x="306" y="114">9. Bảo quản,</text><text x="306" y="129">sử dụng</text></g>
</svg></figure>

<div class="key"><b class="lbl">Ghi nhớ</b>Bảo quản: <b>lạnh · khô · muối</b> (công nghệ cao: <b>nano UFB</b>, <b>hầm PU</b>). Đóng hộp: nhớ cặp <b>bài khí – ghép mí → thanh trùng</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Bảo quản lạnh chỉ <b>ức chế</b> chứ không diệt hết vi sinh vật: rã đông rồi, thực phẩm lại hỏng nhanh.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Muối đậm làm nước rút khỏi tế bào vi khuẩn (<b>co nguyên sinh</b>). Trong ủ chượp, <b>protease</b> trong nội tạng cá và của vi sinh vật chịu mặn thuỷ phân protein thành amino acid, tạo độ đạm của nước mắm.</div>
`,
      ex: [
        { q: 'Vì sao hầm tàu bọc polyurethane giúp ngư dân đi biển dài ngày hơn?',
          a: '<p>PU cách nhiệt tốt, liền khối không mối nối nên ít thất thoát lạnh, ít thấm nước. Đá lâu tan, hải sản giữ chất lượng khoảng 20 ngày, tàu có thể ra ngư trường xa, tiết kiệm chi phí.</p>' },
        { q: 'Trong đóng hộp, vì sao phải bài khí trước khi ghép mí?',
          a: '<p>Loại không khí giúp hạn chế vi khuẩn hiếu khí, giảm oxy hoá làm biến màu, mất mùi vị, và tránh hộp bị phồng, bung mí khi thanh trùng ở nhiệt độ cao.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Nguyên lí của bảo quản lạnh là', o: ['dùng nhiệt độ thấp ức chế enzyme và vi sinh vật gây hại.', 'dùng nhiệt độ cao làm chín sản phẩm.', 'rút hết muối ra khỏi sản phẩm.', 'tăng oxygen để cá sống lại.'], a: 0, why: 'Dưới 4 °C hoạt động sống chậm lại.' },
        { t: 'mc', lv: 1, q: 'Thủy sản làm khô, đóng gói kín có thể bảo quản khoảng', o: ['1–2 ngày.', '1–2 tuần.', '6 tháng đến 1 năm.', 'hơn 20 năm.'], a: 2, fix: 1, why: 'Độ ẩm thấp nên vi sinh vật khó phát triển.' },
        { t: 'mc', lv: 2, q: 'Công nghệ nano UFB bảo quản cá ngừ sử dụng bóng khí siêu nhỏ của', o: ['oxygen.', 'nitrogen.', 'carbon dioxide.', 'chlorine.'], a: 1, why: 'Nitrogen đẩy oxygen hoà tan ra.' },
        { t: 'mc', lv: 2, q: 'Ưu điểm của vật liệu polyurethane làm hầm bảo quản trên tàu cá là', o: ['dẫn nhiệt tốt, thấm nước nhiều.', 'nặng, có nhiều mối nối.', 'chỉ dùng được một chuyến.', 'cách nhiệt tốt, nhẹ, ít thấm nước, không có mối nối.'], a: 3, why: 'Giữ lạnh lâu, dễ thi công.' },
        { t: 'mc', lv: 2, q: 'Trình tự đúng khi sản xuất nước mắm truyền thống là', o: ['chuẩn bị nguyên liệu → rút, lọc mắm → ủ chượp → đóng chai.', 'chuẩn bị nguyên liệu → ủ chượp → rút, lọc mắm → đóng chai.', 'ủ chượp → đóng chai → chuẩn bị nguyên liệu → rút, lọc.', 'đóng chai → rút, lọc → ủ chượp → chuẩn bị nguyên liệu.'], a: 1, why: 'Ủ chượp đủ thời gian rồi mới rút mắm.' },
        { t: 'mc', lv: 3, q: 'Một cơ sở làm cá đóng hộp bỏ qua bước thanh trùng. Nguy cơ lớn nhất là', o: ['hộp quá nhẹ khó vận chuyển.', 'nhãn dán không dính.', 'vi sinh vật còn sống phát triển, làm hỏng sản phẩm hoặc gây độc.', 'cá mất hết muối.'], a: 2, why: 'Thanh trùng diệt, kìm hãm vi sinh vật.' },
        { t: 'tf', lv: 2, q: 'Xét bảo quản và chế biến thủy sản.', it: [
          ['Ướp muối ức chế vi sinh vật nhờ chênh lệch nồng độ muối.', 1, 'Đúng.'],
          ['Surimi từ mực đại dương có bước tạo gel rồi cấp đông.', 1, 'Đúng.'],
          ['Để cá ở 10–15 °C là đủ giữ tươi vài tháng.', 0, 'Sai. Bảo quản lạnh cần dưới 4 °C.'],
          ['Công nghệ nano UFB làm cá hao hụt nhiều khối lượng.', 0, 'Sai. Cá không bị hao hụt khối lượng.']
        ] }
      ]
    }
  ]
});
