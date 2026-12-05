/* Công nghệ 12 · Điện – điện tử · Chương 9 Vi điều khiển (Bài 24–26) và Tổng ôn. Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết Bài 24–25 (vietjack.me). Bài 26 là thực hành, viết theo nguyên lí chung (ví dụ bo Arduino Uno). */
CN.chapter({
  book: 'cn12-ddt', ch: 9, title: 'Vi điều khiển',
  lead: 'Khái niệm, sơ đồ chức năng của vi điều khiển; bo mạch lập trình và môi trường lập trình; thực hành tự động chỉnh độ sáng LED theo ánh sáng; tổng ôn cả sách.',
  lessons: [
    {
      no: 24, title: 'Khái quát về vi điều khiển',
      aim: 'Học xong bài này em cần: nêu khái niệm, nhiệm vụ, ứng dụng, phân loại vi điều khiển; vẽ sơ đồ chức năng và nêu vai trò từng khối.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Vi điều khiển là <b>một máy tính tí hon trong một con chip</b>: có "não" (CPU), "trí nhớ" (ROM, RAM) và "tay chân" (cổng vào, ra).</div>

<h3>I. Giới thiệu</h3>
<div class="box"><p><b>Vi điều khiển</b> là <b>mạch tích hợp có thể lập trình</b> để thực hiện chức năng <b>tính toán và điều khiển</b> cho một mục đích cụ thể; đảm nhiệm <b>đo lường và điều khiển</b> trong hệ thống.</p></div>
<ul>
<li><b>Ứng dụng:</b> phương tiện giao thông, thiết bị y tế, máy công nghiệp, công cụ nông nghiệp, thiết bị viễn thông, đồ gia dụng.</li>
<li><b>Phân loại:</b> theo <b>độ rộng dữ liệu</b> xử lí được (8 bit, 16 bit, 32 bit) và theo <b>họ vi điều khiển</b> (ví dụ 8051, PIC, AVR, ARM).</li>
</ul>

<h3>II. Sơ đồ chức năng</h3>
<figure class="fig"><svg viewBox="0 0 360 142" width="360" role="img" aria-label="Sơ đồ chức năng của vi điều khiển gồm khối đầu vào, bộ xử lí trung tâm, khối đầu ra và bộ nhớ">
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2.5"><rect x="8" y="16" width="86" height="48"/><rect x="266" y="16" width="86" height="48"/><rect x="100" y="94" width="160" height="42"/></g>
<rect x="134" y="12" width="92" height="56" fill="#ffd166" stroke="#2a0a14" stroke-width="3"/>
<path d="M94 40 H126 M226 40 H258 M180 76 V86" stroke="#9b1c40" stroke-width="3" fill="none"/>
<path d="M134 40 L124 34 V46 Z M266 40 L256 34 V46 Z M180 68 L174 78 H186 Z M180 94 L174 84 H186 Z" fill="#9b1c40"/>
<g font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="51" y="37">Khối</text><text x="51" y="53">đầu vào</text><text x="309" y="37">Khối</text><text x="309" y="53">đầu ra</text><text x="180" y="37">Bộ xử lí</text><text x="180" y="53">trung tâm</text><text x="180" y="112">Bộ nhớ</text><text x="180" y="128">ROM · RAM</text></g>
</svg></figure>
<div class="tbl"><table>
<thead><tr><th>Khối</th><th>Vai trò</th></tr></thead>
<tbody>
<tr><td><b>Bộ xử lí trung tâm (CPU)</b></td><td>Thực hiện <b>mọi thao tác tính toán, điều khiển</b>: phép số học, logic; đọc dữ liệu từ ngoài vào và chuyển ra ngoài</td></tr>
<tr><td><b>Bộ nhớ ROM</b></td><td>Chỉ đọc; <b>không mất dữ liệu khi mất nguồn</b>; thường lưu <b>câu lệnh</b></td></tr>
<tr><td><b>Bộ nhớ RAM</b></td><td>Truy cập ngẫu nhiên; <b>mất dữ liệu khi tắt nguồn</b>; lưu <b>dữ liệu tạm</b></td></tr>
<tr><td><b>Khối đầu vào, đầu ra</b></td><td>Ghép nối với thiết bị ngoại vi qua các <b>cổng số</b> và <b>cổng tương tự</b></td></tr>
</tbody></table></div>
<p>CPU trao đổi với bộ nhớ bằng hai thao tác: <b>đọc</b> dữ liệu và <b>ghi</b> dữ liệu.</p>

<div class="key"><b class="lbl">Ghi nhớ</b><b>ROM giữ lệnh, không mất; RAM giữ tạm, mất khi tắt nguồn.</b> Bốn khối: vào, ra, CPU, bộ nhớ.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Vi điều khiển khác vi xử lí máy tính: nó <b>tích hợp sẵn bộ nhớ và cổng vào ra</b> trong một chip, dành cho nhiệm vụ cụ thể.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Cảm biến tương tự muốn vào CPU phải qua bộ biến đổi <b>ADC</b>. ADC 10 bit chia dải điện áp thành 2<sup>10</sup> = 1024 mức (0–1023); với dải 0–5 V mỗi mức khoảng 4,9 mV.</div>
`,
      ex: [
        { q: 'Máy giặt dùng vi điều khiển: nêu một tín hiệu vào, một xử lí của CPU và một tín hiệu ra.',
          a: '<p>Vào: cảm biến mực nước, nút chọn chế độ. CPU: so mực nước đo được với mức đặt, đếm thời gian. Ra: đóng van cấp nước, bật động cơ giặt.</p>' },
        { q: 'ADC 10 bit, điện áp tham chiếu 5 V đọc được giá trị 512. Điện áp vào xấp xỉ bao nhiêu?',
          a: '<p>U ≈ 512/1024 · 5 = <b>2,5 V</b>.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Vi điều khiển là', o: ['mạch tích hợp lập trình được để tính toán, điều khiển cho mục đích cụ thể.', 'một loại điện trở nhiệt.', 'máy phát tín hiệu hình sin.', 'cuộn dây cảm ứng.'], a: 0, why: 'Đúng khái niệm.' },
        { t: 'mc', lv: 1, q: 'Khối thực hiện mọi thao tác tính toán, điều khiển là', o: ['bộ nhớ ROM.', 'khối đầu vào.', 'bộ xử lí trung tâm.', 'khối đầu ra.'], a: 2, why: 'Đó là CPU.' },
        { t: 'mc', lv: 2, q: 'Dữ liệu trong RAM khi vi điều khiển tắt nguồn sẽ', o: ['được giữ vĩnh viễn.', 'chuyển sang cổng ra.', 'tăng gấp đôi.', 'bị mất.'], a: 3, why: 'RAM là bộ nhớ lưu tạm thời.' },
        { t: 'mc', lv: 2, q: 'Phân loại vi điều khiển theo 8 bit, 16 bit, 32 bit là theo', o: ['số chân.', 'độ rộng dữ liệu xử lí được.', 'điện áp nguồn.', 'màu vỏ.'], a: 1, why: 'Độ rộng dữ liệu tính theo bit.' },
        { t: 'mc', lv: 3, q: 'Thiết bị cần đọc điện áp biến thiên liên tục từ cảm biến, nên nối vào', o: ['cổng tương tự.', 'chân nguồn.', 'cổng số chỉ nhận 0/1 mà không biến đổi.', 'chân dao động.'], a: 0, why: 'Cổng tương tự đọc được mức điện áp liên tục.' },
        { t: 'tf', lv: 2, q: 'Xét vi điều khiển.', it: [
          ['ROM thường dùng để lưu câu lệnh.', 1, 'Đúng.'],
          ['Vi điều khiển giao tiếp với thiết bị ngoài qua cổng vào ra.', 1, 'Đúng.'],
          ['CPU không thực hiện được phép tính logic.', 0, 'Sai. CPU thực hiện phép số học và logic.'],
          ['Vi điều khiển không được ứng dụng trong thiết bị y tế.', 0, 'Sai. Có ứng dụng.']
        ] }
      ]
    },
    {
      no: 25, title: 'Bo mạch lập trình vi điều khiển',
      aim: 'Học xong bài này em cần: nêu chức năng các khối của bo mạch lập trình; trình bày các bước lập trình và môi trường lập trình tích hợp.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Viết chương trình trên máy tính, "bơm" sang chip qua bo mạch; bo mạch lo nguồn, xung nhịp, giao tiếp và đưa chân chip ra thành cổng dễ cắm.</div>

<h3>I. Vì sao cần bo mạch lập trình</h3>
<p>Chương trình được viết trên máy tính rồi <b>nạp</b> vào vi điều khiển qua <b>bo mạch lập trình</b>; bo mạch còn cung cấp <b>giao diện kết nối điện và cơ khí</b> để ghép vi điều khiển với thiết bị khác thuận tiện, tương thích.</p>

<h3>II. Cấu trúc</h3>
<div class="tbl"><table>
<thead><tr><th>Khối</th><th>Chức năng</th></tr></thead>
<tbody>
<tr><td><b>Nguồn</b></td><td>Cấp nguồn nuôi <b>ổn định</b> cho các khối</td></tr>
<tr><td><b>Vi điều khiển</b></td><td>Lưu trữ và <b>thực thi</b> chương trình được nạp</td></tr>
<tr><td><b>Dao động</b></td><td><b>Đồng bộ</b> hoạt động các khối bên trong vi điều khiển (xung nhịp)</td></tr>
<tr><td><b>Truyền thông</b></td><td>Trao đổi dữ liệu giữa vi điều khiển với thiết bị bên ngoài</td></tr>
<tr><td><b>Tín hiệu vào, ra</b></td><td>Nối cổng vào ra với <b>cảm biến</b>, <b>thiết bị chấp hành</b></td></tr>
</tbody></table></div>
<p><b>Ví dụ Arduino Uno:</b> vi điều khiển 8 bit ATmega328P, xung nhịp 16 MHz, 14 chân số (một số chân xuất xung PWM), 6 chân tương tự.</p>

<h3>III. Ứng dụng</h3>
<ul>
<li><b>Đo lường:</b> đọc dữ liệu cảm biến bằng <b>lệnh đọc cổng vào</b>, giám sát thông số.</li>
<li><b>Điều khiển:</b> điều khiển thiết bị theo kịch bản bằng <b>lệnh ghi cổng ra</b>.</li>
</ul>

<h3>IV. Lập trình</h3>
<div class="eq">Viết mã nguồn → Kiểm tra, sửa lỗi → Biên dịch sang mã máy → Nạp vào vi điều khiển<span class="nm">mã nguồn viết bằng ngôn ngữ bậc cao</span></div>
<p><b>Môi trường lập trình tích hợp (IDE)</b> gộp mọi bước trên: <b>thanh công cụ</b> (nút chức năng), <b>cửa sổ lập trình</b> (soạn thảo có hỗ trợ viết mã), <b>cửa sổ thông báo</b> (liệt kê thông báo của trình biên dịch).</p>
<div class="box"><p><b>Chương trình Arduino nháy LED ở chân 13:</b></p>
<pre style="margin:0;white-space:pre-wrap;font-size:.86rem">void setup() {
  pinMode(13, OUTPUT);
}
void loop() {
  digitalWrite(13, HIGH);
  delay(500);
  digitalWrite(13, LOW);
  delay(500);
}</pre>
<p><code>setup()</code> chạy một lần khi khởi động, <code>loop()</code> lặp mãi.</p></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Năm khối bo mạch: <b>nguồn, vi điều khiển, dao động, truyền thông, vào ra</b>. Bốn bước: <b>viết, sửa lỗi, biên dịch, nạp</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Vi điều khiển chỉ hiểu <b>mã máy</b>; mã nguồn phải <b>biên dịch</b> trước khi nạp. Biên dịch không báo lỗi chưa chắc chương trình đã chạy đúng ý.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Với chương trình nháy trên, chu kì 1 s nên f = 1 Hz. <b>PWM</b>: đóng mở rất nhanh, độ sáng LED theo <b>tỉ lệ thời gian bật</b> (độ rộng xung); <code>analogWrite(9, 64)</code> cho tỉ lệ bật khoảng 25 %.</div>
`,
      ex: [
        { q: 'Sửa chương trình để LED sáng 200 ms, tắt 800 ms. Tính tần số nháy.',
          a: '<p>Đổi thành <code>delay(200)</code> sau lệnh HIGH và <code>delay(800)</code> sau LOW. Chu kì 1000 ms nên f = <b>1 Hz</b>.</p>' },
        { q: 'Khối nào của bo mạch nhận tín hiệu từ cảm biến? Khối nào tạo xung nhịp?',
          a: '<p>Khối <b>tín hiệu vào, ra</b> nối cảm biến; khối <b>dao động</b> tạo xung nhịp đồng bộ.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Khối đồng bộ hoạt động của các khối chức năng bên trong vi điều khiển là khối', o: ['nguồn.', 'dao động.', 'truyền thông.', 'vào ra.'], a: 1, why: 'Khối dao động tạo nhịp.' },
        { t: 'mc', lv: 1, q: 'Bước ngay trước khi nạp chương trình vào vi điều khiển là', o: ['viết mã nguồn.', 'vẽ mạch in.', 'tháo bo mạch.', 'biên dịch mã nguồn sang mã máy.'], a: 3, why: 'Biên dịch rồi mới nạp.' },
        { t: 'mc', lv: 2, q: 'Trong IDE, nơi liệt kê thông báo của trình biên dịch là', o: ['cửa sổ thông báo.', 'thanh công cụ.', 'cửa sổ lập trình.', 'khối nguồn.'], a: 0, why: 'Cửa sổ thông báo.' },
        { t: 'mc', lv: 2, q: 'Trong chương trình Arduino, phần lặp lại liên tục là', o: ['setup().', 'pinMode().', 'loop().', 'delay().'], a: 2, why: 'loop() lặp mãi.' },
        { t: 'mc', lv: 3, q: 'LED sáng 100 ms rồi tắt 100 ms, lặp lại. Tần số nháy là', o: ['0,2 Hz.', '5 Hz.', '10 Hz.', '200 Hz.'], a: 1, fix: 1, why: 'Chu kì 0,2 s nên f = 5 Hz.' },
        { t: 'tf', lv: 2, q: 'Xét bo mạch lập trình.', it: [
          ['Khối nguồn cung cấp điện áp ổn định cho các khối khác.', 1, 'Đúng.'],
          ['Vi điều khiển trên bo mạch lưu và thực thi chương trình được nạp.', 1, 'Đúng.'],
          ['Đo lường dùng lệnh ghi ra cổng ra để lấy dữ liệu cảm biến.', 0, 'Sai. Đo lường dùng lệnh đọc cổng vào.'],
          ['IDE chỉ dùng để soạn thảo, không biên dịch được.', 0, 'Sai. IDE hợp nhất các bước, gồm biên dịch và nạp.']
        ] }
      ]
    },
    {
      no: 26, title: 'Thực hành: Thiết kế, lắp ráp, kiểm tra mạch tự động điều chỉnh cường độ sáng của LED theo môi trường xung quanh',
      aim: 'Học xong bài này em cần: thiết kế mạch dùng cảm biến ánh sáng và vi điều khiển; viết, nạp chương trình chỉnh độ sáng LED; kiểm tra và đánh giá.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Trời càng tối, LED càng sáng. Quang trở "nhìn" ánh sáng, vi điều khiển "quyết định", LED "làm theo".</div>
<p><i>Linh kiện, chân nối cụ thể theo SGK; dưới đây là phương án dùng bo Arduino Uno để ôn tập.</i></p>

<h3>I. Phân tích và thiết kế</h3>
<div class="eq">Quang trở (cầu phân áp) → chân A0 → vi điều khiển → chân PWM → điện trở → LED<span class="nm">đo → xử lí → chấp hành</span></div>
<ul>
<li><b>Cầu phân áp:</b> quang trở nối +5 V tới A0, điện trở cố định (ví dụ 10 kΩ) nối A0 xuống đất. Sáng mạnh → quang trở nhỏ → điện áp A0 cao.</li>
<li><b>LED</b> nối chân PWM (ví dụ 9) qua điện trở hạn dòng (220–330 Ω).</li>
</ul>

<h3>II. Chương trình</h3>
<div class="box"><pre style="margin:0;white-space:pre-wrap;font-size:.86rem">const int camBien = A0;
const int led = 9;
void setup() {
  pinMode(led, OUTPUT);
}
void loop() {
  int anhSang = analogRead(camBien);
  int doSang = map(anhSang, 0, 1023, 255, 0);
  analogWrite(led, doSang);
  delay(50);
}</pre></div>

<h3>III. Lắp ráp, kiểm tra</h3>
<div class="tbl"><table>
<thead><tr><th>Bước</th><th>Việc làm</th></tr></thead>
<tbody>
<tr><td><b>1</b></td><td>Chuẩn bị bo mạch, quang trở, điện trở, LED, bo thử, dây nối, cáp nạp</td></tr>
<tr><td><b>2</b></td><td>Lắp mạch khi <b>chưa cấp nguồn</b>; kiểm tra chiều LED, trị số điện trở</td></tr>
<tr><td><b>3</b></td><td>Viết chương trình trên IDE, biên dịch, sửa lỗi, nạp</td></tr>
<tr><td><b>4</b></td><td>Thử ở sáng mạnh, che tay, tối hẳn; quan sát độ sáng LED</td></tr>
<tr><td><b>5</b></td><td>Hiệu chỉnh dải đo, ghi nhận xét, đề xuất cải tiến (đèn đường, đèn học tự chỉnh)</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b><code>analogRead</code> trả giá trị <b>0–1023</b>; <code>analogWrite</code> nhận <b>0–255</b>; <code>map</code> đổi thang, đảo chiều.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Đổi vị trí quang trở và điện trở cố định trong cầu phân áp thì chiều đo <b>đảo ngược</b>: phải đổi lại tham số trong <code>map</code>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Trong phòng, giá trị đo thường chỉ nằm trong một khoảng hẹp, ví dụ 200–800. Dùng <code>map(anhSang, 200, 800, 255, 0)</code> rồi <code>constrain(doSang, 0, 255)</code> để dải sáng của LED rộng hơn.</div>
`,
      ex: [
        { q: 'Với chương trình trên, nếu analogRead trả 341 thì giá trị doSang xấp xỉ bao nhiêu?',
          a: '<p>map tỉ lệ: doSang ≈ 255 − 341·255/1023 ≈ 255 − 85 = <b>170</b> (tỉ lệ bật khoảng 67 %).</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Cảm biến ánh sáng dùng trong mạch là', o: ['nhiệt điện trở.', 'cuộn cảm.', 'tụ hoá.', 'quang điện trở.'], a: 3, why: 'Quang trở đổi trị số theo ánh sáng.' },
        { t: 'mc', lv: 1, q: 'LED thay đổi độ sáng bằng cách dùng', o: ['chân PWM và lệnh analogWrite.', 'chân nguồn 5 V trực tiếp.', 'lệnh delay đơn thuần.', 'tụ lọc nguồn.'], a: 0, why: 'PWM chỉnh tỉ lệ thời gian bật.' },
        { t: 'mc', lv: 2, q: 'Hàm analogRead trên Arduino Uno trả về giá trị trong khoảng', o: ['0–1.', '0–255.', '0–1023.', '0–5000.'], a: 2, fix: 1, why: 'ADC 10 bit.' },
        { t: 'mc', lv: 3, q: 'Che tối quang trở (mắc phía +5 V) thì', o: ['điện áp A0 tăng, LED tắt.', 'điện áp A0 giảm, LED sáng hơn.', 'A0 không đổi.', 'bo mạch mất nguồn.'], a: 1, why: 'Quang trở lớn khi tối, A0 giảm; map đảo chiều làm LED sáng hơn.' },
        { t: 'mc', lv: 2, q: 'Vì sao LED phải mắc kèm điện trở?', o: ['Để tăng điện áp.', 'Để hạn chế dòng, tránh cháy LED.', 'Để đảo cực LED.', 'Để lưu chương trình.'], a: 1, why: 'Điện trở hạn dòng.' },
        { t: 'tf', lv: 2, q: 'Xét mạch tự chỉnh độ sáng.', it: [
          ['Hệ thống gồm khối đo, xử lí và chấp hành.', 1, 'Đúng.'],
          ['Nên lắp mạch khi bo đang được cấp nguồn để thử ngay.', 0, 'Sai. Lắp khi chưa cấp nguồn.'],
          ['Hàm map dùng để đổi thang giá trị.', 1, 'Đúng.'],
          ['analogWrite nhận giá trị từ 0 đến 1023.', 0, 'Sai. Từ 0 đến 255.']
        ] }
      ]
    },
    {
      no: 0, title: 'Tổng ôn Công nghệ 12 · Điện – điện tử',
      aim: 'Hệ thống lại cả sách: sơ đồ tư duy chín chương, công thức cần nhớ, những cặp khái niệm dễ nhầm và câu hỏi tổng hợp.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả sách</b>Nửa đầu là <b>điện năng</b>: sản xuất → truyền tải → phân phối → dùng trong nhà, an toàn, tiết kiệm. Nửa sau là <b>tín hiệu</b>: linh kiện → mạch tương tự → mạch số → vi điều khiển.</div>

<h3>Sơ đồ tư duy</h3>
<div class="mind">
<div class="mind-c">Công nghệ 12 · Điện – điện tử<small>kĩ thuật điện và kĩ thuật điện tử</small></div>
<div class="node"><h5>Ch.1–2 · Điện quốc gia (Bài 1–7)</h5><ul><li>Mạch ba pha: nối Y, nối Δ</li><li>Phát → truyền tải cao áp → phân phối → tiêu thụ</li><li>Nhiệt điện, thuỷ điện, hạt nhân, tái tạo</li><li>Mạng điện sản xuất nhỏ, sinh hoạt 220/380 V, 50 Hz</li></ul></div>
<div class="node"><h5>Ch.3–4 · Trong gia đình (Bài 8–12)</h5><ul><li>Công tơ → aptomat tổng → nhánh → thiết bị</li><li>Aptomat, cầu dao, công tắc, ổ cắm, dây dẫn</li><li>An toàn điện; tiết kiệm = giảm tổn thất + giảm tiêu thụ</li></ul></div>
<div class="node"><h5>Ch.5–6 · Điện tử, linh kiện (Bài 13–17)</h5><ul><li>Tương tự và số; năm nhóm nghề</li><li>R, C, L, diode, transistor, IC</li><li>Phát hiện dòng AC bằng cảm ứng điện từ</li></ul></div>
<div class="node"><h5>Ch.7 · Tương tự (Bài 18–20)</h5><ul><li>Khuếch đại, điều chế, giải điều chế</li><li>Op-amp: đảo, không đảo, cộng, trừ, so sánh</li></ul></div>
<div class="node"><h5>Ch.8 · Số (Bài 21–23)</h5><ul><li>NOT, AND, OR, NAND, NOR</li><li>Mạch tổ hợp, mạch dãy, Flip-Flop, đếm</li><li>Thiết kế mạch báo cháy</li></ul></div>
<div class="node"><h5>Ch.9 · Vi điều khiển (Bài 24–26)</h5><ul><li>CPU, ROM, RAM, cổng vào ra</li><li>Bo mạch: nguồn, dao động, truyền thông</li><li>Viết → biên dịch → nạp</li></ul></div>
</div>

<h3>Công thức cần nhớ</h3>
<div class="tbl"><table>
<thead><tr><th>Nội dung</th><th>Công thức</th></tr></thead>
<tbody>
<tr><td>Nối sao (Y)</td><td>U<sub>d</sub> = √3 U<sub>p</sub>; I<sub>d</sub> = I<sub>p</sub></td></tr>
<tr><td>Nối tam giác (Δ)</td><td>U<sub>d</sub> = U<sub>p</sub>; I<sub>d</sub> = √3 I<sub>p</sub></td></tr>
<tr><td>Công suất ba pha đối xứng</td><td>P = √3 U<sub>d</sub> I<sub>d</sub> cos φ</td></tr>
<tr><td>Điện năng</td><td>A = P · t (kWh)</td></tr>
<tr><td>Dung kháng, cảm kháng</td><td>X<sub>C</sub> = 1/(2πfC); X<sub>L</sub> = 2πfL</td></tr>
<tr><td>Transistor khuếch đại</td><td>β = I<sub>C</sub>/I<sub>B</sub>; I<sub>E</sub> = I<sub>B</sub> + I<sub>C</sub></td></tr>
<tr><td>Khuếch đại đảo; không đảo</td><td>−R<sub>2</sub>/R<sub>1</sub>; 1 + R<sub>2</sub>/R<sub>1</sub></td></tr>
<tr><td>Tín hiệu số</td><td>T<sub>b</sub> = 1/R; n Flip-Flop đếm 2<sup>n</sup> trạng thái</td></tr>
</tbody></table></div>

<h3>Cặp dễ nhầm</h3>
<div class="tbl"><table>
<thead><tr><th>Cặp</th><th>Phân biệt</th></tr></thead>
<tbody>
<tr><td>Tụ điện – cuộn cảm</td><td>Tụ chặn một chiều; cuộn cảm cản cao tần</td></tr>
<tr><td>NPN – PNP</td><td>Mũi tên E hướng ra – hướng vào; mã C, D – A, B</td></tr>
<tr><td>Điều chế – giải điều chế</td><td>Gắn tin lên sóng mang – lấy tin ra</td></tr>
<tr><td>Tổ hợp – dãy</td><td>Không nhớ – có nhớ</td></tr>
<tr><td>ROM – RAM</td><td>Giữ khi mất điện – mất khi tắt nguồn</td></tr>
<tr><td>Quá tải – dòng rò</td><td>Aptomat thường cắt quá tải, ngắn mạch – cần chống rò để chống giật</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Cách ôn</b>Học thuộc bảng công thức, tự vẽ lại sơ đồ mạch ba pha, op-amp, cổng logic; làm câu đúng/sai và đề luyện HSG nhiều lần.</div>
`,
      ex: [
        { q: 'Tải ba pha đối xứng nối sao vào lưới 220/380 V, mỗi pha là điện trở 22 Ω. Tính dòng dây và công suất.',
          a: '<p>U<sub>p</sub> = 220 V, I<sub>p</sub> = I<sub>d</sub> = 220/22 = <b>10 A</b>. P = 3 · 220 · 10 = <b>6 600 W</b> (cũng bằng √3 · 380 · 10 ≈ 6,58 kW, lệch do làm tròn 380).</p>' },
        { q: 'Thiết kế hệ đèn hành lang: LED sáng khi trời tối (L = 1) và có người (P = 1). Viết hàm và nêu cổng cần dùng.',
          a: '<p>Y = L·P, dùng một cổng <b>AND</b>. Nếu cảm biến ánh sáng cho 1 khi sáng thì Y = đảo(S)·P, thêm một cổng NOT.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Trong mạng ba pha 220/380 V, 380 V là', o: ['điện áp pha.', 'điện áp dây.', 'điện áp trung tính đất.', 'điện áp một chiều.'], a: 1, why: 'Điện áp giữa hai dây pha.' },
        { t: 'mc', lv: 2, q: 'Tải nối tam giác có Ip = 10 A thì dòng dây xấp xỉ', o: ['5,8 A.', '10 A.', '17,3 A.', '30 A.'], a: 2, fix: 1, why: 'Id = căn 3 × Ip.' },
        { t: 'mc', lv: 2, q: 'Linh kiện chỉnh lưu dòng xoay chiều thành một chiều là', o: ['diode.', 'tụ điện.', 'điện trở.', 'cuộn cảm.'], a: 0, why: 'Diode chỉ dẫn một chiều.' },
        { t: 'mc', lv: 2, q: 'Mạch khuếch đại không đảo có R2 = 9R1 có hệ số khuếch đại', o: ['8.', '9.', '−9.', '10.'], a: 3, why: '1 + 9 = 10.' },
        { t: 'mc', lv: 3, q: 'Bếp 2 kW dùng 1,5 giờ mỗi ngày, 30 ngày, giá 2 500 đồng/kWh. Tiền điện là', o: ['112 500 đồng.', '225 000 đồng.', '90 000 đồng.', '2 250 000 đồng.'], a: 1, why: '2 × 1,5 × 30 = 90 kWh, × 2500 = 225 000 đồng.' },
        { t: 'mc', lv: 3, q: 'Cổng cho y = 0 chỉ khi cả hai lối vào bằng 1 là', o: ['NOR.', 'AND.', 'OR.', 'NAND.'], a: 3, why: 'NAND là đảo của AND.' },
        { t: 'tf', lv: 2, q: 'Câu hỏi tổng hợp.', it: [
          ['Truyền tải điện đi xa dùng điện áp cao để giảm tổn hao.', 1, 'Đúng.'],
          ['Tụ điện cho dòng một chiều đi qua liên tục.', 0, 'Sai. Tụ chặn một chiều.'],
          ['Mạch đếm là mạch dãy.', 1, 'Đúng.'],
          ['Dữ liệu trong ROM mất khi tắt nguồn.', 0, 'Sai. ROM giữ dữ liệu.']
        ] }
      ]
    }
  ]
});
