/* Công nghệ 12 · Điện – điện tử · Chương 2 Hệ thống điện quốc gia (Bài 3–7). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). Sai số tần số lưới hạ áp trên trang nguồn ghi ±5 % là bất thường, bài ghi chú cần đối chiếu SGK. */
CN.chapter({
  book: 'cn12-ddt', ch: 2, title: 'Hệ thống điện quốc gia',
  lead: 'Mạch điện xoay chiều ba pha; cấu trúc hệ thống điện quốc gia và các cấp điện áp; các phương pháp sản xuất điện; mạng điện sản xuất quy mô nhỏ và mạng điện hạ áp dùng trong sinh hoạt.',
  lessons: [
    {
      no: 3, title: 'Mạch điện xoay chiều ba pha',
      aim: 'Học xong bài này em cần: nêu được dòng điện xoay chiều một pha, ba pha; nguyên lí tạo điện ba pha; cách nối nguồn, tải hình sao, tam giác; tính điện áp, dòng điện dây và pha ở mạch ba pha đối xứng.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Điện ba pha giống ba người đạp xe lệch nhịp nhau một phần ba vòng: lúc nào cũng có người đang đạp mạnh nên chuyển động <b>đều và khỏe</b>. Cách "buộc" ba pha với nhau (sao hay tam giác) quyết định điện áp và dòng điện.</div>

<h3>I. Dòng điện xoay chiều một pha (nhắc lại)</h3>
<div class="box"><p>Là dòng điện biến thiên tuần hoàn theo hình sin: <b>i = I<sub>m</sub> sin(ωt + ψ)</b>.</p></div>
<div class="tbl narrow"><table>
<thead><tr><th>Đại lượng</th><th>Công thức</th></tr></thead>
<tbody>
<tr><td>Giá trị hiệu dụng</td><td>I = I<sub>m</sub>/√2</td></tr>
<tr><td>Chu kì, tần số</td><td>T = 2π/ω; f = 1/T</td></tr>
<tr><td>Cảm kháng, dung kháng</td><td>X<sub>L</sub> = 2πfL; X<sub>C</sub> = 1/(2πfC); X = X<sub>L</sub> – X<sub>C</sub></td></tr>
<tr><td>Tổng trở, góc lệch pha</td><td>z = √(R<sup>2</sup> + X<sup>2</sup>); tan φ = X/R</td></tr>
</tbody></table></div>

<h3>II. Dòng điện xoay chiều ba pha</h3>
<p><b>Mạch ba pha</b> gồm <b>nguồn ba pha, đường dây ba pha, tải ba pha</b>. <b>Máy phát ba pha:</b> stator là lõi thép có rãnh đặt ba cuộn dây AX, BY, CZ giống nhau, <b>lệch nhau 120°</b>; rotor là nam châm điện quay đều, sinh ba sức điện động <b>cùng biên độ, cùng tần số, lệch pha 2π/3</b>.</p>

<h3>III. Cách nối và quan hệ dây – pha</h3>
<figure class="fig"><svg viewBox="0 0 360 215" width="360" role="img" aria-label="Cách nối tải ba pha hình sao và hình tam giác">
<text x="90" y="16" text-anchor="middle" font-size="14" font-weight="800" fill="#7a1633">Nối sao (Y)</text><text x="270" y="16" text-anchor="middle" font-size="14" font-weight="800" fill="#7a1633">Nối tam giác (Δ)</text>
<g stroke="#2a0a14" stroke-width="3" fill="none"><path d="M90 120 V42 M90 120 L30 170 M90 120 L150 170"/><path d="M270 42 L210 170 L330 170 Z"/></g>
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="-15" y="-7" width="30" height="14" transform="translate(90,81) rotate(90)"/><rect x="-15" y="-7" width="30" height="14" transform="translate(60,145) rotate(-40)"/><rect x="-15" y="-7" width="30" height="14" transform="translate(120,145) rotate(40)"/><rect x="-15" y="-7" width="30" height="14" transform="translate(240,106) rotate(-65)"/><rect x="-15" y="-7" width="30" height="14" transform="translate(300,106) rotate(65)"/><rect x="-15" y="-7" width="30" height="14" transform="translate(270,170)"/></g>
<g fill="#2a0a14"><circle cx="90" cy="120" r="4"/><circle cx="90" cy="42" r="4"/><circle cx="30" cy="170" r="4"/><circle cx="150" cy="170" r="4"/><circle cx="270" cy="42" r="4"/><circle cx="210" cy="170" r="4"/><circle cx="330" cy="170" r="4"/></g>
<g font-size="13" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="90" y="34">A</text><text x="18" y="184">B</text><text x="162" y="184">C</text><text x="104" y="117">O</text><text x="270" y="34">A</text><text x="198" y="184">B</text><text x="342" y="184">C</text></g>
<g font-size="12" font-weight="700" fill="#c8301a" text-anchor="middle"><text x="90" y="207">Id = Ip · Ud = √3 Up</text><text x="270" y="207">Id = √3 Ip · Ud = Up</text></g>
</svg><figcaption>Sao: nối ba điểm cuối X, Y, Z thành điểm trung tính O. Tam giác: điểm cuối pha này nối điểm đầu pha kia.</figcaption></figure>
<div class="tbl narrow"><table>
<thead><tr><th>Kí hiệu</th><th>Định nghĩa</th></tr></thead>
<tbody>
<tr><td><b>I<sub>d</sub></b>, <b>I<sub>p</sub></b></td><td>Dòng điện trong dây pha; dòng điện chạy trong mỗi pha (của tải hoặc nguồn)</td></tr>
<tr><td><b>U<sub>d</sub></b>, <b>U<sub>p</sub></b></td><td>Điện áp giữa hai dây pha; điện áp giữa đầu và cuối một pha (giữa dây pha và dây trung tính)</td></tr>
</tbody></table></div>
<p><b>Mạch ba pha đối xứng:</b> nguồn đối xứng và tải đối xứng (Z<sub>A</sub> = Z<sub>B</sub> = Z<sub>C</sub>).</p>
<div class="key"><b class="lbl">Ghi nhớ</b><b>Sao:</b> I<sub>d</sub> = I<sub>p</sub>; U<sub>d</sub> = √3 U<sub>p</sub>. <b>Tam giác:</b> I<sub>d</sub> = √3 I<sub>p</sub>; U<sub>d</sub> = U<sub>p</sub>. Lưới 380/220 V: 380 V là điện áp dây, 220 V là điện áp pha.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>√3 đi với <b>điện áp ở sao</b> và <b>dòng điện ở tam giác</b>. Tính dòng pha phải dùng <b>điện áp pha của tải</b>: tải tam giác mắc vào lưới 380 V thì U<sub>p</sub> = 380 V.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Công suất mạch ba pha đối xứng: <b>P = 3 U<sub>p</sub> I<sub>p</sub> cos φ = √3 U<sub>d</sub> I<sub>d</sub> cos φ</b>. Cùng ba điện trở, đổi từ sao sang tam giác trên cùng lưới thì công suất <b>tăng 3 lần</b> (vì mỗi điện trở chịu điện áp gấp √3). Đó là lí do khởi động động cơ bằng đổi nối <b>sao – tam giác</b> để giảm dòng khởi động.</div>
`,
      ex: [
        { q: 'Tải ba pha đối xứng gồm ba điện trở R = 22 Ω nối vào lưới 380/220 V. Tính I<sub>p</sub>, I<sub>d</sub> khi (a) nối sao; (b) nối tam giác.',
          a: '<p>(a) Sao: U<sub>p</sub> = 220 V → I<sub>p</sub> = 220/22 = <b>10 A</b>; I<sub>d</sub> = <b>10 A</b>.</p><p>(b) Tam giác: U<sub>p</sub> = U<sub>d</sub> = 380 V → I<sub>p</sub> = 380/22 ≈ <b>17,3 A</b>; I<sub>d</sub> = √3 · 17,3 ≈ <b>29,9 A</b>.</p>' },
        { q: 'Tính công suất tiêu thụ của tải ở hai cách nối trên (tải thuần trở).',
          a: '<p>Sao: P = 3 · 220 · 10 = <b>6600 W</b>. Tam giác: P = 3 · 380 · 17,3 ≈ <b>19 700 W</b>, gấp khoảng 3 lần.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Ba cuộn dây của máy phát điện ba pha đặt lệch nhau trong không gian một góc', o: ['90°.', '60°.', '120°.', '180°.'], a: 2, why: 'Ba cuộn AX, BY, CZ lệch nhau 120°.', fix: 1 },
        { t: 'mc', lv: 1, q: 'Trong mạch ba pha đối xứng tải nối hình sao, quan hệ đúng là', o: ['I<sub>d</sub> = I<sub>p</sub>, U<sub>d</sub> = √3 U<sub>p</sub>.', 'I<sub>d</sub> = √3 I<sub>p</sub>, U<sub>d</sub> = U<sub>p</sub>.', 'I<sub>d</sub> = I<sub>p</sub>, U<sub>d</sub> = U<sub>p</sub>.', 'I<sub>d</sub> = 3 I<sub>p</sub>, U<sub>d</sub> = 3 U<sub>p</sub>.'], a: 0, why: 'Nối sao: dòng dây bằng dòng pha, áp dây gấp √3 áp pha.' },
        { t: 'mc', lv: 2, q: 'Nguồn ba pha có U<sub>p</sub> = 220 V nối hình sao. Điện áp dây bằng khoảng', o: ['127 V.', '220 V.', '380 V.', '660 V.'], a: 2, why: 'Ud = √3 · 220 ≈ 380 V.' },
        { t: 'mc', lv: 3, q: 'Ba tải 38 Ω nối tam giác vào lưới có U<sub>d</sub> = 380 V. Dòng điện pha bằng', o: ['5,8 A.', '10 A.', '17,3 A.', '30 A.'], a: 1, why: 'Tam giác: Up = 380 V, Ip = 380/38 = 10 A (Id ≈ 17,3 A).' },
        { t: 'mc', lv: 2, q: 'Mạch ba pha đối xứng khi', o: ['chỉ cần nguồn đối xứng.', 'tải ba pha có tổng trở khác nhau.', 'không có dây pha.', 'nguồn đối xứng và tải đối xứng.'], a: 3, why: 'Cần cả nguồn và tải đối xứng.' },
        { t: 'mc', lv: 3, q: 'Dòng điện xoay chiều có I<sub>m</sub> = 5√2 A. Giá trị hiệu dụng bằng', o: ['5 A.', '10 A.', '7,07 A.', '2,5 A.'], a: 0, why: 'I = Im/√2 = 5 A.' },
        { t: 'tf', lv: 2, q: 'Xét mạch điện ba pha.', it: [
          ['Ba sức điện động của máy phát ba pha đối xứng lệch pha nhau 2π/3.', 1, 'Đúng.'],
          ['Ở cách nối tam giác, điện áp dây bằng điện áp pha.', 1, 'Đúng.'],
          ['Điểm trung tính xuất hiện khi nối tam giác.', 0, 'Sai. Điểm trung tính có ở nối sao.'],
          ['Rotor của máy phát điện ba pha thường là nam châm điện.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 4, title: 'Hệ thống điện quốc gia',
      aim: 'Học xong bài này em cần: nêu cấu trúc chung của hệ thống điện quốc gia; vai trò của nguồn điện, lưới điện, tải; phân biệt các cấp điện áp và lưới truyền tải, phân phối.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Cả nước dùng chung một "mạng nước điện": nhà máy bơm vào, đường ống lớn (truyền tải) đưa đi xa, đường ống nhỏ (phân phối) đưa đến từng nhà.</div>

<h3>I. Cấu trúc chung</h3>
<div class="box"><p><b>Hệ thống điện quốc gia</b> gồm <b>nguồn điện, lưới điện và tải tiêu thụ</b> liên kết thành một hệ thống thống nhất trong cả nước để <b>sản xuất, truyền tải, phân phối và tiêu thụ</b> điện năng.</p></div>
<figure class="fig"><svg viewBox="0 0 320 430" width="320" role="img" aria-label="Chuỗi từ nhà máy điện đến tải tiêu thụ">
<defs><marker id="arw-l4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#2a0a14"/></marker></defs>
<g stroke="#2a0a14" stroke-width="3"><rect x="30" y="12" width="260" height="44" fill="#7a1633"/><rect x="30" y="84" width="260" height="44" fill="#fff3f7"/><rect x="30" y="156" width="260" height="44" fill="#ffd166"/><rect x="30" y="228" width="260" height="44" fill="#fff3f7"/><rect x="30" y="300" width="260" height="44" fill="#ffe6ee"/><rect x="30" y="372" width="260" height="44" fill="#fff3f7"/></g>
<g stroke="#2a0a14" stroke-width="3"><line x1="160" y1="57" x2="160" y2="82" marker-end="url(#arw-l4)"/><line x1="160" y1="129" x2="160" y2="154" marker-end="url(#arw-l4)"/><line x1="160" y1="201" x2="160" y2="226" marker-end="url(#arw-l4)"/><line x1="160" y1="273" x2="160" y2="298" marker-end="url(#arw-l4)"/><line x1="160" y1="345" x2="160" y2="370" marker-end="url(#arw-l4)"/></g>
<g font-size="14" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="160" y="39" fill="#ffffff">Nguồn điện (nhà máy)</text><text x="160" y="111">Trạm biến áp tăng áp</text><text x="160" y="183">Lưới truyền tải (trên 110 kV)</text><text x="160" y="255">Trạm biến áp phân phối chính</text><text x="160" y="327">Lưới phân phối (đến 110 kV)</text><text x="160" y="399">Tải: sinh hoạt, sản xuất</text></g>
</svg><figcaption>Điện được tăng áp để truyền đi xa ít hao phí, rồi hạ áp dần trước khi đến nơi dùng.</figcaption></figure>

<h3>II. Vai trò các thành phần</h3>
<div class="tbl"><table>
<thead><tr><th>Thành phần</th><th>Vai trò, gồm</th></tr></thead>
<tbody>
<tr><td><b>Nguồn điện</b></td><td>Tạo và cung cấp điện năng cho hệ thống</td></tr>
<tr><td><b>Lưới điện</b></td><td>Kết nối, truyền tải, phân phối điện toàn quốc: <b>đường dây</b> (trên không hoặc cáp ngầm), <b>trạm biến áp</b> (đổi cấp điện áp), <b>hệ thống giám sát, điều khiển</b></td></tr>
<tr><td><b>Tải tiêu thụ</b></td><td>Thiết bị biến điện năng thành năng lượng khác: tải sinh hoạt, tải sản xuất</td></tr>
</tbody></table></div>
<div class="tbl narrow"><table>
<thead><tr><th>Lưới điện</th><th>Cấp điện áp</th><th>Nối</th></tr></thead>
<tbody>
<tr><td><b>Truyền tải</b></td><td>Trên 110 kV</td><td>Trạm nguồn → trạm phân phối chính (đường dây cao áp)</td></tr>
<tr><td><b>Phân phối</b></td><td>Từ 110 kV trở xuống</td><td>Trạm phân phối chính → tải (đường dây trung, hạ áp)</td></tr>
</tbody></table></div>
<div class="tbl narrow"><table>
<thead><tr><th>Cấp</th><th>Điện áp</th></tr></thead>
<tbody>
<tr><td><b>Hạ áp</b></td><td>Đến 1 kV</td></tr>
<tr><td><b>Trung áp</b></td><td>Trên 1 kV đến 35 kV</td></tr>
<tr><td><b>Cao áp</b></td><td>Trên 35 kV đến 220 kV</td></tr>
<tr><td><b>Siêu cao áp</b></td><td>Trên 220 kV (ví dụ 500 kV)</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Nguồn – lưới – tải. Mốc <b>110 kV</b> phân lưới truyền tải (trên) và phân phối (từ đó trở xuống). Hạ áp ≤ 1 kV; trung áp đến 35 kV; cao áp đến 220 kV; siêu cao áp trên 220 kV.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Đúng <b>110 kV</b> thuộc lưới <b>phân phối</b>. Trạm biến áp thuộc <b>lưới điện</b>, không phải nguồn.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Vì sao truyền tải điện áp cao? Công suất truyền P = UI; hao phí trên dây ΔP = I<sup>2</sup>R. Tăng U lên 10 lần thì I giảm 10 lần, <b>hao phí giảm 100 lần</b>.</div>
`,
      ex: [
        { q: 'Truyền công suất 1 MW trên đường dây có điện trở 5 Ω. So sánh hao phí khi truyền ở 10 kV và 100 kV (coi cos φ = 1, một pha).',
          a: '<p>10 kV: I = 100 A, ΔP = 100<sup>2</sup> · 5 = <b>50 kW</b>. 100 kV: I = 10 A, ΔP = 10<sup>2</sup> · 5 = <b>500 W</b>, giảm 100 lần.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Cấu trúc chung của hệ thống điện quốc gia gồm', o: ['nguồn điện, lưới điện, tải tiêu thụ.', 'chỉ nhà máy điện.', 'ổ cắm, công tắc, đèn.', 'máy phát, ắc quy.'], a: 0, why: 'Gồm nguồn, lưới và tải liên kết thành hệ thống thống nhất.' },
        { t: 'mc', lv: 1, q: 'Lưới điện truyền tải có cấp điện áp', o: ['dưới 1 kV.', 'bằng 22 kV.', 'từ 1 đến 35 kV.', 'trên 110 kV.'], a: 3, why: 'Lưới truyền tải trên 110 kV.' },
        { t: 'mc', lv: 2, q: 'Điện áp 22 kV thuộc cấp', o: ['hạ áp.', 'trung áp.', 'cao áp.', 'siêu cao áp.'], a: 1, why: 'Trên 1 kV đến 35 kV là trung áp.' },
        { t: 'mc', lv: 2, q: 'Thành phần chuyển đổi cấp điện áp trong lưới điện là', o: ['đường dây.', 'tải tiêu thụ.', 'trạm biến áp.', 'công tơ điện.'], a: 2, why: 'Trạm biến áp tăng hoặc hạ áp.' },
        { t: 'mc', lv: 3, q: 'Cùng công suất truyền, tăng điện áp truyền tải lên 5 lần thì công suất hao phí trên dây', o: ['tăng 5 lần.', 'giảm 25 lần.', 'giảm 5 lần.', 'không đổi.'], a: 1, why: 'Hao phí tỉ lệ I bình phương; I giảm 5 lần nên hao phí giảm 25 lần.' },
        { t: 'tf', lv: 2, q: 'Xét hệ thống điện quốc gia.', it: [
          ['Nguồn điện tạo ra điện năng cung cấp cho hệ thống.', 1, 'Đúng.'],
          ['Điện áp 500 kV thuộc cấp siêu cao áp.', 1, 'Đúng.'],
          ['Lưới phân phối dùng để truyền điện từ nhà máy đến trạm phân phối chính.', 0, 'Sai. Đó là lưới truyền tải.'],
          ['Đường dây điện có thể là đường dây trên không hoặc cáp ngầm.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 5, title: 'Sản xuất điện năng',
      aim: 'Học xong bài này em cần: nêu khái niệm sản xuất điện năng; trình bày nguyên lí, ưu nhược điểm của thủy điện, nhiệt điện, điện hạt nhân, điện gió, điện mặt trời; so sánh để lựa chọn.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Phần lớn nhà máy làm một việc: <b>quay tua bin</b> kéo máy phát. Khác nhau ở thứ làm quay: nước, hơi từ than, hơi từ phản ứng hạt nhân, hay gió. Riêng điện mặt trời không cần quay gì cả.</div>

<h3>I. Khái niệm</h3>
<div class="box"><p><b>Sản xuất điện năng</b> là chuyển đổi các dạng năng lượng khác (nước, gió, nhiệt, mặt trời, hóa học…) thành điện năng.</p></div>

<h3>II. Các phương pháp chủ yếu</h3>
<div class="tbl"><table>
<thead><tr><th>Nhà máy</th><th>Nguyên lí</th><th>Ưu điểm</th><th>Nhược điểm</th></tr></thead>
<tbody>
<tr><td><b>Thủy điện</b></td><td>Thế năng nước hồ chứa → động năng quay tua bin</td><td>Công suất lớn; tái tạo, sạch; vận hành rẻ</td><td>Phụ thuộc lượng nước; đầu tư lớn, xây lâu; chi phí truyền tải cao; thay đổi thủy văn, đa dạng sinh học</td></tr>
<tr><td><b>Nhiệt điện</b></td><td>Đốt nhiên liệu hóa thạch → hơi áp suất cao quay tua bin</td><td>Công suất lớn; đầu tư thấp, xây nhanh; chạy liên tục, không phụ thuộc thời tiết</td><td>Giá phụ thuộc nhiên liệu; khí nhà kính, chất thải ô nhiễm</td></tr>
<tr><td><b>Điện hạt nhân</b></td><td>Nhiệt phản ứng <b>phân hạch</b> → hơi quay tua bin</td><td>Công suất lớn, ít phụ thuộc tự nhiên; ít khí nhà kính</td><td>Đầu tư, vận hành, bảo trì đắt; chất thải phóng xạ, bức xạ</td></tr>
<tr><td><b>Điện gió</b></td><td>Gió quay tua bin gió</td><td>Tái tạo, sạch, vô tận; không khí nhà kính</td><td>Công suất thấp, không ổn định; đầu tư lớn; ảnh hưởng động vật hoang dã</td></tr>
<tr><td><b>Điện mặt trời</b></td><td><b>Tấm pin quang điện</b> biến ánh sáng thành điện <b>một chiều</b></td><td>Tái tạo, sạch, vô tận; không khí nhà kính</td><td>Công suất thấp, không ổn định; đầu tư cao; nguy cơ ô nhiễm (pin thải)</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b><b>Tái tạo:</b> thủy điện, gió, mặt trời. <b>Chạy ổn định, công suất lớn:</b> nhiệt điện, hạt nhân. Pin mặt trời cho điện <b>một chiều</b>, muốn hòa lưới phải qua <b>bộ nghịch lưu</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Điện hạt nhân <b>ít phát thải khí nhà kính</b> nhưng không phải năng lượng tái tạo. Nhà máy nhiệt điện <b>đốt than, khí, dầu</b>, không đốt uranium.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>So sánh phương án phát điện theo bốn tiêu chí đánh giá công nghệ (hiệu quả, độ tin cậy, kinh tế, môi trường) và <b>hệ số công suất</b> (tỉ lệ điện phát thực so với tối đa): gió, mặt trời thấp hơn nhiều nhiệt điện, hạt nhân nên cần công suất lắp đặt lớn hơn hoặc lưu trữ.</div>
`,
      ex: [
        { q: 'Một vùng ven biển nắng, gió nhiều, xa mỏ than. Nên ưu tiên loại nguồn điện nào, cần bổ sung gì?',
          a: '<p>Ưu tiên <b>điện gió và điện mặt trời</b> (sạch, nguồn dồi dào tại chỗ); vì không ổn định cần <b>lưu trữ</b> (pin) hoặc nối lưới quốc gia để bù khi thiếu.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Thiết bị biến đổi trực tiếp ánh sáng thành điện một chiều là', o: ['tua bin gió.', 'máy biến áp.', 'tấm pin mặt trời.', 'lò phản ứng.'], a: 2, why: 'Tấm pin quang điện tạo điện một chiều.' },
        { t: 'mc', lv: 1, q: 'Phương pháp phát điện sử dụng phản ứng phân hạch là', o: ['điện hạt nhân.', 'thủy điện.', 'nhiệt điện than.', 'điện gió.'], a: 0, why: 'Điện hạt nhân dùng nhiệt của phản ứng phân hạch.' },
        { t: 'mc', lv: 2, q: 'Nhược điểm chung của điện gió và điện mặt trời là', o: ['phát nhiều khí nhà kính.', 'công suất thấp, không ổn định.', 'dùng nhiên liệu hóa thạch.', 'thải phóng xạ.'], a: 1, why: 'Phụ thuộc thời tiết nên không ổn định, công suất thấp.' },
        { t: 'mc', lv: 2, q: 'Ưu điểm của nhiệt điện là', o: ['không phát thải.', 'năng lượng tái tạo.', 'chi phí nhiên liệu bằng không.', 'vận hành liên tục, không phụ thuộc thời tiết.'], a: 3, why: 'Nhiệt điện chạy liên tục.' },
        { t: 'mc', lv: 3, q: 'Phương án nào làm thay đổi cơ chế thủy văn và đa dạng sinh học của lưu vực sông?', o: ['Điện mặt trời áp mái.', 'Thủy điện hồ chứa.', 'Điện gió ngoài khơi.', 'Nhiệt điện khí đặt ven biển.'], a: 1, why: 'Hồ chứa thủy điện thay đổi dòng chảy, hệ sinh thái sông.' },
        { t: 'tf', lv: 2, q: 'Xét các phương pháp sản xuất điện.', it: [
          ['Thủy điện là nguồn năng lượng tái tạo, chi phí vận hành thấp.', 1, 'Đúng.'],
          ['Nhiệt điện không phụ thuộc giá nhiên liệu.', 0, 'Sai. Giá thành phụ thuộc giá nhiên liệu.'],
          ['Điện hạt nhân ít phát thải khí nhà kính.', 1, 'Đúng.'],
          ['Điện mặt trời tạo ra trực tiếp điện xoay chiều.', 0, 'Sai. Tạo điện một chiều.']
        ] }
      ]
    },
    {
      no: 6, title: 'Mạng điện sản xuất quy mô nhỏ',
      aim: 'Học xong bài này em cần: nêu khái niệm, đặc điểm mạng điện sản xuất quy mô nhỏ; kể cấu trúc và vai trò từng thiết bị.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Trong một xưởng nhỏ, điện đi như <b>cây phân nhánh</b>: trạm biến áp → tủ tổng → tủ nhánh ở phân xưởng → tủ động lực (cho máy) và tủ chiếu sáng (cho đèn).</div>

<h3>I. Khái niệm, đặc điểm</h3>
<div class="box"><p><b>Mạng điện sản xuất quy mô nhỏ</b> có công suất tiêu thụ từ <b>vài chục đến vài trăm kW</b>, lấy điện từ <b>lưới phân phối</b> cấp cho tải (động cơ, thiết bị điện, chiếu sáng).</p></div>
<ul>
<li>Tải phân bố <b>tập trung</b>.</li>
<li>Dùng máy biến áp riêng hoặc lấy điện từ đường dây hạ áp <b>380/220 V</b>.</li>
<li>Mạch cấp cho thiết bị sản xuất và mạch chiếu sáng <b>hoạt động độc lập</b>.</li>
</ul>

<h3>II. Cấu trúc và vai trò</h3>
<div class="tbl"><table>
<thead><tr><th>Thành phần</th><th>Vị trí</th><th>Vai trò</th></tr></thead>
<tbody>
<tr><td><b>Trạm biến áp</b></td><td>Đầu mạng</td><td>Hạ áp từ lưới phân phối xuống hạ áp</td></tr>
<tr><td><b>Tủ phân phối tổng</b></td><td>Tại trạm biến áp</td><td>Lấy điện 380/220 V cấp cho các tủ nhánh ở phân xưởng; đóng cắt từng nhánh</td></tr>
<tr><td><b>Tủ phân phối nhánh</b></td><td>Phân xưởng</td><td>Cấp cho tủ động lực và tủ chiếu sáng; đóng cắt các tủ đó</td></tr>
<tr><td><b>Tủ động lực</b></td><td>Phân xưởng</td><td>Cấp điện, đóng cắt cho tải (máy sản xuất)</td></tr>
<tr><td><b>Tủ chiếu sáng</b></td><td>Phân xưởng</td><td>Cấp điện, đóng cắt cho hệ thống chiếu sáng</td></tr>
<tr><td><b>Dây cáp điện</b></td><td>Toàn mạng</td><td>Dẫn điện, kết nối các thành phần</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Thứ tự: <b>trạm biến áp → tủ tổng → tủ nhánh → tủ động lực, tủ chiếu sáng → tải</b>. Công suất vài chục đến vài trăm kW; động lực và chiếu sáng độc lập.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Tủ phân phối <b>tổng</b> đặt ở <b>trạm biến áp</b>, còn tủ nhánh, động lực, chiếu sáng đặt ở <b>phân xưởng</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Tách mạch chiếu sáng khỏi mạch động lực giúp <b>đèn không chớp khi động cơ lớn khởi động</b>, và khi sự cố ở máy vẫn còn ánh sáng để xử lí an toàn.</div>
`,
      ex: [
        { q: 'Vẽ (mô tả) sơ đồ cấp điện cho một xưởng có hai phân xưởng, mỗi phân xưởng có máy và đèn.',
          a: '<p>Lưới phân phối → trạm biến áp → tủ phân phối tổng → 2 tủ phân phối nhánh (mỗi phân xưởng một tủ) → mỗi tủ nhánh cấp 1 tủ động lực (đến máy) và 1 tủ chiếu sáng (đến đèn).</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Công suất tiêu thụ của mạng điện sản xuất quy mô nhỏ khoảng', o: ['vài W.', 'vài chục đến vài trăm kW.', 'hàng nghìn MW.', 'vài kW trở xuống.'], a: 1, why: 'Từ vài chục đến vài trăm kW.' },
        { t: 'mc', lv: 1, q: 'Tủ điện đặt ở trạm biến áp, cấp điện cho các tủ phân phối nhánh là', o: ['tủ chiếu sáng.', 'tủ động lực.', 'tủ phân phối khu vực.', 'tủ phân phối tổng.'], a: 3, why: 'Tủ phân phối tổng đặt tại trạm biến áp.' },
        { t: 'mc', lv: 2, q: 'Tủ điện động lực có vai trò', o: ['cấp điện cho tải sản xuất.', 'chỉ cấp điện chiếu sáng.', 'tăng điện áp lên cao áp.', 'sản xuất điện.'], a: 0, why: 'Tủ động lực cấp điện cho tải tiêu thụ (máy).' },
        { t: 'mc', lv: 2, q: 'Đặc điểm đúng của mạng điện sản xuất quy mô nhỏ là', o: ['tải phân tán rộng khắp.', 'không cần trạm biến áp hay đường hạ áp.', 'tải phân bố tập trung.', 'dùng điện một chiều từ pin.'], a: 2, why: 'Tải tập trung trong khu sản xuất.' },
        { t: 'mc', lv: 3, q: 'Muốn đèn xưởng không bị chớp mỗi khi máy lớn khởi động, nên', o: ['cấp đèn và máy chung một aptomat nhỏ.', 'tách mạch chiếu sáng và mạch động lực.', 'bỏ tủ chiếu sáng.', 'hạ điện áp cấp cho máy.'], a: 1, why: 'Hai mạch hoạt động độc lập hạn chế ảnh hưởng lẫn nhau.' },
        { t: 'tf', lv: 2, q: 'Xét mạng điện sản xuất quy mô nhỏ.', it: [
          ['Mạng điện lấy điện từ lưới điện phân phối.', 1, 'Đúng.'],
          ['Tủ phân phối nhánh đặt ở phân xưởng sản xuất.', 1, 'Đúng.'],
          ['Mạch điện sản xuất và chiếu sáng bắt buộc dùng chung, không tách được.', 0, 'Sai. Hai mạch hoạt động độc lập.'],
          ['Dây cáp điện kết nối các thành phần của mạng.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 7, title: 'Mạng điện hạ áp dùng trong sinh hoạt',
      aim: 'Học xong bài này em cần: nêu nhiệm vụ, đặc điểm của mạng điện hạ áp sinh hoạt; vẽ được sơ đồ khối; nêu các thông số kĩ thuật.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Đoạn cuối của điện đến nhà em: từ máy biến áp đầu xóm, qua tủ điện, đường trục <b>ba pha bốn dây</b>, rẽ nhánh <b>một pha hai dây</b> vào công tơ.</div>

<h3>I. Nhiệm vụ, đặc điểm, sơ đồ</h3>
<div class="box"><p><b>Nhiệm vụ:</b> truyền điện năng từ <b>trạm biến áp phân phối</b> đến <b>công tơ</b> của các hộ gia đình.</p></div>
<p><b>Đặc điểm:</b> nhiều hộ dùng; tải quy mô nhỏ, <b>phân tán</b>; điện áp thấp.</p>
<div class="tbl"><table>
<thead><tr><th>Thành phần</th><th>Mô tả</th></tr></thead>
<tbody>
<tr><td><b>Trạm biến áp</b></td><td>Máy biến áp hạ áp: vào từ lưới phân phối, ra điện hạ áp <b>ba pha bốn dây</b></td></tr>
<tr><td><b>Tủ phân phối tổng</b></td><td>Tại trạm, cấp cho các tủ khu vực; đóng cắt nguồn từng khu vực</td></tr>
<tr><td><b>Tủ phân phối khu vực</b></td><td>Ở khu dân cư, cấp đến các hộ; đóng cắt</td></tr>
<tr><td><b>Đường cáp</b></td><td><b>Trục chính: ba pha bốn dây</b>; <b>nhánh: một pha hai dây</b> (đôi khi ba pha bốn dây)</td></tr>
</tbody></table></div>

<h3>II. Thông số kĩ thuật</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Thông số</th><th>Giá trị</th></tr></thead>
<tbody>
<tr><td>Điện áp định mức</td><td><b>380/220 V</b></td></tr>
<tr><td>Tần số</td><td><b>50 Hz</b></td></tr>
<tr><td>Sai số điện áp cho phép</td><td>Không quá <b>± 5 %</b></td></tr>
<tr><td>Công suất</td><td>Từ <b>50 kW đến 2500 kW</b></td></tr>
</tbody></table></div>
<div class="trap"><b class="lbl">Cần đối chiếu</b>Trang tóm tắt ghi sai số tần số cho phép cũng là ± 5 %, nhưng vận hành thực tế giữ tần số rất sát 50 Hz (dao động cỡ phần mười Hz). Khi thi hãy theo con số trong sách giáo khoa của em.</div>
<div class="key"><b class="lbl">Ghi nhớ</b><b>380/220 V – 50 Hz</b>; trục chính <b>3 pha 4 dây</b>, vào nhà <b>1 pha 2 dây</b>; tải nhỏ, phân tán (khác mạng sản xuất: tải tập trung).</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Phải <b>chia đều các hộ lên ba pha</b>: nếu lệch tải, dây trung tính có dòng lớn, điện áp pha tải nặng sụt, pha tải nhẹ tăng. Đứt dây trung tính khi tải lệch có thể làm một số nhà nhận gần 380 V, cháy thiết bị.</div>
`,
      ex: [
        { q: 'So sánh mạng điện sản xuất quy mô nhỏ và mạng điện hạ áp sinh hoạt về đặc điểm tải.',
          a: '<p><b>Sản xuất:</b> tải <b>tập trung</b>, công suất vài chục đến vài trăm kW, có động cơ. <b>Sinh hoạt:</b> nhiều hộ, tải <b>nhỏ, phân tán</b>, chủ yếu thiết bị gia dụng; công suất toàn mạng 50 – 2500 kW.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Điện áp định mức của mạng điện hạ áp sinh hoạt ở Việt Nam là', o: ['380/220 V.', '110/100 V.', '660/380 V.', '22 000 V.'], a: 0, why: 'Điện áp định mức 380/220 V.' },
        { t: 'mc', lv: 1, q: 'Tần số điện lưới ở Việt Nam là', o: ['60 Hz.', '100 Hz.', '25 Hz.', '50 Hz.'], a: 3, why: 'Lưới điện Việt Nam 50 Hz.' },
        { t: 'mc', lv: 2, q: 'Đường dây trục chính của mạng điện hạ áp sinh hoạt thường là', o: ['một pha hai dây.', 'một dây.', 'ba pha bốn dây.', 'sáu pha.'], a: 2, why: 'Trục chính ba pha bốn dây.' },
        { t: 'mc', lv: 2, q: 'Sai số điện áp cho phép của mạng điện hạ áp sinh hoạt là không quá', o: ['± 25 %.', '± 5 %.', '± 50 %.', '± 0 %.'], a: 1, why: 'Không quá ± 5 %.' },
        { t: 'mc', lv: 3, q: 'Điện áp 210 V đo tại nhà dùng lưới 220 V. Nhận xét đúng là', o: ['lệch quá giới hạn vì khác 220 V.', 'vẫn trong giới hạn ± 5 % (209 – 231 V).', 'đây là điện áp dây.', 'điện là một chiều.'], a: 1, why: '± 5 % của 220 V là 209 đến 231 V, 210 V vẫn đạt.' },
        { t: 'tf', lv: 2, q: 'Xét mạng điện hạ áp sinh hoạt.', it: [
          ['Nhiệm vụ là truyền điện từ trạm biến áp phân phối đến công tơ hộ gia đình.', 1, 'Đúng.'],
          ['Tải của mạng điện sinh hoạt thường nhỏ và phân tán.', 1, 'Đúng.'],
          ['Trạm biến áp trong mạng này làm tăng điện áp lên siêu cao áp.', 0, 'Sai. Nó hạ áp xuống hạ áp 380/220 V.'],
          ['Đường dây nhánh vào nhà thường là một pha hai dây.', 1, 'Đúng.']
        ] }
      ]
    }
  ]
});
