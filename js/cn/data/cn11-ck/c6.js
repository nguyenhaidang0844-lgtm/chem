/* Công nghệ 11 · Cơ khí · Chương 6 Động cơ đốt trong (Bài 17–20). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). Trang nguồn Bài 18 đặt nhầm tên kì cháy – giãn nở và kì thải, đã sửa theo nguyên lí động cơ;
   ngưỡng van hằng nhiệt trên trang nguồn không thống nhất (90 hay 95 độ C), dùng mốc 80 và 95 độ C và ghi chú khác nhau theo động cơ. */
CN.chapter({
  book: 'cn11-ck', ch: 6, title: 'Động cơ đốt trong',
  lead: 'Khái niệm, phân loại, cấu tạo chung; các khái niệm và nguyên lí động cơ 4 kì, 2 kì, thông số cơ bản; cơ cấu trục khuỷu – thanh truyền, phối khí; các hệ thống của động cơ.',
  lessons: [
    {
      no: 17, title: 'Đại cương về động cơ đốt trong',
      aim: 'Học xong bài này em cần: nêu được khái niệm động cơ đốt trong; phân loại động cơ pít tông; kể được các cơ cấu, hệ thống chính và một số bộ phận.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Trong động cơ đốt trong, nhiên liệu <b>cháy ngay trong xi lanh</b>; khí cháy giãn nở đẩy pít tông; cơ cấu tay quay – con trượt biến chuyển động thẳng thành chuyển động quay để kéo bánh xe.</div>

<h3>I. Khái niệm</h3>
<div class="box"><p><b>Động cơ đốt trong</b> là <b>động cơ nhiệt</b> mà quá trình đốt cháy nhiên liệu và biến nhiệt năng thành công cơ học <b>diễn ra trong xi lanh</b>. Khí cháy nhiệt độ, áp suất cao giãn nở đẩy pít tông; <b>cơ cấu tay quay – con trượt</b> biến chuyển động tịnh tiến của pít tông thành chuyển động quay của trục khuỷu.</p></div>

<h3>II. Phân loại động cơ pít tông (loại phổ biến nhất)</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Dựa vào</th><th>Các loại</th></tr></thead>
<tbody>
<tr><td><b>Nhiên liệu</b></td><td>Động cơ xăng, Diesel, gas</td></tr>
<tr><td><b>Số hành trình trong một chu trình</b></td><td>Động cơ 4 kì, động cơ 2 kì</td></tr>
<tr><td><b>Cách bố trí xi lanh</b></td><td>Thẳng hàng, chữ V, hình sao</td></tr>
</tbody></table></div>

<h3>III. Cấu tạo chung</h3>
<div class="tbl"><table>
<thead><tr><th>Nhóm</th><th>Gồm</th></tr></thead>
<tbody>
<tr><td><b>Hai cơ cấu</b></td><td>Cơ cấu <b>trục khuỷu – thanh truyền</b>; cơ cấu <b>phối khí</b></td></tr>
<tr><td><b>Thân máy, nắp máy</b></td><td>Nơi lắp các cơ cấu, hệ thống; cùng xi lanh, pít tông tạo không gian làm việc</td></tr>
<tr><td><b>Các hệ thống</b></td><td>Bôi trơn; làm mát; cung cấp nhiên liệu và không khí; <b>đánh lửa (chỉ động cơ xăng)</b>; khởi động; xử lí khí thải</td></tr>
</tbody></table></div>
<p>Một số bộ phận: xi lanh, thân máy, nắp máy, pít tông, xu páp nạp, xu páp thải, bu gi (động cơ xăng) hoặc vòi phun, các te chứa dầu bôi trơn.</p>
<div class="key"><b class="lbl">Ghi nhớ</b><b>2 cơ cấu:</b> trục khuỷu – thanh truyền, phối khí. Động cơ <b>Diesel không có hệ thống đánh lửa</b>. Phân loại theo nhiên liệu, số hành trình, bố trí xi lanh.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Động cơ điện <b>không phải</b> động cơ đốt trong. Động cơ hơi nước đốt nhiên liệu <b>bên ngoài</b> xi lanh nên cũng không phải động cơ đốt trong.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Bố trí xi lanh quyết định kích thước và độ êm: <b>thẳng hàng</b> đơn giản, dễ bảo dưỡng; <b>chữ V</b> ngắn gọn khi nhiều xi lanh (V6, V8); <b>hình sao</b> thường gặp ở máy bay cánh quạt vì gọn và làm mát gió tốt.</div>
`,
      ex: [
        { q: 'Vì sao động cơ Diesel không cần hệ thống đánh lửa?',
          a: '<p>Vì cuối kì nén, không khí bị nén đến nhiệt độ rất cao; nhiên liệu phun vào <b>tự bốc cháy</b> nên không cần tia lửa điện.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Động cơ đốt trong là loại', o: ['động cơ điện.', 'động cơ nhiệt.', 'động cơ thủy lực.', 'động cơ khí nén.'], a: 1, why: 'Đây là động cơ nhiệt: biến nhiệt năng của nhiên liệu cháy trong xi lanh thành công cơ học.' },
        { t: 'mc', lv: 1, q: 'Hai cơ cấu chính của động cơ đốt trong là', o: ['trục khuỷu – thanh truyền và phối khí.', 'lái và phanh.', 'treo và truyền lực.', 'cam và bánh răng côn.'], a: 0, why: 'Cơ cấu trục khuỷu – thanh truyền và cơ cấu phối khí.' },
        { t: 'mc', lv: 2, q: 'Hệ thống chỉ có ở động cơ xăng là', o: ['hệ thống bôi trơn.', 'hệ thống làm mát.', 'hệ thống khởi động.', 'hệ thống đánh lửa.'], a: 3, why: 'Đánh lửa dùng cho động cơ xăng; Diesel tự cháy.' },
        { t: 'mc', lv: 2, q: 'Phân loại động cơ thành 4 kì và 2 kì dựa vào', o: ['loại nhiên liệu.', 'cách bố trí xi lanh.', 'số hành trình pít tông trong một chu trình công tác.', 'màu sơn động cơ.'], a: 2, why: 'Dựa vào số hành trình trong một chu trình công tác.' },
        { t: 'mc', lv: 3, q: 'Động cơ có các xi lanh xếp thành hai dãy nghiêng với nhau là kiểu', o: ['thẳng hàng.', 'chữ V.', 'hình sao.', 'một xi lanh.'], a: 1, why: 'Hai dãy xi lanh nghiêng tạo hình chữ V.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về động cơ đốt trong.', it: [
          ['Quá trình đốt cháy và sinh công diễn ra trong xi lanh.', 1, 'Đúng.'],
          ['Cơ cấu tay quay – con trượt biến chuyển động quay của trục khuỷu thành nhiệt năng.', 0, 'Sai. Nó biến chuyển động tịnh tiến của pít tông thành chuyển động quay của trục khuỷu.'],
          ['Động cơ gas là một loại động cơ pít tông phân theo nhiên liệu.', 1, 'Đúng.'],
          ['Các te chứa dầu bôi trơn.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 18, title: 'Nguyên lí làm việc của động cơ đốt trong',
      aim: 'Học xong bài này em cần: nêu các khái niệm cơ bản (điểm chết, hành trình, các thể tích, tỉ số nén, chu trình, kì); trình bày nguyên lí động cơ xăng, Diesel 4 kì và 2 kì; tính được các thể tích, tỉ số nén và một số thông số.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Động cơ 4 kì "thở" theo nhịp: <b>hút vào – nén lại – nổ đẩy ra công – thải ra</b>. Mỗi nhịp pít tông đi một chiều, trục khuỷu quay nửa vòng.</div>

<h3>I. Một số khái niệm cơ bản</h3>
<div class="tbl"><table>
<thead><tr><th>Khái niệm</th><th>Định nghĩa</th><th>Công thức</th></tr></thead>
<tbody>
<tr><td><b>Điểm chết</b></td><td>Vị trí pít tông đổi chiều: <b>ĐCT</b> (trên), <b>ĐCD</b> (dưới)</td><td class="c">—</td></tr>
<tr><td><b>Hành trình S</b></td><td>Quãng đường giữa hai điểm chết</td><td class="c">S = 2R</td></tr>
<tr><td><b>Thể tích buồng cháy V<sub>c</sub></b></td><td>Giới hạn bởi nắp máy, xi lanh, đỉnh pít tông ở <b>ĐCT</b></td><td class="c">—</td></tr>
<tr><td><b>Thể tích công tác V<sub>s</sub></b></td><td>Giới hạn giữa hai điểm chết</td><td class="c">V<sub>s</sub> = πD<sup>2</sup>S/4</td></tr>
<tr><td><b>Thể tích toàn phần V<sub>a</sub></b></td><td>Không gian khi pít tông ở <b>ĐCD</b></td><td class="c">V<sub>a</sub> = V<sub>c</sub> + V<sub>s</sub></td></tr>
<tr><td><b>Thể tích công tác của động cơ</b></td><td>Tổng thể tích công tác các xi lanh (i xi lanh)</td><td class="c">V<sub>đc</sub> = V<sub>s</sub> · i</td></tr>
<tr><td><b>Tỉ số nén ε</b></td><td>Tỉ số thể tích toàn phần và buồng cháy</td><td class="c">ε = V<sub>a</sub>/V<sub>c</sub></td></tr>
<tr><td><b>Chu trình công tác</b></td><td>Các quá trình nạp, nén, cháy – giãn nở, thải nối tiếp</td><td class="c">—</td></tr>
<tr><td><b>Kì</b></td><td>Phần chu trình ứng với một hành trình. <b>4 kì</b> = 4 hành trình = 2 vòng trục khuỷu; <b>2 kì</b> = 2 hành trình = 1 vòng</td><td class="c">—</td></tr>
</tbody></table></div>

<h3>II. Động cơ xăng 4 kì</h3>
<figure class="fig"><svg viewBox="0 0 360 550" width="360" role="img" aria-label="Bốn kì làm việc của động cơ xăng bốn kì">
<defs><marker id="arw-l18d" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#c8301a"/></marker></defs>
<g transform="translate(0,0)"><text x="90" y="22" text-anchor="middle" font-size="16" font-weight="800" fill="#7a1633">1. Nạp</text><rect x="57" y="72" width="66" height="40" fill="#ffe6ee"/><g stroke="#2a0a14" stroke-width="3" fill="none"><path d="M55 190 V70 H62 M76 70 H104 M118 70 H125 V190"/></g><g stroke="#7a1633" stroke-width="5"><path d="M69 50 V82 M62 82 H76"/><path d="M111 38 V70 M104 70 H118"/></g><rect x="56" y="112" width="68" height="26" fill="#7a1633" stroke="#2a0a14" stroke-width="2"/><circle cx="90" cy="222" r="18" fill="none" stroke="#2a0a14" stroke-width="2"/><line x1="90" y1="125" x2="106" y2="213" stroke="#2a0a14" stroke-width="6"/><line x1="90" y1="222" x2="106" y2="213" stroke="#2a0a14" stroke-width="5"/><circle cx="90" cy="222" r="4" fill="#ffd166"/><line x1="36" y1="98" x2="36" y2="152" stroke="#c8301a" stroke-width="3" marker-end="url(#arw-l18d)"/><text x="90" y="262" text-anchor="middle" font-size="12" font-weight="700" fill="#2a0a14">xu páp nạp mở</text></g>
<g transform="translate(180,0)"><text x="90" y="22" text-anchor="middle" font-size="16" font-weight="800" fill="#7a1633">2. Nén</text><rect x="57" y="72" width="66" height="12" fill="#ffc2d4"/><g stroke="#2a0a14" stroke-width="3" fill="none"><path d="M55 190 V70 H62 M76 70 H104 M118 70 H125 V190"/></g><g stroke="#7a1633" stroke-width="5"><path d="M69 38 V70 M62 70 H76"/><path d="M111 38 V70 M104 70 H118"/></g><rect x="56" y="84" width="68" height="26" fill="#7a1633" stroke="#2a0a14" stroke-width="2"/><circle cx="90" cy="222" r="18" fill="none" stroke="#2a0a14" stroke-width="2"/><line x1="90" y1="97" x2="80" y2="207" stroke="#2a0a14" stroke-width="6"/><line x1="90" y1="222" x2="80" y2="207" stroke="#2a0a14" stroke-width="5"/><circle cx="90" cy="222" r="4" fill="#ffd166"/><line x1="36" y1="152" x2="36" y2="98" stroke="#c8301a" stroke-width="3" marker-end="url(#arw-l18d)"/><text x="90" y="262" text-anchor="middle" font-size="12" font-weight="700" fill="#2a0a14">đóng kín, bu gi bật</text></g>
<g transform="translate(0,280)"><text x="90" y="22" text-anchor="middle" font-size="16" font-weight="800" fill="#7a1633">3. Cháy – giãn nở</text><rect x="57" y="72" width="66" height="40" fill="#ffd166"/><polygon points="90,74 94,84 104,86 96,92 99,102 90,96 81,102 84,92 76,86 86,84" fill="#c8301a"/><g stroke="#2a0a14" stroke-width="3" fill="none"><path d="M55 190 V70 H62 M76 70 H104 M118 70 H125 V190"/></g><g stroke="#7a1633" stroke-width="5"><path d="M69 38 V70 M62 70 H76"/><path d="M111 38 V70 M104 70 H118"/></g><rect x="56" y="112" width="68" height="26" fill="#7a1633" stroke="#2a0a14" stroke-width="2"/><circle cx="90" cy="222" r="18" fill="none" stroke="#2a0a14" stroke-width="2"/><line x1="90" y1="125" x2="106" y2="213" stroke="#2a0a14" stroke-width="6"/><line x1="90" y1="222" x2="106" y2="213" stroke="#2a0a14" stroke-width="5"/><circle cx="90" cy="222" r="4" fill="#ffd166"/><line x1="36" y1="98" x2="36" y2="152" stroke="#c8301a" stroke-width="3" marker-end="url(#arw-l18d)"/><text x="90" y="262" text-anchor="middle" font-size="12" font-weight="700" fill="#2a0a14">đóng kín, sinh công</text></g>
<g transform="translate(180,280)"><text x="90" y="22" text-anchor="middle" font-size="16" font-weight="800" fill="#7a1633">4. Thải</text><rect x="57" y="72" width="66" height="28" fill="#e3d3d9"/><g stroke="#2a0a14" stroke-width="3" fill="none"><path d="M55 190 V70 H62 M76 70 H104 M118 70 H125 V190"/></g><g stroke="#7a1633" stroke-width="5"><path d="M69 38 V70 M62 70 H76"/><path d="M111 50 V82 M104 82 H118"/></g><rect x="56" y="100" width="68" height="26" fill="#7a1633" stroke="#2a0a14" stroke-width="2"/><circle cx="90" cy="222" r="18" fill="none" stroke="#2a0a14" stroke-width="2"/><line x1="90" y1="113" x2="74" y2="213" stroke="#2a0a14" stroke-width="6"/><line x1="90" y1="222" x2="74" y2="213" stroke="#2a0a14" stroke-width="5"/><circle cx="90" cy="222" r="4" fill="#ffd166"/><line x1="36" y1="152" x2="36" y2="98" stroke="#c8301a" stroke-width="3" marker-end="url(#arw-l18d)"/><text x="90" y="262" text-anchor="middle" font-size="12" font-weight="700" fill="#2a0a14">xu páp thải mở</text></g>
</svg><figcaption>Mũi tên đỏ: chiều chuyển động của pít tông. Xu páp trái là nạp, phải là thải.</figcaption></figure>
<div class="tbl"><table>
<thead><tr><th>Kì</th><th>Pít tông</th><th class="c">Góc trục khuỷu</th><th class="c">Xu páp nạp</th><th class="c">Xu páp thải</th><th>Diễn biến</th></tr></thead>
<tbody>
<tr><td><b>Nạp</b></td><td>ĐCT → ĐCD</td><td class="c">0 – 180°</td><td class="c">Mở</td><td class="c">Đóng</td><td>Áp suất giảm, <b>hòa khí</b> được hút vào xi lanh</td></tr>
<tr><td><b>Nén</b></td><td>ĐCD → ĐCT</td><td class="c">180 – 360°</td><td class="c">Đóng</td><td class="c">Đóng</td><td>Hòa khí bị nén; gần ĐCT <b>bu gi</b> bật tia lửa</td></tr>
<tr><td><b>Cháy – giãn nở</b></td><td>ĐCT → ĐCD</td><td class="c">360 – 540°</td><td class="c">Đóng</td><td class="c">Đóng</td><td>Khí cháy giãn nở đẩy pít tông, <b>sinh công</b></td></tr>
<tr><td><b>Thải</b></td><td>ĐCD → ĐCT</td><td class="c">540 – 720°</td><td class="c">Đóng</td><td class="c">Mở</td><td>Khí cháy bị đẩy ra ngoài</td></tr>
</tbody></table></div>
<p><b>Diesel 4 kì</b> tương tự, khác: kì nạp <b>chỉ nạp không khí</b>; cuối kì nén <b>phun nhiên liệu áp suất cao</b>, hỗn hợp <b>tự cháy</b>, không cần bu gi.</p>

<h3>III. Động cơ 2 kì</h3>
<ul>
<li>Pít tông đóng mở các <b>cửa khí</b> (cửa nạp, quét, thải); hòa khí được <b>nén sơ bộ trong các te</b> rồi mới vào xi lanh; nhiên liệu <b>pha dầu bôi trơn</b>.</li>
<li><b>Kì 1</b> (ĐCT → ĐCD): cháy – giãn nở, rồi thải tự do khi cửa thải mở, quét khí và nạp hòa khí mới qua cửa quét.</li>
<li><b>Kì 2</b> (ĐCD → ĐCT): tiếp tục quét – nạp đến khi đóng cửa quét, lọt khí qua cửa thải, nén khi cửa thải đóng, bu gi bật ở cuối; đồng thời cửa nạp mở hút hòa khí vào các te.</li>
<li><b>Diesel 2 kì</b>: nạp <b>không khí</b> (qua máy nén hoặc tua bin), cuối nén phun nhiên liệu, tự cháy.</li>
</ul>

<h3>IV. Thông số cơ bản</h3>
<div class="tbl"><table>
<thead><tr><th>Thông số</th><th>Ý nghĩa</th><th>Công thức</th></tr></thead>
<tbody>
<tr><td><b>Mô men có ích M<sub>e</sub></b> (N·m)</td><td>Khả năng chịu tải tức thời</td><td class="c">N<sub>e</sub> = M<sub>e</sub> · ω = M<sub>e</sub> · πn/30 (W)</td></tr>
<tr><td><b>Công suất có ích N<sub>e</sub></b> (kW)</td><td>Công suất đo ở đầu ra trục khuỷu (vài kW đến hàng vạn kW)</td><td class="c">N<sub>e</sub> ≈ M<sub>e</sub> · n / 9550</td></tr>
<tr><td><b>Hiệu suất có ích η<sub>e</sub></b></td><td>Phần nhiệt nhiên liệu thành công suất có ích, thường 15 – 50 %</td><td class="c">η<sub>e</sub> = Q<sub>e</sub> / Q<sub>ct</sub></td></tr>
<tr><td><b>Suất tiêu thụ nhiên liệu g<sub>e</sub></b> (g/kW·h)</td><td>Nhiên liệu cho mỗi đơn vị công; càng nhỏ càng tiết kiệm</td><td class="c">g<sub>e</sub> = G<sub>nl</sub> / N<sub>e</sub></td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>4 kì = <b>2 vòng</b> trục khuỷu (720°), chỉ <b>kì cháy – giãn nở sinh công</b>. 2 kì = <b>1 vòng</b>. ε = V<sub>a</sub>/V<sub>c</sub>; V<sub>a</sub> = V<sub>c</sub> + V<sub>s</sub>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><ul>
<li>Diesel nạp <b>không khí</b>, động cơ xăng dùng bộ chế hòa khí nạp <b>hòa khí</b>.</li>
<li>Bu gi bật ở <b>cuối kì nén</b> (trước ĐCT), không phải đầu kì cháy.</li>
<li>V<sub>a</sub> ứng với pít tông ở <b>ĐCD</b>, V<sub>c</sub> ở <b>ĐCT</b>.</li>
</ul></div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Tỉ số nén động cơ Diesel (thường khoảng 15 – 22) cao hơn nhiều động cơ xăng (khoảng 8 – 12) vì cần nén không khí đủ nóng để nhiên liệu tự cháy; nén cao cho hiệu suất cao hơn nhưng đòi chi tiết bền, nặng hơn. Động cơ 2 kì công suất riêng cao nhưng hao nhiên liệu, khí thải nhiều vì một phần hòa khí lọt theo khí quét.</div>
`,
      ex: [
        { q: 'Động cơ 4 xi lanh có D = 80 mm, S = 90 mm, V<sub>c</sub> = 50 cm<sup>3</sup>. Tính bán kính quay trục khuỷu, V<sub>s</sub>, thể tích công tác của động cơ, tỉ số nén.',
          a: '<p>R = S/2 = <b>45 mm</b>. V<sub>s</sub> = π · 8<sup>2</sup> · 9 / 4 ≈ <b>452 cm<sup>3</sup></b>. V<sub>đc</sub> = 4 · 452 ≈ <b>1810 cm<sup>3</sup></b> (khoảng 1,8 lít). ε = (50 + 452)/50 ≈ <b>10</b>.</p>' },
        { q: 'Động cơ phát M<sub>e</sub> = 100 N·m ở n = 4000 vòng/phút, tiêu thụ 12 kg nhiên liệu mỗi giờ. Tính N<sub>e</sub> và g<sub>e</sub>.',
          a: '<p>N<sub>e</sub> ≈ 100 · 4000 / 9550 ≈ <b>41,9 kW</b>. g<sub>e</sub> = 12000 g/h : 41,9 kW ≈ <b>286 g/kW·h</b>.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Động cơ 4 kì hoàn thành một chu trình công tác khi trục khuỷu quay', o: ['1 vòng.', 'nửa vòng.', '2 vòng.', '4 vòng.'], a: 2, why: 'Bốn hành trình ứng với 2 vòng trục khuỷu (720°).' },
        { t: 'mc', lv: 1, q: 'Trong kì nạp của động cơ Diesel, khí được nạp vào xi lanh là', o: ['hòa khí.', 'không khí.', 'khí thải.', 'dầu Diesel hóa hơi hoàn toàn.'], a: 1, why: 'Diesel chỉ nạp không khí; nhiên liệu phun cuối kì nén.' },
        { t: 'mc', lv: 2, q: 'Trong kì nén của động cơ xăng 4 kì', o: ['xu páp nạp mở, xu páp thải đóng.', 'xu páp thải mở, xu páp nạp đóng.', 'cả hai xu páp mở.', 'cả hai xu páp đóng.'], a: 3, why: 'Nén cần buồng kín nên cả hai xu páp đóng.' },
        { t: 'mc', lv: 2, q: 'Kì sinh công của động cơ 4 kì là', o: ['kì cháy – giãn nở.', 'kì nạp.', 'kì nén.', 'kì thải.'], a: 0, why: 'Chỉ kì cháy – giãn nở khí đẩy pít tông sinh công.' },
        { t: 'mc', lv: 3, q: 'Một xi lanh có V<sub>c</sub> = 40 cm<sup>3</sup>, V<sub>s</sub> = 360 cm<sup>3</sup>. Tỉ số nén bằng', o: ['9.', '8.', '10.', '11.'], a: 2, why: 'ε = (40 + 360)/40 = 10.' },
        { t: 'mc', lv: 3, q: 'Động cơ 2 xi lanh, hành trình S = 100 mm. Bán kính quay của trục khuỷu là', o: ['100 mm.', '50 mm.', '200 mm.', '25 mm.'], a: 1, why: 'S = 2R nên R = 50 mm.' },
        { t: 'tf', lv: 2, q: 'Xét nguyên lí động cơ đốt trong.', it: [
          ['Động cơ 2 kì dùng pít tông đóng mở các cửa khí.', 1, 'Đúng.'],
          ['Ở động cơ Diesel, nhiên liệu được đốt bằng tia lửa từ bu gi.', 0, 'Sai. Nhiên liệu tự cháy do không khí nén nóng.'],
          ['Thể tích toàn phần bằng tổng thể tích buồng cháy và thể tích công tác.', 1, 'Đúng. Va = Vc + Vs.'],
          ['Suất tiêu thụ nhiên liệu càng lớn thì động cơ càng tiết kiệm.', 0, 'Sai. ge càng nhỏ càng tiết kiệm.']
        ] }
      ]
    },
    {
      no: 19, title: 'Các cơ cấu trong động cơ đốt trong',
      aim: 'Học xong bài này em cần: nêu cấu tạo, nhiệm vụ các chi tiết của cơ cấu trục khuỷu – thanh truyền; trình bày nhiệm vụ, phân loại, nguyên lí cơ cấu phối khí; nêu đặc điểm thân máy, nắp máy.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Cơ cấu <b>trục khuỷu – thanh truyền</b> như đôi chân đạp xe: đẩy thẳng thành quay. Cơ cấu <b>phối khí</b> như van thở: mở đúng lúc cho khí vào, khí ra.</div>

<h3>I. Cơ cấu trục khuỷu – thanh truyền</h3>
<div class="tbl"><table>
<thead><tr><th>Chi tiết</th><th>Nhiệm vụ</th><th>Cấu tạo</th></tr></thead>
<tbody>
<tr><td><b>Pít tông</b></td><td>Cùng xi lanh, nắp máy tạo không gian làm việc; nhận lực khí cháy truyền cho trục khuỷu (kì nổ), nhận lực từ trục khuỷu ở các kì còn lại</td><td><b>Đỉnh</b> (bằng, lồi, lõm), <b>đầu</b> (rãnh xéc măng khí, xéc măng dầu), <b>thân</b> (dẫn hướng, lỗ lắp chốt)</td></tr>
<tr><td><b>Thanh truyền</b></td><td>Nối pít tông với trục khuỷu, truyền lực</td><td><b>Đầu nhỏ</b> (lắp chốt pít tông), <b>thân</b>, <b>đầu to</b> (lắp chốt khuỷu, thường hai nửa ghép bu lông); có bạc lót hoặc ổ bi</td></tr>
<tr><td><b>Trục khuỷu</b></td><td>Nhận lực từ thanh truyền tạo mô men quay cho máy công tác; kéo pít tông ở kì không sinh công; dẫn động cơ cấu, hệ thống khác</td><td>Đầu trục, <b>cổ khuỷu</b> (trục quay), <b>chốt khuỷu</b> (lắp đầu to), <b>má khuỷu</b> (nối cổ và chốt), <b>đối trọng</b> (cân bằng), đuôi trục (lắp bánh đà)</td></tr>
<tr><td><b>Bánh đà</b></td><td>Giữ độ không đồng đều của tốc độ quay trong giới hạn cho phép; lắp vành răng khởi động</td><td>Dạng đĩa, vành, chậu hoặc vành có nan hoa</td></tr>
</tbody></table></div>

<h3>II. Cơ cấu phối khí</h3>
<p><b>Nhiệm vụ:</b> đóng, mở cửa nạp và cửa thải <b>đúng thời điểm</b>. Động cơ 2 kì dùng <b>van trượt</b> (pít tông đóng mở cửa); động cơ 4 kì thường dùng <b>xu páp</b>.</p>
<div class="tbl narrow"><table>
<thead><tr><th></th><th>Xu páp treo</th><th>Xu páp đặt</th></tr></thead>
<tbody>
<tr><td><b>Vị trí xu páp</b></td><td>Trên nắp máy</td><td>Trong thân máy</td></tr>
<tr><td><b>Dẫn động</b></td><td>Cam → con đội → đũa đẩy → cò mổ → xu páp</td><td>Con đội dẫn động xu páp trực tiếp</td></tr>
<tr><td><b>Cấu tạo</b></td><td>Phức tạp hơn</td><td>Đơn giản hơn; nắp máy đơn giản</td></tr>
</tbody></table></div>
<p>Trục cam được trục khuỷu dẫn động (qua xích, đai hoặc bánh răng); <b>số vòng quay trục cam bằng 1/2 trục khuỷu</b>. Vấu cam đẩy làm xu páp mở; qua đỉnh cam, <b>lò xo</b> đóng xu páp.</p>

<h3>III. Thân máy, nắp máy</h3>
<ul>
<li><b>Thân máy:</b> chứa hầu hết cụm chi tiết (trục khuỷu, truyền động, bơm…); xi lanh lắp rời hoặc đúc liền; làm mát bằng nước có <b>áo nước</b>, làm mát bằng không khí có <b>cánh tản nhiệt</b>.</li>
<li><b>Nắp máy:</b> cùng xi lanh và đỉnh pít tông tạo <b>buồng cháy</b>; lắp bu gi hoặc vòi phun, đường nạp, thải, áo nước hoặc cánh tản nhiệt.</li>
</ul>
<div class="key"><b class="lbl">Ghi nhớ</b>Trục cam quay <b>bằng nửa</b> trục khuỷu. Cổ khuỷu = trục quay; chốt khuỷu = chỗ lắp đầu to; đối trọng = cân bằng; bánh đà = giữ quay đều.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Đầu <b>nhỏ</b> thanh truyền lắp <b>chốt pít tông</b>, đầu <b>to</b> lắp <b>chốt khuỷu</b>: hay bị đảo. Áo nước dành cho làm mát bằng nước, cánh tản nhiệt cho làm mát gió.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Vì trong một chu trình 4 kì (2 vòng trục khuỷu) mỗi xu páp chỉ mở <b>một lần</b>, nên trục cam phải quay <b>1 vòng</b>: tỉ số truyền từ trục khuỷu sang trục cam là 2 : 1 (bánh răng cam có số răng gấp đôi bánh răng khuỷu). Thực tế xu páp mở sớm, đóng muộn một góc so với điểm chết để nạp đầy, thải sạch.</div>
`,
      ex: [
        { q: 'Trục khuỷu quay 3600 vòng/phút. Trục cam quay bao nhiêu vòng/phút? Trong 1 phút mỗi xu páp nạp mở mấy lần?',
          a: '<p>Trục cam: <b>1800 vòng/phút</b>. Mỗi vòng trục cam mở xu páp một lần nên mỗi xu páp nạp mở <b>1800 lần/phút</b>.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Đầu to của thanh truyền được lắp với', o: ['chốt pít tông.', 'bánh đà.', 'chốt khuỷu.', 'trục cam.'], a: 2, why: 'Đầu to nối chốt khuỷu, đầu nhỏ nối chốt pít tông.' },
        { t: 'mc', lv: 1, q: 'Số vòng quay của trục cam so với trục khuỷu ở động cơ 4 kì là', o: ['bằng 1/2.', 'bằng nhau.', 'gấp đôi.', 'gấp bốn.'], a: 0, why: 'n cam = n khuỷu / 2.' },
        { t: 'mc', lv: 2, q: 'Rãnh lắp xéc măng nằm ở phần nào của pít tông?', o: ['Thân pít tông.', 'Đầu pít tông.', 'Chốt pít tông.', 'Đối trọng.'], a: 1, why: 'Đầu pít tông có rãnh lắp xéc măng khí và dầu.' },
        { t: 'mc', lv: 2, q: 'Bộ phận giúp trục khuỷu quay đều và mang vành răng khởi động là', o: ['xu páp.', 'con đội.', 'đũa đẩy.', 'bánh đà.'], a: 3, why: 'Bánh đà tích năng lượng, giữ quay đều, có vành răng khởi động.' },
        { t: 'mc', lv: 3, q: 'Cơ cấu phối khí có xu páp đặt khác xu páp treo ở chỗ', o: ['không có trục cam.', 'con đội dẫn động trực tiếp xu páp, không cần đũa đẩy và cò mổ.', 'dùng cho động cơ điện.', 'xu páp đặt trên nắp máy.'], a: 1, why: 'Xu páp đặt nằm trong thân máy, con đội tác động trực tiếp.' },
        { t: 'tf', lv: 2, q: 'Xét các cơ cấu của động cơ.', it: [
          ['Pít tông cùng xi lanh và nắp máy tạo thành không gian làm việc.', 1, 'Đúng.'],
          ['Đối trọng trên trục khuỷu giúp cân bằng chuyển động.', 1, 'Đúng.'],
          ['Động cơ 2 kì bắt buộc dùng cơ cấu phối khí xu páp treo.', 0, 'Sai. Động cơ 2 kì thường dùng van trượt (cửa khí).'],
          ['Xu páp đóng lại nhờ lực đàn hồi của lò xo.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 20, title: 'Các hệ thống trong động cơ đốt trong',
      aim: 'Học xong bài này em cần: nêu nhiệm vụ, phân loại, nguyên lí của các hệ thống bôi trơn, làm mát, nhiên liệu, khởi động, đánh lửa, xử lí khí thải.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Động cơ muốn chạy lâu cần: <b>dầu để trơn</b>, <b>nước (hoặc gió) để mát</b>, <b>nhiên liệu và không khí để cháy</b>, <b>cái đề để khởi động</b>, <b>tia lửa</b> (máy xăng) và <b>bộ lọc khí thải</b>.</div>

<h3>I. Hệ thống bôi trơn</h3>
<p><b>Nhiệm vụ:</b> giảm ma sát và nhiệt giữa các chi tiết. <b>Loại:</b> vung té, bôi trơn qua nhiên liệu (pha dầu vào xăng, ở động cơ 2 kì), <b>cưỡng bức</b> (hầu hết động cơ hiện nay).</p>
<p><b>Bôi trơn cưỡng bức:</b> bơm hút dầu từ <b>các te</b> qua lưới lọc → bầu lọc → đường dầu chính → bề mặt chi tiết → chảy về các te. <b>Van an toàn</b> mở khi áp suất dầu quá cao hoặc bầu lọc tắc; khi dầu quá nóng, dầu được đưa qua két làm mát trước khi bôi trơn.</p>

<h3>II. Hệ thống làm mát</h3>
<p><b>Nhiệm vụ:</b> giữ nhiệt độ chi tiết trong giới hạn cho phép. <b>Loại:</b> bằng <b>không khí</b> hoặc bằng <b>chất lỏng</b> (bốc hơi, đối lưu tự nhiên, <b>tuần hoàn cưỡng bức</b>, phổ biến trên ô tô).</p>
<div class="tbl narrow"><table>
<thead><tr><th>Nhiệt độ nước</th><th>Van hằng nhiệt</th><th>Đường đi của nước</th></tr></thead>
<tbody>
<tr><td>Dưới 80 °C</td><td>Đóng đường ra két</td><td>Về thẳng bơm để máy nhanh ấm</td></tr>
<tr><td>80 – 95 °C</td><td>Mở cả hai đường</td><td>Một phần qua két, một phần về bơm</td></tr>
<tr><td>Trên khoảng 95 °C</td><td>Mở hoàn toàn ra két, đóng đường tắt</td><td>Toàn bộ qua két được quạt gió làm mát rồi về bơm</td></tr>
</tbody></table></div>
<p><b>Làm mát bằng không khí</b> (thường ở xe máy): cánh tản nhiệt bao quanh xi lanh, nắp máy; động cơ nhiều xi lanh có thêm quạt gió (dẫn động từ trục khuỷu) và tấm hướng gió.</p>

<h3>III. Hệ thống nhiên liệu</h3>
<div class="tbl"><table>
<thead><tr><th>Động cơ</th><th>Loại</th><th>Nguyên lí chính</th></tr></thead>
<tbody>
<tr><td><b>Xăng – chế hòa khí</b></td><td>Thế hệ cũ, đơn giản</td><td>Xăng bơm qua lọc vào buồng phao; không khí qua <b>họng khuếch tán</b> hút xăng, tạo hòa khí; <b>bướm ga</b> điều chỉnh lượng nạp</td></tr>
<tr><td><b>Xăng – phun xăng</b></td><td>Hiện đại</td><td>Bơm → lọc → bộ điều chỉnh áp suất → <b>vòi phun</b> phun vào đường ống nạp; <b>bộ điều khiển phun</b> dựa vào cảm biến để định lượng</td></tr>
<tr><td><b>Diesel</b></td><td>Thông thường; điều khiển điện tử</td><td>Không khí qua lọc vào xi lanh kì nạp; dầu qua lọc, <b>bơm cao áp</b>, phun vào cuối kì nén, tự cháy</td></tr>
</tbody></table></div>

<h3>IV. Khởi động, đánh lửa, xử lí khí thải</h3>
<ul>
<li><b>Khởi động:</b> quay trục khuỷu đến tốc độ đủ tự nổ. Bốn loại: <b>bằng tay, động cơ điện</b> (phổ biến ô tô, xe máy), <b>động cơ phụ, khí nén</b>. Bật khóa: rơ le đưa bánh răng khởi động ăn khớp bánh đà và đóng tiếp điểm cấp điện; máy nổ thì ngắt khóa, lò xo đưa bánh răng ra.</li>
<li><b>Đánh lửa</b> (động cơ xăng): tạo tia lửa năng lượng cao <b>đúng thời điểm</b>; loại thường (tiếp điểm) và điện tử. Hệ thường dùng ắc quy: dòng sơ cấp qua khóa điện, tiếp điểm do cam điều khiển; tiếp điểm mở thì phát tia lửa ở bu gi (qua biến áp đánh lửa); <b>tụ điện</b> mắc song song tiếp điểm để giảm tia lửa, tăng tuổi thọ.</li>
<li><b>Xử lí khí thải:</b> giảm chất độc hại trước khi thải. Diesel: <b>luân hồi khí thải EGR</b> (giảm NO<sub>x</sub>) kết hợp bộ xúc tác oxi hóa <b>DOC</b> và bộ lọc hạt <b>DPF</b> (giữ muội than). Xăng: thường dùng <b>bộ xúc tác ba thành phần</b> (CO, hydrocarbon → CO<sub>2</sub>, H<sub>2</sub>O; NO<sub>x</sub> → N<sub>2</sub>).</li>
</ul>
<div class="key"><b class="lbl">Ghi nhớ</b>Phổ biến: bôi trơn <b>cưỡng bức</b>, làm mát nước <b>tuần hoàn cưỡng bức</b> (ô tô), khởi động bằng <b>động cơ điện</b>. Van hằng nhiệt điều tiết nước qua két theo nhiệt độ.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Khi máy <b>còn lạnh</b>, nước <b>không qua két</b>. Van an toàn trong bôi trơn mở khi <b>áp suất quá cao hoặc lọc tắc</b>, không phải khi thiếu dầu. Ngưỡng nhiệt độ van hằng nhiệt có thể khác nhau tùy động cơ và tài liệu.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Phun xăng điện tử hơn chế hòa khí ở chỗ định lượng theo <b>nhiều tín hiệu cảm biến</b> (tốc độ, tải, nhiệt độ, oxygen trong khí xả), giữ hòa khí gần tỉ lệ lí tưởng nên tiết kiệm nhiên liệu và giúp bộ xúc tác ba thành phần làm việc hiệu quả.</div>
`,
      ex: [
        { q: 'Đồng hồ báo nhiệt độ nước làm mát tăng cao bất thường. Nêu ba nguyên nhân có thể trong hệ thống làm mát bằng nước.',
          a: '<ul><li>Thiếu nước do rò rỉ.</li><li>Van hằng nhiệt kẹt đóng nên nước không qua két.</li><li>Quạt gió hoặc bơm nước hỏng, két bị bẩn tắc (giảm trao đổi nhiệt).</li></ul>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Phương pháp bôi trơn được dùng ở hầu hết động cơ đốt trong hiện nay là', o: ['vung té.', 'cưỡng bức.', 'pha dầu vào xăng.', 'nhỏ giọt bằng tay.'], a: 1, why: 'Bôi trơn cưỡng bức được dùng phổ biến nhất.' },
        { t: 'mc', lv: 1, q: 'Hệ thống khởi động phổ biến trên ô tô, xe máy là khởi động bằng', o: ['tay.', 'khí nén.', 'động cơ phụ.', 'động cơ điện.'], a: 3, why: 'Khởi động bằng động cơ điện.' },
        { t: 'mc', lv: 2, q: 'Khi nhiệt độ nước làm mát dưới 80 °C, nước sau khi ra khỏi động cơ', o: ['đi thẳng về bơm, không qua két.', 'toàn bộ qua két.', 'xả ra ngoài.', 'đi vào các te dầu.'], a: 0, why: 'Van hằng nhiệt đóng đường ra két để động cơ nhanh đạt nhiệt độ làm việc.' },
        { t: 'mc', lv: 2, q: 'Trong hệ thống phun xăng, bộ phận điều khiển lượng xăng phun dựa trên tín hiệu cảm biến là', o: ['buồng phao.', 'họng khuếch tán.', 'bộ điều khiển phun.', 'bầu lọc khí.'], a: 2, why: 'Bộ điều khiển phun nhận tín hiệu cảm biến và điều khiển vòi phun.' },
        { t: 'mc', lv: 3, q: 'Tụ điện mắc song song với tiếp điểm trong hệ thống đánh lửa thường nhằm', o: ['giảm tia lửa ở tiếp điểm, tăng tuổi thọ.', 'bơm nhiên liệu.', 'làm mát bu gi.', 'quay trục khuỷu.'], a: 0, why: 'Tụ giảm hồ quang tại tiếp điểm khi mở.' },
        { t: 'tf', lv: 2, q: 'Xét các hệ thống của động cơ.', it: [
          ['Bộ lọc hạt DPF dùng để giữ lại muội than trong khí thải động cơ Diesel.', 1, 'Đúng.'],
          ['Hệ thống làm mát bằng không khí thường có cánh tản nhiệt quanh xi lanh.', 1, 'Đúng.'],
          ['Hệ thống đánh lửa được dùng cho động cơ Diesel.', 0, 'Sai. Diesel tự cháy, không cần đánh lửa.'],
          ['Van an toàn trong hệ thống bôi trơn mở khi áp suất dầu quá cao hoặc bầu lọc bị tắc.', 1, 'Đúng.']
        ] }
      ]
    }
  ]
});
