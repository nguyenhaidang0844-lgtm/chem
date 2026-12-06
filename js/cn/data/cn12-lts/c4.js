/* Công nghệ 12 · Lâm nghiệp – Thủy sản · Chương 4 Giới thiệu chung về thủy sản (Bài 8–9). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). Số liệu sản lượng, kim ngạch là mục tiêu chiến lược (đến 2030) theo trang tóm tắt, cần đối chiếu SGK.
   Ví dụ minh hoạ loài và phần “Mở rộng cho HSG” bổ sung từ kiến thức chung. */
CN.chapter({
  book: 'cn12-lts', ch: 4, title: 'Giới thiệu chung về thủy sản',
  lead: 'Vai trò, triển vọng và xu hướng phát triển thủy sản; yêu cầu với người lao động; các cách phân loại loài thủy sản; nuôi quảng canh, bán thâm canh, thâm canh.',
  lessons: [
    {
      no: 8, title: 'Vai trò và triển vọng của thủy sản',
      aim: 'Học xong bài này em cần: nêu vai trò, triển vọng, xu hướng phát triển thủy sản ở Việt Nam và thế giới; yêu cầu với người lao động.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Biển, sông, đầm phá nuôi sống hàng triệu người: cho <b>đạm</b>, cho <b>ngoại tệ</b>, cho <b>việc làm</b> và giữ <b>chủ quyền</b>. Muốn giàu lâu thì phải <b>nuôi nhiều hơn, bắt có chừng</b>.</div>

<h3>I. Vai trò của thủy sản</h3>
<ul>
<li>Cung cấp <b>thực phẩm giàu protein</b>.</li>
<li>Cung cấp <b>nguyên liệu chế biến, xuất khẩu</b>.</li>
<li>Ngành kinh tế mũi nhọn, tạo <b>việc làm</b>, tăng thu nhập.</li>
<li>Góp phần <b>khẳng định chủ quyền biển đảo</b>, an ninh quốc phòng; tham gia cứu hộ, cứu nạn.</li>
</ul>

<h3>II. Triển vọng</h3>
<div class="tbl"><table>
<thead><tr><th>Hướng</th><th>Cơ sở, mục tiêu</th></tr></thead>
<tbody>
<tr><td><b>Lợi thế tự nhiên</b></td><td>Bờ biển dài hơn <b>3 260 km</b>, vùng đặc quyền kinh tế rộng; vũng, vịnh, đầm phá, rừng ngập mặn (nuôi mặn, lợ); sông suối, kênh rạch (nuôi ngọt)</td></tr>
<tr><td><b>Việc làm, đời sống</b></td><td>Giải quyết việc làm cho trên <b>3,5 triệu</b> lao động, thu nhập tương đương bình quân cả nước; xây dựng làng cá văn minh gắn nông thôn mới</td></tr>
<tr><td><b>Nhu cầu tiêu dùng</b></td><td>Giá trị sản xuất tăng khoảng <b>3–4%/năm</b>; đến 2030 tổng sản lượng <b>9,8 triệu tấn</b> (nuôi 7,0; khai thác 2,8)</td></tr>
<tr><td><b>Hội nhập</b></td><td>Tăng xuất khẩu hàng chế biến, kim ngạch khoảng <b>14–16 tỉ USD/năm</b>; đến 2045 thuộc <b>ba nước dẫn đầu</b> thế giới</td></tr>
<tr><td><b>Kinh tế biển</b></td><td>Quốc gia mạnh về biển, giàu từ biển, phát triển bền vững gắn quốc phòng, an ninh</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 84" role="img" aria-label="Cơ cấu mục tiêu sản lượng thủy sản 9,8 triệu tấn: nuôi trồng 7 triệu tấn, khai thác 2,8 triệu tấn">
<text x="180" y="16" font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle">Mục tiêu 2030: tổng sản lượng 9,8 triệu tấn</text>
<g stroke="#2a0a14" stroke-width="2"><rect x="4" y="26" width="252" height="30" fill="#9b1c40"/><rect x="256" y="26" width="100" height="30" fill="#ffd166"/></g>
<g font-size="12" font-weight="800" text-anchor="middle"><text x="130" y="46" fill="#fff">Nuôi trồng 7,0</text><text x="306" y="46" fill="#2a0a14">Khai thác 2,8</text></g>
<text x="180" y="76" font-size="11" font-weight="700" fill="#2a0a14" text-anchor="middle">nuôi trồng chiếm khoảng 7 phần 10</text>
</svg></figure>

<h3>III. Xu hướng phát triển</h3>
<ul>
<li><b>Bền vững gắn bảo vệ nguồn lợi</b>: tái cơ cấu theo vùng, thích ứng biến đổi khí hậu, tổ chức theo chuỗi giá trị.</li>
<li><b>Tăng nuôi, giảm khai thác</b>: đặt hạn mức khai thác trong ngưỡng an toàn.</li>
<li><b>Công nghệ cao</b>: công nghệ sinh học, công nghệ nuôi tiên tiến, IoT.</li>
<li>Nuôi theo <b>VietGAP, GlobalGAP</b>: an toàn thực phẩm, đủ điều kiện xuất khẩu, quản lí tốt, ít dịch bệnh.</li>
</ul>

<h3>IV. Yêu cầu đối với người lao động</h3>
<p>Sức khoẻ tốt, chăm chỉ, trách nhiệm; có kiến thức, kĩ năng nghề, vận hành được thiết bị; tuân thủ an toàn lao động, bảo vệ môi trường, công ước quốc tế; yêu thiên nhiên, yêu sinh vật.</p>

<div class="key"><b class="lbl">Ghi nhớ</b>Vai trò: <b>protein, nguyên liệu – xuất khẩu, việc làm, chủ quyền</b>. Xu hướng: <b>bền vững, tăng nuôi giảm khai thác, công nghệ cao, VietGAP – GlobalGAP</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Xu hướng bền vững không phải là “khai thác nhiều hơn để có nhiều sản lượng” mà là <b>tăng tỉ lệ nuôi, giảm tỉ lệ khai thác</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Từ năm 2017, Uỷ ban châu Âu cảnh báo <b>“thẻ vàng” IUU</b> (khai thác bất hợp pháp, không khai báo, không theo quy định) với hải sản Việt Nam: tàu cá phải gắn thiết bị giám sát hành trình, ghi nhật kí, truy xuất nguồn gốc.</div>
`,
      ex: [
        { q: 'Vì sao phát triển thủy sản bền vững cần tăng tỉ lệ nuôi, giảm tỉ lệ khai thác?',
          a: '<p>Nguồn lợi tự nhiên có hạn, đánh bắt quá mức làm cạn kiệt, phá hệ sinh thái. Nuôi chủ động được giống, sản lượng, chất lượng, thời điểm thu hoạch, giảm áp lực lên biển, vẫn đáp ứng nhu cầu tiêu dùng và xuất khẩu.</p>' },
        { q: 'Giải thích vì sao ngành khai thác thủy sản gắn với bảo vệ chủ quyền biển đảo.',
          a: '<p>Tàu cá và ngư dân hiện diện thường xuyên trên vùng biển, đảo của Tổ quốc, phát hiện, báo tin hành vi xâm phạm, tham gia cứu hộ, cứu nạn; phối hợp với lực lượng chức năng bảo vệ chủ quyền, an ninh trên biển.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Vai trò của thủy sản đối với đời sống con người là', o: ['cung cấp thực phẩm giàu protein.', 'cung cấp than đá.', 'cung cấp phân khoáng.', 'cung cấp gỗ xây dựng.'], a: 0, why: 'Cá, tôm giàu đạm.' },
        { t: 'mc', lv: 1, q: 'Chiều dài bờ biển nước ta là hơn', o: ['1 000 km.', '3 260 km.', '10 000 km.', '30 000 km.'], a: 1, why: 'Hơn 3 260 km.', fix: 1 },
        { t: 'mc', lv: 2, q: 'Xu hướng phát triển bền vững của ngành thủy sản là', o: ['tăng khai thác, giảm nuôi.', 'đánh bắt tận thu mọi cỡ cá.', 'tăng tỉ lệ nuôi, giảm tỉ lệ khai thác.', 'bỏ các tiêu chuẩn chất lượng.'], a: 2, why: 'Giảm áp lực lên nguồn lợi tự nhiên.' },
        { t: 'mc', lv: 2, q: 'Nhóm công nghệ cao được nêu trong phát triển thủy sản là', o: ['đánh bắt bằng chất nổ.', 'khai thác bằng xung điện.', 'lưới mắt thật nhỏ.', 'công nghệ sinh học, IoT, nuôi tiên tiến.'], a: 3, why: 'Ba hướng đầu là huỷ diệt nguồn lợi.' },
        { t: 'mc', lv: 2, q: 'Hoạt động đánh bắt của ngư dân trên biển xa còn góp phần', o: ['khẳng định chủ quyền biển đảo, giữ an ninh quốc phòng.', 'làm suy yếu quốc phòng.', 'thu hẹp việc làm.', 'ngăn cản cứu hộ, cứu nạn.'], a: 0, why: 'Hiện diện của ngư dân trên vùng biển.' },
        { t: 'mc', lv: 3, q: 'Doanh nghiệp muốn xuất khẩu cá sang thị trường khắt khe. Hướng đi phù hợp nhất là', o: ['tăng thu gom cá khai thác không giấy tờ.', 'nuôi theo VietGAP, GlobalGAP, truy xuất được nguồn gốc.', 'dùng kháng sinh tuỳ ý cho cá mau lớn.', 'bỏ khâu vệ sinh để hạ giá.'], a: 1, why: 'Đáp ứng an toàn thực phẩm và truy xuất.' },
        { t: 'tf', lv: 2, q: 'Xét vai trò, xu hướng phát triển thủy sản.', it: [
          ['Thủy sản cung cấp nguyên liệu cho chế biến và xuất khẩu.', 1, 'Đúng.'],
          ['Đầm phá, rừng ngập mặn thuận lợi cho nuôi thủy sản nước mặn, lợ.', 1, 'Đúng.'],
          ['Đặt hạn mức khai thác trong ngưỡng an toàn giúp tránh tận diệt nguồn lợi.', 1, 'Đúng.'],
          ['Người lao động thủy sản không cần quan tâm công ước quốc tế về khai thác.', 0, 'Sai. Phải tuân thủ.']
        ] }
      ]
    },
    {
      no: 9, title: 'Các nhóm thủy sản và một số phương thức nuôi phổ biến',
      aim: 'Học xong bài này em cần: phân loại thủy sản theo nguồn gốc, đặc tính sinh học, môi trường; so sánh ba phương thức nuôi.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Gọi tên con cá có nhiều “nhãn”: <b>từ đâu đến, cấu tạo gì, ăn gì, sống nước nào</b>. Còn nuôi thì từ “thả cho tự lo” đến “chăm từng giờ”.</div>

<h3>I. Phân loại thủy sản</h3>
<div class="tbl"><table>
<thead><tr><th>Căn cứ</th><th>Các nhóm</th><th>Ví dụ</th></tr></thead>
<tbody>
<tr><td rowspan="2"><b>Nguồn gốc</b></td><td>Bản địa: có nguồn gốc, phân bố tự nhiên ở vùng đó</td><td>Cá diếc, ốc nhồi, ếch đồng</td></tr>
<tr><td>Nhập nội: đưa từ nước ngoài về nuôi</td><td>Cá hồi vân, cá tầm, cá nheo Mĩ</td></tr>
<tr><td rowspan="5"><b>Cấu tạo</b></td><td>Cá: có xương sống, bơi bằng vây, thở bằng mang</td><td>Cá tra, cá chép, cá chẽm</td></tr>
<tr><td>Giáp xác (thuộc chân khớp)</td><td>Tôm sú, cua biển</td></tr>
<tr><td>Thân mềm: cơ thể mềm, nhiều loài có vỏ đá vôi</td><td>Nghêu, sò, hàu, ốc</td></tr>
<tr><td>Rong, tảo: thực vật bậc thấp</td><td>Rong nho, tảo xoắn</td></tr>
<tr><td>Bò sát (thở bằng phổi) và lưỡng cư (sống cả nước, cạn)</td><td>Ba ba, cá sấu; ếch</td></tr>
<tr><td><b>Tính ăn</b></td><td>Ăn thực vật · ăn tạp · ăn động vật</td><td>Cá trắm cỏ · rô phi · cá lóc</td></tr>
<tr><td><b>Độ mặn</b></td><td>Nước ngọt · nước lợ · nước mặn</td><td>Cá chép · cá chẽm, tôm sú · cá mú</td></tr>
<tr><td><b>Khí hậu</b></td><td>Cá ôn đới (nước lạnh) · cá nhiệt đới (nước ấm)</td><td>Cá hồi vân, cá tầm · cá tra</td></tr>
</tbody></table></div>

<h3>II. Phương thức nuôi</h3>
<figure class="fig"><svg viewBox="0 0 360 124" role="img" aria-label="Bậc thang mức đầu tư: quảng canh dựa vào tự nhiên, bán thâm canh kết hợp thức ăn tự nhiên và nhân tạo, thâm canh kiểm soát hoàn toàn bằng giống nhân tạo và thức ăn công nghiệp">
<text x="4" y="14" font-size="11" font-weight="800" fill="#9b1c40">đầu tư, mật độ, năng suất tăng dần →</text>
<g stroke="#2a0a14" stroke-width="2"><rect x="4" y="68" width="112" height="52" fill="#ffe6ee"/><rect x="124" y="48" width="112" height="72" fill="#ffd166"/><rect x="244" y="24" width="112" height="96" fill="#9b1c40"/></g>
<g font-size="11" font-weight="800" text-anchor="middle"><text x="60" y="86" fill="#2a0a14">Quảng canh</text><text x="180" y="68" fill="#2a0a14">Bán thâm canh</text><text x="300" y="46" fill="#fff">Thâm canh</text></g>
<g font-size="11" font-weight="700" text-anchor="middle"><text x="60" y="102" fill="#2a0a14">giống, mồi</text><text x="60" y="117" fill="#2a0a14">tự nhiên</text><text x="180" y="90" fill="#2a0a14">mồi tự nhiên</text><text x="180" y="105" fill="#2a0a14">+ nhân tạo</text><text x="300" y="70" fill="#fff">giống nhân tạo,</text><text x="300" y="86" fill="#fff">thức ăn CN,</text><text x="300" y="102" fill="#fff">cấp thoát chủ động</text></g>
</svg></figure>
<div class="tbl"><table>
<thead><tr><th>Phương thức</th><th>Đặc điểm</th><th>Ưu điểm</th><th>Hạn chế</th></tr></thead>
<tbody>
<tr><td><b>Quảng canh</b></td><td>Dựa hoàn toàn vào thức ăn, con giống tự nhiên; ao đầm rộng, ít đầu tư, mật độ thấp</td><td>Vốn thấp; ít rủi ro dịch bệnh, ô nhiễm; sản phẩm bán giá cao</td><td>Năng suất, sản lượng thấp; khó quản lí</td></tr>
<tr><td><b>Bán thâm canh</b></td><td>Kiểm soát một phần; dùng cả thức ăn tự nhiên và nhân tạo</td><td>Dễ vận hành; hợp khả năng kinh tế; hiệu quả khá cao</td><td>Chưa dùng công nghệ cao; năng suất chưa cao</td></tr>
<tr><td><b>Thâm canh</b></td><td>Kiểm soát tăng trưởng, sản lượng: giống nhân tạo, thức ăn công nghiệp, cấp thoát nước chủ động</td><td>Công nghệ tiên tiến; năng suất, hiệu quả cao</td><td>Vốn lớn; rủi ro cao nếu thiếu kĩ thuật</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Phân loại: <b>nguồn gốc, cấu tạo, tính ăn, độ mặn, khí hậu</b>. Nuôi: <b>quảng canh</b> (tự nhiên) → <b>bán thâm canh</b> (một phần) → <b>thâm canh</b> (kiểm soát).</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Cá hồi vân, cá tầm nuôi nhiều ở Việt Nam vẫn là loài <b>nhập nội</b>, không phải bản địa.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Chọn đối tượng nuôi phải khớp <b>cả bốn “nhãn”</b>: vùng núi cao nước lạnh hợp cá hồi, cá tầm; vùng lợ ven biển hợp tôm, cá chẽm; tận dụng ao nước ngọt nhiều tảo, cỏ nên ghép loài ăn thực vật, ăn tạp ở các tầng nước khác nhau.</div>
`,
      ex: [
        { q: 'So sánh nuôi quảng canh và thâm canh về vốn, năng suất, rủi ro.',
          a: '<p><b>Quảng canh</b>: vốn thấp, năng suất thấp, ít dịch bệnh, ô nhiễm, sản phẩm giá cao. <b>Thâm canh</b>: vốn lớn, năng suất, hiệu quả cao nhờ kiểm soát, nhưng mật độ dày nên dịch bệnh, ô nhiễm dễ bùng phát nếu quản lí kém.</p>' },
        { q: 'Xếp vào nhóm theo cấu tạo: tôm sú, ba ba, nghêu, rong nho, ếch.',
          a: '<p>Tôm sú: giáp xác; ba ba: bò sát; nghêu: thân mềm; rong nho: rong, tảo; ếch: lưỡng cư.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Loài thủy sản nhập nội trong các loài sau là', o: ['cá diếc.', 'ốc nhồi.', 'cá hồi vân.', 'ếch đồng.'], a: 2, why: 'Cá hồi vân được nhập từ nước ngoài.' },
        { t: 'mc', lv: 1, q: 'Nhóm động vật có xương sống, bơi bằng vây, thở bằng mang là', o: ['giáp xác.', 'cá.', 'thân mềm.', 'lưỡng cư.'], a: 1, why: 'Đặc điểm của cá.' },
        { t: 'mc', lv: 2, q: 'Phương thức nuôi dựa hoàn toàn vào thức ăn và con giống tự nhiên là', o: ['quảng canh.', 'bán thâm canh.', 'thâm canh.', 'nuôi tuần hoàn.'], a: 0, why: 'Quảng canh.', fix: 1 },
        { t: 'mc', lv: 2, q: 'Đặc điểm của nuôi thủy sản thâm canh là', o: ['không cần cho ăn.', 'mật độ nuôi rất thấp.', 'chỉ dùng giống tự nhiên.', 'giống nhân tạo, thức ăn công nghiệp, cấp thoát nước chủ động.'], a: 3, why: 'Kiểm soát gần như toàn bộ.' },
        { t: 'mc', lv: 2, q: 'Phân biệt cá ôn đới (nước lạnh) và cá nhiệt đới (nước ấm) là dựa vào', o: ['tính ăn.', 'khả năng chịu mặn.', 'điều kiện khí hậu, môi trường sống.', 'hình thức sinh sản.'], a: 2, why: 'Theo khí hậu, nhiệt độ.' },
        { t: 'mc', lv: 3, q: 'Hộ vốn ít, có đầm ven biển rộng, muốn sản phẩm “tự nhiên” bán giá cao, ít rủi ro dịch. Phương thức phù hợp là', o: ['thâm canh mật độ cao.', 'quảng canh.', 'nuôi lồng công nghiệp mật độ lớn.', 'hệ thống tuần hoàn công nghệ cao.'], a: 1, why: 'Tận dụng tự nhiên, đầu tư thấp.' },
        { t: 'tf', lv: 2, q: 'Xét phân loại và phương thức nuôi thủy sản.', it: [
          ['Ưu điểm của nuôi quảng canh là vốn vận hành thấp.', 1, 'Đúng.'],
          ['Nuôi thâm canh rủi ro cao nếu người nuôi không nắm vững kĩ thuật.', 1, 'Đúng.'],
          ['Nuôi bán thâm canh chỉ dùng thức ăn tự nhiên.', 0, 'Sai. Dùng cả thức ăn tự nhiên và nhân tạo.'],
          ['Nghêu, hàu thuộc nhóm giáp xác.', 0, 'Sai. Thuộc nhóm thân mềm.']
        ] }
      ]
    }
  ]
});
