/* Công nghệ 12 · Lâm nghiệp – Thủy sản · Chương 5 Môi trường nuôi thủy sản (Bài 10–12). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). Ngưỡng độ mặn phân loại nguồn nước viết theo đơn vị ‰ (trang tóm tắt in %),
   cần đối chiếu SGK. Phần “Mở rộng cho HSG” bổ sung từ kiến thức chung. */
CN.chapter({
  book: 'cn12-lts', ch: 5, title: 'Môi trường nuôi thủy sản',
  lead: 'Yêu cầu thủy lí, thủy hoá, thủy sinh của môi trường nuôi; các yếu tố ảnh hưởng; quản lí và xử lí nước trước, trong, sau khi nuôi; ứng dụng công nghệ sinh học.',
  lessons: [
    {
      no: 10, title: 'Giới thiệu về môi trường nuôi thủy sản',
      aim: 'Học xong bài này em cần: nêu các yêu cầu chính của môi trường nuôi; phân tích các yếu tố ảnh hưởng đến môi trường nuôi thủy sản.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Ao nuôi giống một “ngôi nhà nước”: nhiệt độ, độ trong (<b>thủy lí</b>), pH, oxygen, khí độc (<b>thủy hoá</b>) và rong, tảo, vi sinh (<b>thủy sinh</b>) đều phải vừa phải.</div>

<h3>I. Yêu cầu của môi trường nuôi</h3>
<h4>1. Thủy lí</h4>
<ul>
<li><b>Nhiệt độ</b> ảnh hưởng hô hấp, tiêu hoá, sinh sản; mỗi loài cần khoảng riêng, là căn cứ chọn đối tượng nuôi.</li>
<li><b>Độ trong</b>: quá thấp cản quang hợp của phù du, giảm oxygen; quá cao thì nghèo thức ăn tự nhiên. Cá <b>20–30 cm</b>, tôm <b>30–45 cm</b>.</li>
<li><b>Màu nước</b>: nước ngọt nên <b>xanh nhạt</b>; nước lợ, mặn nên <b>vàng nâu</b>. Không tốt: xanh rêu, vàng cam, đỏ gạch.</li>
</ul>
<figure class="fig"><svg viewBox="0 0 360 98" role="img" aria-label="Thang độ trong nước ao: cá thích hợp 20 đến 30 xăng ti mét, tôm 30 đến 45 xăng ti mét">
<g stroke="#2a0a14" stroke-width="1.5"><rect x="20" y="40" width="320" height="16" fill="#ffe6ee"/><rect x="127" y="40" width="53" height="16" fill="#ffd166"/><rect x="180" y="40" width="80" height="16" fill="#9b1c40"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="130" y="30">cá 20–30 cm</text><text x="236" y="30">tôm 30–45 cm</text></g>
<g font-size="11" font-weight="700" fill="#2a0a14" text-anchor="middle"><text x="20" y="70">0</text><text x="127" y="70">20</text><text x="180" y="70">30</text><text x="260" y="70">45</text><text x="334" y="70">60 cm</text></g>
<g font-size="11" font-weight="700" fill="#c8301a" text-anchor="middle"><text x="70" y="90">đục: thiếu oxygen</text><text x="280" y="90">quá trong: nghèo mồi</text></g>
</svg></figure>
<h4>2. Thủy hoá</h4>
<div class="tbl narrow"><table>
<thead><tr><th>Chỉ tiêu</th><th>Yêu cầu</th></tr></thead>
<tbody>
<tr><td><b>pH</b></td><td>Mỗi nhóm cần khoảng riêng; quá cao, quá thấp đều hại</td></tr>
<tr><td><b>NH<sub>3</sub></b></td><td>Nhỏ hơn <b>0,5 mg/L</b>; cao gây độc, chết</td></tr>
<tr><td><b>Độ mặn</b></td><td>Phù hợp từng nhóm</td></tr>
<tr><td><b>Oxygen hoà tan</b></td><td>Chủ yếu từ khí quyển, quang hợp cũng bổ sung; mỗi loài cần mức riêng</td></tr>
</tbody></table></div>
<h4>3. Thủy sinh</h4>
<div class="tbl"><table>
<thead><tr><th>Nhóm</th><th>Vai trò</th></tr></thead>
<tbody>
<tr><td><b>Thực vật thủy sinh</b></td><td>Cung cấp oxygen, nơi trú ẩn, ổn định nhiệt độ, hấp thụ một số kim loại nặng; cần đúng loại, đúng mật độ</td></tr>
<tr><td><b>Sinh vật phù du</b> (động, thực vật trôi nổi)</td><td>Thức ăn chính của loài thủy sản tự nhiên; ổn định hệ sinh thái; cung cấp oxygen, giảm chất độc, ngăn tảo sợi</td></tr>
<tr><td><b>Vi sinh vật</b> (nhiều ở bùn đáy)</td><td>Có lợi: phân giải thức ăn thừa, chất thải, chuyển khí độc. Có hại: gây bệnh, sinh khí độc, tiêu hao oxygen</td></tr>
</tbody></table></div>

<h3>II. Yếu tố ảnh hưởng đến môi trường nuôi</h3>
<ul>
<li><b>Nguồn nước</b> (quan trọng nhất): nước ngọt (nước máy, ngầm, giếng, sông suối, thuỷ nông; độ mặn &lt; 5‰); nước biển ven bờ (độ mặn ≥ 5‰).</li>
<li><b>Tính lưu động</b>: <b>nước chảy</b> thay đổi liên tục, có thể cuốn trôi thức ăn; <b>nước đứng</b> dễ ô nhiễm, cần bơm, sục khí, khuấy, thay nước.</li>
<li><b>Thổ nhưỡng</b>: tính chất lí, hoá, sinh của đất.</li>
<li><b>Thời tiết</b>: nhiệt độ làm đổi bốc hơi, nồng độ chất tan; mưa bão ảnh hưởng oxygen, độ trong; gió làm nước lưu động.</li>
<li><b>Quy trình nuôi</b>: mật độ hợp lí, sục khí, quạt, chế phẩm vi sinh; làm sai dễ dư thức ăn, bệnh, xác chết không được xử lí.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Độ trong cá <b>20–30 cm</b>, tôm <b>30–45 cm</b>; <b>NH<sub>3</sub> &lt; 0,5 mg/L</b>; ngọt <b>xanh nhạt</b>, mặn lợ <b>vàng nâu</b>. Ảnh hưởng: <b>nước, lưu động, đất, thời tiết, quy trình</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Nước ao càng <b>trong vắt</b> không phải càng tốt: nghèo phù du, thiếu thức ăn tự nhiên, tảo đáy dễ phát triển.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Trong nước, NH<sub>3</sub> và NH<sub>4</sub><sup>+</sup> cân bằng với nhau: <b>NH<sub>3</sub> độc hơn</b> và tỉ lệ NH<sub>3</sub> tăng khi <b>pH và nhiệt độ tăng</b>. Phần lớn tôm, cá thích hợp pH khoảng 6,5–8,5; tảo dày làm pH chiều cao vọt, oxygen rạng sáng tụt.</div>
`,
      ex: [
        { q: 'Chiều mùa hè, tảo trong ao dày, pH đo được 9. Vì sao lúc này NH<sub>3</sub> nguy hiểm hơn?',
          a: '<p>pH và nhiệt độ cao đẩy cân bằng NH<sub>4</sub><sup>+</sup> ⇌ NH<sub>3</sub> + H<sup>+</sup> sang phải, tăng tỉ lệ NH<sub>3</sub> độc. Nên giảm cho ăn, thay một phần nước, tăng quạt, kiểm soát tảo.</p>' },
        { q: 'Vì sao ao nước đứng cần quạt nước, sục khí?',
          a: '<p>Nước đứng lưu thông chậm, oxygen khuếch tán kém, chất thải và khí độc tích tụ ở đáy. Quạt, sục khí tăng oxygen hoà tan, đảo đều các tầng nước, đẩy khí độc thoát ra, hỗ trợ vi sinh phân giải.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Hàm lượng NH<sub>3</sub> cho phép trong nước nuôi thủy sản là', o: ['nhỏ hơn 0,5 mg/L.', 'khoảng 5 mg/L.', 'khoảng 50 mg/L.', 'không giới hạn.'], a: 0, why: 'NH<sub>3</sub> rất độc với thủy sản.' },
        { t: 'mc', lv: 1, q: 'Màu nước phù hợp cho ao nuôi thủy sản nước ngọt là', o: ['đỏ gạch.', 'xanh rêu.', 'xanh nhạt.', 'vàng cam.'], a: 2, why: 'Xanh nhạt do tảo lục có lợi.' },
        { t: 'mc', lv: 2, q: 'Độ trong thích hợp của ao nuôi tôm là', o: ['5–10 cm.', '30–45 cm.', '80–100 cm.', 'trên 150 cm.'], a: 1, why: 'Tôm: 30–45 cm.', fix: 1 },
        { t: 'mc', lv: 2, q: 'Nước ao có độ trong quá thấp sẽ', o: ['làm phù du quang hợp mạnh hơn.', 'làm tăng oxygen hoà tan.', 'giúp tôm cá hô hấp dễ dàng.', 'cản trở quang hợp, giảm oxygen trong ao.'], a: 3, why: 'Ánh sáng không xuyên xuống được.' },
        { t: 'mc', lv: 2, q: 'Vi sinh vật có lợi trong ao nuôi có vai trò', o: ['phân giải thức ăn thừa, chất thải, chuyển hoá khí độc.', 'gây bệnh cho tôm cá.', 'sinh ra khí độc.', 'chỉ làm tiêu hao oxygen.'], a: 0, why: 'Làm sạch đáy ao.' },
        { t: 'mc', lv: 3, q: 'Sau một đợt mưa lớn kéo dài, việc người nuôi cần làm là', o: ['không cần kiểm tra gì.', 'tăng gấp đôi lượng thức ăn.', 'đo lại pH, độ mặn, oxygen, độ trong để xử lí kịp thời.', 'tắt hết quạt nước, sục khí.'], a: 2, why: 'Mưa làm các chỉ tiêu thay đổi đột ngột.' },
        { t: 'tf', lv: 2, q: 'Xét môi trường nuôi thủy sản.', it: [
          ['Nguồn nước là yếu tố đầu tiên và quan trọng nhất trong nuôi thủy sản.', 1, 'Đúng.'],
          ['Môi trường nước đứng khó bị ô nhiễm hơn nước chảy.', 0, 'Sai. Nước đứng rất dễ ô nhiễm.'],
          ['Thực vật thủy sinh có thể hấp thụ một số kim loại nặng.', 1, 'Đúng.'],
          ['Nhiệt độ nước ảnh hưởng đến hô hấp, tiêu hoá, sinh sản của thủy sản.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 11, title: 'Quản lí môi trường nuôi thủy sản',
      aim: 'Học xong bài này em cần: nêu vai trò quản lí môi trường nuôi; trình bày biện pháp quản lí nước trước, trong và sau khi nuôi.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Quản lí nước theo ba mốc: <b>trước khi thả</b> (lọc, kiểm tra), <b>trong khi nuôi</b> (đo, điều chỉnh, dọn thải), <b>sau thu hoạch</b> (xử lí rồi mới xả).</div>

<h3>I. Vai trò</h3>
<ul>
<li>Giữ điều kiện sống <b>ổn định, phù hợp</b> để thủy sản sinh trưởng, phát triển.</li>
<li><b>Giảm chi phí</b> xử lí ô nhiễm; ngăn <b>ô nhiễm diện rộng</b>.</li>
<li>Hạn chế tác động xấu đến <b>sức khoẻ con người</b>.</li>
</ul>

<h3>II. Biện pháp quản lí</h3>
<figure class="fig"><svg viewBox="0 0 360 100" role="img" aria-label="Ba giai đoạn quản lí nước: trước khi nuôi, trong quá trình nuôi, sau khi nuôi">
<g stroke="#2a0a14" stroke-width="2"><rect x="4" y="8" width="104" height="86" fill="#ffe6ee"/><rect x="128" y="8" width="104" height="86" fill="#ffd166"/><rect x="252" y="8" width="104" height="86" fill="#ffe6ee"/></g>
<g font-size="11" font-weight="800" fill="#9b1c40" text-anchor="middle"><text x="56" y="26">TRƯỚC</text><text x="180" y="26">TRONG</text><text x="304" y="26">SAU</text></g>
<g font-size="11" font-weight="700" fill="#2a0a14" text-anchor="middle"><text x="56" y="46">kiểm tra,</text><text x="56" y="62">xử lí nước;</text><text x="56" y="78">ao dự trữ</text><text x="180" y="46">đo nhiệt, pH,</text><text x="180" y="62">oxygen, NH₃;</text><text x="180" y="78">dọn chất thải</text><text x="304" y="46">lắng, lọc,</text><text x="304" y="62">xử lí hoá,</text><text x="304" y="78">sinh học</text></g>
<g fill="#9b1c40"><path d="M126 51 l-14 -7 v14 z"/><path d="M250 51 l-14 -7 v14 z"/></g>
</svg></figure>
<div class="tbl"><table>
<thead><tr><th>Giai đoạn</th><th>Việc cần làm</th></tr></thead>
<tbody>
<tr><td><b>Trước khi nuôi</b></td><td>Kiểm tra, đánh giá, xử lí để đạt chỉ số an toàn; có hệ thống dự trữ nước; xử lí nước nuôi, nước thải đúng quy định → <b>chủ động số lượng, lưu lượng, chất lượng</b></td></tr>
<tr><td><b>Thủy lí</b> (trong nuôi)</td><td>Kiểm tra thường xuyên, nhất là khi nắng nóng, mưa nhiều, lạnh đột ngột. Nóng: che mái, bổ sung nước. Lạnh: nâng nhiệt, chiếu đèn, sục khí</td></tr>
<tr><td><b>Thủy hoá</b></td><td>Đo định kì độ mặn, pH, oxygen hoà tan, NH<sub>3</sub></td></tr>
<tr><td><b>Thủy sinh</b></td><td>Kiểm tra tảo định kì hoặc khi màu nước lạ; quản lí rong rêu, vi sinh vật, cây ven bờ</td></tr>
<tr><td><b>Chất thải</b></td><td>Bổ sung chế phẩm vi sinh, enzyme; thu gom cơ học theo chu kì</td></tr>
<tr><td><b>Sau khi nuôi</b></td><td>Nước thải phải xử lí: lắng, lọc, hoá chất, chế phẩm sinh học</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b><b>Trước</b>: kiểm tra, dự trữ, xử lí. <b>Trong</b>: lí – hoá – sinh – chất thải. <b>Sau</b>: xử lí rồi mới xả.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Đo <b>pH, oxygen, NH<sub>3</sub></b> là quản lí <b>thủy hoá</b>; theo dõi <b>tảo, rong</b> là quản lí <b>thủy sinh</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Oxygen trong ao dao động theo ngày đêm: cao nhất buổi chiều (tảo quang hợp), thấp nhất <b>rạng sáng</b>. Vì vậy cần bật quạt ban đêm và đo oxygen lúc sáng sớm mới thấy rủi ro thật.</div>
`,
      ex: [
        { q: 'Vì sao nên có ao lắng, ao dự trữ nước riêng?',
          a: '<p>Để lắng, lọc, khử mầm bệnh trước khi cấp vào ao nuôi; có nước sạch thay kịp khi ao xấu hay nguồn nước bên ngoài ô nhiễm, nhiễm dịch; chủ động số lượng và chất lượng nước.</p>' },
        { q: 'Đợt rét đậm, nhiệt độ ao cá rô phi giảm nhanh. Đề xuất cách xử lí.',
          a: '<p>Nâng mực nước, che chắn gió bắc, dùng hệ thống nâng nhiệt hoặc chiếu đèn nếu có, sục khí hợp lí, giảm hoặc ngừng cho ăn, theo dõi cá thường xuyên; có thể thu hoạch sớm cá đạt cỡ.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Mục đích quản lí nguồn nước trước khi nuôi là', o: ['chủ động kiểm soát số lượng, lưu lượng và chất lượng nước.', 'làm nước ấm nhất có thể.', 'tăng hàm lượng NH<sub>3</sub>.', 'giảm oxygen hoà tan.'], a: 0, why: 'Nước sạch, đủ và chủ động.' },
        { t: 'mc', lv: 1, q: 'Khi nhiệt độ ao nuôi tăng quá cao, nên', o: ['chiếu đèn sưởi.', 'làm mái che hoặc bổ sung nước mát.', 'rút cạn nước.', 'tăng mật độ nuôi.'], a: 1, why: 'Hạ nhiệt cho ao.' },
        { t: 'mc', lv: 2, q: 'Nhóm chỉ tiêu thủy hoá cần đo định kì gồm', o: ['tảo sợi, rong đáy.', 'cây trồng ven bờ.', 'độ trong và màu nước.', 'pH, độ mặn, oxygen hoà tan, NH<sub>3</sub>.'], a: 3, why: 'Các chỉ tiêu hoá học của nước.' },
        { t: 'mc', lv: 2, q: 'Cách quản lí chất thải trong khi nuôi là', o: ['để thức ăn thừa tích tụ ở đáy.', 'đổ thêm phân tươi xuống ao.', 'bổ sung chế phẩm vi sinh, enzyme, thu gom cơ học định kì.', 'không bao giờ thay nước.'], a: 2, why: 'Phân giải và loại bỏ chất thải.' },
        { t: 'mc', lv: 2, q: 'Nước thải sau vụ nuôi trước khi ra môi trường cần', o: ['được lắng, lọc, xử lí hoá chất hoặc sinh học.', 'xả thẳng ra sông.', 'bơm sang ao đang nuôi khác.', 'cho chảy tràn ra ruộng lân cận.'], a: 0, why: 'Tránh ô nhiễm, lây bệnh.' },
        { t: 'mc', lv: 3, q: 'Nước ao đột ngột đặc màu xanh rêu, sáng sớm cá nổi đầu. Việc nên làm trước là', o: ['cho ăn nhiều hơn.', 'tăng sục khí, giảm ăn, thay một phần nước, kiểm tra tảo và oxygen.', 'thả thêm cá.', 'bón thêm phân gây màu.'], a: 1, why: 'Thiếu oxygen do tảo dày.' },
        { t: 'tf', lv: 2, q: 'Xét quản lí môi trường nuôi thủy sản.', it: [
          ['Quản lí môi trường tốt giúp giảm chi phí xử lí ô nhiễm.', 1, 'Đúng.'],
          ['Chỉ cần kiểm tra nước một lần lúc mới thả giống.', 0, 'Sai. Phải kiểm tra định kì và khi thời tiết bất thường.'],
          ['Nên có hệ thống dự trữ nước để cấp khi cần.', 1, 'Đúng.'],
          ['Quản lí môi trường nuôi không liên quan đến sức khoẻ con người.', 0, 'Sai. Giúp hạn chế tác động xấu đến sức khoẻ.']
        ] }
      ]
    },
    {
      no: 12, title: 'Biện pháp xử lí môi trường nuôi thủy sản',
      aim: 'Học xong bài này em cần: trình bày quy trình xử lí nước trước khi nuôi và sau thu hoạch; nêu ứng dụng công nghệ sinh học trong xử lí môi trường nuôi.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Trước khi thả: <b>lọc → khử → trung hoà → nuôi tảo</b>. Sau khi thu: để <b>vi sinh, tảo, nhuyễn thể</b> dọn dẹp giúp.</div>

<h3>I. Xử lí môi trường nuôi</h3>
<h4>1. Xử lí nước trước khi nuôi</h4>
<p>Hoá chất dùng phải phù hợp và <b>trong danh mục cho phép</b>.</p>
<figure class="fig"><svg viewBox="0 0 360 122" role="img" aria-label="Bốn bước xử lí nước trước khi nuôi: lắng lọc, diệt tạp khử khuẩn, khử hoá chất, bón phân gây màu">
<g stroke="#2a0a14" stroke-width="2"><rect x="4" y="8" width="162" height="44" fill="#ffe6ee"/><rect x="194" y="8" width="162" height="44" fill="#ffd166"/><rect x="194" y="72" width="162" height="44" fill="#ffe6ee"/><rect x="4" y="72" width="162" height="44" fill="#ffd166"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="85" y="26">1. Lắng lọc</text><text x="275" y="26">2. Diệt tạp, khử khuẩn</text><text x="275" y="90">3. Khử hoá chất</text><text x="85" y="90">4. Bón phân gây màu</text></g>
<g font-size="11" font-weight="700" fill="#9b1c40" text-anchor="middle"><text x="85" y="43">bỏ rác, cá tạp</text><text x="275" y="43">diệt mầm bệnh</text><text x="275" y="107">loại dư lượng</text><text x="85" y="107">nuôi phù du</text></g>
<g stroke="#9b1c40" stroke-width="2.5" fill="none"><path d="M166 30 H185"/><path d="M275 52 V63"/><path d="M194 94 H175"/></g>
<g fill="#9b1c40"><path d="M194 30 l-9 -5 v10 z"/><path d="M275 72 l-5 -9 h10 z"/><path d="M166 94 l9 -5 v10 z"/></g>
</svg></figure>
<p>Bón phân gây màu giúp phù du phát triển làm thức ăn tự nhiên, tạo oxygen, hấp thụ chất độc, hạn chế tảo đáy.</p>
<h4>2. Xử lí nước sau khi thu hoạch</h4>
<p>Nước chứa nhiều chất độc từ thức ăn thừa, chất thải, xác vật nuôi nên phải xử lí:</p>
<ul>
<li><b>Hệ vi sinh vật</b>: bổ sung chủng có lợi phân giải chất hữu cơ và chất độc.</li>
<li><b>Hệ động, thực vật</b>: thực vật phù du, tảo, rong rêu hấp thụ chất độc; động vật ven biển ăn phù du, tảo làm sạch nước.</li>
</ul>

<h3>II. Ứng dụng công nghệ sinh học</h3>
<div class="tbl"><table>
<thead><tr><th>Mục tiêu</th><th>Cách làm</th><th>Vi sinh vật, enzyme</th></tr></thead>
<tbody>
<tr><td><b>Chất thải hữu cơ</b></td><td>Tuyển chọn chủng an toàn, nhân nuôi làm chế phẩm; tách enzyme phân giải</td><td><i>Bacillus subtilis</i>, <i>B. licheniformis</i>, <i>Lactobacillus acidophilus</i>, <i>Saccharomyces cerevisiae</i>, <i>Rhodopseudomonas palustris</i>; amylase, protease, cellulase</td></tr>
<tr><td><b>Khí độc</b> (NH<sub>3</sub>, NO<sub>2</sub>, H<sub>2</sub>S)</td><td>Chọn chủng phân giải khí độc, nhân lượng lớn rồi bổ sung</td><td><i>Nitrosomonas</i> spp., <i>Nitrobacter</i> spp.</td></tr>
<tr><td><b>Vi sinh vật gây hại</b></td><td>Chọn vi sinh có lợi đối kháng, ức chế mầm bệnh</td><td><i>Bacillus</i> spp., <i>Enterococcus</i> spp., <i>Lactobacillus</i> spp.</td></tr>
</tbody></table></div>
<figure class="fig"><svg viewBox="0 0 360 84" role="img" aria-label="Chuyển hoá đạm: ammonia được Nitrosomonas chuyển thành nitrite, rồi Nitrobacter chuyển thành nitrate ít độc">
<g stroke="#2a0a14" stroke-width="2"><rect x="4" y="26" width="80" height="36" fill="#c8301a"/><rect x="140" y="26" width="80" height="36" fill="#ffd166"/><rect x="276" y="26" width="80" height="36" fill="#ffe6ee"/></g>
<g font-size="12" font-weight="800" text-anchor="middle"><text x="44" y="49" fill="#fff">NH<tspan font-size="9" dy="3">3</tspan><tspan dy="-3"> độc</tspan></text><text x="180" y="49" fill="#2a0a14">NO<tspan font-size="9" dy="3">2</tspan><tspan font-size="9" dy="-8">−</tspan><tspan dy="5"> độc</tspan></text><text x="316" y="49" fill="#2a0a14">NO<tspan font-size="9" dy="3">3</tspan><tspan font-size="9" dy="-8">−</tspan><tspan dy="5"> ít độc</tspan></text></g>
<g stroke="#9b1c40" stroke-width="2.5"><path d="M84 44 H131"/><path d="M220 44 H267"/></g>
<g fill="#9b1c40"><path d="M140 44 l-9 -5 v10 z"/><path d="M276 44 l-9 -5 v10 z"/></g>
<g font-size="11" font-weight="700" fill="#2a0a14" text-anchor="middle"><text x="112" y="18">Nitrosomonas</text><text x="248" y="18">Nitrobacter</text><text x="180" y="78">quá trình cần oxygen</text></g>
</svg></figure>

<div class="key"><b class="lbl">Ghi nhớ</b>Nước trước nuôi: <b>lắng lọc → khử khuẩn → khử hoá chất → gây màu</b>. Công nghệ sinh học xử lí <b>chất thải, khí độc, mầm bệnh</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Vừa khử khuẩn xong <b>không thả giống ngay</b> được: phải khử hết dư lượng hoá chất rồi mới gây màu.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Hai bước nitrate hoá là <b>hiếu khí</b>: NH<sub>4</sub><sup>+</sup> → NO<sub>2</sub><sup>−</sup> → NO<sub>3</sub><sup>−</sup>, nên dùng chế phẩm kèm sục khí. <i>Rhodopseudomonas palustris</i> là vi khuẩn tía quang hợp, thường dùng xử lí đáy ao.</div>
`,
      ex: [
        { q: 'Vì sao khi bổ sung chế phẩm Nitrosomonas, Nitrobacter nên đồng thời tăng sục khí?',
          a: '<p>Đây là vi khuẩn hiếu khí, quá trình oxi hoá NH<sub>4</sub><sup>+</sup> thành NO<sub>2</sub><sup>−</sup> rồi NO<sub>3</sub><sup>−</sup> tiêu thụ oxygen; thiếu oxygen vi khuẩn hoạt động kém và thủy sản cũng bị ngạt.</p>' },
        { q: 'Nêu cách dùng sinh vật để làm sạch nước thải ao tôm trước khi xả.',
          a: '<p>Đưa nước qua ao xử lí thả rong, tảo hấp thụ N, P; thả nhuyễn thể (nghêu, hàu) và cá ăn phù du, tảo; bổ sung vi sinh phân giải hữu cơ; đạt chỉ tiêu mới xả hoặc tái sử dụng.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bước đầu tiên trong xử lí nước trước khi nuôi thủy sản là', o: ['bón phân gây màu.', 'diệt tạp, khử khuẩn.', 'lắng lọc.', 'khử hoá chất.'], a: 2, why: 'Loại rác, cá tạp, cặn trước.' },
        { t: 'mc', lv: 1, q: 'Bón phân gây màu nước nhằm chủ yếu', o: ['diệt hết tôm cá.', 'bổ sung dinh dưỡng cho phù du phát triển làm thức ăn tự nhiên.', 'làm nước đục bùn.', 'tăng NH<sub>3</sub> trong ao.'], a: 1, why: 'Gây màu là nuôi phù du.' },
        { t: 'mc', lv: 2, q: 'Hoá chất xử lí nước nuôi thủy sản phải', o: ['càng mạnh càng tốt.', 'tự pha theo kinh nghiệm bất kì.', 'dùng không cần ghi chép.', 'phù hợp và nằm trong danh mục cho phép.'], a: 3, why: 'An toàn cho vật nuôi, con người.' },
        { t: 'mc', lv: 2, q: 'Cặp vi khuẩn thường dùng chuyển hoá khí độc chứa nitrogen là', o: ['<i>Nitrosomonas</i> và <i>Nitrobacter</i>.', '<i>Salmonella</i> và <i>E. coli</i> gây bệnh.', '<i>Vibrio</i> và <i>Aeromonas</i>.', '<i>Clostridium</i> và <i>Streptococcus</i>.'], a: 0, why: 'Nhóm vi khuẩn nitrate hoá.' },
        { t: 'mc', lv: 2, q: 'Enzyme phân giải tinh bột dư thừa trong nước nuôi là', o: ['protease.', 'cellulase.', 'amylase.', 'lipase.'], a: 2, why: 'Amylase phân giải tinh bột.' },
        { t: 'mc', lv: 3, q: 'Sau khi khử khuẩn nước bằng chlorine, trước khi gây màu và thả giống cần', o: ['thả giống ngay.', 'khử, loại hết dư lượng chlorine.', 'cho thêm chlorine gấp đôi.', 'bơm vào nước thải của ao cũ.'], a: 1, why: 'Chlorine dư diệt cả phù du và giống.' },
        { t: 'tf', lv: 2, q: 'Xét xử lí môi trường nuôi thủy sản.', it: [
          ['Tảo, rong có thể hấp thụ một số chất độc trong nước nuôi.', 1, 'Đúng.'],
          ['Một số loài <i>Bacillus</i> có thể ức chế vi sinh vật gây bệnh.', 1, 'Đúng.'],
          ['Nước sau thu hoạch rất sạch nên xả thẳng được.', 0, 'Sai. Chứa nhiều chất độc hại.'],
          ['Chế phẩm vi sinh dùng cho ao phải chọn chủng an toàn với thủy sản.', 1, 'Đúng.']
        ] }
      ]
    }
  ]
});
