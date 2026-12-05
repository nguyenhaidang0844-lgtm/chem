/* Công nghệ 12 · Điện – điện tử · Chương 8 Điện tử số (Bài 21–23). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết Bài 21–22 (vietjack.me). Bài 23 là thực hành, viết theo nguyên lí chung. */
CN.chapter({
  book: 'cn12-ddt', ch: 8, title: 'Điện tử số',
  lead: 'Tín hiệu số, tốc độ bit; các cổng logic NOT, AND, OR, NAND, NOR; mạch tổ hợp so sánh, mạch dãy Flip-Flop và mạch đếm; thiết kế mạch báo cháy.',
  lessons: [
    {
      no: 21, title: 'Tín hiệu số và các cổng logic cơ bản',
      aim: 'Học xong bài này em cần: nêu khái niệm, tham số của tín hiệu số; viết hàm, vẽ kí hiệu và lập bảng chân lí của các cổng logic cơ bản.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Điện tử số chỉ cần biết "<b>có</b>" hay "<b>không</b>", viết là 1 và 0. Cổng logic là những "câu hỏi" trên các bit: cả hai cùng 1? có ít nhất một cái 1? đảo lại?</div>

<h3>I. Tín hiệu số</h3>
<div class="box"><p><b>Tín hiệu số</b> là chuỗi tín hiệu <b>rời rạc</b>, mỗi tín hiệu có <b>biên độ không đổi trong một khoảng thời gian</b> nhất định.</p></div>
<ul>
<li><b>Ưu điểm:</b> <b>ít bị nhiễu</b>, dễ khôi phục; nén, xử lí, mã hoá, bảo mật tốt; nhiều người dùng chung đường truyền.</li>
<li><b>Bit:</b> đơn vị thông tin, thường biểu diễn bằng một mức điện áp: mức cao là 1, mức thấp là 0.</li>
<li><b>Tốc độ bit R:</b> số bit truyền trong một giây (bit/s). <b>Khoảng bit T<sub>b</sub>:</b> thời gian của một bit.</li>
</ul>
<div class="eq">T<sub>b</sub> = 1 / R<span class="nm">ví dụ R = 1 Mbit/s thì T<sub>b</sub> = 1 μs</span></div>

<h3>II. Cổng logic cơ bản</h3>
<div class="box"><p><b>Cổng logic</b> là mạch điện <b>thực hiện chức năng của một hàm logic</b>.</p></div>
<figure class="fig"><svg viewBox="0 0 360 260" width="360" role="img" aria-label="Kí hiệu các cổng AND, OR, NOT, NAND, NOR và XOR">
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2.5">
<path d="M45 20 H65 A20 20 0 0 1 65 60 H45 Z"/>
<path d="M225 20 Q255 20 270 40 Q255 60 225 60 Q237 40 225 20 Z"/>
<path d="M45 107 L79 125 L45 143 Z"/><circle cx="84" cy="125" r="5"/>
<path d="M225 105 H245 A20 20 0 0 1 245 145 H225 Z"/><circle cx="270" cy="125" r="5"/>
<path d="M45 190 Q75 190 90 210 Q75 230 45 230 Q57 210 45 190 Z"/><circle cx="95" cy="210" r="5"/>
<path d="M225 190 Q255 190 270 210 Q255 230 225 230 Q237 210 225 190 Z"/><path d="M219 190 Q231 210 219 230" fill="none"/>
</g>
<path d="M20 30 H45 M20 50 H45 M85 40 H110 M200 30 H229 M200 50 H229 M270 40 H295 M20 125 H45 M89 125 H110 M200 115 H225 M200 135 H225 M275 125 H295 M20 200 H49 M20 220 H49 M100 210 H120 M196 200 H223 M196 220 H223 M270 210 H295" stroke="#2a0a14" stroke-width="2.5" fill="none"/>
<g font-size="11" font-weight="700" fill="#2a0a14" text-anchor="middle"><text x="12" y="28">x<tspan font-size="8" dy="2">1</tspan></text><text x="12" y="56">x<tspan font-size="8" dy="2">2</tspan></text><text x="118" y="44">y</text><text x="190" y="28">x<tspan font-size="8" dy="2">1</tspan></text><text x="190" y="56">x<tspan font-size="8" dy="2">2</tspan></text><text x="304" y="44">y</text><text x="12" y="129">x</text><text x="118" y="129">y</text><text x="190" y="113">x<tspan font-size="8" dy="2">1</tspan></text><text x="190" y="141">x<tspan font-size="8" dy="2">2</tspan></text><text x="304" y="129">y</text><text x="12" y="198">x<tspan font-size="8" dy="2">1</tspan></text><text x="12" y="226">x<tspan font-size="8" dy="2">2</tspan></text><text x="128" y="214">y</text><text x="186" y="198">x<tspan font-size="8" dy="2">1</tspan></text><text x="186" y="226">x<tspan font-size="8" dy="2">2</tspan></text><text x="304" y="214">y</text></g>
<g font-size="13" font-weight="800" fill="#9b1c40" text-anchor="middle"><text x="65" y="80">AND</text><text x="248" y="80">OR</text><text x="65" y="164">NOT</text><text x="248" y="164">NAND</text><text x="70" y="250">NOR</text><text x="248" y="250">XOR (mở rộng)</text></g>
</svg></figure>
<div class="tbl"><table>
<thead><tr><th>Cổng</th><th>Hàm logic</th><th>Ra 1 khi</th></tr></thead>
<tbody>
<tr><td><b>NOT</b></td><td>y = x̄</td><td>vào bằng 0 (đảo)</td></tr>
<tr><td><b>AND</b></td><td>y = x<sub>1</sub>·x<sub>2</sub></td><td><b>tất cả</b> vào bằng 1</td></tr>
<tr><td><b>OR</b></td><td>y = x<sub>1</sub> + x<sub>2</sub></td><td><b>ít nhất một</b> vào bằng 1</td></tr>
<tr><td><b>NAND</b></td><td>đảo của x<sub>1</sub>·x<sub>2</sub></td><td>trừ khi tất cả bằng 1</td></tr>
<tr><td><b>NOR</b></td><td>đảo của x<sub>1</sub> + x<sub>2</sub></td><td>chỉ khi <b>tất cả</b> bằng 0</td></tr>
</tbody></table></div>
<div class="tbl narrow"><table>
<thead><tr><th>x<sub>1</sub> x<sub>2</sub></th><th>AND</th><th>OR</th><th>NAND</th><th>NOR</th><th>XOR</th></tr></thead>
<tbody>
<tr><td>0 0</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
<tr><td>0 1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td>1 0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td></tr>
<tr><td>1 1</td><td>1</td><td>1</td><td>0</td><td>0</td><td>0</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Chấm tròn ở lối ra nghĩa là <b>đảo</b>. NAND = AND + NOT, NOR = OR + NOT. <b>T<sub>b</sub> = 1/R</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Dấu "+" trong hàm logic là <b>OR</b>, không phải cộng số học: 1 + 1 = <b>1</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Định lí De Morgan: đảo của (a + b) = ā·b̄; đảo của (a·b) = ā + b̄. Chỉ dùng cổng <b>NAND</b> (hoặc NOR) làm được mọi cổng: nối chung hai đầu vào của NAND được cổng NOT. Đổi hệ: 13 = 1101<sub>2</sub>; 10110<sub>2</sub> = 22.</div>
`,
      ex: [
        { q: 'Đường truyền có tốc độ bit 2400 bit/s. Tính khoảng bit và thời gian truyền 1 200 bit.',
          a: '<p>T<sub>b</sub> = 1/2400 ≈ <b>0,417 ms</b>. Thời gian truyền 1200 bit = 1200/2400 = <b>0,5 s</b>.</p>' },
        { q: 'Dùng cổng NAND hai đầu vào tạo cổng AND.',
          a: '<p>Lấy một NAND cho đảo của (a·b), rồi đưa vào NAND thứ hai nối chung hai đầu vào (làm NOT): kết quả là <b>a·b</b>. Cần 2 cổng NAND.</p>' },
        { q: 'Cho y = (đảo x1)·x2 + x3. Tính y khi x1 = 0, x2 = 1, x3 = 0 và khi x1 = 1, x2 = 1, x3 = 0.',
          a: '<p>Trường hợp 1: đảo x1 = 1, 1·1 = 1, y = 1 + 0 = <b>1</b>. Trường hợp 2: đảo x1 = 0, y = 0 + 0 = <b>0</b>.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Ưu điểm của tín hiệu số so với tương tự là', o: ['biến đổi liên tục.', 'ít bị ảnh hưởng bởi nhiễu, dễ khôi phục.', 'không cần xử lí.', 'chỉ truyền được một người dùng.'], a: 1, why: 'Chỉ hai mức nên chống nhiễu tốt.' },
        { t: 'mc', lv: 1, q: 'Cổng cho lối ra bằng 1 chỉ khi tất cả lối vào bằng 1 là cổng', o: ['OR.', 'NOR.', 'NOT.', 'AND.'], a: 3, why: 'Đặc điểm cổng AND.' },
        { t: 'mc', lv: 2, q: 'Cổng NOR hai đầu vào cho y = 1 khi', o: ['x1 = 0 và x2 = 0.', 'x1 = 1 và x2 = 0.', 'x1 = 0 và x2 = 1.', 'x1 = 1 và x2 = 1.'], a: 0, why: 'NOR là đảo của OR.' },
        { t: 'mc', lv: 2, q: 'Tốc độ bit 5 000 bit/s thì khoảng bit là', o: ['0,5 ms.', '2 ms.', '0,2 ms.', '5 ms.'], a: 2, why: 'Tb = 1/5000 s = 0,2 ms.' },
        { t: 'mc', lv: 3, q: 'Biểu thức đảo của (a·b) tương đương với', o: ['ā·b̄.', 'a + b.', 'a·b.', 'ā + b̄.'], a: 3, why: 'Định lí De Morgan.' },
        { t: 'mc', lv: 3, q: 'Số nhị phân 1011 đổi sang thập phân là', o: ['9.', '11.', '13.', '1011.'], a: 1, fix: 1, why: '8 + 0 + 2 + 1 = 11.' },
        { t: 'tf', lv: 2, q: 'Xét các cổng logic.', it: [
          ['Cổng NOT chỉ có một lối vào.', 1, 'Đúng.'],
          ['Trong đại số logic, 1 + 1 = 2.', 0, 'Sai. 1 + 1 = 1 (phép OR).'],
          ['Nối chung hai lối vào của cổng NAND được cổng NOT.', 1, 'Đúng.'],
          ['Cổng OR cho ra 0 khi có một lối vào bằng 1.', 0, 'Sai. Cho ra 1.']
        ] }
      ]
    },
    {
      no: 22, title: 'Một số mạch xử lí tín hiệu trong điện tử số',
      aim: 'Học xong bài này em cần: phân biệt mạch logic tổ hợp và mạch dãy; phân tích mạch so sánh hai số, mạch đếm nhị phân dùng Flip-Flop.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b><b>Mạch tổ hợp</b> không có trí nhớ: vào thế nào ra thế ấy. <b>Mạch dãy</b> có trí nhớ: kết quả còn phụ thuộc "trước đó ra sao".</div>

<h3>I. Mạch logic tổ hợp</h3>
<div class="box"><p>Mạch tạo từ các cổng logic cơ bản, <b>trạng thái lối ra tại mỗi thời điểm chỉ phụ thuộc tổ hợp lối vào ở thời điểm đó</b>, không phụ thuộc trạng thái trước.</p></div>
<p><b>Phân loại:</b> mạch số học; bộ hợp kênh, phân kênh; bộ mã hoá, giải mã; mạch so sánh; bộ khoá, điều khiển logic.</p>
<h4>Mạch so sánh bằng hai số một bit</h4>
<div class="eq">C = Ā·B̄ + A·B<span class="nm">C = 1 khi A = B; dùng 2 cổng NOT, 2 cổng AND, 1 cổng OR</span></div>
<div class="tbl narrow"><table>
<thead><tr><th>A</th><th>B</th><th>C</th></tr></thead>
<tbody>
<tr><td>0</td><td>0</td><td><b>1</b></td></tr>
<tr><td>0</td><td>1</td><td>0</td></tr>
<tr><td>1</td><td>0</td><td>0</td></tr>
<tr><td>1</td><td>1</td><td><b>1</b></td></tr>
</tbody></table></div>

<h3>II. Mạch dãy</h3>
<div class="box"><p>Mạch tạo từ các cổng logic, <b>lối ra phụ thuộc cả tổ hợp lối vào hiện tại và trạng thái lối ra trước đó</b>.</p></div>
<p><b>Phân loại:</b> phần tử nhớ, Flip-Flop, bộ đếm, bộ ghi dịch, bộ chia tần.</p>
<h4>1. Flip-Flop D</h4>
<p>Là <b>phần tử nhớ có hai trạng thái ổn định</b> ứng với 0 và 1: lối vào dữ liệu <b>D</b>, lối vào xung <b>CLK</b>, hai lối ra <b>Q</b> và <b>Q̄</b>. Tới sườn xung tích cực, Q <b>chép</b> giá trị D; giữa hai xung Q <b>giữ nguyên</b>.</p>
<h4>2. Mạch đếm nhị phân hai bit</h4>
<p>Ghép hai Flip-Flop, mỗi cái nối Q̄ về D để <b>đảo trạng thái</b> mỗi lần có xung; xung cho tầng sau lấy từ tầng trước. Mạch đếm số xung, đồng thời <b>chia tần số</b>.</p>
<figure class="fig"><svg viewBox="0 0 360 170" width="360" role="img" aria-label="Giản đồ xung của mạch đếm nhị phân hai bit">
<path d="M60 12 V146 M95 12 V146 M130 12 V146 M165 12 V146 M200 12 V146 M235 12 V146 M270 12 V146 M305 12 V146" stroke="#d8c7cd" stroke-width="1" stroke-dasharray="3 3"/>
<path d="M48 40 H60 V20 H77.5 V40 H95 V20 H112.5 V40 H130 V20 H147.5 V40 H165 V20 H182.5 V40 H200 V20 H217.5 V40 H235 V20 H252.5 V40 H270 V20 H287.5 V40 H305 V20 H322.5 V40 H340" stroke="#2a0a14" stroke-width="2.2" fill="none"/>
<path d="M48 90 H60 V70 H95 V90 H130 V70 H165 V90 H200 V70 H235 V90 H270 V70 H305 V90 H340" stroke="#9b1c40" stroke-width="2.2" fill="none"/>
<path d="M48 140 H95 V120 H165 V140 H235 V120 H305 V140 H340" stroke="#c8301a" stroke-width="2.2" fill="none"/>
<g font-size="12" font-weight="800" fill="#2a0a14"><text x="8" y="34">CLK</text><text x="8" y="84">Q<tspan font-size="9" dy="2">0</tspan></text><text x="8" y="134">Q<tspan font-size="9" dy="2">1</tspan></text></g>
<g font-size="11" font-weight="800" fill="#9b1c40" text-anchor="middle"><text x="20" y="163">Q1Q0</text><text x="77.5" y="163">01</text><text x="112.5" y="163">10</text><text x="147.5" y="163">11</text><text x="182.5" y="163">00</text><text x="217.5" y="163">01</text><text x="252.5" y="163">10</text><text x="287.5" y="163">11</text><text x="322.5" y="163">00</text></g>
</svg></figure>
<div class="eq">00 → 01 → 10 → 11 → 00 …<span class="nm">tần số Q<sub>0</sub> = f/2, tần số Q<sub>1</sub> = f/4</span></div>

<div class="key"><b class="lbl">Ghi nhớ</b><b>Tổ hợp: không nhớ. Dãy: có nhớ.</b> n Flip-Flop đếm được <b>2<sup>n</sup></b> trạng thái (0 đến 2<sup>n</sup> − 1).</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Mạch so sánh C = Ā·B̄ + A·B cho 1 khi hai số <b>bằng nhau</b> (kể cả cùng bằng 0), không phải khi A = B = 1.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Mạch cộng bán phần: tổng S = A XOR B, nhớ C = A·B. Muốn đếm đến 9 (mạch đếm thập phân) cần 4 Flip-Flop và mạch phát hiện trạng thái 1010 để xoá về 0.</div>
`,
      ex: [
        { q: 'Mạch đếm gồm 3 Flip-Flop đếm được tối đa bao nhiêu trạng thái? Nếu xung vào 8 kHz thì tần số lối ra cuối là bao nhiêu?',
          a: '<p>2<sup>3</sup> = <b>8 trạng thái</b> (0–7). Mỗi tầng chia đôi: 8 kHz / 8 = <b>1 kHz</b>.</p>' },
        { q: 'Thiết kế mạch cho đèn sáng khi hai công tắc A, B ở trạng thái khác nhau.',
          a: '<p>Y = Ā·B + A·B̄ (cổng XOR): dùng 2 NOT, 2 AND, 1 OR, hoặc một cổng XOR.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Mạch mà lối ra chỉ phụ thuộc tổ hợp lối vào hiện tại là', o: ['mạch dãy.', 'mạch tổ hợp.', 'mạch đếm.', 'mạch ghi dịch.'], a: 1, why: 'Định nghĩa mạch logic tổ hợp.' },
        { t: 'mc', lv: 1, q: 'Flip-Flop là', o: ['cổng logic không nhớ.', 'nguồn xung xoay chiều.', 'linh kiện chỉnh lưu.', 'phần tử nhớ có hai trạng thái ổn định.'], a: 3, why: 'Hai trạng thái ổn định ứng với 0 và 1.' },
        { t: 'mc', lv: 2, q: 'Mạch so sánh C = Ā·B̄ + A·B cho C = 0 khi', o: ['A = B = 0.', 'A = B = 1.', 'A khác B.', 'không bao giờ.'], a: 2, why: 'C chỉ bằng 1 khi A = B.' },
        { t: 'mc', lv: 2, q: 'Sau 6 xung (bắt đầu từ 00), mạch đếm hai bit có trạng thái', o: ['00.', '01.', '10.', '11.'], a: 2, fix: 1, why: '6 chia 4 dư 2, tức 10.' },
        { t: 'mc', lv: 3, q: 'Muốn đếm được đến 15 cần ít nhất số Flip-Flop là', o: ['4.', '8.', '15.', '16.'], a: 0, fix: 1, why: '2 mũ 4 = 16 trạng thái, từ 0 đến 15.' },
        { t: 'tf', lv: 2, q: 'Xét mạch dãy và mạch tổ hợp.', it: [
          ['Bộ đếm là một mạch dãy.', 1, 'Đúng.'],
          ['Bộ mã hoá, giải mã thuộc loại mạch tổ hợp.', 1, 'Đúng.'],
          ['Mạch tổ hợp có phần tử nhớ lưu trạng thái trước.', 0, 'Sai. Mạch tổ hợp không nhớ.'],
          ['Hai Flip-Flop đếm được tám trạng thái.', 0, 'Sai. Được 4 trạng thái.']
        ] }
      ]
    },
    {
      no: 23, title: 'Thực hành: Lắp ráp, kiểm tra mạch báo cháy sử dụng các cổng logic cơ bản',
      aim: 'Học xong bài này em cần: lập bảng chân lí và hàm logic cho yêu cầu báo cháy; chọn IC, lắp ráp và kiểm tra mạch theo mọi tổ hợp lối vào.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Bài toán thiết kế số luôn đi đúng đường: <b>yêu cầu → bảng chân lí → hàm logic → chọn cổng → lắp → thử đủ mọi trường hợp</b>.</div>
<p><i>Sơ đồ cụ thể theo SGK; dưới đây là cách thiết kế và quy trình chung để ôn tập.</i></p>

<h3>I. Thiết kế mạch</h3>
<p>Ví dụ yêu cầu: cảm biến nhiệt A và cảm biến khói B báo 1 khi phát hiện; còi Y kêu khi <b>ít nhất một</b> cảm biến báo.</p>
<div class="tbl narrow"><table>
<thead><tr><th>A (nhiệt)</th><th>B (khói)</th><th>Y (còi)</th></tr></thead>
<tbody>
<tr><td>0</td><td>0</td><td>0</td></tr>
<tr><td>0</td><td>1</td><td>1</td></tr>
<tr><td>1</td><td>0</td><td>1</td></tr>
<tr><td>1</td><td>1</td><td>1</td></tr>
</tbody></table></div>
<div class="eq">Y = A + B<span class="nm">một cổng OR; thêm nút tạm tắt C thì Y = (A + B)·C̄</span></div>

<h3>II. Quy trình lắp ráp, kiểm tra</h3>
<div class="tbl"><table>
<thead><tr><th>Bước</th><th>Việc làm</th></tr></thead>
<tbody>
<tr><td><b>1. Chuẩn bị</b></td><td>IC cổng logic (OR <b>74HC32</b>, AND <b>74HC08</b>, NOT <b>74HC04</b>), công tắc giả lập cảm biến, điện trở, LED, còi, nguồn 5 V, bo mạch thử</td></tr>
<tr><td><b>2. Tra chân IC</b></td><td>Với các IC trên: chân <b>14</b> nối +5 V, chân <b>7</b> nối đất</td></tr>
<tr><td><b>3. Lắp mạch</b></td><td>Lối vào nối công tắc, có điện trở kéo xuống đất để không bị "thả nổi"; lối ra qua điện trở tới LED, còi lái bằng transistor</td></tr>
<tr><td><b>4. Kiểm tra</b></td><td>Cấp nguồn, thử lần lượt <b>mọi tổ hợp</b> lối vào, so với bảng chân lí</td></tr>
<tr><td><b>5. Báo cáo</b></td><td>Ghi kết quả, phân tích lỗi, cải tiến; thu dọn</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Số tổ hợp cần thử với n lối vào là <b>2<sup>n</sup></b>. Lối vào CMOS <b>không được để hở</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Chỉ thử trường hợp "có cháy" mà quên trường hợp không cháy: mạch có thể kêu liên tục mà vẫn tưởng đúng.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Giảm báo động giả với ba cảm biến: còi kêu khi <b>ít nhất hai</b> cảm biến báo: Y = A·B + B·C + A·C (3 cổng AND, OR ghép ba đầu).</div>
`,
      ex: [
        { q: 'Thiết kế mạch báo cháy: còi kêu khi cảm biến khói B báo, hoặc cả hai cảm biến nhiệt A1 và A2 cùng báo.',
          a: '<p>Y = B + A1·A2. Dùng 1 cổng AND (A1, A2) và 1 cổng OR (kết quả với B). Thử đủ 8 tổ hợp.</p>' },
        { q: 'Với ba cảm biến, còi kêu khi ít nhất hai cảm biến báo. Lập bảng và rút gọn hàm.',
          a: '<p>Y = 1 ở các tổ hợp 011, 101, 110, 111. Rút gọn: <b>Y = AB + BC + AC</b>.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Còi kêu khi ít nhất một trong hai cảm biến phát hiện cháy, cổng phù hợp là', o: ['AND.', 'NOT.', 'OR.', 'NOR.'], a: 2, why: 'Ít nhất một lối vào bằng 1 thì ra 1.' },
        { t: 'mc', lv: 1, q: 'Với IC 74HC32, chân nối nguồn dương là', o: ['chân 14.', 'chân 1.', 'chân 7.', 'chân 3.'], a: 0, why: 'Chân 14 là VCC, chân 7 là đất.' },
        { t: 'mc', lv: 2, q: 'Mạch có 3 lối vào, cần kiểm tra số tổ hợp là', o: ['3.', '6.', '8.', '9.'], a: 2, fix: 1, why: '2 mũ 3 = 8.' },
        { t: 'mc', lv: 2, q: 'Điện trở kéo xuống ở lối vào IC nhằm', o: ['tăng tần số.', 'giữ mức 0 xác định khi công tắc hở.', 'tăng độ sáng LED.', 'đảo tín hiệu.'], a: 1, why: 'Tránh lối vào bị thả nổi.' },
        { t: 'mc', lv: 3, q: 'Hàm Y = (A + B)·C̄ với A = 1, B = 0, C = 1 cho', o: ['Y = 1.', 'Y = A.', 'không xác định.', 'Y = 0.'], a: 3, why: 'Đảo C = 0 nên tích bằng 0.' },
        { t: 'tf', lv: 2, q: 'Xét thực hành mạch báo cháy.', it: [
          ['Trước khi lắp cần lập bảng chân lí theo yêu cầu.', 1, 'Đúng.'],
          ['Chỉ cần thử một tổ hợp lối vào là đủ kết luận mạch đúng.', 0, 'Sai. Phải thử mọi tổ hợp.'],
          ['Công tắc có thể dùng để giả lập tín hiệu cảm biến khi thử.', 1, 'Đúng.'],
          ['Còi công suất lớn có thể nối trực tiếp lối ra cổng logic mà không cần tầng lái.', 0, 'Sai. Lối ra cổng chỉ cho dòng nhỏ, nên lái bằng transistor.']
        ] }
      ]
    }
  ]
});
