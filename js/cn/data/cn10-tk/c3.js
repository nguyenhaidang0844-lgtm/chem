/* Công nghệ 10 · Thiết kế và Công nghệ · Chương 3 Thiết kế kĩ thuật (Bài 17–21) và bài Tổng ôn. Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: bản tóm tắt tự động các trang lí thuyết (VietJack, Loigiaihay) đối chiếu với bộ trắc nghiệm chương 3; số bước, số nhóm, số nguyên tắc khớp ở cả hai nguồn.
   Chỗ hai nguồn lệch nhau (số giai đoạn khái quát ở Bài 17: 3 hay 4; cách dịch A/M của SCAMPER) đã ghi chú ngay trong bài. */
CN.chapter({
  book: 'cn10-tk', ch: 3, title: 'Thiết kế kĩ thuật',
  lead: 'Khái niệm, vai trò và nghề thiết kế kĩ thuật; quy trình thiết kế 7 bước; các yếu tố ảnh hưởng; các nguyên tắc thiết kế; phương pháp và phương tiện hỗ trợ; cuối chương là bài tổng ôn cả sách.',
  lessons: [
    {
      no: 17, title: 'Khái quát về thiết kế kĩ thuật',
      aim: 'Học xong bài này em cần: nêu được khái niệm thiết kế kĩ thuật, hai vai trò của nó và các giai đoạn khái quát của hoạt động thiết kế; kể tên, mô tả được một số nghề liên quan đến thiết kế và những yêu cầu chung đối với người làm nghề.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Trước khi một chiếc ghế, một ngôi nhà hay một bộ quần áo được làm ra thật, có người phải <b>nghĩ ra nó trên giấy hoặc trên máy tính</b>: dùng để làm gì, hình dạng thế nào, làm bằng gì. Công việc đó là <b>thiết kế kĩ thuật</b>. Bài này trả lời ba câu hỏi: thiết kế kĩ thuật là gì, để làm gì, và ai làm công việc ấy.</div>

<h3>I. Hoạt động thiết kế kĩ thuật</h3>
<div class="box"><p><b>Thiết kế kĩ thuật</b> là hoạt động đặc thù của người làm kĩ thuật (kĩ sư), nhằm <b>phát hiện và giải quyết vấn đề, nhu cầu trong thực tiễn</b>, dựa trên <b>toán học, khoa học tự nhiên và công nghệ hiện có</b>. Kết quả của hoạt động này là các <b>giải pháp và sản phẩm công nghệ</b>.</p></div>
<ul>
<li>Thiết kế kĩ thuật nhìn vấn đề một cách <b>tổng thể, có hệ thống</b>: không chỉ nghĩ đến hình dáng mà còn nghĩ đến chức năng, vật liệu, cách chế tạo và cách sử dụng.</li>
</ul>
<p>Về khái quát, hoạt động thiết kế đi qua <b>ba giai đoạn</b>:</p>
<ol>
<li><b>Xác định vấn đề</b> cần giải quyết.</li>
<li><b>Đề xuất, lựa chọn và thực hiện giải pháp.</b></li>
<li><b>Thử nghiệm, đánh giá và điều chỉnh</b> giải pháp.</li>
</ol>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Bài này chỉ nêu <b>ba giai đoạn khái quát</b>; quy trình <b>chi tiết gồm 7 bước</b> nằm ở Bài 18. Một số tài liệu tách thành bốn bước (xác định vấn đề; đề xuất giải pháp; lựa chọn và thực hiện; đánh giá và hiệu chỉnh). Hai cách chia này mô tả cùng một việc, nên khi làm bài hãy bám cách chia trong sách của em và đọc kĩ câu hỏi đang hỏi "mấy giai đoạn" hay "mấy bước".</div>

<h3>II. Vai trò và ý nghĩa của thiết kế kĩ thuật</h3>
<div class="tbl narrow"><table>
<thead><tr><th>Vai trò</th><th>Biểu hiện</th></tr></thead>
<tbody>
<tr><td><b>Phát triển sản phẩm</b></td><td>Tạo ra nhiều loại sản phẩm, từ đơn giản đến phức tạp, đáp ứng mọi mặt của đời sống; làm cuộc sống tiện nghi hơn và thúc đẩy xã hội phát triển</td></tr>
<tr><td><b>Phát triển công nghệ</b></td><td>Công nghệ được cải tiến liên tục; công nghệ mới ngày càng có nhiều ưu điểm hơn công nghệ trước</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Thiết kế kĩ thuật có <b>hai vai trò chủ yếu: phát triển sản phẩm và phát triển công nghệ</b>.</div>

<h3>III. Nghề nghiệp liên quan đến thiết kế</h3>
<h4>1. Đặc điểm chung</h4>
<ul>
<li>Người làm nghề cần kiến thức <b>nhiều lĩnh vực</b>, chủ yếu là toán học, khoa học, công nghệ và nghệ thuật; công việc thiên về <b>lao động trí óc</b>.</li>
<li>Năm yêu cầu chung: <b>tư duy không gian và lập luận logic</b>; <b>năng lực giải quyết vấn đề</b>; <b>năng lực sáng tạo</b>; <b>năng lực thẩm mĩ</b>; <b>sử dụng thành thạo phần mềm đồ họa</b> hỗ trợ thiết kế.</li>
</ul>
<h4>2. Một số nghề tiêu biểu</h4>
<div class="tbl"><table>
<thead><tr><th>Nghề</th><th>Công việc chính</th><th>Nơi làm việc thường gặp</th></tr></thead>
<tbody>
<tr><td><b>Kiến trúc sư xây dựng (công trình)</b></td><td>Thiết kế công trình thương mại, công nghiệp, nghiên cứu, khu dân cư, khu giải trí; lập kế hoạch, giám sát thi công, bảo trì, khôi phục</td><td>Công ty xây dựng, kiến trúc, tư vấn thiết kế; đơn vị quản lí, quy hoạch đô thị</td></tr>
<tr><td><b>Kiến trúc sư cảnh quan</b></td><td>Thiết kế và quy hoạch cảnh quan, không gian mở ngoài trời (công viên, sân vườn, khuôn viên)</td><td>Công ty kiến trúc, tư vấn, cây xanh, thiết kế cảnh quan</td></tr>
<tr><td><b>Nhà thiết kế nội thất</b></td><td>Thiết kế không gian bên trong nhà ở và công trình, tạo môi trường sống, làm việc tiện nghi, đẹp</td><td>Công ty kiến trúc, nội thất; khách sạn, khu nghỉ dưỡng, nhà hát</td></tr>
<tr><td><b>Nhà thiết kế sản phẩm</b></td><td>Thiết kế hình thức các sản phẩm hằng ngày sao cho hấp dẫn, hiệu quả, kinh tế</td><td>Công ty sản xuất, chế tạo</td></tr>
<tr><td><b>Nhà thiết kế thời trang</b></td><td>Thiết kế quần áo, phụ kiện, giày dép; vẽ phác thảo, chọn vật liệu, họa tiết, hướng dẫn sản xuất</td><td>Công ty dệt may, thời trang; đơn vị xuất khẩu, bán lẻ; tạp chí thời trang</td></tr>
</tbody></table></div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Phân biệt theo <b>đối tượng thiết kế</b>: kiến trúc sư xây dựng lo <b>công trình</b>; kiến trúc sư cảnh quan lo <b>không gian ngoài trời</b>; nhà thiết kế nội thất lo <b>không gian bên trong</b>; nhà thiết kế sản phẩm lo <b>vẻ ngoài của sản phẩm hằng ngày</b>; nhà thiết kế thời trang lo <b>quần áo, giày dép, phụ kiện</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Thiết kế kĩ thuật khác với vẽ đẹp thuần túy ở chỗ luôn bị <b>ràng buộc</b> bởi chức năng, an toàn, chi phí, vật liệu và công nghệ sẵn có (Bài 19 phân tích kĩ các ràng buộc này). Một thiết kế tốt phải <b>đạt yêu cầu kĩ thuật trước, rồi mới tối ưu về hình thức</b>. Khi tư vấn nghề, hãy gắn từng yêu cầu chung (tư duy không gian, sáng tạo, thẩm mĩ, phần mềm đồ họa) với một việc cụ thể trong nghề đó thay vì chỉ liệt kê.</div>
`,
      ex: [
        { q: 'Xếp mỗi việc sau vào vai trò phù hợp của thiết kế kĩ thuật (phát triển sản phẩm hay phát triển công nghệ): (a) nhóm kĩ sư thiết kế mẫu điện thoại có màn hình gập; (b) nhóm kĩ sư cải tiến cách sản xuất pin để pin sạc nhanh và bền hơn.',
          a: '<ul><li>(a) <b>Phát triển sản phẩm</b>: tạo ra một sản phẩm mới đáp ứng nhu cầu của người dùng.</li><li>(b) <b>Phát triển công nghệ</b>: cải tiến cách làm (công nghệ sản xuất pin) để có ưu điểm hơn trước.</li></ul>' },
        { q: 'Một bạn học giỏi hình học không gian, thích vẽ và muốn thiết kế khuôn viên, công viên. Nghề nào phù hợp? Nêu hai yêu cầu chung của nghề thiết kế mà bạn đã có hoặc cần rèn luyện.',
          a: '<p>Nghề phù hợp: <b>kiến trúc sư cảnh quan</b> (thiết kế không gian mở ngoài trời). Hai yêu cầu: <b>tư duy không gian và lập luận logic</b> (bạn đã có); <b>năng lực thẩm mĩ</b> hoặc <b>sử dụng thành thạo phần mềm đồ họa</b> (cần rèn luyện).</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Thiết kế kĩ thuật là hoạt động nhằm phát hiện và giải quyết vấn đề, nhu cầu trong thực tiễn dựa trên', o: ['ý thích riêng của người thiết kế.', 'toán học, khoa học tự nhiên và công nghệ hiện có.', 'kinh nghiệm dân gian là chính.', 'các sản phẩm đã có sẵn trên thị trường.'], a: 1, why: 'Thiết kế kĩ thuật vận dụng toán học, khoa học tự nhiên và công nghệ hiện có để giải quyết vấn đề, nhu cầu thực tiễn.' },
        { t: 'mc', lv: 1, q: 'Thiết kế kĩ thuật có hai vai trò chủ yếu là', o: ['quảng cáo sản phẩm và mở rộng thị trường.', 'tăng giá bán và giảm chi phí nhân công.', 'bảo hành và sửa chữa sản phẩm.', 'phát triển sản phẩm và phát triển công nghệ.'], a: 3, why: 'Hai vai trò chủ yếu của thiết kế kĩ thuật là phát triển sản phẩm và phát triển công nghệ.' },
        { t: 'mc', lv: 1, q: 'Kết quả của hoạt động thiết kế kĩ thuật là', o: ['các giải pháp và sản phẩm công nghệ.', 'chỉ các bản vẽ mĩ thuật.', 'chỉ máy móc và thiết bị.', 'chỉ các tài liệu quảng cáo.'], a: 0, why: 'Kết quả của thiết kế kĩ thuật là các giải pháp và sản phẩm công nghệ.' },
        { t: 'mc', lv: 2, q: 'Nghề thiết kế và quy hoạch không gian mở ngoài trời như công viên, sân vườn, khuôn viên là', o: ['nhà thiết kế nội thất.', 'nhà thiết kế thời trang.', 'kiến trúc sư cảnh quan.', 'nhà thiết kế sản phẩm.'], a: 2, why: 'Kiến trúc sư cảnh quan thiết kế và quy hoạch cảnh quan, không gian mở ngoài trời. Nhà thiết kế nội thất lo không gian bên trong.' },
        { t: 'mc', lv: 2, q: 'Yêu cầu nào sau đây KHÔNG thuộc các yêu cầu chung đối với người làm nghề thiết kế?', o: ['Tư duy không gian và lập luận logic.', 'Năng lực sáng tạo.', 'Năng lực thẩm mĩ.', 'Có sức khỏe để làm việc nặng nhọc ngoài công trường mỗi ngày.'], a: 3, why: 'Nghề thiết kế thiên về lao động trí óc: cần tư duy không gian, logic, giải quyết vấn đề, sáng tạo, thẩm mĩ và dùng phần mềm đồ họa; không yêu cầu sức khỏe làm việc nặng nhọc.' },
        { t: 'mc', lv: 3, q: 'Một nhóm học sinh muốn làm giá để sách tiện lợi cho bàn học. Việc đầu tiên nhóm cần làm trong hoạt động thiết kế là', o: ['mua vật liệu và bắt tay chế tạo ngay.', 'xác định rõ vấn đề, nhu cầu cần giải quyết.', 'lập hồ sơ kĩ thuật hoàn chỉnh.', 'sản xuất hàng loạt để bán.'], a: 1, why: 'Hoạt động thiết kế bắt đầu từ xác định vấn đề, nhu cầu cần giải quyết; chế tạo và lập hồ sơ đến sau.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về thiết kế kĩ thuật và nghề thiết kế.', it: [
          ['Thiết kế kĩ thuật có hai vai trò chủ yếu là phát triển sản phẩm và phát triển công nghệ.', 1, 'Đúng. Đây là hai vai trò chủ yếu được nêu trong bài.'],
          ['Thiết kế kĩ thuật chỉ cần quan tâm đến hình thức đẹp, không cần dựa trên khoa học và công nghệ.', 0, 'Sai. Thiết kế kĩ thuật dựa trên toán học, khoa học tự nhiên và công nghệ hiện có.'],
          ['Nhà thiết kế nội thất thiết kế không gian bên trong của nhà ở và công trình.', 1, 'Đúng. Không gian ngoài trời là việc của kiến trúc sư cảnh quan.'],
          ['Nhà thiết kế thời trang chủ yếu thiết kế quy hoạch công viên, sân vườn.', 0, 'Sai. Nhà thiết kế thời trang thiết kế quần áo, giày dép, phụ kiện; quy hoạch công viên, sân vườn là việc của kiến trúc sư cảnh quan.']
        ] }
      ]
    },
    {
      no: 18, title: 'Quy trình thiết kế kĩ thuật',
      aim: 'Học xong bài này em cần: kể đúng tên và thứ tự 7 bước của quy trình thiết kế kĩ thuật; nêu được việc làm và kết quả của từng bước; hiểu tính lặp của quy trình, vai trò của nguyên mẫu và hồ sơ kĩ thuật; vận dụng sắp xếp các việc theo đúng bước khi giải quyết một vấn đề cụ thể.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Quy trình thiết kế đi từ <b>"có vấn đề"</b> đến <b>"có giải pháp làm được"</b>. Ví dụ xuyên suốt của bài là <b>thiết kế giá đỡ điện thoại</b> để xem phim, học trực tuyến: mỗi bước đều có một việc cụ thể và một kết quả cầm nắm được.</div>

<h3>I. Khái quát về quy trình thiết kế kĩ thuật</h3>
<div class="box"><p><b>Quy trình thiết kế kĩ thuật</b> là chuỗi các bước đi từ <b>xác định vấn đề</b> đến <b>đưa ra giải pháp hoàn chỉnh</b>. Quy trình gồm <b>7 bước</b>; trong quá trình làm, một số hoạt động được <b>lặp đi lặp lại</b>, nhất là khi kiểm chứng chưa đạt.</p></div>
<figure class="fig"><svg viewBox="0 0 440 520" width="440" role="img" aria-label="Sơ đồ bảy bước của quy trình thiết kế kĩ thuật, có đường quay lại từ bước kiểm chứng">
<defs><marker id="arw-l18" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#2a0a14"/></marker><marker id="arw-l18r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#c8301a"/></marker></defs>
<g stroke="#2a0a14" stroke-width="3">
<rect x="20" y="20" width="270" height="50" fill="#fff3f7"/><rect x="20" y="92" width="270" height="50" fill="#ffe6ee"/><rect x="20" y="164" width="270" height="50" fill="#fff3f7"/><rect x="20" y="236" width="270" height="50" fill="#ffe6ee"/><rect x="20" y="308" width="270" height="50" fill="#fff3f7"/><rect x="20" y="380" width="270" height="50" fill="#ffe6ee"/><rect x="20" y="452" width="270" height="50" fill="#fff3f7"/>
</g>
<g stroke="#2a0a14" stroke-width="3" fill="#7a1633">
<rect x="20" y="20" width="44" height="50"/><rect x="20" y="92" width="44" height="50"/><rect x="20" y="164" width="44" height="50"/><rect x="20" y="236" width="44" height="50"/><rect x="20" y="308" width="44" height="50"/><rect x="20" y="380" width="44" height="50"/><rect x="20" y="452" width="44" height="50"/>
</g>
<g font-size="22" font-weight="800" fill="#ffffff" text-anchor="middle"><text x="42" y="54">1</text><text x="42" y="126">2</text><text x="42" y="198">3</text><text x="42" y="270">4</text><text x="42" y="342">5</text><text x="42" y="414">6</text><text x="42" y="486">7</text></g>
<g font-size="15" font-weight="700" fill="#2a0a14"><text x="76" y="51">Xác định vấn đề</text><text x="76" y="123">Tìm hiểu tổng quan</text><text x="76" y="195">Xác định yêu cầu</text><text x="76" y="256">Đề xuất, đánh giá</text><text x="76" y="277">và lựa chọn giải pháp</text><text x="76" y="339">Xây dựng nguyên mẫu</text><text x="76" y="411">Kiểm chứng giải pháp</text><text x="76" y="483">Lập hồ sơ kĩ thuật</text></g>
<g stroke="#2a0a14" stroke-width="3"><line x1="155" y1="70" x2="155" y2="91" marker-end="url(#arw-l18)"/><line x1="155" y1="142" x2="155" y2="163" marker-end="url(#arw-l18)"/><line x1="155" y1="214" x2="155" y2="235" marker-end="url(#arw-l18)"/><line x1="155" y1="286" x2="155" y2="307" marker-end="url(#arw-l18)"/><line x1="155" y1="358" x2="155" y2="379" marker-end="url(#arw-l18)"/><line x1="155" y1="430" x2="155" y2="451" marker-end="url(#arw-l18)"/></g>
<path d="M290 405 H322 V261 H294" fill="none" stroke="#c8301a" stroke-width="3" stroke-dasharray="8 5" marker-end="url(#arw-l18r)"/>
<g font-size="13" font-weight="700" fill="#c8301a"><text x="334" y="322">Chưa đạt:</text><text x="334" y="340">điều chỉnh,</text><text x="334" y="358">thử lại</text></g>
</svg><figcaption>Bảy bước của quy trình thiết kế. Đường nét đứt: nếu kiểm chứng chưa đạt yêu cầu thì điều chỉnh giải pháp hoặc nguyên mẫu rồi thử lại; chỉ khi đạt mới lập hồ sơ kĩ thuật.</figcaption></figure>

<h3>II. Nội dung các bước</h3>
<div class="tbl"><table>
<thead><tr><th class="c">Bước</th><th>Tên bước</th><th>Việc phải làm</th><th>Kết quả đầu ra</th><th>Ví dụ: giá đỡ điện thoại</th></tr></thead>
<tbody>
<tr><td class="c"><b>1</b></td><td><b>Xác định vấn đề</b></td><td>Làm rõ vấn đề hoặc nhu cầu: ai gặp vấn đề, vì sao cần giải quyết</td><td>Vấn đề được phát biểu rõ ràng</td><td>Điện thoại để trên bàn hay trượt, xem phim phải cúi cổ</td></tr>
<tr><td class="c"><b>2</b></td><td><b>Tìm hiểu tổng quan</b></td><td>Nghiên cứu kiến thức khoa học, công nghệ liên quan; đối tượng sử dụng; các giải pháp đã có</td><td>Cơ sở kiến thức và thông tin về giải pháp hiện có</td><td>Xem các loại giá đỡ đang bán, hỏi bạn bè đã dùng loại nào</td></tr>
<tr><td class="c"><b>3</b></td><td><b>Xác định yêu cầu</b></td><td>Đề ra yêu cầu và tiêu chí thiết kế: chức năng, tiêu chuẩn, giới hạn kích thước, khối lượng; vấn đề tài chính, môi trường, an toàn, thẩm mĩ</td><td>Danh sách yêu cầu, tiêu chí</td><td>Gập gọn được, giữ vững máy nặng khoảng 200 g, giá dưới 30 nghìn đồng</td></tr>
<tr><td class="c"><b>4</b></td><td><b>Đề xuất, đánh giá và lựa chọn giải pháp</b></td><td>Đề xuất nhiều giải pháp, đánh giá mức phù hợp với yêu cầu và nguồn lực (tài chính, công nghệ, thiết bị, nhân lực), chọn giải pháp tốt nhất, nêu ưu điểm, hạn chế và cách khắc phục</td><td>Giải pháp được chọn kèm phân tích ưu, nhược điểm</td><td>So sánh ba phương án (bìa cứng gấp, dây thép uốn, gỗ ghép) rồi chọn một</td></tr>
<tr><td class="c"><b>5</b></td><td><b>Xây dựng nguyên mẫu</b></td><td>Làm phiên bản hoạt động của giải pháp đã chọn, thường bằng vật liệu khác sản phẩm cuối để nhanh và ít tốn kém</td><td>Nguyên mẫu</td><td>Làm thử một giá đỡ bằng bìa cứng</td></tr>
<tr><td class="c"><b>6</b></td><td><b>Kiểm chứng giải pháp</b></td><td>Thử nghiệm nguyên mẫu xem đáp ứng yêu cầu đến đâu; chưa đạt thì điều chỉnh giải pháp hoặc nguyên mẫu rồi thử lại</td><td>Kết quả thử nghiệm; giải pháp đã điều chỉnh</td><td>Đặt máy lên thử, thấy giá hơi nghiêng thì gia cố chân đế</td></tr>
<tr><td class="c"><b>7</b></td><td><b>Lập hồ sơ kĩ thuật</b></td><td>Tổng hợp hồ sơ thể hiện hình dạng, kết cấu, thông số kĩ thuật và quy trình công nghệ để chế tạo; nếu sản phẩm mới, sáng tạo thì có thể công bố hoặc đăng kí sáng chế</td><td>Hồ sơ kĩ thuật</td><td>Bản vẽ chi tiết, bản vẽ lắp, bảng kê, hướng dẫn làm</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Thứ tự <b>7 bước</b>: <b>Xác định vấn đề → Tìm hiểu tổng quan → Xác định yêu cầu → Đề xuất, đánh giá, lựa chọn giải pháp → Xây dựng nguyên mẫu → Kiểm chứng giải pháp → Lập hồ sơ kĩ thuật.</b> Mẹo nhớ bảy từ khóa: <b>Vấn đề – Tổng quan – Yêu cầu – Giải pháp – Nguyên mẫu – Kiểm chứng – Hồ sơ</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>
<ul>
<li><b>Nguyên mẫu</b> không nhất thiết làm bằng đúng vật liệu của sản phẩm cuối; nó là bản <b>chạy thử</b>, ưu tiên nhanh và rẻ.</li>
<li><b>Hồ sơ kĩ thuật</b> là bước <b>cuối cùng (bước 7)</b>, đến sau kiểm chứng; kiểm chứng không phải bước cuối.</li>
<li><b>Xác định yêu cầu</b> (bước 3) đứng <b>sau</b> tìm hiểu tổng quan và <b>trước</b> đề xuất giải pháp.</li>
<li>Quy trình <b>không đi một chiều</b>: kiểm chứng chưa đạt thì phải quay lại điều chỉnh rồi thử lại.</li>
<li>Bài 17 nêu ba giai đoạn <b>khái quát</b>; bài này là <b>7 bước chi tiết</b>. Đừng lẫn hai cách đếm.</li>
</ul>
</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Vì sao <b>yêu cầu phải có trước khi đề xuất giải pháp</b>? Vì có tiêu chí thì mới đánh giá, so sánh và chọn được giải pháp một cách có căn cứ, tránh chọn theo cảm tính. Vì sao <b>phải làm nguyên mẫu trước khi lập hồ sơ</b>? Vì lỗi phát hiện ở nguyên mẫu rẻ và dễ sửa hơn nhiều so với lỗi phát hiện sau khi đã sản xuất hàng loạt. Khi giải bài tự luận về quy trình, hãy trả lời theo mạch <b>việc làm → kết quả đầu ra → vì sao cần</b> cho từng bước liên quan.</div>
`,
      ex: [
        { q: 'Sắp xếp các việc sau theo đúng thứ tự của quy trình thiết kế giá đỡ điện thoại: (a) vẽ bản vẽ chi tiết, bản vẽ lắp và ghi cách chế tạo; (b) khảo sát các loại giá đỡ đang bán; (c) làm thử một giá đỡ bằng bìa cứng; (d) đặt ra yêu cầu: gập gọn được, giữ vững máy nặng 200 g; (e) đặt máy lên giá thử và quan sát độ vững; (f) nhận ra điện thoại để trên bàn hay trượt, khó xem; (g) chọn phương án uốn dây thép sau khi so sánh ba phương án.',
          a: '<p><b>f → b → d → g → c → e → a</b>, tương ứng bước 1 (xác định vấn đề), 2 (tìm hiểu tổng quan), 3 (xác định yêu cầu), 4 (lựa chọn giải pháp), 5 (nguyên mẫu), 6 (kiểm chứng), 7 (hồ sơ kĩ thuật).</p>' },
        { q: 'Nhóm thử nguyên mẫu thấy giá đỡ chưa giữ vững được máy nặng 200 g như yêu cầu đã đặt. Nhóm nên làm gì, và vì sao chưa được lập hồ sơ kĩ thuật?',
          a: '<p>Nhóm <b>điều chỉnh giải pháp hoặc nguyên mẫu</b> (ví dụ gia cố chân đế, đổi vật liệu) rồi <b>thử lại</b>, lặp đến khi đạt yêu cầu. Chưa lập hồ sơ vì hồ sơ kĩ thuật là bước <b>cuối</b>, chỉ làm cho giải pháp đã được kiểm chứng là đạt yêu cầu.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Theo bài học, quy trình thiết kế kĩ thuật chi tiết gồm', o: ['5 bước.', '6 bước.', '7 bước.', '8 bước.'], a: 2, why: 'Quy trình gồm 7 bước, từ xác định vấn đề đến lập hồ sơ kĩ thuật.' },
        { t: 'mc', lv: 1, q: 'Bước đầu tiên của quy trình thiết kế kĩ thuật là', o: ['xác định vấn đề.', 'xây dựng nguyên mẫu.', 'tìm hiểu tổng quan.', 'xác định yêu cầu.'], a: 0, why: 'Quy trình bắt đầu từ xác định vấn đề, rồi mới đến tìm hiểu tổng quan và các bước sau.' },
        { t: 'mc', lv: 2, q: 'Bước cuối cùng của quy trình thiết kế kĩ thuật là', o: ['kiểm chứng giải pháp.', 'xây dựng nguyên mẫu.', 'đề xuất, đánh giá và lựa chọn giải pháp.', 'lập hồ sơ kĩ thuật.'], a: 3, why: 'Bước 7, bước cuối, là lập hồ sơ kĩ thuật; kiểm chứng giải pháp là bước 6.' },
        { t: 'mc', lv: 2, q: 'Việc nghiên cứu kiến thức và các giải pháp đã có liên quan đến vấn đề cần giải quyết thuộc bước', o: ['xác định vấn đề.', 'tìm hiểu tổng quan.', 'xác định yêu cầu.', 'kiểm chứng giải pháp.'], a: 1, why: 'Tìm hiểu tổng quan là nghiên cứu kiến thức, giải pháp đã có, đối tượng sử dụng liên quan đến vấn đề.' },
        { t: 'mc', lv: 2, q: 'Nguyên mẫu là', o: ['phiên bản hoạt động của giải pháp đã chọn, thường làm bằng vật liệu khác sản phẩm cuối cùng.', 'sản phẩm cuối cùng đã được sản xuất hàng loạt.', 'bản vẽ lắp của sản phẩm.', 'tài liệu hướng dẫn sử dụng sản phẩm.'], a: 0, why: 'Nguyên mẫu là bản chạy thử của giải pháp đã chọn, làm nhanh và ít tốn kém, thường bằng vật liệu khác sản phẩm cuối.' },
        { t: 'mc', lv: 3, q: 'Sau khi thử nghiệm, nguyên mẫu chưa đáp ứng một yêu cầu đã đặt ra. Cách xử lí đúng là', o: ['bỏ qua vì nguyên mẫu chỉ là bản thử.', 'chuyển ngay sang lập hồ sơ kĩ thuật.', 'điều chỉnh giải pháp hoặc nguyên mẫu rồi thử nghiệm lại.', 'quay lại bước đầu tiên và bỏ vấn đề đang giải quyết.'], a: 2, why: 'Kiểm chứng chưa đạt thì phải điều chỉnh giải pháp hoặc nguyên mẫu rồi thử lại; hồ sơ kĩ thuật chỉ lập khi giải pháp đã đạt yêu cầu.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về quy trình thiết kế kĩ thuật.', it: [
          ['Bước xác định yêu cầu được thực hiện trước bước đề xuất, đánh giá và lựa chọn giải pháp.', 1, 'Đúng. Có tiêu chí rồi mới đánh giá và chọn được giải pháp.'],
          ['Nguyên mẫu bắt buộc phải làm bằng đúng vật liệu của sản phẩm cuối cùng.', 0, 'Sai. Nguyên mẫu thường làm bằng vật liệu khác để nhanh và ít tốn kém.'],
          ['Hồ sơ kĩ thuật thể hiện hình dạng, kết cấu, thông số kĩ thuật và quy trình công nghệ chế tạo sản phẩm.', 1, 'Đúng. Đó là nội dung của hồ sơ kĩ thuật ở bước 7.'],
          ['Khi kiểm chứng chưa đạt yêu cầu thì quy trình dừng lại, không cần làm gì thêm.', 0, 'Sai. Phải điều chỉnh giải pháp hoặc nguyên mẫu rồi thử lại.']
        ] }
      ]
    },
    {
      no: 19, title: 'Những yếu tố ảnh hưởng đến thiết kế kĩ thuật',
      aim: 'Học xong bài này em cần: nêu được hai nhóm yếu tố ảnh hưởng đến thiết kế kĩ thuật (sản phẩm và nguồn lực) và kể đúng từng yếu tố trong mỗi nhóm; giải thích mỗi yếu tố ảnh hưởng thế nào đến thiết kế; vận dụng phân tích những yếu tố cần cân nhắc khi thiết kế một sản phẩm cụ thể.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Khi thiết kế, em không được tự do muốn gì làm nấy. Sản phẩm phải <b>đẹp, vừa người dùng, an toàn, tiết kiệm năng lượng, thải bỏ không gây hại, bền vững</b>; đồng thời phải làm được bằng <b>tiền và công nghệ trong tay</b>. Tám việc cần cân nhắc ấy chia làm hai nhóm.</div>

<h3>I. Các yếu tố về sản phẩm</h3>
<p>Có <b>6 yếu tố</b>:</p>
<div class="tbl"><table>
<thead><tr><th class="c">#</th><th>Yếu tố</th><th>Nội dung cần nhớ</th></tr></thead>
<tbody>
<tr><td class="c"><b>1</b></td><td><b>Tính thẩm mĩ</b></td><td>Gồm <b>chức năng</b> (sản phẩm hữu ích, hoạt động tốt) và <b>hình thức</b> (đẹp, hấp dẫn): đường nét, hình khối, màu sắc, độ tương phản, kết cấu bề mặt, tỉ lệ, sự cân bằng, hài hòa</td></tr>
<tr><td class="c"><b>2</b></td><td><b>Nhân trắc</b></td><td>Mối quan hệ giữa cấu trúc, hình dạng sản phẩm với cơ thể và cử động của người dùng. Cần xét <b>ba điều</b>: kích thước của người dùng; cử động khi sử dụng; phản ứng của cơ thể với thiết kế qua các giác quan</td></tr>
<tr><td class="c"><b>3</b></td><td><b>An toàn</b></td><td>An toàn cho <b>sản phẩm, người dùng và môi trường</b>; phải xét <b>xuyên suốt</b> từ thiết kế, sản xuất đến sử dụng (rủi ro về điện, nhiệt, cháy nổ…)</td></tr>
<tr><td class="c"><b>4</b></td><td><b>Năng lượng</b></td><td>Cần cho <b>thiết kế, chế tạo và sử dụng</b> sản phẩm. Năng lượng hóa thạch đang cạn dần nên ưu tiên <b>năng lượng tái tạo</b> (gió, mặt trời…)</td></tr>
<tr><td class="c"><b>5</b></td><td><b>Vòng đời sản phẩm</b></td><td>Các giai đoạn <b>sản xuất – sử dụng – thải loại</b>; xét lượng năng lượng, nguyên liệu, chất thải ở từng giai đoạn; khả năng tái sử dụng, tái chế</td></tr>
<tr><td class="c"><b>6</b></td><td><b>Phát triển bền vững</b></td><td>Đáp ứng nhu cầu hiện tại mà <b>không làm tổn hại khả năng đáp ứng nhu cầu của các thế hệ sau</b>; vừa thúc đẩy sản xuất, cải thiện đời sống, vừa phải hạn chế ô nhiễm và cạn kiệt tài nguyên</td></tr>
</tbody></table></div>

<h3>II. Các yếu tố về nguồn lực</h3>
<p>Có <b>2 yếu tố</b>:</p>
<div class="tbl narrow"><table>
<thead><tr><th>Yếu tố</th><th>Nội dung cần nhớ</th></tr></thead>
<tbody>
<tr><td><b>Tài chính</b></td><td>Ảnh hưởng rất lớn đến thiết kế và phương án sản xuất. Chi phí tính trên nhân lực, máy móc, vật liệu, năng lượng; cần <b>cân bằng giữa chi phí và chất lượng</b></td></tr>
<tr><td><b>Công nghệ</b></td><td>Một trong những yếu tố quan trọng nhất: vừa là <b>nền tảng</b> (có công nghệ nào thì làm được giải pháp tương ứng) vừa là <b>ràng buộc</b> (chưa có công nghệ thì giải pháp không làm được) khi đề xuất giải pháp</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b><b>Hai nhóm, tám yếu tố.</b> Sản phẩm (6): <b>thẩm mĩ – nhân trắc – an toàn – năng lượng – vòng đời – phát triển bền vững</b>. Nguồn lực (2): <b>tài chính – công nghệ</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>
<ul>
<li><b>Nhân trắc</b> nói về <b>cơ thể người dùng</b> (kích thước, cử động, giác quan); đừng nhầm với "nhân lực" (người làm ra sản phẩm, thuộc chi phí ở yếu tố tài chính).</li>
<li><b>Công nghệ</b> thuộc nhóm <b>nguồn lực</b>, không thuộc nhóm sản phẩm.</li>
<li><b>Vòng đời</b> không dừng khi bán hàng: còn giai đoạn <b>sử dụng</b> và <b>thải loại</b>.</li>
<li><b>An toàn</b> phải được xem xét ở cả <b>thiết kế, sản xuất và sử dụng</b>, không chỉ lúc dùng.</li>
</ul>
</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Cách phân tích đủ ý một sản phẩm, ví dụ <b>bộ bàn ghế học sinh</b>: <b>thẩm mĩ</b> (màu sắc, dáng); <b>nhân trắc</b> (chiều cao mặt ghế, độ nghiêng lưng tựa phù hợp chiều cao học sinh); <b>an toàn</b> (bo tròn góc cạnh, chân ghế chống đổ); <b>năng lượng</b> (ít tiêu hao khi chế tạo, vận chuyển); <b>vòng đời</b> (bền, dễ sửa, vật liệu tái chế được); <b>phát triển bền vững</b> (vật liệu có nguồn gốc bền vững, ít chất thải); <b>tài chính</b> (giá phù hợp ngân sách trường); <b>công nghệ</b> (xưởng có những máy cắt, uốn, hàn nào). Bài tự luận hay yêu cầu chọn <b>ít nhất 3–4 yếu tố</b> liên quan nhất và giải thích ảnh hưởng của từng yếu tố.</div>
`,
      ex: [
        { q: 'Hai chiếc ghế dành cho học sinh tiểu học và học sinh THPT cần có chiều cao mặt ghế khác nhau. Đó là ảnh hưởng của yếu tố nào? Vì sao?',
          a: '<p>Yếu tố <b>nhân trắc</b>: kích thước cơ thể của người dùng ở hai lứa tuổi khác nhau, nên mặt ghế phải khác nhau để ngồi thoải mái, không bị mỏi.</p>' },
        { q: 'Một hãng đổi vỏ điện thoại từ nhựa nguyên sinh sang nhựa tái chế và thiết kế để dễ tháo rời khi thải bỏ. Nêu hai yếu tố sản phẩm được tính đến.',
          a: '<p><b>Vòng đời sản phẩm</b> (giai đoạn thải loại, khả năng tái chế, tái sử dụng) và <b>phát triển bền vững</b> (giảm tiêu hao tài nguyên, hạn chế rác thải, bảo vệ môi trường cho thế hệ sau).</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Các yếu tố ảnh hưởng đến thiết kế kĩ thuật được chia thành', o: ['một nhóm duy nhất.', 'ba nhóm: sản phẩm, nguồn lực và thị trường.', 'bốn nhóm: thẩm mĩ, an toàn, tài chính và công nghệ.', 'hai nhóm: yếu tố về sản phẩm và yếu tố về nguồn lực.'], a: 3, why: 'Có hai nhóm: các yếu tố về sản phẩm (6 yếu tố) và các yếu tố về nguồn lực (2 yếu tố).' },
        { t: 'mc', lv: 1, q: 'Nhóm yếu tố về sản phẩm gồm bao nhiêu yếu tố?', o: ['5.', '6.', '7.', '8.'], a: 1, why: 'Có 6 yếu tố về sản phẩm: thẩm mĩ, nhân trắc, an toàn, năng lượng, vòng đời sản phẩm, phát triển bền vững. (Tổng cả hai nhóm là 8.)' },
        { t: 'mc', lv: 1, q: 'Yếu tố nào sau đây KHÔNG thuộc nhóm yếu tố về sản phẩm?', o: ['Tính thẩm mĩ.', 'Vòng đời sản phẩm.', 'Công nghệ.', 'Nhân trắc.'], a: 2, why: 'Công nghệ thuộc nhóm yếu tố về nguồn lực, cùng với tài chính.' },
        { t: 'mc', lv: 2, q: 'Khi thiết kế một dụng cụ cầm tay, nhà thiết kế xét kích thước bàn tay người dùng, cử động khi cầm nắm và cảm giác của tay khi dùng. Đó là xét yếu tố', o: ['nhân trắc.', 'tài chính.', 'năng lượng.', 'công nghệ.'], a: 0, why: 'Nhân trắc xét kích thước của người dùng, cử động khi sử dụng và phản ứng của cơ thể với thiết kế qua các giác quan.' },
        { t: 'mc', lv: 2, q: 'Việc xem xét lượng năng lượng, nguyên liệu và chất thải ở các giai đoạn sản xuất, sử dụng và thải loại là xét yếu tố', o: ['an toàn.', 'vòng đời sản phẩm.', 'tính thẩm mĩ.', 'tài chính.'], a: 1, why: 'Vòng đời sản phẩm gồm các giai đoạn sản xuất, sử dụng, thải loại; thiết kế phải tính đến năng lượng, nguyên liệu, chất thải ở từng giai đoạn.' },
        { t: 'mc', lv: 3, q: 'Xưởng của một nhóm học sinh chỉ có máy cắt tấm phẳng, nên nhóm chọn thiết kế ghép từ các tấm phẳng. Quyết định này chịu ảnh hưởng chủ yếu của yếu tố', o: ['tính thẩm mĩ.', 'nhân trắc.', 'vòng đời sản phẩm.', 'công nghệ.'], a: 3, why: 'Công nghệ (thiết bị sẵn có) vừa là nền tảng vừa là ràng buộc khi đề xuất giải pháp.' },
        { t: 'tf', lv: 2, q: 'Xét các yếu tố ảnh hưởng đến thiết kế kĩ thuật.', it: [
          ['An toàn cần được xem xét trong cả thiết kế, sản xuất và sử dụng sản phẩm.', 1, 'Đúng. An toàn phải xét xuyên suốt, cho cả sản phẩm, người dùng và môi trường.'],
          ['Tài chính ảnh hưởng đến thiết kế; cần cân bằng giữa chi phí và chất lượng.', 1, 'Đúng. Chi phí tính trên nhân lực, máy móc, vật liệu, năng lượng.'],
          ['Năng lượng chỉ cần quan tâm khi người dùng sử dụng sản phẩm, không liên quan đến thiết kế và chế tạo.', 0, 'Sai. Năng lượng cần cho cả thiết kế, chế tạo và sử dụng sản phẩm.'],
          ['Công nghệ vừa là nền tảng vừa là ràng buộc khi đề xuất giải pháp thiết kế.', 1, 'Đúng. Có công nghệ nào thì làm được giải pháp tương ứng, chưa có thì bị giới hạn.']
        ] }
      ]
    },
    {
      no: 20, title: 'Nguyên tắc thiết kế kĩ thuật',
      aim: 'Học xong bài này em cần: nêu được hai nhóm nguyên tắc thiết kế kĩ thuật và kể đúng sáu nguyên tắc; giải thích nội dung từng nguyên tắc; vận dụng nhận ra và áp dụng các nguyên tắc vào những sản phẩm quen thuộc.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Nguyên tắc là <b>"luật chơi"</b> giúp chọn ra giải pháp tốt. Một nhóm trả lời câu hỏi <b>"làm thế nào cho tối ưu"</b> (lặp, đơn giản, tối ưu, rẻ); nhóm kia trả lời <b>"làm thế nào để lâu dài"</b> (tiết kiệm tài nguyên, bảo vệ môi trường).</div>

<h3>I. Nhóm nguyên tắc tối ưu</h3>
<p>Có <b>4 nguyên tắc</b>:</p>
<div class="tbl"><table>
<thead><tr><th>Nguyên tắc</th><th>Nội dung</th><th>Điểm cần nhớ</th></tr></thead>
<tbody>
<tr><td><b>Lặp đi lặp lại</b></td><td>Giải pháp được tìm qua nhiều bước tuần tự; mỗi bước làm đủ, đúng trình tự rồi <b>lặp lại</b> để điều chỉnh, cải tiến, kiểm soát chất lượng, tiến dần tới giải pháp tối ưu</td><td>Được xem là <b>bản chất của thiết kế kĩ thuật</b>; gắn với vòng đề xuất – nguyên mẫu – kiểm chứng</td></tr>
<tr><td><b>Đơn giản hóa</b></td><td>Làm cho giải pháp <b>dễ tiếp cận, dễ hiểu, dễ áp dụng</b> trong thực tế</td><td>Thể hiện ở hình thức, kết cấu, chức năng và việc lắp đặt, sử dụng, bảo dưỡng, sửa chữa</td></tr>
<tr><td><b>Giải pháp tối ưu</b></td><td>Một vấn đề thường có nhiều giải pháp, giải pháp hoàn hảo khó đạt; chọn giải pháp tối ưu sau khi xem xét đầy đủ các ràng buộc</td><td>Là <b>mục tiêu thực tiễn</b> của thiết kế kĩ thuật</td></tr>
<tr><td><b>Chi phí tài chính tối thiểu</b></td><td>Tạo ra sản phẩm <b>đạt chất lượng</b> với <b>chi phí thấp nhất</b></td><td>Giúp giải quyết nhiều vấn đề với nguồn lực hữu hạn</td></tr>
</tbody></table></div>

<h3>II. Nhóm nguyên tắc phát triển bền vững</h3>
<p>Có <b>2 nguyên tắc</b>:</p>
<div class="tbl narrow"><table>
<thead><tr><th>Nguyên tắc</th><th>Nội dung</th></tr></thead>
<tbody>
<tr><td><b>Tiết kiệm tài nguyên</b></td><td>Mọi sản phẩm đều dùng tài nguyên thiên nhiên; thiết kế phải hạn chế lãng phí, dùng ít vật liệu nhất mà vẫn bảo đảm độ bền và tuổi thọ, tiết kiệm nhiên liệu và năng lượng</td></tr>
<tr><td><b>Bảo vệ môi trường</b></td><td>Hướng tới phát triển bền vững: dùng vật liệu tái chế, vật liệu thông minh thân thiện với môi trường, năng lượng tái tạo; hạn chế chất thải</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b><b>Hai nhóm, sáu nguyên tắc.</b> Tối ưu (4): <b>lặp đi lặp lại – đơn giản hóa – giải pháp tối ưu – chi phí tài chính tối thiểu</b>. Phát triển bền vững (2): <b>tiết kiệm tài nguyên – bảo vệ môi trường</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>
<ul>
<li><b>Đơn giản hóa</b> không có nghĩa là làm sơ sài hay hạ chất lượng; mục tiêu là <b>dễ hiểu, dễ dùng, dễ lắp, dễ sửa</b>.</li>
<li><b>Giải pháp tối ưu</b> không phải giải pháp <b>hoàn hảo</b>: hoàn hảo khó đạt, tối ưu là tốt nhất trong các ràng buộc đã xét.</li>
<li><b>Chi phí tài chính tối thiểu</b> chỉ có nghĩa khi sản phẩm <b>vẫn đạt chất lượng</b>; chọn rẻ nhất mà không đạt yêu cầu là sai nguyên tắc.</li>
<li><b>Chi phí tài chính tối thiểu</b> thuộc nhóm <b>tối ưu</b>, không thuộc nhóm phát triển bền vững.</li>
</ul>
</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Phân tích một sản phẩm theo nhiều nguyên tắc cùng lúc, ví dụ <b>hộp cơm nhựa dùng một lần so với hộp cơm thép không gỉ dùng nhiều lần</b>: hộp thép <b>tiết kiệm tài nguyên</b> (dùng lâu, ít phải làm mới) và <b>bảo vệ môi trường</b> (ít rác), nhưng chi phí ban đầu cao hơn. Khi đó phải cân nhắc với nguyên tắc <b>chi phí tối thiểu</b> bằng cách tính chi phí trên <b>cả vòng đời</b> (Bài 19) chứ không chỉ giá lúc mua. Biết chỉ ra được <b>xung đột giữa các nguyên tắc</b> và cách dung hòa là câu trả lời đạt điểm cao.</div>
`,
      ex: [
        { q: 'Một chiếc bàn học gấp gọn chỉ gồm vài chi tiết, dùng một loại ốc vít và một dụng cụ duy nhất để lắp. Nguyên tắc nào được thể hiện? Chỉ ra hai khía cạnh của nguyên tắc đó.',
          a: '<p>Nguyên tắc <b>đơn giản hóa</b>. Hai khía cạnh: <b>kết cấu</b> (ít chi tiết, ít loại ốc vít) và <b>thao tác lắp đặt</b> (chỉ cần một dụng cụ).</p>' },
        { q: 'Có ba giải pháp A, B, C cùng đạt mọi yêu cầu kĩ thuật, tuổi thọ như nhau, giá thành lần lượt 50, 80 và 120 nghìn đồng. Nên chọn giải pháp nào, theo nguyên tắc nào?',
          a: '<p>Chọn <b>A</b>, theo nguyên tắc <b>chi phí tài chính tối thiểu</b>: cùng chất lượng thì chọn chi phí thấp nhất.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Các nguyên tắc thiết kế kĩ thuật được chia thành', o: ['hai nhóm: nguyên tắc tối ưu và nguyên tắc phát triển bền vững.', 'ba nhóm: tối ưu, bền vững và kinh tế.', 'hai nhóm: nguyên tắc kĩ thuật và nguyên tắc mĩ thuật.', 'một nhóm gồm tất cả sáu nguyên tắc.'], a: 0, why: 'Có hai nhóm: nguyên tắc tối ưu (4 nguyên tắc) và nguyên tắc phát triển bền vững (2 nguyên tắc).' },
        { t: 'mc', lv: 1, q: 'Nhóm nguyên tắc tối ưu gồm các nguyên tắc', o: ['tiết kiệm tài nguyên, bảo vệ môi trường, đơn giản hóa, lặp đi lặp lại.', 'lặp đi lặp lại, đơn giản hóa, tiết kiệm tài nguyên, giải pháp tối ưu.', 'lặp đi lặp lại, đơn giản hóa, giải pháp tối ưu, chi phí tài chính tối thiểu.', 'giải pháp tối ưu, bảo vệ môi trường, chi phí tài chính tối thiểu, đơn giản hóa.'], a: 2, why: 'Bốn nguyên tắc tối ưu: lặp đi lặp lại, đơn giản hóa, giải pháp tối ưu, chi phí tài chính tối thiểu. Tiết kiệm tài nguyên và bảo vệ môi trường thuộc nhóm phát triển bền vững.' },
        { t: 'mc', lv: 1, q: 'Hai nguyên tắc thuộc nhóm phát triển bền vững là', o: ['đơn giản hóa và lặp đi lặp lại.', 'tiết kiệm tài nguyên và bảo vệ môi trường.', 'giải pháp tối ưu và chi phí tài chính tối thiểu.', 'lặp đi lặp lại và bảo vệ môi trường.'], a: 1, why: 'Nhóm phát triển bền vững gồm hai nguyên tắc: tiết kiệm tài nguyên và bảo vệ môi trường.' },
        { t: 'mc', lv: 2, q: 'Thiết kế làm cho giải pháp dễ tiếp cận, dễ hiểu, dễ áp dụng, dễ lắp đặt và sửa chữa là theo nguyên tắc', o: ['lặp đi lặp lại.', 'giải pháp tối ưu.', 'chi phí tài chính tối thiểu.', 'đơn giản hóa.'], a: 3, why: 'Đó là nội dung của nguyên tắc đơn giản hóa.' },
        { t: 'mc', lv: 2, q: 'Nguyên tắc được coi là bản chất của thiết kế kĩ thuật, thể hiện qua việc điều chỉnh, cải tiến và kiểm soát chất lượng ở từng bước, là nguyên tắc', o: ['đơn giản hóa.', 'tiết kiệm tài nguyên.', 'lặp đi lặp lại.', 'bảo vệ môi trường.'], a: 2, why: 'Nguyên tắc lặp đi lặp lại: các bước được làm đủ, đúng trình tự rồi lặp lại để cải tiến, tiến tới giải pháp tối ưu.' },
        { t: 'mc', lv: 3, q: 'Một công ty thay bao bì nhựa dùng một lần bằng bao bì giấy tái chế để giảm rác thải. Việc làm này thể hiện nguyên tắc', o: ['bảo vệ môi trường.', 'đơn giản hóa.', 'chi phí tài chính tối thiểu.', 'lặp đi lặp lại.'], a: 0, why: 'Dùng vật liệu tái chế để giảm rác thải là biểu hiện của nguyên tắc bảo vệ môi trường (nhóm phát triển bền vững).' },
        { t: 'tf', lv: 2, q: 'Xét các nguyên tắc thiết kế kĩ thuật.', it: [
          ['Giải pháp hoàn hảo luôn đạt được trong thiết kế kĩ thuật, nên chỉ cần tìm giải pháp hoàn hảo.', 0, 'Sai. Giải pháp hoàn hảo khó đạt; mục tiêu thực tiễn là giải pháp tối ưu trong các ràng buộc.'],
          ['Nguyên tắc tiết kiệm tài nguyên yêu cầu dùng ít vật liệu nhất mà vẫn bảo đảm độ bền và tuổi thọ của sản phẩm.', 1, 'Đúng. Tiết kiệm không có nghĩa là làm giảm độ bền.'],
          ['Nguyên tắc đơn giản hóa thể hiện ở hình thức, kết cấu, chức năng và việc lắp đặt, sử dụng, bảo dưỡng, sửa chữa.', 1, 'Đúng. Đây là các khía cạnh thể hiện nguyên tắc đơn giản hóa.'],
          ['Nguyên tắc chi phí tài chính tối thiểu là tạo ra sản phẩm có chất lượng thấp nhất để chi phí thấp nhất.', 0, 'Sai. Sản phẩm vẫn phải đạt chất lượng; chi phí thấp nhất là chi phí để đạt chất lượng đó.']
        ] }
      ]
    },
    {
      no: 21, title: 'Phương pháp, phương tiện hỗ trợ thiết kế kĩ thuật',
      aim: 'Học xong bài này em cần: kể tên 5 phương pháp, kĩ thuật chung và 5 nhóm phương tiện hỗ trợ thiết kế kĩ thuật; nêu được SCAMPER gồm những kĩ thuật nào; chỉ ra phương pháp, phương tiện thường dùng ở từng bước của quy trình thiết kế; vận dụng chọn công cụ phù hợp cho một dự án thiết kế nhỏ.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b><b>Phương pháp</b> là cách <b>nghĩ và làm</b> (động não, sơ đồ tư duy…); <b>phương tiện</b> là <b>đồ dùng</b> (giấy bút, máy tính, thước đo, vật liệu, dụng cụ gia công). Mỗi bước trong quy trình 7 bước ở Bài 18 có những phương pháp và phương tiện hỗ trợ riêng.</div>

<h3>I. Một số phương pháp và kĩ thuật chung</h3>
<p>Có <b>5 phương pháp</b>:</p>
<div class="tbl"><table>
<thead><tr><th>Phương pháp</th><th>Bản chất</th><th>Thường dùng ở</th></tr></thead>
<tbody>
<tr><td><b>Động não</b> (brainstorming)</td><td>Huy động thật nhiều ý tưởng mới (hoặc phân tích) để giải quyết vấn đề</td><td>Mọi bước, nhất là đề xuất giải pháp</td></tr>
<tr><td><b>Sơ đồ tư duy</b> (mindmap)</td><td>Dùng từ khóa chính và kí hiệu riêng để khái quát ý tưởng một cách trực quan</td><td>Xác định vấn đề, xác định yêu cầu, đề xuất giải pháp</td></tr>
<tr><td><b>Điều tra</b></td><td>Thu thập thông tin từ nhiều người (bảng hỏi, phỏng vấn…) để xác định vấn đề, hiểu nhu cầu</td><td>Tìm hiểu tổng quan</td></tr>
<tr><td><b>Kĩ thuật đặt câu hỏi</b></td><td>Tư duy bằng hệ thống câu hỏi có mục đích, có trình tự để tìm hiểu, thu thập thông tin</td><td>Hầu hết các giai đoạn</td></tr>
<tr><td><b>SCAMPER</b></td><td>Bộ <b>7 kĩ thuật</b> gợi ý để cải tiến ý tưởng, sản phẩm có sẵn (bảng dưới)</td><td>Đề xuất, cải tiến giải pháp</td></tr>
</tbody></table></div>

<h4>SCAMPER: 7 chữ cái, 7 cách hỏi</h4>
<div class="tbl"><table>
<thead><tr><th class="c">Chữ</th><th>Tiếng Anh</th><th>Nghĩa</th><th>Ví dụ với chai nước</th></tr></thead>
<tbody>
<tr><td class="c"><b>S</b></td><td>Substitute</td><td>Thay thế</td><td>Thay nhựa bằng thép không gỉ</td></tr>
<tr><td class="c"><b>C</b></td><td>Combine</td><td>Kết hợp</td><td>Gắn thêm ngăn lọc nước vào nắp</td></tr>
<tr><td class="c"><b>A</b></td><td>Adapt</td><td>Thích nghi (cho hợp hoàn cảnh mới)</td><td>Đổi dáng để vừa giá để chai trên xe đạp</td></tr>
<tr><td class="c"><b>M</b></td><td>Modify</td><td>Sửa đổi (hình dạng, kích thước…)</td><td>Làm chai nhỏ hơn cho trẻ em</td></tr>
<tr><td class="c"><b>P</b></td><td>Put to other uses</td><td>Dùng vào mục đích khác</td><td>Dùng chai cũ làm chậu trồng cây</td></tr>
<tr><td class="c"><b>E</b></td><td>Eliminate</td><td>Loại bỏ</td><td>Bỏ nhãn dán để dễ tái chế</td></tr>
<tr><td class="c"><b>R</b></td><td>Reverse</td><td>Đảo ngược, sắp xếp lại</td><td>Đặt nắp ở đáy để rót và vệ sinh dễ hơn</td></tr>
</tbody></table></div>

<h3>II. Các phương tiện hỗ trợ</h3>
<p>Có <b>5 nhóm phương tiện</b>:</p>
<div class="tbl"><table>
<thead><tr><th class="c">#</th><th>Nhóm phương tiện</th><th>Ví dụ</th><th>Dùng để</th></tr></thead>
<tbody>
<tr><td class="c"><b>1</b></td><td><b>Dụng cụ ghi chép</b></td><td>Bút màu, giấy nhớ, sổ phác thảo</td><td>Ghi ý tưởng, phác thảo, vẽ sơ đồ tư duy</td></tr>
<tr><td class="c"><b>2</b></td><td><b>Thiết bị điện tử và phần mềm</b></td><td>Máy tính, điện thoại thông minh; phần mềm thiết kế, mô phỏng</td><td>Tìm kiếm thông tin, vẽ, mô phỏng giải pháp</td></tr>
<tr><td class="c"><b>3</b></td><td><b>Dụng cụ đo</b></td><td>Thước đo độ dài, thước đo góc</td><td>Đo kích thước khi làm nguyên mẫu, khi kiểm chứng</td></tr>
<tr><td class="c"><b>4</b></td><td><b>Vật liệu</b></td><td>Tấm mica, tấm xốp, bìa…</td><td>Làm nguyên mẫu</td></tr>
<tr><td class="c"><b>5</b></td><td><b>Dụng cụ và thiết bị gia công vật liệu</b></td><td>Dụng cụ cầm tay, thiết bị gia công cơ khí</td><td>Cắt, khoan, ghép để tạo nguyên mẫu</td></tr>
</tbody></table></div>

<h3>III. Áp dụng vào quy trình thiết kế</h3>
<div class="tbl"><table>
<thead><tr><th>Bước</th><th>Phương pháp, phương tiện thường dùng</th></tr></thead>
<tbody>
<tr><td><b>1. Xác định vấn đề</b></td><td>Quan sát xung quanh, giao tiếp, đặt câu hỏi</td></tr>
<tr><td><b>2. Tìm hiểu tổng quan</b></td><td><b>Ba cách:</b> điều tra bằng bảng hỏi; dùng công cụ tìm kiếm thông tin; khảo sát giải pháp có sẵn trên thị trường bằng bảng phân tích điểm mạnh, điểm yếu</td></tr>
<tr><td><b>3. Xác định yêu cầu</b></td><td>Lập bảng yêu cầu, tiêu chuẩn kĩ thuật riêng cho sản phẩm (có thể dùng sơ đồ tư duy)</td></tr>
<tr><td><b>4. Đề xuất, đánh giá, lựa chọn giải pháp</b></td><td>Động não, sơ đồ tư duy (và SCAMPER) để có nhiều ý tưởng; phân tích ưu, nhược điểm để đánh giá; ở trường học cần tính giới hạn gia công, tài chính, thời gian</td></tr>
<tr><td><b>5. Xây dựng nguyên mẫu</b></td><td><b>Ba cách:</b> phần mềm hỗ trợ (mô phỏng); dụng cụ cầm tay và thiết bị gia công cơ khí; bảng kê nêu rõ các chi tiết của nguyên mẫu</td></tr>
<tr><td><b>6. Kiểm chứng giải pháp</b></td><td>Thử nguyên mẫu trong môi trường thực tế, ghi kết quả, đối chiếu với bảng yêu cầu kĩ thuật</td></tr>
<tr><td><b>7. Lập hồ sơ kĩ thuật</b></td><td>Báo cáo kết quả bằng hồ sơ kĩ thuật và hoạt động công bố ý tưởng; có thể trình bày dưới nhiều dạng (văn bản, poster, triển lãm…)</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b><b>5 phương pháp:</b> động não – sơ đồ tư duy – điều tra – đặt câu hỏi – SCAMPER. <b>5 nhóm phương tiện:</b> ghi chép – điện tử và phần mềm – đo – vật liệu – gia công. Bước tìm hiểu tổng quan và bước xây dựng nguyên mẫu mỗi bước có <b>3 cách</b> áp dụng.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>
<ul>
<li><b>SCAMPER là MỘT phương pháp</b> (trong 5) nhưng có <b>7 chữ cái</b>; đừng nói "có 7 phương pháp".</li>
<li><b>Điều tra</b> thuộc bước <b>tìm hiểu tổng quan</b>; đừng gán cho bước lập hồ sơ.</li>
<li><b>Bảng kê chi tiết</b> thuộc bước <b>xây dựng nguyên mẫu</b>, không phải kiểm chứng.</li>
<li>Chữ <b>A</b> và <b>M</b> của SCAMPER dễ lẫn vì cùng gợi "điều chỉnh": <b>A</b> là làm cho <b>thích nghi hoàn cảnh mới</b>, <b>M</b> là <b>sửa đổi</b> hình dạng, kích cỡ. Cách dịch hai chữ này có thể khác nhau giữa các tài liệu, nên bám bản dịch trong sách của em.</li>
</ul>
</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Cách phối hợp công cụ khi làm dự án: <b>động não</b> để có thật nhiều ý, <b>sơ đồ tư duy</b> để gom nhóm, <b>SCAMPER</b> để cải tiến từng ý, rồi chọn giải pháp bằng <b>bảng cho điểm theo tiêu chí</b>: mỗi tiêu chí ở bước 3 là một cột, mỗi giải pháp là một hàng, cộng điểm (tiêu chí quan trọng hơn có thể nhân hệ số). Cách này làm cho bước 4 có căn cứ thay vì chọn theo cảm tính; đây là phần mở rộng ngoài nội dung sách.</div>
`,
      ex: [
        { q: 'Dùng SCAMPER đề xuất ba cải tiến cho chiếc cặp sách. Mỗi ý ghi rõ chữ cái đã dùng.',
          a: '<p>Ví dụ: <b>S</b> (thay thế): dùng vải chống thấm thay vải thường; <b>C</b> (kết hợp): gắn thêm pin dự phòng để sạc điện thoại; <b>E</b> (loại bỏ): bỏ ngăn thừa để cặp nhẹ hơn. Có thể đề xuất ý khác miễn đúng ý nghĩa chữ cái: <b>A</b> thích nghi, <b>M</b> sửa đổi, <b>P</b> dùng vào mục đích khác, <b>R</b> đảo ngược.</p>' },
        { q: 'Ghép mỗi việc với bước của quy trình thiết kế: (a) phát bảng hỏi cho các bạn trong lớp; (b) cả nhóm động não và vẽ sơ đồ tư duy các ý tưởng; (c) dùng dụng cụ cầm tay và tấm xốp tạo mô hình; (d) trình bày kết quả bằng poster kèm hồ sơ kĩ thuật.',
          a: '<ul><li>(a) <b>Tìm hiểu tổng quan</b> (điều tra bằng bảng hỏi).</li><li>(b) <b>Đề xuất, đánh giá, lựa chọn giải pháp</b> (động não, sơ đồ tư duy).</li><li>(c) <b>Xây dựng nguyên mẫu</b> (dụng cụ gia công, vật liệu).</li><li>(d) <b>Lập hồ sơ kĩ thuật</b> (báo cáo, công bố ý tưởng).</li></ul>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Số phương pháp, kĩ thuật chung hỗ trợ thiết kế kĩ thuật được nêu trong bài là', o: ['4.', '5.', '6.', '7.'], a: 1, why: 'Có 5 phương pháp: động não, sơ đồ tư duy, điều tra, kĩ thuật đặt câu hỏi, SCAMPER. (Số 7 là số chữ cái của SCAMPER.)' },
        { t: 'mc', lv: 1, q: 'Phương pháp thu thập thông tin từ nhiều người bằng bảng hỏi hoặc phỏng vấn để xác định vấn đề, hiểu nhu cầu là', o: ['động não.', 'sơ đồ tư duy.', 'SCAMPER.', 'điều tra.'], a: 3, why: 'Điều tra thu thập thông tin từ nhiều người; thường dùng ở bước tìm hiểu tổng quan.' },
        { t: 'mc', lv: 1, q: 'SCAMPER gồm', o: ['7 kĩ thuật, mỗi kĩ thuật ứng với một chữ cái.', '5 kĩ thuật, mỗi kĩ thuật ứng với một chữ cái.', '6 kĩ thuật, mỗi kĩ thuật ứng với một chữ cái.', '8 kĩ thuật, mỗi kĩ thuật ứng với một chữ cái.'], a: 0, why: 'SCAMPER có 7 chữ cái: S, C, A, M, P, E, R.' },
        { t: 'mc', lv: 2, q: 'Trong SCAMPER, chữ E (Eliminate) có nghĩa là', o: ['thay thế.', 'kết hợp.', 'loại bỏ.', 'đảo ngược.'], a: 2, why: 'E là Eliminate: loại bỏ. S là thay thế, C là kết hợp, R là đảo ngược.' },
        { t: 'mc', lv: 2, q: 'Thước đo độ dài và thước đo góc thuộc nhóm phương tiện hỗ trợ nào?', o: ['Dụng cụ ghi chép.', 'Vật liệu.', 'Thiết bị điện tử và phần mềm.', 'Dụng cụ đo.'], a: 3, why: 'Thước đo độ dài và thước đo góc là dụng cụ đo.' },
        { t: 'mc', lv: 3, q: 'Điều tra bằng bảng hỏi, dùng công cụ tìm kiếm thông tin và khảo sát giải pháp có sẵn trên thị trường là các cách áp dụng ở bước', o: ['xác định yêu cầu.', 'tìm hiểu tổng quan.', 'xây dựng nguyên mẫu.', 'lập hồ sơ kĩ thuật.'], a: 1, why: 'Đó là ba cách áp dụng ở bước tìm hiểu tổng quan.' },
        { t: 'tf', lv: 2, q: 'Xét các phương pháp và phương tiện hỗ trợ thiết kế kĩ thuật.', it: [
          ['Động não là phương pháp huy động thật nhiều ý tưởng mới để giải quyết vấn đề.', 1, 'Đúng. Động não dùng được ở mọi bước, nhất là khi đề xuất giải pháp.'],
          ['Sơ đồ tư duy dùng từ khóa chính và kí hiệu riêng để khái quát ý tưởng một cách trực quan.', 1, 'Đúng. Đó là đặc điểm của sơ đồ tư duy.'],
          ['Các phương tiện hỗ trợ thiết kế kĩ thuật được chia thành 7 nhóm.', 0, 'Sai. Có 5 nhóm: dụng cụ ghi chép, thiết bị điện tử và phần mềm, dụng cụ đo, vật liệu, dụng cụ và thiết bị gia công.'],
          ['Ở bước xây dựng nguyên mẫu có thể dùng phần mềm hỗ trợ, dụng cụ cầm tay, thiết bị gia công và bảng kê các chi tiết.', 1, 'Đúng. Đây là các cách hỗ trợ cho bước xây dựng nguyên mẫu.']
        ] }
      ]
    },
    {
      no: 0, title: 'Tổng ôn Công nghệ 10 · Thiết kế và Công nghệ',
      aim: 'Hệ thống lại toàn bộ Công nghệ 10 (ba chương, 21 bài): nhìn được bức tranh chung bằng sơ đồ tư duy, thuộc các con số và quy ước hay ra đề, rồi tự kiểm tra bằng câu hỏi tổng hợp.',
      html: `
<div class="tip"><b class="lbl">Cách dùng bài này</b>Đọc <b>sơ đồ tư duy</b> để thấy cả sách trên một trang, học thuộc <b>bảng con số và quy ước</b>, rồi làm các câu hỏi tổng hợp. Câu nào sai thì quay về bài tương ứng (số bài ghi ở cột cuối mỗi bảng).</div>

<h3>I. Sơ đồ tư duy cả sách</h3>
<div class="mind">
<div class="mind-c">Công nghệ 10 · Thiết kế và Công nghệ<small>3 chương · 21 bài</small></div>
<div class="node"><h5>Ch. 1 · Công nghệ, hệ thống kĩ thuật (Bài 1–2)</h5><ul><li>Công nghệ = giải pháp + quy trình + bí quyết (có thể kèm công cụ)</li><li>"Con dao hai lưỡi": tự nhiên, con người, xã hội</li><li>Hệ thống kĩ thuật: đầu vào → bộ phận xử lí → đầu ra</li><li>Mạch hở (không phản hồi), mạch kín (có phản hồi)</li></ul></div>
<div class="node"><h5>Ch. 1 · Công nghệ trong đời sống (Bài 3–7)</h5><ul><li>Phổ biến: luyện kim, cơ khí (đúc, áp lực, cắt gọt), điện – điện tử</li><li>Mới: CAD – CAM – CNC, AI, IoT, in 3D, năng lượng tái tạo…</li><li>Đánh giá: hiệu quả, độ tin cậy, kinh tế, môi trường</li><li>Bốn cuộc cách mạng công nghiệp; ngành nghề kĩ thuật</li></ul></div>
<div class="node"><h5>Ch. 2 · Tiêu chuẩn bản vẽ (Bài 8)</h5><ul><li>Khổ giấy A0–A4; khung bản vẽ, khung tên ở góc dưới bên phải</li><li>Tỉ lệ: thu nhỏ, nguyên hình, phóng to; số ghi là kích thước thực</li><li>Nét vẽ: liền đậm, liền mảnh, lượn sóng, đứt mảnh, gạch dài chấm mảnh và đậm</li><li>Ghi kích thước: đường gióng, đường kích thước, con số (mm)</li></ul></div>
<div class="node"><h5>Ch. 2 · Các cách biểu diễn (Bài 9–13)</h5><ul><li>Hình chiếu vuông góc: đứng, bằng, cạnh (dài – cao – rộng)</li><li>Hình cắt, mặt cắt: gạch 45° bằng nét liền mảnh</li><li>Trục đo: vuông góc đều (120°, 1–1–1); xiên góc cân (90°–135°–135°, 1–0,5–1)</li><li>Phối cảnh: một hoặc hai điểm tụ; ren: đỉnh đậm, chân mảnh, vòng chân hở 3/4</li></ul></div>
<div class="node"><h5>Ch. 2 · Bản vẽ ứng dụng và CAD (Bài 14–16)</h5><ul><li>Bản vẽ chi tiết (chế tạo, kiểm tra); bản vẽ lắp (có bảng kê)</li><li>Bản vẽ xây dựng: mặt bằng, mặt đứng, mặt cắt</li><li>AutoCAD: thực đơn, thanh công cụ, vùng đồ họa, dòng lệnh; F3 = OSNAP, F8 = ORTHO</li></ul></div>
<div class="node"><h5>Ch. 3 · Thiết kế kĩ thuật (Bài 17–21)</h5><ul><li>Hai vai trò: phát triển sản phẩm, phát triển công nghệ; năm nghề thiết kế</li><li>Quy trình 7 bước, có lặp khi kiểm chứng chưa đạt</li><li>Yếu tố ảnh hưởng: 6 về sản phẩm + 2 về nguồn lực</li><li>Nguyên tắc: 4 tối ưu + 2 bền vững</li><li>5 phương pháp (có SCAMPER 7 chữ), 5 nhóm phương tiện</li></ul></div>
</div>

<h3>II. Bảng con số và quy ước cần nhớ</h3>
<h4>Chương 1 · Đại cương về công nghệ</h4>
<div class="tbl"><table>
<thead><tr><th>Nội dung</th><th>Cần nhớ</th><th class="c">Bài</th></tr></thead>
<tbody>
<tr><td><b>Hệ thống kĩ thuật</b></td><td>3 bộ phận: đầu vào, bộ phận xử lí, đầu ra; mạch kín có tín hiệu phản hồi từ đầu ra</td><td class="c">2</td></tr>
<tr><td><b>Tạo hình kim loại</b></td><td>Đúc (rót kim loại lỏng vào khuôn) · gia công áp lực (rèn, cán, kéo, dập) · gia công cắt gọt (lấy phoi)</td><td class="c">3</td></tr>
<tr><td><b>Chuỗi gia công số</b></td><td>CAD (thiết kế) → CAM (lập quy trình gia công) → CNC (máy điều khiển số cắt gọt)</td><td class="c">4</td></tr>
<tr><td><b>Đánh giá công nghệ</b></td><td>4 nhóm tiêu chí: hiệu quả, độ tin cậy, kinh tế, môi trường (cách gộp có thể khác chút ít giữa các sách)</td><td class="c">5</td></tr>
<tr><td><b>Cách mạng công nghiệp</b></td><td>Lần 1: hơi nước · Lần 2: điện, dây chuyền · Lần 3: công nghệ thông tin, tự động hóa · Lần 4: công nghệ số, AI, kết nối vạn vật</td><td class="c">6</td></tr>
</tbody></table></div>
<h4>Chương 2 · Vẽ kĩ thuật</h4>
<div class="tbl"><table>
<thead><tr><th>Nội dung</th><th>Cần nhớ</th><th class="c">Bài</th></tr></thead>
<tbody>
<tr><td><b>Khổ giấy</b></td><td>A0 1189 × 841 · A1 841 × 594 · A2 594 × 420 · A3 420 × 297 · A4 297 × 210 (mm)</td><td class="c">8</td></tr>
<tr><td><b>Nét vẽ</b></td><td>Liền đậm: đường bao thấy · liền mảnh: kích thước, gióng, gạch mặt cắt · đứt mảnh: cạnh khuất · gạch dài chấm mảnh: đường tâm, trục</td><td class="c">8</td></tr>
<tr><td><b>Ghi kích thước</b></td><td>Con số là kích thước thực, đơn vị mm không ghi; đường gióng vuông góc, đường kích thước song song với đoạn cần ghi</td><td class="c">8</td></tr>
<tr><td><b>Ba hình chiếu</b></td><td>Đứng và bằng cùng chiều dài; đứng và cạnh cùng chiều cao; bằng và cạnh cùng chiều rộng</td><td class="c">9</td></tr>
<tr><td><b>Hình cắt, mặt cắt</b></td><td>Gạch nghiêng 45° bằng nét liền mảnh; mặt cắt rời có đường bao nét liền đậm, mặt cắt chập có đường bao nét liền mảnh</td><td class="c">10</td></tr>
<tr><td><b>Trục đo vuông góc đều</b></td><td>Ba góc 120°; hệ số biến dạng p = q = r = 1</td><td class="c">11</td></tr>
<tr><td><b>Trục đo xiên góc cân</b></td><td>Các góc 90°, 135°, 135°; hệ số p = r = 1, q = 0,5; mặt trước giữ nguyên hình dạng thật</td><td class="c">11</td></tr>
<tr><td><b>Phối cảnh</b></td><td>Một điểm tụ (mặt tranh song song với một mặt của vật) hoặc hai điểm tụ; điểm tụ nằm trên đường chân trời</td><td class="c">12</td></tr>
<tr><td><b>Ren</b></td><td>Đỉnh ren và giới hạn ren: nét liền đậm · chân ren: nét liền mảnh · vòng chân ren hở 3/4 · ren khuất: nét đứt mảnh</td><td class="c">13</td></tr>
<tr><td><b>Các loại bản vẽ</b></td><td>Chi tiết (chế tạo, kiểm tra một chi tiết) · lắp (có bảng kê) · xây dựng (mặt bằng, mặt đứng, mặt cắt)</td><td class="c">14–15</td></tr>
<tr><td><b>Phần mềm CAD</b></td><td>Giao diện AutoCAD có 4 phần; F3 bật tắt OSNAP, F8 bật tắt ORTHO</td><td class="c">16</td></tr>
</tbody></table></div>
<h4>Chương 3 · Thiết kế kĩ thuật</h4>
<div class="tbl"><table>
<thead><tr><th>Nội dung</th><th>Cần nhớ</th><th class="c">Bài</th></tr></thead>
<tbody>
<tr><td><b>Thiết kế kĩ thuật</b></td><td>2 vai trò (phát triển sản phẩm, phát triển công nghệ); 5 nghề thiết kế; 5 yêu cầu chung đối với người làm nghề</td><td class="c">17</td></tr>
<tr><td><b>Quy trình</b></td><td>7 bước: xác định vấn đề, tìm hiểu tổng quan, xác định yêu cầu, đề xuất – đánh giá – lựa chọn giải pháp, xây dựng nguyên mẫu, kiểm chứng giải pháp, lập hồ sơ kĩ thuật</td><td class="c">18</td></tr>
<tr><td><b>Yếu tố ảnh hưởng</b></td><td>2 nhóm: sản phẩm (6: thẩm mĩ, nhân trắc, an toàn, năng lượng, vòng đời, phát triển bền vững) và nguồn lực (2: tài chính, công nghệ)</td><td class="c">19</td></tr>
<tr><td><b>Nguyên tắc</b></td><td>2 nhóm: tối ưu (4: lặp đi lặp lại, đơn giản hóa, giải pháp tối ưu, chi phí tài chính tối thiểu) và phát triển bền vững (2: tiết kiệm tài nguyên, bảo vệ môi trường)</td><td class="c">20</td></tr>
<tr><td><b>Hỗ trợ thiết kế</b></td><td>5 phương pháp (động não, sơ đồ tư duy, điều tra, đặt câu hỏi, SCAMPER); SCAMPER có 7 chữ; 5 nhóm phương tiện</td><td class="c">21</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Ba chuỗi thứ tự cần thuộc lòng: <b>7 bước thiết kế</b> (Vấn đề – Tổng quan – Yêu cầu – Giải pháp – Nguyên mẫu – Kiểm chứng – Hồ sơ); <b>4 cuộc cách mạng công nghiệp</b> (hơi nước – điện – công nghệ thông tin – số và AI); <b>chuỗi CAD – CAM – CNC</b> (thiết kế – lập quy trình – gia công).</div>

<h3>III. Những chỗ dễ nhầm xuyên suốt cả sách</h3>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>
<ul>
<li><b>Công nghệ không đồng nghĩa với máy móc</b>; máy móc chỉ là công cụ, phương tiện (Bài 1).</li>
<li>Tín hiệu <b>phản hồi đi từ đầu ra quay về</b>; bấm công tắc bằng tay không phải phản hồi (Bài 2).</li>
<li><b>Điện khí hóa</b> thuộc cuộc cách mạng công nghiệp lần <b>thứ hai</b> (Bài 6).</li>
<li><b>Con số kích thước</b> trên bản vẽ luôn là kích thước thực, không phụ thuộc tỉ lệ; <b>khung tên</b> ở góc dưới bên phải (Bài 8).</li>
<li><b>Gạch mặt cắt</b> dùng nét liền <b>mảnh</b>; <b>điểm tụ</b> nằm trên đường chân trời (Bài 10, 12).</li>
<li><b>Hồ sơ kĩ thuật</b> là bước <b>cuối</b> (bước 7), sau kiểm chứng; <b>nguyên mẫu</b> không nhất thiết làm bằng vật liệu của sản phẩm cuối (Bài 18).</li>
<li><b>Chi phí tài chính tối thiểu</b> thuộc nhóm nguyên tắc <b>tối ưu</b>; <b>SCAMPER</b> là một phương pháp có 7 chữ cái (Bài 20, 21).</li>
</ul>
</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Đề tự luận thường <b>nối các chương với nhau</b>. Ví dụ, khi thiết kế một giá để sách gấp gọn: bước 2 dùng tiêu chí <b>đánh giá sản phẩm</b> (Bài 5) để khảo sát hàng có sẵn; bước 3 đặt yêu cầu theo các <b>yếu tố ảnh hưởng</b> (Bài 19: nhân trắc, an toàn, tài chính…); bước 4 phác ý tưởng bằng <b>hình chiếu trục đo hoặc phối cảnh</b> (Bài 11, 12) và chọn theo các <b>nguyên tắc</b> (Bài 20); bước 5 dựng nguyên mẫu bằng <b>vật liệu, dụng cụ gia công</b> (Bài 21), có thể mô phỏng trên <b>phần mềm CAD</b> (Bài 16); bước 7 lập <b>bản vẽ chi tiết, bản vẽ lắp có bảng kê</b> (Bài 14) theo <b>tiêu chuẩn bản vẽ</b> (Bài 8). Luyện cách chỉ ra <b>mỗi bước dùng kiến thức nào</b> thì sẽ trả lời được các câu dạng này.</div>
`,
      ex: [
        { q: 'Em cần thiết kế một giá để sách gấp gọn cho bàn học. Với mỗi bước sau của quy trình thiết kế, hãy nêu một việc cụ thể và một kiến thức của Chương 1 hoặc Chương 2 hỗ trợ việc đó: bước 2, bước 5, bước 7.',
          a: '<ul><li><b>Bước 2 (tìm hiểu tổng quan):</b> khảo sát các giá sách đang bán, đánh giá theo tiêu chí của sản phẩm (cấu tạo, tính năng, độ bền, thẩm mĩ, giá thành, tác động môi trường) ở Bài 5.</li><li><b>Bước 5 (nguyên mẫu):</b> dựng mô hình bằng bìa hoặc tấm xốp; có thể dựng trước bằng phần mềm CAD (Bài 16) hoặc in 3D (Bài 4).</li><li><b>Bước 7 (hồ sơ kĩ thuật):</b> vẽ bản vẽ chi tiết và bản vẽ lắp có bảng kê (Bài 14), trình bày đúng khổ giấy, khung tên, nét vẽ, cách ghi kích thước (Bài 8).</li></ul>' },
        { q: 'Vì sao quy trình thiết kế phải có bước xác định yêu cầu trước bước đề xuất, đánh giá và lựa chọn giải pháp?',
          a: '<p>Vì yêu cầu và tiêu chí là <b>căn cứ để đánh giá, so sánh và chọn</b> giải pháp (về chức năng, kích thước, tài chính, an toàn, môi trường, thẩm mĩ). Không có tiêu chí thì việc chọn chỉ theo cảm tính, dễ chọn giải pháp không làm được hoặc không đạt yêu cầu.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 2, q: 'Điểm khác nhau cơ bản giữa hệ thống kĩ thuật mạch kín và mạch hở là mạch kín có', o: ['nhiều bộ phận xử lí hơn.', 'đầu vào luôn là năng lượng.', 'tín hiệu phản hồi từ đầu ra trở về.', 'người điều khiển bằng tay.'], a: 2, why: 'Hệ thống mạch kín có tín hiệu phản hồi từ đầu ra quay về để tự điều chỉnh; mạch hở không có.' },
        { t: 'mc', lv: 2, q: 'Cuộc cách mạng công nghiệp lần thứ hai gắn với', o: ['năng lượng điện và sản xuất dây chuyền quy mô lớn.', 'năng lượng hơi nước và cơ giới hóa sản xuất.', 'công nghệ thông tin và tự động hóa.', 'công nghệ số, trí tuệ nhân tạo và Internet vạn vật.'], a: 0, why: 'Lần 2: năng lượng điện, sản xuất dây chuyền quy mô lớn. Lần 1: hơi nước; lần 3: công nghệ thông tin, tự động hóa; lần 4: công nghệ số, AI, IoT.' },
        { t: 'mc', lv: 2, q: 'Trong hình chiếu trục đo xiên góc cân, các hệ số biến dạng theo trục x, y, z lần lượt là', o: ['1; 1; 1.', '0,5; 1; 0,5.', '1; 1; 0,5.', '1; 0,5; 1.'], a: 3, why: 'Hình chiếu trục đo xiên góc cân có p = 1, q = 0,5, r = 1 (trục y bị rút ngắn một nửa).' },
        { t: 'mc', lv: 2, q: 'Thứ tự đúng các bước của quy trình thiết kế kĩ thuật là', o: ['xác định vấn đề → xác định yêu cầu → tìm hiểu tổng quan → đề xuất giải pháp → xây dựng nguyên mẫu → kiểm chứng → lập hồ sơ.', 'xác định vấn đề → tìm hiểu tổng quan → xác định yêu cầu → đề xuất, đánh giá, lựa chọn giải pháp → xây dựng nguyên mẫu → kiểm chứng giải pháp → lập hồ sơ kĩ thuật.', 'tìm hiểu tổng quan → xác định vấn đề → xác định yêu cầu → xây dựng nguyên mẫu → đề xuất giải pháp → kiểm chứng → lập hồ sơ.', 'xác định vấn đề → tìm hiểu tổng quan → xây dựng nguyên mẫu → xác định yêu cầu → kiểm chứng → đề xuất giải pháp → lập hồ sơ.'], a: 1, why: 'Thứ tự 7 bước: xác định vấn đề, tìm hiểu tổng quan, xác định yêu cầu, đề xuất – đánh giá – lựa chọn giải pháp, xây dựng nguyên mẫu, kiểm chứng giải pháp, lập hồ sơ kĩ thuật.' },
        { t: 'mc', lv: 3, q: 'Bản vẽ chi tiết, bản vẽ lắp và bảng kê của một sản phẩm cơ khí thuộc kết quả của bước nào trong quy trình thiết kế kĩ thuật?', o: ['Xác định yêu cầu.', 'Xây dựng nguyên mẫu.', 'Lập hồ sơ kĩ thuật.', 'Tìm hiểu tổng quan.'], a: 2, why: 'Hồ sơ kĩ thuật (bước 7) thể hiện hình dạng, kết cấu, thông số kĩ thuật và quy trình chế tạo, trong đó có các bản vẽ chi tiết, bản vẽ lắp.' },
        { t: 'mc', lv: 3, q: 'Một nhóm học sinh khảo sát các giá đỡ điện thoại đang bán, sau đó đặt tiêu chí: gập gọn, giữ vững máy nặng 200 g, giá dưới 30 nghìn đồng. Nhóm vừa hoàn thành các bước', o: ['tìm hiểu tổng quan và xác định yêu cầu.', 'xác định vấn đề và tìm hiểu tổng quan.', 'đề xuất giải pháp và xây dựng nguyên mẫu.', 'kiểm chứng giải pháp và lập hồ sơ kĩ thuật.'], a: 0, why: 'Khảo sát sản phẩm có sẵn là tìm hiểu tổng quan (bước 2); đặt tiêu chí là xác định yêu cầu (bước 3).' },
        { t: 'mc', lv: 3, q: 'Nguyên tắc nào dưới đây thuộc nhóm nguyên tắc tối ưu trong thiết kế kĩ thuật?', o: ['Tiết kiệm tài nguyên.', 'Bảo vệ môi trường.', 'Phát triển bền vững.', 'Chi phí tài chính tối thiểu.'], a: 3, why: 'Chi phí tài chính tối thiểu là một trong bốn nguyên tắc tối ưu. Tiết kiệm tài nguyên và bảo vệ môi trường thuộc nhóm phát triển bền vững.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu tổng hợp của Công nghệ 10.', it: [
          ['Hồ sơ kĩ thuật của sản phẩm có thể gồm bản vẽ chi tiết, bản vẽ lắp và quy trình công nghệ chế tạo.', 1, 'Đúng. Hồ sơ kĩ thuật thể hiện hình dạng, kết cấu, thông số kĩ thuật và quy trình chế tạo.'],
          ['Điện khí hóa là đặc trưng của cuộc cách mạng công nghiệp lần thứ nhất.', 0, 'Sai. Lần thứ nhất đặc trưng bởi hơi nước, cơ giới hóa; điện khí hóa thuộc lần thứ hai.'],
          ['Trong hình chiếu trục đo xiên góc cân, mặt trước của vật thể (song song với mặt phẳng xOz) giữ nguyên hình dạng thật.', 1, 'Đúng. Vì vậy hình tròn ở mặt trước vẫn vẽ được bằng compa.'],
          ['Chi phí tài chính tối thiểu là một nguyên tắc thuộc nhóm phát triển bền vững.', 0, 'Sai. Đây là một trong bốn nguyên tắc tối ưu; nhóm phát triển bền vững gồm tiết kiệm tài nguyên và bảo vệ môi trường.']
        ] }
      ]
    }
  ]
});
