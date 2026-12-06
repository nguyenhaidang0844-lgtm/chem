/* Công nghệ 11 · Chăn nuôi · Chương 4 Phòng, trị bệnh cho vật nuôi (Bài 11–15). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me); các bước trong hình lấy từ phần giải câu hỏi (vietjack.com).
   Triệu chứng điển hình bổ sung theo kiến thức thú y phổ thông; liều thuốc không nêu, dùng theo chỉ định thú y. */
CN.chapter({
  book: 'cn11-cn', ch: 4, title: 'Phòng, trị bệnh cho vật nuôi',
  lead: 'Vai trò của phòng, trị bệnh; bệnh thường gặp ở lợn, gia cầm, trâu bò (nguyên nhân, dấu hiệu, phòng trị); vaccine DNA tái tổ hợp và phát hiện sớm virus bằng PCR.',
  lessons: [
    {
      no: 11, title: 'Vai trò của phòng, trị bệnh trong chăn nuôi',
      aim: 'Học xong bài này em cần: nêu khái niệm bệnh ở vật nuôi và biểu hiện thường gặp; phân tích vai trò của phòng, trị bệnh; đề xuất biện pháp an toàn cho người, vật nuôi và môi trường.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Bệnh nổ ra khi <b>mầm bệnh</b> gặp <b>vật nuôi mẫn cảm</b> trong <b>môi trường bất lợi</b>. Phòng bệnh là bẻ gãy ít nhất một cạnh của tam giác đó, rẻ hơn nhiều so với chữa.</div>

<h3>I. Bệnh ở vật nuôi</h3>
<p><b>Bệnh</b> là trạng thái <b>không bình thường</b> của vật nuôi, do nguyên nhân bên trong hoặc bên ngoài. Biểu hiện thường gặp: ủ rũ, chậm chạp, <b>chán ăn, bỏ ăn</b>, sốt, chảy nước mắt, nước mũi, ho, tiêu chảy, bại liệt, xù lông.</p>
<figure class="fig"><svg viewBox="0 0 360 190" role="img" aria-label="Tam giác dịch tễ: mầm bệnh, vật nuôi mẫn cảm và môi trường bất lợi cùng xuất hiện thì bệnh phát sinh">
<path d="M180 30 L70 160 H290 Z" fill="#ffe6ee" stroke="#9b1c40" stroke-width="2.5"/>
<g fill="#ffd166" stroke="#2a0a14" stroke-width="2"><rect x="120" y="4" width="120" height="34"/><rect x="4" y="144" width="132" height="42"/><rect x="224" y="144" width="132" height="42"/></g>
<g font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="180" y="26">Mầm bệnh</text><text x="70" y="161">Vật nuôi</text><text x="70" y="178">mẫn cảm</text><text x="290" y="161">Môi trường</text><text x="290" y="178">bất lợi</text></g>
<text x="180" y="122" font-size="14" font-weight="800" fill="#c8301a" text-anchor="middle">BỆNH</text>
</svg><figcaption>Phòng bệnh: diệt, ngăn mầm bệnh; tăng sức đề kháng; cải thiện môi trường.</figcaption></figure>

<h3>II. Vai trò của phòng, trị bệnh</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Vai trò</th><th>Nội dung</th></tr></thead>
<tbody>
<tr><td><b>Bảo vệ vật nuôi</b></td><td>Bệnh làm chậm lớn, sảy thai, con dị dạng, có thể chết hàng loạt. Phòng trị giúp tiêu diệt, ngăn mầm bệnh lây lan, tăng đề kháng</td></tr>
<tr><td><b>Nâng cao hiệu quả chăn nuôi</b></td><td>Giảm chi phí chữa bệnh, giữ tốc độ sinh trưởng và chất lượng sản phẩm, tránh thua lỗ; phát triển bền vững</td></tr>
<tr><td><b>Bảo vệ sức khoẻ con người và môi trường</b></td><td>Ngăn bệnh lây sang người (cúm gia cầm, liên cầu lợn, dại), hạn chế tồn dư thuốc, giảm ô nhiễm do xác, chất thải mang mầm bệnh</td></tr>
</tbody></table></div>

<h3>III. Biện pháp an toàn cho người, vật nuôi và môi trường</h3>
<h4>1. Chăn nuôi nông hộ</h4>
<ul>
<li>Vệ sinh, <b>khử trùng chuồng</b>, diệt mầm bệnh và vật trung gian truyền bệnh định kì và <b>sau mỗi đợt nuôi</b>; vệ sinh dụng cụ trước khi dùng.</li>
<li><b>Con giống</b> đạt chất lượng, được <b>kiểm dịch</b>, áp dụng phòng bệnh bắt buộc (tiêm vaccine).</li>
<li><b>Thức ăn, nước uống</b> sạch, đạt vệ sinh thú y.</li>
<li>Vật nuôi ra bãi chăn chung phải khoẻ, không mang mầm bệnh truyền nhiễm.</li>
</ul>
<h4>2. Chăn nuôi trang trại</h4>
<ul>
<li>Địa điểm được <b>quy hoạch</b>, xa khu dân cư, đường giao thông chính, công trình công cộng, nguồn ô nhiễm.</li>
<li>Đạt tiêu chuẩn <b>vệ sinh thú y</b> đối với cơ sở nuôi, con giống, dụng cụ, phương tiện vận chuyển, thức ăn, nước và chất thải.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Ba vai trò: <b>bảo vệ vật nuôi, nâng cao hiệu quả, bảo vệ người và môi trường</b>. Phòng bệnh hơn chữa bệnh: <b>chuồng sạch, giống kiểm dịch, ăn uống sạch, tiêm phòng</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Phòng, trị bệnh không chỉ để vật nuôi khỏi chết; còn bảo vệ <b>con người</b> và <b>môi trường</b>. Vật nuôi “khỏi triệu chứng” vẫn có thể còn mang mầm bệnh.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Phân loại: <b>bệnh truyền nhiễm</b> (do virus, vi khuẩn, nấm; lây lan, có thể thành dịch) và <b>bệnh không truyền nhiễm</b> (dinh dưỡng, ngộ độc, chấn thương, di truyền, kí sinh trùng được xếp riêng ở nhiều tài liệu). Biện pháp cắt đường lây chỉ hiệu quả khi biết đúng loại.</div>
`,
      ex: [
        { q: 'Một đàn lợn có vài con bỏ ăn, sốt, ho. Người chủ nên làm gì ngay trong ngày?',
          a: '<p>Tách riêng con ốm; theo dõi, đo nhiệt độ cả đàn; <b>báo cán bộ thú y</b>; vệ sinh, khử trùng chuồng; hạn chế người, vật ra vào; không bán chạy, không vứt xác ra môi trường.</p>' },
        { q: 'Vì sao trang trại phải đặt xa khu dân cư?',
          a: '<p>Giảm nguy cơ lây bệnh giữa người, vật nuôi ngoài trại và trong trại; giảm tác động mùi, tiếng ồn, chất thải tới dân cư; thuận lợi kiểm soát an toàn sinh học.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bệnh ở vật nuôi là', o: ['trạng thái sinh trưởng nhanh bất thường có lợi.', 'trạng thái không bình thường của cơ thể do nguyên nhân bên trong hoặc bên ngoài.', 'hiện tượng thay lông theo mùa.', 'quá trình mang thai.'], a: 1, why: 'Định nghĩa bệnh.' },
        { t: 'mc', lv: 1, q: 'Biểu hiện nào thường gặp ở vật nuôi bị bệnh?', o: ['Ăn khoẻ, lông mượt.', 'Hoạt bát, mắt tinh nhanh.', 'Tăng khối lượng đều.', 'Ủ rũ, bỏ ăn, sốt, tiêu chảy.'], a: 3, why: 'Đó là dấu hiệu bệnh lí.' },
        { t: 'mc', lv: 2, q: 'Biện pháp nào tác động trực tiếp vào việc <b>tăng sức đề kháng</b> của vật nuôi?', o: ['Đào hố chôn xác ở xa.', 'Phun sát trùng lối đi.', 'Tiêm vaccine và nuôi dưỡng đủ chất.', 'Đặt biển cấm người lạ.'], a: 2, why: 'Vaccine, dinh dưỡng làm cơ thể chống bệnh tốt hơn.' },
        { t: 'mc', lv: 2, q: 'Vì sao phòng bệnh góp phần nâng cao hiệu quả chăn nuôi?', o: ['Giảm chi phí chữa trị, vật nuôi lớn đều, sản phẩm chất lượng.', 'Làm vật nuôi không cần ăn.', 'Giúp không phải vệ sinh chuồng.', 'Làm tăng số con mang bệnh.'], a: 0, why: 'Ít bệnh thì ít tốn kém, năng suất cao.' },
        { t: 'mc', lv: 2, q: 'Việc làm nào <b>sai</b> trong chăn nuôi an toàn?', o: ['Kiểm dịch con giống trước khi nhập đàn.', 'Khử trùng chuồng sau mỗi đợt nuôi.', 'Dùng nước sạch cho vật nuôi uống.', 'Thả vật nuôi đang mắc bệnh truyền nhiễm ra bãi chăn chung.'], a: 3, why: 'Làm lây bệnh cho đàn khác.' },
        { t: 'mc', lv: 3, q: 'Một đợt mưa lạnh kéo dài, chuồng ẩm ướt, đàn lợn có sẵn vi khuẩn ở đường hô hấp bỗng phát bệnh hàng loạt. Yếu tố làm bệnh bùng phát chủ yếu là', o: ['giống lợn thay đổi.', 'môi trường bất lợi làm giảm sức đề kháng.', 'vi khuẩn tự biến mất.', 'thức ăn quá đắt.'], a: 1, why: 'Mầm bệnh có sẵn, môi trường xấu làm vật nuôi yếu đi.' },
        { t: 'tf', lv: 2, q: 'Xét vai trò của phòng, trị bệnh.', it: [
          ['Bệnh nặng có thể gây chết hàng loạt vật nuôi.', 1, 'Đúng.'],
          ['Phòng, trị bệnh tốt góp phần bảo vệ sức khoẻ con người.', 1, 'Đúng.'],
          ['Trại nuôi nên đặt sát đường giao thông chính để tiện vận chuyển.', 0, 'Sai. Phải xa đường giao thông chính, khu dân cư.'],
          ['Chỉ cần chữa khi vật nuôi bệnh, không cần phòng.', 0, 'Sai. Phòng bệnh là chính.']
        ] }
      ]
    },
    {
      no: 12, title: 'Một số bệnh phổ biến ở lợn và biện pháp phòng, trị',
      aim: 'Học xong bài này em cần: nêu nguyên nhân, đặc điểm của dịch tả lợn cổ điển, bệnh tai xanh, tụ huyết trùng lợn; đề xuất biện pháp phòng, trị phù hợp.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Ba “thủ phạm” cần thuộc: hai <b>virus</b> (dịch tả cổ điển, tai xanh) chỉ có thể <b>phòng</b> là chính; một <b>vi khuẩn</b> (tụ huyết trùng) <b>dùng được kháng sinh</b>.</div>

<h3>I. Ba bệnh phổ biến</h3>
<div class="tbl"><table>
<thead><tr><th>Bệnh</th><th>Tác nhân</th><th>Dấu hiệu điển hình</th><th>Đặc điểm lây</th></tr></thead>
<tbody>
<tr><td><b>Dịch tả lợn cổ điển</b></td><td><b>Virus</b> RNA, họ Flaviviridae</td><td>Sốt cao, bỏ ăn, mắt có dử, táo bón rồi tiêu chảy, xuất huyết lấm tấm trên da; ruột già có vết loét hình cúc áo</td><td>Rất nguy hiểm, lây nhanh qua tiêu hoá, hô hấp, vết thương; virus ra theo phân, nước tiểu, nước bọt</td></tr>
<tr><td><b>Tai xanh</b> (rối loạn sinh sản và hô hấp)</td><td><b>Virus</b> thuộc nhóm Arterivirus</td><td>Sốt, khó thở, tai, mõm, bụng có thể tím xanh; nái sảy thai, đẻ non, thai chết</td><td>Chỉ gây bệnh ở lợn; mọi lứa tuổi, nặng ở lợn con và nái chửa; lây trực tiếp hoặc qua trung gian</td></tr>
<tr><td><b>Tụ huyết trùng lợn</b></td><td><b>Vi khuẩn</b> Gram âm <i>Pasteurella multocida</i></td><td>Sốt cao, khó thở, ho, sưng vùng hầu, da tím tái từng mảng; thể cấp chết nhanh</td><td>Vi khuẩn có sẵn ở niêm mạc mũi, amidan; bùng phát khi thời tiết đổi, vận chuyển, nuôi chật</td></tr>
</tbody></table></div>

<h3>II. Biện pháp phòng, trị</h3>
<div class="tbl"><table>
<thead><tr><th>Bệnh</th><th>Phòng</th><th>Trị</th></tr></thead>
<tbody>
<tr><td><b>Dịch tả cổ điển</b></td><td>Chuồng khô thoáng, sát trùng định kì; <b>tiêm vaccine</b> đầy đủ</td><td><b>Chưa có thuốc đặc trị</b>; báo thú y, xử lí theo quy định</td></tr>
<tr><td><b>Tai xanh</b></td><td>Chuồng khô thoáng, sát trùng; nuôi <b>“cùng vào – cùng ra”</b>; tiêm vaccine</td><td>Báo thú y; <b>không tắm</b> lợn bệnh; trợ sức, giải độc gan thận (sorbitol), hạ sốt, kháng viêm; kháng sinh phổ rộng chống bội nhiễm theo chỉ định</td></tr>
<tr><td><b>Tụ huyết trùng</b></td><td>Chống rét, chống nóng, bổ sung tăng đề kháng; vệ sinh; tiêm vaccine (lợn từ 4 tuần tuổi, nhắc lại khoảng 6 tháng/lần)</td><td>Báo thú y; <b>kháng sinh</b> phù hợp (penicillin, streptomycin, tylosin, gentamycin...) kết hợp thuốc triệu chứng, trợ sức, theo chỉ định</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b><b>Virus</b>: dịch tả cổ điển (Flaviviridae), tai xanh (Arterivirus). <b>Vi khuẩn</b>: tụ huyết trùng (<i>Pasteurella multocida</i>). Kháng sinh <b>không diệt được virus</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Dùng kháng sinh trong bệnh tai xanh chỉ để chống <b>vi khuẩn bội nhiễm</b>, không chữa được virus gây bệnh.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Đừng nhầm <b>dịch tả lợn cổ điển</b> (virus RNA) với <b>dịch tả lợn châu Phi</b> (virus DNA, họ Asfarviridae): hai bệnh khác tác nhân, khác vaccine. “Cùng vào – cùng ra” là nhập và xuất cả lứa một đợt, để trống chuồng, vệ sinh sát trùng trước lứa mới, nhờ đó cắt vòng lây giữa các lứa.</div>
`,
      ex: [
        { q: 'Vì sao vận chuyển lợn đường xa, trời đổi lạnh đột ngột dễ làm bùng phát tụ huyết trùng?',
          a: '<p>Vi khuẩn <i>Pasteurella multocida</i> thường có sẵn ở mũi, amidan; stress vận chuyển và lạnh làm <b>giảm sức đề kháng</b>, vi khuẩn nhân lên mạnh và gây bệnh.</p>' },
        { q: 'Giải thích biện pháp “cùng vào – cùng ra” có tác dụng gì.',
          a: '<p>Không nuôi gối lứa nên lợn lứa trước không truyền mầm bệnh cho lứa sau; có thời gian trống chuồng để vệ sinh, tiêu độc; theo dõi, tiêm phòng đồng loạt dễ hơn.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bệnh tụ huyết trùng lợn do tác nhân nào gây ra?', o: ['Virus Arterivirus.', 'Nấm mốc.', 'Vi khuẩn Pasteurella multocida.', 'Giun đũa.'], a: 2, why: 'Vi khuẩn Gram âm P. multocida.' },
        { t: 'mc', lv: 1, q: 'Virus gây bệnh dịch tả lợn cổ điển thuộc họ', o: ['Flaviviridae.', 'Picornaviridae.', 'Paramyxoviridae.', 'Asfarviridae.'], a: 0, why: 'Virus RNA họ Flaviviridae.' },
        { t: 'mc', lv: 2, q: 'Đối tượng dễ mắc và bị nặng nhất khi có bệnh tai xanh là', o: ['bò cái.', 'gà đẻ.', 'trâu cày.', 'lợn con và lợn nái đang mang thai.'], a: 3, why: 'Bệnh của lợn, nặng ở lợn con và nái chửa.' },
        { t: 'mc', lv: 2, q: 'Khi lợn mắc dịch tả cổ điển, nhận định nào đúng?', o: ['Tiêm kháng sinh là khỏi hẳn.', 'Chưa có thuốc đặc trị nên chủ yếu phải phòng bệnh bằng vệ sinh và vaccine.', 'Chỉ cần tắm nước lạnh.', 'Không cần báo thú y.'], a: 1, why: 'Bệnh do virus, chưa có thuốc đặc trị.' },
        { t: 'mc', lv: 2, q: 'Việc làm nào <b>không</b> nên khi chăm sóc lợn bị bệnh tai xanh?', o: ['Báo thú y địa phương.', 'Dùng thuốc trợ sức, giải độc gan thận.', 'Cách li lợn bệnh.', 'Tắm cho lợn bệnh nhiều lần.'], a: 3, why: 'Không được tắm lợn đang bệnh tai xanh.' },
        { t: 'mc', lv: 3, q: 'Một trại liên tục bị bệnh hô hấp tái phát giữa các lứa vì nuôi gối lứa nối tiếp nhau trong cùng dãy chuồng. Biện pháp quản lí cắt vòng lây hiệu quả nhất là', o: ['tăng mật độ nuôi.', 'trộn lợn mới nhập với lợn cũ ngay.', 'áp dụng “cùng vào – cùng ra”, để trống chuồng và tiêu độc giữa các lứa.', 'giảm số lần vệ sinh chuồng.'], a: 2, why: 'Cùng vào – cùng ra loại bỏ nguồn lây từ lứa trước.' },
        { t: 'tf', lv: 2, q: 'Xét một số bệnh ở lợn.', it: [
          ['Virus dịch tả lợn cổ điển có thể theo phân, nước tiểu ra ngoài và lây lan.', 1, 'Đúng.'],
          ['Bệnh tai xanh gây rối loạn sinh sản ở lợn nái.', 1, 'Đúng.'],
          ['Kháng sinh tiêu diệt được virus gây bệnh tai xanh.', 0, 'Sai. Kháng sinh chỉ chống vi khuẩn bội nhiễm.'],
          ['Tụ huyết trùng lợn thường bùng phát khi vật nuôi bị giảm sức đề kháng.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 13, title: 'Một số bệnh phổ biến ở gia cầm và biện pháp phòng, trị',
      aim: 'Học xong bài này em cần: nêu nguyên nhân, đặc điểm của bệnh Newcastle, cúm gia cầm, tụ huyết trùng gia cầm; đề xuất cách xử lí khi chưa có dịch và khi có dịch.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Gia cầm nuôi đông, lây rất nhanh. Với <b>virus</b> (Newcastle, cúm) chỉ có <b>phòng và dập dịch</b>; với <b>vi khuẩn</b> (tụ huyết trùng) có thể <b>điều trị sớm</b> bằng kháng sinh.</div>

<h3>I. Ba bệnh phổ biến</h3>
<div class="tbl"><table>
<thead><tr><th>Bệnh</th><th>Tác nhân</th><th>Dấu hiệu điển hình</th></tr></thead>
<tbody>
<tr><td><b>Newcastle</b> (gà rù)</td><td>Paramyxovirus, họ Paramyxoviridae, <b>RNA</b>; nhiều chủng độc lực khác nhau</td><td>Ủ rũ, diều căng không tiêu, chảy nhớt, khó thở, phân xanh trắng, <b>vẹo cổ, đi quay vòng</b>; viêm, xuất huyết đường tiêu hoá, hô hấp. Gà mọi lứa tuổi</td></tr>
<tr><td><b>Cúm gia cầm</b></td><td>Virus <b>cúm type A</b> (RNA), chủ yếu <b>H5N1</b>; biến đổi rất nhanh</td><td>Sốt cao, sưng đầu mặt, mào tích tím, xuất huyết da chân, rối loạn tiêu hoá, hô hấp, thần kinh, giảm đẻ, chết nhiều. <b>Lây sang người</b>, có thể tử vong</td></tr>
<tr><td><b>Tụ huyết trùng gia cầm</b></td><td><b>Vi khuẩn</b> Gram âm <i>Pasteurella multocida</i></td><td>Nhiễm trùng máu, chết nhanh tỉ lệ cao; mào tím, chảy dãi, tiêu chảy</td></tr>
</tbody></table></div>

<h3>II. Phòng và xử lí</h3>
<figure class="fig"><svg viewBox="0 0 360 164" role="img" aria-label="Xử lí bệnh virus ở gia cầm: khi chưa có dịch thì hạn chế người ra vào, sát trùng, cách li, tiêm vaccine; khi có dịch thì tiêu huỷ đàn bệnh, cấm buôn bán giết mổ, tiêu độc, không đưa gia cầm ra khỏi vùng dịch">
<g fill="#ffd166" stroke="#2a0a14" stroke-width="2"><rect x="6" y="6" width="166" height="30"/><rect x="188" y="6" width="166" height="30" fill="#ffe6ee"/></g>
<g fill="#fff" stroke="#2a0a14" stroke-width="2"><rect x="6" y="36" width="166" height="122"/><rect x="188" y="36" width="166" height="122"/></g>
<g font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="89" y="26">CHƯA CÓ DỊCH</text><text x="271" y="26">ĐANG CÓ DỊCH</text></g>
<g font-size="11" font-weight="700" fill="#2a0a14"><text x="14" y="58">• hạn chế người ra vào</text><text x="14" y="78">• sát trùng xe, dụng cụ</text><text x="14" y="98">• kiểm dịch, cách li</text><text x="14" y="118">• tránh chim hoang dã</text><text x="14" y="138">• tiêm vaccine đúng lịch</text><text x="196" y="58">• báo thú y ngay</text><text x="196" y="78">• tiêu huỷ con bệnh</text><text x="196" y="98">• cấm bán, giết mổ</text><text x="196" y="118">• tiêu độc, giám sát</text><text x="196" y="138">• không đưa ra vùng dịch</text></g>
</svg></figure>
<h4>Tụ huyết trùng gia cầm</h4>
<ul>
<li><b>Phòng</b>: chuồng khô ráo, thoáng; tránh quá nóng, quá lạnh; thức ăn, nước sạch; vệ sinh thú y; tiêm vaccine.</li>
<li><b>Trị</b>: báo thú y, điều trị sớm bằng <b>kháng sinh</b> (streptomycin, tetracycline, neotesol... theo hướng dẫn) cùng thuốc trợ lực, chăm sóc tốt; <b>điều trị dự phòng cho cả đàn</b>.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Newcastle: <b>Paramyxovirus</b>, “gà rù”. Cúm: <b>virus cúm A, H5N1</b>, lây người, <b>chưa có thuốc đặc hiệu</b>. Tụ huyết trùng: <b>vi khuẩn</b>, dùng kháng sinh, điều trị cả đàn.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Khi có dịch cúm gia cầm <b>không</b> được bán chạy, giết thịt gia cầm ốm: vi phạm quy định và làm dịch lan rộng, nguy hiểm cho người.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>H5N1: H là kháng nguyên <b>haemagglutinin</b> (giúp virus bám vào tế bào), N là <b>neuraminidase</b> (giúp virus thoát ra). Hệ gene RNA <b>phân đoạn</b> dễ đột biến và tái tổ hợp khi hai chủng cùng nhiễm một vật chủ, nên vaccine phải cập nhật theo chủng lưu hành.</div>
`,
      ex: [
        { q: 'Vì sao hạn chế gia cầm tiếp xúc chim hoang dã giúp phòng cúm?',
          a: '<p>Chim hoang dã (nhất là thuỷ cầm di cư) là nguồn mang virus cúm A, thải virus qua phân vào ao, sân chăn; gia cầm tiếp xúc dễ nhiễm và phát dịch.</p>' },
        { q: 'Gà nhà em có biểu hiện ủ rũ, phân xanh trắng, một số con vẹo cổ. Nghĩ đến bệnh gì và xử lí thế nào?',
          a: '<p>Nghi <b>Newcastle</b>. Báo thú y ngay, cách li con bệnh, không bán, không vứt xác bừa; xử lí đàn theo hướng dẫn thú y; sát trùng chuồng; đàn còn lại tiêm vaccine; sau đó xây dựng lại lịch tiêm phòng.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bệnh Newcastle còn được gọi là', o: ['bệnh gà rù.', 'bệnh toi vịt.', 'bệnh đậu gà.', 'bệnh cầu trùng.'], a: 0, why: 'Newcastle thường gặp ở gà, gà ủ rũ.' },
        { t: 'mc', lv: 1, q: 'Bệnh cúm gia cầm chủ yếu do chủng virus nào gây ra?', o: ['Dại.', 'Lở mồm long móng.', 'Cúm type A, phổ biến H5N1.', 'Dịch tả lợn.'], a: 2, why: 'Virus cúm A (H5N1).' },
        { t: 'mc', lv: 2, q: 'Bệnh nào sau đây ở gia cầm do <b>vi khuẩn</b> gây ra?', o: ['Newcastle.', 'Cúm gia cầm.', 'Cả Newcastle và cúm.', 'Tụ huyết trùng.'], a: 3, why: 'Tụ huyết trùng do Pasteurella multocida.' },
        { t: 'mc', lv: 2, q: 'Khi phát hiện ổ dịch cúm gia cầm, việc làm đúng là', o: ['bán nhanh đàn còn khoẻ ra tỉnh khác.', 'báo thú y, tiêu huỷ gia cầm bệnh, tiêu độc chuồng, không đưa gia cầm ra khỏi vùng dịch.', 'giết thịt gia cầm ốm để ăn.', 'thả gia cầm ra đồng cho khoẻ.'], a: 1, why: 'Ngăn lây lan theo quy định.' },
        { t: 'mc', lv: 3, q: 'Vì sao virus cúm gia cầm thường gây ra các ổ dịch mới?', o: ['Virus không bao giờ thay đổi.', 'Virus chỉ sống trong nước sôi.', 'Hệ gene của virus biến đổi rất nhanh, tạo chủng mới.', 'Virus là vi khuẩn kháng thuốc.'], a: 2, why: 'Biến đổi nhanh tạo chủng mới.' },
        { t: 'mc', lv: 2, q: 'Với đàn gà có vài con mắc tụ huyết trùng, cách xử lí hợp lí là', o: ['chỉ điều trị con ốm nặng nhất.', 'không dùng thuốc.', 'chuyển đàn sang chuồng ẩm.', 'điều trị sớm theo chỉ định thú y và điều trị dự phòng cho toàn đàn.'], a: 3, why: 'Vi khuẩn lây nhanh trong đàn.' },
        { t: 'tf', lv: 2, q: 'Xét bệnh ở gia cầm.', it: [
          ['Bệnh cúm gia cầm có thể lây sang người.', 1, 'Đúng.'],
          ['Bệnh Newcastle do virus có vật chất di truyền RNA gây ra.', 1, 'Đúng.'],
          ['Cúm gia cầm đã có thuốc đặc trị, chỉ cần tiêm là khỏi.', 0, 'Sai. Chưa có thuốc điều trị đặc hiệu.'],
          ['Chuồng khô thoáng, tránh nóng lạnh đột ngột giúp phòng tụ huyết trùng.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 14, title: 'Một số bệnh phổ biến ở trâu, bò và biện pháp phòng, trị',
      aim: 'Học xong bài này em cần: nêu nguyên nhân, đặc điểm của lở mồm long móng và tụ huyết trùng trâu, bò; đề xuất biện pháp phòng, trị và xử lí khi có dịch.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b><b>Lở mồm long móng</b> (virus) lây cực nhanh cho mọi loài guốc chẵn: ưu tiên <b>ngăn chặn</b>. <b>Tụ huyết trùng</b> (vi khuẩn) hay bùng khi trái gió trở trời: <b>tiêm phòng</b> và <b>kháng sinh kịp thời</b>.</div>

<h3>I. Bệnh lở mồm long móng</h3>
<p>Bệnh truyền nhiễm cấp tính, lây <b>rất nhanh, mạnh, rộng</b> ở <b>động vật guốc chẵn</b> (trâu, bò, dê, cừu, lợn). Tác nhân: virus <b>RNA họ Picornaviridae</b>. Dấu hiệu: sốt cao; mụn nước, vết loét ở <b>miệng, lưỡi, mũi, kẽ móng, vú</b>; chảy nhiều dãi, đi khập khiễng.</p>
<p><b>Phòng, xử lí</b>:</p>
<ul>
<li><b>Kiểm dịch biên giới</b>; cấm mua bán, vận chuyển trâu bò trong vùng dịch; <b>khai báo</b> kịp thời.</li>
<li>Vệ sinh, tiêu độc; <b>cách li triệt để</b> gia súc bệnh; chỉ nhập lại đàn khi bảo đảm an toàn.</li>
<li>Gia súc chết phải <b>chôn sâu giữa hai lớp vôi</b>, lấp kĩ, xa khu dân cư, nguồn nước, bãi chăn.</li>
<li>Giết mổ trong vùng dịch chỉ tại nơi thú y quy định.</li>
<li><b>Tiêm vaccine</b> theo khuyến cáo. <b>Chưa có thuốc đặc trị</b>; xử lí (kể cả tiêu huỷ) theo quy định an toàn sinh học.</li>
</ul>

<h3>II. Bệnh tụ huyết trùng trâu, bò</h3>
<p>Bệnh truyền nhiễm cấp tính do vi khuẩn Gram âm <b><i>Pasteurella multocida</i></b>; gây <b>tụ huyết từng mảng và xuất huyết</b> ở niêm mạc mắt, miệng, mũi, da; sốt cao, khó thở, sưng hầu.</p>
<div class="tbl narrow"><table>
<thead><tr><th>Phòng</th><th>Trị</th></tr></thead>
<tbody>
<tr><td>Bổ sung tăng đề kháng khi thời tiết đổi; vệ sinh, sát trùng chuồng và bãi chăn; <b>tiêm vaccine</b>; kháng sinh phòng khi thú y chỉ định</td><td>Báo thú y; <b>kháng sinh</b> (kanamycin, gentamycin, marbofloxacin...) theo hướng dẫn; thuốc <b>trợ tim, trợ sức</b> (cafein, long não, vitamin B1, C); truyền dịch khi cần</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 100" role="img" aria-label="Chôn gia súc chết vì bệnh: hố sâu, rắc một lớp vôi, đặt xác, phủ thêm lớp vôi rồi lấp đất kĩ, xa nguồn nước và khu dân cư">
<path d="M20 20 H240 L220 96 H40 Z" fill="#fff" stroke="#2a0a14" stroke-width="2.5"/>
<g stroke="#2a0a14" stroke-width="1.5"><path d="M25 40 H235 L232 52 H28 Z" fill="#9b1c40"/><path d="M28 52 H232 L226 74 H34 Z" fill="#ffe6ee"/><path d="M34 74 H226 L220 96 H40 Z" fill="#ffd166"/></g>
<g font-size="11" font-weight="800" text-anchor="middle"><text x="130" y="34" fill="#2a0a14">đất lấp kĩ</text><text x="130" y="50" fill="#fff">lớp vôi</text><text x="130" y="67" fill="#2a0a14">xác gia súc</text><text x="130" y="89" fill="#2a0a14">lớp vôi đáy</text></g>
<g font-size="11" font-weight="700" fill="#9b1c40"><text x="252" y="45">xa nguồn nước,</text><text x="252" y="61">khu dân cư,</text><text x="252" y="77">bãi chăn thả</text></g>
</svg></figure>

<div class="key"><b class="lbl">Ghi nhớ</b>LMLM: <b>virus Picornaviridae</b>, guốc chẵn, <b>không thuốc đặc trị</b>, kiểm dịch, cách li, chôn giữa hai lớp vôi. THT trâu bò: <b>vi khuẩn P. multocida</b>, kháng sinh + trợ sức.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Lợn, dê, cừu <b>cũng mắc</b> lở mồm long móng (guốc chẵn). Ngựa (guốc lẻ) không thuộc nhóm này.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Virus LMLM có nhiều <b>type huyết thanh</b> (O, A, Asia 1...) không bảo hộ chéo, nên phải chọn vaccine đúng type đang lưu hành tại địa phương và tiêm đủ tỉ lệ đàn để tạo miễn dịch quần thể.</div>
`,
      ex: [
        { q: 'Vì sao phải cấm vận chuyển trâu bò ra khỏi vùng dịch lở mồm long móng?',
          a: '<p>Virus lây rất nhanh qua tiếp xúc, dãi, dịch mụn nước, phương tiện, gió; vật mang bệnh (kể cả chưa có triệu chứng) khi di chuyển sẽ phát tán dịch sang vùng khác.</p>' },
        { q: 'Giải thích vai trò của hai lớp vôi khi chôn gia súc chết vì bệnh truyền nhiễm.',
          a: '<p>Vôi tạo môi trường kiềm mạnh diệt mầm bệnh, khử mùi, hạn chế côn trùng, động vật đào bới; lớp đáy chặn mầm bệnh thấm xuống đất, lớp trên chặn phát tán lên.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bệnh lở mồm long móng gây bệnh chủ yếu ở nhóm vật nuôi nào?', o: ['Gia cầm.', 'Động vật guốc chẵn như trâu, bò, lợn, dê.', 'Cá nước ngọt.', 'Chó, mèo.'], a: 1, why: 'Bệnh của động vật guốc chẵn.' },
        { t: 'mc', lv: 1, q: 'Virus gây bệnh lở mồm long móng thuộc họ', o: ['Paramyxoviridae.', 'Flaviviridae.', 'Herpesviridae.', 'Picornaviridae.'], a: 3, why: 'Virus RNA họ Picornaviridae.' },
        { t: 'mc', lv: 2, q: 'Dấu hiệu gợi ý lở mồm long móng là', o: ['mụn nước, vết loét ở miệng, kẽ móng, vú; chảy nhiều dãi.', 'gà vẹo cổ, phân xanh.', 'cá nổi đầu.', 'lông rụng theo mùa.'], a: 0, why: 'Tổn thương đặc trưng ở miệng và móng.' },
        { t: 'mc', lv: 2, q: 'Cách xử lí đúng với trâu chết do bệnh truyền nhiễm là', o: ['xẻ thịt chia cho hàng xóm.', 'thả xuống sông.', 'chôn sâu giữa hai lớp vôi, lấp đất kĩ, xa nguồn nước và khu dân cư.', 'để phơi ngoài đồng.'], a: 2, why: 'Tiêu diệt và ngăn mầm bệnh phát tán.' },
        { t: 'mc', lv: 2, q: 'Điều trị tụ huyết trùng ở bò thường gồm', o: ['kháng sinh kết hợp thuốc trợ tim, trợ sức theo chỉ định thú y.', 'chỉ cho uống nước muối.', 'tiêm vaccine LMLM.', 'cắt móng.'], a: 0, why: 'Bệnh do vi khuẩn nên dùng kháng sinh và hỗ trợ.' },
        { t: 'mc', lv: 3, q: 'Đầu mùa mưa, khi thời tiết thay đổi thất thường, đàn trâu cần được ưu tiên', o: ['giảm khẩu phần ăn.', 'bổ sung tăng đề kháng, sát trùng và tiêm phòng tụ huyết trùng theo lịch.', 'nhốt chung với đàn mới mua chưa kiểm dịch.', 'ngừng tiêm mọi loại vaccine.'], a: 1, why: 'Bệnh hay bùng khi thời tiết đổi.' },
        { t: 'tf', lv: 2, q: 'Xét bệnh ở trâu, bò.', it: [
          ['Lở mồm long móng lây lan rất nhanh và rộng.', 1, 'Đúng.'],
          ['Tụ huyết trùng trâu bò do vi khuẩn Gram âm gây ra.', 1, 'Đúng.'],
          ['Lở mồm long móng đã có thuốc đặc trị khỏi hoàn toàn.', 0, 'Sai. Chưa có thuốc đặc trị.'],
          ['Trong vùng dịch có thể tự giết mổ tại nhà rồi bán thịt.', 0, 'Sai. Giết mổ phải đúng nơi thú y quy định.']
        ] }
      ]
    },
    {
      no: 15, title: 'Ứng dụng công nghệ sinh học trong phòng, trị bệnh vật nuôi',
      aim: 'Học xong bài này em cần: nêu quy trình, ưu điểm của vaccine DNA tái tổ hợp; trình bày các bước phát hiện sớm virus bằng PCR và ý nghĩa.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Không cần đưa cả con virus vào cơ thể: chỉ cần <b>gene mã hoá kháng nguyên</b> là đủ “dạy” hệ miễn dịch. Muốn bắt dịch sớm: <b>nhân bản dấu vết di truyền</b> của virus bằng PCR.</div>

<h3>I. Vaccine DNA tái tổ hợp</h3>
<p>Là vaccine sản xuất bằng cách dùng <b>gene mã hoá kháng nguyên</b> của mầm bệnh để tạo phân tử <b>DNA tái tổ hợp</b>, từ đó kích thích cơ thể vật nuôi chống mầm bệnh. Quy trình: <b>tạo kháng nguyên → giải phóng và phân lập kháng nguyên → tinh sạch → bổ sung thành phần khác</b> (chất bổ trợ, chất ổn định) → vaccine.</p>
<div class="tbl"><table>
<thead><tr><th>So sánh</th><th>Vaccine thông thường</th><th>Vaccine DNA tái tổ hợp</th></tr></thead>
<tbody>
<tr><td><b>Nguyên liệu</b></td><td>Virus, vi khuẩn bất hoạt hoặc nhược độc, hay protein của chúng</td><td>Gene mã hoá kháng nguyên</td></tr>
<tr><td><b>An toàn</b></td><td>Một số loại có nguy cơ gây phản ứng, trở lại độc lực</td><td><b>Cao</b>: không tạo được toàn bộ mầm bệnh</td></tr>
<tr><td><b>Miễn dịch</b></td><td>Tuỳ loại</td><td>Kích hoạt <b>nhiều thành phần của hệ miễn dịch</b></td></tr>
<tr><td><b>Sản xuất</b></td><td>Phải nuôi cấy mầm bệnh</td><td><b>Đơn giản, ít tốn kém, nhanh, quy mô lớn</b>; kịp thời ứng phó chủng mới</td></tr>
</tbody></table></div>

<h3>II. Phát hiện sớm virus gây bệnh</h3>
<p>Phát hiện trước khi virus nhân lên nhiều giúp phòng, trị hiệu quả, hạn chế thành dịch. Ví dụ phát hiện virus cúm H5N1 (virus <b>RNA</b>):</p>
<figure class="fig"><svg viewBox="0 0 360 176" role="img" aria-label="Quy trình phát hiện sớm virus H5N1: lấy mẫu bệnh phẩm, tách chiết RNA tổng số, tổng hợp cDNA, khuếch đại bằng PCR, điện di kiểm tra sản phẩm">
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="4" y="8" width="108" height="44"/><rect x="126" y="8" width="108" height="44"/><rect x="248" y="8" width="108" height="44"/><rect x="248" y="104" width="108" height="44"/><rect x="126" y="104" width="108" height="44" fill="#ffd166"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="58" y="27">1. Lấy mẫu</text><text x="58" y="43">bệnh phẩm</text><text x="180" y="27">2. Tách chiết</text><text x="180" y="43">RNA tổng số</text><text x="302" y="27">3. Tổng hợp</text><text x="302" y="43">cDNA từ RNA</text><text x="302" y="123">4. Khuếch đại</text><text x="302" y="139">cDNA (PCR)</text><text x="180" y="123">5. Điện di,</text><text x="180" y="139">đọc kết quả</text></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M112 30 H118"/><path d="M234 30 H240"/><path d="M302 52 V96"/><path d="M248 126 H242"/></g>
<g fill="#9b1c40"><path d="M126 30 l-9 -5 v10 z"/><path d="M248 30 l-9 -5 v10 z"/><path d="M302 104 l-5 -9 h10 z"/><path d="M234 126 l9 -5 v10 z"/></g>
<text x="180" y="170" font-size="11" font-weight="700" fill="#9b1c40" text-anchor="middle">virus RNA phải phiên mã ngược sang cDNA rồi mới PCR</text>
</svg></figure>

<div class="key"><b class="lbl">Ghi nhớ</b>Vaccine DNA tái tổ hợp: <b>an toàn, sản xuất nhanh, rẻ, quy mô lớn</b>. Phát hiện virus RNA: <b>mẫu → RNA → cDNA → PCR → điện di</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Với virus <b>RNA</b>, không thể đem RNA đi PCR thông thường ngay; phải <b>tổng hợp cDNA</b> trước (RT-PCR).</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Vaccine <b>sống nhược độc</b> miễn dịch nhanh, bền nhưng phải bảo quản lạnh nghiêm ngặt và có thể phản ứng; vaccine <b>bất hoạt</b> an toàn, ổn định nhưng miễn dịch yếu hơn, phải tiêm nhắc. Nói ưu nhược vaccine mới thì so với đúng hai nhóm này.</div>
`,
      ex: [
        { q: 'Vì sao vaccine DNA tái tổ hợp được coi là an toàn hơn vaccine sống?',
          a: '<p>Nó chỉ dùng gene mã hoá một số kháng nguyên, <b>không chứa toàn bộ mầm bệnh</b> nên không thể phục hồi thành mầm bệnh gây bệnh, trong khi vẫn kích thích được đáp ứng miễn dịch.</p>' },
        { q: 'Sắp xếp và giải thích vai trò bước tổng hợp cDNA trong phát hiện virus cúm.',
          a: '<p>Mẫu → tách RNA → <b>tổng hợp cDNA</b> → PCR → điện di. PCR nhân bản DNA, còn virus cúm mang RNA nên cần phiên mã ngược thành cDNA làm khuôn.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Vaccine DNA tái tổ hợp được tạo ra dựa trên', o: ['gene mã hoá kháng nguyên của mầm bệnh.', 'toàn bộ xác vật nuôi bệnh.', 'kháng sinh phổ rộng.', 'phân bón vi sinh.'], a: 0, why: 'Sử dụng gene mã hoá kháng nguyên.' },
        { t: 'mc', lv: 1, q: 'Ưu điểm nào đúng với vaccine DNA tái tổ hợp?', o: ['Chỉ sản xuất được rất ít.', 'Quy trình phức tạp, đắt hơn mọi vaccine.', 'Chứa toàn bộ mầm bệnh sống.', 'An toàn cao, có thể sản xuất quy mô lớn.'], a: 3, why: 'Không tạo được toàn bộ mầm bệnh, sản xuất đơn giản.' },
        { t: 'mc', lv: 2, q: 'Trong phát hiện virus H5N1, sau khi tách chiết RNA tổng số, bước tiếp theo là', o: ['điện di sản phẩm.', 'lấy mẫu bệnh phẩm.', 'tổng hợp cDNA từ RNA.', 'tiêm vaccine.'], a: 2, why: 'RNA được chuyển thành cDNA.' },
        { t: 'mc', lv: 2, q: 'Mục đích của điện di sau phản ứng PCR là', o: ['diệt virus trong chuồng.', 'kiểm tra sản phẩm khuếch đại để kết luận có virus hay không.', 'tạo vaccine mới.', 'đo khối lượng vật nuôi.'], a: 1, why: 'Điện di cho thấy băng DNA đặc hiệu.' },
        { t: 'mc', lv: 2, q: 'Ý nghĩa của phát hiện sớm virus gây bệnh là', o: ['làm virus sinh sản nhanh hơn.', 'thay thế hoàn toàn vệ sinh chuồng trại.', 'giúp xử lí kịp thời, hạn chế bùng phát dịch và thiệt hại.', 'tăng chi phí mà không có ích.'], a: 2, why: 'Phát hiện sớm để dập dịch sớm.' },
        { t: 'mc', lv: 3, q: 'Vì sao vaccine DNA tái tổ hợp có lợi khi xuất hiện biến thể virus mới?', o: ['Vì không cần biết gene của virus.', 'Vì dùng được cho mọi loại virus mà không đổi gì.', 'Vì làm virus biến mất ngay lập tức.', 'Vì có thể nhanh chóng tổng hợp đoạn gene mới và sản xuất vaccine phù hợp.'], a: 3, why: 'Chỉ cần thay đoạn gene kháng nguyên.' },
        { t: 'tf', lv: 2, q: 'Xét công nghệ sinh học trong phòng, trị bệnh.', it: [
          ['Vaccine DNA tái tổ hợp kích thích cơ thể vật nuôi chống mầm bệnh.', 1, 'Đúng.'],
          ['PCR có thể phát hiện virus khi lượng virus trong mẫu còn ít.', 1, 'Đúng. PCR nhân bản đoạn gene đặc hiệu.'],
          ['Virus cúm mang DNA nên PCR trực tiếp không cần cDNA.', 0, 'Sai. Virus cúm mang RNA.'],
          ['Vaccine thông thường có thể được làm từ vi sinh vật bất hoạt.', 1, 'Đúng.']
        ] }
      ]
    }
  ]
});
