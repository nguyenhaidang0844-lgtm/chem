/* Công nghệ 10 · Trồng trọt · Chương 3 Phân bón (Bài 7–10). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết Bài 7–9 (vietjack.com); Bài 10 (thực hành) chưa có bản tóm tắt nên viết theo nguyên lí nhận biết phân bón. */
CN.chapter({
  book: 'cn10-tt', ch: 3, title: 'Phân bón',
  lead: 'Phân hoá học, phân hữu cơ, phân vi sinh: đặc điểm, cách bón, cách bảo quản; sản xuất phân vi sinh; thực hành nhận biết phân hoá học.',
  lessons: [
    {
      no: 7, title: 'Giới thiệu về phân bón',
      aim: 'Học xong bài này em cần: nêu khái niệm, vai trò của phân bón; so sánh đặc điểm của phân hoá học, phân hữu cơ và phân vi sinh; đọc được kí hiệu trên bao phân.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Phân <b>hoá học</b> như thuốc bổ liều cao, tác dụng nhanh; phân <b>hữu cơ</b> như cơm hằng ngày, chậm mà bền, nuôi cả đất; phân <b>vi sinh</b> là đội "công nhân tí hon" làm ra thức ăn cho cây.</div>

<h3>I. Phân bón và vai trò</h3>
<div class="box"><p><b>Phân bón</b> là sản phẩm có chức năng <b>cung cấp chất dinh dưỡng</b> hoặc có tác dụng <b>cải tạo đất</b> để tăng năng suất, chất lượng cây trồng.</p></div>
<p>Ba nguyên tố dinh dưỡng chính: <b>đạm (N), lân (P), kali (K)</b>. Phân bón giúp cây sinh trưởng, phát triển tốt; nâng năng suất, chất lượng nông sản; tăng thu nhập; cải tạo đất.</p>

<h3>II. Các loại phân bón phổ biến</h3>
<div class="tbl"><table>
<thead><tr><th></th><th>Phân hoá học</th><th>Phân hữu cơ</th><th>Phân vi sinh</th></tr></thead>
<tbody>
<tr><td><b>Là gì</b></td><td>Sản xuất theo quy trình <b>công nghiệp</b></td><td>Chất hữu cơ vùi vào đất</td><td>Chứa một hay nhiều chủng <b>vi sinh vật sống</b></td></tr>
<tr><td><b>Gồm</b></td><td>Đạm, lân, kali, hỗn hợp, vi lượng</td><td>Phân chuồng, phân gia cầm, nước giải, phân bắc, than bùn, phân xanh, phân rác</td><td>Cố định đạm, chuyển hoá lân, phân giải chất hữu cơ</td></tr>
<tr><td><b>Dinh dưỡng</b></td><td>Ít nguyên tố nhưng <b>hàm lượng cao</b></td><td><b>Nhiều nguyên tố</b> đa, vi lượng; hàm lượng thấp</td><td>Chủ yếu giúp cây có thêm dinh dưỡng nhờ vi sinh vật</td></tr>
<tr><td><b>Tác dụng</b></td><td>Dễ tan (trừ phân lân khó tan hơn), hiệu quả <b>nhanh</b></td><td>Hiệu quả <b>chậm</b>, tăng độ phì, đất tơi xốp</td><td>Mỗi loại hợp <b>một hoặc một nhóm cây</b></td></tr>
<tr><td><b>Với đất, môi trường</b></td><td>Bón nhiều, liên tục: đất chua, hại sinh vật đất, tồn dư trong nông sản</td><td>Bón liên tục không hại đất</td><td>An toàn, bón nhiều năm cải tạo đất</td></tr>
</tbody></table></div>

<h3>III. Đọc số trên bao phân</h3>
<figure class="fig"><svg viewBox="0 0 360 128" role="img" aria-label="Bao phân NPK 16-16-8 chứa 16 phần trăm N, 16 phần trăm P2O5 và 8 phần trăm K2O">
<path d="M22 22 L40 8 H126 L144 22 V120 H22 Z" fill="#ffd166" stroke="#2a0a14" stroke-width="2.5"/>
<text x="83" y="56" font-size="22" font-weight="800" fill="#2a0a14" text-anchor="middle">NPK</text>
<text x="83" y="86" font-size="17" font-weight="800" fill="#9b1c40" text-anchor="middle">16–16–8</text>
<text x="83" y="108" font-size="11" font-weight="700" fill="#2a0a14" text-anchor="middle">bao 50 kg</text>
<g stroke="#9b1c40" stroke-width="2" fill="none"><path d="M144 40 L196 24"/><path d="M144 66 H196"/><path d="M144 92 L196 108"/></g>
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="196" y="10" width="160" height="30"/><rect x="196" y="51" width="160" height="30"/><rect x="196" y="93" width="160" height="30"/></g>
<g font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="276" y="30">16% N → 8 kg N</text><text x="276" y="71">16% P₂O₅ → 8 kg</text><text x="276" y="113">8% K₂O → 4 kg</text></g>
</svg><figcaption>Ba con số lần lượt là % <b>N</b>, % <b>P<sub>2</sub>O<sub>5</sub></b>, % <b>K<sub>2</sub>O</b> theo khối lượng.</figcaption></figure>

<div class="key"><b class="lbl">Ghi nhớ</b>Hoá học: <b>nhanh, đậm đặc, dùng nhiều dễ chua đất</b>. Hữu cơ: <b>nhiều chất, chậm, nuôi đất</b>. Vi sinh: <b>vi sinh vật sống, chuyên cây, an toàn</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>"Phân vi sinh" và "phân hữu cơ" khác nhau: phân vi sinh phải <b>chứa vi sinh vật sống</b> còn hoạt động. Số thứ hai, thứ ba trên bao NPK là % <b>oxide</b> (P<sub>2</sub>O<sub>5</sub>, K<sub>2</sub>O), không phải % nguyên tố P, K.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Tính lượng phân: khối lượng phân = khối lượng chất cần : hàm lượng. Urea (46% N) cần cho 92 kg N: 92 : 0,46 = <b>200 kg</b>. Quy đổi oxide ra nguyên tố: %P = %P<sub>2</sub>O<sub>5</sub> × 62/142 ≈ 0,436 × %P<sub>2</sub>O<sub>5</sub>; %K = %K<sub>2</sub>O × 78/94 ≈ 0,83 × %K<sub>2</sub>O.</div>
`,
      ex: [
        { q: 'Một ruộng cần bón 60 kg N, 40 kg P<sub>2</sub>O<sub>5</sub> và 30 kg K<sub>2</sub>O. Dùng urea (46% N), superphosphate (16% P<sub>2</sub>O<sub>5</sub>) và kali chloride (60% K<sub>2</sub>O). Tính lượng mỗi loại.',
          a: '<p>Urea: 60 : 0,46 ≈ <b>130,4 kg</b>. Superphosphate: 40 : 0,16 = <b>250 kg</b>. Kali chloride: 30 : 0,6 = <b>50 kg</b>.</p>' },
        { q: 'Vì sao không nên chỉ bón phân hoá học liên tục nhiều năm?',
          a: '<p>Đất dần bị <b>chua</b>, nghèo hữu cơ, chai cứng; sinh vật đất bị hại; phân dư rửa trôi gây ô nhiễm nước, tồn dư trong nông sản. Cần <b>bón phối hợp phân hữu cơ, phân vi sinh</b> và bón vôi khi cần.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Ba nguyên tố dinh dưỡng chính mà phân bón cung cấp cho cây là', o: ['Ca, Mg, S.', 'Fe, Zn, Cu.', 'N, P, K.', 'C, H, O.'], a: 2, why: 'Đạm, lân, kali.' },
        { t: 'mc', lv: 1, q: 'Loại phân nào sau đây là phân hữu cơ?', o: ['Phân xanh.', 'Urea.', 'Superphosphate.', 'Kali chloride.'], a: 0, why: 'Phân xanh là cây vùi vào đất.' },
        { t: 'mc', lv: 2, q: 'Đặc điểm đúng của phân hoá học là', o: ['hàm lượng dinh dưỡng thấp, tác dụng rất chậm.', 'chứa vi sinh vật sống.', 'càng bón nhiều đất càng tơi xốp.', 'tỉ lệ chất dinh dưỡng cao, đa số dễ tan, hiệu quả nhanh.'], a: 3, why: 'Phân hoá học đậm đặc, dễ tan, nhanh.' },
        { t: 'mc', lv: 2, q: 'Điểm làm nên phân vi sinh là', o: ['nung ở nhiệt độ rất cao.', 'có chứa vi sinh vật sống.', 'chỉ gồm muối khoáng tan.', 'chỉ gồm cát và đá nghiền.'], a: 1, why: 'Phân vi sinh chứa chủng vi sinh vật sống.' },
        { t: 'mc', lv: 3, q: 'Để cung cấp 69 kg N cho một thửa ruộng bằng urea (46% N), cần khối lượng urea là', o: ['100 kg.', '150 kg.', '200 kg.', '690 kg.'], a: 1, fix: 1, why: '69 : 0,46 = 150 kg.' },
        { t: 'tf', lv: 2, q: 'So sánh phân hoá học và phân hữu cơ.', it: [
          ['Phân hữu cơ chứa nhiều loại nguyên tố dinh dưỡng, từ đa lượng đến vi lượng.', 1, 'Đúng.'],
          ['Phân hữu cơ cho hiệu quả chậm hơn phân đạm.', 1, 'Đúng.'],
          ['Bón phân hữu cơ nhiều năm làm đất chai cứng, chua.', 0, 'Sai. Phân hữu cơ làm đất tơi xốp, tăng độ phì.'],
          ['Số thứ hai trong NPK 20-10-10 là % P<sub>2</sub>O<sub>5</sub>.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 8, title: 'Sử dụng và bảo quản phân bón',
      aim: 'Học xong bài này em cần: trình bày cách sử dụng và bảo quản phân hoá học, phân hữu cơ, phân vi sinh; so sánh các phương pháp ủ phân hữu cơ.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Phân tốt đến đâu mà bón sai lúc, cất sai cách thì mất tác dụng. Mỗi loại có một câu "thần chú": <b>hoá học</b> bón đúng, cất khô; <b>hữu cơ</b> ủ hoai rồi bón lót; <b>vi sinh</b> giữ cho vi sinh vật sống.</div>

<h3>I. Phân hoá học</h3>
<h4>1. Sử dụng</h4>
<div class="tbl narrow"><table>
<thead><tr><th>Loại</th><th>Cách bón</th></tr></thead>
<tbody>
<tr><td>Đạm, kali</td><td>Bón <b>lót</b> và <b>thúc</b></td></tr>
<tr><td>Lân</td><td>Chủ yếu bón <b>lót</b> (khó tan)</td></tr>
<tr><td>Hỗn hợp NPK</td><td>Bón lót hoặc bón thúc</td></tr>
<tr><td>Vôi</td><td>Bón để <b>cải tạo đất</b> chua</td></tr>
</tbody></table></div>
<p>Nguyên tắc: <b>chọn đúng loại</b>, bón <b>đúng thời điểm, đúng liều lượng, đúng cách</b>, xét đến <b>thời tiết, khí hậu</b>.</p>
<h4>2. Bảo quản</h4>
<ul>
<li><b>Chống ẩm</b>: nơi khô ráo, thoáng mát, kê cao, không đặt trực tiếp xuống nền; đựng trong chum, vại sành hoặc bao nylon.</li>
<li><b>Chống lẫn lộn</b>: mỗi loại một gian, hoặc chia ngăn.</li>
<li><b>Chống acid</b> (nhất là phân lân chua): dùng dụng cụ, vật liệu chịu acid; nền xi măng, gạch; không lót gỗ, tre, nứa.</li>
<li><b>Chống nóng</b>: tránh nguồn nhiệt và nắng trực tiếp.</li>
</ul>

<h3>II. Phân hữu cơ</h3>
<p>Phải <b>ủ hoai mục</b>, dùng để <b>bón lót và bón sớm</b>, lượng lớn (vì hàm lượng thấp); phối hợp với phân vô cơ.</p>
<div class="tbl"><table>
<thead><tr><th>Cách ủ</th><th>Cách làm</th><th>Đặc điểm</th></tr></thead>
<tbody>
<tr><td><b>Ủ nóng</b> (ủ xốp)</td><td>Đánh đống, để thoáng khí</td><td>Phân giải <b>hiếu khí</b>, nhiệt độ <b>60 – 70 °C</b>, nhanh hoai</td></tr>
<tr><td><b>Ủ nguội</b></td><td>Nén chặt, ủ trong điều kiện <b>kị khí</b></td><td>Dự trữ phân, dùng khi chưa cần ngay</td></tr>
<tr><td><b>Ủ hỗn hợp</b></td><td><b>Ủ nóng trước, ủ nguội sau</b></td><td>Khi nóng đến 60 – 70 °C thì nén chặt, tưới nước để hạ còn 20 – 35 °C</td></tr>
</tbody></table></div>

<h3>III. Phân vi sinh</h3>
<ul>
<li><b>Sử dụng</b>: trộn hoặc tẩm vào hạt, rễ trước khi gieo trồng; bón vào đất để tăng vi sinh vật có ích; bón lót cho cây ngắn ngày, bón sau thu hoạch cho cây dài ngày; <b>giữ ẩm đất</b>.</li>
<li><b>Bảo quản</b>: nơi thoáng mát, tránh nắng trực tiếp, tránh ẩm ướt, nước đọng; dùng trong hạn (thường khoảng <b>4 tháng</b> mùa hè, <b>6 tháng</b> mùa đông).</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Đạm, kali: <b>lót + thúc</b>; lân, hữu cơ: <b>lót</b>. Ủ nóng <b>hiếu khí, 60–70 °C</b>; ủ nguội <b>kị khí</b>; ủ hỗn hợp <b>nóng trước, nguội sau</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Phân tươi <b>chưa hoai</b> vẫn còn mầm bệnh, trứng giun sán, hạt cỏ và nóng khi phân giải: không bón trực tiếp. Phân vi sinh <b>không trộn chung</b> với thuốc trừ nấm, thuốc diệt khuẩn hay để phơi nắng.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Đừng trộn <b>phân đạm ammonium với vôi</b>: NH<sub>4</sub><sup>+</sup> + OH<sup>−</sup> → NH<sub>3</sub>↑ + H<sub>2</sub>O làm mất đạm. Cũng không trộn vôi với superphosphate vì lân chuyển thành dạng <b>khó tan</b>.</div>
`,
      ex: [
        { q: 'Gia đình có phân chuồng tươi, hai tháng nữa mới đến vụ. Nên ủ theo cách nào, vì sao?',
          a: '<p>Nên <b>ủ hỗn hợp</b>: ủ nóng vài tuần để nhiệt cao diệt mầm bệnh, trứng giun, hạt cỏ và phân nhanh hoai; sau đó nén chặt (ủ nguội) để giữ đạm, dự trữ đến vụ.</p>' },
        { q: 'Giải thích vì sao phân lân thường dùng bón lót.',
          a: '<p>Phân lân <b>khó tan, tác dụng chậm</b>, ít di chuyển trong đất. Bón lót sớm, vùi gần vùng rễ để phân kịp chuyển hoá, cây hấp thụ dần từ đầu vụ khi cần lân phát triển rễ.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Phân nào chủ yếu dùng để bón lót?', o: ['Phân lân.', 'Urea khi lúa đang trỗ.', 'Kali chloride bón lá.', 'Đạm nitrate hoà tưới.'], a: 0, why: 'Lân khó tan, dùng bón lót.' },
        { t: 'mc', lv: 2, q: 'Cách dùng phân chuồng đúng là', o: ['bón thúc phân tươi sát gốc.', 'phơi khô rồi đốt lấy tro.', 'trộn với phân đạm rồi để lâu ngoài nắng.', 'ủ hoai mục rồi bón lót sớm.'], a: 3, why: 'Ủ hoai rồi bón lót.' },
        { t: 'mc', lv: 2, q: 'Khi ủ nóng, nhiệt độ đống phân thường đạt', o: ['20 – 35 °C.', '40 – 45 °C.', '60 – 70 °C.', '90 – 100 °C.'], a: 2, fix: 1, why: 'Ủ nóng đạt khoảng 60 – 70 °C.' },
        { t: 'mc', lv: 2, q: 'Phương pháp ủ phân hữu cơ trong điều kiện kị khí là', o: ['ủ nóng.', 'ủ nguội.', 'phơi ải.', 'rải đều trên mặt ruộng.'], a: 1, why: 'Ủ nguội nén chặt, thiếu khí.' },
        { t: 'mc', lv: 3, q: 'Bảo quản phân urea trong kho đúng là', o: ['để ngay trên nền đất ẩm cho mát.', 'đóng bao kín, kê cao, kho khô ráo, tách khỏi loại phân khác.', 'mở bao phơi nắng để phân khô.', 'đổ chung với vôi trong một thùng.'], a: 1, why: 'Chống ẩm, chống lẫn, chống nóng.' },
        { t: 'tf', lv: 2, q: 'Xét sử dụng, bảo quản phân vi sinh.', it: [
          ['Có thể tẩm phân vi sinh vào hạt trước khi gieo.', 1, 'Đúng.'],
          ['Đất cần đủ ẩm để vi sinh vật hoạt động tốt.', 1, 'Đúng.'],
          ['Nên phơi phân vi sinh dưới nắng gắt trước khi dùng.', 0, 'Sai. Nắng, nhiệt làm vi sinh vật chết.'],
          ['Phân vi sinh để càng lâu càng tốt.', 0, 'Sai. Vi sinh vật giảm dần, phải dùng trong hạn.']
        ] }
      ]
    },
    {
      no: 9, title: 'Sử dụng công nghệ vi sinh trong sản xuất phân bón',
      aim: 'Học xong bài này em cần: nêu nguyên lí sản xuất phân bón vi sinh; phân biệt ba loại phân vi sinh dùng trong trồng trọt và cách dùng.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Chọn đúng "giống vi sinh vật làm việc", <b>nhân lên thật nhiều</b>, cho nó một cái nhà là <b>chất mang</b>, đóng bao: thành phân bón vi sinh.</div>

<h3>I. Nguyên lí sản xuất</h3>
<div class="eq">Giống vi sinh vật đặc hiệu → nhân giống (tăng sinh khối) → phối trộn chất mang, phụ gia → đóng gói, bảo quản<span class="nm">chất mang thường là than bùn</span></div>

<h3>II. Ba loại phân vi sinh</h3>
<div class="tbl"><table>
<thead><tr><th>Loại</th><th>Vi sinh vật, thành phần</th><th>Tác dụng</th></tr></thead>
<tbody>
<tr><td><b>Cố định đạm</b></td><td>Vi sinh vật cố định N<sub>2</sub>: <b>cộng sinh</b> (nốt sần cây họ đậu), <b>hội sinh</b> (quanh rễ lúa...), <b>tự do</b></td><td>Biến N<sub>2</sub> trong không khí thành dạng cây dùng được</td></tr>
<tr><td><b>Chuyển hoá lân</b></td><td>Than bùn, bột phosphorite hoặc apatite, nguyên tố dinh dưỡng, phụ gia, vi sinh vật chuyển hoá lân (trên chất mang thanh trùng hoặc không)</td><td>Chuyển lân <b>khó tan</b> thành lân cây hấp thụ được</td></tr>
<tr><td><b>Phân giải chất hữu cơ</b></td><td>Than bùn, xác thực vật, chất khoáng, vi lượng, vi sinh vật phân giải chất hữu cơ</td><td>Phân giải tàn dư thành mùn, dinh dưỡng; tăng độ phì</td></tr>
</tbody></table></div>
<p>Yêu cầu chung: chứa vi sinh vật được tuyển chọn với <b>mật độ đạt tiêu chuẩn Việt Nam</b>, hiệu quả trên đồng ruộng, <b>không gây hại</b> cho người, vật nuôi, cây trồng, môi trường.</p>

<div class="key"><b class="lbl">Ghi nhớ</b>Ba loại: <b>cố định đạm, chuyển hoá lân, phân giải chất hữu cơ</b>. Quy trình: <b>giống → nhân sinh khối → phối trộn chất mang → đóng gói</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Phân <b>cố định đạm</b> lấy N<sub>2</sub> từ không khí; phân <b>chuyển hoá lân</b> không tạo thêm lân mới mà <b>làm lân khó tan trở nên dễ tiêu</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Chế phẩm quen gặp: <b>Nitragin</b> (vi khuẩn <i>Rhizobium</i> cho cây họ đậu), <b>Azotobacterin</b> (<i>Azotobacter</i> sống tự do), <b>Phosphobacterin</b> (chuyển hoá lân). <i>Rhizobium</i> có tính <b>chuyên hoá</b>: nốt sần hình thành tốt nhất khi đúng chủng cho đúng loài đậu.</div>
`,
      ex: [
        { q: 'Vì sao trồng đậu tương trên đất trồng lần đầu nên tẩm hạt với chế phẩm vi khuẩn nốt sần?',
          a: '<p>Đất chưa từng trồng đậu thường <b>thiếu chủng vi khuẩn nốt sần phù hợp</b>. Tẩm hạt giúp vi khuẩn xâm nhập rễ sớm, tạo nhiều nốt sần, cố định đạm cho cây, giảm lượng phân đạm phải bón.</p>' },
        { q: 'Nêu lợi ích của việc dùng phân vi sinh phân giải chất hữu cơ khi ủ rơm rạ.',
          a: '<p>Vi sinh vật phân giải cellulose nhanh, rút ngắn thời gian ủ, tạo mùn và dinh dưỡng; giảm đốt đồng gây khói bụi, trả hữu cơ lại cho đất.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Vi khuẩn cố định đạm cộng sinh thường sống ở', o: ['nốt sần rễ cây họ đậu.', 'lá cây lúa.', 'quả cà chua chín.', 'nước biển.'], a: 0, why: 'Rhizobium cộng sinh trong nốt sần cây họ đậu.' },
        { t: 'mc', lv: 1, q: 'Chất mang thường dùng trong sản xuất phân vi sinh là', o: ['xi măng.', 'cát thạch anh.', 'muối ăn.', 'than bùn.'], a: 3, why: 'Than bùn giữ ẩm, nuôi vi sinh vật.' },
        { t: 'mc', lv: 2, q: 'Vai trò của vi sinh vật trong phân vi sinh chuyển hoá lân là', o: ['biến nitrogen thành lân.', 'diệt sâu cuốn lá.', 'chuyển lân khó tan thành lân cây dễ hấp thụ.', 'làm đất mặn hơn.'], a: 2, why: 'Chuyển hoá lân khó tan thành dễ tiêu.' },
        { t: 'mc', lv: 2, q: 'Bước ngay sau khi có giống vi sinh vật đặc hiệu trong sản xuất phân vi sinh là', o: ['đóng bao đem bán.', 'nhân giống để tăng số lượng vi sinh vật.', 'phơi nắng giống nhiều ngày.', 'đun sôi giống.'], a: 1, why: 'Phải nhân sinh khối trước khi phối trộn.' },
        { t: 'mc', lv: 3, q: 'Một nông dân muốn giảm đốt rơm sau vụ gặt và trả mùn cho đất. Nên dùng loại chế phẩm nào?', o: ['Phân vi sinh phân giải chất hữu cơ.', 'Thuốc trừ cỏ.', 'Phân kali chloride.', 'Vôi sống rải lên rơm khô.'], a: 0, why: 'Vi sinh vật phân giải chất hữu cơ phân huỷ rơm rạ.' },
        { t: 'tf', lv: 2, q: 'Xét phân bón vi sinh.', it: [
          ['Phân vi sinh phải đạt mật độ vi sinh vật theo tiêu chuẩn.', 1, 'Đúng.'],
          ['Có vi sinh vật cố định đạm sống tự do, không cần cộng sinh.', 1, 'Đúng. Ví dụ Azotobacter.'],
          ['Phân vi sinh cố định đạm tạo ra kali cho cây.', 0, 'Sai. Cung cấp đạm.'],
          ['Chế phẩm vi sinh đạt chuẩn không gây ô nhiễm môi trường.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 10, title: 'Thực hành: Nhận biết một số loại phân bón hoá học',
      aim: 'Học xong bài này em cần: nhận biết được phân đạm, lân, kali và vôi bằng quan sát, thử tính tan và một số phản ứng đơn giản; thực hiện an toàn.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Đi theo cây quyết định: <b>tan hay không tan → đốt có mùi khai không → màu gì</b>. Đây là quy trình chung để ôn tập; thao tác cụ thể làm theo sách giáo khoa và hướng dẫn của thầy cô.</div>

<h3>I. Chuẩn bị</h3>
<p>Mẫu phân đánh số; cốc, ống nghiệm, thìa; đèn cồn, than củi đã đốt đỏ, kẹp; nước sạch; (nếu có) dung dịch NaOH, BaCl<sub>2</sub>, AgNO<sub>3</sub>.</p>

<h3>II. Quy trình nhận biết</h3>
<figure class="fig"><svg viewBox="0 0 360 218" role="img" aria-label="Cây quyết định: phân tan nhiều trong nước thì đốt trên than, có mùi khai là đạm, không khai là kali; phân ít tan hoặc không tan thì xem màu, xám nâu là lân, trắng là vôi">
<g stroke="#9b1c40" stroke-width="2" fill="none"><path d="M180 36 L92 62"/><path d="M180 36 L268 62"/><path d="M92 90 V108"/><path d="M268 90 V108"/><path d="M92 136 L45 170"/><path d="M92 136 L135 170"/><path d="M268 136 L225 170"/><path d="M268 136 L315 170"/></g>
<g fill="#ffd166" stroke="#2a0a14" stroke-width="2"><rect x="108" y="8" width="144" height="28"/></g>
<g fill="#fff" stroke="#2a0a14" stroke-width="2"><rect x="40" y="62" width="104" height="28"/><rect x="216" y="62" width="104" height="28"/><rect x="30" y="108" width="124" height="28"/><rect x="206" y="108" width="124" height="28"/></g>
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="4" y="170" width="82" height="40"/><rect x="94" y="170" width="82" height="40"/><rect x="184" y="170" width="82" height="40"/><rect x="274" y="170" width="82" height="40"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="180" y="26">Hoà vào nước</text><text x="92" y="80">Tan nhiều</text><text x="268" y="80">Ít / không tan</text><text x="92" y="126">Đốt trên than đỏ</text><text x="268" y="126">Xem màu, dạng</text><text x="45" y="187">Mùi khai</text><text x="45" y="202">→ ĐẠM</text><text x="135" y="187">Không khai</text><text x="135" y="202">→ KALI</text><text x="225" y="187">Xám, nâu</text><text x="225" y="202">→ LÂN</text><text x="315" y="187">Trắng</text><text x="315" y="202">→ VÔI</text></g>
</svg></figure>
<div class="tbl"><table>
<thead><tr><th>Mẫu</th><th>Quan sát</th><th>Phép thử bổ sung</th></tr></thead>
<tbody>
<tr><td><b>Urea</b> (NH<sub>2</sub>)<sub>2</sub>CO</td><td>Hạt trắng, hút ẩm, tan nhiều, cốc nước lạnh đi</td><td>Đun, đốt: chảy lỏng, bốc <b>mùi khai</b></td></tr>
<tr><td><b>Đạm ammonium</b> (NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub></td><td>Tinh thể trắng, tan nhiều</td><td>Thêm NaOH: khí <b>mùi khai</b> (NH<sub>3</sub>); thêm BaCl<sub>2</sub>: kết tủa trắng</td></tr>
<tr><td><b>Kali chloride</b> KCl</td><td>Hạt/tinh thể màu hồng đỏ hoặc trắng, tan</td><td>Đốt: không khai, có thể nổ lách tách; AgNO<sub>3</sub>: kết tủa trắng</td></tr>
<tr><td><b>Phân lân</b></td><td>Bột xám, nâu hoặc xám xanh; ít tan hoặc không tan</td><td>Superphosphate có mùi hơi chua</td></tr>
<tr><td><b>Vôi</b></td><td>Bột trắng, ít tan</td><td>Vôi sống gặp nước toả nhiệt mạnh</td></tr>
</tbody></table></div>

<h3>III. An toàn</h3>
<ul>
<li>Không nếm, không đưa mũi sát mẫu: <b>vẫy tay</b> nhẹ để ngửi.</li>
<li>Đeo găng tay, kính; làm nơi thoáng khí; rửa tay, dọn dụng cụ sau khi làm.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Tan: <b>đạm, kali</b>; ít/không tan: <b>lân, vôi</b>. Mùi khai khi đốt hoặc gặp kiềm: <b>phân đạm</b> (ammonium, urea).</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Urea <b>không</b> cho khí khai ngay khi gặp NaOH lạnh như muối ammonium; nhận urea chủ yếu qua đốt, đun. Màu hạt phân tuỳ hãng sản xuất, nên không kết luận chỉ bằng màu khi hai mẫu cùng tan.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Phương trình hay hỏi: (NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub> + 2NaOH → Na<sub>2</sub>SO<sub>4</sub> + 2NH<sub>3</sub>↑ + 2H<sub>2</sub>O; KCl + AgNO<sub>3</sub> → AgCl↓ + KNO<sub>3</sub>; (NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub> + BaCl<sub>2</sub> → BaSO<sub>4</sub>↓ + 2NH<sub>4</sub>Cl.</div>
`,
      ex: [
        { q: 'Ba mẫu phân mất nhãn: urea, kali chloride, superphosphate. Trình bày cách nhận biết.',
          a: '<p>Hoà vào nước: <b>superphosphate</b> tan ít, còn cặn xám. Hai mẫu tan nhiều đem đốt trên than đỏ: mẫu chảy, bốc <b>mùi khai</b> là <b>urea</b>; mẫu không khai, nổ lách tách là <b>kali chloride</b> (có thể thử thêm AgNO<sub>3</sub> thấy kết tủa trắng).</p>' },
        { q: 'Vì sao phải vẫy tay khi ngửi khí thoát ra?',
          a: '<p>Khí NH<sub>3</sub> và khói khi đốt phân <b>kích ứng đường hô hấp</b>; vẫy tay đưa một lượng nhỏ về phía mũi, đủ nhận mùi mà an toàn.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Phân nào sau đây ít tan hoặc không tan trong nước?', o: ['Phân lân.', 'Urea.', 'Kali chloride.', 'Ammonium sulfate.'], a: 0, why: 'Phân lân khó tan.' },
        { t: 'mc', lv: 2, q: 'Mẫu phân tan nhiều, đốt trên than đỏ bốc mùi khai. Đó là', o: ['phân kali.', 'phân lân.', 'vôi.', 'phân đạm.'], a: 3, why: 'Mùi khai là của NH<sub>3</sub> từ phân đạm.' },
        { t: 'mc', lv: 2, q: 'Thêm dung dịch NaOH vào ammonium sulfate rồi đun nhẹ, khí thoát ra là', o: ['H<sub>2</sub>.', 'CO<sub>2</sub>.', 'NH<sub>3</sub>.', 'O<sub>2</sub>.'], a: 2, why: 'Muối ammonium gặp kiềm giải phóng NH<sub>3</sub>.' },
        { t: 'mc', lv: 2, q: 'Dung dịch phân kali chloride phản ứng với AgNO<sub>3</sub> cho', o: ['khí mùi khai.', 'kết tủa trắng.', 'dung dịch màu xanh.', 'khí không màu cháy được.'], a: 1, why: 'Ion Cl<sup>−</sup> tạo kết tủa AgCl.' },
        { t: 'mc', lv: 3, q: 'Cách làm nào an toàn nhất khi cần ngửi khí thoát ra từ ống nghiệm?', o: ['Đưa mũi sát miệng ống.', 'Vẫy tay nhẹ đưa khí về phía mũi.', 'Hít sâu trực tiếp.', 'Nếm thử dung dịch.'], a: 1, why: 'Vẫy tay hạn chế hít nhiều khí độc.' },
        { t: 'tf', lv: 2, q: 'Xét nhận biết phân bón.', it: [
          ['Đạm và kali đều tan tốt trong nước.', 1, 'Đúng.'],
          ['Chỉ dựa vào màu hạt là đủ phân biệt đạm và kali.', 0, 'Sai. Màu tuỳ nhà sản xuất, phải thử thêm.'],
          ['Vôi sống gặp nước toả nhiệt.', 1, 'Đúng.'],
          ['Đốt phân kali chloride sinh khí mùi khai rõ rệt.', 0, 'Sai. Phân kali không cho mùi khai.']
        ] }
      ]
    }
  ]
});
