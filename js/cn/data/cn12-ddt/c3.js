/* Công nghệ 12 · Điện – điện tử · Chương 3 Hệ thống điện trong gia đình (Bài 8–10). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết Bài 8–9 (vietjack.me); Bài 10 là bài thiết kế, lắp đặt: dựa trên trang giải bài (mạch hai công tắc ba cực) và kiến thức lắp đặt điện. */
CN.chapter({
  book: 'cn12-ddt', ch: 3, title: 'Hệ thống điện trong gia đình',
  lead: 'Cấu trúc và sơ đồ hệ thống điện gia đình; chức năng, thông số các thiết bị điện và cách chọn dây, aptomat; thiết kế, lắp đặt mạch điều khiển.',
  lessons: [
    {
      no: 8, title: 'Hệ thống điện trong gia đình',
      aim: 'Học xong bài này em cần: nêu nhiệm vụ, cấu trúc hệ thống điện trong gia đình; phân biệt sơ đồ nguyên lí và sơ đồ lắp đặt, biết trình tự vẽ.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Điện vào nhà đi theo thứ bậc: <b>công tơ</b> đếm số, <b>tủ tổng</b> bảo vệ cả nhà, <b>tủ nhánh</b> từng tầng, từng phòng, rồi đến <b>công tắc, ổ cắm</b> và thiết bị.</div>

<h3>I. Cấu trúc chung</h3>
<div class="box"><p><b>Nhiệm vụ:</b> phân phối điện từ <b>mạng điện hạ áp</b> đến các thiết bị sử dụng điện trong gia đình.</p></div>
<div class="tbl"><table>
<thead><tr><th>Thành phần</th><th>Vị trí</th><th>Nhiệm vụ</th></tr></thead>
<tbody>
<tr><td><b>Thiết bị đóng cắt nguồn và đo lường</b></td><td>Tủ điện ngoài trời</td><td>Đóng cắt, bảo vệ quá tải nguồn từ lưới; <b>công tơ</b> đo điện năng tiêu thụ</td></tr>
<tr><td><b>Tủ điện tổng</b></td><td>Trong nhà</td><td>Bảo vệ quá tải, đóng cắt nguồn cho cả hệ thống và các mạch nhánh</td></tr>
<tr><td><b>Tủ điện nhánh</b></td><td>Phòng, tầng</td><td>Bảo vệ quá tải, đóng cắt từng mạch nhánh</td></tr>
<tr><td><b>Công tắc, thiết bị lấy điện</b></td><td>Nơi dùng</td><td>Công tắc đóng cắt cho tải; ổ cắm lấy điện cho tải</td></tr>
<tr><td><b>Dây dẫn</b></td><td>Khắp nhà</td><td>Kết nối, truyền điện đến tải</td></tr>
</tbody></table></div>

<h3>II. Sơ đồ hệ thống điện</h3>
<div class="tbl"><table>
<thead><tr><th></th><th>Sơ đồ nguyên lí</th><th>Sơ đồ lắp đặt</th></tr></thead>
<tbody>
<tr><td><b>Thể hiện</b></td><td>Hoạt động và liên hệ điện giữa các thiết bị; <b>không</b> chỉ rõ vị trí, khoảng cách dây</td><td><b>Vị trí</b> và cách kết nối thiết bị</td></tr>
<tr><td><b>Dùng để</b></td><td>Hiểu nguyên lí làm việc</td><td>Dự trù vật liệu, thi công, khắc phục sự cố</td></tr>
<tr><td><b>Trình tự vẽ</b></td><td>1. Xác định mục đích, yêu cầu → 2. Phân tích liên hệ điện → 3. Vẽ sơ đồ</td><td>1. Thống kê thiết bị, kí hiệu → 2. Xác định vị trí tải, tủ, bảng điện, công tắc → 3. Vẽ dây nguồn và dây nối, đúng, an toàn, gọn, dễ đọc</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Thứ bậc: <b>công tơ → tủ tổng → tủ nhánh → công tắc, ổ cắm → tải</b>. Sơ đồ <b>nguyên lí</b> = hoạt động; sơ đồ <b>lắp đặt</b> = vị trí.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Dự trù vật liệu, tính chiều dài dây phải dùng <b>sơ đồ lắp đặt</b>, không dùng sơ đồ nguyên lí.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Chia mạch nhánh theo công năng (chiếu sáng, ổ cắm, điều hòa, bếp từ, bình nóng lạnh) giúp sự cố ở một nhánh <b>không mất điện cả nhà</b> và dễ chọn aptomat, tiết diện dây phù hợp từng nhánh.</div>
`,
      ex: [
        { q: 'Nhà hai tầng, mỗi tầng có đèn, quạt, ổ cắm; tầng 1 có bếp từ. Đề xuất cách bố trí tủ điện và mạch nhánh.',
          a: '<p>Công tơ ngoài nhà → tủ tổng ở tầng 1 (aptomat tổng) → tủ nhánh mỗi tầng; tách mạch <b>chiếu sáng</b>, <b>ổ cắm</b> mỗi tầng; bếp từ một mạch riêng có aptomat riêng, dây tiết diện lớn.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Thiết bị đo lượng điện năng tiêu thụ của gia đình là', o: ['cầu chì.', 'công tơ điện.', 'ổ cắm.', 'công tắc.'], a: 1, why: 'Công tơ điện đo điện năng.' },
        { t: 'mc', lv: 1, q: 'Sơ đồ thể hiện vị trí kết nối các thiết bị trong hệ thống điện là', o: ['sơ đồ nguyên lí.', 'sơ đồ khối tư duy.', 'bản vẽ cơ khí.', 'sơ đồ lắp đặt.'], a: 3, why: 'Sơ đồ lắp đặt chỉ vị trí.' },
        { t: 'mc', lv: 2, q: 'Tủ điện nhánh thường đặt ở', o: ['các phòng hoặc tầng nhà.', 'trạm biến áp.', 'cột điện cao thế.', 'nhà máy điện.'], a: 0, why: 'Tủ nhánh đặt ở phòng, tầng.' },
        { t: 'mc', lv: 2, q: 'Bước đầu tiên khi vẽ sơ đồ nguyên lí là', o: ['mua dây điện.', 'khoan tường.', 'xác định mục đích và yêu cầu mạch điện.', 'lắp ổ cắm.'], a: 2, why: 'Xác định mục đích, yêu cầu trước.' },
        { t: 'mc', lv: 3, q: 'Muốn dự trù số mét dây cần mua cho căn phòng, em dựa vào', o: ['sơ đồ nguyên lí.', 'sơ đồ lắp đặt.', 'hóa đơn tiền điện.', 'nhãn năng lượng.'], a: 1, why: 'Sơ đồ lắp đặt cho biết vị trí và đường dây.' },
        { t: 'tf', lv: 2, q: 'Xét hệ thống điện gia đình.', it: [
          ['Hệ thống điện gia đình phân phối điện từ mạng hạ áp đến các thiết bị trong nhà.', 1, 'Đúng.'],
          ['Sơ đồ nguyên lí chỉ rõ khoảng cách đường dây giữa các thiết bị.', 0, 'Sai. Sơ đồ nguyên lí không chỉ rõ vị trí, khoảng cách.'],
          ['Tủ điện tổng có nhiệm vụ bảo vệ quá tải và đóng cắt nguồn cho các mạch nhánh.', 1, 'Đúng.'],
          ['Công tắc dùng để đóng cắt nguồn cấp cho tải.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 9, title: 'Thiết bị điện trong hệ thống điện gia đình',
      aim: 'Học xong bài này em cần: nêu chức năng, thông số kĩ thuật của công tơ, cầu dao, aptomat, ổ cắm, công tắc, dây dẫn; tính công suất, dòng điện, chọn tiết diện dây và aptomat.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Chọn thiết bị điện như chọn ống nước: phải biết <b>dòng chảy bao nhiêu</b> (dòng điện) rồi mới chọn <b>ống đủ to</b> (dây) và <b>van khóa đúng cỡ</b> (aptomat).</div>

<h3>I. Chức năng, thông số kĩ thuật</h3>
<div class="tbl"><table>
<thead><tr><th>Thiết bị</th><th>Chức năng</th><th>Thông số chính</th></tr></thead>
<tbody>
<tr><td><b>Công tơ điện</b></td><td>Đo điện năng tiêu thụ</td><td>Điện áp, dòng điện định mức; dòng quá tải cho phép; <b>cấp chính xác</b></td></tr>
<tr><td><b>Cầu dao</b></td><td>Đóng cắt điện <b>bằng tay</b></td><td>U<sub>đm</sub>, I<sub>đm</sub></td></tr>
<tr><td><b>Aptomat</b></td><td>Đóng cắt và <b>tự động cắt</b> khi quá tải, ngắn mạch</td><td>U<sub>đm</sub>, I<sub>đm</sub>, <b>dòng ngắn mạch</b> cắt được</td></tr>
<tr><td><b>Ổ cắm cố định, kéo dài</b></td><td>Nối nguồn với thiết bị; đưa vị trí lấy điện đến nơi thuận tiện</td><td>U<sub>đm</sub>, I<sub>đm</sub></td></tr>
<tr><td><b>Công tắc</b></td><td>Đóng cắt thiết bị <b>công suất nhỏ</b></td><td>U<sub>đm</sub>, I<sub>đm</sub></td></tr>
<tr><td><b>Dây dẫn</b></td><td>Kết nối, dẫn điện</td><td>U<sub>đm</sub>, <b>tiết diện</b> (càng lớn, dòng cho phép càng lớn)</td></tr>
</tbody></table></div>

<h3>II. Xác định thông số</h3>
<p>Khi tính công suất của nhà cần xét: <b>khả năng thêm thiết bị</b> trong tương lai; tải <b>không dùng đồng thời</b>; tải <b>không chạy hết công suất</b>.</p>
<div class="eq">P = ∑P<sub>i</sub><span class="nm">tổng công suất các tải</span></div>
<div class="eq">I = P / (U · cos φ)<span class="nm">U = 220 V (một pha)</span></div>
<div class="eq">S = I / J<span class="nm">tiết diện dây (mm<sup>2</sup>); J: mật độ dòng điện cho phép (A/mm<sup>2</sup>)</span></div>
<div class="eq">I<sub>đm</sub> = I · h<sub>at</sub><span class="nm">dòng định mức aptomat; h<sub>at</sub>: hệ số an toàn</span></div>
<p>Chọn tiết diện <b>tiêu chuẩn lớn hơn hoặc bằng</b> trị số tính: 0,5; 0,75; 1,0; 1,5; 2,0; 2,5; 4,0; 6,0 mm<sup>2</sup>. Chọn aptomat có I<sub>đm</sub> tiêu chuẩn lớn hơn trị số tính. Thiết bị bảo vệ phải <b>tác động khi ngắn mạch</b> và có <b>tính chọn lọc</b>.</p>
<div class="key"><b class="lbl">Ghi nhớ</b>Cầu dao: đóng cắt <b>tay</b>; aptomat: <b>tự cắt</b>. Chuỗi chọn: <b>P → I → S → I<sub>đm</sub> aptomat</b>, luôn làm tròn <b>lên</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Chọn tiết diện nhỏ hơn trị số tính để "tiết kiệm" làm dây <b>quá nhiệt</b>. Aptomat chọn quá lớn so với dây thì dây cháy trước khi aptomat cắt.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b><b>Tính chọn lọc</b>: sự cố ở nhánh nào chỉ aptomat nhánh đó cắt, aptomat tổng vẫn đóng; muốn vậy aptomat cấp trên có dòng định mức, thời gian tác động lớn hơn cấp dưới. Bảo vệ chống giật cần thêm thiết bị <b>chống dòng rò</b> (thường 30 mA).</div>
`,
      ex: [
        { q: 'Mạch nhánh bếp gồm bếp từ 2000 W và nồi cơm 700 W dùng cùng lúc, U = 220 V, cos φ = 0,9, J = 5 A/mm<sup>2</sup>, h<sub>at</sub> = 1,3. Tính I, chọn dây và aptomat (các cỡ 10, 16, 20, 25, 32 A).',
          a: '<p>P = 2700 W; I = 2700/(220 · 0,9) ≈ <b>13,6 A</b>. S = 13,6/5 ≈ 2,73 mm<sup>2</sup> → chọn dây <b>4,0 mm<sup>2</sup></b> (2,5 không đủ). I<sub>đm</sub> ≥ 13,6 · 1,3 ≈ 17,7 A → aptomat <b>20 A</b>.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Thiết bị vừa đóng cắt, vừa tự động cắt điện khi quá tải, ngắn mạch là', o: ['cầu dao.', 'công tắc.', 'aptomat.', 'ổ cắm.'], a: 2, why: 'Aptomat bảo vệ quá tải, ngắn mạch.' },
        { t: 'mc', lv: 1, q: 'Thông số "cấp chính xác" là của', o: ['công tơ điện.', 'dây dẫn.', 'cầu dao.', 'công tắc.'], a: 0, why: 'Cấp chính xác thể hiện sai số của công tơ.' },
        { t: 'mc', lv: 2, q: 'Tính được tiết diện dây 1,7 mm<sup>2</sup>, nên chọn cỡ tiêu chuẩn', o: ['1,0 mm<sup>2</sup>.', '1,5 mm<sup>2</sup>.', '0,75 mm<sup>2</sup>.', '2,0 mm<sup>2</sup>.'], a: 3, why: 'Chọn cỡ tiêu chuẩn lớn hơn trị số tính: 2,0 mm2.' },
        { t: 'mc', lv: 3, q: 'Tải 1980 W, U = 220 V, cos φ = 0,9. Dòng điện bằng', o: ['9 A.', '10 A.', '11 A.', '20 A.'], a: 1, why: 'I = 1980/(220 · 0,9) = 10 A.' },
        { t: 'mc', lv: 2, q: 'Khi tính công suất tiêu thụ của hệ thống điện gia đình KHÔNG cần xét', o: ['khả năng thêm thiết bị.', 'các tải ít khi dùng đồng thời.', 'màu sơn tường.', 'tải không chạy hết công suất.'], a: 2, why: 'Màu sơn không ảnh hưởng công suất.' },
        { t: 'tf', lv: 2, q: 'Xét thiết bị điện gia đình.', it: [
          ['Cầu dao đóng cắt điện bằng tay.', 1, 'Đúng.'],
          ['Tiết diện dây càng lớn thì dòng điện cho phép càng nhỏ.', 0, 'Sai. Tiết diện lớn thì dòng cho phép lớn.'],
          ['Thiết bị bảo vệ cần có tính chọn lọc.', 1, 'Đúng.'],
          ['Công tắc điện dùng để đóng cắt các thiết bị công suất nhỏ.', 1, 'Đúng.']
        ] }
      ]
    },
    {
      no: 10, title: 'Thiết kế và lắp đặt mạch điện điều khiển trong gia đình',
      aim: 'Học xong bài này em cần: nêu trình tự thiết kế, lắp đặt mạch điện điều khiển; trình bày nguyên lí mạch điều khiển một đèn ở hai nơi bằng công tắc ba cực; lắp đặt an toàn.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Đèn cầu thang cần bật ở chân cầu thang và tắt ở đầu cầu thang. Bí quyết là <b>hai công tắc ba cực</b> nối với nhau bằng hai dây "trung gian".</div>

<h3>I. Trình tự thiết kế, lắp đặt</h3>
<ol>
<li><b>Xác định yêu cầu</b> điều khiển (điều khiển gì, ở đâu, bao nhiêu vị trí).</li>
<li><b>Thiết kế sơ đồ nguyên lí.</b></li>
<li><b>Chọn thiết bị</b> đúng thông số (công tắc, dây, bảo vệ, đèn).</li>
<li><b>Vẽ sơ đồ lắp đặt</b>, dự trù vật liệu.</li>
<li><b>Lắp đặt</b> theo sơ đồ, đúng an toàn.</li>
<li><b>Kiểm tra</b> khi chưa cấp điện rồi mới <b>vận hành thử</b>.</li>
</ol>

<h3>II. Mạch điều khiển một đèn ở hai nơi</h3>
<figure class="fig"><svg viewBox="0 0 360 125" width="360" role="img" aria-label="Mạch điều khiển một đèn bằng hai công tắc ba cực">
<g stroke="#2a0a14" stroke-width="2.5" fill="none"><path d="M18 60 H36 M64 60 H100 M140 36 H220 M140 84 H220 M260 60 H284 M316 60 H342"/></g>
<rect x="36" y="52" width="28" height="16" fill="#ffd166" stroke="#2a0a14" stroke-width="2"/>
<g stroke="#9b1c40" stroke-width="4"><line x1="100" y1="60" x2="136" y2="38"/><line x1="260" y1="60" x2="224" y2="38"/></g>
<circle cx="300" cy="60" r="16" fill="#ffe6ee" stroke="#2a0a14" stroke-width="2.5"/><g stroke="#2a0a14" stroke-width="2"><line x1="289" y1="49" x2="311" y2="71"/><line x1="311" y1="49" x2="289" y2="71"/></g>
<g fill="#2a0a14"><circle cx="100" cy="60" r="4"/><circle cx="140" cy="36" r="4"/><circle cx="140" cy="84" r="4"/><circle cx="220" cy="36" r="4"/><circle cx="220" cy="84" r="4"/><circle cx="260" cy="60" r="4"/></g>
<g font-size="13" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="10" y="50">L</text><text x="350" y="50">N</text><text x="140" y="24">1</text><text x="140" y="104">2</text><text x="220" y="24">1</text><text x="220" y="104">2</text></g>
<g font-size="12" font-weight="700" fill="#c8301a" text-anchor="middle"><text x="50" y="88">bảo vệ</text><text x="100" y="118">CT1</text><text x="260" y="118">CT2</text><text x="300" y="96">Đèn</text></g>
</svg><figcaption>Cực chung của CT1 nối với dây pha (qua thiết bị bảo vệ); hai cực 1, 2 của hai công tắc nối với nhau; cực chung CT2 nối đèn, đèn nối trung tính.</figcaption></figure>
<p><b>Nguyên lí:</b> khi hai công tắc cùng nối về một dây trung gian (cùng vị trí 1 hoặc cùng 2), mạch kín, <b>đèn sáng</b>; khác vị trí thì mạch hở, <b>đèn tắt</b>. Gạt bất kì công tắc nào cũng đổi trạng thái đèn.</p>

<h3>III. An toàn khi lắp đặt</h3>
<ul>
<li><b>Cắt nguồn</b> trước khi đấu nối; dùng bút thử điện kiểm tra; dụng cụ cách điện, bảo hộ.</li>
<li><b>Công tắc, cầu chì, aptomat lắp ở dây pha</b>.</li>
<li>Mối nối chắc, bọc cách điện; kiểm tra thông mạch trước khi cấp điện.</li>
</ul>
<div class="key"><b class="lbl">Ghi nhớ</b>Điều khiển một đèn ở <b>hai nơi</b> dùng <b>hai công tắc ba cực</b>. Thiết bị đóng cắt, bảo vệ đặt trên <b>dây pha</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Hai công tắc <b>hai cực</b> mắc nối tiếp chỉ làm đèn sáng khi <b>cả hai cùng đóng</b>, không điều khiển độc lập được. Lắp công tắc ở dây trung tính thì đui đèn vẫn có điện khi tắt.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Điều khiển <b>ba vị trí trở lên</b>: giữa hai công tắc ba cực thêm các <b>công tắc bốn cực (đảo chiều)</b> trên hai dây trung gian. Hoặc dùng rơ le xung, cảm biến chuyển động, công tắc thông minh.</div>
`,
      ex: [
        { q: 'Trong mạch trên, nếu đứt dây trung gian số 1, đèn còn điều khiển được không? Mô tả.',
          a: '<p>Đèn chỉ sáng khi <b>cả hai công tắc đặt ở vị trí 2</b>; ở các tổ hợp khác đều tắt. Mạch mất khả năng đổi trạng thái đèn từ bất kì công tắc nào.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Muốn bật tắt một bóng đèn từ hai vị trí khác nhau, dùng', o: ['hai công tắc ba cực.', 'một công tắc hai cực.', 'hai cầu chì.', 'hai ổ cắm.'], a: 0, why: 'Mạch đèn cầu thang dùng hai công tắc ba cực.' },
        { t: 'mc', lv: 2, q: 'Công tắc và cầu chì trong mạch chiếu sáng phải lắp ở', o: ['dây trung tính.', 'dây nối đất.', 'dây pha.', 'bất kì dây nào.'], a: 2, why: 'Lắp ở dây pha để khi cắt, tải không còn điện áp nguy hiểm.' },
        { t: 'mc', lv: 2, q: 'Trong mạch hai công tắc ba cực, đèn sáng khi', o: ['hai công tắc ở hai vị trí khác nhau.', 'cả hai công tắc nối cùng một dây trung gian.', 'chỉ một công tắc đóng.', 'không công tắc nào được nối.'], a: 1, why: 'Cùng vị trí thì mạch kín.' },
        { t: 'mc', lv: 1, q: 'Trước khi cấp điện cho mạch vừa lắp, cần', o: ['chạm tay thử.', 'đổ nước làm sạch.', 'tháo cầu chì ra vĩnh viễn.', 'kiểm tra mối nối, thông mạch, cách điện.'], a: 3, why: 'Kiểm tra khi chưa cấp điện rồi mới vận hành thử.' },
        { t: 'mc', lv: 3, q: 'Điều khiển một đèn từ ba vị trí, ngoài hai công tắc ba cực cần thêm', o: ['một công tắc bốn cực (đảo chiều) ở giữa.', 'một công tơ điện.', 'một cầu chì nữa.', 'một bóng đèn nữa.'], a: 0, why: 'Công tắc bốn cực đảo hai dây trung gian.' },
        { t: 'tf', lv: 2, q: 'Xét thiết kế, lắp đặt mạch điện điều khiển.', it: [
          ['Thiết kế sơ đồ nguyên lí được làm trước khi vẽ sơ đồ lắp đặt.', 1, 'Đúng.'],
          ['Có thể đấu nối dây khi nguồn đang đóng nếu cẩn thận.', 0, 'Sai. Phải cắt nguồn trước khi đấu nối.'],
          ['Nên chọn thiết bị đúng thông số điện áp, dòng điện.', 1, 'Đúng.'],
          ['Hai công tắc hai cực mắc nối tiếp điều khiển được đèn độc lập từ hai nơi.', 0, 'Sai. Đèn chỉ sáng khi cả hai cùng đóng.']
        ] }
      ]
    }
  ]
});
