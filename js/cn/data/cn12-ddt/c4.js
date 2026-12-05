/* Công nghệ 12 · Điện – điện tử · Chương 4 An toàn và tiết kiệm điện năng (Bài 11–12). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). */
CN.chapter({
  book: 'cn12-ddt', ch: 4, title: 'An toàn và tiết kiệm điện năng',
  lead: 'Nguyên nhân mất an toàn điện và biện pháp trong thiết kế, sử dụng, sửa chữa; khái niệm và biện pháp tiết kiệm điện năng.',
  lessons: [
    {
      no: 11, title: 'An toàn điện',
      aim: 'Học xong bài này em cần: nêu khái niệm an toàn điện, nguyên nhân gây mất an toàn; trình bày biện pháp an toàn trong thiết kế, lắp đặt, sử dụng, bảo dưỡng, sửa chữa.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Điện không nhìn thấy nên phải phòng trước: thiết kế đúng, dùng đúng, sửa đúng quy tắc.</div>

<h3>I. Khái niệm và nguyên nhân</h3>
<div class="box"><p><b>An toàn điện</b> là những quy định, quy tắc, kĩ năng cần thiết trong <b>thiết kế, sử dụng, bảo dưỡng, sửa chữa</b> điện nhằm bảo đảm an toàn cho <b>con người, thiết bị và lưới điện</b>.</p></div>
<p><b>Nguyên nhân chính:</b></p>
<ul>
<li>Chạm trực tiếp vào phần mang điện mà không dùng bảo hộ, dụng cụ an toàn.</li>
<li>Sửa chữa khi <b>chưa cắt nguồn</b>.</li>
<li>Đến gần <b>dây điện đứt rơi xuống đất</b>.</li>
<li>Vi phạm <b>hành lang an toàn lưới điện</b>.</li>
</ul>

<h3>II. Biện pháp</h3>
<div class="tbl"><table>
<thead><tr><th>Giai đoạn</th><th>Biện pháp</th></tr></thead>
<tbody>
<tr><td><b>Thiết kế, lắp đặt: dây dẫn</b></td><td>Đúng điện áp, tiết diện theo công suất; bố trí, đánh dấu dễ kiểm tra; nối chắc bằng cầu đấu hoặc băng cách điện phù hợp</td></tr>
<tr><td><b>Thiết bị đóng cắt, bảo vệ</b></td><td>Đúng công suất; trong tủ hoặc có nắp che phần mang điện; đặt cao, khô, dễ thao tác; dùng aptomat <b>tự cắt</b> và <b>chống dòng rò</b></td></tr>
<tr><td><b>Nối đất</b></td><td>Nối vỏ kim loại với dây tiếp đất, dùng phích và ổ <b>ba chấu</b> để chống giật khi rò điện</td></tr>
<tr><td><b>Chống sét</b></td><td>Ngăn điện áp cao do sét truyền theo dây gây cháy thiết bị, hỏa hoạn</td></tr>
<tr><td><b>Sử dụng</b></td><td>Thiết bị rõ nguồn gốc, cách điện tốt; không dùng đồ thiếu hướng dẫn, thiếu bảo vệ; <b>không dùng khi đang sạc</b>; không chạm khi tay ướt, chân trần nền ẩm; ngắt khi không dùng; không cắm nhiều đồ công suất lớn chung ổ</td></tr>
<tr><td><b>Bảo dưỡng, sửa chữa</b></td><td>Dùng <b>bút thử điện</b> kiểm tra; <b>ngắt nguồn, treo biển báo</b>, mang bảo hộ; hiểu nguyên lí thiết bị; kiểm tra định kì</td></tr>
<tr><td><b>Khác</b></td><td>Giữ khoảng cách với đường dây cao áp, trạm biến áp; không trú mưa dưới cột điện, hiên trạm, cây cao khi giông; tránh xa dây đứt; <b>ngắt điện khi nhà ngập</b></td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Ba chữ khi sửa điện: <b>Cắt nguồn – Treo biển – Thử lại bằng bút điện</b>. Vỏ kim loại phải <b>nối đất</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Aptomat thường chỉ bảo vệ <b>quá tải, ngắn mạch</b>; chống giật cần chức năng <b>chống dòng rò</b>. Cắt công tắc chưa chắc đã an toàn nếu công tắc đặt nhầm ở dây trung tính.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Sơ cứu người bị điện giật: <b>ngắt nguồn</b> hoặc dùng vật <b>cách điện</b> (gậy khô) tách nạn nhân; không chạm tay trần; gọi cấp cứu 115; nếu ngừng thở, ngừng tim thì ép tim, thổi ngạt ngay.</div>
`,
      ex: [
        { q: 'Thấy một bạn bị giật khi chạm vỏ tủ lạnh. Nêu việc làm ngay và biện pháp phòng ngừa lâu dài.',
          a: '<p>Ngay: <b>cắt nguồn</b> (aptomat, rút phích bằng vật cách điện), tách nạn nhân, gọi cấp cứu, sơ cứu. Lâu dài: <b>nối đất vỏ tủ</b>, dùng ổ ba chấu, lắp aptomat chống rò, kiểm tra sửa chỗ rò cách điện.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Biện pháp chống giật khi thiết bị vỏ kim loại bị rò điện là', o: ['sơn lại vỏ.', 'nối đất vỏ thiết bị.', 'bỏ cầu chì.', 'tăng công suất thiết bị.'], a: 1, why: 'Nối đất dẫn dòng rò xuống đất.' },
        { t: 'mc', lv: 1, q: 'Việc làm KHÔNG an toàn là', o: ['dùng bút thử điện trước khi sửa.', 'treo biển báo khi sửa.', 'cắt nguồn khi nhà ngập.', 'dùng điện thoại khi đang sạc.'], a: 3, why: 'Không sử dụng thiết bị khi đang sạc.' },
        { t: 'mc', lv: 2, q: 'Aptomat có chức năng bảo vệ khi có dòng điện rò giúp chủ yếu', o: ['chống điện giật.', 'tiết kiệm nước.', 'tăng độ sáng đèn.', 'giảm tiếng ồn.'], a: 0, why: 'Cắt điện khi có dòng rò, chống giật.' },
        { t: 'mc', lv: 2, q: 'Khi trời giông bão, nên', o: ['trú dưới mái hiên trạm biến áp.', 'đứng dưới cây cao.', 'tránh gần công trình điện, cột điện.', 'trèo lên cột điện.'], a: 2, why: 'Tránh xa công trình điện, cây cao.' },
        { t: 'mc', lv: 3, q: 'Ổ cắm kéo dài đang cắm bếp điện 2000 W, bình siêu tốc 1800 W và lò vi sóng 1200 W thấy nóng. Cách xử lí đúng là', o: ['quấn thêm băng dính quanh ổ.', 'không dùng nhiều thiết bị công suất lớn chung một ổ.', 'đổ nước làm mát ổ.', 'thay dây nhỏ hơn.'], a: 1, why: 'Tổng dòng quá lớn gây quá tải ổ cắm.' },
        { t: 'tf', lv: 2, q: 'Xét an toàn điện.', it: [
          ['Chạm trực tiếp vào phần mang điện không dùng bảo hộ là nguyên nhân gây tai nạn điện.', 1, 'Đúng.'],
          ['Hệ thống chống sét bảo vệ hệ thống điện khỏi điện áp cao do sét truyền theo dây.', 1, 'Đúng.'],
          ['Khi sửa chữa điện chỉ cần tắt công tắc, không cần cắt nguồn.', 0, 'Sai. Phải ngắt nguồn, treo biển, kiểm tra.'],
          ['Thiết bị đóng cắt nên lắp thấp sát nền nhà cho dễ với.', 0, 'Sai. Lắp trên cao, nơi khô ráo, tránh trẻ em.']
        ] }
      ]
    },
    {
      no: 12, title: 'Tiết kiệm điện năng',
      aim: 'Học xong bài này em cần: nêu khái niệm tiết kiệm điện năng; trình bày biện pháp trong thiết kế, lựa chọn, lắp đặt, sử dụng và xây dựng; tính điện năng tiết kiệm được.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Tiết kiệm điện không phải <b>nhịn dùng</b> mà là <b>đạt cùng một việc với ít điện hơn</b>: thiết bị tốt hơn, lắp đúng hơn, dùng khéo hơn.</div>

<h3>I. Khái niệm</h3>
<div class="box"><p><b>Tiết kiệm điện năng</b> là <b>giảm tổn thất</b> trong truyền tải, phân phối và <b>giảm tiêu thụ</b> của thiết bị, đồ dùng điện mà <b>vẫn đáp ứng yêu cầu</b> sản xuất và đời sống.</p></div>

<h3>II. Biện pháp</h3>
<div class="tbl"><table>
<thead><tr><th>Khâu</th><th>Biện pháp</th></tr></thead>
<tbody>
<tr><td><b>Thiết kế</b></td><td>Công nghệ phát điện hiệu suất cao; truyền tải, phân phối đúng thông số, tránh quá tải; <b>bù công suất phản kháng, nâng cos φ</b></td></tr>
<tr><td><b>Lựa chọn thiết bị</b></td><td>Công suất phù hợp; xem <b>nhãn năng lượng</b>; có hẹn giờ, cảm biến tự bật tắt; dùng năng lượng tái tạo</td></tr>
<tr><td><b>Lắp đặt</b></td><td>Đúng kĩ thuật, chọn vị trí phù hợp</td></tr>
<tr><td><b>Sử dụng</b></td><td>Theo hướng dẫn; thói quen tiết kiệm; <b>hạn chế thiết bị công suất lớn giờ cao điểm</b></td></tr>
<tr><td><b>Xây dựng</b></td><td>Tận dụng <b>thông gió, ánh sáng tự nhiên</b>; vật liệu <b>cách nhiệt</b>; trồng <b>cây xanh</b> quanh và trên mái</td></tr>
</tbody></table></div>
<div class="eq">A = P · t<span class="nm">điện năng (kWh) = công suất (kW) × thời gian (giờ)</span></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Tiết kiệm = <b>giảm tổn thất + giảm tiêu thụ</b> mà vẫn đáp ứng nhu cầu. 1 số điện = <b>1 kWh</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Giảm giờ làm việc đến mức không đáp ứng yêu cầu <b>không phải</b> tiết kiệm điện theo đúng khái niệm.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Nâng <b>cos φ</b> bằng tụ bù làm giảm dòng trên dây (I = P/(U cos φ)), nên giảm tổn hao I<sup>2</sup>R và cho phép dùng dây, máy biến áp nhỏ hơn.</div>
`,
      ex: [
        { q: 'Thay 5 bóng sợi đốt 60 W bằng 5 bóng LED 9 W (sáng tương đương), mỗi ngày bật 5 giờ. Một tháng 30 ngày tiết kiệm bao nhiêu kWh?',
          a: '<p>Tiết kiệm mỗi bóng 51 W. A = 5 · 0,051 kW · 5 h · 30 = <b>38,25 kWh</b> mỗi tháng.</p>' },
        { q: 'Một động cơ P = 4,4 kW, U = 220 V. So sánh dòng điện khi cos φ = 0,6 và 0,9.',
          a: '<p>cos φ = 0,6: I = 4400/(220 · 0,6) ≈ <b>33,3 A</b>. cos φ = 0,9: I ≈ <b>22,2 A</b>. Dòng giảm một phần ba, tổn hao trên dây còn khoảng 44 %.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bù công suất phản kháng nhằm', o: ['nâng cao hệ số công suất, tiết kiệm điện.', 'tăng tổn hao trên dây.', 'tăng giá điện.', 'giảm độ sáng đèn.'], a: 0, why: 'Nâng cos phi giảm dòng và tổn hao.' },
        { t: 'mc', lv: 1, q: 'Thông tin giúp chọn thiết bị tiết kiệm điện khi mua là', o: ['màu vỏ máy.', 'tên cửa hàng.', 'nhãn năng lượng.', 'kích thước thùng.'], a: 2, why: 'Nhãn năng lượng cho biết mức tiết kiệm.' },
        { t: 'mc', lv: 2, q: 'Biện pháp tiết kiệm điện trong xây dựng là', o: ['đóng kín mọi cửa rồi bật đèn.', 'dùng vật liệu cách nhiệt tốt, tận dụng ánh sáng tự nhiên.', 'chặt hết cây quanh nhà.', 'sơn nhà màu đen.'], a: 1, why: 'Thông gió, ánh sáng tự nhiên, cách nhiệt, cây xanh.' },
        { t: 'mc', lv: 3, q: 'Bàn là 1000 W dùng 30 phút tiêu thụ', o: ['30 kWh.', '3 kWh.', '1000 kWh.', '0,5 kWh.'], a: 3, why: 'A = 1 kW × 0,5 h = 0,5 kWh.' },
        { t: 'mc', lv: 2, q: 'Việc nên hạn chế trong giờ cao điểm là', o: ['dùng nhiều thiết bị công suất lớn.', 'mở cửa sổ đón gió.', 'tắt đèn không dùng.', 'rút sạc đã đầy.'], a: 0, why: 'Giờ cao điểm hạn chế thiết bị công suất lớn.' },
        { t: 'tf', lv: 2, q: 'Xét tiết kiệm điện năng.', it: [
          ['Tiết kiệm điện gồm cả giảm tổn thất truyền tải và giảm tiêu thụ.', 1, 'Đúng.'],
          ['Chọn thiết bị công suất càng lớn càng tiết kiệm.', 0, 'Sai. Chọn công suất phù hợp nhu cầu.'],
          ['Thiết bị có cảm biến tự bật tắt giúp tiết kiệm điện.', 1, 'Đúng.'],
          ['Trồng cây xanh quanh nhà có thể góp phần giảm điện làm mát.', 1, 'Đúng.']
        ] }
      ]
    }
  ]
});
