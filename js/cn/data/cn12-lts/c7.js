/* Công nghệ 12 · Lâm nghiệp – Thủy sản · Chương 7 Công nghệ thức ăn thủy sản (Bài 16–18). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). Độ ẩm, thời gian bảo quản theo trang tóm tắt, cần đối chiếu SGK.
   Hệ số chuyển hoá thức ăn (FCR) và phần “Mở rộng cho HSG” bổ sung từ kiến thức chung. */
CN.chapter({
  book: 'cn12-lts', ch: 7, title: 'Công nghệ thức ăn thủy sản',
  lead: 'Thành phần dinh dưỡng và bốn nhóm thức ăn thủy sản; bảo quản và chế biến thức ăn; công nghệ sinh học trong chế biến, bảo quản thức ăn.',
  lessons: [
    {
      no: 16, title: 'Thức ăn thủy sản',
      aim: 'Học xong bài này em cần: nêu khái niệm, thành phần dinh dưỡng của thức ăn thủy sản và vai trò của từng nhóm thức ăn.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Muốn lập khẩu phần cho tôm, cá phải biết trong “mâm” có gì: <b>nước và chất khô</b>, và chia mâm thành <b>bốn nhóm món</b>.</div>

<h3>I. Khái niệm, thành phần</h3>
<p><b>Thức ăn thủy sản</b> là sản phẩm cung cấp dinh dưỡng, thành phần có lợi cho động vật thủy sản, gồm thức ăn hỗn hợp, chất bổ sung, thức ăn tươi sống và nguyên liệu. Mỗi loài chỉ hợp một số loại thức ăn theo đặc điểm sinh lí, sinh hoá.</p>
<div class="tbl narrow"><table>
<thead><tr><th>Thành phần</th><th>Gồm</th></tr></thead>
<tbody>
<tr><td><b>Nước</b></td><td></td></tr>
<tr><td><b>Chất khô hữu cơ</b></td><td>Protein, lipid, carbohydrate, vitamin</td></tr>
<tr><td><b>Chất khô vô cơ</b></td><td>Các chất khoáng</td></tr>
</tbody></table></div>

<h3>II. Bốn nhóm thức ăn</h3>
<figure class="fig"><svg viewBox="0 0 360 108" role="img" aria-label="Phân nhóm thức ăn thủy sản gồm thức ăn hỗn hợp, chất bổ sung, thức ăn tươi sống và nguyên liệu">
<g stroke="#9b1c40" stroke-width="2" fill="none"><path d="M180 34 V50 H46 V66"/><path d="M180 50 H135 V66"/><path d="M180 50 H225 V66"/><path d="M180 50 H314 V66"/></g>
<g stroke="#2a0a14" stroke-width="2"><rect x="90" y="4" width="180" height="30" fill="#9b1c40"/><rect x="4" y="66" width="84" height="38" fill="#ffe6ee"/><rect x="94" y="66" width="84" height="38" fill="#ffd166"/><rect x="184" y="66" width="84" height="38" fill="#ffe6ee"/><rect x="274" y="66" width="82" height="38" fill="#ffd166"/></g>
<text x="180" y="24" font-size="12" font-weight="800" fill="#fff" text-anchor="middle">Thức ăn thủy sản</text>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="46" y="82">hỗn hợp</text><text x="136" y="82">chất</text><text x="136" y="97">bổ sung</text><text x="226" y="82">tươi sống</text><text x="315" y="82">nguyên liệu</text></g>
</svg></figure>
<div class="tbl"><table>
<thead><tr><th>Nhóm</th><th>Vai trò</th></tr></thead>
<tbody>
<tr><td><b>Thức ăn hỗn hợp</b></td><td>Đầy đủ chất dinh dưỡng, phối cho từng loài, từng giai đoạn</td></tr>
<tr><td><b>Chất bổ sung</b></td><td>Tăng giá trị dinh dưỡng, giúp tiêu hoá, hấp thu tốt hơn</td></tr>
<tr><td><b>Thức ăn tươi sống</b></td><td>Giàu protein, hợp loài bắt mồi chủ động</td></tr>
<tr><td><b>Nguyên liệu</b></td><td>Để phối chế: nhóm cung cấp <b>protein</b>, nhóm cung cấp <b>năng lượng</b>, <b>phụ gia</b></td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Thức ăn = <b>nước + chất khô</b> (hữu cơ, vô cơ). Bốn nhóm: <b>hỗn hợp · bổ sung · tươi sống · nguyên liệu</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Vitamin</b> xếp vào chất khô <b>hữu cơ</b>; <b>khoáng</b> mới là chất vô cơ.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Hệ số chuyển hoá thức ăn <b>FCR = khối lượng thức ăn đã dùng : khối lượng thủy sản tăng lên</b>. FCR càng thấp, dùng thức ăn càng hiệu quả, chi phí và chất thải càng ít.</div>
`,
      ex: [
        { q: 'Một ao cá dùng 3 600 kg thức ăn, cá tăng thêm 2 400 kg. Tính FCR và nhận xét nếu vụ trước FCR = 1,8.',
          a: '<p>FCR = 3 600 : 2 400 = <b>1,5</b>. Thấp hơn vụ trước (1,8): cần ít thức ăn hơn cho mỗi kg cá tăng, hiệu quả kinh tế tốt hơn và ít chất thải hơn.</p>' },
        { q: 'Vì sao cần nhóm chất bổ sung dù đã dùng thức ăn hỗn hợp?',
          a: '<p>Chất bổ sung (enzyme, vitamin, khoáng, vi sinh…) tăng giá trị dinh dưỡng, giúp tiêu hoá, hấp thu, tăng sức đề kháng, đặc biệt ở giai đoạn nhạy cảm hoặc khi môi trường bất lợi.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Thức ăn thủy sản gồm hai thành phần lớn là', o: ['nước và chất khô.', 'nước và oxygen.', 'khoáng và đất.', 'protein và muối ăn.'], a: 0, why: 'Chất khô gồm hữu cơ và vô cơ.' },
        { t: 'mc', lv: 1, q: 'Nhóm thức ăn chứa đầy đủ dinh dưỡng, phù hợp từng loài, từng giai đoạn là', o: ['nguyên liệu đơn.', 'chất bổ sung.', 'thức ăn hỗn hợp.', 'chất phụ gia.'], a: 2, why: 'Hỗn hợp đã phối đủ chất.' },
        { t: 'mc', lv: 2, q: 'Chất hữu cơ trong chất khô của thức ăn gồm', o: ['chỉ khoáng đa lượng, vi lượng.', 'protein, lipid, carbohydrate, vitamin.', 'nước và muối.', 'oxygen và carbon dioxide.'], a: 1, why: 'Khoáng là chất vô cơ.' },
        { t: 'mc', lv: 2, q: 'Thức ăn giàu protein, hợp với loài bắt mồi chủ động là', o: ['thức ăn tươi sống.', 'bột ngô.', 'vôi bột.', 'chất kết dính.'], a: 0, why: 'Cá tạp, giun, tảo sống…' },
        { t: 'mc', lv: 2, q: 'Vai trò của chất bổ sung là', o: ['thay thế hoàn toàn khẩu phần.', 'làm nước ao đục thêm.', 'tăng độ mặn nước ao.', 'tăng giá trị dinh dưỡng, giúp tiêu hoá, hấp thu tốt hơn.'], a: 3, why: 'Bổ sung vào khẩu phần.' },
        { t: 'mc', lv: 3, q: 'Bột sắn, bột ngô trong công thức phối chế chủ yếu thuộc nhóm nguyên liệu', o: ['cung cấp protein.', 'cung cấp năng lượng.', 'phụ gia tạo mùi.', 'thức ăn tươi sống.'], a: 1, why: 'Giàu tinh bột.' },
        { t: 'tf', lv: 1, q: 'Xét thức ăn thủy sản.', it: [
          ['Biết vai trò từng nhóm thức ăn giúp xây dựng khẩu phần phù hợp.', 1, 'Đúng.'],
          ['Mọi loài thủy sản đều ăn tốt mọi loại thức ăn.', 0, 'Sai. Mỗi loài hợp một số loại.'],
          ['Nguyên liệu có vai trò quan trọng trong phối chế thức ăn.', 1, 'Đúng.'],
          ['Thức ăn tươi sống thường nghèo protein.', 0, 'Sai. Hàm lượng protein cao.']
        ] }
      ]
    },
    {
      no: 17, title: 'Phương pháp bảo quản và chế biến thức ăn thủy sản',
      aim: 'Học xong bài này em cần: trình bày cách bảo quản từng nhóm thức ăn; phân biệt chế biến thủ công và công nghiệp.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Càng <b>nhiều nước</b> thức ăn càng nhanh hỏng: viên khô để được vài tháng, chất bổ sung để được lâu, đồ tươi phải <b>ướp lạnh</b>.</div>

<h3>I. Bảo quản</h3>
<div class="tbl"><table>
<thead><tr><th>Nhóm</th><th>Độ ẩm, thời gian</th><th>Cách bảo quản</th></tr></thead>
<tbody>
<tr><td><b>Hỗn hợp</b> (viên nổi cho cá, viên chìm cho tôm)</td><td>Ẩm <b>10–12%</b>; 2–3 tháng</td><td>Đóng bao; nơi khô, mát, thoáng; kê cách sàn <b>10–15 cm</b></td></tr>
<tr><td><b>Chất bổ sung</b></td><td>Ẩm <b>5–7%</b>; có thể đến <b>2 năm</b></td><td>Gói riêng, nhãn đầy đủ; khô thoáng; tránh nắng để hạn chế oxi hoá</td></tr>
<tr><td><b>Tươi sống</b></td><td>Nhiều nước; mát 4–8 °C được <b>3–5 ngày</b>, tủ đông lâu hơn</td><td>Kho lạnh, tủ lạnh, tủ đông; cá con, giun, tảo giữ sống trong bể</td></tr>
<tr><td><b>Nguyên liệu</b></td><td>Tuỳ nhóm</td><td>Giàu protein dạng bột (bột cá, thịt, huyết) không để lâu; ngô, khoai, sắn nên giữ dạng hạt, lát khô; phụ gia để bao kín</td></tr>
</tbody></table></div>

<h3>II. Chế biến</h3>
<h4>1. Thủ công (quy mô nhỏ, hộ gia đình)</h4>
<p>Cắt, thái, xay, nghiền nhỏ cho vừa <b>cỡ miệng</b>, tăng bắt mồi và tiêu hoá; bảo quản ngắn.</p>
<h4>2. Công nghiệp (quy mô lớn, bảo quản lâu)</h4>
<figure class="fig"><svg viewBox="0 0 360 124" role="img" aria-label="Năm bước chế biến thức ăn công nghiệp: chọn nguyên liệu, sơ chế nghiền, phối trộn khoáng và phụ gia, trộn chất kết dính ép viên, sấy khô đóng gói bảo quản">
<g stroke="#2a0a14" stroke-width="2"><rect x="4" y="8" width="108" height="46" fill="#ffe6ee"/><rect x="126" y="8" width="108" height="46" fill="#ffe6ee"/><rect x="248" y="8" width="108" height="46" fill="#ffe6ee"/><rect x="248" y="74" width="108" height="46" fill="#ffd166"/><rect x="126" y="74" width="108" height="46" fill="#ffd166"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="58" y="28">1. Chọn</text><text x="58" y="44">nguyên liệu</text><text x="180" y="28">2. Sơ chế:</text><text x="180" y="44">sấy, nghiền</text><text x="302" y="28">3. Trộn thêm</text><text x="302" y="44">khoáng, phụ gia</text><text x="302" y="94">4. Thêm kết</text><text x="302" y="110">dính, ép viên</text><text x="180" y="94">5. Sấy khô,</text><text x="180" y="110">đóng gói</text></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M112 31 H117"/><path d="M234 31 H239"/><path d="M302 54 V65"/><path d="M248 97 H243"/></g>
<g fill="#9b1c40"><path d="M126 31 l-9 -5 v10 z"/><path d="M248 31 l-9 -5 v10 z"/><path d="M302 74 l-5 -9 h10 z"/><path d="M234 97 l9 -5 v10 z"/></g>
</svg></figure>

<div class="key"><b class="lbl">Ghi nhớ</b>Hỗn hợp: <b>ẩm 10–12%, 2–3 tháng</b>. Bổ sung: <b>ẩm 5–7%, đến 2 năm</b>. Tươi: <b>lạnh 4–8 °C, 3–5 ngày</b>. Công nghiệp: chọn → sơ chế → trộn → ép viên → sấy, đóng gói.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Viên <b>chìm</b> dành cho <b>tôm</b> (ăn đáy), viên <b>nổi</b> thường cho <b>cá</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Thức ăn ẩm cao dễ nấm mốc sinh <b>aflatoxin</b> độc với gan. Kê cách sàn, cách tường giúp thông gió, chống hút ẩm; xuất kho theo nguyên tắc <b>nhập trước, dùng trước</b>.</div>
`,
      ex: [
        { q: 'Vì sao thức ăn hỗn hợp phải kê trên kệ, cách sàn?',
          a: '<p>Sàn dễ ẩm, nước đọng làm bao hút ẩm, mốc, sinh độc tố; kê kệ giúp thông thoáng, tránh chuột, côn trùng và dễ kiểm tra.</p>' },
        { q: 'So sánh chế biến thức ăn thủ công và công nghiệp.',
          a: '<p><b>Thủ công</b>: quy mô nhỏ, thiết bị đơn giản, tận dụng nguyên liệu tại chỗ, bảo quản ngắn. <b>Công nghiệp</b>: quy mô lớn, dây chuyền phối trộn, ép viên, sấy; dinh dưỡng cân đối, đồng đều, bảo quản lâu, vốn lớn.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Độ ẩm của thức ăn hỗn hợp dạng viên thường khoảng', o: ['40–50%.', '10–12%.', '70–80%.', '0%.'], a: 1, why: 'Khô để bảo quản.' },
        { t: 'mc', lv: 1, q: 'Cách xếp bao thức ăn hỗn hợp đúng là', o: ['đặt sát nền kho ẩm.', 'để ngoài trời cho thoáng.', 'xếp trên kệ cách sàn 10–15 cm, nơi khô, mát.', 'xếp sát mép ao nuôi.'], a: 2, why: 'Tránh ẩm, mốc.' },
        { t: 'mc', lv: 2, q: 'Thức ăn tươi sống giữ ở 4–8 °C dùng được trong khoảng', o: ['3–5 ngày.', '3–5 tháng.', '2 năm.', '10 năm.'], a: 0, why: 'Nhiều nước nên nhanh hỏng.' },
        { t: 'mc', lv: 2, q: 'Nuôi tôm thường dùng thức ăn hỗn hợp dạng', o: ['viên nổi trên mặt.', 'bột khô rắc mặt nước.', 'hạt ngô nguyên.', 'viên chìm.'], a: 3, why: 'Tôm ăn ở đáy.' },
        { t: 'mc', lv: 2, q: 'Trong chế biến công nghiệp, ngay sau phối trộn nguyên liệu, khoáng và phụ gia là', o: ['lựa chọn nguyên liệu.', 'phơi sấy nguyên liệu thô.', 'trộn chất kết dính và ép viên.', 'bán ngay dạng hỗn hợp ướt.'], a: 2, why: 'Sau đó sấy, đóng gói.' },
        { t: 'mc', lv: 3, q: 'Premix vitamin để trong lọ trong suốt cạnh cửa sổ bị giảm tác dụng chủ yếu vì', o: ['ánh sáng thúc đẩy oxi hoá vitamin.', 'thiếu độ ẩm.', 'nhiệt độ quá thấp.', 'thiếu muối.'], a: 0, why: 'Tránh ánh sáng trực tiếp.' },
        { t: 'tf', lv: 2, q: 'Xét bảo quản và chế biến thức ăn thủy sản.', it: [
          ['Chế biến thủ công thường quy mô hộ, bảo quản được thời gian ngắn.', 1, 'Đúng.'],
          ['Chất phụ gia nên giữ trong bao bì kín.', 1, 'Đúng.'],
          ['Bột cá, bột huyết để được lâu hơn hẳn ngô hạt khô.', 0, 'Sai. Nhóm giàu protein dạng bột khó để lâu.'],
          ['Giun, tảo sống có thể giữ trong bể có môi trường phù hợp.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 18, title: 'Ứng dụng công nghệ sinh học trong bảo quản, chế biến thức ăn thủy sản',
      aim: 'Học xong bài này em cần: trình bày ứng dụng công nghệ sinh học trong chế biến thức ăn từ phụ phẩm cá tra, lên men khô đậu nành và bảo quản thức ăn.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Đầu, xương, nội tạng cá tra và bã đậu nành tưởng bỏ đi, nhờ <b>enzyme, vi sinh vật</b> thành thức ăn tốt; vi sinh cũng giúp thức ăn <b>lâu mốc</b>.</div>

<h3>I. Chế biến thức ăn</h3>
<h4>1. Thức ăn giàu lysine từ phế phụ phẩm cá tra</h4>
<p>Khoảng <b>60%</b> cơ thể cá tra không dùng làm thực phẩm nhưng chứa nhiều protein.</p>
<figure class="fig"><svg viewBox="0 0 360 96" role="img" aria-label="Khoảng 40 phần trăm cơ thể cá tra dùng làm thực phẩm, khoảng 60 phần trăm phụ phẩm được chế biến thành thức ăn giàu lysine">
<g stroke="#2a0a14" stroke-width="2"><rect x="4" y="10" width="141" height="30" fill="#ffe6ee"/><rect x="145" y="10" width="211" height="30" fill="#9b1c40"/></g>
<g font-size="11" font-weight="800" text-anchor="middle"><text x="74" y="30" fill="#2a0a14">thực phẩm ≈ 40%</text><text x="250" y="30" fill="#fff">phụ phẩm ≈ 60%</text></g>
<path d="M250 40 V61" stroke="#9b1c40" stroke-width="2.5"/><path d="M250 70 l-5 -9 h10 z" fill="#9b1c40"/>
<rect x="150" y="70" width="200" height="24" fill="#ffd166" stroke="#2a0a14" stroke-width="2"/>
<text x="250" y="87" font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle">thức ăn giàu lysine</text>
</svg></figure>
<p>Quy trình: <b>xử lí nguyên liệu → làm nhỏ → thủy phân → ép viên, sấy khô → đóng bao, bảo quản, tiêu thụ</b>.</p>
<h4>2. Lên men khô đậu nành</h4>
<div class="tbl narrow"><table>
<thead><tr><th>Protein thực vật</th><th>Chi tiết</th></tr></thead>
<tbody>
<tr><td><b>Ưu điểm</b></td><td>Giảm giá thành; giảm áp lực khai thác cá tự nhiên</td></tr>
<tr><td><b>Nhược điểm</b></td><td>Tiêu hoá thấp; chất kháng dinh dưỡng, độc tố; mất cân đối amino acid, thiếu <b>lysine, methionine</b>; giảm sức kháng bệnh, chống stress</td></tr>
<tr><td><b>Sau lên men</b></td><td>Protein cao hơn; loại chất kháng dinh dưỡng; dễ hấp thu</td></tr>
</tbody></table></div>
<p>Quy trình: <b>nhân sinh khối vi sinh có lợi → phối trộn → lên men → đánh giá chế phẩm → làm khô, đóng gói</b>.</p>

<h3>II. Bảo quản thức ăn</h3>
<p>Thức ăn thủy sản giàu protein nên dễ bị vi sinh vật phá hỏng. Bổ sung <b>enzyme, chế phẩm vi sinh</b> ức chế nấm mốc, vi khuẩn giúp <b>kéo dài thời gian bảo quản</b>.</p>

<div class="key"><b class="lbl">Ghi nhớ</b>Phụ phẩm cá tra → <b>thủy phân</b> → thức ăn giàu <b>lysine</b>. Khô đậu nành <b>lên men</b> → thêm protein, hết chất kháng dinh dưỡng. Bảo quản: <b>enzyme, vi sinh chống mốc</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Protein đậu nành rẻ nhưng <b>không thay hoàn toàn</b> bột cá nếu chưa bổ sung lysine, methionine và xử lí chất kháng dinh dưỡng.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Chất kháng dinh dưỡng trong đậu nành như <b>chất ức chế trypsin</b> cản protease tiêu hoá protein; xử lí nhiệt hoặc lên men làm mất hoạt tính. Tận dụng phụ phẩm là một hướng <b>kinh tế tuần hoàn</b>.</div>
`,
      ex: [
        { q: 'Vì sao tận dụng phụ phẩm cá tra làm thức ăn vừa có lợi kinh tế vừa bảo vệ môi trường?',
          a: '<p>Biến phần bỏ đi thành nguyên liệu giàu protein, lysine, giảm chi phí thức ăn, giảm nhập khẩu bột cá; đồng thời giảm lượng chất thải hữu cơ thải ra gây ô nhiễm.</p>' },
        { q: 'Giải thích vì sao lên men giúp khô đậu nành dễ tiêu hơn.',
          a: '<p>Vi sinh vật tiết enzyme phân giải protein phức tạp thành peptide, amino acid nhỏ, phá chất kháng dinh dưỡng, đồng thời sinh khối vi sinh làm tăng protein và bổ sung vi chất.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Nguyên liệu được dùng chế biến thức ăn thủy sản giàu lysine là', o: ['phế phụ phẩm cá tra.', 'vỏ trấu.', 'mùn cưa.', 'than hoạt tính.'], a: 0, why: 'Giàu protein, lysine.' },
        { t: 'mc', lv: 2, q: 'Mục đích của bước thủy phân trong quy trình dùng phụ phẩm cá tra là', o: ['làm xương cứng hơn.', 'phân giải protein thành dạng dễ tiêu hoá.', 'loại hết amino acid.', 'nhuộm màu sản phẩm.'], a: 1, why: 'Protein thành peptide, amino acid.' },
        { t: 'mc', lv: 2, q: 'Nhược điểm của khô đậu nành chưa lên men là', o: ['quá thừa lysine, methionine.', 'giá cao hơn bột cá rất nhiều.', 'tuyệt đối không chứa protein.', 'khó tiêu, có chất kháng dinh dưỡng, thiếu lysine, methionine.'], a: 3, why: 'Hạn chế của protein thực vật.' },
        { t: 'mc', lv: 2, q: 'Lên men khô đậu nành giúp', o: ['giảm hẳn protein.', 'tăng chất kháng dinh dưỡng.', 'tăng protein, loại chất kháng dinh dưỡng, dễ hấp thu.', 'biến đậu thành chất khoáng.'], a: 2, why: 'Tác dụng của vi sinh vật.' },
        { t: 'mc', lv: 2, q: 'Thứ tự đúng của quy trình lên men khô đậu nành là', o: ['nhân sinh khối vi sinh → phối trộn → lên men → đánh giá → làm khô, đóng gói.', 'phối trộn → làm khô → lên men → nhân sinh khối.', 'đóng gói → lên men → phối trộn → đánh giá.', 'lên men → nhân sinh khối → đóng gói → phối trộn.'], a: 0, why: 'Nhân giống vi sinh trước.' },
        { t: 'mc', lv: 3, q: 'Kho thức ăn giàu đạm hay bị mốc. Biện pháp công nghệ sinh học phù hợp là', o: ['phun thêm nước cho mát.', 'bổ sung enzyme, chế phẩm vi sinh ức chế nấm mốc, vi khuẩn.', 'phơi ngoài mưa.', 'trộn thêm đất.'], a: 1, why: 'Ức chế vi sinh gây hỏng.' },
        { t: 'tf', lv: 2, q: 'Xét công nghệ sinh học với thức ăn thủy sản.', it: [
          ['Dùng protein thực vật góp phần giảm áp lực khai thác cá tự nhiên.', 1, 'Đúng.'],
          ['Khoảng 60% cơ thể cá tra không dùng trực tiếp làm thực phẩm.', 1, 'Đúng.'],
          ['Thức ăn giàu protein khó bị vi sinh vật làm hỏng.', 0, 'Sai. Rất dễ bị.'],
          ['Chế phẩm lên men cần được đánh giá chất lượng trước khi đóng gói.', 1, 'Đúng.']
        ] }
      ]
    }
  ]
});
