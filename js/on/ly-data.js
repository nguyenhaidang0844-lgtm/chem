/* Câu tự kiểm tra của trang ôn nhanh Vật lý 12 (vat-ly-on-nhanh.html). Câu tự soạn; tools/test-on-nhanh.js tính lại từng đáp số.
   Mỗi khóa ứng với một ô data-quiz trong trang. mcq: correct = vị trí phương án đúng (0–3); tf: a = đúng/sai; short: answer, tol.
   Viết 10^{5}, m^{3}; chữ liền số (T1, V2) tự thành chỉ số dưới. */
window.ONNHANH = {
  c1: [
    { type: 'mcq', text: 'Nước đang sôi ở áp suất không đổi. Xét hệ gồm nước và hơi nước. Nếu tiếp tục đun thì', options: ['nhiệt độ tăng, nội năng của hệ tăng.', 'nhiệt độ không đổi, nội năng của hệ tăng.', 'nhiệt độ và nội năng của hệ đều không đổi.', 'nhiệt độ không đổi, nội năng của hệ giảm.'], correct: 1,
      explain: 'Đang sôi thì nhiệt độ không đổi. Nhiệt nhận vào dùng để tách các phân tử ra xa nhau, thế năng phân tử tăng nên nội năng tăng.' },
    { type: 'mcq', text: 'Một vật nóng lên từ 27 °C đến 57 °C. Tính theo thang Kelvin, nhiệt độ của vật tăng thêm', options: ['303 K.', '330 K.', '30 K.', '57 K.'], correct: 2,
      explain: 'Độ chênh nhiệt độ ở hai thang bằng nhau: 57 − 27 = 30 °C, tức là 30 K. Chỉ cộng 273 khi đổi một giá trị nhiệt độ.' },
    { type: 'mcq', text: 'Phát biểu nào sau đây đúng với chất lỏng?', options: ['Có thể tích riêng, hình dạng theo phần bình chứa, rất khó nén.', 'Có thể tích riêng và hình dạng riêng.', 'Không có thể tích riêng, dễ nén.', 'Các phân tử dao động quanh vị trí cân bằng cố định.'], correct: 0,
      explain: 'Phân tử chất lỏng ở gần nhau nên thể tích xác định và khó nén, nhưng vị trí cân bằng dịch chuyển được nên chất lỏng chảy và có hình dạng theo bình chứa.' }
  ],
  c2: [
    { type: 'mcq', text: 'Khí trong xi lanh nhận nhiệt rồi giãn nở, đẩy pít-tông đi lên. Dấu của A và Q trong hệ thức ΔU = A + Q là', options: ['A > 0, Q > 0.', 'A > 0, Q < 0.', 'A < 0, Q < 0.', 'A < 0, Q > 0.'], correct: 3,
      explain: 'Khí nhận nhiệt nên Q > 0. Khí giãn nở, thực hiện công lên pít-tông nên công khí nhận A < 0.' },
    { type: 'short', text: 'Một lượng khí giãn nở ở áp suất không đổi 1,5·10^{5} Pa, thể tích tăng từ 2 lít lên 6 lít, nội năng tăng 900 J. Khí đã nhận nhiệt lượng bao nhiêu jun?', answer: 1500, unit: ' J', tol: 0.5,
      explain: 'A = −pΔV = −1,5·10^{5} · 4·10^{-3} = −600 J.\nQ = ΔU − A = 900 + 600 = 1500 J.' }
  ],
  c3: [
    { type: 'short', text: 'Dùng dây đốt công suất 60 W đun 0,25 kg nước trong 7 phút, nước nóng từ 22 °C lên 46 °C. Bỏ qua hao phí. Nhiệt dung riêng của nước đo được là bao nhiêu J/(kg·K)?', answer: 4200, unit: ' J/(kg·K)', tol: 0.5,
      explain: 'Q = Pt = 60 · 420 = 25 200 J.\nc = Q/(mΔT) = 25 200/(0,25 · 24) = 4200 J/(kg·K).' },
    { type: 'mcq', text: 'Đo nhiệt dung riêng của nước bằng dây đốt nhưng khi tính lại bỏ qua phần nhiệt làm nóng bình và thoát ra ngoài. Giá trị c tính được', options: ['nhỏ hơn giá trị thật.', 'đúng bằng giá trị thật.', 'lớn hơn giá trị thật.', 'bằng một nửa giá trị thật.'], correct: 2,
      explain: 'Ta coi toàn bộ Pt là nhiệt nước nhận, lớn hơn phần nước thật sự nhận, nên c = Pt/(mΔT) lớn hơn giá trị thật.' },
    { type: 'tf', text: 'Đun cùng một lượng nước từ 25 °C lên 45 °C hai lần: lần 1 dùng công suất P, lần 2 dùng công suất 2P. Công suất hao phí ra môi trường ở cả hai lần đều bằng P0 (P0 > 0 và nhỏ hơn P).', items: [
      { t: 'Nhiệt lượng nước nhận được trong hai lần bằng nhau.', a: true, explain: 'Cùng khối lượng, cùng độ tăng nhiệt độ nên mcΔT như nhau.' },
      { t: 'Thời gian đun lần 2 đúng bằng một nửa lần 1.', a: false, explain: '(P − P0)t1 = (2P − P0)t2 nên t1/t2 = (2P − P0)/(P − P0) > 2: lần 2 ngắn hơn một nửa.' },
      { t: 'Nhiệt lượng thoát ra môi trường ở lần 2 ít hơn lần 1.', a: true, explain: 'Nhiệt thoát ra bằng P0·t, lần 2 đun nhanh hơn nên thoát ra ít hơn.' },
      { t: 'Khuấy đều giúp số chỉ nhiệt kế đại diện cho nhiệt độ của cả khối nước.', a: true, explain: 'Không khuấy thì nước gần dây đốt nóng hơn chỗ khác, nhiệt kế chỉ đo được nơi nó đặt.' } ] }
  ],
  c4: [
    { type: 'short', text: 'Cần bao nhiêu kJ để 200 g nước đá ở 0 °C tan hết rồi nóng lên 50 °C? Cho λ = 3,34·10^{5} J/kg, c = 4200 J/(kg·K). (Làm tròn đến hàng phần mười.)', answer: 108.8, unit: ' kJ', tol: 0.051,
      explain: 'Tan hết: λm = 3,34·10^{5} · 0,2 = 66 800 J.\nNóng lên: mcΔT = 0,2 · 4200 · 50 = 42 000 J.\nTổng 108 800 J = 108,8 kJ.' },
    { type: 'mcq', text: 'Đồ thị nhiệt độ theo nhiệt lượng khi đun nước đá có một đoạn nằm ngang ở 0 °C. Trên đoạn này', options: ['nước đá không nhận nhiệt.', 'nước đá đang tan, nhiệt nhận vào dùng để phá vỡ liên kết giữa các phân tử.', 'nước đang nóng dần lên.', 'nước đang sôi.'], correct: 1,
      explain: 'Đoạn nằm ngang là đang chuyển thể: vẫn nhận nhiệt mà nhiệt độ không tăng. Ở 0 °C là nước đá đang tan.' },
    { type: 'short', text: 'Thả 150 g nước đá ở 0 °C vào 300 g nước ở 30 °C. Bỏ qua nhiệt trao đổi với bình và môi trường. Cho λ = 3,34·10^{5} J/kg, c = 4200 J/(kg·K). Nhiệt độ khi cân bằng là bao nhiêu °C?', answer: 0, unit: ' °C', tol: 0.05,
      explain: 'Để đá tan hết cần λm = 3,34·10^{5} · 0,15 = 50 100 J.\nNước nguội về 0 °C chỉ tỏa 0,3 · 4200 · 30 = 37 800 J, không đủ.\nĐá chỉ tan một phần nên nhiệt độ cân bằng là 0 °C.' }
  ],
  c5: [
    { type: 'mcq', text: 'Đại lượng nào sau đây không phải là thông số trạng thái của một lượng khí xác định?', options: ['Áp suất.', 'Thể tích.', 'Nhiệt độ tuyệt đối.', 'Khối lượng.'], correct: 3,
      explain: 'Ba thông số trạng thái là p, V, T. Khối lượng cho biết lượng khí, không mô tả trạng thái.' },
    { type: 'mcq', text: 'Trên hệ trục V–T, đường đẳng áp của một lượng khí lí tưởng là', options: ['một nhánh hypebol.', 'đường thẳng vuông góc với trục T.', 'đường thẳng kéo dài đi qua gốc tọa độ.', 'đường thẳng vuông góc với trục V.'], correct: 2,
      explain: 'p không đổi thì V tỉ lệ thuận với T (kelvin) nên đồ thị V–T là đường thẳng kéo dài qua gốc tọa độ.' },
    { type: 'short', text: 'Xi lanh thẳng đứng chứa 800 cm^{3} khí dưới một pít-tông rất nhẹ, tiết diện 40 cm^{2}. Đặt từ từ một vật 10 kg lên pít-tông. Nhiệt độ không đổi, bỏ qua ma sát, áp suất khí quyển 10^{5} Pa, g = 10 m/s^{2}. Khi cân bằng, thể tích khí là bao nhiêu cm^{3}?', answer: 640, unit: ' cm<sup>3</sup>', tol: 0.5,
      explain: 'p2 = p0 + mg/S = 10^{5} + 100/(40·10^{-4}) = 1,25·10^{5} Pa.\nV2 = p1V1/p2 = 10^{5} · 800/(1,25·10^{5}) = 640 cm^{3}.' }
  ],
  c6: [
    { type: 'mcq', text: 'Một lượng khí lí tưởng có áp suất tăng gấp 2 và nhiệt độ tuyệt đối tăng gấp 3. Thể tích của khí', options: ['tăng 6 lần.', 'tăng 1,5 lần.', 'giảm 1,5 lần.', 'tăng 5 lần.'], correct: 1,
      explain: 'V2/V1 = (T2/T1)/(p2/p1) = 3/2 = 1,5.' },
    { type: 'short', text: 'Một lượng khí ở 27 °C bị nén đến khi thể tích còn 1/4 và áp suất tăng gấp 6. Nhiệt độ cuối là bao nhiêu °C?', answer: 177, unit: ' °C', tol: 0.5,
      explain: 'T2 = T1 · (p2/p1) · (V2/V1) = 300 · 6 · 1/4 = 450 K.\nĐổi ra độ C: 450 − 273 = 177 °C.' },
    { type: 'short', text: 'Bình 8,31 lít chứa khí oxygen (M = 32 g/mol) ở 27 °C, áp suất 1,5·10^{5} Pa. Lấy R = 8,31 J/(mol·K). Khối lượng khí trong bình là bao nhiêu gam?', answer: 16, unit: ' g', tol: 0.05,
      explain: 'n = pV/(RT) = 1,5·10^{5} · 8,31·10^{-3}/(8,31 · 300) = 0,5 mol.\nm = nM = 0,5 · 32 = 16 g.' }
  ],
  c7: [
    { type: 'mcq', text: 'Nhiệt độ tuyệt đối của một lượng khí tăng gấp 4 thì tốc độ căn quân phương của phân tử', options: ['tăng 2 lần.', 'tăng 4 lần.', 'tăng 16 lần.', 'không đổi.'], correct: 0,
      explain: 'Tốc độ căn quân phương tỉ lệ với √T, mà √4 = 2. Động năng trung bình thì tăng 4 lần.' },
    { type: 'mcq', text: 'Khí heli (M = 4 g/mol) và khí oxygen (M = 32 g/mol) ở cùng nhiệt độ. Phát biểu nào đúng?', options: ['Động năng tịnh tiến trung bình của phân tử heli nhỏ hơn.', 'Tốc độ căn quân phương của hai khí bằng nhau.', 'Phân tử oxygen chuyển động nhanh hơn.', 'Động năng tịnh tiến trung bình bằng nhau, phân tử heli chuyển động nhanh hơn.'], correct: 3,
      explain: 'Động năng tịnh tiến trung bình chỉ phụ thuộc nhiệt độ nên bằng nhau. Heli nhẹ hơn nên tốc độ lớn hơn.' },
    { type: 'short', text: 'Động năng tịnh tiến trung bình của phân tử khí ở 127 °C bằng bao nhiêu eV? Cho k = 1,38·10^{-23} J/K, 1 eV = 1,6·10^{-19} J. (Làm tròn đến hàng phần nghìn.)', answer: 0.052, unit: ' eV', tol: 0.0005,
      explain: 'T = 127 + 273 = 400 K.\nĐộng năng = 1,5 · 1,38·10^{-23} · 400 = 8,28·10^{-21} J.\nChia cho 1,6·10^{-19} được 0,05175, làm tròn 0,052 eV.' }
  ]
};
