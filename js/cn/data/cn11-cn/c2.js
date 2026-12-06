/* Công nghệ 11 · Chăn nuôi · Chương 2 Công nghệ giống vật nuôi (Bài 3–6). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me); các bước trong hình lấy từ phần giải câu hỏi (vietjack.com). */
CN.chapter({
  book: 'cn11-cn', ch: 2, title: 'Công nghệ giống vật nuôi',
  lead: 'Giống vật nuôi và vai trò của giống; chọn lọc hàng loạt, chọn lọc cá thể; nhân giống thuần chủng, lai giống; cấy truyền phôi, thụ tinh ống nghiệm, xác định giới tính phôi, chỉ thị phân tử.',
  lessons: [
    {
      no: 3, title: 'Khái niệm, vai trò của giống trong chăn nuôi',
      aim: 'Học xong bài này em cần: nêu khái niệm giống vật nuôi, cách phân loại và điều kiện công nhận giống; phân tích vai trò của giống đối với năng suất và chất lượng sản phẩm chăn nuôi.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Cho hai con gà ăn như nhau, chuồng như nhau mà con đẻ gấp đôi số trứng: khác biệt nằm ở <b>giống</b>. Giống đặt ra <b>trần năng suất và chất lượng</b>, chăm sóc giúp đạt tới trần đó.</div>

<h3>I. Giống vật nuôi</h3>
<h4>1. Khái niệm</h4>
<p><b>Giống vật nuôi</b> là quần thể vật nuôi cùng loài, cùng nguồn gốc, có <b>ngoại hình và cấu trúc di truyền tương tự nhau</b>, được hình thành, củng cố và phát triển <b>do tác động của con người</b>; có số lượng đủ để nhân giống và di truyền được đặc điểm cho đời sau.</p>
<h4>2. Phân loại</h4>
<figure class="fig"><svg viewBox="0 0 360 152" role="img" aria-label="Phân loại giống vật nuôi theo nguồn gốc, mức độ hoàn thiện và mục đích khai thác">
<g stroke="#9b1c40" stroke-width="2" fill="none"><path d="M180 32 V42"/><path d="M61 52 V42 H299 V52"/><path d="M180 42 V52"/><path d="M61 80 V94"/><path d="M180 80 V94"/><path d="M299 80 V94"/></g>
<g fill="#ffd166" stroke="#2a0a14" stroke-width="2"><rect x="115" y="4" width="130" height="28"/></g>
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="6" y="52" width="110" height="28"/><rect x="125" y="52" width="110" height="28"/><rect x="244" y="52" width="110" height="28"/></g>
<g fill="#fff" stroke="#2a0a14" stroke-width="2"><rect x="6" y="94" width="110" height="54"/><rect x="125" y="94" width="110" height="54"/><rect x="244" y="94" width="110" height="54"/></g>
<g font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="180" y="23">Giống vật nuôi</text><text x="61" y="71">Nguồn gốc</text><text x="180" y="71">Hoàn thiện</text><text x="299" y="71">Mục đích</text></g>
<g font-size="11" font-weight="700" fill="#2a0a14" text-anchor="middle"><text x="61" y="116">giống nội</text><text x="61" y="134">giống nhập nội</text><text x="180" y="110">nguyên thuỷ</text><text x="180" y="125">quá độ</text><text x="180" y="140">gây thành</text><text x="299" y="116">chuyên dụng</text><text x="299" y="134">kiêm dụng</text></g>
</svg></figure>
<div class="tbl narrow"><table>
<thead><tr><th>Nhóm</th><th>Ý nghĩa</th></tr></thead>
<tbody>
<tr><td><b>Giống nguyên thuỷ</b></td><td>Hình thành lâu đời, ít được chọn lọc; thích nghi tốt nhưng năng suất thấp</td></tr>
<tr><td><b>Giống quá độ</b></td><td>Đã được con người cải tiến một phần, năng suất khá hơn giống nguyên thuỷ</td></tr>
<tr><td><b>Giống gây thành</b></td><td>Được tạo ra bằng lai tạo, chọn lọc công phu; năng suất cao theo hướng xác định, đòi hỏi điều kiện nuôi tốt</td></tr>
<tr><td><b>Giống chuyên dụng</b></td><td>Khai thác chủ yếu một hướng: bò Holstein Friesian (sữa), gà Leghorn (trứng)</td></tr>
<tr><td><b>Giống kiêm dụng</b></td><td>Khai thác nhiều hướng: gà Ri (thịt và trứng)</td></tr>
</tbody></table></div>
<h4>3. Điều kiện để công nhận một giống vật nuôi</h4>
<ul>
<li>Các vật nuôi trong giống có <b>chung nguồn gốc</b>.</li>
<li>Có <b>ngoại hình, năng suất giống nhau</b>.</li>
<li>Có <b>tính di truyền ổn định</b>.</li>
<li>Được <b>Hội đồng Giống Quốc gia công nhận</b>.</li>
</ul>

<h3>II. Vai trò của giống trong chăn nuôi</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Vai trò</th><th>Biểu hiện</th></tr></thead>
<tbody>
<tr><td><b>Quyết định năng suất</b></td><td>Cùng điều kiện nuôi, giống khác nhau cho năng suất khác nhau: gà Leghorn đẻ nhiều trứng hơn hẳn gà Ri</td></tr>
<tr><td><b>Quyết định chất lượng sản phẩm</b></td><td>Sữa trâu Murrah béo hơn sữa bò Holstein Friesian; thịt các giống bản địa thường được ưa chuộng vì thơm, chắc</td></tr>
<tr><td><b>Ảnh hưởng thích nghi, sử dụng thức ăn</b></td><td>Giống phù hợp ít bệnh, tốn ít thức ăn cho mỗi kg tăng khối lượng</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Giống = <b>cùng loài, cùng nguồn gốc, ngoại hình và di truyền tương tự, do con người tạo nên</b>. Phân loại theo <b>nguồn gốc, mức độ hoàn thiện, mục đích khai thác</b>. Giống quyết định <b>năng suất và chất lượng</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>“Giống nội” và “giống nguyên thuỷ” thuộc hai cách phân loại khác nhau (nguồn gốc / mức độ hoàn thiện). Đề hỏi căn cứ nào thì xếp theo căn cứ đó.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Năng suất = <b>kiểu gene</b> × <b>môi trường</b> (thức ăn, chuồng trại, chăm sóc, thú y). Giống cao sản đưa vào điều kiện kém có thể cho năng suất thấp hơn cả giống địa phương: nhập giống phải đi kèm <b>quy trình nuôi tương ứng</b>.</div>
`,
      ex: [
        { q: 'Vì sao một nhóm gà lông giống nhau của một hộ nuôi chưa được gọi là một giống?',
          a: '<p>Giống đòi hỏi chung nguồn gốc, ngoại hình và <b>năng suất</b> giống nhau, <b>di truyền ổn định</b> qua các đời, đủ số lượng và được <b>Hội đồng Giống Quốc gia công nhận</b>. Giống nhau màu lông chưa đủ.</p>' },
        { q: 'Giải thích câu: “giống quyết định năng suất, nhưng chưa đủ để đạt năng suất đó”.',
          a: '<p>Giống quy định tiềm năng tối đa. Muốn đạt được phải có thức ăn đủ chất, chuồng trại phù hợp, phòng bệnh và chăm sóc đúng; thiếu những điều kiện này tiềm năng không thể hiện ra.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Nội dung nào <b>không</b> phải điều kiện công nhận giống vật nuôi?', o: ['Có chung nguồn gốc.', 'Có ngoại hình, năng suất giống nhau.', 'Mỗi cá thể có đặc điểm di truyền hoàn toàn khác nhau.', 'Có tính di truyền ổn định.'], a: 2, why: 'Giống phải đồng đều và di truyền ổn định.' },
        { t: 'mc', lv: 1, q: 'Phân loại giống theo mức độ hoàn thiện gồm', o: ['giống nội và giống nhập nội.', 'giống nguyên thuỷ, giống quá độ, giống gây thành.', 'giống chuyên dụng và giống kiêm dụng.', 'giống đẻ trứng và giống đẻ con.'], a: 1, why: 'Ba mức: nguyên thuỷ, quá độ, gây thành.' },
        { t: 'mc', lv: 2, q: 'Một giống gà vừa được nuôi lấy thịt vừa lấy trứng thuộc nhóm', o: ['giống chuyên dụng.', 'giống nhập nội.', 'giống đang tuyệt chủng.', 'giống kiêm dụng.'], a: 3, why: 'Khai thác nhiều hướng sản phẩm: kiêm dụng.' },
        { t: 'mc', lv: 2, q: 'Cùng một chế độ nuôi, gà Leghorn đẻ nhiều trứng hơn gà Ri. Điều này chứng tỏ', o: ['giống quyết định năng suất chăn nuôi.', 'chuồng nuôi quyết định năng suất.', 'thức ăn không ảnh hưởng đến năng suất.', 'giống chỉ quyết định màu lông.'], a: 0, why: 'Điều kiện như nhau, khác biệt do giống.' },
        { t: 'mc', lv: 2, q: 'Giống bò chuyên dụng sữa là', o: ['bò Charolais.', 'bò Vàng Việt Nam.', 'bò Holstein Friesian.', 'bò Brahman.'], a: 2, why: 'Holstein Friesian (bò lang trắng đen) là giống chuyên sữa.' },
        { t: 'mc', lv: 3, q: 'Vì sao một giống cao sản nhập về đôi khi cho năng suất thấp hơn công bố?', o: ['Vì giống không ảnh hưởng đến năng suất.', 'Vì giống nhập nội không di truyền được cho đời sau.', 'Vì giống nội luôn cho năng suất cao hơn giống nhập.', 'Vì khí hậu, thức ăn, chăm sóc chưa đáp ứng yêu cầu của giống.'], a: 3, why: 'Tiềm năng giống chỉ thể hiện khi môi trường phù hợp.' },
        { t: 'tf', lv: 2, q: 'Xét giống vật nuôi.', it: [
          ['Giống vật nuôi được hình thành và phát triển do tác động của con người.', 1, 'Đúng.'],
          ['Giống quyết định cả năng suất lẫn chất lượng sản phẩm.', 1, 'Đúng.'],
          ['Nhóm vật nuôi chưa ổn định di truyền vẫn được công nhận là giống.', 0, 'Sai. Phải có tính di truyền ổn định.'],
          ['Giống kiêm dụng chỉ khai thác được một loại sản phẩm.', 0, 'Sai. Đó là giống chuyên dụng.']
        ] }
      ]
    },
    {
      no: 4, title: 'Chọn giống vật nuôi',
      aim: 'Học xong bài này em cần: nêu khái niệm, mục đích chọn giống; giải thích các chỉ tiêu chọn giống; so sánh được chọn lọc hàng loạt và chọn lọc cá thể.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Chọn giống là “giữ con tốt, loại con kém” có phương pháp: nhìn <b>ngoại hình, thể chất, sinh trưởng phát dục, khả năng sản xuất</b>, rồi chọn <b>cả đàn</b> (nhanh) hoặc <b>từng cá thể</b> (kĩ).</div>

<h3>I. Khái niệm</h3>
<p><b>Chọn giống vật nuôi</b> là lựa chọn và giữ lại làm giống những cá thể mang đặc tính tốt, phù hợp mục đích chăn nuôi. Mục đích: <b>duy trì và nâng cao</b> đặc điểm tốt của giống qua mỗi thế hệ. Ví dụ: với gà Ri, giữ gà trống lớn nhanh, to đẹp; gà mái chóng lớn, đẻ nhiều, ấp và nuôi con khéo.</p>

<h3>II. Các chỉ tiêu cơ bản để chọn giống</h3>
<div class="tbl"><table>
<thead><tr><th>Chỉ tiêu</th><th>Nội dung</th><th>Chọn con như thế nào</th></tr></thead>
<tbody>
<tr><td><b>Ngoại hình</b></td><td>Liên quan đến sức khoẻ, cấu tạo và khả năng sản xuất</td><td>Cân đối, mang đặc điểm của giống, không khuyết tật, lông da đẹp, mắt tinh nhanh</td></tr>
<tr><td><b>Thể chất</b></td><td>Sức khoẻ, kích thước, tốc độ sinh trưởng, hoạt động; do di truyền và điều kiện phát triển</td><td>Lớn nhanh, khoẻ mạnh, nhanh nhẹn</td></tr>
<tr><td><b>Sinh trưởng, phát dục</b></td><td><b>Sinh trưởng</b>: tích luỹ chất hữu cơ, tăng kích thước và khối lượng. <b>Phát dục</b>: hình thành và hoàn thiện chức năng cơ quan, bộ phận. Hai quá trình diễn ra <b>đồng thời, hỗ trợ nhau</b></td><td>Sinh trưởng, phát dục tốt, đúng độ tuổi của giống</td></tr>
<tr><td><b>Khả năng sản xuất</b></td><td>Năng suất sinh sản, cho thịt, trứng, sữa, sức kéo; phụ thuộc giống, chăm sóc, đặc điểm cá thể</td><td>Đạt năng suất cao so với giống</td></tr>
</tbody></table></div>

<h3>III. Một số phương pháp chọn giống</h3>
<h4>1. Chọn lọc hàng loạt</h4>
<p>Dựa vào <b>ngoại hình và khả năng sản xuất</b> của đàn để chọn ra những cá thể tốt nhất; dùng khi cần chọn <b>nhiều cá thể trong thời gian ngắn</b>, tiến hành ngay trong điều kiện sản xuất. Ưu điểm: <b>dễ làm, không đòi hỏi kĩ thuật cao, ít tốn kém</b>. Hạn chế: hiệu quả <b>không cao, không ổn định</b> vì chỉ căn cứ <b>kiểu hình</b>, chưa biết kiểu gene.</p>
<h4>2. Chọn lọc cá thể</h4>
<p>Chọn ra <b>một hay vài cá thể</b> (thường là đực giống) phù hợp mục tiêu, tiến hành tại <b>trung tâm giống</b> qua ba bước:</p>
<figure class="fig"><svg viewBox="0 0 360 100" role="img" aria-label="Ba bước chọn lọc cá thể: chọn lọc tổ tiên, chọn lọc bản thân, chọn lọc theo đời sau">
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="4" y="8" width="104" height="56"/><rect x="128" y="8" width="104" height="56"/><rect x="252" y="8" width="104" height="56" fill="#ffd166"/></g>
<g font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="56" y="27">1. Tổ tiên</text><text x="180" y="27">2. Bản thân</text><text x="304" y="27">3. Đời sau</text></g>
<g font-size="11" font-weight="700" fill="#2a0a14" text-anchor="middle"><text x="56" y="44">xem lí lịch</text><text x="56" y="60">bố mẹ, ông bà</text><text x="180" y="44">nuôi, đo chỉ</text><text x="180" y="60">tiêu cá thể</text><text x="304" y="44">đánh giá qua</text><text x="304" y="60">con của nó</text></g>
<g stroke="#9b1c40" stroke-width="2.5"><path d="M108 36 H119"/><path d="M232 36 H243"/></g>
<g fill="#9b1c40"><path d="M128 36 l-9 -5 v10 z"/><path d="M252 36 l-9 -5 v10 z"/></g>
<text x="180" y="90" font-size="11" font-weight="700" fill="#9b1c40" text-anchor="middle">đạt cả ba vòng mới giữ làm đực giống</text>
</svg></figure>
<p>Ưu điểm: <b>hiệu quả cao</b>, giống đồng đều, năng suất ổn định, sử dụng lâu dài. Hạn chế: <b>tốn thời gian</b>, đòi hỏi cơ sở vật chất và kĩ thuật cao.</p>
<div class="tbl narrow"><table>
<thead><tr><th>So sánh</th><th>Chọn lọc hàng loạt</th><th>Chọn lọc cá thể</th></tr></thead>
<tbody>
<tr><td><b>Căn cứ</b></td><td>Kiểu hình của chính cá thể</td><td>Tổ tiên, bản thân, đời sau</td></tr>
<tr><td><b>Số lượng chọn</b></td><td>Nhiều</td><td>Một hoặc vài con</td></tr>
<tr><td><b>Nơi tiến hành</b></td><td>Ngay trong sản xuất</td><td>Trung tâm giống</td></tr>
<tr><td><b>Độ chính xác</b></td><td>Thấp hơn</td><td>Cao</td></tr>
<tr><td><b>Thời gian, chi phí</b></td><td>Nhanh, rẻ</td><td>Lâu, tốn kém</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Bốn chỉ tiêu: <b>ngoại hình, thể chất, sinh trưởng phát dục, khả năng sản xuất</b>. Chọn lọc hàng loạt: <b>nhanh, rẻ, theo kiểu hình</b>. Chọn lọc cá thể: <b>tổ tiên → bản thân → đời sau</b>, chính xác nhưng lâu, tốn.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Sinh trưởng</b> là tăng khối lượng, kích thước; <b>phát dục</b> là biến đổi về chức năng (gà bắt đầu đẻ, lợn cái động dục lần đầu). Đừng đảo hai khái niệm.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Kiểm tra đời sau đặc biệt quan trọng với <b>đực giống</b>, vì một con đực (nhất là khi thụ tinh nhân tạo) có thể có rất nhiều con. Với tính trạng chỉ thể hiện ở con cái (sữa, trứng), con đực <b>chỉ đánh giá được qua đời sau</b> (hoặc chỉ thị phân tử).</div>
`,
      ex: [
        { q: 'Một hộ chọn lợn nái để làm giống ngay trong đàn đang nuôi. Nên dùng phương pháp nào, theo dõi những gì?',
          a: '<p><b>Chọn lọc hàng loạt</b>: chọn những con khoẻ, ngoại hình cân đối, đúng đặc điểm giống, vú đều và đủ, lớn nhanh; sau lứa đẻ đầu giữ con đẻ nhiều, nuôi con khéo, đàn con lớn đều.</p>' },
        { q: 'Vì sao đực giống dùng để lấy tinh thường phải được chọn lọc cá thể?',
          a: '<p>Một đực giống truyền gene cho rất nhiều con, chọn sai sẽ lan rộng. Chọn lọc cá thể xét cả tổ tiên, bản thân và đời sau nên đánh giá được giá trị di truyền chính xác hơn nhìn ngoại hình.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Sinh trưởng ở vật nuôi là quá trình', o: ['tích luỹ chất hữu cơ, làm tăng kích thước và khối lượng cơ thể.', 'hình thành và hoàn thiện chức năng của cơ quan.', 'thay lông theo mùa.', 'giảm dần khối lượng cơ thể.'], a: 0, why: 'Sinh trưởng là tăng về lượng.' },
        { t: 'mc', lv: 2, q: 'Gà mái đẻ quả trứng đầu tiên là biểu hiện của', o: ['sinh trưởng.', 'phát dục.', 'thoái hoá giống.', 'bệnh lí.'], a: 1, why: 'Cơ quan sinh sản hoàn thiện chức năng: phát dục.' },
        { t: 'mc', lv: 2, q: 'Tiêu chí “cơ thể cân đối, mang đặc điểm của giống, không dị tật, lông da đẹp” thuộc chỉ tiêu', o: ['khả năng sản xuất.', 'sinh trưởng.', 'phát dục.', 'ngoại hình.'], a: 3, why: 'Đó là đặc điểm quan sát bên ngoài.' },
        { t: 'mc', lv: 1, q: 'Ưu điểm của chọn lọc hàng loạt là', o: ['biết được kiểu gene của từng con.', 'hiệu quả chọn lọc rất cao và ổn định.', 'dễ làm, không đòi hỏi kĩ thuật cao, ít tốn kém.', 'bắt buộc làm tại trung tâm giống hiện đại.'], a: 2, why: 'Chọn theo kiểu hình ngay trong sản xuất.' },
        { t: 'mc', lv: 2, q: 'Trình tự các bước chọn lọc cá thể là', o: ['bản thân → tổ tiên → đời sau.', 'tổ tiên → bản thân → đời sau.', 'đời sau → bản thân → tổ tiên.', 'tổ tiên → đời sau → bản thân.'], a: 1, why: 'Xem lí lịch, đánh giá bản thân, rồi kiểm tra đời con.' },
        { t: 'mc', lv: 3, q: 'Trung tâm cần chọn một con bò đực để lấy tinh thụ tinh cho hàng nghìn bò cái hướng sữa. Cách chọn phù hợp nhất là', o: ['chọn hàng loạt ngoài đồng cỏ.', 'chọn ngẫu nhiên con to nhất đàn.', 'chọn lọc cá thể, có kiểm tra qua đời con.', 'không cần chọn vì đã thụ tinh nhân tạo.'], a: 2, why: 'Đực giống ảnh hưởng lớn, khả năng sữa của đực chỉ đánh giá được qua con gái.' },
        { t: 'tf', lv: 2, q: 'Xét chọn giống vật nuôi.', it: [
          ['Sinh trưởng và phát dục diễn ra đồng thời, hỗ trợ lẫn nhau.', 1, 'Đúng.'],
          ['Chọn lọc hàng loạt chủ yếu căn cứ vào kiểu hình.', 1, 'Đúng.'],
          ['Khả năng sản xuất không phụ thuộc chế độ nuôi dưỡng.', 0, 'Sai. Phụ thuộc giống, chăm sóc, nuôi dưỡng và cá thể.'],
          ['Chọn lọc cá thể tốn thời gian và đòi hỏi kĩ thuật cao.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 5, title: 'Nhân giống vật nuôi',
      aim: 'Học xong bài này em cần: nêu được nhân giống thuần chủng và mục đích; phân biệt lai kinh tế đơn giản, lai kinh tế phức tạp, lai cải tạo, lai xa; vận dụng vào ví dụ thực tế.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Muốn <b>giữ nguyên</b> giống: cho giao phối <b>cùng giống</b>. Muốn <b>gộp ưu điểm</b>: cho <b>lai khác giống</b>. Lai để lấy thịt, trứng, sữa thì con lai thường <b>không giữ làm giống</b>.</div>

<h3>I. Nhân giống thuần chủng</h3>
<p><b>Giống thuần chủng</b> có đặc tính di truyền đồng nhất và ổn định. <b>Nhân giống thuần chủng</b> là cho giao phối giữa con đực và con cái <b>cùng giống</b> để duy trì ổn định các tính trạng.</p>
<p>Mục đích:</p>
<ul>
<li><b>Bảo tồn</b> giống quý hiếm: lợn Ỉ, lợn cỏ, lợn Mẹo, gà Hồ, gà Tre, gà H’Mông.</li>
<li><b>Tăng số lượng</b> làm nguyên liệu lai: nhân lợn Móng Cái để có đàn nái nền phối với đực ngoại (chương trình “nạc hoá đàn lợn”).</li>
<li><b>Phát triển số lượng, củng cố đặc tính</b> của giống mới gây thành.</li>
</ul>

<h3>II. Lai giống</h3>
<p><b>Lai giống</b> là cho giao phối giữa đực và cái <b>khác giống</b> để đời sau mang vật chất di truyền của nhiều giống; mục đích: bổ sung tính trạng tốt và khai thác <b>ưu thế lai</b>.</p>
<div class="tbl"><table>
<thead><tr><th>Phương pháp</th><th>Cách làm</th><th>Con lai dùng để</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td><b>Lai kinh tế đơn giản</b></td><td>Lai giữa <b>2 giống</b></td><td>Nuôi <b>thương phẩm</b> (F<sub>1</sub>), không làm giống</td><td>Gà trống Lương Phượng × gà mái Ri; vịt trống Anh Đào × vịt mái cỏ; đực Yorkshire × nái Móng Cái</td></tr>
<tr><td><b>Lai kinh tế phức tạp</b></td><td>Lai giữa <b>3 giống trở lên</b></td><td>Tất cả con lai cuối nuôi thương phẩm</td><td>(Yorkshire × Móng Cái) → nái F<sub>1</sub> × đực Landrace → F<sub>2</sub> nuôi thịt</td></tr>
<tr><td><b>Lai cải tạo</b></td><td>Dùng giống <b>đi cải tạo</b> (cao sản) lai với giống <b>cần cải tạo</b> (địa phương nhỏ, năng suất thấp)</td><td>Tạo giống mới vừa năng suất cao vừa giữ ưu điểm giống địa phương</td><td>Cải tạo bò Vàng bằng bò Holstein Friesian, Red Sindhi hoặc Charolais tuỳ hướng sản xuất</td></tr>
<tr><td><b>Lai xa</b></td><td>Lai giữa hai <b>loài</b> khác nhau</td><td>Con lai ưu thế nhưng thường <b>bất thụ</b> (khác bộ nhiễm sắc thể)</td><td>Ngựa cái × lừa đực → <b>con la</b> khoẻ, chịu đựng tốt</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 164" role="img" aria-label="Sơ đồ lai kinh tế ba giống: đực Yorkshire lai nái Móng Cái tạo nái lai F1, nái F1 lai đực Landrace tạo con F2 nuôi thịt">
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M90 34 V48 H270 V34"/><path d="M115 48 V56"/><path d="M115 92 V108 H275 V92"/><path d="M180 108 V116"/></g>
<g fill="#9b1c40"><path d="M115 64 l-5 -9 h10 z"/><path d="M180 124 l-5 -9 h10 z"/></g>
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="36" y="6" width="108" height="28"/><rect x="216" y="6" width="108" height="28"/><rect x="60" y="64" width="110" height="28" fill="#fff"/><rect x="220" y="64" width="110" height="28"/><rect x="30" y="124" width="300" height="34" fill="#ffd166"/></g>
<g font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="90" y="25">♂ Yorkshire</text><text x="270" y="25">♀ Móng Cái</text><text x="115" y="83">♀ lai F1</text><text x="275" y="83">♂ Landrace</text><text x="180" y="146">F2: ½ Landrace + ¼ Y + ¼ Móng Cái</text></g>
</svg><figcaption>Lai kinh tế phức tạp: F<sub>2</sub> nuôi lấy thịt, không giữ làm giống.</figcaption></figure>

<div class="key"><b class="lbl">Ghi nhớ</b>Thuần chủng = <b>cùng giống</b> (bảo tồn, tăng số lượng, củng cố). Lai: <b>kinh tế</b> (thương phẩm), <b>cải tạo</b> (nâng giống địa phương), <b>xa</b> (khác loài, thường bất thụ).</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Giữ con lai F<sub>1</sub> thương phẩm làm giống là sai: đời sau <b>phân li</b>, không đồng đều, ưu thế lai giảm mạnh.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Tính tỉ lệ máu: mỗi đời con nhận <b>một nửa</b> từ bố, một nửa từ mẹ. Lai cải tạo bằng cách phối liên tiếp với đực ngoại: F<sub>1</sub> mang 50% máu ngoại, F<sub>2</sub> 75%, F<sub>3</sub> 87,5%. Tỉ lệ ngoại quá cao có thể làm giảm khả năng thích nghi, nên dừng ở mức phù hợp rồi tự giao cố định.</div>
`,
      ex: [
        { q: 'Lai đực Yorkshire (Y) với nái Móng Cái (MC) được F<sub>1</sub>, cho nái F<sub>1</sub> lai với đực Landrace (LR) được F<sub>2</sub>. Tính tỉ lệ máu mỗi giống trong F<sub>2</sub> và cho biết đây là phép lai gì.',
          a: '<p>F<sub>1</sub>: ½ Y + ½ MC. F<sub>2</sub> nhận ½ từ LR, ½ từ F<sub>1</sub> nên: <b>½ LR + ¼ Y + ¼ MC</b>. Đây là <b>lai kinh tế phức tạp</b> (3 giống), F<sub>2</sub> nuôi thương phẩm.</p>' },
        { q: 'Vì sao con la khoẻ nhưng không dùng làm giống được?',
          a: '<p>La là con lai xa giữa hai loài (ngựa và lừa) có bộ nhiễm sắc thể khác nhau; khi giảm phân các nhiễm sắc thể không bắt cặp bình thường nên không tạo được giao tử, con la thường bất thụ.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Nhân giống thuần chủng là cho giao phối giữa con đực và con cái', o: ['thuộc hai loài khác nhau.', 'cùng giống.', 'thuộc hai giống khác nhau.', 'đã được chuyển gene khác loài.'], a: 1, why: 'Cùng giống nên giữ ổn định đặc tính di truyền.' },
        { t: 'mc', lv: 1, q: 'Con lai trong lai kinh tế được dùng để', o: ['làm giống cho các đời sau.', 'bảo tồn nguồn gene quý.', 'nhân giống thuần chủng.', 'nuôi thương phẩm.'], a: 3, why: 'Tận dụng ưu thế lai ở đời con để lấy sản phẩm.' },
        { t: 'mc', lv: 2, q: 'Con la là kết quả của phép lai nào?', o: ['Lai xa giữa ngựa cái và lừa đực.', 'Lai kinh tế giữa hai giống ngựa.', 'Lai cải tạo giống lừa.', 'Nhân giống thuần chủng ngựa.'], a: 0, why: 'Ngựa và lừa là hai loài.' },
        { t: 'mc', lv: 2, q: 'Dùng đực giống bò ngoại tầm vóc lớn phối với bò Vàng để tăng khối lượng mà vẫn giữ khả năng chịu đựng của bò địa phương là', o: ['lai xa.', 'nhân giống thuần chủng.', 'lai cải tạo.', 'lai kinh tế phức tạp.'], a: 2, why: 'Dùng giống đi cải tạo để nâng giống địa phương.' },
        { t: 'mc', lv: 2, q: 'Mục đích của nhân giống thuần chủng là', o: ['tạo con lai thương phẩm có ưu thế lai cao.', 'bảo tồn, tăng số lượng và củng cố đặc tính của giống.', 'tạo ra con lai bất thụ.', 'làm thay đổi bộ nhiễm sắc thể của loài.'], a: 1, why: 'Thuần chủng giữ ổn định và nhân số lượng.' },
        { t: 'mc', lv: 3, q: 'Đực Yorkshire × nái Móng Cái → F<sub>1</sub>; nái F<sub>1</sub> × đực Landrace → F<sub>2</sub>. Tỉ lệ máu Móng Cái trong F<sub>2</sub> là', o: ['50%.', '75%.', '12,5%.', '25%.'], a: 3, why: 'F<sub>1</sub> có 50% Móng Cái; F<sub>2</sub> nhận một nửa từ F<sub>1</sub> nên còn 25%.' },
        { t: 'tf', lv: 2, q: 'Xét các phương pháp nhân giống.', it: [
          ['Lai kinh tế nhằm khai thác ưu thế lai ở đời con.', 1, 'Đúng.'],
          ['Lai kinh tế phức tạp có từ ba giống trở lên tham gia.', 1, 'Đúng.'],
          ['Con lai F<sub>1</sub> thương phẩm nên được giữ làm giống để duy trì ưu thế lai.', 0, 'Sai. Đời sau phân li, ưu thế lai giảm.'],
          ['Con lai xa thường không có khả năng sinh sản.', 1, 'Đúng. Do khác biệt bộ nhiễm sắc thể.']
        ] }
      ]
    },
    {
      no: 6, title: 'Ứng dụng công nghệ sinh học trong chọn và nhân giống vật nuôi',
      aim: 'Học xong bài này em cần: trình bày được công nghệ cấy truyền phôi, thụ tinh trong ống nghiệm, xác định giới tính phôi, chỉ thị phân tử và ý nghĩa của chúng.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Một bò cái xuất sắc tự đẻ chỉ được ít bê trong đời. Công nghệ sinh học cho phép “nhờ” <b>bò khác mang thai hộ</b>, tạo phôi <b>trong phòng thí nghiệm</b>, <b>biết trước giới tính</b> và <b>đọc DNA</b> để chọn sớm.</div>

<h3>I. Công nghệ cấy truyền phôi</h3>
<p><b>Cấy truyền phôi</b> là đưa phôi từ con cái này (cho phôi) vào tử cung con cái khác (nhận phôi) để mang thai và sinh con; thường kết hợp <b>gây rụng nhiều trứng</b> ở con cho phôi.</p>
<figure class="fig"><svg viewBox="0 0 360 150" role="img" aria-label="Cấy truyền phôi ở bò: bò cho phôi được gây rụng nhiều trứng, phối giống, thu phôi; bò nhận phôi được gây động dục đồng pha rồi cấy phôi, mang thai và đẻ">
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="4" y="8" width="108" height="44" fill="#ffd166"/><rect x="126" y="8" width="108" height="44"/><rect x="248" y="8" width="108" height="44"/><rect x="4" y="98" width="108" height="44"/><rect x="126" y="98" width="108" height="44"/><rect x="248" y="98" width="108" height="44"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="58" y="27">Bò cho phôi</text><text x="58" y="43">(cao sản)</text><text x="180" y="27">Gây rụng nhiều</text><text x="180" y="43">trứng, phối</text><text x="302" y="35">Thu phôi</text><text x="58" y="117">Bò nhận phôi</text><text x="58" y="133">(khoẻ mạnh)</text><text x="180" y="117">Gây động dục</text><text x="180" y="133">đồng pha</text><text x="302" y="117">Cấy phôi,</text><text x="302" y="133">mang thai, đẻ</text></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M112 30 H118"/><path d="M234 30 H240"/><path d="M112 120 H118"/><path d="M234 120 H240"/><path d="M302 52 V90"/><path d="M180 56 V94" stroke-dasharray="4 4"/></g>
<g fill="#9b1c40"><path d="M126 30 l-9 -5 v10 z"/><path d="M248 30 l-9 -5 v10 z"/><path d="M126 120 l-9 -5 v10 z"/><path d="M248 120 l-9 -5 v10 z"/><path d="M302 98 l-5 -9 h10 z"/></g>
<text x="188" y="79" font-size="11" font-weight="700" fill="#9b1c40">cùng chu kì</text>
</svg></figure>
<ol>
<li>Chọn bò cho phôi (giá trị giống vượt trội) và bò nhận phôi (khoẻ, sinh sản tốt).</li>
<li><b>Gây động dục đồng pha</b> cho cả hai.</li>
<li><b>Gây rụng nhiều trứng</b> ở bò cho phôi, rồi <b>phối giống/thụ tinh nhân tạo</b>.</li>
<li><b>Thu hoạch phôi</b> từ bò cho phôi.</li>
<li><b>Cấy phôi</b> vào bò nhận; bò nhận mang thai, đẻ con. Bò cho phôi trở lại chu kì sinh sản bình thường.</li>
</ol>
<p><b>Ý nghĩa</b>: khai thác tiềm năng di truyền của vật nuôi cao sản, bảo tồn giống quý; tăng năng suất sinh sản, nâng chất lượng đàn; thuận tiện vận chuyển, trao đổi giống (dạng phôi) giữa các địa phương, quốc gia.</p>

<h3>II. Thụ tinh trong ống nghiệm</h3>
<p>Là cho trứng và tinh trùng <b>thụ tinh bên ngoài cơ thể</b>. Các bước ở bò: <b>hút trứng</b> từ buồng trứng → <b>nuôi cho trứng chín</b> → <b>thụ tinh</b> trong phòng thí nghiệm → <b>nuôi hợp tử</b> đến giai đoạn phôi dâu, phôi nang (rồi cấy truyền hoặc trữ lạnh).</p>
<p><b>Ý nghĩa</b>: tạo ra <b>nhiều phôi</b>; phổ biến nhanh đặc tính tốt; <b>rút ngắn khoảng cách thế hệ</b>; là cơ sở cho cấy chuyển nhân (nhân bản) và chuyển gene.</p>

<h3>III. Xác định giới tính của phôi</h3>
<p>Là xác định sớm giới tính ngay ở giai đoạn phôi. Các bước: <b>lấy mẫu tế bào phôi → tách chiết DNA → khuếch đại DNA bằng PCR với mồi đặc hiệu → điện di sản phẩm PCR → đối chiếu để xác định giới tính</b>.</p>
<p><b>Ý nghĩa</b>: chỉ cấy phôi có giới tính đúng hướng sản xuất (bò thịt cần nhiều bê đực; bò sữa, bảo tồn giống cần nhiều bê cái), tăng hiệu quả cấy truyền phôi và hiệu quả kinh tế.</p>

<h3>IV. Chỉ thị phân tử trong chọn giống</h3>
<p><b>Chỉ thị phân tử</b> là đoạn DNA gắn với gene quy định một tính trạng, dùng để nhận ra cá thể mang gene mong muốn ngay từ sớm. Kĩ thuật xác định: <b>khuếch đại gene (PCR), giải trình tự gene, cắt bằng enzyme giới hạn</b>. Lợi ích: <b>rút ngắn thời gian, giảm chi phí và công lao động</b>; ở Việt Nam đã chọn tạo được các dòng lợn, gà, bò mang tính trạng mong muốn.</p>

<div class="key"><b class="lbl">Ghi nhớ</b><b>Cấy truyền phôi</b>: nhân nhanh con của vật nuôi tốt. <b>Thụ tinh ống nghiệm</b>: thụ tinh ngoài cơ thể. <b>Xác định giới tính phôi</b>: PCR, điện di. <b>Chỉ thị phân tử</b>: chọn bằng DNA, nhanh và đỡ tốn.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Bê sinh ra từ cấy truyền phôi mang gene của <b>bò cho phôi và đực phối</b>, không mang gene của bò nhận phôi.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Phân biệt: <b>thụ tinh nhân tạo</b> (bơm tinh vào đường sinh dục con cái, thụ tinh <i>trong</i> cơ thể) khác <b>thụ tinh trong ống nghiệm</b> (thụ tinh <i>ngoài</i> cơ thể) và khác <b>cấy truyền phôi</b> (chuyển phôi đã hình thành).</div>
`,
      ex: [
        { q: 'Vì sao cần gây động dục đồng pha trong cấy truyền phôi?',
          a: '<p>Để trạng thái sinh lí tử cung của bò nhận <b>phù hợp với tuổi phôi</b> lấy từ bò cho; nếu lệch pha, phôi khó làm tổ và chết.</p>' },
        { q: 'Một trại bò sữa muốn tăng nhanh số bê cái từ những bò mẹ tốt nhất. Đề xuất quy trình công nghệ.',
          a: '<p>Gây rụng nhiều trứng ở bò mẹ cao sản, phối bằng tinh đực giống tốt (hoặc thụ tinh ống nghiệm) → xác định giới tính phôi, chọn phôi cái → cấy truyền vào bò nhận đã đồng pha. Có thể trữ lạnh phôi dư.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Đưa phôi từ con cái này vào tử cung con cái khác để mang thai gọi là', o: ['thụ tinh nhân tạo.', 'nhân bản vô tính.', 'cấy truyền phôi.', 'chuyển gene.'], a: 2, why: 'Phôi được “truyền” sang con nhận.' },
        { t: 'mc', lv: 1, q: 'Thụ tinh trong ống nghiệm là', o: ['phối giống tự nhiên trong chuồng kín.', 'cho trứng và tinh trùng thụ tinh bên ngoài cơ thể.', 'bơm tinh trực tiếp vào tử cung con cái.', 'cấy phôi từ bò này sang bò khác.'], a: 1, why: 'Thụ tinh diễn ra trong điều kiện phòng thí nghiệm.' },
        { t: 'mc', lv: 3, q: 'Trong cấy truyền phôi, gây động dục đồng pha nhằm', o: ['ngăn bò cho phôi rụng trứng.', 'giúp bò nhận phôi không cần ăn thêm.', 'cho phôi tự phân chia ngoài cơ thể.', 'tạo trạng thái tử cung ở bò nhận phù hợp để phôi làm tổ.'], a: 3, why: 'Đồng pha giúp phôi được tiếp nhận.' },
        { t: 'mc', lv: 2, q: 'Trình tự xác định giới tính phôi là', o: ['lấy mẫu phôi → tách DNA → PCR → điện di → đối chiếu.', 'tách DNA → lấy mẫu phôi → điện di → PCR → đối chiếu.', 'điện di → PCR → tách DNA → lấy mẫu → đối chiếu.', 'PCR → lấy mẫu → đối chiếu → tách DNA → điện di.'], a: 0, why: 'Phải có mẫu, tách DNA rồi mới khuếch đại và điện di.' },
        { t: 'mc', lv: 2, q: 'Lợi ích chính của chỉ thị phân tử trong chọn giống là', o: ['thay thế hoàn toàn thức ăn.', 'làm vật nuôi không bao giờ bị bệnh.', 'rút ngắn thời gian, giảm chi phí và công lao động.', 'tạo con lai khác loài hữu thụ.'], a: 2, why: 'Nhận ra gene mong muốn ngay từ nhỏ.' },
        { t: 'mc', lv: 3, q: 'Một bò cái rất tốt mỗi năm chỉ đẻ một bê. Muốn thu nhiều bê mang gene của nó trong thời gian ngắn, nên', o: ['cho phối giống liên tục không nghỉ.', 'gây rụng nhiều trứng rồi cấy truyền phôi sang nhiều bò nhận.', 'chuyển sang chăn thả tự do.', 'chỉ tăng khẩu phần ăn.'], a: 1, why: 'Một đợt rụng nhiều trứng cho nhiều phôi, nhiều bò mang hộ.' },
        { t: 'tf', lv: 2, q: 'Xét công nghệ sinh học trong giống vật nuôi.', it: [
          ['Bê từ cấy truyền phôi mang gene của bò nhận phôi.', 0, 'Sai. Gene đến từ bò cho phôi và đực phối.'],
          ['Thụ tinh trong ống nghiệm giúp tạo ra nhiều phôi.', 1, 'Đúng.'],
          ['Chỉ thị phân tử giúp rút ngắn thời gian chọn giống.', 1, 'Đúng.'],
          ['Xác định giới tính phôi có thể dùng kĩ thuật PCR.', 1, 'Đúng.']
        ] }
      ]
    }
  ]
});
