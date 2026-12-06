/* Công nghệ 11 · Chăn nuôi · Chương 6 Bảo vệ môi trường trong chăn nuôi (Bài 21–22) và Tổng ôn. Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). Phần “Mở rộng cho HSG” (khí nhà kính, các giai đoạn sinh khí, tỉ lệ C/N khi ủ)
   bổ sung từ kiến thức chung, không phải nội dung SGK. */
CN.chapter({
  book: 'cn11-cn', ch: 6, title: 'Bảo vệ môi trường trong chăn nuôi',
  lead: 'Vì sao chăn nuôi gây ô nhiễm; biện pháp bảo vệ môi trường; xử lí chất thải bằng biogas, ủ phân, đốt, lọc khí và công nghệ sinh học; tổng ôn cả sách.',
  lessons: [
    {
      no: 21, title: 'Sự cần thiết phải bảo vệ môi trường trong chăn nuôi',
      aim: 'Học xong bài này em cần: chỉ ra nguyên nhân gây ô nhiễm trong chăn nuôi; phân tích hậu quả; đề xuất biện pháp bảo vệ môi trường.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Chất thải để bừa sẽ quay lại hại chính đàn vật nuôi và người: <b>nước, không khí, đất bẩn → mầm bệnh → dịch</b>. Giữ môi trường là giữ luôn hiệu quả chăn nuôi.</div>

<h3>I. Nguyên nhân gây ô nhiễm môi trường</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Nguồn</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td><b>Chất thải của vật nuôi</b></td><td>Phân, nước tiểu, nước rửa chuồng</td></tr>
<tr><td><b>Chất thải trong chăm sóc</b></td><td>Thức ăn thừa, rơi vãi; chất độn lót chuồng; bao bì</td></tr>
<tr><td><b>Chất thải thú y</b></td><td>Kim tiêm, lọ thuốc, bông băng đã dùng</td></tr>
<tr><td><b>Xác vật nuôi</b></td><td>Vật nuôi chết, nhất là chết do bệnh</td></tr>
</tbody></table></div>

<h3>II. Hậu quả</h3>
<ul>
<li><b>Ô nhiễm nguồn nước</b>: chất hữu cơ, vi sinh vật gây bệnh, kim loại nặng.</li>
<li><b>Ô nhiễm không khí</b>: mùi hôi, bụi, khí độc như NH<sub>3</sub>, H<sub>2</sub>S.</li>
<li><b>Ô nhiễm đất</b>: kim loại nặng tích tụ, hại sinh vật đất.</li>
<li><b>Dịch bệnh</b> phát sinh, lây lan; <b>năng suất, hiệu quả chăn nuôi giảm</b>; ảnh hưởng sức khoẻ cộng đồng.</li>
</ul>
<figure class="fig"><svg viewBox="0 0 360 152" role="img" aria-label="Chất thải chăn nuôi không xử lí làm ô nhiễm nguồn nước, không khí và đất, từ đó gây bệnh cho người, vật nuôi và giảm hiệu quả">
<g stroke="#2a0a14" stroke-width="2"><rect x="4" y="40" width="106" height="72" fill="#ffd166"/><rect x="142" y="6" width="90" height="36" fill="#ffe6ee"/><rect x="142" y="58" width="90" height="36" fill="#ffe6ee"/><rect x="142" y="110" width="90" height="36" fill="#ffe6ee"/><rect x="258" y="40" width="98" height="72" fill="#fff"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="57" y="56">Chất thải:</text><text x="57" y="72">phân, nước tiểu</text><text x="57" y="88">thức ăn thừa</text><text x="57" y="104">xác, đồ thú y</text><text x="187" y="28">Nguồn nước</text><text x="187" y="80">Không khí</text><text x="187" y="132">Đất</text><text x="307" y="62">Người, vật nuôi</text><text x="307" y="78">mắc bệnh;</text><text x="307" y="94">giảm hiệu quả</text></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M110 76 H126 V24 H133"/><path d="M110 76 H133"/><path d="M110 76 H126 V128 H133"/><path d="M232 24 H246 V76"/><path d="M232 76 H249"/><path d="M232 128 H246 V76"/></g>
<g fill="#9b1c40"><path d="M142 24 l-9 -5 v10 z"/><path d="M142 76 l-9 -5 v10 z"/><path d="M142 128 l-9 -5 v10 z"/><path d="M258 76 l-9 -5 v10 z"/></g>
</svg></figure>

<h3>III. Biện pháp bảo vệ môi trường</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Nhóm biện pháp</th><th>Việc làm</th></tr></thead>
<tbody>
<tr><td><b>Quy hoạch</b></td><td>Khu chăn nuôi xa khu dân cư, đường giao thông; có tường rào</td></tr>
<tr><td><b>Chuồng trại</b></td><td>Cách xa nhà ở; khu xử lí chất thải tách khỏi chuồng; mật độ nuôi phù hợp</td></tr>
<tr><td><b>Xử lí chất thải</b></td><td>Thu gom, phân loại, xử lí bằng công nghệ tiên tiến</td></tr>
<tr><td><b>Vệ sinh</b></td><td>Vệ sinh, tiêu độc, khử trùng định kì</td></tr>
<tr><td><b>Đổi phương thức</b></td><td>Chăn nuôi hữu cơ, công nghệ cao, đệm lót sinh học</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Nguồn: <b>chất thải, chất thải thú y, xác vật nuôi</b>. Hại: <b>nước, khí, đất, dịch bệnh, giảm hiệu quả</b>. Chống: <b>quy hoạch, chuồng trại, xử lí, vệ sinh, đổi phương thức</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Không chỉ phân mới gây ô nhiễm: <b>kim tiêm, lọ thuốc, bao bì</b> cũng phải thu gom, xử lí riêng, không vứt chung rác sinh hoạt.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Chăn nuôi phát thải <b>CH<sub>4</sub></b> (lên men dạ cỏ, phân phân huỷ kị khí) và <b>N<sub>2</sub>O</b> (từ phân); hai khí này làm nóng khí hậu mạnh hơn CO<sub>2</sub> hàng chục đến hàng trăm lần. Nước thải giàu N, P gây <b>phú dưỡng</b>: tảo nở hoa rồi phân huỷ làm cạn oxygen.</div>
`,
      ex: [
        { q: 'Một trại lợn xả nước rửa chuồng thẳng ra mương. Dự đoán hậu quả và đề xuất cách khắc phục.',
          a: '<p>Mương ô nhiễm hữu cơ, vi sinh vật gây bệnh, bốc mùi, phú dưỡng, dịch lây sang trại và dân quanh vùng. Khắc phục: tách phân rắn đem ủ, dẫn nước thải vào bể biogas rồi hồ sinh học, định kì khử trùng, không xả khi chưa xử lí.</p>' },
        { q: 'Vì sao xác vật nuôi chết do dịch không được vứt xuống kênh, bãi rác?',
          a: '<p>Mầm bệnh theo nước, ruồi, chó mèo lây đi rất xa, gây ổ dịch mới và hại sức khoẻ người. Phải báo thú y, tiêu huỷ đúng quy định (đốt hoặc chôn sâu, rắc vôi) và khử trùng nơi nuôi.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Nguồn gây ô nhiễm môi trường trong chăn nuôi là', o: ['ánh sáng tự nhiên trong chuồng.', 'chất thải và xác vật nuôi không được xử lí.', 'nước sạch cho vật nuôi uống.', 'cây xanh trồng quanh chuồng.'], a: 1, why: 'Chất thải, xác vật nuôi chứa chất hữu cơ và mầm bệnh.' },
        { t: 'mc', lv: 1, q: 'Chất thải nào sau đây thuộc chất thải thú y?', o: ['Phân lợn.', 'Thức ăn thừa.', 'Rơm lót chuồng.', 'Kim tiêm, lọ thuốc đã dùng.'], a: 3, why: 'Phát sinh khi phòng, trị bệnh.' },
        { t: 'mc', lv: 2, q: 'Cặp khí gây mùi hôi, độc thường phát sinh từ phân và nước tiểu là', o: ['O<sub>2</sub> và N<sub>2</sub>.', 'He và Ar.', 'NH<sub>3</sub> và H<sub>2</sub>S.', 'H<sub>2</sub> và O<sub>3</sub>.'], a: 2, why: 'Phân huỷ protein, urea sinh NH<sub>3</sub>, H<sub>2</sub>S.' },
        { t: 'mc', lv: 2, q: 'Cách quy hoạch giúp giảm tác động của trại đến người dân là', o: ['đặt trại xa khu dân cư, đường giao thông, có tường rào.', 'đặt trại giữa khu dân cư cho tiện bán.', 'đặt hố phân cạnh giếng nước.', 'nuôi mật độ càng cao càng tốt.'], a: 0, why: 'Cách li giảm mùi, dịch.' },
        { t: 'mc', lv: 2, q: 'Kim loại nặng trong chất thải chăn nuôi nguy hiểm vì', o: ['làm đất tơi xốp hơn.', 'tích tụ trong đất, nước, hại sinh vật và đi vào chuỗi thức ăn.', 'bay hơi hết ngay sau khi thải.', 'làm tăng oxygen trong nước.'], a: 1, why: 'Không phân huỷ, tích luỹ sinh học.' },
        { t: 'mc', lv: 3, q: 'Nước thải chăn nuôi chưa xử lí chảy vào ao; vài tuần sau ao xanh đặc tảo, cá chết lúc sáng sớm. Nguyên nhân hợp lí nhất là', o: ['nước ao quá sạch.', 'cá lớn quá nhanh.', 'thừa N, P gây phú dưỡng làm cạn oxygen.', 'ao nhận nhiều ánh sáng nên thừa oxygen.'], a: 2, why: 'Tảo hô hấp ban đêm và xác tảo phân huỷ tiêu thụ oxygen.' },
        { t: 'tf', lv: 2, q: 'Xét vấn đề môi trường trong chăn nuôi.', it: [
          ['Chất thải chăn nuôi chưa xử lí có thể chứa mầm bệnh.', 1, 'Đúng.'],
          ['Giữ môi trường tốt giúp đàn vật nuôi ít bệnh hơn.', 1, 'Đúng.'],
          ['Khu xử lí chất thải nên đặt ngay trong chuồng nuôi.', 0, 'Sai. Phải tách khỏi chuồng.'],
          ['Chăn nuôi hữu cơ, dùng đệm lót sinh học có thể góp phần giảm ô nhiễm.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 22, title: 'Xử lí chất thải chăn nuôi',
      aim: 'Học xong bài này em cần: trình bày các biện pháp xử lí chất thải chăn nuôi; nêu ứng dụng công nghệ sinh học trong giảm phát sinh và xử lí chất thải; chọn biện pháp hợp tình huống.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Chất thải là tài nguyên đặt sai chỗ: vào <b>bể biogas</b> thành khí đun, vào <b>đống ủ</b> thành phân bón. Việc của người nuôi là chọn đúng “cửa” cho từng loại.</div>

<h3>I. Một số biện pháp xử lí chất thải</h3>
<div class="tbl"><table>
<thead><tr><th>Biện pháp</th><th>Cách làm</th><th>Được gì</th><th>Lưu ý</th></tr></thead>
<tbody>
<tr><td><b>Bể biogas và hồ sinh học</b></td><td>Phân, nước thải vào bể kín, vi sinh vật <b>phân huỷ kị khí</b>; nước sau bể vào hồ sinh học</td><td><b>Khí sinh học</b> để đun, phát điện; diệt bớt mầm bệnh; bã, nước làm phân, tưới</td><td>Hợp chuồng dùng nhiều nước rửa, tắm</td></tr>
<tr><td><b>Ủ phân compost</b></td><td>Trộn phân với chất độn chuồng, ủ</td><td><b>Phân hữu cơ</b>; nhiệt đống ủ diệt mầm bệnh</td><td>Cần thời gian, che mưa</td></tr>
<tr><td><b>Xử lí nhiệt (đốt)</b></td><td>Đốt chất thải rắn, xác vật nuôi trong lò</td><td>Giảm thể tích, <b>diệt cả bào tử</b>, tận dụng nhiệt</td><td>Tốn năng lượng, phải xử lí khói</td></tr>
<tr><td><b>Lọc khí</b></td><td>Không khí chuồng kín đi qua hệ thống lọc trước khi xả</td><td>Giảm bụi, NH<sub>3</sub>, mùi</td><td>Công nghệ tách khí chi phí cao</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 162" role="img" aria-label="Sơ đồ biogas: phân và nước thải từ chuồng vào bể biogas kị khí; tạo khí sinh học để đun và phát điện; bã làm phân bón; nước vào hồ sinh học xử lí tiếp rồi mới thải">
<g stroke="#2a0a14" stroke-width="2"><rect x="4" y="62" width="80" height="40" fill="#ffe6ee"/><rect x="112" y="56" width="100" height="52" fill="#ffd166"/><rect x="96" y="4" width="132" height="30" fill="#fff"/><rect x="236" y="40" width="120" height="34" fill="#fff"/><rect x="236" y="90" width="120" height="34" fill="#ffe6ee"/><rect x="236" y="136" width="120" height="24" fill="#fff"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="44" y="86">Chuồng nuôi</text><text x="50" y="120">phân, nước thải</text><text x="162" y="78">Bể biogas</text><text x="162" y="94">(kị khí)</text><text x="162" y="23">khí đun, phát điện</text><text x="296" y="61">bã: làm phân</text><text x="296" y="111">nước: hồ sinh học</text><text x="296" y="152">đạt chuẩn mới thải</text></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M84 82 H103"/><path d="M162 56 V43"/><path d="M212 70 H224 V57 H227"/><path d="M212 94 H224 V107 H227"/><path d="M296 124 V127"/></g>
<g fill="#9b1c40"><path d="M112 82 l-9 -5 v10 z"/><path d="M162 34 l-5 9 h10 z"/><path d="M236 57 l-9 -5 v10 z"/><path d="M236 107 l-9 -5 v10 z"/><path d="M296 136 l-5 -9 h10 z"/></g>
</svg></figure>

<h3>II. Ứng dụng công nghệ sinh học</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Mục đích</th><th>Biện pháp</th></tr></thead>
<tbody>
<tr><td><b>Giảm phát sinh chất thải</b></td><td>Bổ sung <b>probiotic, enzyme, amino acid</b>; cân đối khẩu phần: tăng tiêu hoá, giảm mùi, giảm <b>CH<sub>4</sub></b> từ dạ cỏ</td></tr>
<tr><td><b>Xử lí chất thải</b></td><td><b>Đệm lót vi sinh</b>: phân huỷ phân tại chỗ, giảm mùi, ruồi; <b>chế phẩm vi sinh</b>: phân huỷ nhanh, diệt mầm bệnh</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b><b>Biogas</b>: kị khí → khí đốt + phân. <b>Compost</b>: phân + độn → phân hữu cơ. <b>Đốt</b>: diệt bào tử. <b>Lọc khí</b>: chuồng kín. Công nghệ sinh học: <b>giảm từ đầu</b> và <b>xử lí sau</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Biogas không làm sạch hết: nước ra khỏi bể vẫn giàu dinh dưỡng và còn mầm bệnh, cần <b>hồ sinh học</b> hoặc xử lí tiếp.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Sinh khí kị khí qua 4 giai đoạn: <b>thuỷ phân → lên men acid → tạo acetate → sinh methane</b>. Khí sinh học chủ yếu là CH<sub>4</sub> (khoảng 50–70%) và CO<sub>2</sub>, lẫn H<sub>2</sub>S ăn mòn thiết bị. Ủ compost tốt khi tỉ lệ C/N khoảng 25–30 : 1, ẩm khoảng 50–60%, đảo trộn cấp oxygen.</div>
`,
      ex: [
        { q: 'Một hộ nuôi 30 con lợn, chuồng dội rửa bằng nhiều nước, muốn có khí đun. Chọn biện pháp nào, vì sao?',
          a: '<p><b>Bể biogas kết hợp hồ sinh học</b>: xử lí được chất thải lỏng, tạo khí đốt, giảm mùi và mầm bệnh; bã làm phân. Chọn thể tích bể theo số lợn, vận hành đúng, không để thuốc sát trùng mạnh chảy vào bể vì diệt vi sinh vật sinh khí.</p>' },
        { q: 'Vì sao đống ủ compost cần đảo trộn định kì?',
          a: '<p>Đảo trộn cấp oxygen cho vi sinh vật hiếu khí phân giải nhanh, ít mùi; đưa phần ngoài vào giữa đống để cả khối đạt nhiệt cao, diệt mầm bệnh đều.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Khí sinh học trong bể biogas được tạo ra nhờ', o: ['vi sinh vật phân huỷ kị khí chất hữu cơ.', 'đốt cháy phân.', 'lọc phân qua lớp cát.', 'phơi phân dưới nắng.'], a: 0, why: 'Lên men kị khí.' },
        { t: 'mc', lv: 1, q: 'Sản phẩm chính của ủ compost là', o: ['thức ăn cho người.', 'xăng sinh học.', 'phân bón hữu cơ.', 'nước uống cho vật nuôi.'], a: 2, why: 'Chất hữu cơ được phân giải thành phân.' },
        { t: 'mc', lv: 2, q: 'Trại dùng nhiều nước dội chuồng, chất thải chủ yếu dạng lỏng. Biện pháp phù hợp nhất là', o: ['đốt trực tiếp.', 'chôn khô.', 'chỉ lọc không khí.', 'bể biogas kết hợp hồ sinh học.'], a: 3, why: 'Biogas xử lí tốt chất thải lỏng.' },
        { t: 'mc', lv: 2, q: 'Bổ sung enzyme, probiotic vào khẩu phần nhằm', o: ['tăng lượng phân thải ra.', 'tăng tiêu hoá, hấp thu, giảm chất thải và mùi.', 'thay cho việc vệ sinh chuồng.', 'giúp vật nuôi không cần uống nước.'], a: 1, why: 'Tiêu hoá tốt thì thải ít chất dinh dưỡng.' },
        { t: 'mc', lv: 2, q: 'Ưu điểm của đệm lót vi sinh là', o: ['phải rửa chuồng nhiều lần mỗi ngày.', 'chỉ dùng được cho thuỷ sản.', 'vi sinh vật phân huỷ phân tại chỗ, giảm mùi, ruồi.', 'không bao giờ cần bảo dưỡng, bổ sung.'], a: 2, why: 'Phân được xử lí ngay trong chuồng.' },
        { t: 'mc', lv: 3, q: 'Xác trâu nghi chết do vi khuẩn sinh bào tử (như nhiệt thán) thường được đốt vì', o: ['nhiệt độ rất cao diệt được cả bào tử.', 'đốt luôn rẻ hơn mọi cách khác.', 'đốt cho ra phân bón dùng ngay.', 'đốt không cần thiết bị hay kiểm soát khói.'], a: 0, why: 'Bào tử rất bền, cần nhiệt cao.' },
        { t: 'tf', lv: 2, q: 'Xét xử lí chất thải chăn nuôi.', it: [
          ['Bã thải và nước sau biogas có thể tận dụng làm phân, tưới cây.', 1, 'Đúng.'],
          ['Bể biogas hoạt động nhờ thổi thật nhiều oxygen vào bể.', 0, 'Sai. Là phân huỷ kị khí.'],
          ['Chuồng kín có thể lọc không khí trước khi xả ra ngoài.', 1, 'Đúng.'],
          ['Cân đối khẩu phần không ảnh hưởng gì đến lượng CH<sub>4</sub> bò thải ra.', 0, 'Sai. Khẩu phần hợp lí góp phần giảm CH<sub>4</sub>.']
        ] }
      ]
    },
    {
      no: 0, title: 'Tổng ôn Công nghệ 11 · Chăn nuôi',
      aim: 'Hệ thống lại cả sách: sơ đồ tư duy sáu chương, con số cần nhớ, cặp khái niệm dễ nhầm và câu hỏi tổng hợp.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả sách</b>Một trại chăn nuôi cần đủ chuỗi: chọn <b>giống</b>, lo <b>thức ăn</b>, giữ <b>sức khoẻ</b>, nuôi đúng <b>quy trình</b>, chế biến sản phẩm và xử lí <b>chất thải</b>.</div>

<h3>Sơ đồ tư duy</h3>
<div class="mind">
<div class="mind-c">Công nghệ 11 · Chăn nuôi<small>giống, thức ăn, thú y, kĩ thuật, môi trường</small></div>
<div class="node"><h5>Ch.1 · Giới thiệu (Bài 1–2)</h5><ul><li>Vai trò: thực phẩm, nguyên liệu, sức kéo, phân bón</li><li>Công nghệ cao: giống, chăm sóc, chất thải</li><li>Chăn thả tự do, công nghiệp, bán công nghiệp</li><li>Xu hướng: bền vững, thông minh</li></ul></div>
<div class="node"><h5>Ch.2 · Giống (Bài 3–6)</h5><ul><li>Khái niệm, điều kiện công nhận giống</li><li>Chọn lọc hàng loạt, cá thể</li><li>Thuần chủng; lai kinh tế, cải tạo, xa</li><li>Cấy truyền phôi, thụ tinh ống nghiệm, chỉ thị DNA</li></ul></div>
<div class="node"><h5>Ch.3 · Thức ăn (Bài 7–10)</h5><ul><li>Nhu cầu → tiêu chuẩn ăn → khẩu phần</li><li>Thức ăn hỗn hợp dạng bột, viên</li><li>Chế biến vật lí, hoá học, vi sinh vật</li><li>Kho, làm khô, silo; ủ chua, ủ men</li></ul></div>
<div class="node"><h5>Ch.4 · Phòng, trị bệnh (Bài 11–15)</h5><ul><li>Phòng bệnh hơn chữa bệnh</li><li>Lợn: dịch tả cổ điển, tai xanh, tụ huyết trùng</li><li>Gia cầm: Newcastle, cúm, tụ huyết trùng</li><li>Trâu bò: lở mồm long móng, tụ huyết trùng</li><li>Vaccine DNA tái tổ hợp, PCR</li></ul></div>
<div class="node"><h5>Ch.5 · Công nghệ nuôi (Bài 16–20)</h5><ul><li>Chuồng hở, kín, linh hoạt</li><li>Gà đẻ, lợn thịt, bò sữa</li><li>VietGAP; chăn nuôi công nghệ cao</li><li>Lạnh, thanh trùng, tiệt trùng; thịt hộp, sữa chua</li></ul></div>
<div class="node"><h5>Ch.6 · Môi trường (Bài 21–22)</h5><ul><li>Nguồn thải và hậu quả</li><li>Biogas, hồ sinh học, compost, đốt, lọc khí</li><li>Probiotic, enzyme, đệm lót vi sinh</li></ul></div>
</div>

<h3>Con số cần nhớ</h3>
<div class="tbl"><table>
<thead><tr><th>Nội dung</th><th>Số liệu</th></tr></thead>
<tbody>
<tr><td>Thức ăn làm khô để bảo quản</td><td>độ ẩm còn khoảng 10–15%</td></tr>
<tr><td>Ủ chua thức ăn thô xanh</td><td>khoảng 3 tuần là dùng được</td></tr>
<tr><td>Gà đẻ: protein / calcium trong thức ăn</td><td>15–17% / 3–3,5%</td></tr>
<tr><td>Gà đẻ: mật độ nuôi nền / chiếu sáng</td><td>3–3,5 con/m<sup>2</sup> / 14–16 giờ mỗi ngày</td></tr>
<tr><td>Bò vắt sữa / cạn sữa: giờ chiếu sáng</td><td>16 giờ / 8 giờ mỗi ngày</td></tr>
<tr><td>VietGAP: khoảng cách / lưu hồ sơ / tự kiểm tra</td><td>≥ 100 m / ≥ 12 tháng / ≥ 1 lần mỗi năm</td></tr>
<tr><td>Thanh trùng sữa / bảo quản</td><td>70–75 °C, 15–20 giây / 4–6 °C</td></tr>
<tr><td>Tiệt trùng sữa</td><td>125–140 °C, 3–20 giây</td></tr>
<tr><td>Tiệt trùng thịt hộp</td><td>khoảng 100–121 °C, khoảng 15 phút</td></tr>
<tr><td>Sữa chua: sữa : men giống</td><td>9 : 1</td></tr>
</tbody></table></div>

<h3>Cặp dễ nhầm</h3>
<div class="tbl"><table>
<thead><tr><th>Cặp</th><th>Phân biệt</th></tr></thead>
<tbody>
<tr><td>Chọn lọc hàng loạt – cá thể</td><td>Theo kiểu hình, nhanh, rẻ – xét tổ tiên, bản thân, đời sau; chính xác hơn</td></tr>
<tr><td>Lai kinh tế – lai cải tạo</td><td>Lấy con lai nuôi thương phẩm – dùng giống tốt nâng cấp giống địa phương</td></tr>
<tr><td>Cấy truyền phôi – thụ tinh ống nghiệm</td><td>Chuyển phôi sang con cái nhận – trứng gặp tinh trùng ngoài cơ thể</td></tr>
<tr><td>Tiêu chuẩn ăn – khẩu phần</td><td>Lượng chất dinh dưỡng mỗi ngày – loại và khối lượng thức ăn cụ thể</td></tr>
<tr><td>Dịch tả lợn cổ điển – tụ huyết trùng lợn</td><td>Do virus, kháng sinh không diệt – do vi khuẩn, điều trị bằng kháng sinh</td></tr>
<tr><td>Thanh trùng – tiệt trùng</td><td>Nhiệt thấp hơn, phải giữ lạnh – nhiệt rất cao, để thường vài tháng</td></tr>
<tr><td>Biogas – compost</td><td>Kị khí, cho khí đốt – ủ phân thành phân hữu cơ</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Cách ôn</b>Học theo bảng so sánh, tự vẽ lại quy trình (chọn lọc cá thể, cấy truyền phôi, ủ chua, VietGAP, biogas), luyện câu đúng/sai và đề HSG định hướng Nông nghiệp.</div>
`,
      ex: [
        { q: 'Lập kế hoạch nuôi 200 lợn thịt an toàn sinh học: nêu việc cần làm về giống, chuồng, thức ăn, thú y và môi trường.',
          a: '<p><b>Giống</b>: mua từ cơ sở rõ nguồn gốc, đã kiểm dịch, nhập cùng lứa. <b>Chuồng</b>: cách khu dân cư, có tường rào, hố khử trùng, “cùng vào – cùng ra”. <b>Thức ăn</b>: theo giai đoạn, không mốc, nước sạch. <b>Thú y</b>: lịch vaccine, theo dõi, cách li con ốm, ghi hồ sơ. <b>Môi trường</b>: thu phân hằng ngày, biogas hoặc compost, khử trùng định kì.</p>' },
        { q: 'So sánh chăn thả tự do và chăn nuôi công nghiệp về vốn, năng suất và tác động môi trường.',
          a: '<p><b>Chăn thả</b>: vốn thấp, tận dụng thức ăn tự nhiên, năng suất thấp, khó kiểm soát dịch, chất thải phân tán. <b>Công nghiệp</b>: vốn lớn, năng suất cao, kiểm soát tốt hơn nhưng chất thải tập trung lớn nên bắt buộc phải xử lí.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Phương thức nuôi nhốt hoàn toàn, mật độ cao, dùng thức ăn công nghiệp là', o: ['chăn thả tự do.', 'chăn nuôi công nghiệp.', 'chăn nuôi du mục.', 'chăn thả luân phiên trên đồng cỏ.'], a: 1, why: 'Chăn nuôi công nghiệp.' },
        { t: 'mc', lv: 1, q: 'Phép lai giữa hai loài khác nhau, con lai thường bất thụ, là', o: ['nhân giống thuần chủng.', 'lai cải tạo.', 'lai kinh tế.', 'lai xa.'], a: 3, why: 'Ví dụ ngựa × lừa cho con la.' },
        { t: 'mc', lv: 2, q: 'Lượng chất dinh dưỡng cần cung cấp cho một vật nuôi trong một ngày đêm gọi là', o: ['tiêu chuẩn ăn.', 'khẩu phần ăn.', 'hệ số chuyển hoá thức ăn.', 'thức ăn bổ sung.'], a: 0, why: 'Khẩu phần là cụ thể hoá tiêu chuẩn ăn thành thức ăn.' },
        { t: 'mc', lv: 2, q: 'Bệnh nào sau đây do vi khuẩn gây ra?', o: ['Dịch tả lợn cổ điển.', 'Lở mồm long móng.', 'Tụ huyết trùng trâu, bò.', 'Cúm gia cầm.'], a: 2, why: '<i>Pasteurella multocida</i>.' },
        { t: 'mc', lv: 2, q: 'Thứ tự đúng khi phát hiện virus RNA gây bệnh bằng sinh học phân tử là', o: ['lấy mẫu → tách RNA → tổng hợp cDNA → PCR → điện di.', 'lấy mẫu → điện di → PCR → tách RNA → cDNA.', 'PCR → lấy mẫu → cDNA → điện di → tách RNA.', 'lấy mẫu → PCR → tách RNA → điện di → cDNA.'], a: 0, why: 'RNA phải chuyển thành cDNA trước khi PCR.' },
        { t: 'mc', lv: 2, q: 'Chuồng nuôi chủ động điều khiển tiểu khí hậu tốt nhất là', o: ['chuồng hở.', 'chuồng kín.', 'bãi chăn không chuồng.', 'chuồng không mái.'], a: 1, why: 'Có thiết bị điều khiển nhiệt, ẩm, gió, sáng.' },
        { t: 'mc', lv: 3, q: 'Giữa đợt nắng nóng, đàn gà đẻ giảm đẻ, trứng vỏ mỏng. Việc nên làm trước là', o: ['tăng mật độ nuôi.', 'giảm calcium trong thức ăn.', 'hạn chế nước uống.', 'chống nóng, đủ nước, bổ sung calcium, vitamin.'], a: 3, why: 'Stress nhiệt và thiếu calcium.' },
        { t: 'mc', lv: 3, q: 'Trại lợn nái ít dùng nước rửa, muốn giảm mùi và có phân bón. Phương án hợp lí là', o: ['xả phân ra kênh.', 'đốt toàn bộ phân.', 'dùng đệm lót vi sinh rồi ủ compost lớp lót đã dùng.', 'chỉ lắp hệ thống lọc khí.'], a: 2, why: 'Chất thải khô hợp đệm lót và ủ phân.' },
        { t: 'tf', lv: 2, q: 'Xét giống và thức ăn.', it: [
          ['Giống quyết định năng suất và chất lượng sản phẩm chăn nuôi.', 1, 'Đúng.'],
          ['Chọn lọc cá thể cho độ chính xác cao hơn chọn lọc hàng loạt.', 1, 'Đúng.'],
          ['Lập khẩu phần chỉ cần chọn thức ăn rẻ nhất.', 0, 'Sai. Phải đạt cả tính khoa học và tính kinh tế.'],
          ['Sản xuất thức ăn viên có thêm bước ép viên so với thức ăn bột.', 1, 'Đúng.']
        ] },
        { t: 'tf', lv: 3, q: 'Xét thú y, chế biến và môi trường.', it: [
          ['Kháng sinh diệt được virus gây cúm gia cầm.', 0, 'Sai. Kháng sinh không diệt virus.'],
          ['Sữa thanh trùng phải bảo quản lạnh.', 1, 'Đúng.'],
          ['VietGAP yêu cầu ghi chép, lưu hồ sơ để truy xuất nguồn gốc.', 1, 'Đúng.'],
          ['Biogas là quá trình đốt phân ở nhiệt độ cao.', 0, 'Sai. Là phân huỷ kị khí nhờ vi sinh vật.']
        ] }
      ]
    }
  ]
});
