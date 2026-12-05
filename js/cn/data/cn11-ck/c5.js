/* Công nghệ 11 · Cơ khí · Chương 5 Giới thiệu chung về cơ khí động lực (Bài 15–16). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). */
CN.chapter({
  book: 'cn11-ck', ch: 5, title: 'Giới thiệu chung về cơ khí động lực',
  lead: 'Hệ thống cơ khí động lực gồm nguồn động lực, hệ thống truyền lực, máy công tác; ô tô, tàu thủy, máy bay; các nhóm nghề trong lĩnh vực cơ khí động lực.',
  lessons: [
    {
      no: 15, title: 'Khái quát về cơ khí động lực',
      aim: 'Học xong bài này em cần: nêu được ba thành phần của hệ thống cơ khí động lực và vai trò từng thành phần; kể được các máy cơ khí động lực điển hình, ưu và hạn chế của từng loại phương tiện.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Mọi phương tiện đều có <b>"trái tim"</b> tạo năng lượng (động cơ), <b>"đường truyền"</b> đưa năng lượng đi (hệ thống truyền lực) và <b>"chân tay"</b> làm việc (bánh xe, chân vịt, cánh quạt).</div>

<h3>I. Hệ thống cơ khí động lực</h3>
<div class="box"><p><b>Hệ thống cơ khí động lực</b> là máy cơ khí gồm <b>nguồn động lực</b>, <b>hệ thống truyền lực</b> và <b>máy công tác</b>.</p></div>
<div class="tbl"><table>
<thead><tr><th>Thành phần</th><th>Nhiệm vụ</th><th>Phổ biến</th></tr></thead>
<tbody>
<tr><td><b>Nguồn động lực</b></td><td>Cung cấp năng lượng cho hệ thống</td><td>Động cơ đốt trong, động cơ tua bin, động cơ điện</td></tr>
<tr><td><b>Hệ thống truyền lực</b></td><td>Truyền và biến đổi năng lượng đến máy công tác</td><td>Truyền lực cơ khí, truyền động thủy lực thể tích, truyền động thủy động</td></tr>
<tr><td><b>Máy công tác</b></td><td>Giúp hệ thống làm việc ở các môi trường, điều kiện khác nhau</td><td>Bánh xe, chân vịt, cánh quạt…</td></tr>
</tbody></table></div>
<p>Phổ biến nhất là các <b>phương tiện cơ giới</b>. Ngành công nghiệp cơ khí động lực phát triển kéo theo công nghiệp hỗ trợ, nâng giá trị sản phẩm công nghiệp và tiềm lực an ninh, quốc phòng.</p>

<h3>II. Máy cơ khí động lực điển hình</h3>
<div class="tbl"><table>
<thead><tr><th>Loại</th><th>Môi trường, máy công tác</th><th>Ưu điểm</th><th>Hạn chế</th></tr></thead>
<tbody>
<tr><td><b>Ô tô</b></td><td>Đường bộ, bánh xe đàn hồi</td><td>Phương tiện chính trên đường bộ, cơ động</td><td>Phụ thuộc đường sá (kiến thức chung)</td></tr>
<tr><td><b>Xe chuyên dụng</b></td><td>Trên mặt đất, làm nhiệm vụ riêng (nông, lâm nghiệp, công trình, quân sự)</td><td>Cơ động nhiều địa hình</td><td>Chỉ phục vụ nhiệm vụ chuyên biệt</td></tr>
<tr><td><b>Tàu thủy</b> (cả tàu ngầm, thủy phi cơ…)</td><td>Môi trường nước, chân vịt</td><td>Sức chở rất lớn, quan trọng trong vận tải quốc tế</td><td>Tốc độ không cao, cần cảng lớn, phụ thuộc địa lí</td></tr>
<tr><td><b>Máy bay</b></td><td>Trong không khí, cánh quạt hoặc cánh bằng kết hợp động cơ</td><td>Nhanh, đi xa, vận tải quốc tế</td><td>Hạ tầng phức tạp, không phù hợp vùng ít dân</td></tr>
</tbody></table></div>
<p>Hệ thống hoạt động trong <b>không gian</b>: tàu vũ trụ, vệ tinh, tên lửa đẩy. Ngoài ra còn tàu hỏa, trạm nguồn thủy lực, khí nén, trạm nguồn điện dự phòng.</p>
<div class="key"><b class="lbl">Ghi nhớ</b><b>Nguồn động lực → hệ thống truyền lực → máy công tác.</b> Ô tô: đường bộ; tàu thủy: nước; máy bay: không khí; tên lửa, vệ tinh: không gian.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b><b>Hộp số, trục các đăng</b> thuộc hệ thống truyền lực, <b>bánh xe</b> thuộc máy công tác (bộ phận tác động lên môi trường), <b>động cơ</b> là nguồn động lực.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Phân tích một phương tiện theo sơ đồ ba khối giúp so sánh nhanh: xe điện (động cơ điện → hộp giảm tốc → bánh xe) có hệ truyền lực đơn giản hơn xe xăng vì động cơ điện cho mô men lớn ngay từ tốc độ thấp nên thường không cần hộp số nhiều cấp.</div>
`,
      ex: [
        { q: 'Phân tích máy cày theo ba thành phần của hệ thống cơ khí động lực.',
          a: '<p><b>Nguồn động lực:</b> động cơ Diesel. <b>Hệ thống truyền lực:</b> li hợp, hộp số, cầu chủ động, trục thu công suất. <b>Máy công tác:</b> bánh xe (di chuyển) và dàn cày (làm đất).</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Hệ thống cơ khí động lực gồm', o: ['chỉ động cơ.', 'khung, vỏ, đèn.', 'nguồn động lực, hệ thống truyền lực, máy công tác.', 'phanh, còi, gương.'], a: 2, why: 'Ba thành phần: nguồn động lực, hệ thống truyền lực, máy công tác.' },
        { t: 'mc', lv: 1, q: 'Bộ phận cung cấp năng lượng cho hệ thống cơ khí động lực là', o: ['nguồn động lực.', 'máy công tác.', 'hệ thống truyền lực.', 'khung gầm.'], a: 0, why: 'Nguồn động lực (động cơ) cung cấp năng lượng.' },
        { t: 'mc', lv: 2, q: 'Ưu điểm nổi bật của tàu thủy là', o: ['tốc độ rất cao.', 'không cần cảng.', 'sức chuyên chở rất lớn.', 'đi được trên đường bộ.'], a: 2, why: 'Tàu thủy chở được khối lượng rất lớn.' },
        { t: 'mc', lv: 2, q: 'Chân vịt của tàu thủy thuộc thành phần', o: ['nguồn động lực.', 'máy công tác.', 'hệ thống điện.', 'hệ thống làm mát.'], a: 1, why: 'Chân vịt là máy công tác tác động lên nước để đẩy tàu.' },
        { t: 'mc', lv: 3, q: 'Cần chở hàng khối lượng rất lớn từ Việt Nam sang châu Âu, không cần gấp. Phương tiện phù hợp nhất là', o: ['máy bay.', 'xe máy.', 'xe công trình.', 'tàu thủy.'], a: 3, why: 'Tàu thủy chở khối lượng lớn, phù hợp vận tải quốc tế không gấp.' },
        { t: 'tf', lv: 2, q: 'Xét các phát biểu về cơ khí động lực.', it: [
          ['Động cơ điện, động cơ tua bin, động cơ đốt trong là các nguồn động lực phổ biến.', 1, 'Đúng.'],
          ['Hệ thống truyền lực có nhiệm vụ truyền và biến đổi năng lượng đến máy công tác.', 1, 'Đúng.'],
          ['Máy bay phù hợp nhất cho vùng đất ít dân cư, hạ tầng đơn giản.', 0, 'Sai. Máy bay cần hạ tầng phức tạp.'],
          ['Công nghiệp cơ khí động lực không liên quan đến an ninh, quốc phòng.', 0, 'Sai. Ngành này góp phần gia tăng tiềm lực an ninh, quốc phòng.']
        ] }
      ]
    },
    {
      no: 16, title: 'Ngành nghề trong lĩnh vực cơ khí động lực',
      aim: 'Học xong bài này em cần: kể được ba nhóm công việc trong lĩnh vực cơ khí động lực, đặc điểm, yêu cầu và nghề tương ứng; liên hệ định hướng nghề nghiệp bản thân.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Một chiếc ô tô cần người <b>vẽ ra nó</b>, người <b>làm ra nó</b> và người <b>giữ cho nó chạy tốt</b>. Đó là ba nhóm nghề của cơ khí động lực.</div>

<h3>I. Ba nhóm công việc</h3>
<div class="tbl"><table>
<thead><tr><th></th><th>Nghiên cứu, thiết kế, phát triển</th><th>Sản xuất, lắp ráp</th><th>Bảo dưỡng, sửa chữa</th></tr></thead>
<tbody>
<tr><td><b>Nội dung</b></td><td>Vận dụng toán, khoa học, kĩ thuật tạo sản phẩm đáp ứng yêu cầu kinh tế: động cơ, thân vỏ tàu, hình dáng khí động máy bay, truyền lực ô tô…</td><td>Chế tạo chi tiết, lắp ráp, kiểm tra chất lượng trước khi xuất xưởng</td><td>Kiểm tra, chẩn đoán trạng thái kĩ thuật; tháo lắp, bảo dưỡng, sửa, thay chi tiết; khắc phục sự cố</td></tr>
<tr><td><b>Nơi làm việc</b></td><td>Trung tâm nghiên cứu phát triển của doanh nghiệp lớn</td><td>Nhà máy sản xuất, lắp ráp</td><td>Cơ sở dịch vụ kĩ thuật, phân xưởng sửa chữa</td></tr>
<tr><td><b>Yêu cầu</b></td><td>Trình độ cao, sáng tạo, cẩn thận, tỉ mỉ</td><td>Sức khỏe, kĩ năng nghề, tuân thủ quy trình</td><td>Sức khỏe, tay nghề thành thạo, giao tiếp tốt, kỉ luật</td></tr>
<tr><td><b>Nghề tiêu biểu</b></td><td>Kĩ sư cơ khí động lực, kĩ sư ô tô, hàng không, tàu thủy</td><td>Kĩ thuật viên cơ khí, hàng không, máy tự động, ô tô; thợ hàn, thợ lắp ráp, thợ phun sơn</td><td>Thợ cơ khí sửa chữa xe cơ giới, máy bay, máy nông nghiệp; kĩ thuật viên ô tô, máy tàu thủy</td></tr>
<tr><td><b>Đào tạo</b></td><td>Kĩ thuật cơ khí động lực, ô tô, tàu thủy, hàng không, cơ khí, điều khiển – tự động hóa</td><td>Công nghệ kĩ thuật cơ khí, thủy lực, hàn, sơn</td><td>Ngành phù hợp về cơ khí, ô tô…</td></tr>
</tbody></table></div>
<div class="key"><b class="lbl">Ghi nhớ</b>Ba nhóm: <b>nghiên cứu – thiết kế – phát triển</b> (kĩ sư), <b>sản xuất – lắp ráp</b> (kĩ thuật viên, thợ), <b>bảo dưỡng – sửa chữa</b> (thợ, kĩ thuật viên).</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Kiểm tra chất lượng <b>trước khi xuất xưởng</b> thuộc nhóm sản xuất, lắp ráp; <b>chẩn đoán xe đang sử dụng</b> thuộc bảo dưỡng, sửa chữa.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Xe điện làm thay đổi nghề: người sửa chữa cần thêm kiến thức <b>điện cao áp, pin, điện tử công suất, phần mềm chẩn đoán</b>. Câu trả lời định hướng nghề có tính thời sự thường được đánh giá cao.</div>
`,
      ex: [
        { q: 'Gara phát hiện xe rung khi chạy, đo đạc thấy lốp mất cân bằng và khắc phục. Công việc này thuộc nhóm nghề nào, yêu cầu gì?',
          a: '<p>Nhóm <b>bảo dưỡng, sửa chữa</b>: cần tay nghề chẩn đoán, sử dụng thiết bị cân bằng, kĩ năng giao tiếp với khách và tuân thủ quy trình.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Công việc thiết kế hình dáng khí động học của máy bay thuộc nhóm', o: ['bảo dưỡng, sửa chữa.', 'nghiên cứu, thiết kế, phát triển sản phẩm.', 'sản xuất, lắp ráp.', 'vận tải hàng hóa.'], a: 1, why: 'Thiết kế hình dáng khí động là công việc nghiên cứu, thiết kế.' },
        { t: 'mc', lv: 1, q: 'Nghề thợ phun sơn xe cơ giới thường thuộc nhóm', o: ['nghiên cứu phát triển.', 'tư vấn pháp lí.', 'quản lí tài chính.', 'sản xuất, lắp ráp.'], a: 3, why: 'Thợ hàn, thợ lắp ráp, thợ phun sơn thuộc nhóm sản xuất, lắp ráp.' },
        { t: 'mc', lv: 2, q: 'Phẩm chất đặc biệt quan trọng với người làm bảo dưỡng, sửa chữa ngoài tay nghề là', o: ['kĩ năng giao tiếp tốt.', 'khả năng ca hát.', 'giỏi vẽ tranh phong cảnh.', 'thuộc nhiều thơ.'], a: 0, why: 'Cần giao tiếp tốt với khách hàng, tuân thủ nội quy.' },
        { t: 'mc', lv: 2, q: 'Công việc nghiên cứu, phát triển sản phẩm cơ khí động lực thường được thực hiện tại', o: ['chợ truyền thống.', 'trang trại.', 'trung tâm nghiên cứu phát triển của doanh nghiệp.', 'quán sửa xe vỉa hè.'], a: 2, why: 'Phổ biến ở trung tâm R&D của doanh nghiệp lớn.' },
        { t: 'mc', lv: 3, q: 'Một bạn muốn thiết kế động cơ ô tô mới. Hướng học phù hợp nhất là', o: ['ngành kĩ thuật cơ khí động lực hoặc kĩ thuật ô tô.', 'ngành hướng dẫn du lịch.', 'ngành nuôi trồng thủy sản.', 'ngành luật.'], a: 0, why: 'Thiết kế động cơ cần đào tạo kĩ thuật cơ khí động lực, ô tô.' },
        { t: 'tf', lv: 2, q: 'Xét ngành nghề cơ khí động lực.', it: [
          ['Chế tạo chi tiết và lắp ráp ô tô trong nhà máy thuộc nhóm sản xuất, lắp ráp.', 1, 'Đúng.'],
          ['Người bảo dưỡng, sửa chữa không cần kiểm tra, chẩn đoán trước khi sửa.', 0, 'Sai. Phải kiểm tra, chẩn đoán trạng thái kĩ thuật.'],
          ['Công nghệ kĩ thuật thủy lực, công nghệ hàn là ngành đào tạo liên quan đến sản xuất, lắp ráp.', 1, 'Đúng.'],
          ['Chỉ kĩ sư mới làm việc trong lĩnh vực cơ khí động lực.', 0, 'Sai. Còn có kĩ thuật viên, thợ lành nghề.']
        ] }
      ]
    }
  ]
});
