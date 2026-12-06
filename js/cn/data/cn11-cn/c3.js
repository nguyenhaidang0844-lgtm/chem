/* Công nghệ 11 · Chăn nuôi · Chương 3 Công nghệ thức ăn chăn nuôi (Bài 7–10). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me); các bước trong hình lấy từ phần giải câu hỏi (vietjack.com).
   Bài 10 là bài thực hành, không tìm được tài liệu tóm tắt: soạn theo nguyên lí ủ chua, ủ men; đối chiếu SGK. */
CN.chapter({
  book: 'cn11-cn', ch: 3, title: 'Công nghệ thức ăn chăn nuôi',
  lead: 'Thành phần, vai trò của thức ăn; nhu cầu dinh dưỡng, tiêu chuẩn ăn, khẩu phần; sản xuất, chế biến và bảo quản thức ăn, kể cả công nghệ vi sinh, dây chuyền tự động và silo.',
  lessons: [
    {
      no: 7, title: 'Thức ăn và nhu cầu dinh dưỡng của vật nuôi',
      aim: 'Học xong bài này em cần: phân loại thức ăn chăn nuôi, nêu thành phần và vai trò; phân biệt nhu cầu dinh dưỡng, tiêu chuẩn ăn, khẩu phần ăn; nêu nguyên tắc lập khẩu phần.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Cho ăn đúng giống như giải ba câu: con vật <b>cần gì</b> (nhu cầu), cần <b>bao nhiêu chất mỗi ngày</b> (tiêu chuẩn ăn), và <b>cho ăn món nào, mấy kg</b> (khẩu phần).</div>

<h3>I. Thức ăn chăn nuôi</h3>
<h4>1. Khái niệm, phân loại</h4>
<p><b>Thức ăn chăn nuôi</b> là sản phẩm mà vật nuôi ăn, uống ở dạng tươi, sống hoặc đã qua chế biến.</p>
<div class="tbl narrow"><table>
<thead><tr><th>Loại</th><th>Đặc điểm</th></tr></thead>
<tbody>
<tr><td><b>Thức ăn hỗn hợp hoàn chỉnh</b></td><td>Đủ chất theo nhu cầu, cho ăn trực tiếp (kèm nước uống)</td></tr>
<tr><td><b>Thức ăn đậm đặc</b></td><td>Giàu protein, khoáng, vitamin; phải trộn thêm thức ăn giàu năng lượng theo tỉ lệ</td></tr>
<tr><td><b>Thức ăn bổ sung</b></td><td>Thêm chất còn thiếu: khoáng, vitamin, amino acid, enzyme, vi sinh vật có lợi</td></tr>
<tr><td><b>Thức ăn truyền thống</b></td><td>Sản phẩm, phụ phẩm trồng trọt, thuỷ sản, công nghiệp chế biến: thóc, ngô, cám, rau, rơm, bã đậu</td></tr>
</tbody></table></div>
<h4>2. Thành phần dinh dưỡng và vai trò</h4>
<p>Thức ăn gồm <b>nước</b> và <b>chất khô</b>; chất khô gồm chất <b>vô cơ</b> (khoáng) và chất <b>hữu cơ</b> (protein, lipid, carbohydrate, vitamin).</p>
<figure class="fig"><svg viewBox="0 0 360 150" role="img" aria-label="Sơ đồ thành phần thức ăn: nước và chất khô; chất khô gồm chất vô cơ là khoáng và chất hữu cơ là protein, lipid, carbohydrate, vitamin">
<g stroke="#9b1c40" stroke-width="2" fill="none"><path d="M180 32 V40 H70 V50"/><path d="M180 40 H250 V50"/><path d="M250 78 V86 H170 V96"/><path d="M250 86 H310 V96"/></g>
<g fill="#ffd166" stroke="#2a0a14" stroke-width="2"><rect x="110" y="4" width="140" height="28"/></g>
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="20" y="50" width="100" height="28"/><rect x="200" y="50" width="100" height="28"/></g>
<g fill="#fff" stroke="#2a0a14" stroke-width="2"><rect x="90" y="96" width="160" height="48"/><rect x="262" y="96" width="94" height="48"/></g>
<g font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="180" y="23">Thức ăn</text><text x="70" y="69">Nước</text><text x="250" y="69">Chất khô</text></g>
<g font-size="11" font-weight="700" fill="#2a0a14" text-anchor="middle"><text x="170" y="115">Hữu cơ: protein, lipid,</text><text x="170" y="132">carbohydrate, vitamin</text><text x="309" y="115">Vô cơ:</text><text x="309" y="132">khoáng</text></g>
</svg></figure>
<div class="tbl narrow"><table>
<thead><tr><th>Chất</th><th>Vai trò chính</th></tr></thead>
<tbody>
<tr><td><b>Nước</b></td><td>Dung môi, vận chuyển chất, điều hoà thân nhiệt</td></tr>
<tr><td><b>Protein</b></td><td>Tạo mô, enzyme, hormone và sản phẩm (thịt, trứng, sữa)</td></tr>
<tr><td><b>Carbohydrate</b></td><td>Nguồn <b>năng lượng chủ yếu</b></td></tr>
<tr><td><b>Lipid</b></td><td>Dự trữ năng lượng; giúp hấp thụ vitamin A, D, E, K</td></tr>
<tr><td><b>Khoáng</b></td><td>Cấu tạo xương, mô; tham gia hoạt động sinh lí; thành phần của enzyme</td></tr>
<tr><td><b>Vitamin</b></td><td>Điều hoà trao đổi chất</td></tr>
</tbody></table></div>

<h3>II. Nhu cầu dinh dưỡng</h3>
<p>Là <b>lượng các chất dinh dưỡng</b> vật nuôi cần để <b>duy trì sự sống</b> (nhu cầu duy trì) và <b>tạo sản phẩm</b> (nhu cầu sản xuất). Phụ thuộc <b>loài, giống, giai đoạn phát triển, khả năng sản xuất</b>; là căn cứ để lập tiêu chuẩn ăn và khẩu phần.</p>

<h3>III. Tiêu chuẩn ăn</h3>
<p>Là <b>mức ăn quy định</b> cho một vật nuôi <b>trong một ngày đêm</b> để đáp ứng nhu cầu dinh dưỡng, xác định bằng thí nghiệm theo loài, tuổi, khối lượng, trạng thái sinh lí, khả năng sản xuất.</p>
<div class="tbl narrow"><table>
<thead><tr><th>Chỉ số</th><th>Đơn vị thường dùng</th></tr></thead>
<tbody>
<tr><td><b>Năng lượng</b> (từ carbohydrate, lipid, protein)</td><td>kcal hoặc J</td></tr>
<tr><td><b>Protein</b></td><td>% protein thô trong vật chất khô, hoặc g protein tiêu hoá/kg thức ăn</td></tr>
<tr><td><b>Khoáng đa lượng</b> (Ca, P, Mg, Na, Cl...)</td><td>g/con/ngày</td></tr>
<tr><td><b>Khoáng vi lượng</b> (Fe, Cu, Co, Mn, Zn...)</td><td>mg/con/ngày</td></tr>
<tr><td><b>Vitamin</b></td><td>mg hoặc µg trên mỗi kg thức ăn</td></tr>
</tbody></table></div>
<p>Ngoài ra cần chú ý <b>chất xơ</b> và <b>amino acid thiết yếu</b>.</p>

<h3>IV. Khẩu phần ăn</h3>
<p><b>Khẩu phần ăn</b> là tiêu chuẩn ăn được <b>cụ thể hoá bằng các loại thức ăn</b> với khối lượng hoặc tỉ lệ xác định. Ví dụ mỗi lợn nái hậu bị:</p>
<div class="tbl narrow"><table>
<thead><tr><th>Tiêu chuẩn ăn / ngày</th><th>Khẩu phần ăn / ngày</th></tr></thead>
<tbody>
<tr><td>Năng lượng 7 000 kcal; protein 308 g; Ca 16 g; P 11 g; NaCl 11 g</td><td>Rau lang 5 kg; cám loại 2 1,5 kg; ngô 0,45 kg; bột cá 0,1 kg; khô dầu lạc 0,2 kg; bổ sung khoáng, muối</td></tr>
</tbody></table></div>
<p><b>Nguyên tắc</b>: <b>tính khoa học</b> (đủ tiêu chuẩn, vừa sức ăn, ngon miệng, tiêu hoá tốt) và <b>tính kinh tế</b> (tận dụng nguyên liệu sẵn có, giá hợp lí). <b>Phối trộn</b> nhiều nguyên liệu tạo thức ăn hỗn hợp giúp vật nuôi tăng trưởng tốt, giảm chi phí, tăng lợi nhuận.</p>

<div class="key"><b class="lbl">Ghi nhớ</b><b>Nhu cầu</b> → <b>tiêu chuẩn ăn</b> (lượng chất/ngày) → <b>khẩu phần</b> (món gì, bao nhiêu kg). Nguyên tắc lập khẩu phần: <b>khoa học và kinh tế</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>“Cho mỗi con 7 000 kcal, 308 g protein” là <b>tiêu chuẩn ăn</b>; “cho 5 kg rau lang, 1,5 kg cám” là <b>khẩu phần ăn</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b><b>Phương pháp hình vuông Pearson</b>: trộn ngô (8,5% protein) với thức ăn đậm đặc (42% protein) để được 16% protein: phần ngô = 42 − 16 = 26; phần đậm đặc = 16 − 8,5 = 7,5. Tỉ lệ ngô ≈ 26/33,5 ≈ <b>77,6%</b>, đậm đặc ≈ <b>22,4%</b>.</div>
`,
      ex: [
        { q: 'Phối trộn cám (12% protein) và bột cá (60% protein) để được hỗn hợp 18% protein. Tính khối lượng mỗi loại để có 80 kg hỗn hợp.',
          a: '<p>Hình vuông Pearson: phần cám = 60 − 18 = 42; phần bột cá = 18 − 12 = 6; tổng 48 phần. Cám = 80 × 42/48 = <b>70 kg</b>; bột cá = <b>10 kg</b>. Kiểm tra: (70×12 + 10×60)/80 = 18%.</p>' },
        { q: 'Vì sao cùng một giống lợn, khẩu phần của nái nuôi con khác khẩu phần của lợn thịt?',
          a: '<p>Nhu cầu dinh dưỡng phụ thuộc giai đoạn và hướng sản xuất: nái nuôi con cần thêm nhiều năng lượng, protein, Ca, P để tiết sữa; lợn thịt cần cho tăng khối lượng. Tiêu chuẩn ăn khác nên khẩu phần khác.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Trong thức ăn chăn nuôi, chất nào là nguồn cung cấp năng lượng chủ yếu cho vật nuôi?', o: ['Vitamin.', 'Chất khoáng.', 'Carbohydrate.', 'Nước.'], a: 2, why: 'Carbohydrate là nguồn năng lượng chính.' },
        { t: 'mc', lv: 1, q: 'Thức ăn giàu protein, khoáng, vitamin, phải trộn thêm thức ăn giàu năng lượng trước khi cho ăn là', o: ['thức ăn hỗn hợp hoàn chỉnh.', 'thức ăn truyền thống.', 'thức ăn thô xanh.', 'thức ăn đậm đặc.'], a: 3, why: 'Đậm đặc cần pha trộn với nguyên liệu năng lượng.' },
        { t: 'mc', lv: 2, q: 'Chỉ tiêu nào thường tính bằng mg/con/ngày trong tiêu chuẩn ăn?', o: ['Khoáng vi lượng như Fe, Zn, Cu.', 'Năng lượng.', 'Khoáng đa lượng như Ca, P.', 'Lượng nước uống.'], a: 0, why: 'Vi lượng cần rất ít nên tính bằng mg.' },
        { t: 'mc', lv: 2, q: 'Phát biểu nào mô tả đúng khẩu phần ăn?', o: ['Lượng nước vật nuôi uống mỗi giờ.', 'Tiêu chuẩn ăn được cụ thể hoá bằng các loại thức ăn với khối lượng hoặc tỉ lệ xác định.', 'Khối lượng cơ thể vật nuôi tăng thêm mỗi ngày.', 'Tổng số bữa ăn trong một năm.'], a: 1, why: 'Khẩu phần là thức ăn cụ thể đáp ứng tiêu chuẩn ăn.' },
        { t: 'mc', lv: 3, q: 'Trộn ngô (9% protein) với thức ăn đậm đặc (41% protein) để được hỗn hợp 17% protein. Tỉ lệ khối lượng ngô : đậm đặc là', o: ['1 : 3.', '1 : 1.', '3 : 1.', '4 : 1.'], a: 2, why: 'Ngô: 41 − 17 = 24; đậm đặc: 17 − 9 = 8; tỉ lệ 24 : 8 = 3 : 1.' },
        { t: 'mc', lv: 2, q: 'Nhu cầu dinh dưỡng của vật nuôi <b>không</b> phụ thuộc trực tiếp vào yếu tố nào?', o: ['Giai đoạn sinh trưởng.', 'Khả năng sản xuất.', 'Loài, giống.', 'Tên gọi của trang trại.'], a: 3, why: 'Nhu cầu phụ thuộc loài, giống, giai đoạn, sức sản xuất.' },
        { t: 'tf', lv: 2, q: 'Xét thức ăn và dinh dưỡng vật nuôi.', it: [
          ['Chất khô của thức ăn gồm chất hữu cơ và chất vô cơ.', 1, 'Đúng.'],
          ['Nhu cầu dinh dưỡng gồm nhu cầu duy trì và nhu cầu sản xuất.', 1, 'Đúng.'],
          ['Vitamin là nguồn cung cấp năng lượng chính.', 0, 'Sai. Vitamin điều hoà trao đổi chất.'],
          ['Lập khẩu phần chỉ cần đủ chất, không cần quan tâm giá thành.', 0, 'Sai. Phải bảo đảm cả tính khoa học và tính kinh tế.']
        ] }
      ]
    },
    {
      no: 8, title: 'Sản xuất và chế biến thức ăn chăn nuôi',
      aim: 'Học xong bài này em cần: mô tả quy trình sản xuất thức ăn truyền thống, thức ăn hỗn hợp dạng bột và dạng viên; nêu các phương pháp chế biến vật lí, hoá học, vi sinh và ứng dụng công nghệ cao.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Chế biến để thức ăn <b>dễ ăn, dễ tiêu, an toàn, giàu chất hơn</b>: cắt, nghiền, nấu (vật lí); đường hoá, kiềm hoá (hoá học); ủ chua, ủ men (vi sinh).</div>

<h3>I. Phương pháp sản xuất thức ăn chăn nuôi</h3>
<h4>1. Thức ăn truyền thống</h4>
<p>Lấy từ sản phẩm, phụ phẩm <b>trồng trọt, thuỷ sản, công nghiệp chế biến</b>; dùng trực tiếp hoặc phơi khô, nghiền nhỏ cho phù hợp vật nuôi.</p>
<h4>2. Thức ăn hỗn hợp hoàn chỉnh (dạng bột, dạng viên)</h4>
<figure class="fig"><svg viewBox="0 0 360 200" role="img" aria-label="Quy trình sản xuất thức ăn hỗn hợp: chọn nguyên liệu, làm sạch sấy nghiền, phối trộn; dạng bột đóng bao ngay, dạng viên thêm làm ẩm gia nhiệt ép viên rồi hạ nhiệt làm khô mới đóng bao">
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M64 44 V48"/><path d="M64 94 V98"/><path d="M124 125 H148 V25 H164"/><path d="M148 125 H164"/><path d="M264 144 V148"/></g>
<g fill="#9b1c40"><path d="M64 56 l-5 -9 h10 z"/><path d="M64 106 l-5 -9 h10 z"/><path d="M172 25 l-9 -5 v10 z"/><path d="M172 125 l-9 -5 v10 z"/><path d="M264 156 l-5 -9 h10 z"/></g>
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="4" y="6" width="120" height="38"/><rect x="4" y="56" width="120" height="38"/><rect x="4" y="106" width="120" height="38"/><rect x="172" y="6" width="184" height="38" fill="#ffd166"/><rect x="172" y="106" width="184" height="38"/><rect x="172" y="156" width="184" height="38" fill="#ffd166"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="64" y="22">1. Chọn</text><text x="64" y="37">nguyên liệu</text><text x="64" y="72">2. Làm sạch,</text><text x="64" y="87">sấy, nghiền</text><text x="64" y="122">3. Phối trộn</text><text x="64" y="137">đúng tỉ lệ</text><text x="264" y="22">Đóng bao, bảo quản</text><text x="264" y="37">→ dạng BỘT</text><text x="264" y="122">Làm ẩm, gia nhiệt,</text><text x="264" y="137">ép viên</text><text x="264" y="172">Hạ nhiệt, làm khô,</text><text x="264" y="187">đóng bao → dạng VIÊN</text></g>
</svg></figure>

<h3>II. Phương pháp chế biến thức ăn</h3>
<div class="tbl"><table>
<thead><tr><th>Nhóm</th><th>Phương pháp</th><th>Nội dung, tác dụng</th></tr></thead>
<tbody>
<tr><td rowspan="3"><b>Vật lí</b></td><td>Cắt ngắn</td><td>Cỏ, phụ phẩm cắt ngắn cho từng loài: trâu, bò, ngựa khoảng 3–5 cm; cừu 1,5–2 cm</td></tr>
<tr><td>Nấu chín</td><td>Khử chất độc, tăng tỉ lệ tiêu hoá protein</td></tr>
<tr><td>Nghiền nhỏ</td><td>Hạt, nguyên liệu thô nghiền theo cỡ phù hợp loài, tuổi: tiêu hoá tốt hơn</td></tr>
<tr><td rowspan="2"><b>Hoá học</b></td><td>Đường hoá</td><td>Thuỷ phân <b>tinh bột thành đường</b> dễ tiêu</td></tr>
<tr><td>Xử lí kiềm</td><td>Làm mềm, phá một phần liên kết của <b>chất xơ</b> trong rơm, phụ phẩm: dễ tiêu hơn</td></tr>
<tr><td><b>Vi sinh vật</b></td><td>Ủ chua, ủ men</td><td>Tăng giá trị dinh dưỡng, hiệu quả sử dụng; ủ chua phải <b>nén chặt, che kín</b>, giữ được lâu</td></tr>
</tbody></table></div>
<p>Ví dụ ủ chua <b>lá sắn</b> cho bò: thu gom, kiểm tra lá tươi → cắt nhỏ, phơi héo → trộn muối (0,3–0,5%) và cám gạo → ủ kín → đánh giá chất lượng rồi cho ăn.</p>

<h3>III. Ứng dụng công nghệ cao trong chế biến</h3>
<h4>1. Công nghệ vi sinh</h4>
<p>Dùng chủng vi sinh vật phát triển trên nguyên liệu <b>giàu tinh bột, nghèo protein</b> để tạo <b>protein vi sinh</b>: chọn nguyên liệu → nghiền nhỏ → trộn chế phẩm vi sinh vật → ủ → thu sản phẩm, đánh giá chất lượng.</p>
<h4>2. Dây chuyền tự động</h4>
<p>Nghiền nguyên liệu → cân, phối trộn tự động theo công thức → ép viên → sấy khô (khử trùng) → đóng bao. Ưu điểm: tỉ lệ chính xác, năng suất cao, ít lao động, viên đồng đều.</p>

<div class="key"><b class="lbl">Ghi nhớ</b>Bột: <b>chọn → sạch, sấy, nghiền → trộn → đóng bao</b>. Viên: thêm <b>làm ẩm, gia nhiệt, ép viên</b> và <b>hạ nhiệt, làm khô</b>. Ba nhóm chế biến: <b>vật lí, hoá học, vi sinh vật</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Đường hoá</b> tác động lên <b>tinh bột</b>, <b>xử lí kiềm</b> tác động lên <b>chất xơ</b>. Đề hay tráo hai đối tượng này.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Lá và củ sắn tươi chứa chất sinh ra <b>HCN</b> độc; phơi héo, ủ chua, nấu chín làm giảm đáng kể. Đậu tương sống chứa chất <b>ức chế enzyme tiêu hoá protein</b> (trypsin), nên phải rang, nấu hoặc ép đùn trước khi cho ăn.</div>
`,
      ex: [
        { q: 'Nhà có nhiều thân cây ngô sau thu hoạch. Đề xuất cách chế biến để dùng cho bò vào mùa đông và giải thích.',
          a: '<p><b>Ủ chua</b>: cắt ngắn, để héo vừa, trộn thêm muối, cám hoặc rỉ mật, nén chặt trong hố/túi, che kín. Vi khuẩn lactic lên men tạo môi trường chua ức chế vi sinh vật gây thối, giữ được lâu, bò ăn ngon.</p>' },
        { q: 'So sánh thức ăn hỗn hợp dạng viên với dạng bột.',
          a: '<p>Dạng viên thêm công đoạn ép (gia nhiệt) rồi làm khô: ít rơi vãi, bụi; vật nuôi không chọn lựa từng thành phần; một phần vi sinh vật gây hại bị tiêu diệt; nhưng tốn năng lượng, giá cao hơn và một số vitamin có thể giảm do nhiệt. Dạng bột rẻ, dễ làm nhưng dễ bụi, rơi vãi, hút ẩm.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Phương pháp nào là phương pháp vật lí trong chế biến thức ăn?', o: ['Đường hoá tinh bột.', 'Ủ chua.', 'Nghiền nhỏ.', 'Xử lí rơm bằng kiềm.'], a: 2, why: 'Nghiền chỉ thay đổi kích thước.' },
        { t: 'mc', lv: 2, q: 'Xử lí kiềm đối với rơm rạ chủ yếu nhằm', o: ['làm chất xơ dễ tiêu hoá hơn.', 'biến protein thành tinh bột.', 'tiêu diệt toàn bộ vitamin.', 'giảm lượng nước trong rơm xuống 0%.'], a: 0, why: 'Kiềm tác động lên chất xơ.' },
        { t: 'mc', lv: 2, q: 'So với thức ăn dạng bột, quy trình sản xuất thức ăn hỗn hợp dạng viên có thêm bước', o: ['lựa chọn nguyên liệu.', 'phối trộn nguyên liệu.', 'đóng bao sản phẩm.', 'làm ẩm, gia nhiệt, ép viên rồi hạ nhiệt, làm khô.'], a: 3, why: 'Hai bước thêm của dạng viên.' },
        { t: 'mc', lv: 1, q: 'Khi ủ chua thức ăn xanh, yêu cầu quan trọng là', o: ['để hở cho thoáng khí.', 'nén chặt và che kín.', 'phơi khô giòn trước khi ủ.', 'ngâm ngập nước.'], a: 1, why: 'Lên men lactic cần kị khí.' },
        { t: 'mc', lv: 3, q: 'Mục đích chính của ứng dụng công nghệ vi sinh với nguyên liệu giàu tinh bột, nghèo protein là', o: ['tạo thức ăn giàu protein hơn.', 'tạo thức ăn chỉ còn chất khoáng.', 'làm thức ăn không còn năng lượng.', 'tăng độ cứng của thức ăn.'], a: 0, why: 'Sinh khối vi sinh vật giàu protein.' },
        { t: 'mc', lv: 2, q: 'Nấu chín hạt đậu tương trước khi cho lợn ăn chủ yếu nhằm', o: ['làm mất hết protein.', 'tăng độ ẩm để bảo quản lâu hơn.', 'khử chất có hại, tăng tỉ lệ tiêu hoá protein.', 'giảm kích thước hạt.'], a: 2, why: 'Nhiệt phá chất ức chế tiêu hoá.' },
        { t: 'tf', lv: 2, q: 'Xét sản xuất và chế biến thức ăn.', it: [
          ['Đường hoá là thuỷ phân tinh bột thành đường dễ tiêu.', 1, 'Đúng.'],
          ['Dây chuyền tự động có thể cân, trộn nguyên liệu theo công thức định sẵn.', 1, 'Đúng.'],
          ['Cắt ngắn cỏ cho trâu bò khoảng 3–5 cm là phương pháp hoá học.', 0, 'Sai. Đó là phương pháp vật lí.'],
          ['Quy trình dạng viên ép viên trước rồi mới nghiền nguyên liệu.', 0, 'Sai. Nghiền, trộn xong mới ép viên.']
        ] }
      ]
    },
    {
      no: 9, title: 'Bảo quản thức ăn chăn nuôi',
      aim: 'Học xong bài này em cần: nêu khái niệm, ý nghĩa của bảo quản thức ăn; trình bày bảo quản trong kho, làm khô, dùng chất bảo quản sinh học và silo.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Thức ăn hỏng vì <b>ẩm, nóng, oxi hoá, vi sinh vật, sâu mọt, chuột</b>. Bảo quản là chặn từng “thủ phạm”: kho khô thoáng, phơi sấy, chất bảo quản sinh học, silo kín.</div>

<h3>I. Khái niệm, ý nghĩa</h3>
<p>Bảo quản thức ăn chăn nuôi là <b>ngăn chặn hoặc làm chậm</b> sự giảm chất lượng, hư hỏng trong một thời gian nhất định: hạn chế <b>oxi hoá lipid</b>, ức chế <b>vi khuẩn, nấm men, nấm mốc</b>, hạn chế <b>sâu, mọt, gặm nhấm</b>.</p>

<h3>II. Phương pháp bảo quản</h3>
<h4>1. Bảo quản trong kho</h4>
<ul>
<li>Kho <b>mát, thoáng</b>, chống chuột, kiến, gián; thuận tiện cơ giới hoá nhập xuất; <b>khử trùng</b> trước khi chứa.</li>
<li><b>Đổ rời</b>: sàn lót bạt chống ẩm; đổ từ trong ra ngoài đến độ cao thích hợp; bố trí ống thông hơi.</li>
<li><b>Đóng bao</b>: bao bền, an toàn, chống ẩm; xếp <b>trên kệ</b>, không sát tường, <b>không lẫn bao cũ với bao mới</b>.</li>
</ul>
<h4>2. Làm khô</h4>
<p>Khi nước trong thức ăn chỉ còn khoảng <b>10–15%</b>, hoạt động của <b>enzyme</b> trong tế bào thực vật và của <b>vi sinh vật</b> bị kìm hãm. Cách làm: phơi hoặc sấy. Ưu điểm: dễ làm, ít tốn kém, thuận lợi cất trữ.</p>
<h4>3. Công nghệ cao</h4>
<div class="tbl narrow"><table>
<thead><tr><th>Biện pháp</th><th>Nội dung</th></tr></thead>
<tbody>
<tr><td><b>Chất bảo quản nguồn gốc sinh học</b></td><td>Enzyme <b>cellulase, hemicellulase, xylanase, amylase</b> hỗ trợ lên men khi ủ chua; <b>bacteriocin, nisin</b> kháng khuẩn mạnh, ức chế vi khuẩn, nấm gây hại</td></tr>
<tr><td><b>Silo</b></td><td>Chứa lượng lớn thức ăn <b>không đóng bao</b> (hạt ngũ cốc, thức ăn ủ chua), sức chứa có thể trên <b>1 000 tấn</b>; nhập xuất tự động; ngăn động vật, vi sinh vật; tiết kiệm diện tích, công lao động. Hạn chế: <b>đầu tư cao</b></td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 158" role="img" aria-label="Bảo quản hạt trong silo: làm sạch và sấy khô hạt, nạp vào silo kín, theo dõi nhiệt độ và độ ẩm, thông gió, xuất kho tự động">
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="4" y="52" width="92" height="42"/><rect x="264" y="104" width="92" height="42" fill="#ffd166"/></g>
<path d="M150 20 L180 6 L210 20 V128 L190 148 H170 L150 128 Z" fill="#fff" stroke="#2a0a14" stroke-width="2.5"/>
<path d="M153 54 H207 V127 L189 145 H171 L153 127 Z" fill="#ffd166"/>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M96 66 H120 V14 H139"/><path d="M190 148 H255 V125 H256"/></g>
<g fill="#9b1c40"><path d="M148 14 l-9 -5 v10 z"/><path d="M264 125 l-9 -5 v10 z"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="50" y="69">Làm sạch,</text><text x="50" y="85">sấy khô</text><text x="310" y="121">Xuất kho</text><text x="310" y="137">tự động</text><text x="180" y="42">SILO</text></g>
<g font-size="11" font-weight="700" fill="#9b1c40"><text x="218" y="60">theo dõi</text><text x="218" y="75">nhiệt, ẩm;</text><text x="218" y="90">thông gió</text></g>
</svg></figure>

<div class="key"><b class="lbl">Ghi nhớ</b>Làm khô: nước còn <b>10–15%</b>. Kho: <b>mát, thoáng, khử trùng, kê kệ, không lẫn bao cũ mới</b>. Silo: <b>lớn, tự động, kín</b>, nhưng <b>đắt</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Thức ăn mốc <b>phơi lại cho khô vẫn không an toàn</b>: độc tố nấm mốc (như aflatoxin) không mất đi khi phơi.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Giải thích theo ba yếu tố của vi sinh vật: <b>nước</b> (làm khô), <b>oxygen</b> (silo kín, ủ chua), <b>pH</b> (ủ chua tạo môi trường acid). Chọn biện pháp nghĩa là cắt ít nhất một trong các điều kiện sống đó.</div>
`,
      ex: [
        { q: 'Một hộ xếp bao cám trực tiếp trên nền, sát tường, bao mới đặt ngoài. Chỉ ra lỗi và cách sửa.',
          a: '<p>Sát nền, sát tường: bao hút ẩm, dễ mốc, chuột làm tổ → kê trên kệ, cách tường. Bao mới đặt ngoài khiến bao cũ nằm lâu, quá hạn → không trộn lẫn, <b>dùng bao cũ trước</b>. Kho cần khử trùng, thoáng mát.</p>' },
        { q: 'Vì sao làm khô giúp thức ăn giữ được lâu?',
          a: '<p>Nước còn 10–15% thì enzyme của tế bào thực vật và vi sinh vật gần như ngừng hoạt động vì thiếu nước, nên quá trình phân huỷ, lên mốc bị kìm hãm.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Phương pháp làm khô bảo quản thức ăn dựa trên việc giảm hàm lượng nước còn khoảng', o: ['40–50%.', '10–15%.', '70–80%.', '25–30%.'], a: 1, why: 'Ở mức này enzyme và vi sinh vật bị kìm hãm.' },
        { t: 'mc', lv: 1, q: 'Thao tác nào <b>sai</b> khi bảo quản thức ăn đóng bao trong kho?', o: ['Xếp bao trên kệ.', 'Chọn bao bì bền, chống ẩm.', 'Không kê bao sát tường.', 'Trộn lẫn bao cũ và bao mới cho dễ lấy.'], a: 3, why: 'Trộn lẫn làm bao cũ tồn lâu, dễ hỏng.' },
        { t: 'mc', lv: 2, q: 'Ưu điểm của silo so với kho đóng bao thông thường là', o: ['chi phí đầu tư rất thấp.', 'không cần kiểm soát nhiệt, ẩm.', 'chứa lượng lớn, nhập xuất tự động, tiết kiệm diện tích và công lao động.', 'chỉ dùng được cho rau tươi.'], a: 2, why: 'Silo sức chứa lớn, tự động.' },
        { t: 'mc', lv: 2, q: 'Chất nào là hợp chất sinh học kháng khuẩn dùng trong bảo quản thức ăn?', o: ['Nisin.', 'Cát khô.', 'Xi măng.', 'Dầu máy.'], a: 0, why: 'Nisin là bacteriocin kháng khuẩn.' },
        { t: 'mc', lv: 3, q: 'Enzyme cellulase, xylanase được bổ sung khi ủ chua để', o: ['diệt toàn bộ vi khuẩn lactic.', 'hỗ trợ lên men, phân giải một phần chất xơ trong cây thức ăn.', 'làm tăng lượng cát.', 'giảm nhiệt độ hố ủ xuống 0 °C.'], a: 1, why: 'Phân giải xơ tạo đường cho vi khuẩn lên men.' },
        { t: 'mc', lv: 2, q: 'Kho bảo quản thức ăn trước khi sử dụng cần', o: ['đóng kín hoàn toàn, không bao giờ thông gió.', 'tưới ẩm nền kho.', 'để chung với phân bón hoá học.', 'được khử trùng, mát, thoáng, chống chuột và côn trùng.'], a: 3, why: 'Yêu cầu của kho bảo quản.' },
        { t: 'tf', lv: 2, q: 'Xét bảo quản thức ăn chăn nuôi.', it: [
          ['Bảo quản giúp hạn chế oxi hoá lipid và sự phát triển của nấm mốc.', 1, 'Đúng.'],
          ['Silo thích hợp bảo quản hạt ngũ cốc với số lượng lớn.', 1, 'Đúng.'],
          ['Thức ăn mốc chỉ cần phơi nắng lại là cho vật nuôi ăn an toàn.', 0, 'Sai. Độc tố nấm mốc vẫn còn.'],
          ['Nhược điểm của silo là chi phí đầu tư cao.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 10, title: 'Thực hành: Chế biến, bảo quản thức ăn cho vật nuôi',
      aim: 'Học xong bài này em cần: thực hiện được ủ chua thức ăn thô xanh và ủ men thức ăn giàu tinh bột đúng quy trình; đánh giá được chất lượng sản phẩm; bảo đảm an toàn, vệ sinh.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Hai công thức “bếp” của người chăn nuôi: <b>ủ chua</b> (cỏ, thân ngô, lá sắn: kị khí, vi khuẩn lactic) và <b>ủ men</b> (cám, bột ngô, sắn: nấm men làm thơm, dễ tiêu).</div>

<h3>I. Ủ chua thức ăn thô xanh</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Chuẩn bị</th><th>Ghi chú</th></tr></thead>
<tbody>
<tr><td>Nguyên liệu: thân lá ngô, cỏ voi, lá sắn tươi, sạch</td><td>Không dùng lá úng, mốc, lẫn đất</td></tr>
<tr><td>Phụ gia: muối ăn, cám gạo hoặc rỉ mật</td><td>Bổ sung đường cho vi khuẩn lactic</td></tr>
<tr><td>Dụng cụ: dao hoặc máy băm, túi nylon dày hoặc thùng, hố ủ, cân</td><td>Đeo găng tay, cẩn thận lưỡi băm</td></tr>
</tbody></table></div>
<ol>
<li><b>Cắt ngắn</b> nguyên liệu (khoảng 3–5 cm), <b>phơi héo</b> cho bớt nước (lá sắn phơi héo còn giúp giảm độc chất).</li>
<li><b>Trộn đều</b> với muối (khoảng 0,3–0,5% khối lượng) và cám hoặc rỉ mật.</li>
<li><b>Cho vào túi/hố từng lớp, nén thật chặt</b> để đuổi không khí.</li>
<li><b>Buộc kín, che đậy</b>, ghi ngày ủ, để nơi râm, tránh chuột cắn rách.</li>
<li>Sau khoảng <b>3 tuần</b> mở kiểm tra; lấy đủ dùng mỗi lần rồi đậy kín lại.</li>
</ol>

<h3>II. Ủ men thức ăn giàu tinh bột</h3>
<ol>
<li>Cân bột ngô, cám, sắn khô nghiền theo công thức.</li>
<li>Trộn <b>chế phẩm men</b> đúng liều hướng dẫn trên bao bì, trộn đều khi khô.</li>
<li>Thêm nước sạch đến khi <b>ẩm vừa</b> (nắm chặt thấy dính, không chảy thành dòng).</li>
<li>Cho vào thùng, bao; <b>đậy kín tương đối</b>, để nơi sạch, ấm.</li>
<li>Sau khoảng <b>1–2 ngày</b> có mùi thơm thì cho ăn, không để quá lâu bị chua, mốc.</li>
</ol>

<h3>III. Đánh giá chất lượng sản phẩm</h3>
<div class="tbl"><table>
<thead><tr><th>Chỉ tiêu</th><th>Ủ chua đạt</th><th>Ủ men đạt</th><th>Phải bỏ khi</th></tr></thead>
<tbody>
<tr><td><b>Màu</b></td><td>Vàng xanh, vàng nâu nhạt</td><td>Gần màu nguyên liệu</td><td>Đen, có đốm mốc xanh, đen</td></tr>
<tr><td><b>Mùi</b></td><td>Chua nhẹ, thơm</td><td>Thơm mùi men, hơi chua ngọt</td><td>Thối, khét, mùi mốc</td></tr>
<tr><td><b>Trạng thái</b></td><td>Mềm, không nhớt</td><td>Tơi, ấm</td><td>Nhớt, vón cục mốc</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Ủ chua: <b>cắt ngắn, héo, trộn muối cám, nén chặt, bịt kín, chờ khoảng 3 tuần</b>. Sản phẩm tốt: <b>vàng xanh, chua thơm, không mốc</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Nén lỏng hoặc túi thủng làm <b>không khí lọt vào</b>: nấm mốc và vi khuẩn thối phát triển, mẻ ủ hỏng.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Giải thích vì sao ủ chua giữ được lâu: vi khuẩn lactic dùng đường lên men kị khí tạo <b>lactic acid</b>, pH hạ xuống thấp ức chế vi khuẩn gây thối; khi pH đủ thấp, chính vi khuẩn lactic cũng chậm lại nên khối ủ ổn định.</div>
`,
      ex: [
        { q: 'Mẻ ủ chua của nhóm em có mùi thối, bề mặt nhiều mốc đen. Nêu hai nguyên nhân và cách khắc phục.',
          a: '<p>Nguyên nhân: nén không chặt hoặc túi hở (còn nhiều không khí); nguyên liệu quá ướt, bẩn; thiếu đường cho lên men. Khắc phục: phơi héo trước, trộn thêm cám/rỉ mật, nén chặt từng lớp, buộc kín, chống chuột; mẻ hỏng phải bỏ.</p>' },
        { q: 'Vì sao khi ủ men không nên cho quá nhiều nước?',
          a: '<p>Quá ướt thì thiếu không khí cho nấm men nhân lên ban đầu, vi khuẩn gây chua thối dễ chiếm ưu thế, khối thức ăn nhão, khó bảo quản.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bước nào giúp đuổi không khí khỏi khối ủ chua?', o: ['Phơi nguyên liệu thật khô giòn.', 'Rải mỏng trên sân.', 'Nén chặt từng lớp rồi buộc kín.', 'Đảo trộn hằng ngày.'], a: 2, why: 'Kị khí cần thiết cho lên men lactic.' },
        { t: 'mc', lv: 1, q: 'Sản phẩm ủ chua đạt yêu cầu thường có', o: ['màu vàng xanh, mùi chua thơm nhẹ, không mốc.', 'màu đen, mùi thối.', 'nhiều mốc xanh trên bề mặt.', 'nhớt, mùi khai nồng.'], a: 0, why: 'Dấu hiệu lên men lactic tốt.' },
        { t: 'mc', lv: 2, q: 'Bổ sung cám gạo hoặc rỉ mật khi ủ chua nhằm', o: ['làm khối ủ thoáng khí.', 'cung cấp đường, tinh bột cho vi khuẩn lactic.', 'tiêu diệt vi khuẩn lactic.', 'tăng lượng nước.'], a: 1, why: 'Vi khuẩn lactic cần nguồn đường.' },
        { t: 'mc', lv: 2, q: 'Phơi héo lá sắn trước khi ủ có tác dụng', o: ['làm tăng chất độc.', 'làm mất toàn bộ protein.', 'giúp không khí dễ lọt vào.', 'giảm nước thừa và giảm độc chất.'], a: 3, why: 'Héo làm giảm ẩm và độc tố.' },
        { t: 'mc', lv: 3, q: 'Sau 3 tuần, một túi ủ có đốm mốc xanh ở góc bị rách. Cách xử lí hợp lí nhất là', o: ['trộn đều phần mốc vào cả túi.', 'cho vật nuôi ăn ngay trước khi hỏng thêm.', 'phơi cả túi rồi ủ lại với muối.', 'loại bỏ phần mốc và phần hư xung quanh; nếu mốc lan rộng thì bỏ cả mẻ.'], a: 3, why: 'Độc tố nấm mốc nguy hiểm, không được trộn lẫn.' },
        { t: 'tf', lv: 2, q: 'Xét quy trình thực hành chế biến thức ăn.', it: [
          ['Cắt ngắn nguyên liệu giúp nén chặt dễ hơn.', 1, 'Đúng.'],
          ['Ủ chua cần giữ khối ủ kín trong suốt quá trình.', 1, 'Đúng.'],
          ['Lấy thức ăn ủ xong có thể để miệng túi mở nhiều ngày.', 0, 'Sai. Phải đậy kín lại ngay.'],
          ['Ủ men thức ăn tinh bột nên để càng lâu càng tốt.', 0, 'Sai. Để quá lâu sẽ chua quá, mốc.']
        ] }
      ]
    }
  ]
});
