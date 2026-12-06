/* Công nghệ 12 · Lâm nghiệp – Thủy sản · Chương 6 Công nghệ giống thủy sản (Bài 13–15). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). Số liệu ương giống theo trang tóm tắt, cần đối chiếu SGK. Thời gian bảo quản
   dài hạn tinh trùng: trang tóm tắt ghi “đến 3 tháng”, không khớp đặc điểm bảo quản trong nitrogen lỏng nên không đưa số.
   Cách tính sức sinh sản và phần “Mở rộng cho HSG” bổ sung từ kiến thức chung. */
CN.chapter({
  book: 'cn12-lts', ch: 6, title: 'Công nghệ giống thủy sản',
  lead: 'Giống thủy sản và vai trò của giống; sinh sản của cá, tôm; kĩ thuật ương cá giống, tôm giống; chỉ thị phân tử, chất kích thích sinh sản, điều khiển giới tính, bảo quản tinh trùng.',
  lessons: [
    {
      no: 13, title: 'Vai trò của giống thủy sản',
      aim: 'Học xong bài này em cần: nêu khái niệm, yêu cầu của giống thủy sản và vai trò của giống trong nuôi thủy sản.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Cùng một ao, cùng thức ăn, giống tốt cho nhiều cá ngon hơn hẳn. Giống là <b>điểm xuất phát</b> của năng suất và chất lượng.</div>

<h3>I. Giống thủy sản</h3>
<p>Là loài động vật thủy sản, rong, tảo dùng để <b>sản xuất giống, làm giống</b> cho nuôi trồng, gồm: <b>bố mẹ, trứng, tinh, phôi, ấu trùng, mảnh cơ thể, bào tử, con giống</b>. Cá thể cùng giống có ngoại hình, thể chất, sức sinh sản, tính năng sản xuất tương đối giống nhau.</p>
<h4>Yêu cầu đối với giống</h4>
<ul>
<li>Thuộc <b>danh mục loài được phép kinh doanh</b> tại Việt Nam.</li>
<li><b>Công bố tiêu chuẩn</b> áp dụng và <b>công bố hợp quy</b> theo quy định.</li>
<li>Chất lượng đúng tiêu chuẩn đã công bố.</li>
<li>Được <b>kiểm dịch</b> theo pháp luật.</li>
</ul>

<h3>II. Vai trò của giống</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Vai trò</th><th>Giải thích</th></tr></thead>
<tbody>
<tr><td><b>Quyết định năng suất</b></td><td>Cùng điều kiện nuôi, giống khác nhau cho năng suất, hiệu quả kinh tế khác nhau</td></tr>
<tr><td><b>Quy định chất lượng sản phẩm</b></td><td>Mỗi loài, giống cho chất lượng thịt, kích cỡ, giá trị khác nhau</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 108" role="img" aria-label="Điều kiện để giống thủy sản được kinh doanh: trong danh mục được phép, công bố tiêu chuẩn và hợp quy, đạt chất lượng, được kiểm dịch">
<g stroke="#2a0a14" stroke-width="2"><rect x="4" y="6" width="170" height="40" fill="#ffe6ee"/><rect x="186" y="6" width="170" height="40" fill="#ffe6ee"/><rect x="4" y="60" width="170" height="40" fill="#ffe6ee"/><rect x="186" y="60" width="170" height="40" fill="#ffd166"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="89" y="30">✓ trong danh mục</text><text x="271" y="30">✓ công bố tiêu chuẩn</text><text x="89" y="84">✓ đạt chất lượng</text><text x="271" y="84">✓ đã kiểm dịch</text></g>
</svg><figcaption>Đủ bốn điều kiện mới là giống hợp lệ để buôn bán.</figcaption></figure>

<div class="key"><b class="lbl">Ghi nhớ</b>Giống gồm <b>bố mẹ → trứng, tinh → phôi → ấu trùng → con giống</b> (và bào tử, mảnh cơ thể). Giống quyết định <b>năng suất</b>, quy định <b>chất lượng</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Rong, tảo</b> dùng để làm giống cũng là giống thủy sản, không chỉ cá, tôm.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Chọn giống “sạch bệnh” (SPF) và “kháng bệnh” (SPR) là hai khái niệm khác nhau: SPF là chưa mang mầm bệnh cụ thể đã kiểm tra, không có nghĩa là miễn nhiễm khi nuôi.</div>
`,
      ex: [
        { q: 'Vì sao không nên mua tôm giống trôi nổi, giá rẻ?',
          a: '<p>Không rõ nguồn gốc, không kiểm dịch nên dễ mang mầm bệnh (đốm trắng, hoại tử gan tụy…), chất lượng di truyền kém, tôm chậm lớn, hao hụt; một lứa nhiễm bệnh có thể lây cả vùng nuôi.</p>' },
        { q: 'Nêu các dạng vật liệu được coi là giống thủy sản.',
          a: '<p>Bố mẹ, trứng, tinh, phôi, ấu trùng, mảnh cơ thể, bào tử và con giống dùng cho sản xuất giống, nuôi trồng.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Giống thủy sản bao gồm', o: ['bố mẹ, trứng, tinh, phôi, ấu trùng, bào tử, con giống…', 'chỉ cá thương phẩm đã chế biến.', 'chỉ thức ăn cho cá.', 'chỉ dụng cụ nuôi.'], a: 0, why: 'Mọi vật liệu dùng làm giống.' },
        { t: 'mc', lv: 1, q: 'Trong cùng điều kiện nuôi, các giống thủy sản khác nhau sẽ', o: ['cho năng suất hoàn toàn như nhau.', 'cho năng suất, hiệu quả kinh tế khác nhau.', 'không ảnh hưởng đến sản phẩm.', 'chỉ khác nhau ở màu nước ao.'], a: 1, why: 'Giống quyết định năng suất.' },
        { t: 'mc', lv: 2, q: 'Điều nào <b>không</b> đúng với yêu cầu đối với giống thủy sản được kinh doanh?', o: ['Thuộc danh mục loài được phép kinh doanh.', 'Được kiểm dịch theo quy định.', 'Chất lượng phù hợp tiêu chuẩn công bố.', 'Không cần công bố tiêu chuẩn áp dụng.'], a: 3, why: 'Bắt buộc công bố tiêu chuẩn và hợp quy.' },
        { t: 'mc', lv: 2, q: 'Ngoài năng suất, giống thủy sản còn quy định', o: ['chất lượng sản phẩm thủy sản.', 'lượng mưa trong vùng.', 'độ mặn của nước biển.', 'giá điện sản xuất.'], a: 0, why: 'Chất lượng gắn với giống.' },
        { t: 'mc', lv: 3, q: 'Người nuôi dùng tôm giống không kiểm dịch. Rủi ro lớn nhất là', o: ['tôm lớn quá nhanh.', 'tôm bán được giá cao hơn.', 'đưa mầm bệnh vào ao, năng suất, chất lượng bấp bênh.', 'nước ao trong hơn.'], a: 2, why: 'Kiểm dịch ngăn mầm bệnh.' },
        { t: 'tf', lv: 1, q: 'Xét giống thủy sản.', it: [
          ['Rong, tảo dùng làm giống cũng thuộc giống thủy sản.', 1, 'Đúng.'],
          ['Cá thể cùng giống có ngoại hình, tính năng sản xuất tương đối giống nhau.', 1, 'Đúng.'],
          ['Giống không ảnh hưởng đến chất lượng sản phẩm.', 0, 'Sai. Giống quy định chất lượng sản phẩm.'],
          ['Giống thủy sản phải được công bố hợp quy theo quy định.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 14, title: 'Sinh sản của cá và tôm',
      aim: 'Học xong bài này em cần: nêu đặc điểm sinh sản của cá và tôm; trình bày kĩ thuật ương cá giống và ương tôm giống trong bể.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Cá cái đẻ trứng ra nước, cá đực tưới tinh theo. Tôm thì <b>giao vĩ</b>, con cái giữ tinh rồi đẻ. Muốn có giống tốt phải <b>ương đúng giai đoạn</b>.</div>

<h3>I. Đặc điểm sinh sản</h3>
<div class="tbl"><table>
<thead><tr><th></th><th>Cá</th><th>Tôm</th></tr></thead>
<tbody>
<tr><td><b>Tuổi thành thục</b></td><td>Tuổi nhỏ nhất lần đầu có trứng, tinh trùng thành thục; khác nhau theo loài, giới tính</td><td>Tuỳ tuổi và khối lượng: tôm sú khoảng <b>8 tháng</b>, thẻ chân trắng khoảng <b>10 tháng</b></td></tr>
<tr><td><b>Mùa sinh sản</b></td><td>Lúc môi trường thuận lợi cho phôi, cá con: miền Bắc cuối xuân, đầu hè (tháng 3–4); miền Nam đầu mùa mưa (tháng 5)</td><td>Tuỳ loài</td></tr>
<tr><td><b>Phương thức</b></td><td>Đẻ trứng, <b>thụ tinh ngoài</b>: cá cái bơi trước đẻ trứng, cá đực bơi sau tưới tinh</td><td><b>Giao vĩ</b>: con đực đưa tinh vào túi chứa tinh của con cái; trứng thụ tinh khi đẻ đi qua túi; đa số tôm biển phóng trứng ra nước</td></tr>
<tr><td><b>Điều kiện</b></td><td>Nhiệt độ, độ mặn, oxygen, dòng chảy, thời tiết, ánh sáng, thức ăn</td><td>Một số loài di cư đến vùng sinh thái phù hợp để đẻ</td></tr>
<tr><td><b>Sức sinh sản</b></td><td>Cao; tính theo tuyệt đối hoặc tương đối; tuỳ loài, điều kiện sống, khối lượng, tuổi</td><td>Tuỳ loài, kích cỡ, sức khoẻ, điều kiện sống</td></tr>
</tbody></table></div>

<h3>II. Ương cá giống</h3>
<figure class="fig"><svg viewBox="0 0 360 80" role="img" aria-label="Hai giai đoạn ương cá: từ cá bột lên cá hương khoảng 25 ngày, mật độ 100 đến 250 con trên mét vuông; từ cá hương lên cá giống 30 đến 60 ngày, mật độ 10 đến 20 con trên mét vuông">
<g stroke="#2a0a14" stroke-width="2"><rect x="4" y="22" width="76" height="34" fill="#ffe6ee"/><rect x="142" y="22" width="76" height="34" fill="#ffd166"/><rect x="280" y="22" width="76" height="34" fill="#ffe6ee"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="42" y="43">Cá bột</text><text x="180" y="43">Cá hương</text><text x="318" y="43">Cá giống</text><text x="111" y="15">≈ 25 ngày</text><text x="249" y="15">30–60 ngày</text></g>
<g stroke="#9b1c40" stroke-width="2.5"><path d="M80 39 H133"/><path d="M218 39 H271"/></g>
<g fill="#9b1c40"><path d="M142 39 l-9 -5 v10 z"/><path d="M280 39 l-9 -5 v10 z"/></g>
<g font-size="11" font-weight="700" fill="#9b1c40" text-anchor="middle"><text x="111" y="73">100–250 con/m²</text><text x="249" y="73">10–20 con/m²</text></g>
</svg></figure>
<div class="tbl"><table>
<thead><tr><th>Khâu</th><th>Bột → hương</th><th>Hương → giống</th></tr></thead>
<tbody>
<tr><td><b>Ao</b></td><td>500–2 000 m<sup>2</sup>, sâu 1,2–1,5 m; lấy nước qua lưới, thả trong vòng 5–7 ngày</td><td>1 000–2 000 m<sup>2</sup>, sâu 1,2–1,5 m; chuẩn bị tương tự</td></tr>
<tr><td><b>Cá thả</b></td><td>Đã tiêu hết noãn hoàng, tự bơi kiếm ăn, dài đến khoảng 10 mm</td><td>Cỡ tuỳ loài (khoảng 0,7–7 cm)</td></tr>
<tr><td><b>Thời vụ (Bắc)</b></td><td>Tháng 2–5, 7–9; miền Nam quanh năm, chủ yếu mùa mưa</td><td>Tháng 2–6, 8–10; miền Nam quanh năm</td></tr>
<tr><td><b>Thả</b></td><td>Sáng sớm, chiều muộn; cân bằng nhiệt độ túi và ao</td><td>Sáng sớm, chiều mát</td></tr>
<tr><td><b>Chăm sóc</b></td><td>Theo dõi môi trường, sức khoẻ; định kì dùng chế phẩm sinh học</td><td>Thức ăn công nghiệp đạm 30–40%; khẩu phần 10–15% khối lượng cá, sau giảm còn 7–10%</td></tr>
<tr><td><b>Thu hoạch</b></td><td colspan="2">Ngừng ăn 1–2 ngày trước; thu sáng sớm, chiều mát bằng lưới mắt nhỏ, nhẹ tay; giữ trong giai, bể ít nhất 4–5 giờ</td></tr>
</tbody></table></div>

<h3>III. Ương tôm giống trong bể</h3>
<ul>
<li><b>Bể</b> xi măng, composite hoặc lót bạt, <b>4–8 m<sup>3</sup></b>; rửa, khử trùng bằng chlorine hoặc iodine, rửa lại; nước xử lí đúng quy trình.</li>
<li><b>Ấu trùng</b> khoẻ, hướng quang, từ trại đủ điều kiện. Thời vụ miền Bắc tháng 3–11, miền Nam quanh năm. Mật độ: tôm sú <b>150–250 con/L</b>, thẻ chân trắng <b>200–250 con/L</b>.</li>
<li><b>Thả</b>: tắm formol <b>200 ppm trong 30 giây</b>; thả từ từ; nước vận chuyển và bể chênh không quá <b>0,5 °C</b> và <b>1‰</b> độ mặn.</li>
<li><b>Thay nước</b>: Nauplius, Zoea không thay; từ Mysis không thay hoặc thay một phần.</li>
<li><b>Thu hoạch</b>: khi hậu ấu trùng được khoảng <b>12 ngày</b> (thẻ) hoặc <b>15 ngày</b> (sú).</li>
</ul>
<figure class="fig"><svg viewBox="0 0 360 128" role="img" aria-label="Giai đoạn ấu trùng tôm và thức ăn: Nauplius không ăn, Zoea ăn tảo xen thức ăn nhân tạo, Mysis ăn thức ăn nhân tạo kết hợp tươi sống, hậu ấu trùng ăn thức ăn nhân tạo">
<g stroke="#2a0a14" stroke-width="2"><rect x="4" y="8" width="168" height="48" fill="#ffe6ee"/><rect x="188" y="8" width="168" height="48" fill="#ffd166"/><rect x="188" y="74" width="168" height="48" fill="#ffe6ee"/><rect x="4" y="74" width="168" height="48" fill="#ffd166"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="88" y="28">Nauplius · 1,5–2 ngày</text><text x="272" y="28">Zoea · khoảng 4 ngày</text><text x="272" y="94">Mysis · khoảng 3 ngày</text><text x="88" y="94">Hậu ấu trùng</text></g>
<g font-size="11" font-weight="700" fill="#9b1c40" text-anchor="middle"><text x="88" y="46">không cho ăn</text><text x="272" y="46">tảo + thức ăn nhân tạo</text><text x="272" y="112">nhân tạo + tươi sống</text><text x="88" y="112">thức ăn nhân tạo</text></g>
<g stroke="#2a0a14" stroke-width="2.5"><path d="M172 32 H179"/><path d="M272 56 V65"/><path d="M188 98 H181"/></g>
<g fill="#2a0a14"><path d="M188 32 l-9 -5 v10 z"/><path d="M272 74 l-5 -9 h10 z"/><path d="M172 98 l9 -5 v10 z"/></g>
</svg></figure>

<div class="key"><b class="lbl">Ghi nhớ</b>Cá: <b>đẻ trứng, thụ tinh ngoài</b>. Tôm: <b>giao vĩ, túi chứa tinh</b>. Ương: <b>bột → hương (25 ngày) → giống (30–60 ngày)</b>. Tôm: <b>N (không ăn) → Z → M → hậu ấu trùng</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Cá hương → cá giống phải <b>giảm mật độ</b> rất mạnh (10–20 con/m<sup>2</sup>) vì cá lớn, cần nhiều không gian và oxygen hơn.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b><b>Sức sinh sản tuyệt đối</b> là tổng số trứng của cá cái; <b>sức sinh sản tương đối</b> là số trứng trên một đơn vị khối lượng cá cái. Loài thụ tinh ngoài, không chăm sóc con thường đẻ rất nhiều trứng để bù tỉ lệ sống thấp.</div>
`,
      ex: [
        { q: 'Một cá mè trắng cái 3 kg đẻ được khoảng 240 000 trứng. Tính sức sinh sản tuyệt đối và tương đối.',
          a: '<p>Sức sinh sản tuyệt đối: <b>240 000 trứng</b>. Sức sinh sản tương đối: 240 000 : 3 = <b>80 000 trứng/kg</b> cá cái.</p>' },
        { q: 'Vì sao phải cân bằng nhiệt độ giữa túi chứa cá giống và nước ao trước khi thả?',
          a: '<p>Cá là động vật biến nhiệt; đổi nhiệt đột ngột gây sốc, yếu, chết, dễ nhiễm bệnh. Ngâm túi trong ao một lúc để nhiệt độ cân bằng, rồi cho nước ao vào dần và thả nhẹ.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Phương thức sinh sản phổ biến của cá là', o: ['đẻ trứng, thụ tinh ngoài trong nước.', 'đẻ con, thụ tinh trong.', 'nảy chồi.', 'sinh sản bằng bào tử.'], a: 0, why: 'Cá đẻ trứng, tưới tinh lên trứng.' },
        { t: 'mc', lv: 1, q: 'Mùa sinh sản của nhiều loài cá nuôi ở miền Bắc là', o: ['giữa mùa đông giá rét.', 'cuối xuân, đầu hè.', 'cuối thu, đầu đông.', 'chỉ trong tháng 12.'], a: 1, why: 'Nhiệt độ, thức ăn thuận lợi.' },
        { t: 'mc', lv: 2, q: 'Ở tôm, trứng được thụ tinh khi', o: ['gặp tinh trùng bơi tự do như ở cá.', 'còn nằm trong buồng trứng suốt đời.', 'được ấp trong miệng con đực.', 'đi qua túi chứa tinh của con cái lúc đẻ.'], a: 3, why: 'Tinh được giữ trong túi chứa tinh.' },
        { t: 'mc', lv: 2, q: 'Cá bột đủ tiêu chuẩn để thả ương là cá', o: ['còn túi noãn hoàng lớn, chưa bơi.', 'đã tiêu hết noãn hoàng, tự bơi kiếm ăn.', 'đã đạt cỡ thương phẩm.', 'đang chuẩn bị đẻ trứng.'], a: 1, why: 'Bắt đầu ăn thức ăn ngoài.' },
        { t: 'mc', lv: 2, q: 'Giai đoạn ấu trùng tôm <b>không</b> cần cho ăn là', o: ['Nauplius.', 'Zoea.', 'Mysis.', 'hậu ấu trùng.'], a: 0, why: 'Còn dinh dưỡng dự trữ (noãn hoàng).', fix: 1 },
        { t: 'mc', lv: 3, q: 'Một cá cái 1,5 kg mang 120 000 trứng. Sức sinh sản tương đối là', o: ['12 000 trứng/kg.', '60 000 trứng/kg.', '80 000 trứng/kg.', '180 000 trứng/kg.'], a: 2, why: '120 000 : 1,5 = 80 000.', fix: 1 },
        { t: 'tf', lv: 2, q: 'Xét sinh sản và ương giống cá, tôm.', it: [
          ['Tuổi thành thục của cá đực và cá cái cùng loài có thể khác nhau.', 1, 'Đúng.'],
          ['Ương cá hương lên cá giống dùng mật độ cao hơn ương cá bột.', 0, 'Sai. Thấp hơn nhiều: 10–20 so với 100–250 con/m<sup>2</sup>.'],
          ['Khi thả ấu trùng tôm, nhiệt độ nước vận chuyển và bể ương không được chênh lệch lớn.', 1, 'Đúng.'],
          ['Giai đoạn Nauplius và Zoea thường không thay nước bể ương.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 15, title: 'Ứng dụng công nghệ sinh học trong chọn và nhân giống thủy sản',
      aim: 'Học xong bài này em cần: nêu ứng dụng của chỉ thị phân tử, chất kích thích sinh sản, điều khiển giới tính và bảo quản lạnh tinh trùng.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Công nghệ sinh học giúp <b>đọc gene</b> để chọn sớm, <b>dùng hormone</b> cho cá đẻ đúng lịch hoặc đổi giới tính, và <b>cất tinh trùng</b> trong lạnh để dùng khi cần.</div>

<h3>I. Chỉ thị phân tử trong chọn giống</h3>
<p>Chọn chính xác cá thể mang gene mong muốn (lớn nhanh, kháng bệnh) <b>ngay giai đoạn sớm</b> → rút ngắn thời gian, giảm chi phí, công lao động.</p>

<h3>II. Công nghệ sinh học trong nhân giống</h3>
<h4>1. Chất kích thích sinh sản</h4>
<p>Hormone từ động vật hoặc chất tổng hợp như <b>LRHa, HCG, PG, GnRHa</b>, dùng đơn lẻ hoặc kết hợp, giúp trứng, tinh trùng thành thục, <b>sản xuất giống chủ động, quy mô lớn</b>.</p>
<h4>2. Điều khiển giới tính</h4>
<p>Nhiều loài đực, cái khác nhau về ngoại hình, tốc độ lớn; nuôi một giới cho hiệu quả cao hơn. Với cá rô phi:</p>
<figure class="fig"><svg viewBox="0 0 360 66" role="img" aria-label="Chuyển đổi giới tính cá rô phi: cá bột vừa hết noãn hoàng, ăn thức ăn trộn 17 alpha methyltestosterone trong 21 ngày, được đàn đơn tính đực">
<g stroke="#2a0a14" stroke-width="2"><rect x="4" y="12" width="100" height="46" fill="#ffe6ee"/><rect x="130" y="12" width="110" height="46" fill="#ffd166"/><rect x="266" y="12" width="90" height="46" fill="#ffe6ee"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="54" y="31">cá bột hết</text><text x="54" y="47">noãn hoàng</text><text x="185" y="31">ăn trộn 17α-MT</text><text x="185" y="47">21 ngày</text><text x="311" y="31">đàn đơn</text><text x="311" y="47">tính đực</text></g>
<g stroke="#9b1c40" stroke-width="2.5"><path d="M104 35 H121"/><path d="M240 35 H257"/></g>
<g fill="#9b1c40"><path d="M130 35 l-9 -5 v10 z"/><path d="M266 35 l-9 -5 v10 z"/></g>
</svg></figure>
<h4>3. Bảo quản lạnh tinh trùng</h4>
<p>Chủ động sinh sản khi đực, cái <b>lệch pha</b>; vận chuyển tinh thay vì chở cá bố; đỡ phải lưu giữ nhiều cá đực để giữ dòng thuần; hạn chế <b>cận huyết</b>.</p>
<div class="tbl"><table>
<thead><tr><th></th><th>Ngắn hạn (tủ lạnh)</th><th>Dài hạn (nitrogen lỏng)</th></tr></thead>
<tbody>
<tr><td><b>Quy trình</b></td><td>Thu tinh → pha loãng với chất bảo quản → thêm kháng sinh → giữ <b>0–4 °C</b></td><td>Thu tinh → kiểm tra hoạt lực → pha chất bảo quản, <b>chất chống đông</b>, nạp cọng tinh → làm lạnh trong hơi nitrogen → nhúng nitrogen lỏng</td></tr>
<tr><td><b>Thời gian</b></td><td>Vài giờ đến một tháng</td><td>Lâu hơn nhiều</td></tr>
<tr><td><b>Phụ thuộc</b></td><td colspan="2">Loài cá, chất lượng tinh ban đầu, tỉ lệ pha loãng, chất bảo quản; dài hạn còn phụ thuộc cách hạ nhiệt</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Chỉ thị phân tử: <b>chọn sớm, chính xác</b>. Hormone: <b>LRHa, HCG, PG, GnRHa</b>. Rô phi đực: <b>17α-MT, 21 ngày</b>. Tinh trùng: <b>0–4 °C</b> hoặc <b>nitrogen lỏng</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Phải cho ăn hormone <b>ngay khi cá bột vừa tiêu hết noãn hoàng</b>, lúc giới tính chưa biệt hoá; cho cá lớn ăn thì không còn tác dụng.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Nuôi rô phi đơn tính đực vì đực lớn nhanh hơn và không đẻ tự do trong ao (tránh quá đông, cỡ nhỏ). Hormone chỉ dùng giai đoạn giống, cần tuân thủ quy định để bảo đảm an toàn thực phẩm, môi trường.</div>
`,
      ex: [
        { q: 'Vì sao rô phi nuôi thương phẩm thường chọn đàn đơn tính đực?',
          a: '<p>Cá đực lớn nhanh hơn cá cái; không sinh sản tự phát trong ao nên mật độ ổn định, cá đều cỡ, hiệu quả sử dụng thức ăn và lợi nhuận cao hơn.</p>' },
        { q: 'Nêu ưu điểm của chọn giống bằng chỉ thị phân tử so với chỉ nhìn ngoại hình.',
          a: '<p>Xác định đúng cá thể mang gene mong muốn ngay khi còn nhỏ, không phụ thuộc môi trường hay giới tính biểu hiện, rút ngắn nhiều thế hệ chọn lọc, tiết kiệm chi phí nuôi theo dõi.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Chỉ thị phân tử trong chọn giống thủy sản giúp', o: ['chọn đúng cá thể mang gene mong muốn ngay giai đoạn sớm.', 'làm cá không cần ăn.', 'thay nước ao tự động.', 'tăng độ mặn của nước.'], a: 0, why: 'Dựa trên DNA.' },
        { t: 'mc', lv: 1, q: 'Nhóm chất dùng kích thích cá sinh sản là', o: ['chlorine, iodine.', 'formol, vôi.', 'LRHa, HCG, PG, GnRHa.', 'NPK, urea.'], a: 2, why: 'Các hormone và chất tương tự.' },
        { t: 'mc', lv: 2, q: 'Để tạo đàn rô phi đơn tính đực, người ta', o: ['tiêm kháng sinh cho cá bố mẹ.', 'trộn 17α-methyltestosterone vào thức ăn cho cá bột vừa hết noãn hoàng, cho ăn 21 ngày.', 'nuôi cá ở 0 °C trong 21 ngày.', 'cho cá trưởng thành ăn thêm muối.'], a: 1, why: 'Tác động lúc giới tính chưa biệt hoá.' },
        { t: 'mc', lv: 2, q: 'Bảo quản ngắn hạn tinh trùng cá thường ở nhiệt độ', o: ['20–25 °C.', '35–37 °C.', '60 °C.', '0–4 °C.'], a: 3, why: 'Giữ trong tủ lạnh.' },
        { t: 'mc', lv: 2, q: 'Khi bảo quản dài hạn, tinh trùng được bảo vệ khỏi tổn thương do đóng băng nhờ', o: ['chất chống đông.', 'chất kích thích sinh trưởng thực vật.', 'phân bón.', 'phẩm màu.'], a: 0, why: 'Hạn chế tinh thể đá phá tế bào.' },
        { t: 'mc', lv: 3, q: 'Cá đực và cá cái một loài quý thành thục lệch pha. Giải pháp hợp lí là', o: ['bỏ hẳn vụ sinh sản.', 'thả thêm loài cá khác vào ao.', 'bảo quản lạnh tinh trùng để thụ tinh khi trứng chín.', 'cắt thức ăn của cá cái.'], a: 2, why: 'Chủ động thời điểm thụ tinh.' },
        { t: 'tf', lv: 2, q: 'Xét công nghệ sinh học trong nhân giống thủy sản.', it: [
          ['Chất kích thích sinh sản giúp sản xuất cá giống chủ động, quy mô lớn.', 1, 'Đúng.'],
          ['Có thể dùng kết hợp nhiều chất kích thích sinh sản.', 1, 'Đúng.'],
          ['Bảo quản trong nitrogen lỏng là bảo quản ngắn hạn.', 0, 'Sai. Đó là bảo quản dài hạn.'],
          ['Bảo quản tinh trùng góp phần hạn chế suy giảm di truyền do cận huyết.', 1, 'Đúng.']
        ] }
      ]
    }
  ]
});
