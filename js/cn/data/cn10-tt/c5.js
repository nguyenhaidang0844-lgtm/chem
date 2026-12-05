/* Công nghệ 10 · Trồng trọt · Chương 5 Phòng trừ sâu, bệnh hại cây trồng (Bài 15–18). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết và lời giải từng bài (vietjack.com). Sửa lỗi bản tóm tắt: héo xanh vi khuẩn do Ralstonia solanacearum (không phải Xanthomonas oryzae). */
CN.chapter({
  book: 'cn10-tt', ch: 5, title: 'Phòng trừ sâu, bệnh hại cây trồng',
  lead: 'Sâu, bệnh và năm biện pháp phòng trừ; một số sâu hại, bệnh hại tiêu biểu; chế phẩm vi khuẩn, virus, nấm trong phòng trừ sinh học.',
  lessons: [
    {
      no: 15, title: 'Sâu, bệnh hại cây trồng và ý nghĩa của việc phòng trừ',
      aim: 'Học xong bài này em cần: nêu khái niệm, tác hại của sâu, bệnh hại; so sánh năm biện pháp phòng trừ; giải thích ý nghĩa của việc phòng trừ.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b><b>Phòng là chính, trừ khi cần</b>: giữ ruộng sạch, cây khoẻ; bắt, bẫy; dùng thiên địch, chế phẩm sinh học; thuốc hoá học là lựa chọn sau cùng.</div>

<h3>I. Khái niệm và tác hại</h3>
<div class="box"><ul>
<li><b>Sâu hại</b>: các loài <b>côn trùng</b> gây hại thân, lá, hoa, quả, rễ cây (châu chấu, sâu cuốn lá...).</li>
<li><b>Bệnh hại</b>: do <b>nấm, vi khuẩn, virus</b>... làm rối loạn chức năng sinh lí, cấu tạo mô, khiến cây phát triển không bình thường (bạc lá, đạo ôn, thán thư...).</li>
</ul></div>
<p>Tác hại: cây sinh trưởng kém, <b>năng suất, chất lượng giảm</b>, có thể mất trắng hoặc chết cây.</p>

<h3>II. Các biện pháp phòng trừ</h3>
<div class="tbl"><table>
<thead><tr><th>Biện pháp</th><th>Nội dung</th><th>Ưu điểm</th><th>Nhược điểm</th></tr></thead>
<tbody>
<tr><td><b>Canh tác</b></td><td>Vệ sinh đồng ruộng, làm đất, bón phân, tưới nước, luân canh, xen canh</td><td>Đơn giản, dễ áp dụng rộng, thân thiện môi trường</td><td>Chủ yếu mang tính <b>ngăn ngừa</b></td></tr>
<tr><td><b>Cơ giới, vật lí</b></td><td>Dùng sức người, dụng cụ, máy móc, bẫy để bắt, diệt</td><td>Dễ làm, hiệu quả ngay, không ô nhiễm</td><td>Tốn công, tốn kém trên diện rộng</td></tr>
<tr><td><b>Sinh học</b></td><td>Dùng sinh vật có ích hoặc sản phẩm của chúng</td><td>Tác dụng lâu dài, an toàn, thân thiện</td><td>Giá cao, tác động chậm, kém khi dịch bùng phát</td></tr>
<tr><td><b>Hoá học</b></td><td>Dùng thuốc hoá học bảo vệ thực vật</td><td>Dễ dùng, <b>hiệu quả nhanh</b> kể cả khi bùng phát</td><td>Hại người, cây, môi trường; giảm đa dạng sinh học; <b>sâu bệnh kháng thuốc</b></td></tr>
<tr><td><b>Quản lí dịch hại tổng hợp (IPM)</b></td><td>Phối hợp nhiều biện pháp, chú trọng sinh học, giữ dịch hại <b>dưới ngưỡng thiệt hại kinh tế</b></td><td>Giảm chi phí, tăng năng suất, chất lượng, bảo vệ đa dạng sinh học</td><td>Đòi hỏi hiểu biết về hệ sinh thái cây trồng</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 160" role="img" aria-label="Tháp ưu tiên trong quản lí dịch hại tổng hợp: nền tảng là canh tác, tiếp đến cơ giới vật lí, sinh học, và hoá học ở đỉnh chỉ dùng khi cần">
<g stroke="#2a0a14" stroke-width="2"><path d="M106 8 H194 L212 42 H88 Z" fill="#c8301a"/><path d="M87 44 H213 L231 78 H69 Z" fill="#ffd166"/><path d="M68 80 H232 L250 114 H50 Z" fill="#ffe6ee"/><path d="M49 116 H251 L269 150 H31 Z" fill="#fff"/></g>
<g font-size="12" font-weight="800" text-anchor="middle"><text x="150" y="31" fill="#fff">Hoá học</text><text x="150" y="66" fill="#2a0a14">Sinh học</text><text x="150" y="102" fill="#2a0a14">Cơ giới, vật lí</text><text x="150" y="138" fill="#2a0a14">Canh tác (phòng là chính)</text></g>
<path d="M298 148 V20" stroke="#9b1c40" stroke-width="2.5"/><path d="M298 10 l-5 10 h10 z" fill="#9b1c40"/>
<g font-size="11" font-weight="700" fill="#9b1c40"><text x="306" y="24">khi cần</text><text x="306" y="146">ưu tiên</text></g>
</svg></figure>

<h3>III. Ý nghĩa của việc phòng trừ</h3>
<p>Bảo vệ cây trồng, hạn chế tác hại, giúp cây sinh trưởng tốt cho <b>năng suất cao, chất lượng tốt</b>; đồng thời <b>bảo vệ môi trường, hệ sinh thái và sức khoẻ con người</b>.</p>

<div class="key"><b class="lbl">Ghi nhớ</b>Năm biện pháp: <b>canh tác, cơ giới vật lí, sinh học, hoá học, IPM</b>. IPM phối hợp nhiều cách, giữ sâu bệnh <b>dưới ngưỡng thiệt hại kinh tế</b>, không nhằm diệt sạch.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Bẫy đèn, bắt tay, bọc quả là <b>cơ giới, vật lí</b>; thả ong kí sinh, phun chế phẩm Bt là <b>sinh học</b>; luân canh, vệ sinh đồng ruộng là <b>canh tác</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Bốn nguyên tắc IPM thường gặp: <b>trồng cây khoẻ; bảo vệ thiên địch; thăm đồng thường xuyên; nông dân trở thành chuyên gia</b>. Nếu phải phun thuốc, tuân thủ <b>4 đúng</b>: đúng thuốc, đúng liều lượng và nồng độ, đúng lúc, đúng cách; và giữ <b>thời gian cách li</b> trước thu hoạch.</div>
`,
      ex: [
        { q: 'Một ruộng rau cải bị sâu tơ ở mức thấp. Đề xuất cách xử lí theo hướng IPM.',
          a: '<p>Thăm đồng, đếm mật độ; ngắt bỏ lá có ổ trứng, sâu; đặt bẫy; trồng xen cà chua xua đuổi; bảo vệ ong kí sinh; nếu mật độ tăng, phun <b>chế phẩm Bt</b>. Chỉ dùng thuốc hoá học khi vượt ngưỡng thiệt hại, theo 4 đúng và đủ thời gian cách li.</p>' },
        { q: 'Vì sao phun một loại thuốc trừ sâu nhiều lần liên tiếp lại kém tác dụng dần?',
          a: '<p>Trong quần thể sâu có một số cá thể mang gene kháng; thuốc diệt sâu mẫn cảm, để lại cá thể kháng sinh sản. Qua nhiều thế hệ, tỉ lệ <b>sâu kháng thuốc tăng</b>, đồng thời thiên địch bị giết.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Dùng bẫy đèn để bắt bướm sâu đục thân là biện pháp', o: ['canh tác.', 'sinh học.', 'cơ giới, vật lí.', 'hoá học.'], a: 2, why: 'Bẫy là biện pháp cơ giới, vật lí.' },
        { t: 'mc', lv: 1, q: 'Biện pháp nào sau đây thuộc biện pháp canh tác?', o: ['Vệ sinh đồng ruộng, luân canh.', 'Thả ong mắt đỏ.', 'Phun thuốc hoá học.', 'Bẫy bả chua ngọt.'], a: 0, why: 'Vệ sinh đồng ruộng, luân canh là kĩ thuật canh tác.' },
        { t: 'mc', lv: 2, q: 'Nhược điểm nổi bật của biện pháp hoá học là', o: ['tác dụng quá chậm.', 'dễ làm sâu bệnh kháng thuốc, gây ô nhiễm.', 'không dùng được khi dịch bùng phát.', 'cần nuôi nhiều thiên địch.'], a: 1, why: 'Kháng thuốc, ô nhiễm là hạn chế lớn.' },
        { t: 'mc', lv: 2, q: 'Mục tiêu của quản lí dịch hại tổng hợp là', o: ['diệt sạch mọi côn trùng trên ruộng.', 'chỉ dùng thuốc hoá học liều cao.', 'không can thiệp gì vào ruộng.', 'giữ mật độ dịch hại dưới ngưỡng thiệt hại kinh tế.'], a: 3, why: 'IPM khống chế dịch hại ở mức chấp nhận được.' },
        { t: 'mc', lv: 3, q: 'Rầy bùng phát mật độ rất cao khi lúa đang trỗ, nguy cơ mất mùa. Cách xử lí hợp lí nhất lúc này là', o: ['chờ thiên địch tự tăng.', 'phun thuốc đặc trị theo nguyên tắc 4 đúng.', 'cắt bỏ toàn bộ bông.', 'tăng bón đạm.'], a: 1, why: 'Dịch bùng phát cần biện pháp hiệu quả nhanh, dùng đúng.' },
        { t: 'tf', lv: 2, q: 'Xét sâu, bệnh và phòng trừ.', it: [
          ['Bệnh hại có thể do nấm, vi khuẩn, virus.', 1, 'Đúng.'],
          ['Biện pháp sinh học có tác dụng lâu dài, thân thiện môi trường.', 1, 'Đúng.'],
          ['Biện pháp canh tác diệt sâu tức thì khi dịch bùng phát.', 0, 'Sai. Chủ yếu ngăn ngừa.'],
          ['Bón thừa đạm giúp cây chống bệnh tốt hơn.', 0, 'Sai. Thừa đạm làm cây mềm, dễ nhiễm bệnh.']
        ] }
      ]
    },
    {
      no: 16, title: 'Một số sâu hại cây trồng thường gặp và biện pháp phòng trừ',
      aim: 'Học xong bài này em cần: nhận biết sâu tơ, rầy nâu, sâu keo mùa thu, ruồi đục quả; nêu cách gây hại và biện pháp phòng trừ phù hợp.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Muốn trừ đúng phải <b>nhận mặt đúng</b>: con nào, ở giai đoạn nào, phá bằng cách <b>ăn</b> (sâu tơ, sâu keo), <b>chích hút</b> (rầy) hay <b>đục</b> (ruồi đục quả).</div>

<h3>I. Bốn loại sâu hại tiêu biểu</h3>
<div class="tbl"><table>
<thead><tr><th>Sâu</th><th>Nhận biết</th><th>Gây hại</th><th>Phòng trừ</th></tr></thead>
<tbody>
<tr><td><b>Sâu tơ hại rau</b><br><i>Plutella xylostella</i>, bộ Cánh vảy</td><td>Ngài dài dưới 10 mm, cánh trước nâu, giữa lưng có dải gợn sóng (đực trắng, cái vàng); trứng 0,4 – 0,5 mm vàng nhạt; sâu non xanh nhạt dài cỡ 10 mm; nhộng trong kén trắng</td><td>Sâu non ăn biểu bì lá; sâu lớn ăn thủng lá</td><td>Trồng xen rau họ cải với cây khác; bẫy; chế phẩm sinh học, thuốc BVTV đúng cách</td></tr>
<tr><td><b>Rầy nâu hại lúa</b><br><i>Nilaparvata lugens</i>, bộ Cánh đều</td><td>Trưởng thành nâu vàng 3 – 5 mm, có dạng cánh dài (phủ kín thân) và cánh ngắn (phủ khoảng 2/3 thân); trứng đẻ thành ổ; rầy non 5 tuổi</td><td><b>Chích hút nhựa</b> làm cây khô héo, hạt lép; mật độ cao gây <b>"cháy rầy"</b></td><td>Giống kháng; xử lí hạt, vệ sinh đồng ruộng, đúng thời vụ, bón cân đối; thả vịt, cá rô phi, bọ xít mù xanh; chế phẩm sinh học; thuốc đúng quy định</td></tr>
<tr><td><b>Sâu keo mùa thu</b><br><i>Spodoptera frugiperda</i>, bộ Cánh vảy</td><td>Ngài nâu xám, cánh sau vàng nhạt; trứng đẻ ổ phủ lông tơ; sâu non <b>đầu có vân hình chữ Y ngược</b>; nhộng nâu đỏ bóng, cuối bụng có đôi gai</td><td>Ăn thủng lỗ lớn trên lá, cắn gãy cờ, đục bắp ngô</td><td>Vệ sinh đồng ruộng, cày lật, luân canh với lúa nước; bẫy, ngắt ổ trứng; ong kí sinh, chế phẩm nấm xanh; thuốc khi cần</td></tr>
<tr><td><b>Ruồi đục quả</b><br><i>Bactrocera dorsalis</i>, bộ Hai cánh</td><td>Ruồi cỡ 1 cm, ngực có hai sọc vàng rộng, bụng có vân chữ T đen; sâu non (dòi) trắng đục, không chân</td><td>Quả có vết chích đen rồi nâu; thịt quả thối, quả rụng</td><td>Vệ sinh vườn, <b>bọc quả</b>, thu gom tiêu huỷ quả rụng; bẫy dẫn dụ; thuốc khi cần</td></tr>
</tbody></table></div>

<h3>II. Vòng đời</h3>
<figure class="fig"><svg viewBox="0 0 360 164" role="img" aria-label="Sâu tơ biến thái hoàn toàn qua trứng, sâu non, nhộng, ngài; rầy nâu biến thái không hoàn toàn qua trứng, rầy non, trưởng thành">
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><rect x="62" y="10" width="52" height="24"/><rect x="122" y="63" width="56" height="24"/><rect x="62" y="116" width="52" height="24"/><rect x="4" y="63" width="52" height="24"/></g>
<g fill="#ffd166" stroke="#2a0a14" stroke-width="2"><rect x="244" y="10" width="56" height="24"/><rect x="298" y="98" width="58" height="24"/><rect x="186" y="98" width="82" height="24"/></g>
<g stroke="#9b1c40" stroke-width="2" fill="none"><path d="M114 22 Q148 26 150 57"/><path d="M150 87 Q148 124 120 128"/><path d="M62 128 Q32 124 30 93"/><path d="M30 63 Q32 26 56 22"/><path d="M300 22 Q330 30 329 92"/><path d="M298 110 H275"/><path d="M219 98 Q212 30 238 22"/></g>
<g fill="#9b1c40"><path d="M150 63 l-5 -9 h10 z"/><path d="M114 128 l9 -5 v10 z"/><path d="M30 87 l-5 9 h10 z"/><path d="M62 22 l-9 -5 v10 z"/><path d="M329 98 l-5 -9 h10 z"/><path d="M268 110 l9 -5 v10 z"/><path d="M244 22 l-9 -5 v10 z"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="88" y="26">Trứng</text><text x="150" y="79">Sâu non</text><text x="88" y="132">Nhộng</text><text x="30" y="79">Ngài</text><text x="272" y="26">Trứng</text><text x="327" y="114">Rầy non</text><text x="227" y="114">Trưởng thành</text></g>
<g font-size="11" font-weight="700" fill="#9b1c40" text-anchor="middle"><text x="90" y="158">Sâu tơ: có nhộng</text><text x="272" y="158">Rầy nâu: không có nhộng</text></g>
</svg></figure>

<div class="key"><b class="lbl">Ghi nhớ</b><b>Cháy rầy</b> = rầy nâu; <b>chữ Y ngược</b> trên đầu = sâu keo mùa thu; <b>quả thối, rụng, có dòi</b> = ruồi đục quả; <b>lá cải thủng lỗ</b> = sâu tơ.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Với côn trùng biến thái hoàn toàn, giai đoạn phá hại mạnh thường là <b>sâu non</b>, không phải ngài. Rầy nâu thì <b>cả rầy non và trưởng thành</b> đều chích hút.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Rầy nâu còn là <b>môi giới truyền virus</b> gây bệnh vàng lùn, lùn xoắn lá ở lúa. Sâu keo mùa thu có thêm dấu hiệu <b>4 chấm đen xếp hình vuông</b> trên đốt bụng gần cuối. Hiểu vòng đời giúp chọn thời điểm diệt: ngắt ổ trứng, phun khi <b>sâu non tuổi nhỏ</b>.</div>
`,
      ex: [
        { q: 'Ruộng ngô có lá thủng lỗ lớn, trong loa kèn có sâu đầu có vân chữ Y ngược. Xác định sâu và đề xuất hai biện pháp không dùng thuốc hoá học.',
          a: '<p><b>Sâu keo mùa thu</b>. Biện pháp: ngắt ổ trứng, bắt sâu; đặt bẫy; thả ong kí sinh hoặc phun chế phẩm nấm xanh; vụ sau luân canh với lúa nước, cày lật đất.</p>' },
        { q: 'Vì sao bọc quả là biện pháp hiệu quả với ruồi đục quả?',
          a: '<p>Ruồi cái <b>đẻ trứng vào quả</b>; túi bọc ngăn ruồi chích đẻ trứng, nên không có dòi đục bên trong, đồng thời giảm phải phun thuốc, quả sạch hơn.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Hiện tượng lúa chết khô thành từng đám gọi là "cháy rầy" do', o: ['rầy nâu.', 'sâu tơ.', 'ruồi đục quả.', 'sâu keo mùa thu.'], a: 0, why: 'Rầy nâu chích hút nhựa ở mật độ cao.' },
        { t: 'mc', lv: 2, q: 'Dấu hiệu đặc trưng ở sâu non sâu keo mùa thu là', o: ['thân phủ kén trắng.', 'không có chân, móc miệng đen.', 'đầu có vân hình chữ Y ngược.', 'bụng có vân chữ T đen.'], a: 2, why: 'Vân chữ Y ngược trên đầu.' },
        { t: 'mc', lv: 2, q: 'Biện pháp phòng ruồi đục quả an toàn và hiệu quả ở vườn cây ăn quả là', o: ['để quả rụng nằm lại gốc.', 'bọc quả và thu gom tiêu huỷ quả rụng.', 'tưới ngập vườn liên tục.', 'bón thật nhiều đạm.'], a: 1, why: 'Ngăn đẻ trứng và cắt nguồn dòi.' },
        { t: 'mc', lv: 1, q: 'Sâu tơ gây hại chủ yếu trên', o: ['cây lúa.', 'cây ngô.', 'cây xoài.', 'rau họ cải.'], a: 3, why: 'Sâu tơ phá rau họ cải.' },
        { t: 'mc', lv: 3, q: 'Loài nào sau đây trong vòng đời <b>không</b> có giai đoạn nhộng?', o: ['Sâu tơ.', 'Sâu keo mùa thu.', 'Rầy nâu.', 'Ruồi đục quả.'], a: 2, why: 'Rầy nâu biến thái không hoàn toàn.' },
        { t: 'tf', lv: 2, q: 'Xét một số sâu hại.', it: [
          ['Rầy nâu chích hút nhựa cây lúa.', 1, 'Đúng.'],
          ['Thả vịt vào ruộng là một cách dùng thiên địch trừ rầy.', 1, 'Đúng.'],
          ['Sâu non ruồi đục quả có ba đôi chân rõ ràng.', 0, 'Sai. Sâu non (dòi) không có chân.'],
          ['Luân canh ngô với lúa nước giúp hạn chế sâu keo mùa thu.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 17, title: 'Một số bệnh hại cây trồng thường gặp và biện pháp phòng trừ',
      aim: 'Học xong bài này em cần: nêu tác nhân, đặc điểm nhận biết và biện pháp phòng trừ bệnh thán thư, vàng lá greening, đạo ôn, héo xanh vi khuẩn.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Chẩn bệnh cây giống khám bệnh người: <b>ai gây ra</b> (nấm hay vi khuẩn), <b>triệu chứng ở đâu</b>, <b>lây bằng đường nào</b> rồi mới chọn cách phòng.</div>

<h3>I. Bốn bệnh hại tiêu biểu</h3>
<div class="tbl"><table>
<thead><tr><th>Bệnh</th><th>Tác nhân</th><th>Nhận biết</th><th>Phòng trừ</th></tr></thead>
<tbody>
<tr><td><b>Thán thư</b></td><td><b>Nấm</b> <i>Colletotrichum</i></td><td>Đốm nhỏ từ mép lá lan thành mảng; chồi non thấm nước rồi nâu tối; hoa, quả có vết lõm chấm đen, đen dần và rụng</td><td>Vệ sinh đồng ruộng, thoát nước sau mưa, bón cân đối NPK, phun thuốc kịp thời</td></tr>
<tr><td><b>Vàng lá greening</b> (cây có múi)</td><td><b>Vi khuẩn</b> <i>Candidatus</i> Liberibacter asiaticus</td><td>Lá đốm vàng xanh loang lổ, gân sưng, lá rụng; quả nhỏ, méo, loang màu</td><td><b>Giống sạch bệnh</b>, tạo tán tỉa cành, bón hữu cơ cân đối, <b>trừ rầy chổng cánh</b>, cắt bỏ hoặc nhổ cây bệnh</td></tr>
<tr><td><b>Đạo ôn</b> (lúa)</td><td><b>Nấm</b> <i>Pyricularia oryzae</i></td><td>Trên lá: chấm nhỏ xanh mờ rồi thành vết <b>hình thoi</b>, giữa xám tro; cổ bông, cổ gié nâu xám, teo thắt</td><td>Giống chống chịu, xử lí hạt, dự tính dự báo, vệ sinh đồng ruộng, bón cân đối, phun phòng</td></tr>
<tr><td><b>Héo xanh vi khuẩn</b></td><td><b>Vi khuẩn</b> <i>Ralstonia solanacearum</i></td><td>Cây đang xanh bỗng héo; gốc thân sần sùi; cắt ngang có <b>dịch vi khuẩn</b>, ngâm đoạn thân vào nước thấy dịch chảy ra; nặng có sọc nâu</td><td>Giống kháng, khoẻ, sạch bệnh; vệ sinh; <b>ngâm nước hoặc cày phơi đất, luân canh lúa nước</b>; chế phẩm vi sinh đối kháng</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Nấm: <b>thán thư, đạo ôn</b>. Vi khuẩn: <b>greening, héo xanh</b>. Greening lây qua <b>rầy chổng cánh</b> và cây giống bệnh.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Greening do <b>vi khuẩn</b> (không phải virus), hiện <b>chưa có thuốc chữa</b>: quản lí bằng giống sạch bệnh, trừ môi giới và loại bỏ cây bệnh.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Phân biệt héo xanh vi khuẩn với héo vàng do nấm <i>Fusarium</i>: héo xanh héo nhanh khi lá còn xanh, đoạn thân nhúng nước tiết <b>dòng dịch trắng đục</b>; héo do <i>Fusarium</i> thường vàng lá từ dưới lên, bó mạch nâu, không có dòng dịch. Đạo ôn nặng khi <b>sương mù, trời âm u, bón thừa đạm</b>.</div>
`,
      ex: [
        { q: 'Vườn cam xuất hiện lá vàng loang lổ, quả nhỏ méo. Hãy nêu cách xử lí và phòng lây lan.',
          a: '<p>Nghi <b>vàng lá greening</b>: gửi mẫu xác định nếu được; cắt bỏ cành bệnh, nhổ tiêu huỷ cây bệnh nặng; phun trừ <b>rầy chổng cánh</b>; khử trùng dụng cụ; trồng mới bằng cây giống sạch bệnh, bón phân hữu cơ, tỉa tán thông thoáng.</p>' },
        { q: 'Vì sao bón thừa đạm trong vụ đông xuân làm bệnh đạo ôn nặng hơn?',
          a: '<p>Thừa đạm làm lá <b>mềm, xanh đậm, tán rậm</b>, độ ẩm trong ruộng cao, thành tế bào mỏng nên nấm dễ xâm nhập; thời tiết sương mù, âm u vụ đông xuân càng thuận lợi.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Tác nhân gây bệnh đạo ôn hại lúa là', o: ['virus.', 'nấm.', 'vi khuẩn.', 'tuyến trùng.'], a: 1, why: 'Nấm Pyricularia oryzae.' },
        { t: 'mc', lv: 1, q: 'Côn trùng môi giới truyền bệnh vàng lá greening trên cam là', o: ['rầy nâu.', 'ong mật.', 'bọ rùa.', 'rầy chổng cánh.'], a: 3, why: 'Rầy chổng cánh truyền vi khuẩn gây bệnh.' },
        { t: 'mc', lv: 2, q: 'Cắt ngang thân cây cà chua héo rồi ngâm vào nước thấy dịch trắng đục chảy ra. Đó là dấu hiệu của bệnh', o: ['thán thư.', 'đạo ôn.', 'héo xanh vi khuẩn.', 'vàng lá greening.'], a: 2, why: 'Dòng dịch vi khuẩn đặc trưng của héo xanh.' },
        { t: 'mc', lv: 2, q: 'Biện pháp nào góp phần phòng bệnh héo xanh vi khuẩn trên đất trồng cà chua?', o: ['Luân canh với lúa nước, để ruộng ngập một thời gian.', 'Trồng cà chua liên tục nhiều vụ.', 'Tưới thật đẫm và để đọng nước quanh gốc cây đang trồng.', 'Dùng hạt từ cây bệnh làm giống.'], a: 0, why: 'Ngập nước, luân canh làm giảm mật độ vi khuẩn trong đất.' },
        { t: 'mc', lv: 3, q: 'Vết bệnh trên lá lúa hình thoi, tâm xám tro, viền nâu; trời nhiều sương, ruộng bón nhiều đạm. Nên làm gì trước tiên?', o: ['Bón thêm đạm cho lá xanh lại.', 'Ngừng bón đạm, giữ nước, phun thuốc đặc trị nấm kịp thời.', 'Rút cạn nước rồi bỏ ruộng.', 'Thả cá rô phi để ăn nấm.'], a: 1, why: 'Đó là đạo ôn: ngừng đạm và trừ nấm sớm.' },
        { t: 'tf', lv: 2, q: 'Xét bệnh hại cây trồng.', it: [
          ['Bệnh thán thư do nấm gây ra.', 1, 'Đúng.'],
          ['Trồng cây giống sạch bệnh là biện pháp quan trọng chống greening.', 1, 'Đúng.'],
          ['Bệnh héo xanh vi khuẩn do một loại nấm gây ra.', 0, 'Sai. Do vi khuẩn Ralstonia solanacearum.'],
          ['Greening đã có thuốc đặc trị khỏi hoàn toàn.', 0, 'Sai. Chủ yếu phòng và loại bỏ cây bệnh.']
        ] }
      ]
    },
    {
      no: 18, title: 'Ứng dụng công nghệ vi sinh trong phòng trừ sâu, bệnh hại cây trồng',
      aim: 'Học xong bài này em cần: nêu khái niệm, quy trình sản xuất, tác dụng và cách sử dụng chế phẩm vi khuẩn, virus, nấm trong phòng trừ sâu, bệnh.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Cho "vi sinh vật chuyên đánh sâu" sinh sôi trong nhà máy rồi thả ra đồng: <b>vi khuẩn phá ruột, virus làm rối loạn trao đổi chất, nấm mọc trong thân sâu</b>.</div>

<h3>I. Ba loại chế phẩm</h3>
<div class="tbl"><table>
<thead><tr><th></th><th>Vi khuẩn trừ sâu</th><th>Virus trừ sâu</th><th>Nấm trừ sâu, bệnh</th></tr></thead>
<tbody>
<tr><td><b>Khái niệm</b></td><td>Chứa vi khuẩn gây độc cho sâu</td><td>Chứa virus gây bệnh cho sâu</td><td>Chứa nấm gây bệnh cho sâu hoặc đối kháng nấm bệnh</td></tr>
<tr><td><b>Tác dụng</b></td><td>Tổn thương màng ruột; sâu chán ăn, chết sau <b>2 – 4 ngày</b></td><td>Rối loạn trao đổi chất; ngừng ăn, chết sau <b>2 – 5 ngày</b></td><td>Xâm nhập khoang cơ thể, tiết độc tố; chết sau <b>2 – 7 ngày</b>. Nấm trừ bệnh: <b>cạnh tranh dinh dưỡng, tiết kháng sinh, enzyme</b></td></tr>
<tr><td><b>Dùng cho</b></td><td>Sâu róm thông, sâu tơ, sâu khoang</td><td>Sâu hại bông, thuốc lá, sâu róm thông</td><td>Bọ hung hại mía, rầy nâu, bọ cánh cứng khoai tây; bệnh lở cổ rễ cà chua, khoai tây</td></tr>
<tr><td><b>Cách dùng</b></td><td>Pha theo hướng dẫn, phun hoặc rắc khi <b>sâu non mới nở</b></td><td>Phun trực tiếp lên cây bị hại</td><td>Phun trực tiếp, hoặc trộn phân hữu cơ rắc quanh gốc rồi xới nhẹ lấp lên</td></tr>
</tbody></table></div>

<h3>II. Quy trình sản xuất</h3>
<div class="tbl"><table>
<thead><tr><th>Bước</th><th>Vi khuẩn</th><th>Virus</th><th>Nấm</th></tr></thead>
<tbody>
<tr><td>1</td><td>Sản xuất giống cấp 1</td><td>Chuẩn bị giống virus</td><td>Sản xuất giống cấp 1</td></tr>
<tr><td>2</td><td>Sản xuất giống cấp 2</td><td><b>Lây nhiễm virus lên vật chủ</b></td><td>Sản xuất giống cấp 2</td></tr>
<tr><td>3</td><td>Lên men tăng sinh khối</td><td><b>Nuôi vật chủ</b> để virus tăng sinh khối</td><td>Lên men tăng sinh khối</td></tr>
<tr><td>4</td><td>Sấy khô, nghiền</td><td><b>Nghiền, lọc, li tâm</b> lấy dịch</td><td>Sấy khô</td></tr>
<tr><td>5</td><td colspan="3">Phối trộn cơ chất, phụ gia</td></tr>
<tr><td>6</td><td colspan="3">Đóng gói, bảo quản</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Chết sau: vi khuẩn <b>2–4</b> ngày, virus <b>2–5</b>, nấm <b>2–7</b>. Khác biệt lớn nhất: virus <b>chỉ nhân lên trong tế bào vật chủ sống</b> nên phải nuôi sâu, còn vi khuẩn, nấm lên men trong môi trường nhân tạo.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Chế phẩm vi sinh <b>không giết sâu tức thì</b>: sâu ngừng ăn trước, chết sau vài ngày. Phun đúng lúc sâu còn nhỏ; tránh phun lúc nắng gắt vì tia UV làm chết vi sinh vật.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Chế phẩm quen gặp: <b>Bt</b> (<i>Bacillus thuringiensis</i>, tinh thể protein độc chỉ hoạt hoá trong ruột kiềm của sâu nên an toàn với người); <b>NPV</b> (virus đa diện nhân, sâu chết treo ngược); nấm <b>bạch cương</b> <i>Beauveria</i> (mốc trắng), nấm <b>xanh</b> <i>Metarhizium</i>; nấm <b><i>Trichoderma</i></b> đối kháng nấm gây thối rễ. Gene độc tố Bt được chuyển vào <b>ngô Bt, bông Bt</b>.</div>
`,
      ex: [
        { q: 'So sánh quy trình sản xuất chế phẩm virus và chế phẩm nấm trừ sâu.',
          a: '<p>Giống: đều bắt đầu từ giống, tăng sinh khối, phối trộn cơ chất phụ gia, đóng gói bảo quản. Khác: virus phải <b>lây nhiễm và nhân nuôi trên vật chủ sống</b>, sau đó nghiền, lọc, li tâm lấy dịch; nấm được nhân giống cấp 1, cấp 2, <b>lên men</b> trong môi trường nhân tạo rồi sấy khô.</p>' },
        { q: 'Vì sao nên phun chế phẩm sinh học vào chiều mát khi sâu non mới nở?',
          a: '<p>Sâu non tuổi nhỏ ăn nhiều lá có chế phẩm và dễ nhiễm bệnh; chiều mát ít tia tử ngoại, ẩm hơn nên vi sinh vật <b>sống lâu, phát huy tác dụng</b>.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Chế phẩm Bt (<i>Bacillus thuringiensis</i>) thuộc loại chế phẩm', o: ['virus.', 'nấm.', 'hoá học.', 'vi khuẩn.'], a: 3, why: 'Bacillus là vi khuẩn.' },
        { t: 'mc', lv: 2, q: 'Trong sản xuất chế phẩm virus trừ sâu, virus được nhân lên', o: ['trên vật chủ sống (sâu nuôi).', 'trong nồi nước đường vô trùng.', 'trên giấy lọc khô.', 'trong dung dịch muối đậm đặc.'], a: 0, why: 'Virus chỉ nhân lên trong tế bào sống.' },
        { t: 'mc', lv: 2, q: 'Thời điểm phun chế phẩm vi khuẩn trừ sâu hiệu quả nhất là', o: ['khi sâu đã hoá nhộng.', 'sau khi thu hoạch.', 'khi sâu non mới nở.', 'khi chỉ còn ngài bay.'], a: 2, why: 'Sâu non tuổi nhỏ mẫn cảm và ăn nhiều.' },
        { t: 'mc', lv: 2, q: 'Cơ chế của chế phẩm nấm trừ bệnh cây là', o: ['làm cây ngừng quang hợp.', 'cạnh tranh dinh dưỡng, tiết kháng sinh, enzyme tiêu diệt mầm bệnh.', 'tăng nhiệt độ đất lên 70 °C.', 'bịt kín lỗ khí của lá.'], a: 1, why: 'Nấm đối kháng ức chế vi sinh vật gây bệnh.' },
        { t: 'mc', lv: 3, q: 'Bước nào <b>giống nhau</b> trong quy trình sản xuất cả ba loại chế phẩm?', o: ['Lây nhiễm lên vật chủ.', 'Nghiền, lọc, li tâm lấy dịch.', 'Sản xuất giống cấp 2.', 'Phối trộn cơ chất, phụ gia.'], a: 3, why: 'Cả ba đều phối trộn cơ chất, phụ gia rồi đóng gói.' },
        { t: 'tf', lv: 2, q: 'Xét chế phẩm sinh học trừ sâu, bệnh.', it: [
          ['Chế phẩm vi khuẩn làm sâu tổn thương ruột, chán ăn.', 1, 'Đúng.'],
          ['Chế phẩm vi sinh ít độc với môi trường và loài có ích.', 1, 'Đúng.'],
          ['Chế phẩm nấm làm sâu chết ngay tức thì khi vừa phun.', 0, 'Sai. Sâu chết sau vài ngày.'],
          ['Có thể trộn chế phẩm nấm với phân hữu cơ rắc quanh gốc.', 1, 'Đúng.']
        ] }
      ]
    }
  ]
});
