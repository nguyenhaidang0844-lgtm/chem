/* Công nghệ 11 · Cơ khí · Chương 3 Các phương pháp gia công cơ khí (Bài 7–10). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn Bài 7–9: lí thuyết từng bài (vietjack.me). Bài 10 là bài dự án, không có trang lí thuyết công khai: soạn theo khung dự án và ghi rõ trong bài. */
CN.chapter({
  book: 'cn11-ck', ch: 3, title: 'Các phương pháp gia công cơ khí',
  lead: 'Khái niệm và phân loại gia công cơ khí; đúc, hàn, khoan, tiện, phay; lập quy trình công nghệ gia công chi tiết; dự án chế tạo sản phẩm bằng gia công cắt gọt.',
  lessons: [
    {
      no: 7, title: 'Khái quát về gia công cơ khí',
      aim: 'Học xong bài này em cần: nêu được khái niệm gia công cơ khí; phân loại các phương pháp gia công theo công nghệ và theo lịch sử phát triển; phân biệt gia công không phoi và có phoi, kèm ví dụ.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Nặn tượng đất là <b>tạo hình mà không bỏ đi vật liệu</b>; đẽo tượng gỗ là <b>gọt bớt phần thừa</b>. Gia công cơ khí cũng chia đúng theo hai kiểu ấy: <b>không phoi</b> và <b>có phoi</b>.</div>

<h3>I. Gia công cơ khí</h3>
<div class="box"><p><b>Gia công cơ khí</b> là quá trình chế tạo sản phẩm cơ khí bằng <b>máy móc, công cụ và công nghệ</b>, vận dụng nguyên lí vật lí để biến vật liệu ban đầu thành thành phẩm. Có nhiều phương pháp (đúc, hàn, rèn, khoan, tiện, phay, cắt laser…), chọn theo yêu cầu kĩ thuật và có thể kết hợp.</p></div>

<h3>II. Phân loại</h3>
<h4>1. Theo công nghệ gia công</h4>
<div class="tbl"><table>
<thead><tr><th></th><th>Gia công không phoi</th><th>Gia công có phoi</th></tr></thead>
<tbody>
<tr><td><b>Bản chất</b></td><td>Không làm thay đổi khối lượng vật liệu ban đầu (không lấy bớt vật liệu)</td><td>Bóc bỏ lớp vật liệu thừa thành phoi cho đến khi đạt hình dạng, kích thước, độ nhẵn</td></tr>
<tr><td><b>Phương pháp</b></td><td>Đúc, rèn, dập nóng, dập nguội, cán, kéo, ép, hàn…</td><td>Tiện, phay, bào, xọc, khoan, doa, mài…</td></tr>
<tr><td><b>Sản phẩm</b></td><td>Thường là <b>phôi</b> kích thước thô, độ nhẵn thấp (trừ đúc áp lực, đúc mẫu chảy, rèn khuôn chính xác cho độ chính xác cao)</td><td>Chi tiết đúng bản vẽ; thực hiện trên máy cắt kim loại hoặc dụng cụ cầm tay</td></tr>
</tbody></table></div>
<h4>2. Theo lịch sử phát triển công nghệ</h4>
<ul>
<li><b>Gia công truyền thống:</b> các phương pháp đã quen thuộc như đúc, rèn, hàn, tiện, phay, bào, khoan, mài.</li>
<li><b>Gia công hiện đại:</b> bằng <b>tia lửa điện, tia nước, siêu âm, tia laser</b>…; có khả năng đặc biệt nhưng phạm vi áp dụng chỉ ở một số công việc; sản phẩm có thể là chi tiết trung gian hoặc thành phẩm.</li>
</ul>
<div class="key"><b class="lbl">Ghi nhớ</b><b>Không phoi</b>: đúc – rèn – dập – cán – kéo – ép – hàn (thường ra phôi). <b>Có phoi</b>: tiện – phay – bào – xọc – khoan – doa – mài (ra chi tiết chính xác). <b>Hiện đại</b>: tia lửa điện, tia nước, siêu âm, laser.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Hàn</b> và <b>đúc</b> là gia công <b>không phoi</b>. <b>Mài</b> tạo phoi rất nhỏ nhưng vẫn là gia công <b>có phoi</b>.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Hệ số sử dụng vật liệu của gia công không phoi cao hơn (ít bỏ đi), nên khi sản xuất loạt lớn người ta cố tạo phôi <b>gần đúng hình dạng</b> (đúc chính xác, rèn khuôn) rồi chỉ cắt gọt tinh: tiết kiệm vật liệu, năng lượng và thời gian máy. In 3D (đắp lớp) là một hướng khác cũng "không bỏ phoi".</div>
`,
      ex: [
        { q: 'Xếp các phương pháp sau vào hai nhóm không phoi và có phoi: đúc áp lực, tiện, dập nguội, doa, hàn hồ quang, mài, cán, xọc.',
          a: '<p><b>Không phoi:</b> đúc áp lực, dập nguội, hàn hồ quang, cán. <b>Có phoi:</b> tiện, doa, mài, xọc.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Gia công cơ khí không phoi là phương pháp', o: ['bóc lớp kim loại thừa thành phoi.', 'không làm thay đổi khối lượng vật liệu ban đầu.', 'chỉ thực hiện bằng tay.', 'chỉ áp dụng cho gỗ.'], a: 1, why: 'Gia công không phoi tạo hình mà không lấy bớt vật liệu.' },
        { t: 'mc', lv: 1, q: 'Phương pháp nào sau đây là gia công có phoi?', o: ['Đúc.', 'Rèn.', 'Hàn.', 'Phay.'], a: 3, why: 'Phay cắt bỏ vật liệu thành phoi.' },
        { t: 'mc', lv: 2, q: 'Phương pháp gia công hiện đại là', o: ['gia công bằng tia laser.', 'rèn tay.', 'tiện trên máy tiện cơ.', 'đúc khuôn cát.'], a: 0, why: 'Tia lửa điện, tia nước, siêu âm, laser là phương pháp gia công hiện đại.' },
        { t: 'mc', lv: 2, q: 'Sản phẩm của gia công không phoi như đúc trong khuôn cát thường là', o: ['chi tiết siêu chính xác.', 'phần mềm điều khiển.', 'phôi có kích thước thô, độ nhẵn thấp.', 'dụng cụ đo.'], a: 2, why: 'Gia công không phoi thường tạo phôi; muốn chính xác phải gia công tiếp.' },
        { t: 'mc', lv: 3, q: 'Cần chế tạo một trục đạt độ chính xác và độ nhẵn cao từ phôi thép tròn. Sau khi cắt phôi, nên dùng', o: ['đúc lại.', 'hàn thêm kim loại.', 'dập nóng toàn bộ.', 'tiện rồi mài.'], a: 3, why: 'Tiện tạo hình, mài đạt độ chính xác và độ nhẵn cao (gia công có phoi).' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về gia công cơ khí.', it: [
          ['Có thể kết hợp nhiều phương pháp gia công để tạo một sản phẩm.', 1, 'Đúng.'],
          ['Cán, kéo, ép là gia công có phoi.', 0, 'Sai. Đó là gia công không phoi.'],
          ['Gia công có phoi bóc bỏ lớp kim loại thừa để đạt hình dạng, kích thước, độ nhẵn yêu cầu.', 1, 'Đúng.'],
          ['Phương pháp gia công hiện đại áp dụng được cho mọi công việc, thay thế hoàn toàn phương pháp truyền thống.', 0, 'Sai. Chúng có khả năng đặc biệt nhưng phạm vi áp dụng hạn chế.']
        ] }
      ]
    },
    {
      no: 8, title: 'Một số phương pháp gia công cơ khí',
      aim: 'Học xong bài này em cần: trình bày được bản chất, đặc điểm của đúc, hàn, khoan, tiện, phay; xác định chuyển động của dao, phôi và các thông số cắt; chọn phương pháp phù hợp cho một chi tiết.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Với phương pháp cắt gọt, câu hỏi vàng là: <b>cái gì quay, cái gì tịnh tiến?</b> Tiện: phôi quay, dao tịnh tiến. Phay: dao quay, phôi tịnh tiến. Khoan: mũi khoan vừa quay vừa tịnh tiến.</div>

<h3>I. Đúc</h3>
<p><b>Đúc</b> là rót vật liệu lỏng vào <b>khuôn</b> để tạo hình dạng, kích thước vật đúc. Có đúc khuôn cát, khuôn mẫu chảy, áp lực, li tâm, liên tục.</p>
<ul><li><b>Ưu:</b> đúc được vật từ vài gam đến hàng trăm tấn, hình dạng phức tạp, có thể đúc nhiều kim loại trong một vật.</li><li><b>Hạn chế:</b> độ chính xác không cao, thường dùng làm <b>phôi</b>.</li></ul>

<h3>II. Hàn</h3>
<p><b>Hàn</b> nối các chi tiết bằng cách nung chỗ nối đến trạng thái chảy; kim loại kết tinh tạo <b>mối hàn</b>. Phổ biến: <b>hàn hồ quang</b> (nhiệt hồ quang điện, que hàn bổ sung kim loại) và <b>hàn hơi</b> (nhiệt cháy của khí đốt với oxygen).</p>
<ul><li><b>5 kiểu liên kết hàn:</b> chồng, giáp mối, chữ T, góc, gấp mép.</li><li><b>Ưu:</b> nối được vật liệu khác nhau, tạo chi tiết phức tạp; mối hàn kín, bền.</li><li><b>Hạn chế:</b> nung không đều gây biến dạng, <b>cong vênh</b>.</li></ul>

<h3>III. Khoan, tiện, phay</h3>
<figure class="fig"><svg viewBox="0 0 600 200" role="img" aria-label="Chuyển động khi tiện, phay và khoan">
<defs><marker id="arw-l8c" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#c8301a"/></marker></defs>
<g font-size="15" font-weight="800" fill="#7a1633" text-anchor="middle"><text x="100" y="22">Tiện</text><text x="300" y="22">Phay</text><text x="500" y="22">Khoan</text></g>
<rect x="22" y="70" width="20" height="60" fill="#7a1633" stroke="#2a0a14" stroke-width="2"/><rect x="42" y="82" width="98" height="36" fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"/><line x1="14" y1="100" x2="170" y2="100" stroke="#2a0a14" stroke-width="1" stroke-dasharray="10 3 2 3"/><path d="M152 78 C 170 88 170 112 152 122" fill="none" stroke="#c8301a" stroke-width="2.5" marker-end="url(#arw-l8c)"/><polygon points="96,119 82,150 112,150" fill="#2a0a14"/><line x1="130" y1="162" x2="66" y2="162" stroke="#c8301a" stroke-width="2.5" marker-end="url(#arw-l8c)"/>
<rect x="240" y="122" width="120" height="34" fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"/><circle cx="300" cy="96" r="26" fill="#fff3f7" stroke="#2a0a14" stroke-width="3"/><circle cx="300" cy="96" r="4" fill="#2a0a14"/><g stroke="#2a0a14" stroke-width="2"><line x1="300" y1="70" x2="308" y2="62"/><line x1="326" y1="96" x2="334" y2="104"/><line x1="300" y1="122" x2="292" y2="128"/><line x1="274" y1="96" x2="266" y2="88"/></g><path d="M276 62 C 286 44 314 44 324 62" fill="none" stroke="#c8301a" stroke-width="2.5" marker-end="url(#arw-l8c)"/><line x1="262" y1="170" x2="338" y2="170" stroke="#c8301a" stroke-width="2.5" marker-end="url(#arw-l8c)"/>
<rect x="455" y="130" width="90" height="34" fill="#ffe6ee" stroke="#2a0a14" stroke-width="2"/><rect x="493" y="58" width="14" height="72" fill="#7a1633" stroke="#2a0a14" stroke-width="1.5"/><polygon points="493,130 500,142 507,130" fill="#7a1633"/><path d="M478 52 C 486 38 514 38 522 52" fill="none" stroke="#c8301a" stroke-width="2.5" marker-end="url(#arw-l8c)"/><line x1="528" y1="70" x2="528" y2="122" stroke="#c8301a" stroke-width="2.5" marker-end="url(#arw-l8c)"/>
<g font-size="12" font-weight="700" fill="#2a0a14" text-anchor="middle"><text x="100" y="188">phôi quay, dao tịnh tiến</text><text x="300" y="192">dao quay, phôi tịnh tiến</text><text x="500" y="188">mũi khoan quay + tiến</text></g>
</svg><figcaption>Mũi tên đỏ chỉ chuyển động: quay (đường cong) và tịnh tiến (đường thẳng).</figcaption></figure>
<div class="tbl"><table>
<thead><tr><th></th><th>Khoan</th><th>Tiện</th><th>Phay</th></tr></thead>
<tbody>
<tr><td><b>Chuyển động</b></td><td>Mũi khoan (ruột gà) đồng thời <b>quay và tịnh tiến</b></td><td><b>Phôi quay</b>, <b>dao tịnh tiến</b></td><td><b>Dao quay</b>, <b>phôi tịnh tiến</b></td></tr>
<tr><td><b>Máy</b></td><td>Máy khoan đứng, cần, bàn; cả máy tiện, phay, doa</td><td>Máy tiện vạn năng, tiện CNC</td><td>Máy phay vạn năng, phay CNC</td></tr>
<tr><td><b>Thông số cắt</b></td><td>Vận tốc cắt V<sub>c</sub> (m/phút), lượng chạy dao S (mm/vòng)</td><td>V<sub>c</sub> (m/phút); lượng chạy dao dọc S<sub>d</sub>, ngang S<sub>ng</sub>, chéo S<sub>ch</sub> (mm/vòng)</td><td>Tốc độ cắt V (m/phút), chiều sâu cắt t (mm), lượng chạy dao S</td></tr>
<tr><td><b>Gia công được</b></td><td>Lỗ kín, lỗ hở trên phôi đặc; khoét mở rộng, <b>taro</b> ren lỗ</td><td>Mặt tròn xoay trong, ngoài; mặt đầu, mặt côn, định hình; <b>ren trong, ren ngoài</b>; khoan lỗ; cả kim loại và phi kim</td><td>Mặt phẳng, rãnh, bậc, mặt định hình (kiến thức chung)</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b><b>Tiện:</b> phôi quay. <b>Phay:</b> dao quay. <b>Khoan:</b> mũi khoan quay và tịnh tiến. <b>Đúc</b> làm phôi phức tạp; <b>hàn</b> nối bền, kín nhưng dễ cong vênh.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Đổi chỗ chuyển động giữa tiện và phay là lỗi phổ biến nhất. Tiện chéo là phối hợp <b>đồng thời</b> chạy dao dọc và ngang.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Vận tốc cắt khi tiện: <b>V<sub>c</sub> = π · D · n / 1000</b> (m/phút), với D là đường kính (mm), n là số vòng quay (vòng/phút). Muốn giữ V<sub>c</sub> hợp lí khi tiện đường kính nhỏ phải <b>tăng số vòng quay</b>. Công thức này giúp giải nhiều bài tính chế độ cắt.</div>
`,
      ex: [
        { q: 'Tiện một trục đường kính D = 50 mm với số vòng quay n = 480 vòng/phút. Tính vận tốc cắt (m/phút). Nếu tiện đường kính 25 mm mà giữ nguyên vận tốc cắt thì n bằng bao nhiêu?',
          a: '<p>V<sub>c</sub> = π · 50 · 480 / 1000 ≈ <b>75,4 m/phút</b>. Đường kính giảm một nửa nên muốn giữ V<sub>c</sub> phải tăng gấp đôi: n ≈ <b>960 vòng/phút</b>.</p>' },
        { q: 'Chọn phương pháp chính để: (a) tạo phôi thân bơm hình phức tạp; (b) ghép khung sắt cửa; (c) tạo ren ngoài trên trục.',
          a: '<p>(a) <b>Đúc</b>; (b) <b>hàn</b> (hồ quang); (c) <b>tiện ren</b> trên máy tiện (hoặc dùng bàn ren).</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Khi tiện, chuyển động đúng là', o: ['dao quay, phôi đứng yên.', 'dao quay, phôi tịnh tiến.', 'phôi quay, dao tịnh tiến.', 'cả phôi và dao đứng yên.'], a: 2, why: 'Tiện: phôi quay, dao tịnh tiến.' },
        { t: 'mc', lv: 1, q: 'Phương pháp nối các chi tiết bằng cách nung chỗ nối đến trạng thái chảy rồi để kết tinh là', o: ['hàn.', 'đúc.', 'khoan.', 'phay.'], a: 0, why: 'Đó là phương pháp hàn.' },
        { t: 'mc', lv: 2, q: 'Hạn chế thường gặp của gia công hàn là', o: ['mối nối không kín.', 'không nối được kim loại.', 'chi tiết dễ cong, vênh do biến dạng nhiệt không đều.', 'luôn tạo ra rất nhiều phoi.'], a: 2, why: 'Nung nóng không đều gây biến dạng, cong vênh.' },
        { t: 'mc', lv: 2, q: 'Phát biểu đúng về đúc là', o: ['chỉ đúc được vật nhỏ, đơn giản.', 'đúc được vật hình dạng phức tạp, khối lượng từ vài gam đến hàng trăm tấn.', 'sản phẩm đúc luôn chính xác hơn mài.', 'đúc là gia công có phoi.'], a: 1, why: 'Đúc tạo được vật phức tạp, khối lượng rất rộng, thường làm phôi.' },
        { t: 'mc', lv: 3, q: 'Muốn tạo ren trong một lỗ đã khoan trên tấm thép bằng dụng cụ cắt ren, dùng', o: ['bàn ren.', 'dao phay mặt phẳng.', 'que hàn.', 'mũi taro.'], a: 3, why: 'Taro tạo ren trong lỗ; bàn ren tạo ren ngoài trên trục.' },
        { t: 'mc', lv: 3, q: 'Tiện trục D = 40 mm, n = 600 vòng/phút. Vận tốc cắt gần bằng', o: ['24 m/phút.', '37,7 m/phút.', '75,4 m/phút.', '754 m/phút.'], a: 2, why: 'V = π · 40 · 600 / 1000 ≈ 75,4 m/phút.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về phương pháp gia công.', it: [
          ['Khi phay, dao quay còn phôi tịnh tiến.', 1, 'Đúng.'],
          ['Máy tiện gia công được cả mặt tròn xoay ngoài, trong và tiện ren.', 1, 'Đúng.'],
          ['Sản phẩm đúc thường có độ chính xác rất cao nên không cần gia công thêm.', 0, 'Sai. Độ chính xác không cao, thường làm phôi.'],
          ['Chỉ có bốn kiểu liên kết hàn: chồng, giáp mối, chữ T và góc.', 0, 'Sai. Có năm kiểu, thêm liên kết gấp mép.']
        ] }
      ]
    },
    {
      no: 9, title: 'Quy trình công nghệ gia công chi tiết',
      aim: 'Học xong bài này em cần: nêu được khái niệm, mục đích lập quy trình công nghệ gia công chi tiết; kể đúng các bước chính; lập được quy trình đơn giản cho một chi tiết quen thuộc.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Bản vẽ cho biết <b>"cần làm ra cái gì"</b>; quy trình công nghệ trả lời <b>"làm thế nào, bằng gì, theo thứ tự nào"</b> để đạt đúng bản vẽ với chi phí thấp, năng suất cao.</div>

<h3>I. Khái niệm</h3>
<div class="box"><p><b>Lập quy trình công nghệ gia công chi tiết</b> là phần việc sau khi đã có bản vẽ kĩ thuật: chọn phôi, xác định <b>trình tự gia công</b>, chọn thiết bị, dụng cụ cắt, dụng cụ đo, đồ gá, <b>chế độ cắt</b>, định mức thời gian, bậc thợ…</p></div>
<p><b>Mục tiêu:</b> bảo đảm chất lượng theo bản vẽ với <b>chi phí ít nhất, năng suất cao</b>.</p>

<h3>II. Các bước lập quy trình</h3>
<div class="tbl"><table>
<thead><tr><th class="c">Bước</th><th>Nội dung</th><th>Ví dụ: mặt bích thép C45, 2 cái</th></tr></thead>
<tbody>
<tr><td class="c"><b>1</b></td><td><b>Tìm hiểu chi tiết</b> cần gia công, <b>xác định dạng sản xuất</b></td><td>Hai phần đường kính khác nhau, 4 lỗ bậc; sản xuất <b>đơn chiếc</b></td></tr>
<tr><td class="c"><b>2</b></td><td><b>Chọn phôi</b> và phương pháp chế tạo phôi</td><td>Phôi thép tròn đúng vật liệu; đường kính, chiều dài <b>lớn hơn chi tiết</b> (chừa lượng dư)</td></tr>
<tr><td class="c"><b>3</b></td><td><b>Xác định trình tự</b> các bước gia công: chọn máy, đồ gá, dụng cụ; tính lượng dư, chế độ cắt, thời gian</td><td>Tiện mặt đầu, tiện hai phần đường kính, khoan và khoét 4 lỗ bậc, làm sạch cạnh sắc, kiểm tra</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Ba bước chính: <b>tìm hiểu chi tiết, dạng sản xuất → chọn phôi → xác định trình tự gia công</b>. Phôi luôn lớn hơn chi tiết để có <b>lượng dư gia công</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Quy trình công nghệ gia công <b>không phải</b> quy trình chế tạo cơ khí 5 bước ở Bài 1; nó nằm <b>bên trong</b> bước gia công và chuẩn bị phôi.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Dạng sản xuất quyết định cách chọn: <b>đơn chiếc</b> dùng máy vạn năng, đồ gá thông dụng; <b>hàng loạt, hàng khối</b> dùng máy chuyên dùng, đồ gá chuyên dùng, máy CNC, phôi gần đúng hình dạng (đúc, rèn khuôn). Nguyên tắc sắp trình tự: gia công <b>bề mặt làm chuẩn trước</b>, gia công thô trước, tinh sau.</div>
`,
      ex: [
        { q: 'Lập trình tự gia công một con lăn hình trụ Ø30 × 50 mm có lỗ Ø12 xuyên tâm, bằng thép, số lượng 1 chiếc.',
          a: '<ol><li>Tìm hiểu bản vẽ; sản xuất đơn chiếc.</li><li>Phôi thép tròn Ø32, dài khoảng 55 mm.</li><li>Trên máy tiện: kẹp phôi, tiện mặt đầu → khoan tâm, khoan lỗ Ø12 → tiện mặt trụ ngoài Ø30 → vát mép → cắt đứt dài 50 → trở đầu tiện mặt đầu còn lại, vát mép → kiểm tra bằng thước cặp.</li></ol>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bước đầu tiên khi lập quy trình công nghệ gia công chi tiết là', o: ['tìm hiểu chi tiết cần gia công, xác định dạng sản xuất.', 'đóng gói sản phẩm.', 'tính tiền công thợ.', 'sơn chi tiết.'], a: 0, why: 'Phải hiểu chi tiết và dạng sản xuất trước khi chọn phôi, trình tự.' },
        { t: 'mc', lv: 1, q: 'Mục tiêu của việc lập quy trình công nghệ gia công chi tiết là', o: ['làm chi tiết càng nặng càng tốt.', 'đảm bảo chất lượng theo bản vẽ với chi phí ít nhất, năng suất cao.', 'dùng nhiều máy nhất có thể.', 'tạo ra nhiều phoi nhất.'], a: 1, why: 'Chất lượng đúng bản vẽ, chi phí thấp, năng suất cao.' },
        { t: 'mc', lv: 2, q: 'Kích thước phôi so với chi tiết cần gia công cắt gọt phải', o: ['nhỏ hơn.', 'bằng đúng chi tiết.', 'không liên quan.', 'lớn hơn để có lượng dư gia công.'], a: 3, why: 'Phôi lớn hơn chi tiết, phần dư được cắt bỏ khi gia công.' },
        { t: 'mc', lv: 2, q: 'Chọn máy, đồ gá, dụng cụ, tính chế độ cắt thuộc bước', o: ['tìm hiểu chi tiết.', 'chọn phôi.', 'xác định trình tự các bước gia công.', 'đọc giá vật liệu.'], a: 2, why: 'Khi xác định trình tự gia công phải chọn thiết bị, đồ gá, dụng cụ và tính chế độ cắt.' },
        { t: 'mc', lv: 3, q: 'Cần làm 2 chiếc chi tiết đơn giản cho phòng thí nghiệm. Lựa chọn hợp lí là', o: ['chế tạo khuôn dập chuyên dùng.', 'lập dây chuyền tự động riêng.', 'dùng máy vạn năng và đồ gá thông dụng.', 'đặt đúc áp lực hàng loạt.'], a: 2, why: 'Sản xuất đơn chiếc nên dùng thiết bị vạn năng, tránh chi phí đầu tư lớn.' },
        { t: 'tf', lv: 2, q: 'Xét quy trình công nghệ gia công chi tiết.', it: [
          ['Quy trình được lập sau khi đã có bản vẽ kĩ thuật.', 1, 'Đúng.'],
          ['Chọn phôi và phương pháp chế tạo phôi là một bước của quy trình.', 1, 'Đúng.'],
          ['Quy trình không cần xác định chế độ cắt và thời gian.', 0, 'Sai. Khi xác định trình tự phải tính chế độ cắt, thời gian.'],
          ['Dạng sản xuất không ảnh hưởng gì đến việc lập quy trình.', 0, 'Sai. Bước 1 xác định dạng sản xuất vì nó ảnh hưởng đến cách chọn phôi, máy, đồ gá.']
        ] }
      ]
    },
    {
      no: 10, title: 'Dự án: Chế tạo sản phẩm bằng phương pháp gia công cắt gọt',
      aim: 'Học xong bài này em cần: vận dụng bản vẽ, phương pháp cắt gọt và quy trình công nghệ để chế tạo một sản phẩm đơn giản; làm việc nhóm, giữ an toàn; kiểm tra, đánh giá và báo cáo sản phẩm.',
      html: `
<div class="tip"><b class="lbl">Về bài dự án</b>Đây là bài thực hành tổng hợp của Chương 3. Sách không công bố phần lí thuyết riêng cho bài này, nên nội dung dưới đây được soạn theo khung dự án và kiến thức Bài 7–9; khi làm ở trường hãy theo yêu cầu và sản phẩm cụ thể giáo viên giao.</div>

<h3>I. Các việc của dự án</h3>
<div class="tbl"><table>
<thead><tr><th class="c">Việc</th><th>Làm gì</th><th>Sản phẩm</th></tr></thead>
<tbody>
<tr><td class="c"><b>1</b></td><td>Chọn sản phẩm đơn giản (chốt bậc, con lăn, tay nắm…), phân công nhóm, lập kế hoạch</td><td>Kế hoạch, bảng phân công</td></tr>
<tr><td class="c"><b>2</b></td><td>Đọc hoặc lập <b>bản vẽ chi tiết</b></td><td>Bản vẽ có đủ kích thước, vật liệu</td></tr>
<tr><td class="c"><b>3</b></td><td>Lập <b>quy trình công nghệ</b> (phôi, trình tự, máy, dụng cụ)</td><td>Phiếu quy trình</td></tr>
<tr><td class="c"><b>4</b></td><td>Chuẩn bị phôi, dụng cụ; <b>gia công cắt gọt</b> đúng an toàn</td><td>Sản phẩm</td></tr>
<tr><td class="c"><b>5</b></td><td><b>Kiểm tra</b> kích thước, bề mặt so với bản vẽ; đánh giá; báo cáo</td><td>Biên bản đánh giá, bài thuyết trình</td></tr>
</tbody></table></div>

<h3>II. An toàn khi gia công cắt gọt</h3>
<ul>
<li>Mặc gọn gàng, buộc tóc, đeo <b>kính bảo hộ</b>; <b>không đeo găng tay</b> khi làm việc với chi tiết đang quay.</li>
<li>Kẹp chặt phôi và dao; rút chìa vặn mâm cặp trước khi mở máy.</li>
<li><b>Không dùng tay gạt phoi</b>; dùng móc, chổi khi máy đã dừng.</li>
<li><b>Dừng máy</b> trước khi đo, tháo chi tiết; biết vị trí nút dừng khẩn cấp.</li>
</ul>

<h3>III. Tiêu chí đánh giá gợi ý</h3>
<ul>
<li>Đúng hình dạng, kích thước trong sai lệch cho phép; bề mặt đạt yêu cầu.</li>
<li>Quy trình hợp lí, tiết kiệm vật liệu; thực hiện đúng an toàn, vệ sinh xưởng.</li>
<li>Hồ sơ đầy đủ, trình bày rõ ràng; phân tích được lỗi và cách khắc phục.</li>
</ul>
<div class="key"><b class="lbl">Ghi nhớ</b>Trình tự dự án: <b>chọn sản phẩm → bản vẽ → quy trình công nghệ → gia công → kiểm tra, báo cáo</b>. An toàn: kính bảo hộ, không găng tay gần chi tiết quay, dừng máy khi đo và gạt phoi.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Đeo găng tay vải khi tiện, khoan là <b>sai</b>: găng dễ bị cuốn vào chi tiết đang quay.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Khi sản phẩm sai kích thước, hãy truy nguyên theo bốn hướng: <b>máy</b> (độ rơ, chưa chỉnh), <b>dao</b> (mòn, gá sai chiều cao tâm), <b>phôi</b> (kẹp lệch, vật liệu), <b>người</b> (đọc sai bản vẽ, đo sai). Trình bày được nguyên nhân và biện pháp cho từng hướng là câu trả lời đầy đủ.</div>
`,
      ex: [
        { q: 'Sản phẩm tiện ra có đường kính nhỏ hơn bản vẽ 0,5 mm. Nêu hai nguyên nhân có thể và cách khắc phục.',
          a: '<p>Có thể do <b>chỉnh chiều sâu cắt quá lớn</b> (đọc sai vạch du xích) hoặc <b>đo sai, đo khi chi tiết còn nóng</b>. Khắc phục: cắt thử một đoạn, dừng máy đo bằng thước cặp rồi mới chỉnh; trừ dần chiều sâu cắt ở lát cuối.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Trong dự án chế tạo sản phẩm bằng cắt gọt, việc cần làm trước khi lập quy trình công nghệ là', o: ['đọc hoặc lập bản vẽ chi tiết.', 'bán sản phẩm.', 'sơn sản phẩm.', 'tháo máy tiện.'], a: 0, why: 'Quy trình công nghệ dựa trên bản vẽ chi tiết.' },
        { t: 'mc', lv: 2, q: 'Khi cần gạt phoi trên máy tiện, cách làm an toàn là', o: ['dùng tay gạt khi máy đang chạy.', 'thổi bằng miệng ở sát mâm cặp.', 'dừng máy rồi dùng móc hoặc chổi.', 'đeo găng tay vải rồi gạt khi máy quay.'], a: 2, why: 'Phải dừng máy, dùng dụng cụ gạt phoi.' },
        { t: 'mc', lv: 2, q: 'Trang bị nào KHÔNG nên đeo khi làm việc với chi tiết đang quay?', o: ['Kính bảo hộ.', 'Mũ, lưới giữ tóc.', 'Giày bảo hộ.', 'Găng tay vải.'], a: 3, why: 'Găng tay dễ bị cuốn vào chi tiết quay.' },
        { t: 'mc', lv: 2, q: 'Trước khi đo kích thước chi tiết trên máy cần', o: ['tăng tốc trục chính.', 'dừng máy.', 'tháo dao khỏi bàn dao khi máy chạy.', 'đo khi đang cắt.'], a: 1, why: 'Chỉ đo khi máy đã dừng hẳn.' },
        { t: 'mc', lv: 3, q: 'Nhóm tiện xong thấy chi tiết bị côn (hai đầu đường kính khác nhau). Việc hợp lí tiếp theo là', o: ['giấu sản phẩm lỗi.', 'kiểm tra độ đồng tâm, cách gá phôi và máy, sau đó điều chỉnh rồi gia công lại.', 'đổi sang đúc.', 'bỏ dự án.'], a: 1, why: 'Phân tích nguyên nhân (gá, máy, dao), khắc phục và gia công lại.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về dự án gia công cắt gọt.', it: [
          ['Kiểm tra sản phẩm là so sánh kích thước, bề mặt với yêu cầu trên bản vẽ.', 1, 'Đúng.'],
          ['Có thể bỏ qua bản vẽ nếu sản phẩm đơn giản.', 0, 'Sai. Phải có bản vẽ để chế tạo và kiểm tra.'],
          ['Cần rút chìa vặn mâm cặp trước khi mở máy tiện.', 1, 'Đúng. Chìa còn cắm sẽ văng gây tai nạn.'],
          ['Báo cáo dự án không cần nêu lỗi gặp phải.', 0, 'Sai. Nêu lỗi và cách khắc phục giúp rút kinh nghiệm.']
        ] }
      ]
    }
  ]
});
