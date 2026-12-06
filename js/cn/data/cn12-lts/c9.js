/* Công nghệ 12 · Lâm nghiệp – Thủy sản · Chương 9 Phòng, trị bệnh thủy sản (Bài 23–25). Tên chương/bài phải trùng js/cn/books.js.
   Nguồn: lí thuyết từng bài (vietjack.me). Trang nguồn gọi tác nhân đốm trắng là Baculovirus (DNA); phân loại hiện nay
   (họ Nimaviridae) và phần “Mở rộng cho HSG” bổ sung từ kiến thức chung. */
CN.chapter({
  book: 'cn12-lts', ch: 9, title: 'Phòng, trị bệnh thủy sản',
  lead: 'Vai trò của phòng, trị bệnh; bốn bệnh phổ biến trên cá rô phi, cá tra, cá biển và tôm; công nghệ sinh học trong chẩn đoán, vaccine, chế phẩm vi sinh và thảo dược.',
  lessons: [
    {
      no: 23, title: 'Vai trò của phòng, trị bệnh thủy sản',
      aim: 'Học xong bài này em cần: nêu khái niệm bệnh thủy sản, dấu hiệu nhận biết và các vai trò của phòng, trị bệnh.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Ở dưới nước, một con bệnh có thể lây cả đàn rất nhanh. Phòng bệnh tốt giữ được bốn thứ: <b>vật nuôi, con người, túi tiền, môi trường</b>.</div>

<h3>I. Bệnh thủy sản</h3>
<p><b>Bệnh thủy sản</b> là trạng thái <b>không bình thường</b> của động vật thủy sản khi có nguyên nhân tác động.</p>
<p><b>Dấu hiệu</b>: phản xạ chậm, bơi tách đàn, mất thăng bằng, giảm ăn hoặc bỏ ăn, chậm lớn, cơ thể có tổn thương; bệnh nặng gây chết.</p>

<h3>II. Vai trò của phòng, trị bệnh</h3>
<figure class="fig"><svg viewBox="0 0 360 140" role="img" aria-label="Bốn vai trò của phòng trị bệnh thủy sản: bảo vệ vật nuôi, sức khỏe con người, kinh tế xã hội và môi trường sinh thái">
<g stroke="#9b1c40" stroke-width="2" fill="none"><path d="M128 56 L104 40"/><path d="M232 56 L256 40"/><path d="M128 84 L104 100"/><path d="M232 84 L256 100"/></g>
<g stroke="#2a0a14" stroke-width="2"><rect x="128" y="50" width="104" height="40" fill="#9b1c40"/><rect x="2" y="2" width="126" height="40" fill="#ffe6ee"/><rect x="232" y="2" width="126" height="40" fill="#ffd166"/><rect x="2" y="98" width="126" height="40" fill="#ffd166"/><rect x="232" y="98" width="126" height="40" fill="#ffe6ee"/></g>
<g font-size="12" font-weight="800" fill="#fff" text-anchor="middle"><text x="180" y="67">Phòng, trị</text><text x="180" y="83">bệnh</text></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="65" y="19">Vật nuôi:</text><text x="65" y="35">tăng tỉ lệ sống</text><text x="295" y="19">Con người:</text><text x="295" y="35">an toàn thực phẩm</text><text x="65" y="115">Kinh tế – xã hội:</text><text x="65" y="131">giảm thiệt hại</text><text x="295" y="115">Môi trường:</text><text x="295" y="131">hạn chế lây lan</text></g>
</svg></figure>
<div class="tbl"><table>
<thead><tr><th>Vai trò</th><th>Cụ thể</th></tr></thead>
<tbody>
<tr><td><b>Bảo vệ thủy sản</b></td><td>Chống lại tác nhân gây bệnh; vật nuôi sinh trưởng, phát triển tốt; tăng tỉ lệ sống</td></tr>
<tr><td><b>Sức khỏe con người</b></td><td>Hạn chế bệnh lây từ thủy sản sang người; giảm lạm dụng thuốc, hoá chất và tồn dư trong sản phẩm</td></tr>
<tr><td><b>Kinh tế – xã hội</b></td><td>Nâng hiệu quả nuôi, giảm thiệt hại; thêm sinh kế, việc làm, thu nhập; nuôi bền vững</td></tr>
<tr><td><b>Môi trường sinh thái</b></td><td>Chặn mầm bệnh lan rộng, thành dịch; hạn chế tồn dư thuốc trong nước nuôi, nước thải; bảo vệ hệ sinh thái xung quanh, nhất là nơi nuôi lồng sông, hồ</td></tr>
</tbody></table></div>

<div class="key"><b class="lbl">Ghi nhớ</b>Bốn vai trò: <b>vật nuôi · con người · kinh tế – xã hội · môi trường</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Phòng bệnh tốt giúp <b>giảm</b> dùng thuốc; không phải cứ cho uống thuốc thật nhiều để “phòng”.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Bệnh phát sinh khi ba yếu tố cùng gặp nhau: <b>mầm bệnh</b>, <b>vật nuôi suy yếu</b> và <b>môi trường bất lợi</b>. Phá được một cạnh của “tam giác” này là chặn được dịch, vì vậy phòng bệnh tổng hợp phải làm cả ba hướng.</div>
`,
      ex: [
        { q: 'Dựa vào mô hình ba yếu tố gây bệnh, nêu mỗi yếu tố một biện pháp phòng bệnh cho ao tôm.',
          a: '<p>Mầm bệnh: lắng lọc, khử trùng nước, chọn giống kiểm dịch. Vật nuôi: cho ăn đúng, bổ sung vitamin C, chế phẩm vi sinh để tăng đề kháng. Môi trường: quản lí nhiệt độ, oxygen, pH, xi phông chất thải.</p>' },
        { q: 'Vì sao phòng, trị bệnh thủy sản góp phần bảo vệ sức khỏe người tiêu dùng?',
          a: '<p>Giảm bệnh thì giảm dùng thuốc, hoá chất, tức ít tồn dư kháng sinh trong thịt cá; đồng thời hạn chế các bệnh có thể lây từ thủy sản sang người.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bệnh thủy sản là', o: ['giai đoạn sinh sản của cá.', 'trạng thái không bình thường của thủy sản khi có nguyên nhân tác động.', 'tập tính bơi theo đàn.', 'hiện tượng lột xác bình thường của tôm.'], a: 1, why: 'Có nguyên nhân gây ra bất thường.' },
        { t: 'mc', lv: 1, q: 'Dấu hiệu nào sau đây gợi ý cá đang mắc bệnh?', o: ['Bơi nhanh theo đàn, ăn mạnh.', 'Phản ứng linh hoạt với tiếng động.', 'Lớn đều, da bóng.', 'Bơi tách đàn, mất thăng bằng, bỏ ăn.'], a: 3, why: 'Biểu hiện bất thường.' },
        { t: 'mc', lv: 2, q: 'Vai trò đối với sức khỏe con người của phòng, trị bệnh thủy sản là', o: ['giảm tồn dư thuốc, hoá chất trong sản phẩm thủy sản.', 'làm cá có màu đẹp hơn.', 'tăng lượng kháng sinh trong thịt cá.', 'làm nước ao mặn hơn.'], a: 0, why: 'Ít phải dùng thuốc.' },
        { t: 'mc', lv: 2, q: 'Phòng bệnh tốt giúp người nuôi', o: ['phải thay giống liên tục.', 'tốn nhiều thuốc hơn.', 'giảm thiệt hại, nâng cao hiệu quả kinh tế.', 'không cần quản lí môi trường.'], a: 2, why: 'Tỉ lệ sống cao hơn.' },
        { t: 'mc', lv: 2, q: 'Phòng bệnh cho cá nuôi lồng trên sông đặc biệt quan trọng với môi trường vì', o: ['lồng làm sông chảy ngược.', 'mầm bệnh và thuốc dễ theo dòng nước lan ra vùng tự nhiên.', 'cá lồng không bao giờ bị bệnh.', 'nước sông không ảnh hưởng đến cá.'], a: 1, why: 'Lồng thông trực tiếp với sông.' },
        { t: 'mc', lv: 3, q: 'Một ao cá thường xuyên phải dùng kháng sinh. Hệ quả nào KHÔNG xảy ra khi chuyển sang phòng bệnh tổng hợp tốt?', o: ['Chi phí thuốc giảm.', 'Tồn dư thuốc trong sản phẩm giảm.', 'Vi khuẩn kháng thuốc tăng nhanh hơn.', 'Nước thải ít hoá chất hơn.'], a: 2, why: 'Giảm dùng thuốc làm giảm nguy cơ kháng thuốc.' },
        { t: 'tf', lv: 1, q: 'Xét vai trò của phòng, trị bệnh thủy sản.', it: [
          ['Phòng, trị bệnh giúp tăng tỉ lệ sống của vật nuôi.', 1, 'Đúng.'],
          ['Phòng, trị bệnh không liên quan đến môi trường tự nhiên.', 0, 'Sai. Giúp hạn chế lây lan, ô nhiễm.'],
          ['Một số bệnh từ thủy sản có thể lây sang người.', 1, 'Đúng.'],
          ['Cá giảm ăn, chậm lớn là hoàn toàn bình thường, không cần theo dõi.', 0, 'Sai. Có thể là dấu hiệu bệnh.']
        ] }
      ]
    },
    {
      no: 24, title: 'Một số bệnh thủy sản phổ biến và biện pháp phòng, trị',
      aim: 'Học xong bài này em cần: nhận biết tác nhân, triệu chứng, mùa vụ và biện pháp phòng, trị bệnh lồi mắt cá rô phi, gan thận mủ cá tra, hoại tử thần kinh cá biển và đốm trắng tôm.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Hai bệnh do <b>vi khuẩn</b> (lồi mắt, gan thận mủ) còn <b>chữa được</b> bằng thuốc diệt khuẩn trộn thức ăn. Hai bệnh do <b>virus</b> (hoại tử thần kinh, đốm trắng) <b>không có thuốc đặc trị</b>, chỉ trông vào phòng.</div>

<figure class="fig"><svg viewBox="0 0 360 132" role="img" aria-label="Bốn bệnh chia theo tác nhân: vi khuẩn gây bệnh lồi mắt và gan thận mủ, virus gây hoại tử thần kinh và đốm trắng">
<g stroke="#2a0a14" stroke-width="2"><rect x="2" y="2" width="170" height="30" fill="#ffd166"/><rect x="188" y="2" width="170" height="30" fill="#9b1c40"/><rect x="2" y="42" width="170" height="38" fill="#ffe6ee"/><rect x="2" y="90" width="170" height="38" fill="#ffe6ee"/><rect x="188" y="42" width="170" height="38" fill="#ffe6ee"/><rect x="188" y="90" width="170" height="38" fill="#ffe6ee"/></g>
<text x="87" y="22" font-size="12" font-weight="800" fill="#2a0a14" text-anchor="middle">Vi khuẩn</text><text x="273" y="22" font-size="12" font-weight="800" fill="#fff" text-anchor="middle">Virus</text>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="87" y="58">Lồi mắt – cá rô phi</text><text x="87" y="106">Gan thận mủ – cá tra</text><text x="273" y="58">Hoại tử thần kinh</text><text x="273" y="106">Đốm trắng – tôm</text></g>
<g font-size="11" font-weight="700" fill="#9b1c40" text-anchor="middle"><text x="87" y="74">Streptococcus, Gram +</text><text x="87" y="122">Edwardsiella, Gram −</text><text x="273" y="74">cá biển · RNA</text><text x="273" y="122">DNA</text></g>
</svg></figure>

<h3>I. Bệnh lồi mắt ở cá rô phi</h3>
<ul>
<li><b>Tác nhân</b>: liên cầu khuẩn Gram dương <b>Streptococcus agalactiae</b>.</li>
<li><b>Triệu chứng</b>: da sẫm màu, bơi tách đàn, bỏ ăn, xuất huyết da; nặng thì <b>xuất huyết, lồi mắt</b>, bơi xoay tròn; giải phẫu: gan, ruột xuất huyết, thận, lách sưng.</li>
<li><b>Điều kiện</b>: nhiều nhất vào <b>mùa hè</b>, ao hoặc lồng mật độ cao; tỉ lệ chết 30–70%, có khi 100% nếu phát hiện muộn.</li>
<li><b>Phòng</b>: khử trùng ao, nước trước và trong khi nuôi; ngày nóng điều chỉnh cho ăn, bổ sung chế phẩm vi sinh, vitamin.</li>
<li><b>Trị</b>: khử trùng nước, <b>trộn thuốc diệt khuẩn vào thức ăn 5–7 ngày</b>, bổ sung vitamin C; sau đó bổ sung <b>chế phẩm vi sinh</b> phục hồi vi sinh có lợi.</li>
</ul>

<h3>II. Bệnh gan thận mủ ở cá tra</h3>
<ul>
<li><b>Tác nhân</b>: trực khuẩn Gram âm <b>Edwardsiella ictaluri</b>.</li>
<li><b>Triệu chứng</b>: bỏ ăn, gầy, bụng trướng; gan, lách, thận có <b>đốm hoại tử trắng đục 0,5–2,5 mm</b>.</li>
<li><b>Điều kiện</b>: <b>mùa xuân, mùa thu</b> mát mẻ, ao mật độ cao.</li>
<li><b>Phòng, trị</b>: khử trùng ao, nước; tránh cá bị sốc; kiểm tra định kì; khi bệnh: khử trùng nước, trộn thuốc diệt khuẩn 5–7 ngày kèm vitamin C, sau đó dùng chế phẩm vi sinh.</li>
</ul>

<h3>III. Bệnh hoại tử thần kinh (VNN) ở cá biển</h3>
<ul>
<li><b>Tác nhân</b>: <b>Betanodavirus</b> hình cầu, không vỏ bọc, vật chất di truyền <b>RNA</b>; sống trong tế bào thần kinh não, võng mạc. Gặp ở cá song, cá sủ đất, cá chim vây vàng.</li>
<li><b>Điều kiện</b>: <b>tháng 5–10</b>, khoảng 25–30 °C, nhất là lúc mưa nhiều; cá cỡ <b>2–4 cm</b> chết 70–100%.</li>
<li><b>Triệu chứng</b>: bỏ ăn, lờ đờ, da tối; nặng thì bơi hỗn loạn, <b>đầu chúc xuống</b>; bóng hơi trương phồng, não xuất huyết, ruột rỗng.</li>
<li><b>Chưa có thuốc trị hiệu quả</b>. Phòng: giống khỏe không mang mầm bệnh, môi trường tốt, tránh sốc, xử lí thức ăn tươi sống, bổ sung vitamin C.</li>
</ul>

<h3>IV. Bệnh đốm trắng ở tôm</h3>
<ul>
<li><b>Tác nhân</b>: virus vật chất di truyền <b>DNA</b> (sách gọi là Baculovirus); lây qua nước, vật chủ trung gian, dụng cụ.</li>
<li><b>Triệu chứng</b>: yếu, bỏ ăn, <b>nổi tầng mặt, dạt vào bờ</b>, nắp mang phồng; vỏ có <b>đốm trắng 0,5–2 mm</b>; chết đến 100% trong <b>3–10 ngày</b>.</li>
<li><b>Điều kiện</b>: <b>mùa xuân, đầu hè</b>, thời tiết đổi đột ngột, nhiệt độ ngày đêm chênh lớn.</li>
<li><b>Phòng</b>: giống kiểm dịch; lắng lọc, khử trùng nước; ngăn vật chủ trung gian; thức ăn tươi sống sạch mầm bệnh; khử trùng dụng cụ, phương tiện.</li>
<li><b>Khi có bệnh</b>: <b>không xả nước ao chưa khử trùng</b>; tiêu hủy tôm chết, không đưa tôm ra khỏi vùng nuôi.</li>
</ul>

<div class="key"><b class="lbl">Ghi nhớ</b>Lồi mắt: <b>Streptococcus · hè</b>. Gan thận mủ: <b>Edwardsiella · xuân, thu</b>. VNN: <b>RNA virus · tháng 5–10</b>. Đốm trắng: <b>DNA virus · xuân, đầu hè</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Không dùng <b>kháng sinh để trị bệnh virus</b>: kháng sinh chỉ tác động lên vi khuẩn.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Virus đốm trắng (WSSV) hiện được xếp vào họ <b>Nimaviridae</b>; nhiều tài liệu cũ gọi là Baculovirus. Vì virus nằm trong tế bào chủ, biện pháp chính là cắt đường lây: giống sạch bệnh, an toàn sinh học, không xả nước nhiễm bệnh.</div>
`,
      ex: [
        { q: 'Ao tôm có tôm nổi dạt bờ, vỏ có đốm trắng, mỗi ngày chết nhiều thêm. Người nuôi định xả nước ao ra kênh rồi cấp nước mới. Em khuyên gì?',
          a: '<p>Không xả nước chưa khử trùng vì virus theo nước lan sang ao khác. Cần khử trùng nước ao, vớt và tiêu hủy tôm chết, không đưa tôm đi nơi khác, khử trùng dụng cụ, báo cơ quan thú y thủy sản và xét nghiệm (PCR, kit) để xác định.</p>' },
        { q: 'So sánh bệnh lồi mắt cá rô phi và bệnh gan thận mủ cá tra về tác nhân và mùa phát bệnh.',
          a: '<p>Cùng do vi khuẩn. Lồi mắt: Streptococcus agalactiae (Gram dương), nhiều vào mùa hè. Gan thận mủ: Edwardsiella ictaluri (Gram âm), vào mùa xuân, thu mát mẻ. Cả hai dễ bùng khi mật độ cao.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Tác nhân gây bệnh lồi mắt ở cá rô phi là', o: ['Betanodavirus.', 'nấm thủy mi.', 'Streptococcus agalactiae.', 'Edwardsiella ictaluri.'], a: 2, why: 'Liên cầu khuẩn Gram dương.' },
        { t: 'mc', lv: 2, q: 'Giải phẫu cá tra thấy gan, thận, lách có nhiều đốm hoại tử trắng đục. Nhiều khả năng cá bị', o: ['bệnh gan thận mủ.', 'bệnh đốm trắng.', 'bệnh hoại tử thần kinh.', 'bệnh lồi mắt.'], a: 0, why: 'Do Edwardsiella ictaluri.' },
        { t: 'mc', lv: 2, q: 'Bệnh hoại tử thần kinh (VNN) gây chết nhiều nhất ở cá cỡ', o: ['2–4 cm.', '20–30 cm.', '50–60 cm.', 'trên 1 m.'], a: 0, fix: 1, why: 'Cá nhỏ chết 70–100%.' },
        { t: 'mc', lv: 2, q: 'Bệnh đốm trắng trên tôm', o: ['do nấm, chữa khỏi bằng muối.', 'có thể làm tôm chết tới 100% trong 3–10 ngày.', 'chỉ gây giảm màu vỏ, không gây chết.', 'chỉ xảy ra trên cá biển.'], a: 1, why: 'Bệnh truyền nhiễm rất nguy hiểm.' },
        { t: 'mc', lv: 3, q: 'Biện pháp nào phù hợp cho bệnh do virus chưa có thuốc trị?', o: ['Trộn kháng sinh liều cao cả vụ.', 'Tăng mật độ nuôi để bù cá chết.', 'Xả nước ao bệnh sang ao bên.', 'Phòng bệnh tổng hợp: giống sạch bệnh, an toàn sinh học, tăng đề kháng.'], a: 3, why: 'Cắt đường lây, nâng sức khỏe đàn.' },
        { t: 'mc', lv: 3, q: 'Sau đợt dùng thuốc diệt khuẩn cho cá, nên làm gì để phục hồi hệ vi sinh có lợi?', o: ['Tiếp tục dùng kháng sinh thêm một tháng.', 'Bổ sung chế phẩm vi sinh vào thức ăn và nước.', 'Ngừng cho ăn hoàn toàn.', 'Rút cạn ao ngay.'], a: 1, why: 'Thuốc diệt khuẩn làm mất cả vi khuẩn có lợi.' },
        { t: 'tf', lv: 2, q: 'Xét một số bệnh thủy sản.', it: [
          ['Betanodavirus có vật chất di truyền là RNA.', 1, 'Đúng.'],
          ['Bệnh gan thận mủ trên cá tra thường xuất hiện khi thời tiết mát mẻ.', 1, 'Đúng. Mùa xuân, thu.'],
          ['Bệnh hoại tử thần kinh đã có thuốc đặc trị hiệu quả.', 0, 'Sai. Chủ yếu phòng bệnh.'],
          ['Bệnh đốm trắng chỉ lây khi tôm cắn nhau, không lây qua nước.', 0, 'Sai. Lây qua nước, vật trung gian, dụng cụ.']
        ] }
      ]
    },
    {
      no: 25, title: 'Ứng dụng công nghệ sinh học trong phòng, trị bệnh thủy sản',
      aim: 'Học xong bài này em cần: trình bày ứng dụng công nghệ sinh học trong chẩn đoán sớm, sản xuất vaccine, chế phẩm vi sinh và chế phẩm thảo dược.',
      html: `
<div class="tip"><b class="lbl">Hình dung cả bài</b>Công nghệ sinh học giúp bốn việc: <b>phát hiện sớm</b> (PCR, kit), <b>tạo miễn dịch</b> (vaccine), <b>nuôi vi khuẩn tốt</b> (chế phẩm vi sinh) và <b>dùng cây thuốc</b> (thảo dược).</div>

<h3>I. Chẩn đoán sớm</h3>
<h4>Kĩ thuật PCR</h4>
<p>Phát hiện virus đầu vàng, đốm trắng, hoại tử cơ ở tôm; Herpesvirus ở cá koi; virus xuất huyết cá trắm cỏ…</p>
<figure class="fig"><svg viewBox="0 0 360 52" role="img" aria-label="Quy trình PCR chẩn đoán bệnh: thu mẫu, tách chiết DNA, nhân đoạn gene đặc hiệu, điện di kiểm tra">
<g stroke="#2a0a14" stroke-width="2"><rect x="2" y="4" width="76" height="44" fill="#ffe6ee"/><rect x="96" y="4" width="76" height="44" fill="#ffe6ee"/><rect x="190" y="4" width="76" height="44" fill="#ffd166"/><rect x="284" y="4" width="74" height="44" fill="#ffe6ee"/></g>
<g stroke="#9b1c40" stroke-width="2" fill="none"><path d="M78 26 H90"/><path d="M172 26 H184"/><path d="M266 26 H278"/></g>
<g fill="#9b1c40"><path d="M89 22 L96 26 L89 30 Z"/><path d="M183 22 L190 26 L183 30 Z"/><path d="M277 22 L284 26 L277 30 Z"/></g>
<g font-size="11" font-weight="800" fill="#2a0a14" text-anchor="middle"><text x="40" y="22">1. Thu</text><text x="40" y="38">mẫu</text><text x="134" y="22">2. Tách</text><text x="134" y="38">DNA</text><text x="228" y="22">3. PCR</text><text x="228" y="38">nhân gene</text><text x="321" y="22">4. Điện</text><text x="321" y="38">di</text></g>
</svg></figure>

<h4>Kit chẩn đoán nhanh</h4>
<p>Bộ dụng cụ tích hợp đủ thành phần, phát hiện tác nhân <b>định tính</b>, nhanh, làm ngay <b>tại hiện trường</b>: hoại tử thần kinh ở cá biển; đốm trắng, đầu vàng ở tôm; hoại tử cơ quan tạo máu ở cá hồi vân.</p>
<p>Các bước: thu mẫu → thêm dung dịch đệm → nghiền mẫu → hút dịch → nhỏ vào kit → <b>đọc kết quả sau 15 phút</b>.</p>

<h3>II. Sản xuất vaccine (vaccine DNA)</h3>
<p>Ưu điểm: <b>ổn định cao</b>, <b>chi phí thấp hơn vaccine vô hoạt</b>, không chứa tác nhân gây bệnh nên <b>an toàn hơn</b> vaccine truyền thống.</p>
<p>Quy trình: phân lập mầm bệnh → <b>tách gene mã hoá kháng nguyên</b> → gắn vào <b>plasmid</b> rồi đưa vào vi khuẩn → tăng sinh vi khuẩn → <b>tinh sạch plasmid</b> → thêm chất ổn định, đóng chai → tiêm cho cá.</p>

<h3>III. Chế phẩm vi sinh</h3>
<p>Phân lập, tuyển chọn chủng có khả năng phòng, trị bệnh → nuôi cấy, <b>nhân sinh khối</b> → phối trộn với <b>cơ chất</b> → đóng gói, bảo quản, sử dụng.</p>

<h3>IV. Chế phẩm thảo dược</h3>
<p>Nhiều thảo dược chứa hoạt chất <b>kháng bệnh</b>, <b>tăng miễn dịch</b>; dùng để phòng, trị, <b>an toàn cho người, thân thiện môi trường</b>.</p>

<div class="key"><b class="lbl">Ghi nhớ</b>PCR: <b>thu mẫu → tách DNA → PCR → điện di</b>. Kit: nhanh, tại ao, <b>15 phút</b>. Vaccine DNA: gene kháng nguyên trong <b>plasmid</b>.</div>
<div class="trap"><b class="lbl">Bẫy hay gặp</b>Kit chẩn đoán chỉ cho biết <b>có hay không</b> (định tính), không đo được lượng virus.</div>
<div class="ext"><b class="lbl">Mở rộng cho HSG</b>Virus RNA như Betanodavirus phải qua bước <b>phiên mã ngược</b> thành DNA rồi mới nhân bản (kĩ thuật RT-PCR). Vaccine DNA khi vào tế bào cá được biểu hiện thành kháng nguyên, kích thích cả miễn dịch thể dịch lẫn tế bào.</div>
`,
      ex: [
        { q: 'Trang trại tôm cần biết ngay tại ao trong buổi sáng xem tôm có nhiễm virus đốm trắng không. Chọn PCR hay kit? Vì sao?',
          a: '<p>Chọn <b>kit chẩn đoán nhanh</b>: làm tại hiện trường, có kết quả sau khoảng 15 phút, dễ thao tác. PCR chính xác hơn, nhạy hơn nhưng cần phòng thí nghiệm, thiết bị và thời gian; dùng khi cần xác nhận.</p>' },
        { q: 'Vì sao vaccine DNA được coi là an toàn hơn vaccine truyền thống?',
          a: '<p>Vaccine DNA chỉ mang <b>gene mã hoá kháng nguyên</b>, không chứa tác nhân gây bệnh sống hay bất hoạt, nên không có nguy cơ đưa mầm bệnh vào đàn cá.</p>' }
      ],
      qs: [
        { t: 'mc', lv: 1, q: 'Bước nào đứng ngay sau thu mẫu trong quy trình PCR chẩn đoán bệnh?', o: ['Điện di sản phẩm.', 'Tách chiết DNA tổng số.', 'Tiêm vaccine.', 'Nghiền mẫu cho vào kit.'], a: 1, why: 'Cần DNA làm khuôn.' },
        { t: 'mc', lv: 1, q: 'Ưu điểm nổi bật của kit chẩn đoán nhanh là', o: ['đo chính xác số lượng virus.', 'chữa khỏi bệnh cho tôm.', 'thực hiện dễ dàng ngay tại hiện trường, có kết quả nhanh.', 'thay thế hoàn toàn phòng bệnh.'], a: 2, why: 'Định tính, nhanh.' },
        { t: 'mc', lv: 2, q: 'Trong sản xuất vaccine DNA, gene mã hoá kháng nguyên được gắn vào', o: ['plasmid.', 'thức ăn viên.', 'vôi bột.', 'vỏ tôm.'], a: 0, why: 'Plasmid là vectơ nhân dòng trong vi khuẩn.' },
        { t: 'mc', lv: 2, q: 'Bước sau khi nuôi cấy, nhân sinh khối vi sinh vật trong sản xuất chế phẩm vi sinh là', o: ['tiêm trực tiếp vào cá.', 'đổ bỏ sinh khối.', 'phân lập lại từ đầu.', 'phối trộn sinh khối với cơ chất thích hợp.'], a: 3, why: 'Tạo chế phẩm ổn định rồi đóng gói.' },
        { t: 'mc', lv: 2, q: 'Ưu điểm của chế phẩm thảo dược là', o: ['tồn dư kháng sinh cao.', 'an toàn cho người, thân thiện môi trường.', 'chỉ có tác dụng diệt virus ở nhiệt độ cao.', 'không ảnh hưởng gì đến miễn dịch.'], a: 1, why: 'Hoạt chất tự nhiên.' },
        { t: 'mc', lv: 3, q: 'Vì sao chẩn đoán sớm giúp giảm thiệt hại do dịch bệnh?', o: ['Làm cá tự khỏi.', 'Thay thế việc cho ăn.', 'Phát hiện trước khi bùng phát để cách li, xử lí kịp thời.', 'Giúp tăng mật độ thả vô hạn.'], a: 2, why: 'Can thiệp sớm, chặn lây lan.' },
        { t: 'tf', lv: 2, q: 'Xét ứng dụng công nghệ sinh học trong phòng, trị bệnh thủy sản.', it: [
          ['PCR nhân bản đoạn gene đặc hiệu của tác nhân gây bệnh.', 1, 'Đúng.'],
          ['Vaccine DNA chứa tác nhân gây bệnh còn sống.', 0, 'Sai. Chỉ mang gene kháng nguyên.'],
          ['Vaccine DNA có chi phí sản xuất thấp hơn vaccine vô hoạt.', 1, 'Đúng.'],
          ['Kit chẩn đoán bắt buộc phải gửi mẫu về phòng thí nghiệm trung ương mới đọc được.', 0, 'Sai. Đọc ngay tại chỗ.']
        ] }
      ]
    }
  ]
});
