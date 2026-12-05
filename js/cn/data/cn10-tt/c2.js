/* Công nghệ 10 · Trồng trọt · Chương 2 Đất trồng (Bài 3–6). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết Bài 3–5 (vietjack.com); Bài 6 (thực hành) chưa có bản tóm tắt nên viết theo nguyên lí đo pH, độ dẫn điện. */
CN.chapter({
  book: 'cn10-tt', ch: 2, title: 'Đất trồng',
  lead: 'Thành phần và tính chất của đất, keo đất; cải tạo đất chua, đất mặn, đất bạc màu; giá thể trồng cây; thực hành đo độ chua, độ mặn.',
  lessons: [
    {
      no: 3, title: 'Giới thiệu về đất trồng',
      aim: 'Học xong bài này em cần: nêu khái niệm đất trồng; trình bày thành phần và vai trò của từng thành phần; mô tả cấu tạo keo đất; phân biệt thành phần cơ giới và phản ứng của dung dịch đất.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Đất tốt giống một căn nhà đủ tiện nghi cho rễ: có <b>nước</b> để uống, <b>chất rắn</b> làm nền và kho thức ăn, <b>không khí</b> để thở và cả <b>cư dân</b> (sinh vật đất) dọn dẹp, chế biến thức ăn.</div>

<h3>I. Khái niệm đất trồng</h3>
<div class="box"><p><b>Đất trồng</b> là lớp bề mặt <b>tơi xốp</b> của vỏ Trái Đất, trên đó thực vật có thể sinh sống, phát triển và tạo ra sản phẩm.</p></div>

<h3>II. Thành phần và vai trò</h3>
<div class="tbl"><table>
<thead><tr><th>Phần</th><th>Gồm</th><th>Vai trò</th></tr></thead>
<tbody>
<tr><td><b>Lỏng</b></td><td>Nước mưa, nước ngầm, nước tưới</td><td>Cung cấp nước, giữ ẩm, <b>hoà tan chất dinh dưỡng</b></td></tr>
<tr><td><b>Rắn</b></td><td>Chất vô cơ (khoảng <b>95%</b>) và chất hữu cơ (khoảng <b>5%</b>) khối lượng phần rắn</td><td>Cung cấp dinh dưỡng; là chỗ cho rễ bám, giữ cây đứng vững</td></tr>
<tr><td><b>Khí</b></td><td>O<sub>2</sub>, N<sub>2</sub>, CO<sub>2</sub>, hơi nước và một số khí khác</td><td>Cho <b>rễ hô hấp</b> và vi sinh vật đất hoạt động</td></tr>
<tr><td><b>Sinh vật đất</b></td><td>Côn trùng, giun, động vật nguyên sinh, tảo, vi sinh vật</td><td>Cải tạo đất, phân giải xác sinh vật, chuyển hoá chất dinh dưỡng cho cây</td></tr>
</tbody></table></div>

<h3>III. Keo đất và tính chất của đất</h3>
<h4>1. Keo đất</h4>
<p><b>Keo đất</b> là những hạt đất rất nhỏ, <b>không hoà tan</b> mà ở trạng thái <b>lơ lửng</b> trong nước. Cấu tạo từ trong ra ngoài:</p>
<figure class="fig"><svg viewBox="0 0 360 210" role="img" aria-label="Cấu tạo keo đất âm: nhân keo ở trong cùng, lớp ion quyết định điện mang điện âm, lớp ion không di chuyển và lớp ion khuếch tán mang điện dương">
<circle cx="110" cy="105" r="92" fill="none" stroke="#9b1c40" stroke-width="1.5" stroke-dasharray="5 4"/>
<circle cx="110" cy="105" r="66" fill="#ffe6ee" stroke="#2a0a14" stroke-width="1.5"/>
<circle cx="110" cy="105" r="50" fill="#fff" stroke="#2a0a14" stroke-width="1.5"/>
<circle cx="110" cy="105" r="32" fill="#ffd166" stroke="#2a0a14" stroke-width="2"/>
<g font-size="15" font-weight="800" fill="#9b1c40" text-anchor="middle"><text x="151" y="110">−</text><text x="139" y="139">−</text><text x="110" y="151">−</text><text x="81" y="139">−</text><text x="69" y="110">−</text><text x="81" y="81">−</text><text x="110" y="69">−</text><text x="139" y="81">−</text></g>
<g font-size="13" font-weight="800" fill="#c8301a" text-anchor="middle"><text x="164" y="132">+</text><text x="132" y="163">+</text><text x="88" y="163">+</text><text x="56" y="132">+</text><text x="56" y="87">+</text><text x="88" y="56">+</text><text x="132" y="56">+</text><text x="164" y="87">+</text><text x="188" y="123">+</text><text x="137" y="184">+</text><text x="59" y="170">+</text><text x="32" y="96">+</text><text x="83" y="35">+</text><text x="161" y="49">+</text></g>
<g font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="110" y="102">Nhân</text><text x="110" y="117">keo</text></g>
<g stroke="#2a0a14" stroke-width="1" fill="none"><path d="M128 88 L222 30"/><path d="M152 103 L222 78"/><path d="M168 130 L222 128"/><path d="M168 163 L222 180"/></g>
<g font-size="11" font-weight="700" fill="#2a0a14"><text x="226" y="34">Nhân keo</text><text x="226" y="75">Lớp ion quyết</text><text x="226" y="89">định điện (−)</text><text x="226" y="126">Lớp ion không</text><text x="226" y="140">di chuyển (+)</text><text x="226" y="178">Lớp ion</text><text x="226" y="192">khuếch tán (+)</text></g>
</svg><figcaption>Keo âm. Hai lớp ngoài mang điện trái dấu hợp thành <b>lớp ion bù</b>.</figcaption></figure>
<div class="box"><ul>
<li><b>Nhân keo</b> nằm trong cùng.</li>
<li><b>Lớp ion quyết định điện</b> sát nhân: mang điện âm thì là <b>keo âm</b>, mang điện dương là <b>keo dương</b>.</li>
<li><b>Lớp ion bù</b> (trái dấu) gồm lớp <b>không di chuyển</b> và lớp <b>khuếch tán</b>. Lớp khuếch tán <b>trao đổi ion với dung dịch đất</b>: cơ sở của việc trao đổi dinh dưỡng giữa đất và cây.</li>
</ul></div>

<h4>2. Thành phần cơ giới</h4>
<p>Là <b>tỉ lệ các hạt cát, limon và sét</b> trong đất:</p>
<div class="tbl narrow"><table>
<thead><tr><th>Hạt</th><th>Đường kính</th></tr></thead>
<tbody>
<tr><td><b>Cát</b></td><td>0,02 – 2 mm</td></tr>
<tr><td><b>Limon</b></td><td>0,002 – 0,02 mm</td></tr>
<tr><td><b>Sét</b></td><td>Dưới 0,002 mm</td></tr>
</tbody></table></div>
<p>Ba loại đất chính: <b>đất cát, đất thịt, đất sét</b>. Đất càng nhiều hạt nhỏ và nhiều mùn thì <b>giữ nước, giữ dinh dưỡng càng tốt</b>.</p>

<h4>3. Phản ứng của dung dịch đất</h4>
<div class="tbl"><table>
<thead><tr><th>Phản ứng</th><th>pH</th><th>Nguyên nhân, ảnh hưởng</th></tr></thead>
<tbody>
<tr><td><b>Chua</b></td><td>&lt; 6,6</td><td>[H<sup>+</sup>] &gt; [OH<sup>−</sup>]; ảnh hưởng đến sinh vật đất, khả năng cung cấp dinh dưỡng</td></tr>
<tr><td><b>Trung tính</b></td><td>6,6 – 7,5</td><td>[H<sup>+</sup>] ≈ [OH<sup>−</sup>]; thuận lợi cho cây và hệ sinh vật đất</td></tr>
<tr><td><b>Kiềm</b></td><td>&gt; 7,5</td><td>[H<sup>+</sup>] &lt; [OH<sup>−</sup>]; lí tính đất xấu, mùn dễ bị rửa trôi, chế độ nước, khí kém</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Đất gồm <b>rắn, lỏng, khí và sinh vật</b>. Keo đất: <b>nhân – lớp quyết định điện – lớp ion bù</b> (không di chuyển, khuếch tán). Chua: pH &lt; 6,6; trung tính: 6,6 – 7,5; kiềm: &gt; 7,5.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Trong trồng trọt, đất pH 6,6 – 7,5 mới gọi là <b>trung tính</b>, nên đất pH 6,2 vẫn là <b>đất chua</b> dù gần 7. Đất sét giữ nước giỏi nhưng <b>bí, thoát nước kém</b>: không phải cứ nhiều sét là tốt.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Đa số keo đất nhiệt đới mang <b>điện âm</b> nên giữ được cation NH<sub>4</sub><sup>+</sup>, K<sup>+</sup>, Ca<sup>2+</sup>, Mg<sup>2+</sup>, còn anion NO<sub>3</sub><sup>−</sup> khó được giữ và <b>dễ rửa trôi</b>. Đất nhiều keo (nhiều sét, mùn) có <b>khả năng hấp phụ</b> cao và đệm pH tốt.</div>
`,
      ex: [
        { q: 'Một mẫu đất vườn đo được pH = 5,2. Đất có phản ứng gì? Điều đó gây khó khăn gì cho cây?',
          a: '<p>pH 5,2 &lt; 6,6: đất <b>chua</b>. Đất chua làm vi sinh vật có ích hoạt động kém, lân bị giữ chặt khó tiêu, nhôm, sắt hoà tan nhiều có thể gây độc cho rễ. Cần bón vôi, bón phân hữu cơ, chọn cây chịu chua.</p>' },
        { q: 'Vì sao trên cùng một chân đất, đạm nitrate bị rửa trôi mạnh hơn đạm ammonium?',
          a: '<p>Keo đất chủ yếu mang <b>điện âm</b> nên hút và giữ cation NH<sub>4</sub><sup>+</sup> ở lớp ion bù; anion NO<sub>3</sub><sup>−</sup> cùng dấu nên không được giữ, theo nước thấm xuống.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Đất trồng là', o: ['lớp đá mẹ cứng dưới lòng đất.', 'toàn bộ nước trong ruộng.', 'lớp bề mặt tơi xốp của vỏ Trái Đất mà thực vật sống và tạo sản phẩm được.', 'lớp không khí sát mặt đất.'], a: 2, why: 'Đúng khái niệm đất trồng.' },
        { t: 'mc', lv: 1, q: 'Trong phần rắn của đất, chất vô cơ chiếm khoảng bao nhiêu phần trăm khối lượng?', o: ['5%.', '25%.', '55%.', '95%.'], a: 3, fix: 1, why: 'Chất vô cơ khoảng 95%, hữu cơ khoảng 5% phần rắn.' },
        { t: 'mc', lv: 2, q: 'Thành phần nào quyết định keo đất là keo âm hay keo dương?', o: ['Nhân keo.', 'Lớp ion quyết định điện.', 'Lớp ion khuếch tán.', 'Dung dịch đất.'], a: 1, why: 'Dấu điện của lớp ion quyết định điện đặt tên cho keo.' },
        { t: 'mc', lv: 2, q: 'Đất có pH = 7,9 có phản ứng', o: ['kiềm.', 'chua.', 'trung tính.', 'chua mạnh.'], a: 0, why: 'pH > 7,5 là phản ứng kiềm.' },
        { t: 'mc', lv: 2, q: 'Hạt có đường kính dưới 0,002 mm trong đất là', o: ['hạt cát.', 'hạt limon.', 'hạt sét.', 'sỏi.'], a: 2, why: 'Sét có đường kính dưới 0,002 mm.' },
        { t: 'mc', lv: 3, q: 'Cùng bón một lượng phân như nhau, đất giữ nước và dinh dưỡng tốt nhất là đất', o: ['nhiều sét và giàu mùn.', 'cát thô ven sông.', 'sỏi đá trơ.', 'cát pha nghèo mùn.'], a: 0, why: 'Hạt nhỏ và mùn nhiều làm tăng khả năng giữ nước, giữ chất dinh dưỡng.' },
        { t: 'tf', lv: 2, q: 'Xét keo đất.', it: [
          ['Keo đất không hoà tan mà lơ lửng trong nước.', 1, 'Đúng.'],
          ['Nhân keo nằm ở trong cùng.', 1, 'Đúng.'],
          ['Lớp ion khuếch tán trao đổi ion với dung dịch đất.', 1, 'Đúng. Đó là cơ sở trao đổi dinh dưỡng.'],
          ['Keo âm giữ anion NO<sub>3</sub><sup>−</sup> tốt hơn cation K<sup>+</sup>.', 0, 'Sai. Keo âm giữ cation; anion cùng dấu bị đẩy.']
        ] }
      ]
    },
    {
      no: 4, title: 'Sử dụng, cải tạo và bảo vệ đất trồng',
      aim: 'Học xong bài này em cần: nêu các biện pháp sử dụng và bảo vệ đất; giải thích nguyên nhân và đề xuất biện pháp cải tạo đất chua, đất mặn, đất bạc màu.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Muốn đất nuôi mình lâu dài thì <b>trồng đúng cây, vừa dùng vừa bồi bổ, canh tác bền vững</b>. Đất đã "ốm" (chua, mặn, bạc màu) phải chữa đúng nguyên nhân.</div>

<h3>I. Sử dụng và bảo vệ đất trồng</h3>
<ul>
<li><b>Chọn cây phù hợp với đất</b>: cây hợp đất thì sinh trưởng tốt, năng suất cao.</li>
<li><b>Kết hợp sử dụng với cải tạo</b>: bù đắp dinh dưỡng đã lấy đi, chống suy thoái, mất cân đối.</li>
<li><b>Canh tác bền vững</b>: luân canh, xen canh, gối vụ, tăng vụ, làm ruộng bậc thang, bố trí thời vụ hợp lí. Tăng năng suất, tạo việc làm, tăng hiệu quả trên một đơn vị diện tích.</li>
</ul>

<h3>II. Cải tạo đất trồng</h3>
<h4>1. Đất chua</h4>
<p>Dung dịch đất có [H<sup>+</sup>] &gt; [OH<sup>−</sup>], nhiều Al<sup>3+</sup>, Fe<sup>3+</sup> tự do. <b>Nguyên nhân</b>: mưa rửa trôi các cation kiềm; cây lấy đi cation kiềm mà không được trả lại; bón nhiều phân hoá học chua sinh lí; chất hữu cơ phân giải kị khí.</p>
<div class="tbl narrow"><table>
<thead><tr><th>Biện pháp</th><th>Nội dung, tác dụng</th></tr></thead>
<tbody>
<tr><td><b>Bón vôi</b></td><td>Nâng pH, làm Al<sup>3+</sup> hết gây độc và bớt cố định lân; vi sinh vật hoạt động mạnh, đất tơi xốp</td></tr>
<tr><td><b>Thuỷ lợi</b></td><td>Vùng ven biển: đắp đê, trồng cây chắn sóng; trong đồng: dùng nước ngọt rửa kết hợp bón vôi</td></tr>
<tr><td><b>Canh tác</b></td><td>Không làm đất trong mùa mưa; che phủ đất bằng tàn dư thực vật, màng nylon, trồng cây phân xanh</td></tr>
</tbody></table></div>

<h4>2. Đất mặn</h4>
<p>Đất có nồng độ <b>muối hoà tan trên 2,56‰</b>. <b>Nguyên nhân</b>: thuỷ triều, vỡ đê, nước biển theo sông vào sâu đất liền ở vùng ven biển thấp; nước ngầm chứa muối thấm lên tầng mặt.</p>
<div class="tbl narrow"><table>
<thead><tr><th>Biện pháp</th><th>Nội dung</th></tr></thead>
<tbody>
<tr><td><b>Bón phân</b></td><td>Tăng phân hữu cơ, hạn chế phân vô cơ, kết hợp bón vôi</td></tr>
<tr><td><b>Thuỷ lợi</b></td><td>Củng cố đê biển, trồng cây chắn sóng; làm hệ thống kênh mương tưới rửa; đào mương hạ mực nước ngầm</td></tr>
<tr><td><b>Canh tác</b></td><td>Luân canh, bố trí thời vụ <b>tránh mặn</b></td></tr>
<tr><td><b>Làm đất</b></td><td><b>Cày không lật</b>, xới nhiều lần; đất đã cải tạo không để khô hạn, <b>không làm ải</b></td></tr>
</tbody></table></div>
<div class="eq">[Keo đất]–2Na<sup>+</sup> + Ca<sup>2+</sup> → [Keo đất]–Ca<sup>2+</sup> + 2Na<sup>+</sup><span class="nm">vôi đẩy Na⁺ khỏi keo đất, sau đó tưới nước ngọt rửa Na⁺ đi</span></div>

<h4>3. Đất bạc màu</h4>
<p>Đất có <b>tầng canh tác mỏng</b>, thành phần cơ giới nhẹ, <b>nghèo dinh dưỡng, chua</b>, vi sinh vật có ích hoạt động kém. <b>Nguyên nhân</b>: rửa trôi mạnh; tập quán canh tác lạc hậu làm đất mất cân đối dinh dưỡng, bị chua.</p>
<ul>
<li><b>Bón phân</b>: tăng phân hữu cơ, phân xanh; phân vô cơ cân đối; bón vôi.</li>
<li><b>Thuỷ lợi</b>: tưới, tiêu hợp lí.</li>
<li><b>Canh tác</b>: dùng giống ngắn ngày, luân canh, tăng vụ, <b>trồng xen cây họ đậu</b>.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Đất chua: <b>vôi + thuỷ lợi + che phủ</b>. Đất mặn: <b>đê, kênh mương + phân hữu cơ, vôi + cày không lật, tránh mặn</b>. Đất bạc màu: <b>phân hữu cơ + tưới tiêu + luân canh, xen cây họ đậu</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Ngưỡng đất mặn tính theo <b>phần nghìn</b>: 2,56‰, tức khoảng 0,256% (nhiều bản tóm tắt chép nhầm thành %). Đất mặn <b>không cày lật, không làm ải</b>: cày sâu, phơi khô sẽ kéo muối từ dưới lên mặt.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Đất mặn thường được xác định khi độ dẫn điện dịch bão hoà <b>ECe &gt; 4 dS/m</b>, ứng với khoảng 2,56 g muối trong 1 lít dịch, trùng với con số 2,56‰. Đất phèn là dạng đất chua đặc biệt (do H<sub>2</sub>SO<sub>4</sub> sinh ra khi pyrite bị oxi hoá): cải tạo bằng <b>giữ ngập nước, rửa phèn, bón vôi và lân</b>, lên líp.</div>
`,
      ex: [
        { q: 'Một thửa ruộng ven biển bị nhiễm mặn sau khi vỡ đê. Hãy đề xuất trình tự cải tạo.',
          a: '<p>1) Sửa, củng cố đê ngăn mặn, trồng cây chắn sóng. 2) Làm hệ thống kênh mương, mương tiêu hạ mực nước ngầm. 3) Bón vôi, cày xới (không lật), cho nước ngọt vào ngâm rồi tháo rửa mặn nhiều lần. 4) Bón phân hữu cơ, luân canh giống chịu mặn, bố trí thời vụ tránh mùa mặn.</p>' },
        { q: 'Vì sao trồng xen cây họ đậu giúp cải tạo đất bạc màu?',
          a: '<p>Rễ cây họ đậu cộng sinh với vi khuẩn nốt sần cố định nitrogen từ không khí, bổ sung đạm cho đất; thân lá vùi lại tăng chất hữu cơ, che phủ chống xói mòn, rửa trôi.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Đất bạc màu có đặc điểm', o: ['tầng canh tác dày, giàu mùn.', 'nhiều muối tan, pH rất cao.', 'luôn ngập nước, thành phần cơ giới nặng.', 'tầng canh tác mỏng, nghèo dinh dưỡng, thường chua.'], a: 3, why: 'Đất bạc màu mỏng, nhẹ, nghèo dinh dưỡng, chua.' },
        { t: 'mc', lv: 1, q: 'Biện pháp nào cải tạo đất chua hiệu quả và trực tiếp nhất?', o: ['Bón thêm nhiều phân đạm sulfate.', 'Bón vôi.', 'Làm đất thật kĩ trong mùa mưa.', 'Đốt tàn dư trên ruộng.'], a: 1, why: 'Vôi trung hoà độ chua, giảm độc nhôm.' },
        { t: 'mc', lv: 2, q: 'Việc nào <b>không</b> nên làm khi canh tác trên đất mặn?', o: ['Cày lật sâu rồi phơi ải lâu ngày.', 'Bón phân hữu cơ.', 'Đào mương hạ mực nước ngầm.', 'Bố trí thời vụ tránh mặn.'], a: 0, why: 'Cày lật, để khô làm muối bốc lên tầng mặt.' },
        { t: 'mc', lv: 2, q: 'Nguyên nhân nào sau đây <b>không</b> làm đất bị chua?', o: ['Mưa rửa trôi cation kiềm.', 'Bón liên tục phân chua sinh lí.', 'Bón vôi đúng liều lượng.', 'Chất hữu cơ phân giải kị khí.'], a: 2, why: 'Vôi làm giảm độ chua.' },
        { t: 'mc', lv: 2, q: 'Bón vôi khi rửa mặn nhằm', o: ['làm tăng nồng độ muối trong đất.', 'diệt toàn bộ sinh vật đất.', 'làm đất bị chua thêm.', 'đẩy Na<sup>+</sup> khỏi keo đất để dễ rửa trôi.'], a: 3, why: 'Ca<sup>2+</sup> trao đổi với Na<sup>+</sup> trên keo đất.' },
        { t: 'mc', lv: 3, q: 'Một nông dân trên đất đồi dốc muốn giảm rửa trôi, giữ đất lâu dài. Phương án phù hợp nhất là', o: ['làm đất trắng, cuốc xới theo chiều dốc.', 'làm ruộng bậc thang, trồng xen, che phủ đất.', 'chỉ trồng một loại cây ngắn ngày, nhổ sạch cỏ.', 'bón thật nhiều phân hoá học.'], a: 1, why: 'Ruộng bậc thang, che phủ, xen canh giảm dòng chảy và xói mòn.' },
        { t: 'tf', lv: 2, q: 'Xét sử dụng, cải tạo đất.', it: [
          ['Luân canh là một biện pháp canh tác bền vững.', 1, 'Đúng.'],
          ['Chọn cây phù hợp loại đất giúp cây đạt năng suất cao.', 1, 'Đúng.'],
          ['Đất mặn là đất có nồng độ muối hoà tan trên 2,56‰.', 1, 'Đúng.'],
          ['Đất bạc màu cải tạo tốt nhất bằng cách chỉ bón phân đạm.', 0, 'Sai. Cần phân hữu cơ, vôi, bón cân đối và canh tác hợp lí.']
        ] }
      ]
    },
    {
      no: 5, title: 'Giá thể trồng cây',
      aim: 'Học xong bài này em cần: nêu khái niệm và vai trò của giá thể; so sánh đặc điểm, ưu và nhược điểm của một số giá thể hữu cơ và giá thể trơ cứng.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Giá thể là "đất thay thế": phải <b>giữ ẩm mà vẫn thoáng</b> để hạt nảy mầm, rễ phát triển và cây hút được nước, dinh dưỡng.</div>

<h3>I. Giới thiệu giá thể</h3>
<div class="box"><p><b>Giá thể trồng cây</b> là vật liệu để trồng cây, có khả năng <b>giữ nước, thoáng khí</b>, tạo môi trường thuận lợi cho hạt nảy mầm, rễ hình thành, phát triển.</p></div>
<p>Hai nhóm: <b>giá thể hữu cơ tự nhiên</b> và <b>giá thể trơ cứng</b>. Dùng giá thể giúp cây khoẻ, sạch bệnh, cho nông sản sạch, an toàn.</p>

<h3>II. Giá thể hữu cơ tự nhiên</h3>
<div class="tbl"><table>
<thead><tr><th>Giá thể</th><th>Làm từ</th><th>Ưu điểm</th><th>Nhược điểm</th></tr></thead>
<tbody>
<tr><td><b>Than bùn</b></td><td>Xác thực vật phân giải trong điều kiện kị khí</td><td>Xốp, nhẹ, thoáng, giữ ẩm, giữ dinh dưỡng</td><td>Nghèo dinh dưỡng</td></tr>
<tr><td><b>Mùn cưa</b></td><td>Mùn cưa khi chế biến gỗ</td><td>Tơi xốp, ổn định nhiệt, được vi sinh vật biến đổi thành dinh dưỡng</td><td>Kém thoáng, giữ ẩm không đều</td></tr>
<tr><td><b>Trấu hun</b></td><td>Đốt vỏ trấu trong điều kiện thiếu khí</td><td>Sạch, tơi xốp, giữ nước, giữ phân, không mầm bệnh, giúp cây cứng cáp, chống rét</td><td>Nghèo dinh dưỡng, hấp thụ nhiệt mạnh, không hợp khi nắng nóng</td></tr>
<tr><td><b>Xơ dừa</b></td><td>Vỏ quả dừa</td><td>Nhẹ, xốp, thoáng, giữ ẩm tốt, cải thiện trao đổi cation, kích thích nảy mầm, cây lớn nhanh</td><td>Cần xử lí (ngâm, xả chát) trước khi dùng, nếu không rễ khó hút nước và dinh dưỡng</td></tr>
</tbody></table></div>

<h3>III. Giá thể trơ cứng</h3>
<div class="tbl"><table>
<thead><tr><th>Giá thể</th><th>Làm từ</th><th>Ưu điểm</th><th>Nhược điểm</th></tr></thead>
<tbody>
<tr><td><b>Perlite</b></td><td>Đá perlite xay nghiền, nung ở nhiệt độ cao</td><td>Trắng, xốp, nhẹ, ngậm nước, làm đất tơi, cân bằng nhiệt, rễ phát triển tốt</td><td>Hầu như không cung cấp dinh dưỡng</td></tr>
<tr><td><b>Gốm</b></td><td>Đất sét, đất phù sa, phụ phẩm nông nghiệp nặn viên rồi nung</td><td>Xốp, thoáng, sạch, trung tính, bền, tái sử dụng nhiều lần, hạn chế sâu bệnh, cỏ dại</td><td>Giữ nước kém, khô nhanh, không có dinh dưỡng; đất sét là nguyên liệu không tái tạo</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Hữu cơ tự nhiên: <b>than bùn, mùn cưa, trấu hun, xơ dừa</b>. Trơ cứng: <b>perlite, gốm</b>. Chọn giá thể theo <b>nhu cầu nước, độ thoáng của cây</b> và giá thành.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Trấu hun</b> thuộc nhóm hữu cơ tự nhiên dù đã đốt; <b>gốm</b> là giá thể trơ cứng dù làm từ đất. Giá thể trơ <b>không tự nuôi cây</b>, phải cấp dung dịch dinh dưỡng.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Người trồng thường <b>phối trộn</b> để bù khuyết điểm: ví dụ xơ dừa (giữ ẩm) + trấu hun (thoáng) + phân hữu cơ hoại mục (dinh dưỡng). Rau thuỷ canh dùng giá thể trơ để dễ khử trùng và kiểm soát dinh dưỡng.</div>
`,
      ex: [
        { q: 'Trồng hoa lan cần giá thể thoáng khí, bền, ít mầm bệnh. Nên chọn giá thể nào, vì sao? Cần lưu ý gì?',
          a: '<p>Chọn <b>gốm</b> (viên đất nung): xốp, thoáng, trung tính, bền, hạn chế sâu bệnh. Lưu ý giá thể giữ nước kém và không có dinh dưỡng nên phải <b>tưới thường xuyên và bón dung dịch dinh dưỡng</b>; có thể trộn thêm vỏ thông, xơ dừa để giữ ẩm.</p>' },
        { q: 'Vì sao xơ dừa mới tách ra cần ngâm, xả nhiều lần trước khi trồng cây?',
          a: '<p>Xơ dừa tươi chứa nhiều <b>tanin, lignin</b> và muối; không xử lí thì rễ khó hút nước, dinh dưỡng, cây còi cọc. Ngâm xả giúp loại chất chát, muối thừa.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Giá thể nào sau đây thuộc nhóm giá thể trơ cứng?', o: ['Perlite.', 'Than bùn.', 'Xơ dừa.', 'Mùn cưa.'], a: 0, why: 'Perlite làm từ đá, thuộc nhóm trơ cứng.' },
        { t: 'mc', lv: 1, q: 'Trấu hun được tạo ra bằng cách', o: ['ngâm vỏ trấu trong nước muối.', 'nghiền gạo lứt rồi sấy.', 'đốt vỏ trấu trong điều kiện thiếu khí.', 'trộn vỏ trấu với đá vôi.'], a: 2, why: 'Hun (đốt thiếu khí) vỏ trấu.' },
        { t: 'mc', lv: 2, q: 'Nhược điểm chính của giá thể gốm là', o: ['chứa nhiều mầm bệnh.', 'giữ nước kém, khô nhanh.', 'không tái sử dụng được.', 'làm đất bị nhiễm mặn.'], a: 1, why: 'Gốm xốp nhưng mất nước nhanh và nghèo dinh dưỡng.' },
        { t: 'mc', lv: 2, q: 'Than bùn được hình thành từ', o: ['đá bị nung chảy.', 'xác động vật biển hoá đá.', 'đất sét nung ở nhiệt độ cao.', 'xác thực vật phân giải trong điều kiện kị khí.'], a: 3, why: 'Than bùn là xác thực vật tích tụ, phân giải thiếu oxygen.' },
        { t: 'mc', lv: 3, q: 'Giữa mùa nắng nóng, giá thể trồng rau nào nên hạn chế dùng đơn lẻ vì dễ làm rễ nóng?', o: ['Trấu hun.', 'Xơ dừa đã xử lí.', 'Than bùn.', 'Mùn cưa.'], a: 0, why: 'Trấu hun màu đen, hấp thụ nhiệt mạnh.' },
        { t: 'tf', lv: 2, q: 'Xét giá thể trồng cây.', it: [
          ['Giá thể tốt phải vừa giữ ẩm vừa thoáng khí.', 1, 'Đúng.'],
          ['Giá thể gốm có thể tái sử dụng nhiều lần.', 1, 'Đúng.'],
          ['Than bùn rất giàu chất dinh dưỡng nên không cần bón thêm.', 0, 'Sai. Hàm lượng dinh dưỡng thấp.'],
          ['Perlite làm từ vỏ quả dừa.', 0, 'Sai. Perlite làm từ đá perlite nung.']
        ] }
      ]
    },
    {
      no: 6, title: 'Thực hành: Xác định độ chua và độ mặn của đất',
      aim: 'Học xong bài này em cần: lấy và chuẩn bị được mẫu đất; đo được độ chua (pH) và độ mặn (qua độ dẫn điện EC); đánh giá kết quả và đề xuất cách xử lí.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Muốn "khám bệnh" cho đất: <b>lấy mẫu đại diện → pha đất với dung dịch theo tỉ lệ → đo bằng máy → đối chiếu ngưỡng</b>. Số liệu cụ thể làm theo sách giáo khoa; dưới đây là nguyên lí và quy trình chung để ôn tập.</div>

<h3>I. Chuẩn bị</h3>
<ul>
<li><b>Mẫu đất</b> khô trong không khí, đã nhặt rễ, đá, nghiền nhỏ và rây.</li>
<li><b>Hoá chất</b>: nước cất; dung dịch KCl 1 M.</li>
<li><b>Dụng cụ</b>: cân kĩ thuật, bình tam giác hoặc cốc, ống đong, đũa khuấy hoặc máy lắc, <b>máy đo pH</b>, <b>máy đo độ dẫn điện EC</b> (có thể dùng giấy chỉ thị pH để ước lượng).</li>
</ul>

<h3>II. Quy trình</h3>
<figure class="fig"><svg viewBox="0 0 360 96" role="img" aria-label="Bốn bước thực hành: lấy mẫu đất, pha đất với dung dịch, lắc và để lắng, đo rồi đối chiếu ngưỡng">
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="2" y="18" width="74" height="56"/><rect x="96" y="18" width="74" height="56"/><rect x="190" y="18" width="74" height="56"/><rect x="284" y="18" width="74" height="56" fill="#ffd166"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="39" y="42">Lấy mẫu</text><text x="39" y="58">nhiều điểm</text><text x="133" y="42">Cân đất,</text><text x="133" y="58">thêm dịch</text><text x="227" y="42">Lắc,</text><text x="227" y="58">để lắng</text><text x="321" y="42">Đo, đối</text><text x="321" y="58">chiếu</text></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M76 46 H89"/><path d="M170 46 H183"/><path d="M264 46 H277"/></g>
<g fill="#9b1c40"><path d="M96 46 l-8 -5 v10 z"/><path d="M190 46 l-8 -5 v10 z"/><path d="M284 46 l-8 -5 v10 z"/></g>
</svg></figure>
<h4>1. Xác định độ chua</h4>
<ol>
<li>Cân hai phần đất bằng nhau (ví dụ 20 g) cho vào hai bình.</li>
<li>Bình 1 thêm <b>nước cất</b>, bình 2 thêm <b>KCl 1 M</b>, cùng tỉ lệ đất : dung dịch (thường 1 : 2,5).</li>
<li>Lắc hoặc khuấy khoảng 15 phút, để yên.</li>
<li>Nhúng điện cực máy đo pH, đọc giá trị ổn định: <b>pH<sub>H2O</sub></b> và <b>pH<sub>KCl</sub></b>.</li>
<li>Đối chiếu: pH &lt; 6,6 chua; 6,6 – 7,5 trung tính; &gt; 7,5 kiềm.</li>
</ol>
<h4>2. Xác định độ mặn</h4>
<ol>
<li>Cân đất, thêm nước cất theo tỉ lệ quy định (thường 1 : 5).</li>
<li>Lắc, để lắng hoặc lọc lấy phần dịch trong.</li>
<li>Đo <b>độ dẫn điện EC</b>: muối tan càng nhiều thì dung dịch dẫn điện càng tốt.</li>
<li>So với bảng phân cấp đúng cho <b>tỉ lệ pha đã dùng</b> để kết luận mức độ mặn.</li>
</ol>

<h3>III. Đánh giá và an toàn</h3>
<ul>
<li>Ghi kết quả: vị trí lấy mẫu, pH<sub>H2O</sub>, pH<sub>KCl</sub>, EC, kết luận, đề xuất cải tạo.</li>
<li><b>Rửa điện cực bằng nước cất</b> và thấm khô giữa hai lần đo; hiệu chuẩn máy bằng dung dịch đệm trước khi đo.</li>
<li>Đeo găng tay; thu gom dung dịch thải đúng nơi quy định.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Độ chua: đo <b>pH</b> trong nước và trong KCl. Độ mặn: đo <b>EC</b> của dịch chiết đất. Mẫu phải <b>đại diện</b>, tỉ lệ pha phải <b>đúng</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Lấy đất ở một điểm duy nhất, hoặc ngay chỗ mới bón phân, sẽ cho kết quả <b>sai lệch</b>. EC của dịch pha 1:5 <b>không</b> so trực tiếp với ngưỡng của dịch bão hoà.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>pH<sub>KCl</sub> thường <b>thấp hơn</b> pH<sub>H2O</sub>: K<sup>+</sup> đẩy H<sup>+</sup> và Al<sup>3+</sup> đang bám trên keo đất ra dung dịch, nên pH<sub>KCl</sub> phản ánh cả <b>độ chua tiềm tàng (trao đổi)</b>, còn pH<sub>H2O</sub> chủ yếu là <b>độ chua hoạt tính</b>.</div>
`,
      ex: [
        { q: 'Một nhóm đo cùng mẫu đất được pH trong nước là 5,8, trong KCl là 4,9. Giải thích sự chênh lệch và kết luận.',
          a: '<p>Đất <b>chua</b>. K<sup>+</sup> trong dung dịch KCl đẩy H<sup>+</sup>, Al<sup>3+</sup> trên keo đất ra dung dịch nên pH<sub>KCl</sub> thấp hơn: đất còn nhiều <b>độ chua tiềm tàng</b>, cần tính lượng vôi theo cả phần này.</p>' },
        { q: 'Nêu ba nguyên nhân có thể làm kết quả đo pH sai và cách khắc phục.',
          a: '<p>Máy chưa hiệu chuẩn (hiệu chuẩn bằng dung dịch đệm); điện cực còn dính mẫu trước (rửa nước cất, thấm khô); mẫu đất không đại diện hoặc pha sai tỉ lệ (lấy nhiều điểm trộn đều, cân đong đúng).</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Dụng cụ chính để xác định độ mặn của đất trong bài thực hành là', o: ['máy đo cường độ ánh sáng.', 'nhiệt kế đất.', 'máy đo độ dẫn điện (EC).', 'cân đồng hồ.'], a: 2, why: 'Độ mặn tỉ lệ với độ dẫn điện của dịch đất.' },
        { t: 'mc', lv: 1, q: 'Sau khi đo mẫu này, trước khi đo mẫu khác cần', o: ['rửa điện cực bằng nước cất và thấm khô.', 'lau điện cực bằng dầu.', 'nhúng điện cực vào dung dịch muối đặc.', 'để nguyên điện cực.'], a: 0, why: 'Tránh nhiễm chéo giữa các mẫu.' },
        { t: 'mc', lv: 2, q: 'Mẫu đất đo pH<sub>H2O</sub> = 5,0. Kết luận đúng là', o: ['đất kiềm.', 'đất trung tính.', 'đất mặn.', 'đất chua.'], a: 3, why: 'pH < 6,6 là đất chua.' },
        { t: 'mc', lv: 2, q: 'Cách lấy mẫu đất đại diện đúng là', o: ['lấy một cục đất ở góc ruộng.', 'lấy ở nhiều điểm trong ruộng, trộn đều, loại rễ, đá.', 'lấy ngay tại đống phân chuồng.', 'chỉ lấy lớp đá phía dưới.'], a: 1, why: 'Nhiều điểm trộn đều mới đại diện cho cả thửa.' },
        { t: 'mc', lv: 3, q: 'Dung dịch KCl cho pH thấp hơn nước cất vì', o: ['K<sup>+</sup> đẩy H<sup>+</sup>, Al<sup>3+</sup> trên keo đất ra dung dịch.', 'KCl là một acid mạnh.', 'Cl<sup>−</sup> làm bay hơi nước.', 'KCl làm tăng nồng độ OH<sup>−</sup>.'], a: 0, why: 'Trao đổi cation trên keo đất giải phóng ion gây chua.' },
        { t: 'tf', lv: 2, q: 'Xét bài thực hành.', it: [
          ['Muối hoà tan càng nhiều thì EC càng cao.', 1, 'Đúng.'],
          ['Cần dùng cùng một tỉ lệ đất : dung dịch cho các mẫu cần so sánh.', 1, 'Đúng.'],
          ['Giấy chỉ thị pH cho kết quả chính xác hơn máy đo đã hiệu chuẩn.', 0, 'Sai. Giấy chỉ thị chỉ ước lượng.'],
          ['Đất có pH 7,0 là đất chua.', 0, 'Sai. Từ 6,6 đến 7,5 là trung tính.']
        ] }
      ]
    }
  ]
});
