/* Công nghệ 12 · Điện – điện tử · Chương 6 Linh kiện điện tử (Bài 15–17). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết Bài 15–16 (vietjack.me). Bài 17 là thực hành, chưa có nguồn công khai nên viết theo nguyên lí chung. */
CN.chapter({
  book: 'cn12-ddt', ch: 6, title: 'Linh kiện điện tử',
  lead: 'Điện trở, tụ điện, cuộn cảm, diode, transistor, mạch tích hợp: công dụng, kí hiệu, thông số, cách đọc trị số và đo kiểm tra; thực hành mạch phát hiện dòng điện xoay chiều.',
  lessons: [
    {
      no: 15, title: 'Điện trở, tụ điện và cuộn cảm',
      aim: 'Học xong bài này em cần: nêu công dụng, thông số kĩ thuật của điện trở, tụ điện, cuộn cảm; đọc được trị số theo vạch màu và kí hiệu; đo, kiểm tra được linh kiện.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Ba linh kiện thụ động: điện trở <b>cản</b> dòng, tụ điện <b>tích điện</b> (chặn một chiều, cho xoay chiều qua), cuộn cảm <b>tích năng lượng từ</b> (cho một chiều qua, cản cao tần).</div>

<h3>I. Điện trở</h3>
<p><b>Công dụng:</b> hạn chế hoặc điều chỉnh dòng điện; phân chia điện áp.</p>
<p><b>Loại thường gặp:</b> điện trở cố định, <b>biến trở</b> (chỉnh được trị số), <b>điện trở nhiệt</b> (đổi theo nhiệt độ), <b>quang điện trở</b> (đổi theo ánh sáng).</p>
<p><b>Thông số:</b> trị số điện trở R (Ω) và <b>công suất định mức</b> (công suất tiêu hao mà điện trở chịu được lâu dài, không cháy, đứt).</p>
<div class="eq">I = U / R &nbsp;·&nbsp; P = U<sup>2</sup>/R = I<sup>2</sup>R<span class="nm">chọn công suất định mức lớn hơn công suất thực</span></div>

<h4>Đọc trị số theo vạch màu</h4>
<figure class="fig"><svg viewBox="0 0 360 140" width="360" role="img" aria-label="Điện trở bốn vạch màu vàng, tím, đỏ, vàng kim">
<path d="M12 50 H70 M290 50 H348" stroke="#2a0a14" stroke-width="3" fill="none"/>
<rect x="70" y="26" width="220" height="48" rx="14" fill="#f3d9b1" stroke="#2a0a14" stroke-width="2.5"/>
<g stroke="#2a0a14" stroke-width="1"><rect x="100" y="27" width="16" height="46" fill="#f5c400"/><rect x="140" y="27" width="16" height="46" fill="#7b2fbe"/><rect x="180" y="27" width="16" height="46" fill="#d62828"/><rect x="246" y="27" width="16" height="46" fill="#c9a227"/></g>
<g stroke="#9b1c40" stroke-width="1.5"><path d="M108 74 V92 M148 74 V92 M188 74 V92 M254 74 V92"/></g>
<g font-size="13" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="108" y="108">4</text><text x="148" y="108">7</text><text x="188" y="108">×100</text><text x="254" y="108">±5 %</text></g>
<g font-size="11" font-weight="700" fill="#c8301a" text-anchor="middle"><text x="108" y="124">vàng</text><text x="148" y="124">tím</text><text x="188" y="124">đỏ</text><text x="254" y="124">vàng kim</text></g>
<text x="180" y="16" font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle">47 × 100 = 4,7 kΩ ±5 %</text>
</svg></figure>
<div class="tbl narrow"><table>
<thead><tr><th>Màu</th><th>Chữ số</th><th>Hệ số nhân</th><th>Sai số</th></tr></thead>
<tbody>
<tr><td>Đen</td><td>0</td><td>10<sup>0</sup></td><td>—</td></tr>
<tr><td>Nâu</td><td>1</td><td>10<sup>1</sup></td><td>±1 %</td></tr>
<tr><td>Đỏ</td><td>2</td><td>10<sup>2</sup></td><td>±2 %</td></tr>
<tr><td>Cam</td><td>3</td><td>10<sup>3</sup></td><td>—</td></tr>
<tr><td>Vàng</td><td>4</td><td>10<sup>4</sup></td><td>—</td></tr>
<tr><td>Xanh lục</td><td>5</td><td>10<sup>5</sup></td><td>±0,5 %</td></tr>
<tr><td>Xanh lam</td><td>6</td><td>10<sup>6</sup></td><td>±0,25 %</td></tr>
<tr><td>Tím</td><td>7</td><td>10<sup>7</sup></td><td>±0,1 %</td></tr>
<tr><td>Xám</td><td>8</td><td>10<sup>8</sup></td><td>±0,05 %</td></tr>
<tr><td>Trắng</td><td>9</td><td>10<sup>9</sup></td><td>—</td></tr>
<tr><td>Vàng kim</td><td>—</td><td>0,1</td><td>±5 %</td></tr>
<tr><td>Bạc</td><td>—</td><td>0,01</td><td>±10 %</td></tr>
<tr><td>Không vạch</td><td>—</td><td>—</td><td>±20 %</td></tr>
</tbody></table></div>
<ul>
<li><b>4 vạch:</b> vạch 1, 2 là hàng chục, hàng đơn vị; vạch 3 là hệ số nhân; vạch 4 là sai số.</li>
<li><b>5 vạch:</b> vạch 1, 2, 3 là hàng trăm, chục, đơn vị; vạch 4 là hệ số nhân; vạch 5 là sai số.</li>
</ul>

<h3>II. Tụ điện</h3>
<p><b>Công dụng:</b> <b>ngăn dòng một chiều, cho dòng xoay chiều đi qua</b>; mắc với cuộn cảm tạo mạch <b>cộng hưởng</b>; lọc nguồn, ghép tầng.</p>
<p><b>Thông số:</b> điện dung C (đơn vị fara, F) và điện áp định mức U<sub>đm</sub> (điện áp lớn nhất được đặt vào, V).</p>
<div class="eq">X<sub>C</sub> = 1 / (2πfC)<span class="nm">dung kháng (Ω): tần số càng cao, dung kháng càng nhỏ</span></div>
<p><b>Đọc số:</b> có ghi đơn vị thì đọc thẳng (ví dụ 100 μF – 25 V). Không ghi đơn vị thì <b>hai số đầu là trị số, số thứ ba là hệ số nhân</b>, đơn vị <b>pF</b>: 104 = 10·10<sup>4</sup> pF = 100 nF = 0,1 μF.</p>

<h3>III. Cuộn cảm</h3>
<p><b>Công dụng:</b> <b>dẫn dòng một chiều, cản dòng cao tần</b>; mắc với tụ tạo mạch cộng hưởng.</p>
<p><b>Thông số:</b> điện cảm L (henry, H), dòng định mức I<sub>đm</sub> (A).</p>
<div class="eq">X<sub>L</sub> = 2πfL<span class="nm">cảm kháng (Ω): tần số càng cao, cảm kháng càng lớn</span></div>
<p><b>Đọc số:</b> mã chữ số và chữ cái: hai chữ số đầu là chục, đơn vị; chữ số thứ ba là hệ số nhân; chữ cái (nếu có) là sai số (J ±5 %, K ±10 %, M ±20 %); đơn vị <b>μH</b>. Ví dụ 101K = 100 μH ±10 %. Thân có vạch màu thì đọc như điện trở.</p>

<h3>IV. Đo và kiểm tra bằng đồng hồ vạn năng</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Linh kiện</th><th>Thang đo</th><th>Nhận xét</th></tr></thead>
<tbody>
<tr><td>Điện trở</td><td>Ω</td><td>So giá trị đo với giá trị đọc, có tính sai số</td></tr>
<tr><td>Tụ điện</td><td>Điện dung (F)</td><td>Xả tụ trước khi đo</td></tr>
<tr><td>Cuộn cảm</td><td>Ω</td><td>Điện trở rất nhỏ: dây thông; vô cùng lớn: đứt</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b><b>Tụ chặn DC, cho AC qua</b>; <b>cuộn cảm cho DC qua, cản cao tần</b>. X<sub>C</sub> tỉ lệ nghịch, X<sub>L</sub> tỉ lệ thuận với tần số.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Vạch hệ số nhân là <b>số chữ số 0 thêm vào</b>, không cộng vào trị số. Vàng kim, bạc ở vạch nhân là 0,1 và 0,01. Đọc từ đầu có vạch <b>sát mép</b>, vạch sai số thường tách xa ở cuối.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Điện trở nối tiếp: R = R<sub>1</sub> + R<sub>2</sub>; song song: 1/R = 1/R<sub>1</sub> + 1/R<sub>2</sub>. Tụ thì <b>ngược lại</b>: song song C cộng, nối tiếp cộng nghịch đảo. Cầu phân áp: U<sub>2</sub> = U·R<sub>2</sub>/(R<sub>1</sub>+R<sub>2</sub>). Mạch LC cộng hưởng ở f<sub>0</sub> = 1/(2π√(LC)).</div>
`,
      ex: [
        { q: 'Đọc trị số điện trở có các vạch: nâu – đen – đỏ – vàng kim; và 5 vạch: nâu – đen – đen – nâu – nâu.',
          a: '<p>4 vạch: 10 × 10<sup>2</sup> Ω = <b>1 kΩ ±5 %</b>.</p><p>5 vạch: 100 × 10<sup>1</sup> Ω = <b>1 kΩ ±1 %</b>.</p>' },
        { q: 'Tính dung kháng của tụ 10 μF và cảm kháng của cuộn 0,1 H ở tần số 50 Hz.',
          a: '<p>X<sub>C</sub> = 1/(2π·50·10·10<sup>−6</sup>) ≈ <b>318 Ω</b>. X<sub>L</sub> = 2π·50·0,1 ≈ <b>31,4 Ω</b>.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Linh kiện ngăn dòng một chiều, cho dòng xoay chiều đi qua là', o: ['điện trở.', 'cuộn cảm.', 'tụ điện.', 'diode ổn áp.'], a: 2, why: 'Đó là công dụng của tụ điện.' },
        { t: 'mc', lv: 1, q: 'Đơn vị của điện cảm là', o: ['henry (H).', 'fara (F).', 'ôm (Ω).', 'vôn (V).'], a: 0, why: 'Điện cảm đo bằng henry.' },
        { t: 'mc', lv: 2, q: 'Điện trở vạch màu vàng – tím – cam – bạc có trị số', o: ['4,7 kΩ ±5 %.', '470 Ω ±10 %.', '47 Ω ±10 %.', '47 kΩ ±10 %.'], a: 3, why: '47 × 10 mũ 3 = 47 000 ôm, bạc là ±10 %.' },
        { t: 'mc', lv: 2, q: 'Tụ ghi 473 (không ghi đơn vị) có điện dung', o: ['473 pF.', '47 nF.', '4,7 μF.', '473 μF.'], a: 1, why: '47 × 10 mũ 3 pF = 47 000 pF = 47 nF.' },
        { t: 'mc', lv: 3, q: 'Khi tần số tín hiệu tăng gấp đôi thì', o: ['cả dung kháng và cảm kháng cùng tăng gấp đôi.', 'dung kháng tăng gấp đôi, cảm kháng giảm một nửa.', 'dung kháng giảm một nửa, cảm kháng tăng gấp đôi.', 'điện trở thuần tăng gấp đôi.'], a: 2, why: 'XC tỉ lệ nghịch, XL tỉ lệ thuận với f.' },
        { t: 'mc', lv: 3, q: 'Mắc nối tiếp hai điện trở 1 kΩ và 3 kΩ vào nguồn 12 V. Điện áp trên điện trở 3 kΩ là', o: ['3 V.', '4 V.', '6 V.', '9 V.'], a: 3, fix: 1, why: 'U = 12 × 3/(1+3) = 9 V.' },
        { t: 'tf', lv: 2, q: 'Xét ba linh kiện thụ động.', it: [
          ['Công suất định mức là công suất điện trở chịu được lâu dài mà không bị cháy, đứt.', 1, 'Đúng.'],
          ['Cuộn cảm cản trở dòng một chiều mạnh hơn dòng cao tần.', 0, 'Sai. Cuộn cảm cho một chiều qua dễ, cản dòng cao tần.'],
          ['Điện áp định mức của tụ là trị số điện áp lớn nhất được phép đặt vào hai cực.', 1, 'Đúng.'],
          ['Đo cuộn cảm thấy điện trở vô cùng lớn chứng tỏ cuộn dây thông tốt.', 0, 'Sai. Điện trở vô cùng lớn là dây bị đứt.']
        ] }
      ]
    },
    {
      no: 16, title: 'Diode, transistor và mạch tích hợp IC',
      aim: 'Học xong bài này em cần: nêu công dụng, cấu tạo, kí hiệu, điều kiện làm việc và thông số của diode, transistor lưỡng cực; nhận biết, phân loại mạch tích hợp IC.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Diode như <b>van một chiều</b>; transistor như <b>van điều khiển được</b> bằng dòng nhỏ ở cực B; IC là cả một mạch lớn thu vào một con chip.</div>

<h3>I. Diode</h3>
<p><b>Công dụng:</b> chỉnh lưu (đổi xoay chiều thành một chiều); ổn áp. <b>Cấu tạo:</b> hai lớp bán dẫn <b>P, N</b>, hai cực <b>anode (A)</b> và <b>cathode (K)</b>.</p>
<ul>
<li><b>Phân cực thuận</b> (U<sub>AK</sub> &gt; 0, đủ vượt điện áp ngưỡng, khoảng 0,7 V với silic): diode <b>dẫn</b> từ A sang K.</li>
<li><b>Phân cực ngược</b> (U<sub>AK</sub> &lt; 0): diode <b>không dẫn</b>.</li>
</ul>
<figure class="fig"><svg viewBox="0 0 360 230" width="360" role="img" aria-label="Kí hiệu diode thường, diode ổn áp, LED và transistor NPN, PNP">
<g stroke="#2a0a14" stroke-width="2.5" fill="none"><path d="M20 45 H48 M72 45 H100 M140 45 H168 M192 45 H220 M260 45 H288 M312 45 H340"/><path d="M72 33 V57 M192 33 V57 M312 33 V57"/><path d="M192 33 L198 29 M192 57 L186 61"/></g>
<g fill="#9b1c40" stroke="#2a0a14" stroke-width="1.5"><path d="M48 33 V57 L72 45 Z"/><path d="M168 33 V57 L192 45 Z"/><path d="M288 33 V57 L312 45 Z"/></g>
<g stroke="#c8301a" stroke-width="2" fill="none"><path d="M296 28 L308 16 M308 16 L301 17 M308 16 L307 23 M310 32 L322 20 M322 20 L315 21 M322 20 L321 27"/></g>
<g font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="22" y="37">A</text><text x="98" y="37">K</text><text x="142" y="37">A</text><text x="218" y="37">K</text><text x="262" y="37">A</text><text x="338" y="37">K</text><text x="60" y="82">Diode thường</text><text x="180" y="82">Diode ổn áp</text><text x="300" y="82">LED</text></g>
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><circle cx="100" cy="150" r="32"/><circle cx="260" cy="150" r="32"/></g>
<g stroke="#2a0a14" stroke-width="2.5" fill="none"><path d="M52 150 H90 M90 130 V170 M90 140 L112 125 V104 M90 160 L112 175 V196"/><path d="M212 150 H250 M250 130 V170 M250 140 L272 125 V104 M250 160 L272 175 V196"/></g>
<g fill="#9b1c40"><path d="M109 173 L98.8 171.3 L103.8 163.9 Z"/><path d="M253 162 L263.2 163.7 L258.2 171 Z"/></g>
<g font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="50" y="143">B</text><text x="124" y="108">C</text><text x="124" y="196">E</text><text x="210" y="143">B</text><text x="284" y="108">C</text><text x="284" y="196">E</text><text x="100" y="220">NPN</text><text x="260" y="220">PNP</text></g>
</svg></figure>
<p><b>Thông số:</b> dòng định mức I<sub>đm</sub> (dòng lớn nhất cho phép) và <b>điện áp ngược lớn nhất U<sub>ngMax</sub></b> (vượt quá thì diode bị đánh thủng).</p>

<h3>II. Transistor lưỡng cực</h3>
<p><b>Công dụng:</b> <b>khuếch đại tín hiệu</b> và <b>chuyển mạch điện tử</b> (hai trạng thái đóng, mở). <b>Cấu tạo:</b> ba lớp bán dẫn, ba cực <b>B (base), C (collector), E (emitter)</b>. Mũi tên ở cực E: NPN hướng <b>ra</b>, PNP hướng <b>vào</b>.</p>
<div class="tbl narrow"><table>
<thead><tr><th>Loại</th><th>Điều kiện dẫn</th><th>Mã thường gặp</th></tr></thead>
<tbody>
<tr><td><b>NPN</b></td><td>U<sub>BE</sub> &gt; U<sub>F</sub> và U<sub>CE</sub> &gt; 0</td><td>C…, D… (ví dụ C1815)</td></tr>
<tr><td><b>PNP</b></td><td>U<sub>BE</sub> &lt; −U<sub>F</sub> và U<sub>CE</sub> &lt; 0</td><td>A…, B… (ví dụ A1015)</td></tr>
</tbody></table></div>
<div class="eq">β = I<sub>C</sub> / I<sub>B</sub><span class="nm">hệ số khuếch đại dòng; I<sub>E</sub> = I<sub>B</sub> + I<sub>C</sub></span></div>
<p><b>Thông số:</b> U<sub>CEO</sub>, U<sub>BEO</sub> (điện áp lớn nhất giữa C–E, B–E), I<sub>C</sub>, I<sub>B</sub> định mức, β.</p>

<h3>III. Mạch tích hợp IC</h3>
<div class="box"><p><b>IC</b> là linh kiện chế tạo bằng công nghệ đặc biệt, độ chính xác cao, <b>tích hợp rất nhiều linh kiện siêu nhỏ</b>; dùng để khuếch đại, tạo dao động, làm bộ nhớ, vi xử lí.</p></div>
<figure class="fig"><svg viewBox="0 0 360 120" width="360" role="img" aria-label="Thứ tự chân IC hai hàng chân nhìn từ trên xuống">
<rect x="90" y="35" width="180" height="50" fill="#3d1526" stroke="#2a0a14" stroke-width="2"/>
<path d="M90 51 A9 9 0 0 1 90 69" fill="#ffe6ee"/>
<circle cx="106" cy="74" r="4" fill="#ffd166"/>
<g fill="#c9c2c4" stroke="#2a0a14" stroke-width="1.5"><path d="M112 85 h8 v14 h-8 z M152 85 h8 v14 h-8 z M192 85 h8 v14 h-8 z M232 85 h8 v14 h-8 z M112 21 h8 v14 h-8 z M152 21 h8 v14 h-8 z M192 21 h8 v14 h-8 z M232 21 h8 v14 h-8 z"/></g>
<g font-size="13" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="116" y="114">1</text><text x="156" y="114">2</text><text x="196" y="114">3</text><text x="236" y="114">4</text><text x="116" y="15">8</text><text x="156" y="15">7</text><text x="196" y="15">6</text><text x="236" y="15">5</text></g>
<text x="188" y="64" font-size="11" font-weight="700" fill="#ffe6ee" text-anchor="middle">đếm ngược kim đồng hồ</text>
</svg></figure>
<ul>
<li><b>IC một hàng chân:</b> nhìn mặt có chữ, đếm từ trái sang phải.</li>
<li><b>IC hai hàng chân:</b> nhìn từ trên, đếm <b>ngược chiều kim đồng hồ</b>, bắt đầu từ chân có dấu chấm hoặc vết khuyết.</li>
<li><b>Theo mật độ tích hợp:</b> SSI, MSI, LSI, VLSI (tăng dần). <b>Theo tín hiệu:</b> tương tự, số, hỗn hợp. <b>Theo công dụng:</b> cho bộ xử lí trung tâm, cho cảm biến, cho dòng và áp lớn.</li>
</ul>

<h3>IV. Đo và kiểm tra</h3>
<p>Thang đo diode: phân cực thuận đồng hồ chỉ khoảng <b>0,5–0,7 V</b> (silic), phân cực ngược báo vượt thang (OL). Với transistor, hai tiếp giáp B–E và B–C đo như hai diode; thang h<sub>FE</sub> đo β.</p>

<div class="key"><b class="lbl">Ghi nhớ</b>Diode: dẫn khi <b>thuận</b>. NPN mũi tên <b>ra</b>, mã <b>C, D</b>; PNP mũi tên <b>vào</b>, mã <b>A, B</b>. <b>I<sub>C</sub> = β·I<sub>B</sub></b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Diode ổn áp (Zener) làm việc ở vùng <b>phân cực ngược</b> đánh thủng có kiểm soát, khác diode thường. Transistor chỉ khuếch đại đúng khi được cấp điện một chiều phù hợp.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Transistor làm khoá: I<sub>B</sub> = 0 → <b>ngắt</b> (U<sub>CE</sub> ≈ nguồn); I<sub>B</sub> đủ lớn (β·I<sub>B</sub> vượt dòng tải) → <b>bão hoà</b> (U<sub>CE</sub> ≈ 0). Chỉnh lưu cầu dùng 4 diode: cả hai nửa chu kì đều cho dòng qua tải cùng chiều.</div>
`,
      ex: [
        { q: 'Transistor có β = 100, dòng base 0,2 mA. Tính dòng collector và dòng emitter (chế độ khuếch đại).',
          a: '<p>I<sub>C</sub> = βI<sub>B</sub> = 100 · 0,2 = <b>20 mA</b>. I<sub>E</sub> = I<sub>B</sub> + I<sub>C</sub> = <b>20,2 mA</b>.</p>' },
        { q: 'LED có U = 2 V, I = 10 mA mắc vào nguồn 5 V qua điện trở R. Tính R và công suất trên R.',
          a: '<p>R = (5 − 2)/0,01 = <b>300 Ω</b>. P = (3)<sup>2</sup>/300 = <b>0,03 W</b>, dùng điện trở 0,25 W là đủ.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Diode cho dòng điện đi qua khi', o: ['cathode có điện thế cao hơn anode.', 'phân cực thuận (anode có điện thế cao hơn đủ ngưỡng).', 'hai cực nối tắt.', 'chưa có điện áp.'], a: 1, why: 'Phân cực thuận thì diode dẫn từ A sang K.' },
        { t: 'mc', lv: 1, q: 'Ba cực của transistor lưỡng cực là', o: ['A, K, G.', 'S, G, D.', 'P, N, L.', 'B, C, E.'], a: 3, why: 'Base, collector, emitter.' },
        { t: 'mc', lv: 2, q: 'Transistor kí hiệu C1815 thuộc loại', o: ['NPN.', 'PNP.', 'diode ổn áp.', 'tụ hoá.'], a: 0, why: 'Chữ C, D là transistor NPN.' },
        { t: 'mc', lv: 2, q: 'Chân số 1 của IC hai hàng chân được xác định theo dấu chấm hoặc vết khuyết, rồi đếm', o: ['theo chiều kim đồng hồ, nhìn từ dưới.', 'từ giữa ra hai bên.', 'ngược chiều kim đồng hồ, nhìn từ trên xuống.', 'tuỳ ý.'], a: 2, why: 'Quy ước đếm chân IC DIP.' },
        { t: 'mc', lv: 3, q: 'Muốn bật tắt một rơle bằng tín hiệu nhỏ từ mạch điều khiển, transistor được dùng ở chế độ', o: ['chỉnh lưu cầu.', 'chuyển mạch (đóng, mở).', 'tụ lọc.', 'ổn áp ngược.'], a: 1, why: 'Transistor làm khoá điện tử: ngắt hoặc bão hoà.' },
        { t: 'tf', lv: 2, q: 'Xét diode, transistor và IC.', it: [
          ['Diode có thể biến dòng điện xoay chiều thành một chiều.', 1, 'Đúng, đó là chỉnh lưu.'],
          ['Điện áp ngược lớn nhất vượt quá thì diode vẫn làm việc bình thường.', 0, 'Sai. Diode bị đánh thủng, hỏng.'],
          ['Transistor PNP dẫn khi U<sub>CE</sub> âm và U<sub>BE</sub> âm đủ ngưỡng.', 1, 'Đúng.'],
          ['IC là linh kiện chứa rất nhiều linh kiện siêu nhỏ bên trong.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 17, title: 'Thực hành: Mạch phát hiện dòng điện xoay chiều trong dây dẫn',
      aim: 'Học xong bài này em cần: giải thích nguyên lí mạch phát hiện dòng điện xoay chiều; lắp ráp, kiểm tra mạch trên bo mạch thử đúng quy trình và an toàn.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Dòng xoay chiều tạo <b>từ trường biến thiên</b> quanh dây. Một cuộn dây đặt gần "nghe" được từ trường ấy, transistor khuếch đại lên cho đèn LED sáng.</div>
<p><i>Sơ đồ và trị số linh kiện cụ thể theo sách giáo khoa; dưới đây trình bày nguyên lí và quy trình chung để ôn tập.</i></p>

<h3>I. Nguyên lí</h3>
<div class="eq">Dây có dòng AC → Cuộn dây cảm ứng → Transistor khuếch đại → LED báo<span class="nm">cảm biến → xử lí → hiển thị</span></div>
<ul>
<li><b>Cuộn dây (cảm biến):</b> theo hiện tượng <b>cảm ứng điện từ</b>, từ thông biến thiên sinh ra suất điện động xoay chiều rất nhỏ.</li>
<li><b>Transistor (một hoặc nhiều tầng):</b> khuếch đại tín hiệu đủ lớn để điều khiển LED.</li>
<li><b>LED và điện trở hạn dòng:</b> sáng (nhấp nháy theo tần số) khi phát hiện dòng điện.</li>
<li><b>Nguồn một chiều</b> (pin) nuôi mạch.</li>
</ul>

<h3>II. Quy trình thực hành</h3>
<div class="tbl"><table>
<thead><tr><th>Bước</th><th>Việc làm</th><th>Lưu ý</th></tr></thead>
<tbody>
<tr><td><b>1. Chuẩn bị</b></td><td>Cuộn cảm, transistor NPN, điện trở, LED, pin, bo mạch thử, dây nối, đồng hồ vạn năng</td><td>Đọc đúng trị số linh kiện</td></tr>
<tr><td><b>2. Kiểm tra linh kiện</b></td><td>Đo điện trở, cuộn dây, thử LED, transistor</td><td>Loại linh kiện hỏng trước khi lắp</td></tr>
<tr><td><b>3. Lắp mạch</b></td><td>Cắm theo sơ đồ, đúng chân B, C, E và cực LED</td><td>Chưa nối pin khi đang lắp</td></tr>
<tr><td><b>4. Cấp nguồn, kiểm tra</b></td><td>Đưa cuộn dây lại gần dây đang có dòng xoay chiều, quan sát LED; đưa ra xa hoặc tắt tải để so sánh</td><td>Chỉ áp sát dây <b>còn nguyên vỏ cách điện</b></td></tr>
<tr><td><b>5. Báo cáo</b></td><td>Ghi khoảng cách phát hiện, độ sáng, nhận xét; thu dọn</td><td>Ngắt pin khi xong</td></tr>
</tbody></table></div>

<h3>III. Lỗi thường gặp</h3>
<ul>
<li>LED không sáng: pin yếu, cắm sai chân transistor, LED ngược cực, tải đang tắt (không có dòng).</li>
<li>LED sáng cả khi không có dây: dây nối cảm biến quá dài nhặt nhiễu, hệ số khuếch đại quá lớn.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Chuỗi: <b>cảm ứng điện từ → khuếch đại → báo hiệu</b>. Có <b>dòng</b> mới có từ trường để cuộn dây phát hiện.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Dây nguồn đồ gia dụng chứa cả dây pha và trung tính đi sát nhau, hai từ trường <b>gần triệt tiêu</b>. Muốn phát hiện rõ phải áp vào <b>một sợi dây riêng</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Bút thử điện không tiếp xúc lại cảm nhận <b>điện trường</b> (ghép điện dung) nên báo cả khi tải chưa bật, miễn dây đang mang điện áp. Ampe kìm đo dòng cũng dùng cảm ứng điện từ và chỉ kẹp <b>một</b> dây.</div>
`,
      ex: [
        { q: 'Vì sao đặt cuộn dây gần dây dẫn có dòng một chiều ổn định thì LED không sáng?',
          a: '<p>Dòng một chiều ổn định tạo từ trường không đổi, từ thông qua cuộn dây không biến thiên nên <b>không có suất điện động cảm ứng</b> (trừ lúc đóng, cắt dòng).</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bộ phận đóng vai trò cảm biến trong mạch phát hiện dòng xoay chiều là', o: ['đèn LED.', 'pin.', 'cuộn dây (cuộn cảm).', 'điện trở hạn dòng.'], a: 2, why: 'Cuộn dây nhận suất điện động cảm ứng.' },
        { t: 'mc', lv: 2, q: 'Transistor trong mạch có nhiệm vụ chính là', o: ['khuếch đại tín hiệu cảm ứng rất nhỏ.', 'tạo ra điện năng.', 'chỉnh lưu nguồn pin.', 'làm mát cuộn dây.'], a: 0, why: 'Tín hiệu cảm ứng nhỏ cần khuếch đại để sáng LED.' },
        { t: 'mc', lv: 2, q: 'Nguyên lí mà cuộn dây dùng để phát hiện dòng là', o: ['hiện tượng quang điện.', 'cảm ứng điện từ.', 'tác dụng nhiệt của dòng.', 'phản ứng điện phân.'], a: 1, why: 'Từ trường biến thiên sinh suất điện động cảm ứng.' },
        { t: 'mc', lv: 3, q: 'Mạch không phát hiện được dòng khi áp cuộn dây vào dây nguồn hai lõi của quạt đang chạy. Lí do hợp lí nhất là', o: ['quạt không dùng điện xoay chiều.', 'LED chỉ sáng với dòng một chiều trong dây.', 'cuộn dây không dùng được với dây bọc nhựa.', 'từ trường của hai lõi mang dòng ngược chiều gần triệt tiêu.'], a: 3, why: 'Hai dòng ngược chiều sát nhau cho từ trường gần bằng không.' },
        { t: 'mc', lv: 1, q: 'Việc làm an toàn khi thực hành là', o: ['cắm cảm biến vào ổ điện.', 'chỉ đưa cảm biến lại gần dây còn nguyên cách điện.', 'bóc vỏ dây để tín hiệu mạnh hơn.', 'lắp mạch khi pin đang nối và chập thử.'], a: 1, why: 'Không bao giờ chạm phần dẫn điện của lưới.' },
        { t: 'tf', lv: 2, q: 'Xét mạch phát hiện dòng xoay chiều.', it: [
          ['Mạch gồm khối cảm biến, khuếch đại và báo hiệu.', 1, 'Đúng.'],
          ['Cắm LED ngược cực vẫn sáng bình thường.', 0, 'Sai. LED là diode, chỉ sáng khi phân cực thuận.'],
          ['Nên kiểm tra linh kiện trước khi lắp mạch.', 1, 'Đúng.'],
          ['Dòng một chiều không đổi làm LED nhấp nháy liên tục.', 0, 'Sai. Từ trường không đổi nên không có cảm ứng.']
        ] }
      ]
    }
  ]
});
