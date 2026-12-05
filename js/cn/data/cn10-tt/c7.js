/* Công nghệ 10 · Trồng trọt · Chương 7 Trồng trọt công nghệ cao (Bài 23–25). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.com). */
CN.chapter({
  book: 'cn10-tt', ch: 7, title: 'Trồng trọt công nghệ cao',
  lead: 'Khái niệm, ưu nhược và thực trạng; nhà kính, tưới tự động, Internet vạn vật; thuỷ canh và khí canh.',
  lessons: [
    {
      no: 23, title: 'Giới thiệu về trồng trọt công nghệ cao',
      aim: 'Học xong bài này em cần: nêu khái niệm và các công nghệ được ứng dụng; phân tích ưu điểm, hạn chế; mô tả thực trạng ở Việt Nam.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Trồng trọt công nghệ cao = <b>trồng trọt + nhiều công nghệ tiên tiến phối hợp</b> để làm ra nhiều hơn, ngon hơn, ít phụ thuộc trời đất hơn.</div>

<h3>I. Khái niệm</h3>
<div class="box"><p><b>Trồng trọt công nghệ cao</b> là trồng trọt <b>ứng dụng kết hợp các công nghệ tiên tiến</b> nhằm nâng cao hiệu quả, tạo đột phá về năng suất, chất lượng, đáp ứng nhu cầu xã hội và bảo đảm phát triển nông nghiệp <b>bền vững</b>.</p></div>
<p>Các công nghệ: <b>cơ giới hoá, tự động hoá; công nghệ thông tin; vật liệu mới; công nghệ sinh học; nhà kính; Internet vạn vật (IoT)</b>.</p>

<h3>II. Ưu điểm và hạn chế</h3>
<div class="tbl"><table>
<thead><tr><th>Ưu điểm</th><th>Hạn chế</th></tr></thead>
<tbody>
<tr><td>Dùng đất hiệu quả hơn; <b>tiết kiệm nước, phân, thuốc</b></td><td><b>Chi phí đầu tư cao</b></td></tr>
<tr><td>Năng suất, chất lượng cao, thân thiện môi trường</td><td><b>Thiếu nhân lực</b> chất lượng cao</td></tr>
<tr><td>Chủ động sản xuất, mở rộng quy mô; hạ giá thành, đa dạng sản phẩm</td><td></td></tr>
</tbody></table></div>

<h3>III. Thực trạng ở Việt Nam</h3>
<ul>
<li>Nhà nước ban hành nhiều <b>chủ trương, chính sách</b>, nghị quyết hỗ trợ.</li>
<li>Hầu hết tỉnh, thành có <b>khu nông nghiệp công nghệ cao</b>; doanh nghiệp, hộ dân tích cực tham gia.</li>
<li>Hiệu quả bước đầu (số liệu nêu trong sách): rau nhà lưới doanh thu <b>gấp 2 – 3 lần</b> canh tác truyền thống; rau thuỷ canh khoảng <b>8 – 9 tỉ đồng/ha/năm</b>; hoa khoảng <b>1,2 tỉ đồng/ha/năm</b>.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Ưu: <b>tiết kiệm đầu vào, năng suất – chất lượng cao, chủ động, thân thiện môi trường</b>. Hạn chế: <b>vốn lớn, thiếu nhân lực</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Doanh thu cao <b>chưa phải</b> lợi nhuận cao: phải trừ chi phí đầu tư, vận hành, khấu hao. Không phải cứ dùng máy là công nghệ cao; công nghệ cao là <b>phối hợp</b> nhiều công nghệ tiên tiến.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Khi phân tích vì sao nhân rộng chậm, nêu bốn nút thắt: <b>vốn và tín dụng, đất đai manh mún, nhân lực, đầu ra ổn định</b>; giải pháp tương ứng: liên kết "bốn nhà" (nhà nước, nhà khoa học, doanh nghiệp, nhà nông), hợp tác xã, truy xuất nguồn gốc.</div>
`,
      ex: [
        { q: 'Một hộ nông dân muốn chuyển 2 000 m<sup>2</sup> đất sang trồng dưa lưới trong nhà màng. Nêu ba điều cần tính trước.',
          a: '<p><b>Vốn đầu tư</b> (nhà màng, tưới nhỏ giọt, giống) và khả năng thu hồi; <b>kiến thức kĩ thuật</b>, người vận hành; <b>thị trường tiêu thụ</b>, giá bán, hợp đồng bao tiêu. Thêm: nguồn nước, điện ổn định.</p>' },
        { q: 'Giải thích vì sao trồng trọt công nghệ cao được coi là hướng bền vững.',
          a: '<p>Dùng <b>vừa đủ</b> nước, phân, thuốc theo dữ liệu nên giảm lãng phí và ô nhiễm; nhà kính, chế phẩm sinh học giảm sâu bệnh, giảm thuốc hoá học; năng suất cao giảm sức ép mở rộng diện tích.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Hạn chế của trồng trọt công nghệ cao là', o: ['chi phí đầu tư cao, đòi hỏi nhân lực trình độ.', 'tốn nhiều nước hơn canh tác truyền thống.', 'phụ thuộc hoàn toàn vào thời tiết.', 'năng suất luôn thấp hơn.'], a: 0, why: 'Vốn lớn, thiếu nhân lực chất lượng cao.' },
        { t: 'mc', lv: 1, q: 'Công nghệ nào cho phép thiết bị trên đồng ruộng gửi dữ liệu và nhận lệnh qua mạng?', o: ['Công nghệ đúc.', 'Công nghệ luyện kim.', 'Internet vạn vật (IoT).', 'Công nghệ nung gốm.'], a: 2, why: 'IoT kết nối thiết bị qua Internet.' },
        { t: 'mc', lv: 2, q: 'Ưu điểm về đầu vào của trồng trọt công nghệ cao là', o: ['tốn nhiều phân hơn.', 'bỏ hoàn toàn đất đai.', 'tiết kiệm nước tưới, phân bón, thuốc bảo vệ thực vật.', 'không cần bất kì nguồn năng lượng nào.'], a: 2, why: 'Điều khiển chính xác giúp tiết kiệm đầu vào.' },
        { t: 'mc', lv: 2, q: 'Mục tiêu của trồng trọt công nghệ cao <b>không</b> bao gồm', o: ['nâng cao năng suất, chất lượng.', 'phát triển nông nghiệp bền vững.', 'đáp ứng nhu cầu ngày càng cao của xã hội.', 'tăng phụ thuộc vào thời tiết.'], a: 3, why: 'Công nghệ cao nhằm giảm phụ thuộc thời tiết.' },
        { t: 'mc', lv: 3, q: 'Một mô hình đạt doanh thu 900 triệu đồng/năm, tổng chi phí kể cả khấu hao 780 triệu đồng. Lợi nhuận là', o: ['90 triệu đồng.', '120 triệu đồng.', '780 triệu đồng.', '1 680 triệu đồng.'], a: 1, fix: 1, why: '900 − 780 = 120 triệu đồng.' },
        { t: 'tf', lv: 2, q: 'Xét trồng trọt công nghệ cao.', it: [
          ['Công nghệ sinh học là một trong các công nghệ được ứng dụng.', 1, 'Đúng.'],
          ['Nhiều địa phương ở Việt Nam đã có khu nông nghiệp công nghệ cao.', 1, 'Đúng.'],
          ['Trồng trọt công nghệ cao làm hẹp chủng loại sản phẩm.', 0, 'Sai. Giúp đa dạng sản phẩm.'],
          ['Nhân lực không ảnh hưởng đến việc áp dụng công nghệ cao.', 0, 'Sai. Thiếu nhân lực là hạn chế lớn.']
        ] }
      ]
    },
    {
      no: 24, title: 'Một số công nghệ cao trong trồng trọt',
      aim: 'Học xong bài này em cần: so sánh các mô hình nhà kính; phân biệt các kiểu tưới tự động tiết kiệm; nêu ứng dụng IoT trong trồng trọt.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Ba "cánh tay" của vườn hiện đại: <b>nhà kính</b> che chắn, <b>tưới tự động</b> cho uống đúng lúc, <b>IoT</b> làm bộ não theo dõi và điều khiển.</div>

<h3>I. Công nghệ nhà kính</h3>
<p><b>Nhà kính</b> là công trình có vách và mái bằng kính hoặc vật liệu tương tự để trồng cây, tránh bất lợi của thời tiết và <b>chủ động điều chỉnh</b> điều kiện chăm sóc.</p>
<figure class="fig"><svg viewBox="0 0 360 108" role="img" aria-label="Ba mô hình nhà kính: đơn giản một mái vòm, liên hoàn nhiều mái nối nhau, hiện đại khung thép mái nhọn có thiết bị">
<g fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"><path d="M10 78 V48 Q55 6 100 48 V78 Z"/><path d="M128 78 V48 Q148 22 168 48 Q188 22 208 48 Q228 22 248 48 V78 Z"/><path d="M270 78 V42 L291 20 L312 42 L333 20 L354 42 V78 Z"/></g>
<g stroke="#9b1c40" stroke-width="1.5"><path d="M168 48 V78 M208 48 V78 M291 20 V78 M312 42 V78 M333 20 V78 M270 42 H354"/></g>
<circle cx="301" cy="60" r="6" fill="#ffd166" stroke="#2a0a14"/><circle cx="343" cy="60" r="6" fill="#ffd166" stroke="#2a0a14"/>
<path d="M4 78 H356" stroke="#2a0a14" stroke-width="2.5"/>
<g font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="55" y="97">Đơn giản</text><text x="188" y="97">Liên hoàn</text><text x="312" y="97">Hiện đại</text></g>
</svg></figure>
<div class="tbl"><table>
<thead><tr><th>Mô hình</th><th>Đặc điểm</th><th>Ưu</th><th>Nhược</th></tr></thead>
<tbody>
<tr><td><b>Đơn giản</b></td><td>Vật liệu đơn giản, che mưa gió, rét; dùng 5 – 10 năm</td><td>Dễ làm, tháo lắp, rẻ; hợp vùng khí hậu ôn hoà</td><td>Khó hạ nhiệt mùa hè, khó trồng cây ăn quả, chặn sâu bệnh kém</td></tr>
<tr><td><b>Liên hoàn</b></td><td>Mái nhựa PE hoặc kính; áp dụng nhiều công nghệ; tuổi thọ theo vật liệu mái</td><td>Chi phí phù hợp, mở rộng liên tiếp, ngăn sâu bệnh tốt</td><td>Thi công phức tạp, khó hạ nhiệt mùa hè</td></tr>
<tr><td><b>Hiện đại</b></td><td>Khung thép, mái kính chịu lực, tự động hoá tối đa; dùng <b>trên 15 năm</b></td><td>Chủ động nhiệt độ, độ ẩm; năng suất, chất lượng cao</td><td>Rất đắt, quy trình nghiêm, cần nhân lực giỏi; khó áp dụng vùng khó khăn</td></tr>
</tbody></table></div>

<h3>II. Tưới tự động, tiết kiệm nước</h3>
<p>Cung cấp nước tự động, <b>điều chỉnh lượng và dạng tưới</b> để cây dùng nước tối ưu.</p>
<div class="tbl narrow"><table>
<thead><tr><th>Kiểu</th><th>Đặc điểm</th></tr></thead>
<tbody>
<tr><td><b>Nhỏ giọt</b></td><td>Nước (kèm phân) nhỏ chậm vào vùng rễ, trên mặt đất hoặc trực tiếp vùng có rễ: rất tiết kiệm</td></tr>
<tr><td><b>Phun sương</b></td><td>Hạt nước <b>rất nhỏ</b>, làm mát, tăng ẩm</td></tr>
<tr><td><b>Phun mưa</b></td><td>Hạt nước giống <b>giọt mưa</b>, phủ diện rộng</td></tr>
</tbody></table></div>

<h3>III. Internet vạn vật trong trồng trọt</h3>
<ul>
<li><b>Canh tác chính xác</b> (ứng dụng nổi bật nhất): công nghệ thông tin, định vị <b>GPS</b>, hệ điều khiển, <b>cảm biến, robot, máy bay không người lái</b>: bón, tưới, phun đúng chỗ, đúng lượng.</li>
<li><b>Nhà kính thông minh</b>: theo dõi, điều chỉnh thông số môi trường (tự động hoặc bằng tay), nâng cao năng suất rau, hoa, quả.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Nhà kính: <b>đơn giản (5–10 năm) – liên hoàn – hiện đại (&gt;15 năm)</b>. Tưới: <b>nhỏ giọt, phun sương, phun mưa</b>. IoT: <b>canh tác chính xác, nhà kính thông minh</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Phun sương</b> hạt rất mịn khác <b>phun mưa</b> hạt to hơn. Nhà kính <b>đơn giản</b> không hiệu quả ở nơi hè nắng nóng gay gắt vì khó hạ nhiệt.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Một hệ IoT gồm ba tầng: <b>cảm biến</b> (nhiệt, ẩm, ánh sáng, EC, pH) → <b>truyền dữ liệu</b> (Wi-Fi, LoRa, 4G) → <b>xử lí, điều khiển</b> (máy chủ, ứng dụng ra lệnh bơm, quạt, rèm). Đề yêu cầu thiết kế nên vẽ đủ ba tầng và nêu ngưỡng điều khiển.</div>
`,
      ex: [
        { q: 'Vùng trồng rau ở nơi hè nắng nóng, vốn trung bình muốn mở rộng dần. Chọn mô hình nhà kính nào, cần lưu ý gì?',
          a: '<p><b>Nhà kính liên hoàn</b>: chi phí phù hợp, mở rộng dần được, ngăn sâu bệnh tốt. Lưu ý <b>hạ nhiệt</b> mùa hè: mái thông gió, lưới cắt nắng, phun sương, quạt.</p>' },
        { q: 'Thiết kế ý tưởng tự động tưới nhà kính cà chua bằng IoT.',
          a: '<p>Cảm biến ẩm đất và nhiệt không khí → bộ điều khiển: ẩm đất dưới ngưỡng thì mở van <b>nhỏ giọt</b>, nhiệt cao thì bật <b>phun sương, quạt</b>; dữ liệu gửi điện thoại để theo dõi, chỉnh ngưỡng.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Mô hình nhà kính có tuổi thọ trên 15 năm, khung thép, mái kính chịu lực là', o: ['nhà kính đơn giản.', 'nhà lưới tạm.', 'nhà kính liên hoàn mái tre.', 'nhà kính hiện đại.'], a: 3, why: 'Nhà kính hiện đại bền, khung thép.' },
        { t: 'mc', lv: 2, q: 'Ưu điểm của nhà kính đơn giản là', o: ['dễ thi công, chi phí thấp.', 'tự động hoá hoàn toàn.', 'hạ nhiệt mùa hè rất tốt.', 'dùng được trên 30 năm.'], a: 0, why: 'Đơn giản, rẻ.' },
        { t: 'mc', lv: 1, q: 'Kiểu tưới tiết kiệm nước nhất, đưa nước thẳng vùng rễ là', o: ['tưới tràn.', 'tưới nhỏ giọt.', 'tưới rãnh ngập.', 'tạt gáo.'], a: 1, why: 'Nhỏ giọt đưa nước đúng chỗ.' },
        { t: 'mc', lv: 2, q: 'Ứng dụng nổi bật nhất của IoT trong nông nghiệp theo bài học là', o: ['canh tác chính xác.', 'ủ phân nguội.', 'muối chua rau.', 'ghép cành.'], a: 0, why: 'Canh tác chính xác.' },
        { t: 'mc', lv: 3, q: 'Vườn nấm cần độ ẩm không khí rất cao, tránh làm ướt đẫm giá thể. Kiểu tưới phù hợp là', o: ['tưới ngập.', 'tưới phun mưa hạt to.', 'tưới phun sương.', 'không tưới.'], a: 2, why: 'Phun sương hạt mịn tăng ẩm mà không làm úng.' },
        { t: 'tf', lv: 2, q: 'Xét công nghệ cao trong trồng trọt.', it: [
          ['Nhà kính giúp cây tránh mưa, gió, rét.', 1, 'Đúng.'],
          ['Canh tác chính xác có dùng GPS, cảm biến, máy bay không người lái.', 1, 'Đúng.'],
          ['Nhà kính hiện đại rẻ và dễ áp dụng cho mọi vùng khó khăn.', 0, 'Sai. Rất đắt, đòi hỏi trình độ.'],
          ['Phun sương tạo hạt nước to hơn phun mưa.', 0, 'Sai. Phun sương hạt rất nhỏ.']
        ] }
      ]
    },
    {
      no: 25, title: 'Công nghệ trồng cây không dùng đất',
      aim: 'Học xong bài này em cần: nêu khái niệm, cơ sở khoa học; mô tả cấu tạo, nguyên lí của thuỷ canh và khí canh; so sánh ưu nhược.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Cây không cần "đất", cây cần <b>nước, khoáng, oxygen cho rễ và chỗ đứng</b>. Đưa đủ bốn thứ ấy bằng hệ thống là trồng được.</div>

<h3>I. Khái niệm, cơ sở khoa học</h3>
<p>Trồng cây không dùng đất là trồng trên hệ thống <b>không có đất</b>, gồm <b>thuỷ canh</b> và <b>khí canh</b>. Cơ sở:</p>
<ul>
<li><b>Dung dịch dinh dưỡng</b>: đủ khoáng cần thiết, pha theo loại cây và giai đoạn sinh trưởng.</li>
<li><b>Giá thể</b>: cố định, đỡ cây đứng vững, giữ ẩm, thoáng, giúp rễ phát triển.</li>
</ul>

<h3>II. Các hệ thống</h3>
<figure class="fig"><svg viewBox="0 0 360 150" role="img" aria-label="Ba hệ thống: thuỷ canh không hồi lưu rễ ngâm trong thùng dung dịch; thuỷ canh hồi lưu bơm dung dịch qua máng rồi chảy về bể; khí canh rễ lơ lửng trong buồng được phun sương">
<rect x="10" y="62" width="96" height="58" fill="#fff" stroke="#2a0a14" stroke-width="2"/><rect x="11" y="82" width="94" height="37" fill="#ffd166"/><rect x="6" y="56" width="104" height="8" fill="#ffe6ee" stroke="#2a0a14" stroke-width="1.5"/>
<g fill="#9b1c40"><ellipse cx="32" cy="42" rx="11" ry="9"/><ellipse cx="58" cy="38" rx="12" ry="11"/><ellipse cx="84" cy="43" rx="11" ry="9"/></g>
<g stroke="#2a0a14" stroke-width="1.5" fill="none"><path d="M32 51 V96 M58 49 V104 M84 52 V94 M32 70 l-6 12 M58 74 l7 14 M84 70 l-7 12"/></g>
<path d="M130 62 H236 V76 H130 Z" fill="#fff" stroke="#2a0a14" stroke-width="2"/><path d="M131 70 H235 V75 H131 Z" fill="#ffd166"/>
<g fill="#9b1c40"><ellipse cx="148" cy="47" rx="10" ry="9"/><ellipse cx="180" cy="45" rx="11" ry="10"/><ellipse cx="212" cy="47" rx="10" ry="9"/></g>
<g stroke="#2a0a14" stroke-width="1.5"><path d="M148 56 V72 M180 55 V72 M212 56 V72"/></g>
<rect x="150" y="98" width="62" height="24" fill="#ffd166" stroke="#2a0a14" stroke-width="2"/>
<circle cx="228" cy="110" r="8" fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"/>
<g stroke="#9b1c40" stroke-width="2" fill="none"><path d="M212 110 H220"/><path d="M236 110 H242 V88 H124 V69 H130"/><path d="M200 76 V98"/></g>
<path d="M200 98 l-4 -7 h8 z" fill="#9b1c40"/>
<rect x="260" y="56" width="92" height="66" fill="#fff" stroke="#2a0a14" stroke-width="2"/><rect x="261" y="108" width="90" height="13" fill="#ffd166"/><rect x="256" y="50" width="100" height="8" fill="#ffe6ee" stroke="#2a0a14" stroke-width="1.5"/>
<g fill="#9b1c40"><ellipse cx="282" cy="36" rx="11" ry="9"/><ellipse cx="308" cy="32" rx="12" ry="11"/><ellipse cx="334" cy="37" rx="11" ry="9"/></g>
<g stroke="#2a0a14" stroke-width="1.3" fill="none"><path d="M282 45 V78 l-6 8 M282 66 l6 10 M308 43 V82 l-6 8 M308 66 l7 10 M334 46 V78 l6 8 M334 66 l-6 10"/></g>
<path d="M306 108 V100" stroke="#2a0a14" stroke-width="3"/>
<g fill="#9b1c40"><circle cx="298" cy="94" r="1.8"/><circle cx="306" cy="91" r="1.8"/><circle cx="314" cy="94" r="1.8"/><circle cx="290" cy="90" r="1.8"/><circle cx="322" cy="90" r="1.8"/><circle cx="283" cy="97" r="1.8"/><circle cx="329" cy="97" r="1.8"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="58" y="140">Không hồi lưu</text><text x="183" y="140">Hồi lưu (có bơm)</text><text x="306" y="140">Khí canh</text></g>
</svg></figure>
<div class="tbl"><table>
<thead><tr><th>Hệ thống</th><th>Cấu tạo, nguyên lí</th><th>Ưu</th><th>Nhược</th></tr></thead>
<tbody>
<tr><td><b>Thuỷ canh không hồi lưu</b></td><td>Dung dịch chứa trong thùng, hộp cách nhiệt, không tuần hoàn</td><td>Đơn giản, rẻ</td><td>Dung dịch hay <b>thiếu oxygen</b>, dinh dưỡng và pH giảm dần</td></tr>
<tr><td><b>Thuỷ canh hồi lưu</b></td><td><b>Bơm</b> dung dịch từ bể đến máng trồng, phần dư chảy về bể</td><td>Tiết kiệm thời gian, năng suất cao, nhiều quy mô</td><td>Thiết bị, lắp đặt phức tạp, đắt</td></tr>
<tr><td><b>Khí canh</b></td><td>Rễ <b>lơ lửng trong không khí</b>, buồng kín hoặc bán kín; bể dung dịch, máng đỡ cây, hệ phun sương (bơm, lọc, ống, vòi); dung dịch thừa rơi về bể</td><td>Tiết kiệm nước, cây lớn nhanh, năng suất cao, sạch bệnh, ít hoá chất</td><td>Đầu tư, sửa chữa đắt; <b>tốn điện</b></td></tr>
</tbody></table></div>
<p><b>Ưu chung của thuỷ canh</b>: kiểm soát dinh dưỡng; làm được tại nhà, vùng khô cằn, hải đảo; năng suất cao, vụ ngắn; sạch, giảm ô nhiễm. <b>Nhược</b>: khó áp dụng cho cây lương thực, cây ăn quả; vốn lớn, cần chuyên môn, khó mở rộng đại trà.</p>

<div class="key"><b class="lbl">Ghi nhớ</b>Thuỷ canh: <b>rễ trong dung dịch</b>; khí canh: <b>rễ trong không khí, tưới sương dinh dưỡng</b>. Hồi lưu = dung dịch <b>tuần hoàn</b> nhờ bơm.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Khí canh <b>tiết kiệm nước</b> nhưng <b>tốn điện</b> và rất sợ mất điện: bơm dừng là rễ khô nhanh. Trồng không dùng đất vẫn cần <b>giá thể</b> đỡ cây.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Theo dõi dung dịch bằng hai chỉ số: <b>pH</b> (thường giữ khoảng 5,5 – 6,5) và <b>EC</b> (tổng nồng độ muối). EC giảm: cây đã lấy dinh dưỡng, cần bổ sung; EC tăng: nước bị cây hút nhanh hơn, cần thêm nước.</div>
`,
      ex: [
        { q: 'Trong thùng thuỷ canh không hồi lưu, cây vàng lá, rễ nâu sau hai tuần. Nêu nguyên nhân có thể và cách khắc phục.',
          a: '<p>Dung dịch <b>thiếu oxygen</b> làm rễ thối; dinh dưỡng cạn, pH lệch. Khắc phục: chừa khoảng không cho một phần rễ thở, sục khí; thay hoặc bổ sung dung dịch, đo và chỉnh pH, EC; che sáng thùng để tránh rong.</p>' },
        { q: 'So sánh thuỷ canh và khí canh về cách cung cấp dinh dưỡng và rủi ro khi mất điện.',
          a: '<p>Thuỷ canh: rễ ngâm hoặc tiếp xúc dòng dung dịch, mất điện vẫn còn dung dịch một thời gian (nhất là không hồi lưu). Khí canh: rễ nhận <b>sương</b> dinh dưỡng, mất điện là rễ khô rất nhanh, cần nguồn dự phòng.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Kĩ thuật trồng cây mà rễ lơ lửng trong không khí, nhận dinh dưỡng dạng sương là', o: ['thuỷ canh không hồi lưu.', 'khí canh.', 'canh tác trên đất.', 'tưới phun mưa ngoài đồng.'], a: 1, why: 'Đó là khí canh.' },
        { t: 'mc', lv: 2, q: 'Điểm khác của thuỷ canh hồi lưu so với không hồi lưu là', o: ['dung dịch được bơm đi và thu về bể tuần hoàn.', 'không cần dung dịch dinh dưỡng.', 'rễ cắm trong đất.', 'không cần bơm.'], a: 0, why: 'Hồi lưu nghĩa là tuần hoàn.' },
        { t: 'mc', lv: 2, q: 'Nhược điểm thường gặp của thuỷ canh không hồi lưu là', o: ['dung dịch dễ thiếu oxygen, pH giảm.', 'chi phí lắp đặt rất cao.', 'tốn điện nhiều nhất.', 'không trồng được rau.'], a: 0, why: 'Dung dịch tĩnh dễ thiếu oxygen.' },
        { t: 'mc', lv: 2, q: 'Cây trồng khó áp dụng thuỷ canh nhất trong các cây sau là', o: ['xà lách.', 'rau muống.', 'cải ngọt.', 'cây ăn quả thân gỗ lâu năm.'], a: 3, why: 'Khó áp dụng cho cây ăn quả, cây lương thực.' },
        { t: 'mc', lv: 3, q: 'Dung dịch thuỷ canh đo EC tăng dần dù chưa thêm phân. Giải thích hợp lí là', o: ['cây không hút nước.', 'cây hút nước nhanh hơn hút muối, nồng độ muối đậm lên, cần thêm nước.', 'dung dịch tự sinh thêm đạm.', 'đèn LED tạo ra muối.'], a: 1, why: 'Nước giảm làm nồng độ muối tăng.' },
        { t: 'tf', lv: 2, q: 'Xét trồng cây không dùng đất.', it: [
          ['Dung dịch dinh dưỡng pha theo loại cây và giai đoạn sinh trưởng.', 1, 'Đúng.'],
          ['Khí canh tiết kiệm nước.', 1, 'Đúng.'],
          ['Thuỷ canh không thể làm ở hải đảo.', 0, 'Sai. Triển khai được ở vùng khô cằn, hải đảo.'],
          ['Giá thể giúp đỡ cây và giữ ẩm.', 1, 'Đúng.']
        ] }
      ]
    }
  ]
});
