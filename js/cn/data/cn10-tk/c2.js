/* Công nghệ 10 · Thiết kế và Công nghệ · Chương 2 Vẽ kĩ thuật (Bài 8–16). Tên chương/bài phải trùng js/cn/books.js. */
CN.chapter({
  book: 'cn10-tk', ch: 2, title: 'Vẽ kĩ thuật',
  lead: 'Bản vẽ kĩ thuật và các tiêu chuẩn trình bày; hình chiếu vuông góc, hình cắt và mặt cắt, hình chiếu trục đo, hình chiếu phối cảnh; quy ước vẽ ren; bản vẽ cơ khí, bản vẽ xây dựng và vẽ kĩ thuật bằng máy tính.',
  lessons: [
    {
      no: 8, title: 'Bản vẽ kĩ thuật và tiêu chuẩn trình bày bản vẽ kĩ thuật',
      aim: 'Học xong bài này em cần: nêu được khái niệm và vai trò của bản vẽ kĩ thuật; trình bày được các tiêu chuẩn trình bày bản vẽ (khổ giấy, khung bản vẽ và khung tên, tỉ lệ, nét vẽ, chữ viết, ghi kích thước); vận dụng để vẽ khung bản vẽ và ghi kích thước đúng quy tắc.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Bản vẽ kĩ thuật là <b>"ngôn ngữ chung"</b> của người làm kĩ thuật: ai ở đâu cũng đọc ra cùng một vật thể. Muốn vậy mọi người phải vẽ theo <b>cùng một bộ quy ước</b> (tiêu chuẩn): giấy cỡ nào, khung đặt ra sao, nét vẽ nào để làm gì, ghi kích thước thế nào.</div>

<h3>I. Khái niệm và vai trò của bản vẽ kĩ thuật</h3>
<div class="box"><p><b>Bản vẽ kĩ thuật</b> là tài liệu kĩ thuật trình bày bằng hình vẽ và kí hiệu quy ước, thể hiện <b>hình dạng, kết cấu, kích thước, vật liệu và yêu cầu kĩ thuật</b> của sản phẩm.</p></div>
<ul>
<li>Thể hiện <b>ý tưởng thiết kế</b> của người thiết kế.</li>
<li>Là <b>tài liệu để chế tạo hoặc thi công</b> sản phẩm, công trình.</li>
<li>Là <b>cơ sở để kiểm tra, đánh giá</b> sản phẩm.</li>
<li>Khi sử dụng: dùng để hướng dẫn sử dụng, bảo dưỡng, sửa chữa.</li>
</ul>

<h3>II. Tiêu chuẩn trình bày bản vẽ kĩ thuật</h3>
<h4>1. Khổ giấy (TCVN 7285:2003)</h4>
<p>Có <b>5 khổ giấy chính</b>. Khổ <b>A0</b> lớn nhất (diện tích khoảng 1 m<sup>2</sup>); cắt đôi một khổ theo cạnh dài thì được khổ nhỏ kế tiếp.</p>
<div class="tbl narrow"><table>
<thead><tr><th>Khổ giấy</th><th class="c">Kích thước (mm)</th></tr></thead>
<tbody>
<tr><td>A0</td><td class="c">1189 × 841</td></tr>
<tr><td>A1</td><td class="c">841 × 594</td></tr>
<tr><td>A2</td><td class="c">594 × 420</td></tr>
<tr><td>A3</td><td class="c">420 × 297</td></tr>
<tr><td>A4</td><td class="c">297 × 210</td></tr>
</tbody></table></div>
<h4>2. Khung bản vẽ và khung tên</h4>
<ul>
<li><b>Khung bản vẽ</b> vẽ bằng <b>nét liền đậm</b>, bên trái chừa rộng hơn để đóng tập.</li>
<li><b>Khung tên</b> đặt ở <b>góc dưới bên phải</b> bản vẽ, ghi các thông tin quản lí: tên gọi vật thể, vật liệu, tỉ lệ, kí hiệu bài tập (số hiệu bản vẽ), họ tên người vẽ và ngày lập, người kiểm tra và ngày kiểm tra, tên trường/lớp (đơn vị). Mẫu dùng trong nhà trường có kích thước 32 × 140 mm.</li>
</ul>
<h4>3. Tỉ lệ</h4>
<div class="box"><p><b>Tỉ lệ</b> là tỉ số giữa kích thước đo trên hình biểu diễn và kích thước thực tương ứng của vật thể.</p></div>
<div class="tbl narrow"><table>
<thead><tr><th>Loại tỉ lệ</th><th class="c">Ví dụ</th><th>Ý nghĩa</th></tr></thead>
<tbody>
<tr><td>Thu nhỏ</td><td class="c">1:2 · 1:5 · 1:10</td><td>Hình vẽ nhỏ hơn vật thật</td></tr>
<tr><td>Nguyên hình</td><td class="c">1:1</td><td>Hình vẽ bằng vật thật</td></tr>
<tr><td>Phóng to</td><td class="c">2:1 · 5:1 · 10:1</td><td>Hình vẽ lớn hơn vật thật (chi tiết nhỏ)</td></tr>
</tbody></table></div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Con số kích thước ghi trên bản vẽ luôn là <b>kích thước thực</b> của vật thể, <b>không phụ thuộc tỉ lệ</b>. Chỉ độ dài đo trên giấy mới thay đổi theo tỉ lệ. Ví dụ tỉ lệ 1:5, vật dài 450 mm: ghi <b>450</b>, đoạn vẽ trên giấy dài 450 : 5 = 90 mm.</div>
<h4>4. Nét vẽ (TCVN 8-24:2002)</h4>
<div class="tbl"><table>
<thead><tr><th>Tên nét</th><th>Hình dạng</th><th>Công dụng</th></tr></thead>
<tbody>
<tr><td><b>Nét liền đậm</b></td><td><svg viewBox="0 0 120 10" width="120" height="10" aria-hidden="true"><line x1="2" y1="5" x2="118" y2="5" stroke="#2a0a14" stroke-width="3"/></svg></td><td>Đường bao thấy, cạnh thấy; khung bản vẽ, khung tên; đường đỉnh ren</td></tr>
<tr><td><b>Nét liền mảnh</b></td><td><svg viewBox="0 0 120 10" width="120" height="10" aria-hidden="true"><line x1="2" y1="5" x2="118" y2="5" stroke="#2a0a14" stroke-width="1.2"/></svg></td><td>Đường kích thước, đường gióng, đường gạch mặt cắt, đường chân ren</td></tr>
<tr><td><b>Nét lượn sóng</b></td><td><svg viewBox="0 0 120 10" width="120" height="10" aria-hidden="true"><path d="M2 5 Q 12 -1 22 5 T 42 5 T 62 5 T 82 5 T 102 5 T 118 5" fill="none" stroke="#2a0a14" stroke-width="1.2"/></svg></td><td>Đường giới hạn của hình cắt cục bộ</td></tr>
<tr><td><b>Nét đứt mảnh</b></td><td><svg viewBox="0 0 120 10" width="120" height="10" aria-hidden="true"><line x1="2" y1="5" x2="118" y2="5" stroke="#2a0a14" stroke-width="1.2" stroke-dasharray="8 4"/></svg></td><td>Đường bao khuất, cạnh khuất</td></tr>
<tr><td><b>Nét gạch dài chấm mảnh</b></td><td><svg viewBox="0 0 120 10" width="120" height="10" aria-hidden="true"><line x1="2" y1="5" x2="118" y2="5" stroke="#2a0a14" stroke-width="1.2" stroke-dasharray="16 3 2 3"/></svg></td><td>Đường tâm, đường trục đối xứng</td></tr>
<tr><td><b>Nét gạch dài chấm đậm</b></td><td><svg viewBox="0 0 120 10" width="120" height="10" aria-hidden="true"><line x1="2" y1="5" x2="118" y2="5" stroke="#2a0a14" stroke-width="3" stroke-dasharray="16 3 2 3"/></svg></td><td>Vết (vị trí) mặt phẳng cắt</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Bề rộng <b>nét đậm gấp đôi nét mảnh</b> (ví dụ 0,5 mm và 0,25 mm). Mẹo nhớ: thấy được thì <b>liền</b>, khuất thì <b>đứt</b>; tâm và trục thì <b>gạch chấm</b>; đo đạc (kích thước, gióng, gạch mặt cắt) thì <b>liền mảnh</b>.</div>
<h4>5. Chữ viết</h4>
<ul>
<li><b>Khổ chữ</b> được xác định bằng chiều cao h của chữ hoa, tính bằng mm: 2,5; 3,5; 5; 7; 10; 14; 20.</li>
<li>Có hai kiểu: <b>kiểu A</b> (bề rộng nét chữ d = h/14) và <b>kiểu B</b> (d = h/10).</li>
<li>Chữ viết <b>đứng</b> hoặc <b>nghiêng 75°</b> so với phương nằm ngang.</li>
</ul>
<h4>6. Ghi kích thước (TCVN 5705:1993)</h4>
<figure class="fig"><svg viewBox="0 0 420 215" role="img" aria-label="Ví dụ ghi kích thước một tấm có lỗ">
<defs><marker id="arw-l8" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#2a0a14"/></marker></defs>
<rect x="60" y="30" width="160" height="100" fill="#fff3f7" stroke="#2a0a14" stroke-width="3"/>
<circle cx="140" cy="80" r="20" fill="#ffffff" stroke="#2a0a14" stroke-width="3"/>
<line x1="108" y1="80" x2="172" y2="80" stroke="#2a0a14" stroke-width="1.2" stroke-dasharray="14 3 2 3"/><line x1="140" y1="48" x2="140" y2="112" stroke="#2a0a14" stroke-width="1.2" stroke-dasharray="14 3 2 3"/>
<line x1="60" y1="134" x2="60" y2="168" stroke="#2a0a14" stroke-width="1.2"/><line x1="220" y1="134" x2="220" y2="168" stroke="#2a0a14" stroke-width="1.2"/>
<line x1="60" y1="160" x2="220" y2="160" stroke="#2a0a14" stroke-width="1.2" marker-start="url(#arw-l8)" marker-end="url(#arw-l8)"/>
<text x="140" y="154" text-anchor="middle" font-size="15" font-weight="700" fill="#2a0a14">80</text>
<line x1="224" y1="30" x2="258" y2="30" stroke="#2a0a14" stroke-width="1.2"/><line x1="224" y1="130" x2="258" y2="130" stroke="#2a0a14" stroke-width="1.2"/>
<line x1="250" y1="30" x2="250" y2="130" stroke="#2a0a14" stroke-width="1.2" marker-start="url(#arw-l8)" marker-end="url(#arw-l8)"/>
<text x="242" y="80" text-anchor="middle" font-size="15" font-weight="700" fill="#2a0a14" transform="rotate(-90 242 80)">50</text>
<polyline points="154,66 196,22 232,22" fill="none" stroke="#2a0a14" stroke-width="1.2"/><text x="236" y="27" font-size="15" font-weight="700" fill="#2a0a14">Ø20</text>
<g font-size="12" font-weight="700" fill="#c8301a"><text x="6" y="186">đường gióng</text><text x="100" y="200">đường kích thước</text><text x="262" y="160">con số kích thước</text></g>
<g stroke="#c8301a" stroke-width="1"><line x1="42" y1="180" x2="58" y2="166"/><line x1="150" y1="193" x2="150" y2="163"/><line x1="262" y1="154" x2="168" y2="150"/></g>
</svg><figcaption>Đường gióng và đường kích thước vẽ bằng nét liền mảnh; con số ghi kích thước thực (mm), không ghi đơn vị.</figcaption></figure>
<ul>
<li><b>Đường kích thước:</b> nét liền mảnh, <b>song song</b> với đoạn cần ghi, hai đầu có mũi tên, vẽ cách đường bao khoảng 10 mm.</li>
<li><b>Đường gióng:</b> nét liền mảnh, <b>vuông góc</b> với đoạn cần ghi, vượt quá đường kích thước khoảng 2 – 4 mm.</li>
<li><b>Con số kích thước:</b> chỉ <b>trị số thực</b>, ghi trên đường kích thước (ở giữa). Đơn vị mặc định là <b>milimét</b>, <b>không ghi đơn vị</b>. Kích thước thẳng đứng: con số đặt bên trái đường kích thước, đầu con số hướng sang trái.</li>
<li><b>Kí hiệu:</b> Ø chỉ đường kính, R chỉ bán kính, □ chỉ cạnh hình vuông.</li>
</ul>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Lỗi ghi kích thước hay gặp: ghi con số đo trên giấy thay vì kích thước thực; ghi kích thước thừa (một kích thước ghi hai lần) hoặc thiếu; để đường kích thước cắt nhau; dùng nét liền đậm cho đường gióng. Khi chấm bài, cần kiểm tra: đủ kích thước để chế tạo, mỗi kích thước chỉ ghi một lần, kích thước nhỏ ở trong, kích thước lớn ở ngoài.</div>
`,
      ex: [
        { q: 'Một chi tiết vẽ ở tỉ lệ 1:10; một đoạn đo trên bản vẽ được 24 mm. Tính kích thước thực và cho biết con số cần ghi trên bản vẽ.',
          a: '<p>Tỉ lệ 1:10 nghĩa là độ dài trên giấy bằng 1/10 độ dài thực, nên kích thước thực = 24 × 10 = <b>240 mm</b>. Con số ghi trên bản vẽ là <b>240</b> (luôn ghi kích thước thực).</p>' },
        { q: 'Cắt đôi một tờ giấy A3 theo cạnh dài thì được khổ giấy nào? Nêu kích thước.',
          a: '<p>Tờ A3 có kích thước 420 × 297 mm. Cắt đôi theo cạnh dài 420 mm được hai tờ 210 × 297 mm, tức khổ <b>A4</b> (297 × 210 mm).</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Khổ giấy A4 có kích thước (mm) là', o: ['297 × 210.', '420 × 297.', '210 × 148.', '594 × 420.'], a: 0, why: 'A4 = 297 × 210 mm; A3 = 420 × 297; A2 = 594 × 420.' },
        { t: 'mc', lv: 1, q: 'Khung tên của bản vẽ được đặt ở', o: ['góc dưới bên phải bản vẽ.', 'góc trên bên trái bản vẽ.', 'giữa bản vẽ.', 'góc trên bên phải bản vẽ.'], a: 0, why: 'Khung tên đặt ở góc dưới bên phải để ghi các thông tin quản lí bản vẽ.' },
        { t: 'mc', lv: 1, q: 'Tỉ lệ 1:2 là tỉ lệ', o: ['phóng to.', 'thu nhỏ.', 'nguyên hình.', 'không có trong tiêu chuẩn.'], a: 1, why: 'Tỉ lệ 1:2 nghĩa là hình vẽ nhỏ bằng một nửa vật thật nên là tỉ lệ thu nhỏ.' },
        { t: 'mc', lv: 2, q: 'Đường kích thước và đường gióng được vẽ bằng nét', o: ['liền đậm.', 'đứt mảnh.', 'liền mảnh.', 'gạch dài chấm mảnh.'], a: 2, why: 'Đường kích thước và đường gióng vẽ bằng nét liền mảnh.' },
        { t: 'mc', lv: 2, q: 'Nét gạch dài chấm mảnh dùng để vẽ', o: ['đường bao thấy.', 'đường bao khuất.', 'đường tâm, đường trục đối xứng.', 'đường giới hạn hình cắt cục bộ.'], a: 2, why: 'Nét gạch dài chấm mảnh dùng cho đường tâm và đường trục đối xứng.' },
        { t: 'mc', lv: 2, q: 'Trên bản vẽ tỉ lệ 1:5, một đoạn của vật thể có kích thước thực 450 mm thì con số kích thước ghi trên bản vẽ là', o: ['90.', '225.', '450.', '2250.'], a: 2, fix: 1, why: 'Con số kích thước luôn là kích thước thực (450 mm), không phụ thuộc tỉ lệ. Đoạn vẽ trên giấy dài 450 : 5 = 90 mm.' },
        { t: 'mc', lv: 3, q: 'Một chi tiết dài thực 36 mm được vẽ ở tỉ lệ 2:1. Đoạn thẳng biểu diễn chi tiết đó trên giấy dài', o: ['18 mm.', '36 mm.', '72 mm.', '144 mm.'], a: 2, fix: 1, why: 'Tỉ lệ 2:1 là phóng to gấp đôi nên đoạn trên giấy dài 36 × 2 = 72 mm; con số kích thước ghi vẫn là 36.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về tiêu chuẩn trình bày bản vẽ kĩ thuật.', it: [
          ['Khổ giấy A3 có kích thước 420 × 297 mm.', 1, 'Đúng. A3 = 420 × 297 mm.'],
          ['Nét liền đậm dùng để vẽ đường kích thước.', 0, 'Sai. Đường kích thước vẽ bằng nét liền mảnh; nét liền đậm dùng cho đường bao thấy, khung bản vẽ.'],
          ['Con số kích thước ghi trên bản vẽ phụ thuộc vào tỉ lệ của bản vẽ.', 0, 'Sai. Con số kích thước luôn là kích thước thực của vật thể.'],
          ['Đơn vị độ dài mặc định trên bản vẽ kĩ thuật là milimét và không ghi đơn vị sau con số.', 1, 'Đúng. Đó là quy ước khi ghi kích thước.']
        ] }
      ]
    },
    {
      no: 9, title: 'Hình chiếu vuông góc',
      aim: 'Học xong bài này em cần: trình bày được phương pháp chiếu góc thứ nhất (ba mặt phẳng hình chiếu, hướng chiếu, vị trí các hình chiếu) và phân biệt với phương pháp chiếu góc thứ ba; nêu được quan hệ kích thước giữa các hình chiếu và các bước vẽ hình chiếu vuông góc của vật thể.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Hãy tưởng tượng vật thể nằm trong một chiếc hộp trong suốt có ba mặt <b>trước, trên, trái</b> làm màn chiếu. "Nhìn" vuông góc vào từng mặt ta được ba hình: <b>hình chiếu đứng, hình chiếu bằng, hình chiếu cạnh</b>. Mở hộp trải phẳng ra giấy thì có bản vẽ ba hình chiếu.</div>

<h3>I. Phương pháp chiếu góc thứ nhất</h3>
<p>Theo tiêu chuẩn Việt Nam, bản vẽ dùng <b>phương pháp chiếu góc thứ nhất</b>: vật thể đặt <b>giữa người quan sát và mặt phẳng hình chiếu</b>.</p>
<div class="tbl"><table>
<thead><tr><th>Mặt phẳng hình chiếu</th><th class="c">Kí hiệu</th><th>Hướng chiếu</th><th>Hình chiếu thu được</th></tr></thead>
<tbody>
<tr><td>Mặt đứng</td><td class="c">P<sub>1</sub></td><td>Từ <b>trước</b> vào</td><td><b>Hình chiếu đứng</b></td></tr>
<tr><td>Mặt bằng</td><td class="c">P<sub>2</sub></td><td>Từ <b>trên</b> xuống</td><td><b>Hình chiếu bằng</b></td></tr>
<tr><td>Mặt cạnh</td><td class="c">P<sub>3</sub></td><td>Từ <b>trái</b> sang</td><td><b>Hình chiếu cạnh</b></td></tr>
</tbody></table></div>
<p>Để có bản vẽ phẳng: giữ nguyên P<sub>1</sub>, <b>quay P<sub>2</sub> xuống dưới 90°</b> và <b>quay P<sub>3</sub> sang phải 90°</b>. Vì vậy trên bản vẽ:</p>
<ul>
<li>hình chiếu <b>bằng</b> nằm <b>dưới</b> hình chiếu đứng;</li>
<li>hình chiếu <b>cạnh</b> nằm <b>bên phải</b> hình chiếu đứng.</li>
</ul>
<figure class="fig"><svg viewBox="0 0 640 310" role="img" aria-label="Ba hình chiếu của một khối bậc và quan hệ kích thước giữa chúng">
<polygon points="60,30 172,30 172,86 256,86 256,170 60,170" fill="#fff3f7" stroke="#2a0a14" stroke-width="3"/>
<text x="116" y="108" text-anchor="middle" font-size="13" font-weight="700" fill="#7a1633">Hình chiếu đứng</text>
<rect x="60" y="210" width="196" height="84" fill="#fff3f7" stroke="#2a0a14" stroke-width="3"/><line x1="172" y1="210" x2="172" y2="294" stroke="#2a0a14" stroke-width="3"/>
<text x="116" y="258" text-anchor="middle" font-size="13" font-weight="700" fill="#7a1633">Hình chiếu bằng</text>
<rect x="296" y="30" width="84" height="140" fill="#fff3f7" stroke="#2a0a14" stroke-width="3"/><line x1="296" y1="86" x2="380" y2="86" stroke="#2a0a14" stroke-width="2" stroke-dasharray="8 5"/>
<text x="338" y="190" text-anchor="middle" font-size="13" font-weight="700" fill="#7a1633">Hình chiếu cạnh</text>
<g stroke="#9b1c40" stroke-width="1" stroke-dasharray="3 4"><line x1="60" y1="170" x2="60" y2="210"/><line x1="172" y1="170" x2="172" y2="210"/><line x1="256" y1="170" x2="256" y2="210"/><line x1="172" y1="30" x2="296" y2="30"/><line x1="256" y1="86" x2="296" y2="86"/><line x1="256" y1="170" x2="296" y2="170"/></g>
<g font-size="13" fill="#2a0a14"><text x="410" y="62" font-weight="700">Quan hệ kích thước:</text><text x="410" y="86">Dài: HC đứng = HC bằng</text><text x="410" y="108">Cao: HC đứng = HC cạnh</text><text x="410" y="130">Rộng: HC bằng = HC cạnh</text><text x="410" y="176" font-weight="700">Nét vẽ:</text><text x="410" y="198">Liền đậm: cạnh thấy</text><text x="410" y="220">Đứt: cạnh khuất (HC cạnh)</text><text x="410" y="260" font-size="12" fill="#6d4a57">HC = hình chiếu</text></g>
</svg><figcaption>Khối bậc (khuyết một góc phía trên bên phải) chiếu theo phương pháp góc thứ nhất. Đường chấm gạch là đường gióng giữa các hình chiếu.</figcaption></figure>
<div class="key"><b class="lbl">Ghi nhớ</b>Ba hình chiếu có quan hệ kích thước: <b>đứng và bằng cùng chiều dài</b> (thẳng cột), <b>đứng và cạnh cùng chiều cao</b> (ngang bằng), <b>bằng và cạnh cùng chiều rộng</b>. Nhờ đó biết hai hình chiếu có thể suy ra hình chiếu thứ ba.</div>

<h4>Hình chiếu của một số khối hình học</h4>
<div class="tbl"><table>
<thead><tr><th>Khối</th><th class="c">Hình chiếu đứng</th><th class="c">Hình chiếu bằng</th><th class="c">Hình chiếu cạnh</th></tr></thead>
<tbody>
<tr><td>Hình hộp chữ nhật</td><td class="c">Chữ nhật</td><td class="c">Chữ nhật</td><td class="c">Chữ nhật</td></tr>
<tr><td>Hình trụ (trục thẳng đứng)</td><td class="c">Chữ nhật</td><td class="c">Hình tròn</td><td class="c">Chữ nhật</td></tr>
<tr><td>Hình nón (trục thẳng đứng)</td><td class="c">Tam giác</td><td class="c">Hình tròn</td><td class="c">Tam giác</td></tr>
<tr><td>Hình cầu</td><td class="c">Hình tròn</td><td class="c">Hình tròn</td><td class="c">Hình tròn</td></tr>
<tr><td>Hình chóp tứ giác đều (đáy nằm ngang)</td><td class="c">Tam giác</td><td class="c">Hình vuông có hai đường chéo</td><td class="c">Tam giác</td></tr>
</tbody></table></div>

<h3>II. Phương pháp chiếu góc thứ ba</h3>
<div class="tbl"><table>
<thead><tr><th></th><th>Góc thứ nhất (TCVN)</th><th>Góc thứ ba</th></tr></thead>
<tbody>
<tr><td><b>Vị trí vật thể</b></td><td>Vật thể nằm <b>giữa</b> người quan sát và mặt phẳng hình chiếu</td><td>Mặt phẳng hình chiếu nằm <b>giữa</b> người quan sát và vật thể</td></tr>
<tr><td><b>Hình chiếu bằng</b></td><td>Dưới hình chiếu đứng</td><td>Trên hình chiếu đứng</td></tr>
<tr><td><b>Hình chiếu cạnh (nhìn từ trái)</b></td><td>Bên phải hình chiếu đứng</td><td>Bên trái hình chiếu đứng</td></tr>
</tbody></table></div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Hai phương pháp cho ra <b>cùng các hình</b> nhưng <b>khác vị trí</b> đặt trên bản vẽ. Gặp bản vẽ nước ngoài (Mỹ, Nhật…) có thể dùng góc thứ ba: hình chiếu bằng nằm trên, hình chiếu cạnh nhìn từ trái nằm bên trái. Bản vẽ theo tiêu chuẩn Việt Nam dùng góc thứ nhất.</div>

<h3>III. Các bước vẽ hình chiếu vuông góc của vật thể</h3>
<ol class="steps">
<li>Phân tích vật thể thành các hình đơn giản; chọn hướng chiếu.</li>
<li>Vẽ ba hình chiếu của <b>hình hộp chữ nhật bao ngoài</b> vật thể bằng nét liền mảnh.</li>
<li>Vẽ các bộ phận của vật thể (rãnh, lỗ, bậc…) bằng nét liền mảnh.</li>
<li>Hoàn thiện: tô đậm nét thấy, vẽ nét đứt cho cạnh khuất đúng tiêu chuẩn và ghi kích thước.</li>
</ol>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Bài toán "cho hai hình chiếu, vẽ hình chiếu thứ ba": (1) dựng vật thể từ hai hình đã cho; (2) lấy chiều cao từ hình chiếu đứng, chiều rộng từ hình chiếu bằng (dùng đường gióng ngang và đường 45° để chuyển chiều rộng); (3) xét từng cạnh xem thấy hay khuất để vẽ nét liền hay nét đứt. Một hình chiếu <b>không đủ</b> xác định vật thể, thường cần ít nhất hai.</div>
`,
      ex: [
        { q: 'Một hình hộp chữ nhật có dài 80 mm, rộng 50 mm, cao 30 mm. Cho biết kích thước (rộng × cao) của ba hình chiếu theo phương pháp góc thứ nhất.',
          a: '<ul><li>Hình chiếu đứng: dài × cao = <b>80 × 30</b>.</li><li>Hình chiếu bằng: dài × rộng = <b>80 × 50</b>.</li><li>Hình chiếu cạnh: rộng × cao = <b>50 × 30</b>.</li></ul>' },
        { q: 'Hình chiếu đứng của một vật thể là hình chữ nhật 60 × 40 mm, hình chiếu bằng là hình tròn đường kính 60 mm. Vật thể là gì và hình chiếu cạnh có dạng nào?',
          a: '<p>Vật thể là <b>hình trụ</b> đường kính 60 mm, cao 40 mm, trục thẳng đứng. Hình chiếu cạnh là <b>hình chữ nhật 60 × 40 mm</b> (rộng 60, cao 40).</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Hình chiếu đứng nhận được khi chiếu vật thể theo hướng', o: ['từ trên xuống.', 'từ trước vào.', 'từ trái sang.', 'từ phải sang.'], a: 1, why: 'Hình chiếu đứng chiếu từ trước vào mặt phẳng P1; hình chiếu bằng chiếu từ trên xuống; hình chiếu cạnh chiếu từ trái sang.' },
        { t: 'mc', lv: 1, q: 'Theo phương pháp chiếu góc thứ nhất, hình chiếu bằng nằm ở vị trí nào so với hình chiếu đứng?', o: ['Bên trên.', 'Bên phải.', 'Bên trái.', 'Bên dưới.'], a: 3, why: 'Sau khi quay P2 xuống dưới 90°, hình chiếu bằng nằm dưới hình chiếu đứng.' },
        { t: 'mc', lv: 1, q: 'Theo phương pháp chiếu góc thứ nhất, hình chiếu cạnh nằm ở vị trí nào so với hình chiếu đứng?', o: ['Bên phải.', 'Bên trái.', 'Bên trên.', 'Bên dưới.'], a: 0, why: 'Sau khi quay P3 sang phải 90°, hình chiếu cạnh nằm bên phải hình chiếu đứng.' },
        { t: 'mc', lv: 2, q: 'Hình chiếu đứng và hình chiếu bằng của một vật thể có cùng kích thước theo chiều nào?', o: ['Chiều cao.', 'Chiều rộng.', 'Chiều dài.', 'Không có kích thước nào chung.'], a: 2, why: 'Hình chiếu đứng và hình chiếu bằng cùng chiều dài (thẳng cột với nhau).' },
        { t: 'mc', lv: 2, q: 'Hình chiếu đứng và hình chiếu cạnh của một vật thể có cùng kích thước theo chiều', o: ['dài.', 'cao.', 'rộng.', 'chéo.'], a: 1, why: 'Hình chiếu đứng và hình chiếu cạnh cùng chiều cao (ngang bằng với nhau).' },
        { t: 'mc', lv: 3, q: 'Vật thể là một hình trụ có trục thẳng đứng. Ba hình chiếu (đứng, bằng, cạnh) lần lượt là', o: ['hình chữ nhật, hình tròn, hình chữ nhật.', 'hình chữ nhật, hình chữ nhật, hình tròn.', 'hình tròn, hình chữ nhật, hình chữ nhật.', 'hình tam giác, hình tròn, hình tam giác.'], a: 0, why: 'Nhìn từ trước và từ trái hình trụ đứng ta thấy hình chữ nhật; nhìn từ trên xuống ta thấy hình tròn.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về hình chiếu vuông góc.', it: [
          ['Theo phương pháp chiếu góc thứ nhất, vật thể nằm giữa người quan sát và mặt phẳng hình chiếu.', 1, 'Đúng. Đó là đặc điểm của phương pháp chiếu góc thứ nhất.'],
          ['Hình chiếu cạnh nhận được khi chiếu vật thể theo hướng từ trên xuống.', 0, 'Sai. Hình chiếu cạnh chiếu từ trái sang; từ trên xuống cho hình chiếu bằng.'],
          ['Ba hình chiếu của hình cầu đều là hình tròn.', 1, 'Đúng. Nhìn hình cầu từ hướng nào cũng thấy hình tròn.'],
          ['Theo phương pháp chiếu góc thứ ba, hình chiếu bằng đặt dưới hình chiếu đứng.', 0, 'Sai. Ở góc thứ ba, hình chiếu bằng đặt phía trên hình chiếu đứng.']
        ] }
      ]
    },
    {
      no: 10, title: 'Hình cắt và mặt cắt',
      aim: 'Học xong bài này em cần: phân biệt được mặt cắt và hình cắt; nêu được các loại hình cắt (toàn bộ, bán phần, cục bộ) và mặt cắt (rời, chập); nhớ được quy ước vẽ và các bước vẽ hình cắt, mặt cắt.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Cắt đôi quả cam: ta thấy vết cắt tròn (đó là <b>mặt cắt</b>) và cả nửa quả cam còn lại phía sau vết cắt (cộng cả hai lại là <b>hình cắt</b>). Vẽ kĩ thuật cũng "cắt" vật thể trong tưởng tượng để thấy rõ <b>cấu tạo bên trong</b>.</div>

<h3>I. Khái niệm</h3>
<div class="box">
<p>Dùng một <b>mặt phẳng cắt</b> tưởng tượng chia vật thể làm hai phần, <b>bỏ phần ở giữa</b> người quan sát và mặt phẳng cắt, rồi chiếu vuông góc phần còn lại lên mặt phẳng hình chiếu song song với mặt phẳng cắt. Cách vẽ này thể hiện rõ <b>cấu tạo bên trong</b> của vật thể.</p>
</div>
<div class="tbl"><table>
<thead><tr><th></th><th>Mặt cắt</th><th>Hình cắt</th></tr></thead>
<tbody>
<tr><td><b>Là gì</b></td><td>Chỉ là <b>thiết diện</b>: phần vật thể nằm trên mặt phẳng cắt</td><td><b>Mặt cắt + hình chiếu</b> của phần vật thể còn lại phía sau mặt phẳng cắt</td></tr>
<tr><td><b>Dùng khi</b></td><td>Chỉ cần thể hiện hình dạng thiết diện (trục, thanh có rãnh…)</td><td>Cần thể hiện cấu tạo bên trong của cả vật thể (ống, hộp có lỗ…)</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 560 190" role="img" aria-label="Hình cắt toàn bộ của một ống lót">
<defs><pattern id="hat-l10" patternUnits="userSpaceOnUse" width="9" height="9" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="9" stroke="#2a0a14" stroke-width="1.2"/></pattern></defs>
<rect x="40" y="30" width="50" height="120" fill="url(#hat-l10)" stroke="#2a0a14" stroke-width="3"/><rect x="150" y="30" width="50" height="120" fill="url(#hat-l10)" stroke="#2a0a14" stroke-width="3"/>
<line x1="120" y1="14" x2="120" y2="166" stroke="#2a0a14" stroke-width="1.2" stroke-dasharray="14 3 2 3"/>
<g font-size="13" font-weight="700" fill="#c8301a"><text x="232" y="22">Đường tâm: nét gạch dài chấm mảnh</text><text x="232" y="66">Gạch mặt cắt: nét liền mảnh, nghiêng 45°</text><text x="232" y="112">Đường bao thấy: nét liền đậm</text></g>
<g stroke="#c8301a" stroke-width="1"><line x1="228" y1="18" x2="124" y2="18"/><line x1="228" y1="62" x2="186" y2="80"/><line x1="228" y1="108" x2="202" y2="108"/></g>
</svg><figcaption>Hình cắt toàn bộ của một ống lót: phần vật thể nằm trên mặt phẳng cắt được gạch nghiêng 45° bằng nét liền mảnh.</figcaption></figure>

<h3>II. Hình cắt</h3>
<div class="tbl"><table>
<thead><tr><th>Loại hình cắt</th><th>Cách thể hiện</th><th>Dùng khi</th></tr></thead>
<tbody>
<tr><td><b>Hình cắt toàn bộ</b></td><td>Một mặt phẳng cắt đi qua toàn bộ vật thể</td><td>Cần thấy toàn bộ cấu tạo bên trong, vật thể không đối xứng</td></tr>
<tr><td><b>Hình cắt bán phần</b></td><td>Một nửa vẽ hình chiếu, một nửa vẽ hình cắt, ngăn cách bằng đường tâm</td><td>Vật thể <b>đối xứng</b>: thấy cả hình dạng ngoài lẫn cấu tạo trong</td></tr>
<tr><td><b>Hình cắt cục bộ</b></td><td>Chỉ cắt một phần vật thể, giới hạn bằng <b>nét lượn sóng</b>, phần còn lại vẫn là hình chiếu</td><td>Chỉ cần làm rõ cấu tạo trong ở một chỗ</td></tr>
</tbody></table></div>

<h3>III. Mặt cắt</h3>
<div class="tbl"><table>
<thead><tr><th>Loại mặt cắt</th><th>Vị trí vẽ</th><th>Nét vẽ đường bao</th></tr></thead>
<tbody>
<tr><td><b>Mặt cắt rời</b></td><td>Vẽ <b>ở ngoài</b> hình chiếu</td><td>Nét liền đậm</td></tr>
<tr><td><b>Mặt cắt chập</b></td><td>Vẽ <b>ngay trên</b> hình chiếu tương ứng</td><td>Nét liền mảnh</td></tr>
</tbody></table></div>

<h3>IV. Quy ước và các bước vẽ</h3>
<ul>
<li><b>Vị trí mặt phẳng cắt:</b> vẽ bằng <b>nét gạch dài chấm đậm</b>; <b>hướng chiếu</b> chỉ bằng hai mũi tên vuông góc với nét cắt; <b>tên</b> hình cắt, mặt cắt là chữ hoa đặt cạnh nét cắt và ghi phía trên hình tương ứng (ví dụ A–A).</li>
<li><b>Kí hiệu vật liệu</b> trên mặt cắt vẽ theo tiêu chuẩn (TCVN 7:1993). Vật liệu kim loại: các <b>nét gạch liền mảnh nghiêng 45°</b>, cách đều nhau.</li>
<li>Các bước vẽ: (1) đọc các hình chiếu vuông góc để hình dung vật thể; (2) xác định vị trí cắt; (3) vẽ hình cắt hoặc mặt cắt.</li>
</ul>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Gạch mặt cắt dùng <b>nét liền mảnh</b>, không phải nét liền đậm. Chỉ <b>phần vật thể nằm trên mặt phẳng cắt</b> mới được gạch, phần lỗ rỗng thì không gạch. Đường giới hạn hình cắt cục bộ là <b>nét lượn sóng</b>, không phải nét đứt.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Chọn kiểu biểu diễn: chi tiết <b>đối xứng</b> có lỗ trong (bánh đai, ống lót) → hình cắt <b>bán phần</b> để tiết kiệm chỗ; chi tiết có <b>một lỗ nhỏ</b> hoặc rãnh cần làm rõ → hình cắt <b>cục bộ</b>; chi tiết dạng thanh, trục có then hoặc rãnh → dùng <b>mặt cắt rời</b> cho gọn, không cần vẽ cả hình cắt.</div>
`,
      ex: [
        { q: 'Chọn loại hình cắt phù hợp: (a) bánh đai đối xứng có lỗ trục ở giữa; (b) vỏ hộp có một lỗ ren nhỏ cần thể hiện; (c) chi tiết không đối xứng, cần thấy toàn bộ cấu tạo bên trong.',
          a: '<ul><li>(a) Hình cắt <b>bán phần</b> (vật thể đối xứng).</li><li>(b) Hình cắt <b>cục bộ</b> (chỉ làm rõ một chỗ, giới hạn bằng nét lượn sóng).</li><li>(c) Hình cắt <b>toàn bộ</b>.</li></ul>' },
        { q: 'Nêu hai điểm khác nhau giữa mặt cắt chập và mặt cắt rời.',
          a: '<p><b>Vị trí:</b> mặt cắt chập vẽ ngay trên hình chiếu tương ứng, mặt cắt rời vẽ ở ngoài hình chiếu. <b>Nét vẽ đường bao:</b> mặt cắt chập dùng nét liền mảnh, mặt cắt rời dùng nét liền đậm.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Phần vật thể nằm trên mặt phẳng cắt (thiết diện) được gọi là', o: ['hình cắt.', 'mặt cắt.', 'hình chiếu.', 'hình trích.'], a: 1, why: 'Mặt cắt chỉ là thiết diện, phần vật thể nằm trên mặt phẳng cắt.' },
        { t: 'mc', lv: 1, q: 'Hình cắt gồm', o: ['chỉ mặt cắt.', 'mặt cắt và hình chiếu của phần vật thể còn lại phía sau mặt phẳng cắt.', 'chỉ hình chiếu của vật thể.', 'phần vật thể bị bỏ đi.'], a: 1, why: 'Hình cắt = mặt cắt + hình chiếu của phần vật thể còn lại phía sau mặt phẳng cắt.' },
        { t: 'mc', lv: 2, q: 'Hình cắt vẽ một nửa là hình chiếu, một nửa là hình cắt gọi là hình cắt', o: ['toàn bộ.', 'bán phần.', 'cục bộ.', 'chập.'], a: 1, why: 'Đó là hình cắt bán phần (một nửa), thường dùng cho vật thể đối xứng.' },
        { t: 'mc', lv: 2, q: 'Hình cắt bán phần thường dùng cho vật thể', o: ['không đối xứng.', 'đối xứng.', 'có hình dạng bất kì.', 'chỉ có ren.'], a: 1, why: 'Vật thể đối xứng nên chỉ cần một nửa hình cắt đã thấy cấu tạo trong, nửa còn lại vẽ hình dạng ngoài.' },
        { t: 'mc', lv: 2, q: 'Đường giới hạn của hình cắt cục bộ được vẽ bằng nét', o: ['liền đậm.', 'đứt mảnh.', 'lượn sóng.', 'gạch dài chấm đậm.'], a: 2, why: 'Hình cắt cục bộ giới hạn bằng nét lượn sóng.' },
        { t: 'mc', lv: 3, q: 'Mặt cắt vẽ ngay trên hình chiếu tương ứng, đường bao mặt cắt vẽ bằng nét liền mảnh là mặt cắt', o: ['rời.', 'chập.', 'toàn bộ.', 'bán phần.'], a: 1, why: 'Mặt cắt chập vẽ trên hình chiếu, đường bao nét liền mảnh; mặt cắt rời vẽ ngoài hình chiếu, đường bao nét liền đậm.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về hình cắt và mặt cắt.', it: [
          ['Mặt cắt chỉ thể hiện thiết diện; hình cắt thể hiện thêm cả phần vật thể nằm phía sau mặt phẳng cắt.', 1, 'Đúng. Đó là điểm khác nhau giữa mặt cắt và hình cắt.'],
          ['Vị trí mặt phẳng cắt được vẽ bằng nét gạch dài chấm đậm.', 1, 'Đúng. Hướng chiếu chỉ bằng hai mũi tên vuông góc với nét cắt.'],
          ['Các nét gạch mặt cắt được vẽ bằng nét liền đậm.', 0, 'Sai. Gạch mặt cắt vẽ bằng nét liền mảnh, nghiêng 45°.'],
          ['Mặt cắt rời được vẽ ở ngoài hình chiếu.', 1, 'Đúng. Mặt cắt chập mới vẽ ngay trên hình chiếu.']
        ] }
      ]
    },
    {
      no: 11, title: 'Hình chiếu trục đo',
      aim: 'Học xong bài này em cần: nêu được khái niệm hình chiếu trục đo, góc trục đo và hệ số biến dạng; trình bày được đặc điểm của hình chiếu trục đo vuông góc đều và xiên góc cân; nêu được các bước vẽ hình chiếu trục đo của vật thể.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Ba hình chiếu vuông góc là ba hình phẳng nên khó hình dung vật thể. <b>Hình chiếu trục đo</b> cho một hình duy nhất nhìn như <b>ảnh ba chiều</b> (thấy cả dài, rộng, cao) nhờ gắn ba trục tọa độ vào vật thể rồi chiếu lên một mặt phẳng.</div>

<h3>I. Khái niệm</h3>
<div class="box"><p>Gắn vào vật thể một hệ trục tọa độ vuông góc <b>Oxyz</b> (x: chiều dài, y: chiều rộng, z: chiều cao) rồi chiếu vật thể cùng hệ trục lên mặt phẳng hình chiếu P theo một phương chiếu l. Hình nhận được gọi là <b>hình chiếu trục đo</b>; hệ trục trên hình là <b>O'x'y'z'</b>.</p></div>
<ul>
<li><b>Góc trục đo:</b> các góc x'O'y', y'O'z', z'O'x'.</li>
<li><b>Hệ số biến dạng</b> p, q, r: tỉ số giữa độ dài trên hình chiếu và độ dài thực của đoạn thẳng nằm trên (hoặc song song với) trục x, y, z tương ứng. Tọa độ điểm trên hình: x' = p·x, y' = q·y, z' = r·z.</li>
</ul>

<h3>II. Hai loại hình chiếu trục đo thường dùng</h3>
<div class="tbl"><table>
<thead><tr><th></th><th>Vuông góc đều</th><th>Xiên góc cân</th></tr></thead>
<tbody>
<tr><td><b>Phương chiếu</b></td><td>Vuông góc với mặt phẳng hình chiếu</td><td>Xiên góc với mặt phẳng hình chiếu</td></tr>
<tr><td><b>Góc trục đo</b></td><td>Ba góc đều bằng <b>120°</b></td><td>∠x'O'z' = <b>90°</b>; ∠x'O'y' = ∠y'O'z' = <b>135°</b></td></tr>
<tr><td><b>Hệ số biến dạng</b></td><td><b>p = q = r = 1</b></td><td><b>p = r = 1, q = 0,5</b></td></tr>
<tr><td><b>Hình tròn</b></td><td>Hình tròn ở cả ba mặt phẳng tọa độ đều thành <b>elip</b></td><td>Hình tròn song song mặt phẳng xOz vẫn là <b>hình tròn</b>; song song xOy hoặc yOz thì thành <b>elip</b></td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 620 250" role="img" aria-label="Hai hệ trục đo: vuông góc đều và xiên góc cân">
<defs><marker id="arw-l11" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#2a0a14"/></marker></defs>
<g stroke="#2a0a14" stroke-width="3" fill="none"><line x1="150" y1="130" x2="150" y2="30" marker-end="url(#arw-l11)"/><line x1="150" y1="130" x2="64" y2="180" marker-end="url(#arw-l11)"/><line x1="150" y1="130" x2="236" y2="180" marker-end="url(#arw-l11)"/></g>
<g font-size="16" font-weight="800" fill="#7a1633"><text x="158" y="26">z'</text><text x="42" y="196">x'</text><text x="240" y="198">y'</text><text x="126" y="124">O'</text></g>
<g font-size="13" font-weight="700" fill="#c8301a" text-anchor="middle"><text x="150" y="170">120°</text><text x="100" y="98">120°</text><text x="200" y="98">120°</text></g>
<text x="150" y="226" text-anchor="middle" font-size="15" font-weight="800" fill="#2a0a14">Vuông góc đều: p = q = r = 1</text>
<g stroke="#2a0a14" stroke-width="3" fill="none"><line x1="450" y1="130" x2="450" y2="30" marker-end="url(#arw-l11)"/><line x1="450" y1="130" x2="545" y2="130" marker-end="url(#arw-l11)"/><line x1="450" y1="130" x2="415" y2="165" marker-end="url(#arw-l11)"/></g>
<g font-size="16" font-weight="800" fill="#7a1633"><text x="458" y="26">z'</text><text x="551" y="136">x'</text><text x="398" y="184">y'</text><text x="430" y="124">O'</text></g>
<g font-size="13" font-weight="700" fill="#c8301a" text-anchor="middle"><text x="478" y="108">90°</text><text x="486" y="162">135°</text><text x="414" y="108">135°</text></g>
<text x="450" y="226" text-anchor="middle" font-size="15" font-weight="800" fill="#2a0a14">Xiên góc cân: p = r = 1, q = 0,5</text>
</svg><figcaption>Hai hệ trục đo thường dùng. Trục y' của xiên góc cân vẽ ngắn một nửa vì hệ số biến dạng q = 0,5.</figcaption></figure>
<div class="key"><b class="lbl">Ghi nhớ</b><b>Vuông góc đều:</b> ba góc 120°, ba hệ số bằng 1, hình tròn thành elip. <b>Xiên góc cân:</b> góc 90° – 135° – 135°, hệ số 1 – 0,5 – 1, mặt trước (song song xOz) giữ <b>nguyên hình dạng thật</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Ở xiên góc cân, chỉ <b>hệ số của trục y</b> (chiều rộng) bằng 0,5; hai trục x và z vẫn bằng 1. Đừng nhầm với vuông góc đều, nơi cả ba hệ số cùng bằng 1.</div>

<h3>III. Các bước vẽ hình chiếu trục đo của vật thể</h3>
<ol class="steps">
<li>Gắn hệ trục tọa độ vào vật thể và phác hình dáng.</li>
<li>Vẽ <b>hình hộp bao ngoài</b> vật thể (theo kích thước dài, rộng, cao và hệ số biến dạng).</li>
<li>Vẽ các thành phần chi tiết (bậc, lỗ, rãnh…).</li>
<li>Tẩy các nét phụ, bỏ nét khuất, tô đậm các cạnh thấy.</li>
</ol>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Về lí thuyết, trong hình chiếu trục đo vuông góc đều hệ số biến dạng thật là khoảng 0,82; để dễ vẽ, quy ước dùng p = q = r = 1 (hình vẽ to hơn thực tế khoảng 1,22 lần). Chọn loại: vật thể có nhiều <b>lỗ tròn, cung tròn ở mặt trước</b> nên chọn <b>xiên góc cân</b> (mặt trước vẽ đúng hình tròn, khỏi vẽ elip); vật thể cân đối, cần hình nhìn tự nhiên thì chọn <b>vuông góc đều</b>.</div>
`,
      ex: [
        { q: 'Một khối hộp dài 60 mm, rộng 40 mm, cao 30 mm. Khi vẽ hình chiếu trục đo xiên góc cân (p = r = 1, q = 0,5), tính độ dài các cạnh trên hình.',
          a: '<p>Áp dụng x\' = p·x, y\' = q·y, z\' = r·z: cạnh dài 60 × 1 = <b>60 mm</b>; cạnh rộng 40 × 0,5 = <b>20 mm</b>; cạnh cao 30 × 1 = <b>30 mm</b>.</p>' },
        { q: 'Vì sao khi vẽ chi tiết có nhiều lỗ tròn ở mặt trước, người ta thường chọn hình chiếu trục đo xiên góc cân?',
          a: '<p>Vì mặt trước song song với mặt phẳng xOz nên hình tròn ở đó <b>vẫn là hình tròn</b>, vẽ bằng compa nhanh và chính xác. Với vuông góc đều thì phải vẽ elip ở mọi mặt, phức tạp hơn.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Hình chiếu trục đo nhận được khi chiếu vật thể cùng hệ trục tọa độ gắn với nó lên', o: ['một mặt phẳng hình chiếu theo một phương chiếu.', 'ba mặt phẳng hình chiếu vuông góc với nhau.', 'mặt phẳng nằm ngang đi qua tâm vật thể.', 'một mặt cầu bao quanh vật thể.'], a: 0, why: 'Hình chiếu trục đo là hình chiếu của vật thể và hệ trục Oxyz lên một mặt phẳng hình chiếu theo một phương chiếu.' },
        { t: 'mc', lv: 1, q: 'Các góc trục đo của hình chiếu trục đo vuông góc đều đều bằng', o: ['90°.', '120°.', '135°.', '150°.'], a: 1, fix: 1, why: 'Hình chiếu trục đo vuông góc đều có ba góc trục đo cùng bằng 120°.' },
        { t: 'mc', lv: 1, q: 'Hệ số biến dạng của hình chiếu trục đo vuông góc đều (theo quy ước dùng để vẽ) là', o: ['p = q = r = 1.', 'p = r = 1, q = 0,5.', 'p = q = r = 0,5.', 'p = 1, q = r = 0,5.'], a: 0, why: 'Vuông góc đều: p = q = r = 1.' },
        { t: 'mc', lv: 2, q: 'Hình chiếu trục đo xiên góc cân có hệ số biến dạng', o: ['p = q = r = 1.', 'p = r = 1, q = 0,5.', 'p = q = 1, r = 0,5.', 'p = r = 0,5, q = 1.'], a: 1, why: 'Xiên góc cân: p = r = 1 còn q = 0,5 (trục y vẽ ngắn một nửa).' },
        { t: 'mc', lv: 2, q: 'Trên hình chiếu trục đo xiên góc cân, hình tròn nằm trong mặt phẳng song song với mặt phẳng xOz có hình chiếu là', o: ['elip.', 'hình tròn.', 'đoạn thẳng.', 'hình vuông.'], a: 1, why: 'Mặt phẳng xOz song song với mặt phẳng hình chiếu nên hình tròn ở đó giữ nguyên là hình tròn.' },
        { t: 'mc', lv: 3, q: 'Trên hình chiếu trục đo vuông góc đều, hình tròn nằm trong các mặt phẳng tọa độ đều có hình chiếu là', o: ['hình tròn.', 'elip.', 'hình vuông.', 'hình thoi.'], a: 1, why: 'Cả ba mặt phẳng tọa độ đều nghiêng so với mặt phẳng hình chiếu nên hình tròn biến thành elip.' },
        { t: 'tf', lv: 2, q: 'Xét hình chiếu trục đo.', it: [
          ['Hình chiếu trục đo vuông góc đều có ba góc trục đo đều bằng 120°.', 1, 'Đúng. Đó là đặc điểm của hình chiếu trục đo vuông góc đều.'],
          ['Hình chiếu trục đo xiên góc cân có hệ số biến dạng p = q = r = 1.', 0, 'Sai. Xiên góc cân có p = r = 1 và q = 0,5.'],
          ['Hệ số biến dạng p, q, r là tỉ số giữa độ dài trên hình chiếu và độ dài thực của đoạn thẳng nằm trên trục tương ứng.', 1, 'Đúng. Đó là định nghĩa hệ số biến dạng.'],
          ['Trên hình chiếu trục đo xiên góc cân, hình tròn song song với mặt phẳng xOy vẫn là hình tròn.', 0, 'Sai. Hình tròn song song xOy hoặc yOz thành elip; chỉ hình tròn song song xOz giữ nguyên.']
        ] }
      ]
    },
    {
      no: 12, title: 'Hình chiếu phối cảnh',
      aim: 'Học xong bài này em cần: nêu được khái niệm hình chiếu phối cảnh, điểm tụ và đường chân trời; phân biệt phối cảnh một điểm tụ và hai điểm tụ; trình bày được đặc điểm, ứng dụng và các bước vẽ hình chiếu phối cảnh.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Đứng giữa đường ray nhìn xa, hai đường ray song song <b>dường như gặp nhau</b> ở cuối tầm mắt và vật càng xa càng nhỏ. Hình chiếu phối cảnh vẽ đúng cảm giác <b>xa – gần</b> đó của mắt người.</div>

<h3>I. Khái niệm</h3>
<div class="box"><p><b>Hình chiếu phối cảnh</b> là hình biểu diễn vẽ bằng <b>phép chiếu xuyên tâm</b>: <b>tâm chiếu</b> là <b>điểm nhìn</b> của người quan sát; <b>mặt phẳng hình chiếu</b> là <b>mặt tranh</b>, một mặt phẳng thẳng đứng.</p></div>
<ul>
<li><b>Đặc điểm:</b> tạo cảm giác xa – gần giống khi quan sát vật thật (vật càng xa càng nhỏ; các đường song song hội tụ về <b>điểm tụ</b>).</li>
<li><b>Ứng dụng:</b> biểu diễn nhà cửa, cầu đường, đê đập, các công trình kiến trúc và xây dựng.</li>
</ul>
<h4>Hai khái niệm cần nhớ</h4>
<div class="cols">
<div class="box"><p><b>Đường chân trời</b></p><p>Đường nằm ngang ở ngang tầm mắt người quan sát (giao của mặt phẳng nằm ngang đi qua điểm nhìn với mặt tranh).</p></div>
<div class="box"><p><b>Điểm tụ</b></p><p>Điểm mà các đường thẳng song song (không song song với mặt tranh) hội tụ lại trên hình phối cảnh; điểm tụ nằm trên <b>đường chân trời</b>.</p></div>
</div>

<h3>II. Các loại hình chiếu phối cảnh</h3>
<div class="tbl"><table>
<thead><tr><th>Loại</th><th>Điều kiện</th><th>Đặc điểm</th></tr></thead>
<tbody>
<tr><td><b>Một điểm tụ</b></td><td>Mặt tranh <b>song song với một mặt</b> của vật thể</td><td>Mặt song song mặt tranh giữ nguyên hình dạng; các cạnh vuông góc mặt tranh hội tụ về <b>một</b> điểm tụ</td></tr>
<tr><td><b>Hai điểm tụ</b></td><td>Mặt tranh <b>không song song với mặt nào</b> của vật thể</td><td>Có hai họ đường thẳng song song hội tụ về <b>hai</b> điểm tụ trên đường chân trời</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 62 520 203" role="img" aria-label="Phối cảnh một điểm tụ của một khối hộp">
<line x1="20" y1="100" x2="500" y2="100" stroke="#7a1633" stroke-width="1.5" stroke-dasharray="10 5"/>
<text x="24" y="92" font-size="13" font-weight="800" fill="#7a1633">Đường chân trời</text>
<g stroke="#9b1c40" stroke-width="1" stroke-dasharray="3 4"><line x1="170" y1="140" x2="260" y2="100"/><line x1="350" y1="140" x2="260" y2="100"/></g>
<polygon points="170,140 350,140 350,230 170,230" fill="#fff3f7" stroke="#2a0a14" stroke-width="3"/>
<polygon points="170,140 215,120 305,120 350,140" fill="#ffe6ee" stroke="#2a0a14" stroke-width="3"/>
<g stroke="#2a0a14" stroke-width="2" stroke-dasharray="7 4" fill="none"><line x1="215" y1="120" x2="215" y2="165"/><line x1="305" y1="120" x2="305" y2="165"/><line x1="215" y1="165" x2="305" y2="165"/><line x1="215" y1="165" x2="170" y2="230"/><line x1="305" y1="165" x2="350" y2="230"/></g>
<circle cx="260" cy="100" r="5" fill="#c8301a"/><text x="270" y="88" font-size="13" font-weight="800" fill="#c8301a">Điểm tụ</text>
<text x="260" y="252" text-anchor="middle" font-size="13" fill="#2a0a14">Mặt trước song song với mặt tranh nên vẽ đúng hình chữ nhật</text>
</svg><figcaption>Phối cảnh một điểm tụ: các cạnh vuông góc với mặt tranh (nét chấm) hội tụ về điểm tụ trên đường chân trời; cạnh khuất vẽ nét đứt.</figcaption></figure>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Điểm tụ <b>luôn nằm trên đường chân trời</b>. Một điểm tụ ứng với mặt tranh <b>song song với một mặt</b> của vật; hai điểm tụ ứng với mặt tranh <b>không song song với mặt nào</b>. Đừng nhầm chiều ngược lại.</div>

<h3>III. Các bước vẽ hình chiếu phối cảnh (một điểm tụ)</h3>
<ol class="steps">
<li>Vẽ <b>đường chân trời</b>.</li>
<li>Chọn <b>điểm tụ</b> trên đường chân trời.</li>
<li>Vẽ <b>hình chiếu đứng</b> của vật thể (mặt song song với mặt tranh).</li>
<li>Vẽ hình chiếu phối cảnh của các đường <b>vuông góc với mặt tranh</b> (các đường hướng về điểm tụ).</li>
<li>Đưa <b>độ rộng</b> (chiều sâu) vào hình chiếu phối cảnh.</li>
<li>Hoàn thiện hình: xóa nét thừa, vẽ nét thấy, nét khuất.</li>
</ol>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>So sánh với hình chiếu trục đo: <b>trục đo</b> dùng phép chiếu <b>song song</b> nên các cạnh song song vẫn song song và đo được kích thước, nhưng hình không có cảm giác xa gần; <b>phối cảnh</b> dùng phép chiếu <b>xuyên tâm</b> nên các cạnh song song hội tụ, hình rất thật nhưng độ dài trên hình không còn tỉ lệ cố định. Vì vậy trục đo hợp với bản vẽ chế tạo, phối cảnh hợp với bản vẽ kiến trúc, xây dựng.</div>
`,
      ex: [
        { q: 'So sánh hình chiếu trục đo và hình chiếu phối cảnh về phép chiếu, đặc điểm các cạnh song song và ứng dụng.',
          a: '<ul><li><b>Phép chiếu:</b> trục đo dùng phép chiếu song song; phối cảnh dùng phép chiếu xuyên tâm.</li><li><b>Cạnh song song:</b> trục đo giữ nguyên song song; phối cảnh làm chúng hội tụ về điểm tụ.</li><li><b>Ứng dụng:</b> trục đo dùng cho bản vẽ kĩ thuật, chế tạo; phối cảnh dùng biểu diễn nhà cửa, cầu đường, công trình để có cảm giác xa gần.</li></ul>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Hình chiếu phối cảnh được vẽ bằng phép chiếu', o: ['song song.', 'vuông góc.', 'xuyên tâm.', 'xiên góc.'], a: 2, why: 'Hình chiếu phối cảnh dùng phép chiếu xuyên tâm với tâm chiếu là điểm nhìn của người quan sát.' },
        { t: 'mc', lv: 1, q: 'Trong hình chiếu phối cảnh, tâm chiếu là', o: ['điểm nhìn của người quan sát.', 'điểm tụ.', 'mặt tranh.', 'tâm của vật thể.'], a: 0, why: 'Tâm chiếu là điểm nhìn của người quan sát; mặt phẳng hình chiếu là mặt tranh.' },
        { t: 'mc', lv: 1, q: 'Đặc điểm nổi bật của hình chiếu phối cảnh là', o: ['giữ nguyên kích thước thật của mọi cạnh.', 'tạo cảm giác xa – gần giống khi quan sát vật thật.', 'hình tròn luôn thành elip.', 'không có điểm tụ.'], a: 1, why: 'Phối cảnh làm vật càng xa càng nhỏ, tạo cảm giác xa – gần như quan sát vật thật.' },
        { t: 'mc', lv: 2, q: 'Phối cảnh một điểm tụ có mặt tranh', o: ['không song song với mặt nào của vật thể.', 'song song với một mặt của vật thể.', 'nằm ngang.', 'trùng với đường chân trời.'], a: 1, why: 'Một điểm tụ: mặt tranh song song với một mặt của vật thể. Hai điểm tụ: không song song với mặt nào.' },
        { t: 'mc', lv: 2, q: 'Điểm tụ của hình chiếu phối cảnh nằm trên', o: ['đường chân trời.', 'đường tâm.', 'khung tên.', 'đường gióng.'], a: 0, why: 'Điểm tụ luôn nằm trên đường chân trời.' },
        { t: 'mc', lv: 3, q: 'Hình chiếu phối cảnh thường được dùng để biểu diễn', o: ['chi tiết máy nhỏ để gia công.', 'nhà cửa, cầu đường, đê đập.', 'sơ đồ mạch điện tử.', 'ren của bu lông.'], a: 1, why: 'Phối cảnh thích hợp với công trình lớn như nhà cửa, cầu đường, đê đập vì cho cảm giác xa – gần.' },
        { t: 'tf', lv: 2, q: 'Xét hình chiếu phối cảnh.', it: [
          ['Mặt tranh trong hình chiếu phối cảnh là một mặt phẳng thẳng đứng.', 1, 'Đúng. Mặt tranh là mặt phẳng hình chiếu thẳng đứng.'],
          ['Phối cảnh hai điểm tụ có mặt tranh song song với một mặt của vật thể.', 0, 'Sai. Hai điểm tụ ứng với mặt tranh không song song với mặt nào của vật thể.'],
          ['Bước đầu tiên khi vẽ hình chiếu phối cảnh là vẽ đường chân trời.', 1, 'Đúng. Sau đó mới chọn điểm tụ.'],
          ['Trong hình chiếu phối cảnh, các cạnh song song vuông góc với mặt tranh hội tụ tại điểm tụ.', 1, 'Đúng. Đó là đặc điểm của phép chiếu xuyên tâm.']
        ] }
      ]
    },
    {
      no: 13, title: 'Biểu diễn quy ước ren',
      aim: 'Học xong bài này em cần: phân biệt ren ngoài và ren trong, nêu được công dụng của ren; nhớ được quy ước vẽ ren nhìn thấy, ren bị che khuất và ren trong mối ghép; đọc được kí hiệu ren.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Vẽ đúng từng vòng ren xoắn ốc là bất khả thi, nên vẽ kĩ thuật dùng <b>quy ước</b>: chỉ vẽ vài đường là đủ để người đọc hiểu đó là ren. Việc cần nhớ là <b>đường nào dùng nét gì</b>.</div>

<h3>I. Ren và công dụng</h3>
<div class="box"><p><b>Ren</b> là phần có rãnh xoắn hình thành trên mặt ngoài hoặc mặt trong của chi tiết.</p></div>
<div class="tbl"><table>
<thead><tr><th>Ren ngoài</th><th>Ren trong</th></tr></thead>
<tbody><tr><td>Hình thành trên <b>mặt ngoài</b> chi tiết (ren trục): bu lông, vít, trục vít</td><td>Hình thành trên <b>mặt trong</b> chi tiết (ren lỗ): đai ốc, lỗ ren</td></tr></tbody></table></div>
<ul>
<li><b>Công dụng:</b> <b>nối ghép</b> các chi tiết (bu lông – đai ốc, vít) và <b>truyền chuyển động</b> (vít me, kích vít).</li>
<li>Ren trục và ren lỗ chỉ ăn khớp với nhau khi cùng <b>dạng ren, đường kính, bước ren</b> và <b>hướng xoắn</b>.</li>
</ul>

<h3>II. Quy ước vẽ ren</h3>
<figure class="fig"><svg viewBox="0 0 580 175" role="img" aria-label="Biểu diễn quy ước ren ngoài">
<rect x="30" y="40" width="240" height="80" fill="#fff3f7"/>
<g stroke="#2a0a14" stroke-width="3" fill="none"><line x1="30" y1="40" x2="270" y2="40"/><line x1="30" y1="120" x2="270" y2="120"/><line x1="30" y1="40" x2="30" y2="120"/><line x1="270" y1="40" x2="270" y2="120"/><line x1="200" y1="40" x2="200" y2="120"/></g>
<g stroke="#2a0a14" stroke-width="1.2"><line x1="30" y1="48" x2="200" y2="48"/><line x1="30" y1="112" x2="200" y2="112"/></g>
<circle cx="460" cy="80" r="40" fill="#fff3f7" stroke="#2a0a14" stroke-width="3"/>
<path d="M460 48 A32 32 0 1 0 492 80" fill="none" stroke="#2a0a14" stroke-width="1.2"/>
<g font-size="12" font-weight="700" fill="#c8301a"><text x="30" y="20">Đường đỉnh ren: nét liền đậm</text><text x="130" y="150">Đường giới hạn ren: nét liền đậm</text><text x="30" y="168">Đường chân ren: nét liền mảnh</text><text x="370" y="142">Vòng đỉnh ren: nét liền đậm</text><text x="370" y="160">Vòng chân ren: nét mảnh, hở 3/4</text></g>
<g stroke="#c8301a" stroke-width="1"><line x1="100" y1="24" x2="100" y2="38"/><line x1="100" y1="156" x2="100" y2="114"/><line x1="200" y1="138" x2="200" y2="122"/></g>
</svg><figcaption>Ren ngoài (bu lông): hình chiếu cạnh bên trái, hình chiếu vuông góc với trục bên phải.</figcaption></figure>
<div class="tbl"><table>
<thead><tr><th>Đường</th><th>Ren nhìn thấy</th><th>Ren bị che khuất</th></tr></thead>
<tbody>
<tr><td>Đường đỉnh ren</td><td>Nét liền <b>đậm</b></td><td>Nét <b>đứt mảnh</b></td></tr>
<tr><td>Đường chân ren</td><td>Nét liền <b>mảnh</b></td><td>Nét <b>đứt mảnh</b></td></tr>
<tr><td>Đường giới hạn ren</td><td>Nét liền <b>đậm</b></td><td>Nét <b>đứt mảnh</b></td></tr>
<tr><td>Trên hình chiếu vuông góc với trục</td><td>Vòng đỉnh ren: nét liền đậm, vẽ đủ vòng. Vòng chân ren: nét liền mảnh, <b>hở khoảng 3/4 vòng</b></td><td>—</td></tr>
</tbody></table></div>
<ul>
<li><b>Ren trong mối ghép</b> (ren trục lắp vào ren lỗ): ở phần ăn khớp chỉ vẽ <b>ren trục</b>, ren lỗ bị che nên không vẽ.</li>
</ul>
<div class="key"><b class="lbl">Ghi nhớ</b>Quy tắc nhanh: <b>đỉnh ren và giới hạn ren = nét liền đậm</b>; <b>chân ren = nét liền mảnh</b>; <b>ren khuất = tất cả nét đứt mảnh</b>; <b>vòng chân ren hở 3/4</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Hai đường song song của ren: đường <b>ngoài cùng</b> (đỉnh ren của ren ngoài) là nét <b>đậm</b>, đường <b>trong</b> (chân ren) là nét <b>mảnh</b>. Đường <b>giới hạn ren</b> vẽ nét liền <b>đậm</b>, không phải nét mảnh.</div>

<h3>III. Kí hiệu ren</h3>
<div class="tbl"><table>
<thead><tr><th>Thành phần</th><th>Ý nghĩa</th><th>Ví dụ M20 × 1,5 LH</th></tr></thead>
<tbody>
<tr><td>Chữ cái đầu</td><td>Dạng ren (M: ren hệ mét)</td><td>M</td></tr>
<tr><td>Con số thứ nhất</td><td>Đường kính ren d (mm)</td><td>20</td></tr>
<tr><td>Con số sau dấu ×</td><td>Bước ren p (mm)</td><td>1,5</td></tr>
<tr><td>LH</td><td>Ren trái (ren phải không ghi thêm gì)</td><td>LH</td></tr>
</tbody></table></div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Với ren hệ mét <b>bước lớn</b> (bước tiêu chuẩn), kí hiệu thường chỉ ghi M và đường kính d (ví dụ M20); chỉ khi dùng <b>bước nhỏ</b> mới ghi thêm bước ren (ví dụ M20 × 1,5). Ren trái thêm LH. Khi đọc bản vẽ ren, hãy đọc theo thứ tự: dạng ren → đường kính → bước ren → hướng xoắn.</div>
`,
      ex: [
        { q: 'Giải thích kí hiệu ren M12 × 1,25 LH.',
          a: '<p><b>M:</b> ren hệ mét. <b>12:</b> đường kính ren d = 12 mm. <b>1,25:</b> bước ren p = 1,25 mm. <b>LH:</b> ren trái (ren phải thì không ghi).</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Ren hình thành ở mặt ngoài của chi tiết (như bu lông, trục vít) gọi là', o: ['ren trong.', 'ren ngoài.', 'ren khuất.', 'ren trái.'], a: 1, why: 'Ren ở mặt ngoài chi tiết là ren ngoài (ren trục); ren ở mặt trong là ren trong (ren lỗ).' },
        { t: 'mc', lv: 1, q: 'Trên hình biểu diễn ren nhìn thấy, đường đỉnh ren được vẽ bằng nét', o: ['liền mảnh.', 'đứt mảnh.', 'liền đậm.', 'gạch dài chấm mảnh.'], a: 2, why: 'Đường đỉnh ren và đường giới hạn ren nhìn thấy vẽ bằng nét liền đậm.' },
        { t: 'mc', lv: 1, q: 'Đường chân ren nhìn thấy được vẽ bằng nét', o: ['liền đậm.', 'liền mảnh.', 'đứt đậm.', 'lượn sóng.'], a: 1, why: 'Đường chân ren nhìn thấy vẽ bằng nét liền mảnh.' },
        { t: 'mc', lv: 2, q: 'Trên hình chiếu vuông góc với trục của ren nhìn thấy, vòng chân ren được vẽ', o: ['nét liền đậm, đủ vòng.', 'nét liền mảnh, hở khoảng 3/4 vòng.', 'nét đứt, đủ vòng.', 'không cần vẽ.'], a: 1, why: 'Vòng chân ren vẽ nét liền mảnh và hở khoảng 3/4 vòng; vòng đỉnh ren vẽ nét liền đậm, đủ vòng.' },
        { t: 'mc', lv: 2, q: 'Ren bị che khuất được vẽ bằng nét', o: ['liền đậm.', 'liền mảnh.', 'đứt mảnh.', 'gạch dài chấm.'], a: 2, why: 'Với ren bị che khuất, đường đỉnh ren, chân ren và giới hạn ren đều vẽ bằng nét đứt mảnh.' },
        { t: 'mc', lv: 3, q: 'Kí hiệu ren M16 × 1,5 có nghĩa là ren hệ mét', o: ['đường kính 16 mm, bước ren 1,5 mm.', 'đường kính 1,5 mm, bước ren 16 mm.', 'dài 16 mm, rộng 1,5 mm.', 'có 16 vòng ren, mỗi vòng 1,5 mm.'], a: 0, why: 'M: ren hệ mét; 16: đường kính d (mm); 1,5: bước ren p (mm).' },
        { t: 'tf', lv: 2, q: 'Xét ren và cách biểu diễn ren.', it: [
          ['Ren dùng để nối ghép các chi tiết và truyền chuyển động.', 1, 'Đúng. Ví dụ bu lông – đai ốc nối ghép, vít me truyền chuyển động.'],
          ['Trong mối ghép ren, ở phần ăn khớp chỉ vẽ phần ren trục.', 1, 'Đúng. Ren lỗ bị ren trục che nên không vẽ.'],
          ['Đường giới hạn ren nhìn thấy được vẽ bằng nét liền mảnh.', 0, 'Sai. Đường giới hạn ren nhìn thấy vẽ bằng nét liền đậm.'],
          ['Ren trục và ren lỗ chỉ ăn khớp được khi cùng dạng ren, đường kính, bước ren và hướng xoắn.', 1, 'Đúng. Đó là điều kiện để hai ren lắp được với nhau.']
        ] }
      ]
    },
    {
      no: 14, title: 'Bản vẽ cơ khí',
      aim: 'Học xong bài này em cần: nêu được nội dung của bản vẽ chi tiết và bản vẽ lắp; so sánh được hai loại bản vẽ; trình bày được trình tự đọc bản vẽ chi tiết, bản vẽ lắp và các bước lập bản vẽ chi tiết.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Bản vẽ chi tiết giống bản hướng dẫn làm ra <b>một bộ phận</b>; bản vẽ lắp giống bản hướng dẫn <b>ghép các bộ phận lại</b> thành sản phẩm hoàn chỉnh. Cả hai đều dùng các quy ước đã học: hình chiếu, hình cắt, nét vẽ, ghi kích thước.</div>

<h3>I. Bản vẽ chi tiết</h3>
<div class="box"><p><b>Bản vẽ chi tiết</b> biểu diễn <b>một chi tiết máy</b>, dùng để <b>chế tạo và kiểm tra</b> chi tiết đó.</p></div>
<div class="tbl"><table>
<thead><tr><th>Nội dung</th><th>Để làm gì</th></tr></thead>
<tbody>
<tr><td><b>Hình biểu diễn</b></td><td>Thể hiện hình dạng chi tiết (hình chiếu, hình cắt, mặt cắt…)</td></tr>
<tr><td><b>Kích thước</b></td><td>Cho biết độ lớn các phần của chi tiết</td></tr>
<tr><td><b>Yêu cầu kĩ thuật</b></td><td>Độ nhám bề mặt, dung sai, chỉ dẫn gia công và xử lí bề mặt</td></tr>
<tr><td><b>Khung tên</b></td><td>Quản lí bản vẽ và sản phẩm (tên gọi, vật liệu, tỉ lệ, người vẽ…)</td></tr>
</tbody></table></div>
<h4>Trình tự đọc bản vẽ chi tiết</h4>
<ol class="steps">
<li><b>Khung tên:</b> tên gọi chi tiết, vật liệu, tỉ lệ.</li>
<li><b>Hình biểu diễn:</b> hình dạng, cấu tạo của chi tiết.</li>
<li><b>Kích thước:</b> độ lớn các phần.</li>
<li><b>Yêu cầu kĩ thuật:</b> độ nhám, dung sai, gia công, xử lí bề mặt.</li>
</ol>
<h4>Các bước lập bản vẽ chi tiết</h4>
<ol class="steps">
<li>Tìm hiểu <b>công dụng và yêu cầu kĩ thuật</b> của chi tiết.</li>
<li>Chọn <b>phương pháp biểu diễn</b> (số hình chiếu, hình cắt, mặt cắt).</li>
<li>Vẽ các hình biểu diễn.</li>
<li>Ghi kích thước, yêu cầu kĩ thuật và nội dung khung tên.</li>
</ol>

<h3>II. Bản vẽ lắp</h3>
<div class="box"><p><b>Bản vẽ lắp</b> thể hiện <b>hình dạng và vị trí tương quan</b> của một nhóm chi tiết đã ghép với nhau; dùng để <b>lắp đặt, điều chỉnh, vận hành và kiểm tra</b> sản phẩm.</p></div>
<div class="tbl"><table>
<thead><tr><th>Nội dung</th><th>Để làm gì</th></tr></thead>
<tbody>
<tr><td><b>Hình biểu diễn</b></td><td>Hình dạng và vị trí các chi tiết trong sản phẩm</td></tr>
<tr><td><b>Kích thước</b></td><td>Kích thước chung của sản phẩm và kích thước lắp ghép giữa các chi tiết</td></tr>
<tr><td><b>Bảng kê</b></td><td>Liệt kê tên chi tiết, số lượng, vật liệu</td></tr>
<tr><td><b>Khung tên</b></td><td>Thông tin quản lí bản vẽ và sản phẩm</td></tr>
</tbody></table></div>
<h4>Trình tự đọc bản vẽ lắp</h4>
<ol class="steps">
<li><b>Khung tên:</b> tên gọi sản phẩm, tỉ lệ.</li>
<li><b>Bảng kê:</b> các chi tiết, số lượng, vật liệu.</li>
<li><b>Hình biểu diễn:</b> vị trí của từng chi tiết và cách chúng ghép với nhau.</li>
<li><b>Kích thước:</b> kích thước chung và kích thước lắp ghép.</li>
<li><b>Tổng hợp:</b> nguyên lí làm việc, công dụng và trình tự tháo lắp của sản phẩm.</li>
</ol>

<h3>III. So sánh bản vẽ chi tiết và bản vẽ lắp</h3>
<div class="tbl"><table>
<thead><tr><th></th><th>Bản vẽ chi tiết</th><th>Bản vẽ lắp</th></tr></thead>
<tbody>
<tr><td><b>Đối tượng</b></td><td>Một chi tiết riêng lẻ</td><td>Nhóm chi tiết đã ghép thành sản phẩm</td></tr>
<tr><td><b>Mục đích</b></td><td>Chế tạo, kiểm tra chi tiết</td><td>Lắp đặt, điều chỉnh, vận hành, kiểm tra sản phẩm</td></tr>
<tr><td><b>Kích thước</b></td><td>Kích thước của chi tiết</td><td>Kích thước chung và kích thước lắp ghép</td></tr>
<tr><td><b>Có</b></td><td>Yêu cầu kĩ thuật, khung tên</td><td>Bảng kê, khung tên</td></tr>
</tbody></table></div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Bảng kê</b> chỉ có ở <b>bản vẽ lắp</b>; <b>yêu cầu kĩ thuật</b> (độ nhám, dung sai) là nội dung điển hình của <b>bản vẽ chi tiết</b>. Khung tên thì cả hai bản vẽ đều có.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b><b>Dung sai</b> là độ chênh lệch cho phép của kích thước: ví dụ 20 ± 0,1 mm nghĩa là kích thước đo được trong khoảng 19,9 – 20,1 mm (dung sai 0,2 mm). <b>Độ nhám bề mặt</b> (kí hiệu Ra, đơn vị μm) cho biết bề mặt nhẵn hay thô: con số càng nhỏ, bề mặt càng nhẵn. Chi tiết lắp ghép chặt (trục – lỗ) cần dung sai nhỏ và độ nhám thấp.</div>
`,
      ex: [
        { q: 'Chọn loại bản vẽ phù hợp: (a) thợ tiện cần gia công một trục; (b) thợ lắp ráp cần ghép bộ giá đỡ gồm nhiều chi tiết; (c) kiểm tra độ nhám bề mặt của một chi tiết.',
          a: '<ul><li>(a) Bản vẽ <b>chi tiết</b> của trục.</li><li>(b) Bản vẽ <b>lắp</b> bộ giá đỡ (xem bảng kê và hình biểu diễn vị trí các chi tiết).</li><li>(c) Bản vẽ <b>chi tiết</b>, mục yêu cầu kĩ thuật.</li></ul>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bản vẽ biểu diễn một chi tiết máy, dùng để chế tạo và kiểm tra chi tiết là', o: ['bản vẽ lắp.', 'bản vẽ chi tiết.', 'bản vẽ xây dựng.', 'bản vẽ sơ đồ.'], a: 1, why: 'Bản vẽ chi tiết biểu diễn một chi tiết máy, dùng để chế tạo và kiểm tra chi tiết.' },
        { t: 'mc', lv: 1, q: 'Nội dung nào KHÔNG có trong bản vẽ chi tiết?', o: ['Hình biểu diễn.', 'Kích thước.', 'Bảng kê.', 'Yêu cầu kĩ thuật.'], a: 2, why: 'Bảng kê (tên chi tiết, số lượng, vật liệu) là nội dung của bản vẽ lắp.' },
        { t: 'mc', lv: 1, q: 'Bảng kê là nội dung của', o: ['bản vẽ chi tiết.', 'bản vẽ lắp.', 'bản vẽ xây dựng.', 'hình chiếu trục đo.'], a: 1, why: 'Bản vẽ lắp có bảng kê liệt kê các chi tiết, số lượng và vật liệu.' },
        { t: 'mc', lv: 2, q: 'Yêu cầu kĩ thuật trên bản vẽ chi tiết gồm', o: ['độ nhám bề mặt, dung sai, chỉ dẫn gia công và xử lí bề mặt.', 'tên trường, lớp của người vẽ.', 'số lượng chi tiết trong bộ.', 'vị trí chi tiết trong sản phẩm.'], a: 0, why: 'Yêu cầu kĩ thuật gồm độ nhám bề mặt, dung sai, chỉ dẫn gia công và xử lí bề mặt.' },
        { t: 'mc', lv: 2, q: 'Bản vẽ lắp dùng chủ yếu để', o: ['chế tạo từng chi tiết riêng lẻ.', 'lắp đặt, điều chỉnh, vận hành và kiểm tra sản phẩm.', 'tính giá thành vật liệu.', 'xin phép xây dựng công trình.'], a: 1, why: 'Bản vẽ lắp thể hiện vị trí tương quan các chi tiết, dùng để lắp đặt, điều chỉnh, vận hành, kiểm tra.' },
        { t: 'mc', lv: 3, q: 'Khi đọc bản vẽ lắp, sau khi đọc khung tên và bảng kê, bước hợp lí tiếp theo là', o: ['đọc hình biểu diễn để biết vị trí và cách ghép của các chi tiết.', 'bỏ qua hình biểu diễn, chỉ đọc kích thước.', 'đọc yêu cầu độ nhám của một chi tiết.', 'ghi tên người kiểm tra.'], a: 0, why: 'Sau khung tên và bảng kê, đọc hình biểu diễn để biết vị trí và cách ghép của các chi tiết, rồi đến kích thước.' },
        { t: 'tf', lv: 2, q: 'Xét bản vẽ cơ khí.', it: [
          ['Khung tên có trong cả bản vẽ chi tiết và bản vẽ lắp.', 1, 'Đúng. Khung tên dùng để quản lí bản vẽ và sản phẩm.'],
          ['Bản vẽ lắp ghi kích thước chung của sản phẩm và kích thước lắp ghép giữa các chi tiết.', 1, 'Đúng. Đó là các kích thước của bản vẽ lắp.'],
          ['Bản vẽ chi tiết thể hiện nhóm nhiều chi tiết đã được ghép với nhau.', 0, 'Sai. Đó là bản vẽ lắp; bản vẽ chi tiết chỉ thể hiện một chi tiết.'],
          ['Khi lập bản vẽ chi tiết, bước đầu tiên là tìm hiểu công dụng và yêu cầu kĩ thuật của chi tiết.', 1, 'Đúng. Sau đó mới chọn phương pháp biểu diễn, vẽ hình rồi ghi kích thước.']
        ] }
      ]
    },
    {
      no: 15, title: 'Bản vẽ xây dựng',
      aim: 'Học xong bài này em cần: nêu được khái niệm bản vẽ xây dựng; trình bày được nội dung các hình biểu diễn trong bản vẽ nhà (mặt bằng, mặt đứng, mặt cắt); biết trình tự đọc và lập bản vẽ nhà.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Bản vẽ nhà là bộ ba cách nhìn: <b>nhìn từ trên xuống</b> sau khi cắt ngang (<b>mặt bằng</b>), <b>nhìn từ ngoài vào</b> (<b>mặt đứng</b>) và <b>nhìn vào lát cắt thẳng đứng</b> (<b>mặt cắt</b>).</div>

<h3>I. Khái niệm</h3>
<div class="box"><p><b>Bản vẽ xây dựng</b> mô tả các công trình như nhà dân dụng, nhà công nghiệp, cầu đường, bến cảng, công trình thủy lợi. <b>Bản vẽ nhà</b> thể hiện hình dạng, kích thước và cấu tạo của ngôi nhà bằng các <b>hình chiếu vuông góc</b> và <b>hình cắt</b>.</p></div>
<ul>
<li><b>Theo giai đoạn thiết kế:</b> bản vẽ thiết kế phương án, bản vẽ thiết kế kĩ thuật, bản vẽ kĩ thuật thi công.</li>
<li><b>Theo tính chất:</b> bản vẽ kiến trúc, kết cấu, điện, cấp thoát nước.</li>
</ul>

<h3>II. Các hình biểu diễn của bản vẽ nhà</h3>
<div class="tbl"><table>
<thead><tr><th>Hình biểu diễn</th><th>Cách có được</th><th>Thể hiện</th></tr></thead>
<tbody>
<tr><td><b>Mặt bằng</b></td><td>Hình cắt bằng một <b>mặt phẳng nằm ngang</b> tưởng tượng đi qua khoảng cửa sổ, nhìn từ trên xuống</td><td>Vị trí, kích thước tường, vách ngăn, cửa đi, cửa sổ, cầu thang; cách bố trí các phòng, thiết bị, đồ đạc</td></tr>
<tr><td><b>Mặt đứng</b></td><td>Hình chiếu vuông góc của ngôi nhà lên <b>mặt phẳng thẳng đứng</b>, nhìn từ phía ngoài</td><td>Hình dáng kiến trúc bên ngoài</td></tr>
<tr><td><b>Mặt cắt</b></td><td>Hình cắt bằng một <b>mặt phẳng thẳng đứng</b> tưởng tượng cắt qua ngôi nhà</td><td>Kết cấu từng bộ phận, chiều cao các tầng, cửa, cầu thang, tường, sàn, mái, móng</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 470 235" role="img" aria-label="Mặt bằng đơn giản của một căn phòng có cửa đi, cửa sổ và kích thước">
<defs><marker id="arw-l15" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#2a0a14"/></marker></defs>
<rect x="40" y="30" width="280" height="150" fill="#ffd3e2" stroke="#2a0a14" stroke-width="3"/>
<rect x="52" y="42" width="256" height="126" fill="#ffffff" stroke="#2a0a14" stroke-width="3"/>
<rect x="186" y="42" width="8" height="80" fill="#ffd3e2" stroke="#2a0a14" stroke-width="2"/>
<rect x="91" y="166" width="38" height="16" fill="#ffffff"/><line x1="90" y1="168" x2="90" y2="180" stroke="#2a0a14" stroke-width="2"/><line x1="130" y1="168" x2="130" y2="180" stroke="#2a0a14" stroke-width="2"/>
<line x1="90" y1="168" x2="90" y2="128" stroke="#2a0a14" stroke-width="2"/><path d="M90 128 A40 40 0 0 1 130 168" fill="none" stroke="#2a0a14" stroke-width="1.2"/>
<rect x="221" y="28" width="58" height="16" fill="#ffffff"/><line x1="220" y1="30" x2="220" y2="42" stroke="#2a0a14" stroke-width="2"/><line x1="280" y1="30" x2="280" y2="42" stroke="#2a0a14" stroke-width="2"/>
<g stroke="#2a0a14" stroke-width="1.2"><line x1="220" y1="33" x2="280" y2="33"/><line x1="220" y1="36" x2="280" y2="36"/><line x1="220" y1="39" x2="280" y2="39"/></g>
<g stroke="#2a0a14" stroke-width="1.2"><line x1="40" y1="184" x2="40" y2="220"/><line x1="320" y1="184" x2="320" y2="220"/><line x1="40" y1="214" x2="320" y2="214" marker-start="url(#arw-l15)" marker-end="url(#arw-l15)"/><line x1="324" y1="30" x2="356" y2="30"/><line x1="324" y1="180" x2="356" y2="180"/><line x1="348" y1="30" x2="348" y2="180" marker-start="url(#arw-l15)" marker-end="url(#arw-l15)"/></g>
<g font-size="14" font-weight="700" fill="#2a0a14" text-anchor="middle"><text x="180" y="207">5600</text><text x="340" y="105" transform="rotate(-90 340 105)">3000</text></g>
<g font-size="12" font-weight="700" fill="#c8301a"><text x="6" y="20">Tường</text><text x="232" y="20">Cửa sổ</text><text x="60" y="200">Cửa đi</text></g>
<g stroke="#c8301a" stroke-width="1"><line x1="26" y1="24" x2="44" y2="38"/><line x1="250" y1="24" x2="250" y2="33"/><line x1="96" y1="190" x2="106" y2="172"/></g>
<text x="415" y="95" text-anchor="middle" font-size="14" font-weight="800" fill="#7a1633">MẶT BẰNG</text><text x="415" y="113" text-anchor="middle" font-size="11" fill="#6d4a57">(kích thước: mm)</text>
</svg><figcaption>Mặt bằng một căn phòng: tường vẽ nét đậm, cửa đi có cung tròn chỉ hướng mở, cửa sổ vẽ bằng các nét mảnh song song; kích thước ghi theo quy ước (mm, không ghi đơn vị).</figcaption></figure>
<p>Ngoài ra bộ bản vẽ còn có <b>mặt bằng tổng thể</b>, <b>hình chiếu phối cảnh</b>, bản vẽ chi tiết kiến trúc và cấu tạo, bản vẽ điện, nước, kết cấu.</p>
<div class="key"><b class="lbl">Ghi nhớ</b><b>Mặt bằng:</b> cắt ngang, nhìn từ trên – biết bố trí phòng, vị trí cửa. <b>Mặt đứng:</b> nhìn từ ngoài – biết hình dáng bên ngoài. <b>Mặt cắt:</b> cắt thẳng đứng – biết chiều cao tầng, kết cấu sàn, mái, móng.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Mặt bằng <b>không phải</b> hình chiếu từ trên xuống của cả ngôi nhà (như hình chiếu bằng) mà là <b>hình cắt</b> ngang qua khoảng cửa sổ, nhờ vậy mới thấy được tường, cửa đi, cửa sổ và cách bố trí bên trong.</div>

<h3>III. Trình tự đọc và lập bản vẽ nhà</h3>
<h4>Đọc bản vẽ nhà</h4>
<ol class="steps">
<li>Đọc bản vẽ <b>mặt đứng</b> (hình dáng bên ngoài).</li>
<li>Đọc bản vẽ <b>mặt bằng</b> của các tầng (bố trí phòng, cửa).</li>
<li>Đọc các <b>hình cắt</b>, đối chiếu với mặt bằng từng tầng (chiều cao, kết cấu).</li>
</ol>
<h4>Lập bản vẽ nhà (mặt bằng)</h4>
<ol class="steps">
<li>Vẽ <b>hệ trục</b> của tường hoặc cột bằng <b>nét gạch chấm mảnh</b>.</li>
<li>Vẽ <b>đường bao</b> của hệ cột, tường và vách ngăn.</li>
<li>Vẽ kí hiệu cầu thang các tầng (nếu có).</li>
<li>Ghi kích thước.</li>
</ol>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Để đọc nhanh một căn nhà: từ mặt đứng biết nhà mấy tầng, mái dạng gì; từ mặt bằng đếm phòng, xem hướng mở cửa, vị trí cầu thang; từ mặt cắt biết chiều cao thông thủy và kết cấu sàn, mái, móng. Ba hình cung cấp thông tin <b>bổ sung</b> cho nhau, thiếu một hình sẽ không đủ để thi công.</div>
`,
      ex: [
        { q: 'Muốn biết vị trí cửa đi, cửa sổ và cách bố trí các phòng trong một ngôi nhà, em cần đọc hình biểu diễn nào? Muốn biết chiều cao của các tầng thì đọc hình nào?',
          a: '<p>Đọc <b>mặt bằng</b> (hình cắt ngang qua khoảng cửa sổ) để biết vị trí cửa và bố trí phòng. Đọc <b>mặt cắt</b> (cắt bằng mặt phẳng thẳng đứng) để biết chiều cao các tầng, kết cấu sàn, mái, móng.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Hình biểu diễn của bản vẽ nhà nhận được khi cắt ngôi nhà bằng mặt phẳng nằm ngang tưởng tượng đi qua khoảng cửa sổ là', o: ['mặt đứng.', 'mặt bằng.', 'mặt cắt.', 'phối cảnh.'], a: 1, why: 'Mặt bằng là hình cắt bằng mặt phẳng nằm ngang đi qua khoảng cửa sổ, nhìn từ trên xuống.' },
        { t: 'mc', lv: 1, q: 'Mặt đứng của ngôi nhà thể hiện', o: ['hình dáng kiến trúc bên ngoài của ngôi nhà.', 'cách bố trí các phòng bên trong.', 'chiều sâu của móng.', 'hệ thống điện nước.'], a: 0, why: 'Mặt đứng là hình chiếu vuông góc lên mặt phẳng thẳng đứng, thể hiện hình dáng bên ngoài.' },
        { t: 'mc', lv: 2, q: 'Hình biểu diễn nào cho biết chiều cao các tầng, kết cấu sàn, mái, móng của ngôi nhà?', o: ['Mặt bằng.', 'Mặt đứng.', 'Mặt cắt.', 'Mặt bằng tổng thể.'], a: 2, why: 'Mặt cắt (cắt bằng mặt phẳng thẳng đứng) thể hiện kết cấu từng bộ phận và chiều cao các tầng.' },
        { t: 'mc', lv: 2, q: 'Trình tự đọc bản vẽ nhà theo sách là', o: ['mặt đứng → mặt bằng các tầng → các hình cắt.', 'hình cắt → mặt đứng → mặt bằng.', 'mặt bằng → khung tên → mặt đứng.', 'đọc theo thứ tự bất kì.'], a: 0, why: 'Đọc mặt đứng trước, rồi mặt bằng các tầng, cuối cùng là các hình cắt đối chiếu với mặt bằng.' },
        { t: 'mc', lv: 2, q: 'Khi lập bản vẽ nhà, hệ trục của tường hoặc cột được vẽ bằng nét', o: ['liền đậm.', 'gạch dài chấm mảnh.', 'đứt mảnh.', 'lượn sóng.'], a: 1, why: 'Hệ trục tường, cột vẽ bằng nét gạch chấm mảnh.' },
        { t: 'mc', lv: 3, q: 'Muốn biết cửa đi, cửa sổ và cầu thang nằm ở vị trí nào trong từng phòng, em đọc hình biểu diễn nào?', o: ['Mặt đứng.', 'Mặt bằng.', 'Hình chiếu phối cảnh.', 'Khung tên.'], a: 1, why: 'Mặt bằng thể hiện vị trí, kích thước tường, cửa đi, cửa sổ, cầu thang và cách bố trí phòng.' },
        { t: 'tf', lv: 2, q: 'Xét bản vẽ xây dựng.', it: [
          ['Bản vẽ xây dựng chỉ dùng để mô tả nhà ở, không dùng cho cầu, đường.', 0, 'Sai. Bản vẽ xây dựng còn mô tả nhà công nghiệp, cầu đường, bến cảng, công trình thủy lợi.'],
          ['Mặt bằng là hình cắt bằng mặt phẳng nằm ngang tưởng tượng.', 1, 'Đúng. Mặt phẳng này đi qua khoảng cửa sổ.'],
          ['Bản vẽ nhà thể hiện hình dạng, kích thước, cấu tạo ngôi nhà bằng các hình chiếu vuông góc và hình cắt.', 1, 'Đúng. Đó là khái niệm bản vẽ nhà.'],
          ['Mặt cắt của ngôi nhà nhận được bằng cách chiếu vuông góc ngôi nhà lên mặt phẳng nằm ngang.', 0, 'Sai. Mặt cắt nhận được khi cắt ngôi nhà bằng mặt phẳng thẳng đứng.']
        ] }
      ]
    },
    {
      no: 16, title: 'Vẽ kĩ thuật với sự trợ giúp của máy tính',
      aim: 'Học xong bài này em cần: nêu được khái niệm CAD và lợi ích của vẽ kĩ thuật bằng máy tính; kể được một số phần mềm thường dùng; nhận biết giao diện, một số công cụ hỗ trợ cơ bản và quy trình vẽ bản vẽ bằng phần mềm CAD.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Vẽ tay mất nhiều thời gian, sửa một chỗ là phải vẽ lại. Phần mềm <b>CAD</b> cho phép vẽ chính xác bằng các lệnh, <b>sửa, sao chép, in</b> ở nhiều tỉ lệ chỉ trong vài thao tác, và chuyển thẳng sang máy gia công (CAM/CNC).</div>

<h3>I. CAD và phần mềm vẽ kĩ thuật</h3>
<div class="box"><p><b>CAD</b> là viết tắt của <b>Computer-Aided Design</b>: thiết kế, vẽ kĩ thuật với sự trợ giúp của máy tính.</p></div>
<div class="tbl"><table>
<thead><tr><th>Tiêu chí</th><th>Vẽ tay</th><th>Vẽ bằng CAD</th></tr></thead>
<tbody>
<tr><td><b>Tốc độ, độ chính xác</b></td><td>Chậm, phụ thuộc kĩ năng người vẽ</td><td>Nhanh, chính xác (nhập số liệu, bắt điểm)</td></tr>
<tr><td><b>Chỉnh sửa, sao chép</b></td><td>Tẩy xóa, vẽ lại</td><td>Sửa, sao chép, nhân bản đối tượng bằng lệnh</td></tr>
<tr><td><b>Lưu trữ, chia sẻ</b></td><td>Bản giấy, cồng kềnh</td><td>Tệp điện tử, dễ lưu, gửi, in nhiều tỉ lệ</td></tr>
<tr><td><b>Liên kết sản xuất</b></td><td>Khó</td><td>Chuyển sang CAM/CNC, mô phỏng 3D</td></tr>
</tbody></table></div>
<p>Phần mềm thường dùng: <b>AutoCAD</b> (vẽ 2D và mô hình 3D), SolidWorks, Inventor, Fusion 360 (mô hình hóa 3D), SketchUp (mô hình hóa kiến trúc). Các phần mềm CAD có hệ thống lệnh tương tự nhau, học một phần mềm thì dễ làm quen phần mềm khác.</p>

<h3>II. Giao diện phần mềm AutoCAD</h3>
<figure class="fig"><svg viewBox="0 0 520 290" role="img" aria-label="Sơ đồ giao diện phần mềm AutoCAD">
<rect x="10" y="10" width="500" height="270" fill="#ffffff" stroke="#2a0a14" stroke-width="3"/>
<rect x="10" y="10" width="500" height="28" fill="#ffd3e2" stroke="#2a0a14" stroke-width="2"/><text x="20" y="29" font-size="13" fill="#2a0a14">File   Edit   View   Draw   Modify   Dimension …</text>
<rect x="10" y="38" width="500" height="34" fill="#fff3f7" stroke="#2a0a14" stroke-width="2"/>
<g fill="#ffffff" stroke="#2a0a14" stroke-width="1.5"><rect x="20" y="44" width="22" height="22"/><rect x="50" y="44" width="22" height="22"/><rect x="80" y="44" width="22" height="22"/><rect x="110" y="44" width="22" height="22"/><rect x="140" y="44" width="22" height="22"/><rect x="170" y="44" width="22" height="22"/><rect x="200" y="44" width="22" height="22"/><rect x="230" y="44" width="22" height="22"/></g>
<rect x="10" y="72" width="500" height="160" fill="#fffafc" stroke="#2a0a14" stroke-width="2"/>
<rect x="190" y="104" width="100" height="62" fill="none" stroke="#2a0a14" stroke-width="1.5"/><circle cx="350" cy="136" r="26" fill="none" stroke="#2a0a14" stroke-width="1.5"/>
<g stroke="#c8301a" stroke-width="1.5"><line x1="236" y1="190" x2="266" y2="190"/><line x1="251" y1="175" x2="251" y2="205"/></g>
<g stroke="#2a0a14" stroke-width="2" fill="none"><line x1="30" y1="216" x2="62" y2="216"/><line x1="30" y1="216" x2="30" y2="184"/></g><text x="66" y="220" font-size="12" font-weight="700" fill="#2a0a14">X</text><text x="26" y="180" font-size="12" font-weight="700" fill="#2a0a14">Y</text>
<rect x="10" y="232" width="500" height="48" fill="#fff3f7" stroke="#2a0a14" stroke-width="2"/><text x="20" y="254" font-size="13" font-family="Courier New, monospace" fill="#2a0a14">Command: _line  Specify first point:</text>
<g font-size="13" font-weight="800" fill="#7a1633"><text x="346" y="29">1. Thực đơn (menu)</text><text x="262" y="60">2. Thanh công cụ</text><text x="20" y="92">3. Vùng đồ họa</text><text x="20" y="272">4. Dòng lệnh</text></g>
</svg><figcaption>Giao diện AutoCAD gồm bốn phần chính: thực đơn, thanh công cụ, vùng đồ họa và dòng lệnh.</figcaption></figure>
<div class="tbl"><table>
<thead><tr><th>Thành phần</th><th>Chức năng</th></tr></thead>
<tbody>
<tr><td><b>Thực đơn (menu)</b></td><td>Hàng chữ trên cùng; bấm vào để mở nhóm lệnh tương ứng</td></tr>
<tr><td><b>Thanh công cụ</b></td><td>Nằm dưới thực đơn; mỗi nút có biểu tượng riêng cho một lệnh</td></tr>
<tr><td><b>Vùng đồ họa</b></td><td>Vùng lớn ở giữa, hiển thị bản vẽ, hệ tọa độ và con trỏ</td></tr>
<tr><td><b>Dòng lệnh</b></td><td>Nằm dưới vùng đồ họa; dùng để nhập lệnh và dữ liệu</td></tr>
</tbody></table></div>

<h3>III. Công cụ hỗ trợ và các nhóm lệnh cơ bản</h3>
<ul>
<li><b>Thu/phóng màn hình:</b> lăn bánh xe chuột (hai chiều ngược nhau cho thu hoặc phóng).</li>
<li><b>Bắt điểm tự động (OSNAP):</b> tự bắt vào điểm đặc biệt của đối tượng (điểm cuối, trung điểm, tâm…); bật/tắt bằng phím <b>F3</b>.</li>
<li><b>Định hướng (ORTHO):</b> chỉ cho vẽ đoạn thẳng theo phương nằm ngang hoặc thẳng đứng (theo trục Ox, Oy); bật/tắt bằng phím <b>F8</b>.</li>
<li><b>Lệnh vẽ</b> (tạo đối tượng), <b>lệnh hiệu chỉnh</b> (sửa, hoàn thiện), <b>lệnh vẽ nhanh</b> (nhân bản một hay nhiều đối tượng đã vẽ thay vì vẽ lại từ đầu).</li>
</ul>
<div class="key"><b class="lbl">Ghi nhớ</b>Hai phím tắt hay thi: <b>F3 = OSNAP</b> (bắt điểm), <b>F8 = ORTHO</b> (vẽ ngang/đứng). Phân biệt <b>lệnh vẽ</b> (tạo mới) với <b>lệnh hiệu chỉnh</b> (sửa cái đã có).</div>

<h3>IV. Quy trình vẽ bằng phần mềm CAD</h3>
<ol class="steps">
<li><b>Khởi động</b> phần mềm.</li>
<li><b>Tạo bản vẽ mới.</b></li>
<li><b>Thiết lập các thông số ban đầu</b> (ví dụ đơn vị, giới hạn bản vẽ, kiểu nét, lớp).</li>
<li><b>Phân tích bản vẽ</b> rồi tiến hành vẽ (vẽ đường bao trước, hoàn thiện chi tiết sau, dùng lệnh nhân bản để khỏi vẽ lại).</li>
<li><b>Kết xuất</b> bản vẽ (in ra giấy hoặc xuất tệp).</li>
</ol>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>CAD chỉ là công cụ giúp vẽ nhanh, chính xác chứ <b>không thay thế</b> kiến thức vẽ kĩ thuật: vẫn phải chọn hình chiếu, nét vẽ, ghi kích thước đúng tiêu chuẩn. Bản vẽ vẽ bằng CAD vẫn phải tuân theo các quy ước của TCVN.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>CAD 2D tạo bản vẽ phẳng (hình chiếu, mặt cắt, bản vẽ lắp 2D); CAD 3D tạo mô hình khối, từ đó <b>xuất tự động</b> các hình chiếu, mặt cắt và chuyển sang <b>CAM</b> để lập chương trình gia công cho máy <b>CNC</b>. Đây chính là chuỗi CAD → CAM → CNC của công nghệ mới đã học ở Bài 4.</div>
`,
      ex: [
        { q: 'Nêu ba lợi ích của việc vẽ kĩ thuật bằng phần mềm CAD so với vẽ tay.',
          a: '<ol><li>Vẽ <b>nhanh và chính xác</b> hơn nhờ nhập số liệu và bắt điểm tự động.</li><li><b>Sửa, sao chép, nhân bản</b> đối tượng dễ dàng, không phải vẽ lại.</li><li><b>Lưu trữ, chia sẻ, in</b> nhiều tỉ lệ thuận tiện; có thể chuyển sang CAM/CNC để chế tạo.</li></ol>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'CAD là viết tắt của cụm từ', o: ['Computer-Aided Design.', 'Computer-Aided Drawing Machine.', 'Central Automatic Design.', 'Computer-Assisted Data.'], a: 0, why: 'CAD = Computer-Aided Design: thiết kế với sự trợ giúp của máy tính.' },
        { t: 'mc', lv: 1, q: 'Phần mềm nào sau đây là phần mềm CAD?', o: ['AutoCAD.', 'Microsoft Word.', 'Windows Media Player.', 'Google Chrome.'], a: 0, why: 'AutoCAD là phần mềm CAD phổ biến để vẽ kĩ thuật.' },
        { t: 'mc', lv: 2, q: 'Vùng lớn ở giữa giao diện AutoCAD, hiển thị bản vẽ, hệ tọa độ và con trỏ là', o: ['thực đơn.', 'thanh công cụ.', 'vùng đồ họa.', 'dòng lệnh.'], a: 2, why: 'Vùng đồ họa hiển thị bản vẽ, hệ tọa độ và con trỏ.' },
        { t: 'mc', lv: 2, q: 'Phím nào bật/tắt chế độ ORTHO (vẽ đoạn thẳng theo phương ngang hoặc thẳng đứng) trong AutoCAD?', o: ['F3.', 'F8.', 'F1.', 'F12.'], a: 1, fix: 1, why: 'F8 bật/tắt ORTHO; F3 bật/tắt bắt điểm tự động OSNAP.' },
        { t: 'mc', lv: 2, q: 'Chế độ bắt điểm tự động (OSNAP) trong AutoCAD được bật/tắt bằng phím', o: ['F3.', 'F8.', 'F5.', 'F9.'], a: 0, fix: 1, why: 'F3 bật/tắt OSNAP (bắt điểm); F8 bật/tắt ORTHO.' },
        { t: 'mc', lv: 3, q: 'Thứ tự đúng các bước khi vẽ một bản vẽ bằng phần mềm CAD là', o: ['khởi động → tạo bản vẽ mới → thiết lập thông số ban đầu → phân tích bản vẽ và vẽ → kết xuất bản vẽ.', 'kết xuất bản vẽ → vẽ → khởi động → thiết lập thông số.', 'tạo bản vẽ mới → kết xuất → khởi động → vẽ.', 'vẽ → khởi động → tạo bản vẽ mới → thiết lập thông số.'], a: 0, why: 'Quy trình: khởi động, tạo bản vẽ mới, thiết lập thông số ban đầu, phân tích bản vẽ và vẽ, rồi kết xuất bản vẽ.' },
        { t: 'tf', lv: 2, q: 'Xét vẽ kĩ thuật với sự trợ giúp của máy tính.', it: [
          ['Vẽ bằng phần mềm CAD giúp chỉnh sửa, sao chép đối tượng nhanh và chính xác hơn vẽ tay.', 1, 'Đúng. Đó là một lợi ích của CAD.'],
          ['Dòng lệnh của AutoCAD dùng để nhập lệnh và dữ liệu.', 1, 'Đúng. Dòng lệnh nằm dưới vùng đồ họa.'],
          ['Thanh công cụ của AutoCAD là nơi hiển thị bản vẽ.', 0, 'Sai. Bản vẽ hiển thị ở vùng đồ họa; thanh công cụ chứa các nút lệnh.'],
          ['Lăn bánh xe chuột là cách thu, phóng màn hình vẽ.', 1, 'Đúng. Lăn hai chiều ngược nhau để thu hoặc phóng.']
        ] }
      ]
    }
  ]
});
