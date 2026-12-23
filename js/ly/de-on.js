/* Vật lý 12 · Đề ôn cuối học kì I (mục Làm full đề của vat-ly.html). Nguồn: 2 file PDF “Đề ôn số 2 HK1” và “Đề ôn tập HK1, mã đề 03” (gửi 2026-12-23).
   File gốc không có đáp án: đáp án và lời giải ở đây là tự giải, tools/test-ly-de-on.js tính lại các đáp số.
   Hình vẽ lại ở files/vat-ly/do2-*.svg, do3-*.svg. Thứ tự câu và phương án giữ như đề gốc (engine tự xáo phương án). */
(function (g) {
  'use strict';
  var E = g.Chem.Exams, chap = 'Chương 1 – 2 · Vật lí nhiệt, Khí lí tưởng';
  function add(q, x) { if (x) for (var k in x) q[k] = x[k]; return q; }
  function mc(t, o, a, e, x) { return add({ text: t, options: o, answer: 'ABCD'.indexOf(a), explain: e }, x); }
  function tf(t, arr, x) { return add({ text: t, items: arr.map(function (r) { return { t: r[0], a: r[1], explain: r[2] }; }) }, x); }
  function sh(t, a, unit, tol, e, x) { return add({ text: t, answer: a, unit: unit, tol: tol, explain: e }, x); }
  function im(f, alt) { return { img: { src: 'files/vat-ly/' + f + '.svg', alt: alt } }; }

  E.section({ id: 'on', title: '2 đề ôn thầy cô phát', desc: 'Làm trong 50 phút. Hai đề ôn thầy cô phát, giữ nguyên câu hỏi và số liệu. Đề gốc không kèm đáp án nên đáp án và lời giải ở đây là tự giải.' });
  E.define({ id: 'do2', minutes: 50, chapter: chap, title: 'Đề 2 · Đề ôn số 2', desc: 'Có chu trình p–V, đo nhiệt nóng chảy riêng, xi lanh gắn lò xo, hai bình thông nhau, bóng thám không.' });
  E.define({ id: 'do3', minutes: 50, chapter: chap, title: 'Đề 3 · Đề ôn số 3', desc: 'Nhiều câu đọc đồ thị; có khí cầu, nhịp thở trên núi cao, tàu ngầm, tìm nhiệt độ lớn nhất trên đoạn thẳng p–V.' });

  // ==================== ĐỀ SỐ 2 ====================
  E.part('do2', 'mcq', [
    mc('Cồn y tế chuyển từ thể lỏng sang thể khí rất nhanh ở điều kiện thông thường. Khi xoa cồn vào da, ta cảm thấy lạnh ở vùng da đó vì cồn',
      ['khi bay hơi kéo theo lượng nước chỗ da đó ra khỏi cơ thể.', 'khi bay hơi tạo ra dòng nước mát tại chỗ da đó.', 'thu nhiệt lượng từ cơ thể qua chỗ da đó để bay hơi.', 'toả nhiệt lượng vào chỗ da đó khi bay hơi.'], 'C',
      'Bay hơi là quá trình thu nhiệt. Cồn lấy nhiệt từ da nên da lạnh đi.'),
    mc('Nội năng của vật nào sau đây giảm?',
      ['Hơi nước ngưng tụ ở nhiệt độ không đổi.', 'Nước đá đang tan.', 'Vật rắn đang nóng chảy.', 'Nước đang được Mặt trời chiếu sáng.'], 'A',
      'Khi ngưng tụ, hơi nước toả nhiệt nên nội năng giảm (thế năng phân tử giảm, dù nhiệt độ không đổi). Ba trường hợp còn lại đều nhận nhiệt.'),
    mc('Bình nhiệt lượng kế có lớp không khí giữa hai thành bình. Tác dụng chính của lớp không khí là',
      ['làm nhiệt độ của chất lỏng trong bình luôn tăng.', 'ngăn hoàn toàn sự truyền năng lượng bằng bức xạ.', 'làm nội năng của chất lỏng không đổi trong mọi điều kiện.', 'hạn chế sự truyền nhiệt bằng dẫn nhiệt qua thành bình.'], 'D',
      'Không khí dẫn nhiệt kém nên làm giảm sự dẫn nhiệt qua thành bình. Nó không ngăn được hoàn toàn bức xạ nhiệt.'),
    mc('Khi một chất lỏng đang sôi ở áp suất không đổi thì năng lượng mà các phân tử chất lỏng nhận được từ nguồn nhiệt dùng để',
      ['tăng động năng trung bình của các phân tử chất lỏng.', 'phá vỡ các liên kết với các phân tử xung quanh.', 'tăng lực liên kết với các phân tử xung quanh.', 'tăng nhiệt độ của chất lỏng.'], 'B',
      'Khi sôi, nhiệt độ không đổi nên động năng trung bình không đổi. Năng lượng nhận vào dùng để phá vỡ liên kết giữa các phân tử.'),
    mc('Phương pháp nào sau đây không làm tăng nội năng của vật?',
      ['Cọ xát miếng kim loại vào mặt bàn.', 'Viên bi được thả vào nước nóng.', 'Viên bi rơi trong chân không.', 'Nước trong nồi được đun nóng.'], 'C',
      'Rơi trong chân không thì chỉ có thế năng trọng trường đổi thành động năng của cả viên bi. Không có ma sát, không có truyền nhiệt nên nội năng không đổi.'),
    mc('Năm 1827, Robert Brown quan sát chuyển động của các hạt phấn hoa trong nước bằng kính hiển vi. Mô tả nào sau đây không đúng về chuyển động Brown của các hạt phấn hoa?',
      ['Các hạt phấn hoa chuyển động không ngừng.', 'Tốc độ chuyển động của các hạt phấn hoa luôn thay đổi.', 'Các hạt phấn hoa chuyển động hỗn loạn về phương.', 'Nhiệt độ càng cao thì hạt phấn hoa chuyển động càng chậm.'], 'D',
      'Nhiệt độ càng cao thì phân tử nước chuyển động càng nhanh, hạt phấn hoa cũng chuyển động càng nhanh.'),
    mc('Đệm hơi cứu nạn sử dụng tính chất nào của chất khí để giảm thiểu sức va chạm?',
      ['Dễ bị nén.', 'Khi nhiệt độ tăng thì áp suất tăng.', 'Có khối lượng riêng nhỏ.', 'Dẫn nhiệt tốt.'], 'A',
      'Khí dễ bị nén nên đệm lún xuống, thời gian va chạm kéo dài và lực va chạm giảm.'),
    mc('Trong thí nghiệm kiểm chứng lại định luật Boyle, việc dịch chuyển pit-tông từ từ giúp đảm bảo điều kiện gì?',
      ['Áp suất khí trong xi lanh không đổi.', 'Nhiệt độ khí trong xi lanh không đổi.', 'Thể tích khí trong xi lanh không đổi.', 'Khối lượng khí trong xi lanh không đổi.'], 'B',
      'Dịch chuyển chậm thì khí kịp trao đổi nhiệt với môi trường nên nhiệt độ gần như không đổi. Khối lượng khí không đổi là nhờ xi lanh kín.',
      im('do2-c8', 'Bộ thí nghiệm định luật Boyle: áp kế nối với xi lanh chứa khí, pít-tông gắn tay quay')),
    mc('Khi một lượng khí lí tưởng nhất định thay đổi trạng thái thì sự thay đổi của các thông số áp suất p, thể tích V và nhiệt độ T của nó không thể là',
      ['p, V và T đều tăng.', 'p giảm, V và T tăng.', 'p và T tăng, V giảm.', 'p và V giảm, T tăng.'], 'D',
      'pV/T không đổi. Nếu p và V cùng giảm thì pV giảm nên T phải giảm, không thể tăng.'),
    mc('Xét một khối khí trong một xi lanh kín, nếu ta cung cấp nhiệt lượng cho khí đồng thời nén khí lại, nội năng của khí sẽ',
      ['bằng 0.', 'giảm.', 'tăng.', 'không đổi.'], 'C',
      'Khí nhận nhiệt (Q > 0) và nhận công (công > 0) nên ΔU > 0.'),
    mc('Hệ thức nào sau đây cho biết mối liên hệ giữa khối lượng riêng D và áp suất p của một lượng khí xác định trong quá trình biến đổi đẳng nhiệt?',
      ['p1D2 = p2D1.', 'p1D1 = p2D2.', '2p1D1 = p2D2.', '2p1D2 = p2D1.'], 'A',
      'Đẳng nhiệt: p1V1 = p2V2 với V = m/D, suy ra p1/D1 = p2/D2, tức p1D2 = p2D1.'),
    mc('Một lượng khí lí tưởng xác định khi nhiệt độ tăng thì đại lượng nào sau đây cũng tăng?',
      ['Thế năng phân tử khí.', 'Nội năng khí.', 'Áp suất khí.', 'Thể tích khí.'], 'B',
      'Nội năng khí lí tưởng chỉ phụ thuộc nhiệt độ. Áp suất hay thể tích có tăng hay không còn tuỳ quá trình; thế năng tương tác của khí lí tưởng được bỏ qua.'),
    mc('Một lượng khí lí tưởng có N phân tử, thể tích V và áp suất p. Động năng tịnh tiến trung bình của phân tử khí là',
      ['2pV/(3N).', '3pV/N.', '3pV/(2N).', 'pV/(2N).'], 'C',
      'p = (2/3)·(N/V)·W_{đ} nên W_{đ} = 3pV/(2N).', { fixed: true }),
    mc('Hai bình cầu cùng dung tích chứa cùng một chất khí nối với nhau bằng một ống nằm ngang. Một giọt thủy ngân nằm chính giữa ống nằm ngang. Nhiệt độ trong các bình tương ứng là T1 và T2. Tăng nhanh nhiệt độ tuyệt đối của khí trong mỗi bình lên gấp 2 lần thì giọt thủy ngân sẽ như thế nào?',
      ['Dịch chuyển sang phải.', 'Dịch chuyển sang trái.', 'Dịch chuyển sang phía có nhiệt độ lớn hơn.', 'Nằm yên không dịch chuyển.'], 'D',
      'Lúc đầu giọt thủy ngân nằm yên nên áp suất hai bên bằng nhau. Nhiệt độ tuyệt đối mỗi bên tăng gấp đôi, thể tích giữ nguyên thì áp suất mỗi bên cũng tăng gấp đôi. Hai bên vẫn bằng nhau nên giọt thủy ngân nằm yên.',
      im('do2-c14', 'Hai bình cầu nhiệt độ T1 và T2 nối bằng ống nằm ngang, giọt thủy ngân ở giữa ống')),
    mc('Giả định nào sau đây là của khí lí tưởng?',
      ['Coi các phân tử khí là chất điểm.', 'Chỉ xét đến lực đẩy phân tử.', 'Xét cả lực hút và lực đẩy phân tử.', 'Chỉ xét đến lực hút phân tử.'], 'A',
      'Khí lí tưởng: phân tử là chất điểm, bỏ qua lực tương tác, chỉ tương tác khi va chạm.'),
    mc('Một căn phòng cửa mở có nhiệt độ 25 °C lúc 10 giờ sáng và nhiệt độ 35 °C lúc 2 giờ chiều. Áp suất khí quyển không đổi. So với lúc 10 giờ sáng thì lúc 2 giờ chiều, không khí trong phòng có',
      ['động năng trung bình của phân tử giảm.', 'mật độ phân tử giảm.', 'khối lượng tăng.', 'số lượng phân tử không đổi.'], 'B',
      'Mật độ phân tử n = p/(kT). Áp suất không đổi, T tăng nên mật độ phân tử giảm; một phần không khí thoát ra ngoài qua cửa.'),
    mc('Khối lượng của phân tử khí hydrogen là 3,3 × 10^{−24} gam. Biết rằng trong 1 giây, có 10^{23} phân tử khí hydrogen chuyển động với vận tốc 1000 m/s đập vào 1 cm^{2} thành bình theo phương nghiêng 30° với thành bình. Áp suất khí lên thành bình là bao nhiêu?',
      ['3,3 × 10^{3} Pa.', '3,3 × 10^{5} Pa.', '33 kPa.', '3,3 Pa.'], 'A',
      'Phương bay hợp với thành bình góc 30° nên thành phần vận tốc vuông góc với thành là v·sin30° = 500 m/s.\nMỗi phân tử đổi động lượng 2m·v·sin30° = 2 × 3,3 × 10^{−27} × 500 = 3,3 × 10^{−24} kg·m/s.\nLực: F = 10^{23} × 3,3 × 10^{−24} = 0,33 N.\nÁp suất: p = F/S = 0,33/10^{−4} = 3300 Pa.'),
    mc('Trong quá trình nung nóng đẳng áp của một lượng khí xác định, khoảng cách trung bình giữa các phân tử khí',
      ['tăng lên.', 'giảm đi.', 'không đổi.', 'giảm đến cực tiểu rồi tăng thêm.'], 'A',
      'Đẳng áp: T tăng thì V tăng. Số phân tử không đổi nên các phân tử ở xa nhau hơn.')
  ]);

  E.part('do2', 'tf', [
    tf('Trong một thí nghiệm xác định nhiệt dung riêng của chất lỏng bằng dây điện trở có công suất không đổi, nhiệt độ t của chất lỏng được đo theo thời gian τ. Trong khoảng thời gian đầu, đồ thị t(τ) gần đúng là một đoạn thẳng.', [
      ['Độ dốc của đồ thị nhiệt độ – thời gian cho biết tốc độ tăng nhiệt độ của chất lỏng.', true, 'Độ dốc là Δt/Δτ, tức độ tăng nhiệt độ trong một đơn vị thời gian.'],
      ['Với cùng công suất cung cấp, hệ có nhiệt dung lớn hơn thường tăng nhiệt độ chậm hơn.', true, 'Δt/Δτ = P/(nhiệt dung của hệ). Nhiệt dung càng lớn thì nhiệt độ tăng càng chậm.'],
      ['Việc xác định độ dốc của đồ thị từ nhiều điểm thực nghiệm giúp giảm ảnh hưởng của sai số ngẫu nhiên.', true, 'Đường thẳng vẽ qua nhiều điểm làm sai số ngẫu nhiên của từng điểm bù trừ bớt cho nhau.'],
      ['Độ dốc của đồ thị không phụ thuộc vào công suất của dây điện trở.', false, 'Độ dốc tỉ lệ thuận với công suất P.']]),
    tf('Ở điều kiện áp suất tiêu chuẩn, người ta đổ 0,5 kg nước ở 60 °C vào 2 kg nước đá ở −35 °C trong bình cách nhiệt. Biết nhiệt dung riêng của nước đá là 2100 J/(kg·K), của nước là 4200 J/(kg·K). Nhiệt nóng chảy riêng của nước đá là 3,4 × 10^{5} J/kg.', [
      ['Nhiệt độ nóng chảy của nước đá là 0 °C.', true, 'Ở áp suất tiêu chuẩn, nước đá nóng chảy ở 0 °C.'],
      ['Nhiệt lượng mà nước tỏa ra khi hạ nhiệt độ đến 0 °C là 126000 J.', true, 'Q = 0,5 × 4200 × 60 = 126000 J.'],
      ['Nước đá đã tan một lượng là 0,38 kg.', false, 'Để nước đá nóng từ −35 °C lên 0 °C cần 2 × 2100 × 35 = 147000 J, lớn hơn 126000 J. Nước nguội tới 0 °C vẫn chưa đủ nhiệt làm nóng đá, nên đá không tan mà nước còn đông đặc thêm.'],
      ['Nước sau khi hạ nhiệt độ xuống 0 °C thì đã bị đông đặc một lượng 0,062 kg.', true, 'Còn thiếu 147000 − 126000 = 21000 J, lấy từ nước đông đặc: m = 21000/(3,4 × 10^{5}) ≈ 0,062 kg.']]),
    tf('Một lượng khí lí tưởng đơn nguyên tử xác định thực hiện chu trình (1) → (2) → (3) → (1) như đồ thị p–V. Nhiệt độ ở trạng thái (1) là 300 K. Các quá trình diễn ra chậm và được biểu diễn bằng các đoạn thẳng. Khí chỉ trao đổi năng lượng với môi trường qua truyền nhiệt và công do biến đổi thể tích. Cho T (K) = t (°C) + 273.', [
      ['Quá trình (1) → (2) là quá trình đẳng nhiệt vì nhiệt độ ở trạng thái (1) và (2) bằng nhau.', false, 'p1V1 = p2V2 nên T1 = T2 = 300 K, nhưng đường đẳng nhiệt phải là một nhánh hypebol. Trên đoạn thẳng này nhiệt độ tăng rồi giảm.'],
      ['Nhiệt độ của khí ở trạng thái (3) là 627 °C.', true, 'T3 = 300 × (3 × 6)/(3 × 2) = 900 K = 627 °C.'],
      ['Trong quá trình (1) → (2), nhiệt độ lớn nhất của khí là 400 K.', true, 'Đoạn thẳng có p = 4 − V/2 (p theo 10^{5} Pa, V theo lít). Tích pV = 4V − V²/2 lớn nhất khi V = 4 lít, p = 2: pV = 8. Suy ra T_{max} = 300 × 8/6 = 400 K.'],
      ['Tổng đại số nhiệt lượng mà khí nhận trong cả chu trình bằng +400 J.', false, 'Cả chu trình ΔU = 0. Khí sinh công 800 J ở (1) → (2), nhận công 1200 J ở (3) → (1), tức là nhận công 400 J. Vậy tổng nhiệt lượng là −400 J (khí toả nhiệt).']],
      im('do2-ds3', 'Đồ thị p–V: (1) có V = 2 lít, p = 3; (2) có V = 6 lít, p = 1; (3) có V = 6 lít, p = 3 (p theo 10⁵ Pa)')),
    tf('Để xác định nhiệt nóng chảy riêng λ của nước đá, một học sinh sử dụng hỗn hợp nước và nước đá ở 0 °C (áp suất 1 atm) trong bình có dây điện trở. Sau khi tháo hết nước tan ban đầu, học sinh tiến hành hai lần đo độc lập ở cùng điều kiện. Công suất nhiệt từ môi trường truyền vào hỗn hợp là P0 không đổi và như nhau ở cả hai lần. Toàn bộ điện năng tỏa ra ở dây điện trở được truyền vào hỗn hợp; bỏ qua nhiệt lượng tích lũy trong dụng cụ. Trong mỗi lần đo luôn còn nước đá; toàn bộ lượng nước do đá tan được thu và cân. Kết quả đo được cho trong bảng:', [
      ['Nhiệt lượng do môi trường truyền vào hỗn hợp trong hai lần đo bằng nhau.', false, 'Công suất P0 như nhau nhưng thời gian khác nhau (150 s và 100 s) nên nhiệt lượng khác nhau: 900 J và 600 J.'],
      ['Nếu chỉ sử dụng số liệu lần đo thứ nhất và bỏ qua nhiệt từ môi trường thì giá trị λ đo được nhỏ hơn giá trị thực.', true, 'Khi đó λ = 18 × 150/0,0108 = 2,5 × 10^{5} J/kg, nhỏ hơn giá trị thực vì đã bỏ sót phần nhiệt từ môi trường.'],
      ['Nhiệt nóng chảy riêng của nước đá xác định từ hai lần đo xấp xỉ 3,33 × 10^{5} J/kg.', true, 'Khối lượng đá tan bằng nhau nên (18 + P0) × 150 = (30 + P0) × 100, suy ra P0 = 6 W. λ = 24 × 150/0,0108 ≈ 3,33 × 10^{5} J/kg.'],
      ['Nếu ngắt điện và giữ nguyên các điều kiện còn lại thì trong 5 phút có 6,0 g nước đá tan.', false, 'm = P0·τ/λ = 6 × 300/(3,33 × 10^{5}) ≈ 0,0054 kg = 5,4 g.']],
      { tables: [{ head: ['Lần đo', 'Công suất điện', 'Thời gian đo', 'Khối lượng đá tan'], rows: [['1', '18,0 W', '150 s', '10,8 g'], ['2', '30,0 W', '100 s', '10,8 g']] }] })
  ]);

  var BONG = 'Bóng thám không là một thiết bị sử dụng phổ biến trong ngành khí tượng để thu thập dữ liệu về các thông số thời tiết như nhiệt độ, độ ẩm, áp suất và hướng gió ở độ cao khác nhau của bầu khí quyển. Bóng thám không chứa khí hydrogen (xem như khí lí tưởng) sẽ bị nổ khi thể tích tăng đến 72,0 m^{3} ở áp suất trong bóng 1,82 × 10^{4} Pa. Tại mặt đất, một bóng thám không có thể tích 15,8 m^{3}, ở nhiệt độ 27 °C và áp suất 1,05 × 10^{5} Pa được thả vào không gian. Biết ở điều kiện tiêu chuẩn (273 K và 1 atm = 101325 Pa), khối lượng riêng của hydrogen bằng 0,089 kg/m^{3}.\n';
  E.part('do2', 'short', [
    sh('Một bình cách nhiệt chứa 400 g nước ở 35 °C. Để khi cân bằng nhiệt, nước trong bình có nhiệt độ 15 °C, người ta thả vào bình một lượng nước đá tinh khiết ở 0 °C. Biết nhiệt nóng chảy riêng của nước đá là 3,34 × 10^{5} J/kg và nhiệt dung riêng của nước là 4200 J/(kg·K). Bỏ qua nhiệt lượng do bình thu vào. Hỏi khối lượng nước đá cần thả vào bình là bao nhiêu gam (làm tròn kết quả đến chữ số hàng phần mười)?', 84.6, ' g', 0.05,
      'Nước toả: 0,4 × 4200 × (35 − 15) = 33600 J.\nNước đá thu để tan rồi nóng lên 15 °C: m × (3,34 × 10^{5} + 4200 × 15) = 397000m.\nm = 33600/397000 ≈ 0,0846 kg = 84,6 g.'),
    sh('Một xi lanh nằm ngang chứa khí lí tưởng đơn nguyên tử, kín nhờ pít-tông nhẹ, chuyển động không ma sát, tiết diện 100 cm^{2}. Mặt ngoài pít-tông chịu áp suất khí quyển không đổi p0 = 10^{5} Pa và được gắn với một lò xo có độ cứng 6000 N/m; đầu kia của lò xo cố định. Ban đầu pít-tông cân bằng, lò xo ở chiều dài tự nhiên, thể tích khí là 2,4 lít. Người ta truyền nhiệt từ từ cho khí để pít-tông dịch chuyển 12 cm theo chiều nén lò xo. Biết nội năng của khí U = 3pV/2. Tính nhiệt lượng mà khí nhận được theo đơn vị J (làm tròn đến hàng đơn vị).', 732, ' J', 0.5,
      'Lúc đầu lò xo chưa biến dạng nên p1 = p0 = 10^{5} Pa, V1 = 2,4 lít.\nLúc sau: V2 = 2,4 + 0,01 × 0,12 × 1000 = 3,6 lít; p2 = p0 + kx/S = 10^{5} + 6000 × 0,12/0,01 = 1,72 × 10^{5} Pa.\nΔU = 1,5 × (p2V2 − p1V1) = 1,5 × (619,2 − 240) = 568,8 J.\nCông khí thực hiện: p0·ΔV + kx²/2 = 120 + 43,2 = 163,2 J.\nQ = 568,8 + 163,2 = 732 J.',
      im('do2-n2', 'Xi lanh nằm ngang chứa khí, pít-tông nối với lò xo gắn vào tường, áp suất khí quyển p0 tác dụng lên mặt ngoài pít-tông')),
    sh('Một người hít thở đều, mỗi lần hít vào lượng không khí có thể tích không đổi và khối lượng không khí cần hít vào trong một đơn vị thời gian cũng không đổi. Ở chân núi, áp suất khí quyển là 76 cmHg và nhiệt độ là 27 °C, người này phải hít vào 20 lần/phút. Cứ lên cao 12 m, áp suất khí quyển giảm 1 mmHg. Ở đỉnh núi có độ cao 1920 m và nhiệt độ là −1 °C, người này phải hít vào bao nhiêu lần trong một phút (làm tròn kết quả đến chữ số hàng đơn vị)?', 23, ' lần/phút', 0.5,
      'Áp suất ở đỉnh núi: 760 − 1920/12 = 600 mmHg; T2 = 272 K.\nKhối lượng khí mỗi lần hít tỉ lệ với p/T. Để khối lượng hít trong một phút không đổi: f1·p1/T1 = f2·p2/T2.\nf2 = 20 × (760/600) × (272/300) ≈ 22,97, làm tròn 23 lần/phút.'),
    sh('Hai bình kín, cứng A và B chứa cùng một loại khí argon, được coi là khí lí tưởng đơn nguyên tử. Hai bình có thể tích lần lượt là 4,0 lít và 6,0 lít, nối với nhau bằng một van đang đóng. Ban đầu, áp suất khí trong bình A và B lần lượt là 150 kPa và 250 kPa; tốc độ căn quân phương của các nguyên tử khí trong hai bình tương ứng là 500 m/s và 800 m/s. Mở van cho khí thông giữa hai bình đến khi hệ đạt trạng thái cân bằng nhiệt và cơ học. Coi hệ hai bình được cách nhiệt hoàn toàn với môi trường; bỏ qua thể tích của ống nối và van, cũng như sự trao đổi năng lượng với thành bình. Tính tốc độ căn quân phương của các nguyên tử khí ở trạng thái cân bằng mới (đơn vị m/s, làm tròn đến hàng đơn vị).', 665, ' m/s', 0.5,
      'pV = (1/3)·M·v² với M là khối lượng khí, suy ra M = 3pV/v².\nBình A: pV = 600 J, M = 1800/500² = 7,2 × 10^{−3} kg. Bình B: pV = 1500 J, M = 4500/800² ≈ 7,03 × 10^{−3} kg.\nHệ cách nhiệt, không trao đổi công nên tổng động năng không đổi, tức tổng pV không đổi: 2100 J.\nv² = 3 × 2100/(7,2 × 10^{−3} + 7,03 × 10^{−3}) ≈ 4,427 × 10^{5}, suy ra v ≈ 665 m/s.'),
    sh(BONG + 'Khối lượng khí hydrogen đã được bơm vào bóng thám không trước khi thả là bao nhiêu kilogam (làm tròn kết quả đến chữ số hàng phần trăm)?', 1.33, ' kg', 0.005,
      'Khối lượng riêng tỉ lệ với p/T: D = 0,089 × (1,05 × 10^{5}/101325) × (273/300) ≈ 0,0839 kg/m^{3}.\nm = D·V = 0,0839 × 15,8 ≈ 1,33 kg.'),
    sh(BONG + 'Càng lên cao nhiệt độ không khí càng giảm. Giả sử nhiệt độ giảm đều theo độ cao với tốc độ cứ lên cao 0,100 km thì nhiệt độ giảm 0,65 °C. Ở độ cao bao nhiêu kilomet so với mặt đất thì bóng bị nổ (làm tròn kết quả đến chữ số hàng phần mười)?', 9.7, ' km', 0.05,
      'Nhiệt độ khí lúc bóng nổ: T2 = 300 × (1,82 × 10^{4} × 72,0)/(1,05 × 10^{5} × 15,8) ≈ 236,96 K.\nNhiệt độ đã giảm 300 − 236,96 = 63,04 °C.\nĐộ cao: h = 63,04/0,65 × 0,100 ≈ 9,7 km.')
  ]);

  // ==================== ĐỀ SỐ 3 ====================
  E.part('do3', 'mcq', [
    mc('Một khối chất lỏng có đặc điểm nào sau đây?',
      ['Có thể tích và hình dạng xác định.', 'Có thể tích xác định, hình dạng không xác định.', 'Không có thể tích và hình dạng xác định.', 'Có hình dạng xác định, thể tích không xác định.'], 'B',
      'Chất lỏng có thể tích riêng xác định nhưng có hình dạng của phần bình chứa nó.'),
    mc('Trong hình vẽ, A và B là hai điểm trạng thái của một lượng khí lí tưởng xác định trên hai đường đẳng nhiệt. Diện tích các tam giác vuông OCA và ODB lần lượt là S1 và S2. So sánh nào sau đây đúng?',
      ['S1 > S2.', 'S1 = S2.', 'Chưa đủ dữ kiện để so sánh.', 'S1 < S2.'], 'D',
      'Diện tích mỗi tam giác bằng pV/2, tỉ lệ với T. Điểm B nằm trên đường đẳng nhiệt phía trên (nhiệt độ cao hơn) nên S2 > S1.',
      im('do3-c2', 'Đồ thị p–V có hai đường đẳng nhiệt; A trên đường dưới, B trên đường trên; C, D là hình chiếu của A, B lên trục V')),
    mc('Nén một khối khí lí tưởng trong xilanh kín. Nội năng của khối khí chắc chắn',
      ['tăng, nếu xilanh cách nhiệt.', 'giảm do khối khí nhận công.', 'tăng do khối khí nhận công.', 'không đổi, nếu xilanh cách nhiệt.'], 'A',
      'Xilanh cách nhiệt thì Q = 0, ΔU bằng công khí nhận và dương. Nếu không cách nhiệt, khí có thể toả nhiệt nên chỉ biết “nhận công” thì chưa chắc nội năng tăng.'),
    mc('Một bình kín có thể tích không đổi chứa một lượng khí lí tưởng xác định. Khi làm lạnh khí trong bình, điều gì xảy ra với áp suất và động năng tịnh tiến trung bình của các phân tử khí?',
      ['Áp suất tăng, động năng tăng.', 'Áp suất tăng, động năng giảm.', 'Áp suất giảm, động năng giảm.', 'Áp suất giảm, động năng tăng.'], 'C',
      'Thể tích không đổi thì p tỉ lệ với T; động năng trung bình cũng tỉ lệ với T. T giảm nên cả hai giảm.'),
    mc('Khi đun một ấm nước tinh khiết ở áp suất khí quyển tiêu chuẩn, lúc nước đang sôi, dù tiếp tục được cung cấp nhiệt lượng thì nhiệt độ vẫn ở 100 °C cho đến khi cạn nước. Phát biểu nào sau đây là đúng?',
      ['Nhiệt lượng cung cấp cho nước đang sôi làm tăng tốc độ trung bình của các phân tử nước.', 'Việc đun với công suất nhiệt cao hơn sẽ làm nhiệt độ sôi của nước cao hơn 100 °C.', 'Do nhiệt độ của nước không thay đổi nên nội năng của khối nước trong ấm không đổi.', 'Nhiệt lượng cung cấp cho nước đang sôi dùng để hóa hơi nước ở nhiệt độ sôi.'], 'D',
      'Khi sôi, nhiệt lượng nhận vào dùng để hoá hơi. Công suất lớn hơn chỉ làm nước cạn nhanh hơn, nhiệt độ sôi vẫn là 100 °C.'),
    mc('Khi đặt vật 1 tiếp xúc nhiệt với vật 2 và có sự truyền nhiệt từ vật 1 sang vật 2, phát biểu nào sau đây là đúng?',
      ['Vật 1 và vật 2 đều không chứa nhiệt lượng.', 'Vật 1 chứa nhiều nhiệt lượng hơn vật 2.', 'Vật 1 chứa rất nhiều nhiệt lượng.', 'Vật 2 chứa rất ít nhiệt lượng.'], 'A',
      'Vật có nội năng chứ không “chứa nhiệt lượng”. Nhiệt lượng chỉ là phần nội năng truyền đi trong quá trình truyền nhiệt.'),
    mc('Bốn lượng khí lí tưởng khác nhau biến đổi đẳng áp ở cùng áp suất và thu được bốn đường biểu diễn như hình. Lượng khí có số mol nhỏ nhất ứng với đường nào?',
      ['Đường (3).', 'Đường (1).', 'Đường (4).', 'Đường (2).'], 'C',
      'V = (nR/p)·T. Cùng áp suất thì độ dốc tỉ lệ với số mol. Đường (4) dốc ít nhất nên có số mol nhỏ nhất.',
      im('do3-c7', 'Đồ thị V–T gồm bốn đường thẳng qua gốc tọa độ, độ dốc giảm dần từ (1) đến (4)')),
    mc('Cồn y tế chuyển từ thể lỏng sang thể khí rất nhanh ở điều kiện thông thường. Khi xoa cồn vào da, ta cảm thấy lạnh ở vùng da đó vì cồn',
      ['khi bay hơi tạo ra dòng nước mát tại chỗ da đó.', 'thu nhiệt lượng từ cơ thể qua chỗ da đó để bay hơi.', 'tỏa nhiệt lượng vào chỗ da đó khi bay hơi.', 'khi bay hơi kéo theo lượng nước chỗ da đó ra khỏi cơ thể.'], 'B',
      'Bay hơi là quá trình thu nhiệt. Cồn lấy nhiệt từ da nên da lạnh đi.'),
    mc('Các điểm a, b, c, d trong đồ thị p–V như hình biểu diễn các trạng thái của cùng một lượng khí lí tưởng. Trạng thái có nhiệt độ nhỏ nhất ứng với điểm nào?',
      ['c.', 'd.', 'a.', 'b.'], 'C',
      'T tỉ lệ với tích pV. Đếm ô: điểm a: 2 × 1 = 2; điểm b: 5 × 2 = 10; điểm c: 2 × 5 = 10; điểm d: 1 × 3 = 3. Nhỏ nhất là điểm a.',
      im('do3-c9', 'Đồ thị p–V có lưới ô: a (V 1 ô, p 2 ô), b (V 2 ô, p 5 ô), c (V 5 ô, p 2 ô), d (V 3 ô, p 1 ô)')),
    mc('Khi truyền cùng một nhiệt lượng cho hai vật có cùng khối lượng được làm từ hai chất khác nhau, trong điều kiện không xảy ra sự chuyển thể, phát biểu nào sau đây là đúng?',
      ['Vật được làm từ chất có nhiệt dung riêng lớn hơn có độ biến thiên nhiệt độ nhỏ hơn.', 'Hai vật không thay đổi nhiệt độ.', 'Vật được làm từ chất có nhiệt dung riêng lớn hơn có độ biến thiên nhiệt độ lớn hơn.', 'Hai vật có độ biến thiên nhiệt độ bằng nhau.'], 'A',
      'ΔT = Q/(mc). Cùng Q và m thì c càng lớn, ΔT càng nhỏ.'),
    mc('Hai bình cùng dung tích chứa cùng một loại khí lí tưởng với khối lượng m1 và m2. Đồ thị p–T của khí trong hai bình như hình. Mối quan hệ nào đúng?',
      ['m1 = m2.', 'Chưa đủ dữ kiện để so sánh.', 'm1 > m2.', 'm1 < m2.'], 'D',
      'p = (m/M)·(R/V)·T. Cùng V, cùng loại khí thì độ dốc tỉ lệ với khối lượng. Đường m2 dốc hơn nên m2 > m1.',
      im('do3-c11', 'Đồ thị p–T gồm hai đường thẳng qua gốc tọa độ, đường m2 dốc hơn đường m1')),
    mc('Khi rót nước có đá vào một cốc thủy tinh ở nhiệt độ phòng, sau vài phút thấy xuất hiện các giọt nước bám ở mặt ngoài của cốc. Nguyên nhân của hiện tượng này là',
      ['thủy tinh tan chảy.', 'hơi nước ở phía ngoài cốc đã bị ngưng tụ và bám vào thành cốc.', 'hơi nước phía ngoài cốc đã bay hơi.', 'nước trong cốc thấm qua thủy tinh đi ra phía ngoài.'], 'B',
      'Hơi nước trong không khí gặp thành cốc lạnh thì ngưng tụ thành giọt.'),
    mc('Thả 60 g nước đá ở 0 °C vào bình cách nhiệt chứa 300 g nước ở 35 °C. Cho nhiệt nóng chảy riêng của nước đá là 3,34 × 10^{5} J/kg và nhiệt dung riêng của nước là 4200 J/(kg·K). Bỏ qua nhiệt lượng do bình thu vào. Khi hệ đạt cân bằng nhiệt, nhiệt độ của nước trong bình bằng bao nhiêu độ Celsius (làm tròn kết quả đến chữ số hàng phần mười)?',
      ['19,1 °C.', '15,9 °C.', '29,2 °C.', '0,0 °C.'], 'B',
      'Nước nguội tới 0 °C toả tối đa 0,3 × 4200 × 35 = 44100 J, đá tan hết cần 0,06 × 3,34 × 10^{5} = 20040 J nên đá tan hết.\nt = (44100 − 20040)/(0,36 × 4200) ≈ 15,9 °C.'),
    mc('Bình nhiệt lượng kế có lớp không khí giữa hai thành bình. Tác dụng chính của lớp không khí là',
      ['hạn chế sự truyền nhiệt bằng dẫn nhiệt qua thành bình.', 'làm nội năng của chất lỏng không đổi trong mọi điều kiện.', 'ngăn hoàn toàn sự truyền năng lượng bằng bức xạ.', 'làm nhiệt độ của chất lỏng trong bình luôn tăng.'], 'A',
      'Không khí dẫn nhiệt kém nên làm giảm sự dẫn nhiệt qua thành bình. Nó không ngăn được hoàn toàn bức xạ nhiệt.'),
    mc('Phát biểu nào sau đây là đúng khi nói về tác dụng của nhiệt lượng mà nước nhận được từ nguồn nhiệt trong quá trình sôi dưới áp suất xác định?',
      ['Nhiệt lượng nhận vào góp phần làm tăng thế năng tương tác giữa các phân tử nước và cung cấp năng lượng để thực hiện công giãn nở.', 'Nhiệt lượng nhận vào làm tăng động năng tịnh tiến trung bình của các phân tử nước.', 'Nhiệt lượng mà nước nhận vào làm tăng nhiệt độ của nước.', 'Nhiệt lượng mà nước nhận vào làm giảm tổng thế năng của các phân tử nước.'], 'A',
      'Khi sôi, nhiệt độ không đổi nên động năng trung bình không đổi. Nhiệt lượng làm tăng thế năng phân tử, một phần dùng để hơi nước giãn nở đẩy khí quyển.'),
    mc('Hai lượng chất lỏng tinh khiết A và B có cùng khối lượng lúc vừa bắt đầu sôi. Đun ở áp suất không đổi bằng hai ấm điện có cùng công suất không đổi. Bỏ qua hao phí nhiệt. Thời gian hóa hơi hoàn toàn kể từ khi sôi của A ngắn hơn của B. Chất lỏng A có',
      ['nhiệt độ sôi nhỏ hơn chất lỏng B.', 'nhiệt dung riêng nhỏ hơn chất lỏng B.', 'nhiệt hóa hơi riêng nhỏ hơn chất lỏng B.', 'khối lượng riêng nhỏ hơn chất lỏng B.'], 'C',
      'P·τ = m·L. Cùng P và m thì thời gian τ tỉ lệ với L. Chất nào hoá hơi hết sớm hơn thì có L nhỏ hơn.'),
    mc('Khi áp suất của một lượng khí lí tưởng xác định tăng 9 lần trong khi thể tích không đổi thì tốc độ căn quân phương của các phân tử khí sẽ',
      ['tăng 9 lần.', 'tăng 3 lần.', 'giảm 3 lần.', 'giảm 9 lần.'], 'B',
      'Thể tích không đổi, p tăng 9 lần thì T tăng 9 lần. Tốc độ căn quân phương tỉ lệ với √T nên tăng 3 lần.'),
    mc('Một xi lanh thẳng đứng chứa 1200 cm^{3} khí lí tưởng, phía trên là pít-tông rất nhẹ, tiết diện 80 cm^{2}. Đặt từ từ vật 20 kg lên pít-tông. Khí trao đổi nhiệt với môi trường nên nhiệt độ không đổi. Bỏ qua ma sát. Cho g = 10 m/s^{2}, áp suất khí quyển p0 = 10^{5} Pa. Khi cân bằng, thể tích khí bằng x × 10^{−3} m^{3}. Giá trị của x (làm tròn kết quả đến chữ số hàng phần trăm) là',
      ['1,20.', '1,50.', '0,96.', '0,90.'], 'C',
      'p2 = p0 + mg/S = 10^{5} + 200/(80 × 10^{−4}) = 1,25 × 10^{5} Pa.\nĐẳng nhiệt: V2 = 1200 × 1/1,25 = 960 cm^{3} = 0,96 × 10^{−3} m^{3}.',
      im('do3-c18', 'Xi lanh thẳng đứng chứa khí, trên pít-tông đặt vật khối lượng m'))
  ]);

  E.part('do3', 'tf', [
    tf('Xét mô hình khí lí tưởng và chuyển động nhiệt của các phân tử khí.', [
      ['Khi bỏ qua tác dụng của ngoại lực, giữa hai va chạm liên tiếp, mỗi phân tử khí lí tưởng chuyển động thẳng đều.', true, 'Giữa hai va chạm, phân tử không chịu lực nào nên chuyển động thẳng đều.'],
      ['Nếu mật độ phân tử khí giảm còn một nửa và động năng tịnh tiến trung bình của các phân tử tăng gấp ba thì áp suất của khối khí tăng gấp ba.', false, 'p tỉ lệ với tích của mật độ phân tử và động năng trung bình: (1/2) × 3 = 1,5. Áp suất chỉ tăng 1,5 lần.'],
      ['Trong va chạm đàn hồi giữa hai phân tử khí lí tưởng, động năng của từng phân tử luôn được bảo toàn.', false, 'Chỉ tổng động năng của hai phân tử được bảo toàn. Từng phân tử có thể nhận thêm hoặc mất bớt động năng.'],
      ['Một phân tử khí có khối lượng m, chuyển động với tốc độ v, va chạm đàn hồi với thành bình nhẵn, đứng yên. Biết phương vận tốc tới hợp với phương pháp tuyến của thành bình một góc 60°. Độ lớn độ biến thiên động lượng của phân tử bằng mv.', true, 'Chỉ thành phần vuông góc với thành đổi chiều: |Δp| = 2mv·cos60° = mv.']]),
    tf('Hai mẫu chất rắn kết tinh tinh khiết A và B có cùng khối lượng. Nhiệt dung riêng ở thể rắn của A lớn hơn của B và coi không đổi. Bỏ qua trao đổi nhiệt với môi trường ngoài và công do thay đổi thể tích.', [
      ['Nếu hai mẫu đều ở thể rắn trong suốt quá trình nhận cùng một nhiệt lượng thì độ tăng nhiệt độ của mẫu A nhỏ hơn của mẫu B.', true, 'ΔT = Q/(mc), mẫu A có c lớn hơn nên ΔT nhỏ hơn.'],
      ['Do nhiệt dung riêng của A lớn hơn của B nên nhiệt lượng cần để làm nóng chảy hoàn toàn mẫu A lớn hơn mẫu B, khi ban đầu cả hai ở thể rắn tại nhiệt độ nóng chảy tương ứng.', false, 'Khi đã ở nhiệt độ nóng chảy thì Q = λm, phụ thuộc nhiệt nóng chảy riêng λ chứ không phụ thuộc nhiệt dung riêng.'],
      ['Trong quá trình nóng chảy ở áp suất không đổi, mặc dù nhiệt độ của mẫu chất không tăng nhưng nội năng của mẫu chất vẫn tăng khi nhận nhiệt lượng.', true, 'Nhiệt lượng nhận vào làm tăng thế năng tương tác giữa các phân tử nên nội năng tăng.'],
      ['Nếu hai mẫu có cùng nhiệt độ nhưng nội năng khác nhau thì khi cho chúng tiếp xúc nhiệt, nhiệt sẽ tự truyền từ mẫu có nội năng lớn hơn sang mẫu có nội năng nhỏ hơn.', false, 'Chiều truyền nhiệt do nhiệt độ quyết định. Cùng nhiệt độ thì không có truyền nhiệt.']]),
    tf('Một khí cầu vỏ cứng có thể tích chứa khí 50 m^{3}, khối lượng vỏ 12 kg; bỏ qua thể tích vật liệu vỏ. Lỗ hở phía dưới giúp áp suất khí trong khí cầu luôn bằng áp suất khí quyển. Không khí ở mặt đất có nhiệt độ 27 °C và khối lượng riêng 1,2 kg/m^{3}. Ban đầu khí bên trong cân bằng nhiệt với môi trường. Nung nóng khí đến 127 °C, giữ khí cầu sát mặt đất. Tại 127 °C, khí cầu đứng yên, không chạm đất, được giữ bởi dây neo nhẹ, thẳng đứng, căng và buộc vào một điểm cố định trên mặt đất. Coi không khí là khí lí tưởng; lấy g = 9,8 m/s^{2}.', [
      ['Trong quá trình nung nóng, do thể tích khí cầu không đổi nên khối lượng không khí bên trong khí cầu không đổi.', false, 'Áp suất và thể tích không đổi, nhiệt độ tăng thì khí thoát bớt ra qua lỗ hở, khối lượng khí bên trong giảm.'],
      ['Khi nhiệt độ không khí bên trong khí cầu đạt 127 °C, khối lượng không khí đã thoát ra ngoài là 15 kg.', true, 'Ban đầu m = 1,2 × 50 = 60 kg. Ở 400 K: m = 60 × 300/400 = 45 kg. Đã thoát ra 15 kg.'],
      ['Nhiệt độ tối thiểu của không khí bên trong để khí cầu vừa đủ lơ lửng ngay sát mặt đất khi không có dây neo là 87 °C.', false, 'Vừa đủ lơ lửng khi khối lượng khí trong + 12 = 60 kg, tức khí trong còn 48 kg. T = 300 × 60/48 = 375 K = 102 °C.'],
      ['Khi nhiệt độ không khí bên trong đạt 127 °C, lực căng của dây neo có độ lớn 29,4 N.', true, 'Lực căng = lực đẩy − trọng lượng = (60 − 45 − 12) × 9,8 = 29,4 N.']]),
    tf('Một lượng khí lí tưởng xác định ở trạng thái (1) có nhiệt độ 750 K. Hình vẽ biểu diễn chu trình biến đổi trạng thái của khí trong hệ tọa độ (p, V). Đường (1) → (2) là một nhánh hypebol có phương trình pV = hằng số. Lấy T (K) = t (°C) + 273.', [
      ['Quá trình (1) → (2) là quá trình đẳng áp.', false, 'pV không đổi nên đây là quá trình đẳng nhiệt.'],
      ['Nhiệt độ của khí ở trạng thái (1) bằng 450 °C.', false, 't = 750 − 273 = 477 °C.'],
      ['Thể tích của khí ở trạng thái (2) bằng 6,0 lít.', false, 'p1V1 = p2V2 nên V2 = 5 × 3/2 = 7,5 lít.'],
      ['Nhiệt độ của khí ở trạng thái (3) bằng 27 °C.', true, '(3) → (1) là đẳng tích: T3 = 750 × 2/5 = 300 K = 27 °C.']],
      im('do3-ds4', 'Đồ thị p–V: (1) có V = 3 lít, p = 5; (2) có V = V2, p = 2; (3) có V = 3 lít, p = 2 (p theo 10⁵ Pa)'))
  ]);

  var THO = 'Một người ở vùng đồng bằng (áp suất khí quyển p1 = 1,01 × 10^{5} Pa, nhiệt độ không khí 27 °C) mỗi nhịp thở hít vào 0,50 lít không khí (chứa 21% oxygen theo thể tích) và thở ra 0,50 lít không khí (chứa 16% oxygen theo thể tích). Khi người này leo lên đỉnh núi cao nơi có áp suất khí quyển p2 = 0,65 × 10^{5} Pa, nhiệt độ không khí là 7 °C, thể tích khí lưu thông mỗi nhịp thở vẫn là 0,50 lít và tỉ lệ phần trăm oxygen trong khí hít vào, thở ra không đổi. Coi khí là khí lí tưởng; các thể tích khí đều được quy về áp suất và nhiệt độ môi trường tại mỗi địa điểm.\n';
  E.part('do3', 'short', [
    sh('Một xi lanh nằm ngang chứa một lượng khí helium lí tưởng xác định, được ngăn kín bởi pít-tông có thể chuyển động không ma sát. Người ta cung cấp nhiệt lượng để khí giãn nở chậm ở áp suất không đổi 2,0 × 10^{5} Pa, thể tích tăng từ 2,0 lít đến 5,0 lít. Biết nội năng của khí được xác định bởi công thức U = (3/2)pV. Tính nhiệt lượng mà khối khí nhận được trong quá trình giãn nở theo đơn vị kilôjun (kJ).', 1.5, ' kJ', 0.005,
      'Công khí thực hiện: p·ΔV = 2 × 10^{5} × 3 × 10^{−3} = 600 J.\nΔU = 1,5 × p·ΔV = 900 J.\nQ = 900 + 600 = 1500 J = 1,5 kJ.'),
    sh('Dùng dây đốt điện làm nóng 200 g nước từ 22 °C lên 28 °C trong 6 phút. Hiệu điện thế giữa hai đầu dây đốt là 8 V, cường độ dòng điện qua dây là 2 A, đều không đổi. Cho nhiệt dung riêng của nước là 4200 J/(kg·K). Hiệu suất của quá trình đun nóng (tỉ số giữa nhiệt lượng nước thu vào và điện năng tiêu thụ) bằng bao nhiêu phần trăm? Làm tròn đến hàng phần mười.', 87.5, ' %', 0.05,
      'Nước thu: 0,2 × 4200 × 6 = 5040 J.\nĐiện năng: 8 × 2 × 360 = 5760 J.\nH = 5040/5760 = 87,5%.'),
    sh(THO + 'Tỉ số giữa số mol khí oxygen được hít vào trong mỗi nhịp thở ở đồng bằng và ở đỉnh núi bằng bao nhiêu? (Làm tròn đến hàng phần trăm.)', 1.45, '', 0.005,
      'n = pV/(RT). Cùng thể tích và cùng tỉ lệ oxygen nên tỉ số bằng (p1/T1) : (p2/T2) = (1,01 × 280)/(0,65 × 300) ≈ 1,45.'),
    sh(THO + 'Ở vùng đồng bằng, người này duy trì nhịp thở 15 lần/phút. Khi lên đỉnh núi, để lượng oxygen hấp thụ trong mỗi phút không thấp hơn ở đồng bằng, tần số hô hấp tối thiểu là bao nhiêu lần/phút? (Lấy số nguyên nhỏ nhất thỏa mãn.)', 22, ' lần/phút', 0.001,
      'Mỗi nhịp hấp thụ 21% − 16% = 5% thể tích khí, ở hai nơi như nhau. Vì vậy số mol oxygen hấp thụ mỗi nhịp ở đồng bằng gấp 1,45 lần ở đỉnh núi.\nf ≥ 15 × 1,45 ≈ 21,75, số nguyên nhỏ nhất là 22 lần/phút.'),
    sh('Một tàu ngầm đang lơ lửng ở độ sâu 20 m trong hồ nước ngọt. Để tàu nổi lên, người ta đưa một lượng khí nén từ bình chứa bên trong tàu vào khoang dằn đang chứa đầy nước, đẩy nước ra ngoài. Nếu ở áp suất tuyệt đối 10^{5} Pa và có cùng nhiệt độ như khi ở trong khoang dằn thì lượng khí này sẽ chiếm thể tích 6,0 m^{3}. Coi khí là khí lí tưởng; áp suất khí trong khoang dằn bằng áp suất nước ở độ sâu 20 m. Khoang dằn đủ lớn, khí không thoát ra ngoài tàu và thể tích bao ngoài của tàu không đổi. Cho áp suất khí quyển 10^{5} Pa, khối lượng riêng của nước 1000 kg/m^{3} và g = 10 m/s^{2}. Giữ tàu ở độ sâu trên trong lúc đẩy nước ra. Ngay khi thả tàu, hợp lực của trọng lực và lực đẩy Archimedes tác dụng lên hệ gồm tàu và nước còn trong khoang dằn có độ lớn bao nhiêu kN?', 20, ' kN', 0.05,
      'Áp suất ở độ sâu 20 m: 10^{5} + 1000 × 10 × 20 = 3 × 10^{5} Pa.\nThể tích khí trong khoang dằn: V = 6,0/3 = 2,0 m^{3}, bằng thể tích nước bị đẩy ra.\nLúc đầu tàu lơ lửng nên trọng lực cân bằng lực đẩy. Khí nén vốn ở trong tàu, nên tàu chỉ nhẹ đi đúng phần nước đã ra ngoài: F = 1000 × 2,0 × 10 = 20000 N = 20 kN.'),
    sh('Một lượng khí helium lí tưởng chứa trong xilanh kín có pít-tông, biến đổi chậm từ trạng thái (1) đến trạng thái (2) theo đoạn thẳng trên đồ thị p–V như hình. Kể từ khi bắt đầu biến đổi đến khi khí đạt nhiệt độ cao nhất, khối khí nhận công bằng bao nhiêu kJ? Cho 1 atm = 1,013 × 10^{5} Pa. (Làm tròn đến hàng phần trăm.)', 7.6, ' kJ', 0.005,
      'Đoạn thẳng qua (30; 5) và (10; 15) có p = 20 − V/2 (atm, lít).\nT lớn nhất khi pV = 20V − V²/2 lớn nhất, tức V = 20 lít, p = 10 atm.\nCông khí nhận bằng diện tích hình thang từ V = 30 đến V = 20 lít: (5 + 10)/2 × 10 = 75 atm·lít = 75 × 101,3 = 7597,5 J ≈ 7,60 kJ.',
      im('do3-n6', 'Đồ thị p–V: đoạn thẳng từ (1) V = 30 lít, p = 5 atm đến (2) V = 10 lít, p = 15 atm'))
  ]);

  // Chương của từng câu (1 = Vật lí nhiệt, 2 = Khí lí tưởng), dùng cho mục Làm theo phần
  var CH = { do2: { mcq: '111111222122222222', tf: '1121', short: '122222' }, do3: { mcq: '121211212121111122', tf: '2122', short: '212222' } };
  Object.keys(CH).forEach(function (id) { var p = E.parts(id); Object.keys(CH[id]).forEach(function (k) { p[k].forEach(function (q, i) { q.ch = +CH[id][k].charAt(i); }); }); });
})(window);
