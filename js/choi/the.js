/* Thẻ nhớ cho hai trò Ghép đôi và Dòng thời gian, soạn thêm từ nội dung đang có trên trang (mốc cần nhớ, công thức, số liệu đề cương).
   cap:   [{ ten, ds: [[trái, phải], …] }]  mỗi lượt chơi lấy một bộ; trong một bộ, vế phải không được trùng nhau
   thang: [{ ten, tu, den, hoi, ds: [[tên, giá trị để so, chữ hiện ra], …] }]  xếp từ nhỏ tới lớn; giá trị không được trùng nhau
          nam: true nếu trò Phá két được hỏi "năm nào"
   Công thức viết như phần đề: x_{1}, 10^{5}. Kiểm thử: node tools/test-choi.js */
(function (g) {
  'use strict';
  function n(y, m, d) { return y * 10000 + (m || 0) * 100 + (d || 0); }

  var SU_CAP = [
    { ten: 'Liên hợp quốc và thế giới sau 1945', ds: [['Hội nghị Ianta', 'Tháng 2/1945'], ['Hiến chương Liên hợp quốc có hiệu lực', '24/10/1945'], ['Việt Nam gia nhập Liên hợp quốc', '20/9/1977'], ['Hội nghị Xan Phran-xi-xcô thông qua Hiến chương', 'Tháng 4 – 6/1945'], ['Số thứ tự thành viên của Việt Nam', '149']] },
    { ten: 'ASEAN', ds: [['ASEAN thành lập tại Băng Cốc', '8/8/1967'], ['Bru-nây gia nhập', '1984'], ['Việt Nam gia nhập', '28/7/1995'], ['Lào, Mi-an-ma gia nhập', '1997'], ['Cam-pu-chia gia nhập', '1999'], ['Cộng đồng ASEAN ra đời', '2015']] },
    { ten: 'Cách mạng tháng Tám 1945', ds: [['Bắc Giang, Hải Dương, Hà Tĩnh, Quảng Nam giành chính quyền', '18/8'], ['Hà Nội giành chính quyền', '19/8'], ['Huế giành chính quyền', '23/8'], ['Sài Gòn giành chính quyền', '25/8'], ['Đồng Nai Thượng, Hà Tiên giành chính quyền', '28/8'], ['Vua Bảo Đại thoái vị', '30/8'], ['Tuyên ngôn Độc lập', '2/9']] },
    { ten: 'Kháng chiến chống Pháp', ds: [['Toàn quốc kháng chiến', '19/12/1946'], ['Chiến dịch Việt Bắc thu – đông', '1947'], ['Chiến dịch Biên giới thu – đông', '1950'], ['Thành lập Mặt trận Liên Việt', 'Tháng 3/1951'], ['Chiến thắng Điện Biên Phủ', '7/5/1954'], ['Hiệp định Giơ-ne-vơ', '21/7/1954']] },
    { ten: 'Kháng chiến chống Mỹ và Đổi mới', ds: [['Nghị quyết 15', 'Tháng 1/1959'], ['Phong trào Đồng khởi', '1959 – 1960'], ['Tổng tiến công và nổi dậy Tết Mậu Thân', '1968'], ['Hiệp định Pa-ri', '27/1/1973'], ['Giải phóng miền Nam', '30/4/1975'], ['Đại hội VI mở đầu Đổi mới', 'Tháng 12/1986']] }];
  var SU_THANG = [{ ten: 'Dòng thời gian', tu: 'Sớm hơn', den: 'Muộn hơn', hoi: 'Sự kiện này nằm ở đâu?', nam: true, ds: [
    ['Hội nghị Ianta', n(1945, 2), '2/1945'], ['Hà Nội giành chính quyền', n(1945, 8, 19), '19/8/1945'], ['Huế giành chính quyền', n(1945, 8, 23), '23/8/1945'], ['Sài Gòn giành chính quyền', n(1945, 8, 25), '25/8/1945'], ['Vua Bảo Đại thoái vị', n(1945, 8, 30), '30/8/1945'],
    ['Tuyên ngôn Độc lập', n(1945, 9, 2), '2/9/1945'], ['Hiến chương Liên hợp quốc có hiệu lực', n(1945, 10, 24), '24/10/1945'], ['Toàn quốc kháng chiến', n(1946, 12, 19), '19/12/1946'], ['Chiến dịch Việt Bắc thu – đông', n(1947, 10), '1947'], ['Chiến dịch Biên giới thu – đông', n(1950, 9), '1950'],
    ['Thành lập Mặt trận Liên Việt', n(1951, 3), '3/1951'], ['Chiến thắng Điện Biên Phủ', n(1954, 5, 7), '7/5/1954'], ['Hiệp định Giơ-ne-vơ', n(1954, 7, 21), '21/7/1954'], ['Nghị quyết 15', n(1959, 1), '1/1959'], ['ASEAN thành lập', n(1967, 8, 8), '8/8/1967'],
    ['Tết Mậu Thân', n(1968, 1), '1968'], ['“Điện Biên Phủ trên không”', n(1972, 12), '12/1972'], ['Hiệp định Pa-ri', n(1973, 1, 27), '27/1/1973'], ['Giải phóng miền Nam', n(1975, 4, 30), '30/4/1975'], ['Việt Nam gia nhập Liên hợp quốc', n(1977, 9, 20), '20/9/1977'],
    ['Bru-nây gia nhập ASEAN', n(1984, 1), '1984'], ['Đại hội VI mở đầu Đổi mới', n(1986, 12), '12/1986'], ['Việt Nam gia nhập ASEAN', n(1995, 7, 28), '28/7/1995'], ['Lào, Mi-an-ma gia nhập ASEAN', n(1997, 7), '1997'], ['Cam-pu-chia gia nhập ASEAN', n(1999, 4), '1999'], ['Cộng đồng ASEAN ra đời', n(2015, 12), '2015']] }];

  g.THE = {
    // Bộ ghép của Hóa lấy từ mẹo trong js/hoa/bai-*.js (Săn quái), khỏi chép lại
    hoa: { thang: [{ ten: 'Thế điện cực chuẩn', tu: 'Âm hơn', den: 'Dương hơn', hoi: 'Cặp này có thế điện cực chuẩn ở đâu?', ds: [
      ['K^{+}/K', -2.93, '–2,93 V'], ['Na^{+}/Na', -2.71, '–2,71 V'], ['Mg^{2+}/Mg', -2.36, '–2,36 V'], ['Al^{3+}/Al', -1.68, '–1,68 V'], ['Zn^{2+}/Zn', -0.76, '–0,76 V'], ['Fe^{2+}/Fe', -0.44, '–0,44 V'], ['Ni^{2+}/Ni', -0.26, '–0,26 V'],
      ['Sn^{2+}/Sn', -0.14, '–0,14 V'], ['Pb^{2+}/Pb', -0.13, '–0,13 V'], ['2H^{+}/H2', 0, '0 V'], ['Cu^{2+}/Cu', 0.34, '+0,34 V'], ['Fe^{3+}/Fe^{2+}', 0.77, '+0,77 V'], ['Ag^{+}/Ag', 0.8, '+0,80 V']] }] },
    ly: {
      cap: [
        { ten: 'Đại lượng và đơn vị', ds: [['Nhiệt dung riêng', 'J/(kg·K)'], ['Nhiệt nóng chảy riêng', 'J/kg'], ['Áp suất', 'Pa'], ['Nhiệt lượng', 'J'], ['Nhiệt độ tuyệt đối', 'K'], ['Lượng chất', 'mol']] },
        { ten: 'Công thức dùng khi nào', ds: [['Q = mcΔT', 'Vật nóng lên hoặc nguội đi, chưa đổi thể'], ['Q = λm', 'Chất rắn nóng chảy ở nhiệt độ nóng chảy'], ['Q = Lm', 'Chất lỏng hóa hơi ở nhiệt độ sôi'], ['ΔU = A + Q', 'Nội năng thay đổi do nhận công và nhiệt'], ['pV = nRT', 'Biết số mol khí']] },
        { ten: 'Ba quá trình của khí', ds: [['Đẳng nhiệt', 'pV không đổi'], ['Đẳng áp', 'V/T không đổi'], ['Đẳng tích', 'p/T không đổi'], ['Lượng khí xác định, cả ba thông số đổi', 'pV/T không đổi']] },
        { ten: 'Chuyển thể', ds: [['Rắn sang lỏng', 'Nóng chảy'], ['Lỏng sang rắn', 'Đông đặc'], ['Lỏng sang khí', 'Hóa hơi'], ['Khí sang lỏng', 'Ngưng tụ'], ['Rắn sang khí', 'Thăng hoa'], ['Khí sang rắn', 'Ngưng kết']] },
        { ten: 'Dấu trong ΔU = A + Q', ds: [['Khí bị nén, nhận công', 'A > 0'], ['Khí giãn nở, thực hiện công', 'A < 0'], ['Khí nhận nhiệt', 'Q > 0'], ['Khí tỏa nhiệt', 'Q < 0']] },
        { ten: 'Các con số hay dùng', ds: [['Hằng số khí R', '8,31 J/(mol·K)'], ['Hằng số Boltzmann k', '1,38·10^{-23} J/K'], ['Số Avogadro', '6,02·10^{23} mol^{-1}'], ['0 °C', '273 K'], ['1 atm', '1,013·10^{5} Pa']] }],
      thang: [
        { ten: 'Nhiệt độ', tu: 'Lạnh hơn', den: 'Nóng hơn', hoi: 'Đổi ra K rồi đặt vào đâu?', ds: [['–200 °C', 73, '73 K'], ['100 K', 100, '–173 °C'], ['200 K', 200, '–73 °C'], ['–50 °C', 223, '223 K'], ['250 K', 250, '–23 °C'], ['0 °C', 273, '273 K'], ['27 °C', 300, '300 K'], ['310 K', 310, '37 °C'], ['57 °C', 330, '330 K'], ['350 K', 350, '77 °C'], ['100 °C', 373, '373 K'], ['400 K', 400, '127 °C'], ['227 °C', 500, '500 K'], ['600 K', 600, '327 °C']] },
        { ten: 'Áp suất', tu: 'Nhỏ hơn', den: 'Lớn hơn', hoi: 'Đổi ra Pa rồi đặt vào đâu?', ds: [['2·10^{4} Pa', 0.2, '0,2·10^{5} Pa'], ['50 kPa', 0.5, '0,5·10^{5} Pa'], ['0,08 MPa', 0.8, '0,8·10^{5} Pa'], ['1 atm', 1.013, '1,013·10^{5} Pa'], ['1,2·10^{5} Pa', 1.2, '1,2·10^{5} Pa'], ['150 kPa', 1.5, '1,5·10^{5} Pa'], ['2 atm', 2.026, '2,026·10^{5} Pa'], ['0,25 MPa', 2.5, '2,5·10^{5} Pa'], ['3·10^{5} Pa', 3, '3·10^{5} Pa'], ['5 atm', 5.065, '5,065·10^{5} Pa'], ['1 MPa', 10, '10·10^{5} Pa']] }]
    },
    sinh: {
      cap: [
        { ten: 'Enzyme và việc nó làm', ds: [['Helicase', 'Tách hai mạch DNA'], ['Primase', 'Tổng hợp đoạn mồi RNA'], ['DNA polymerase', 'Kéo dài mạch DNA mới'], ['Ligase', 'Nối các đoạn Okazaki'], ['RNA polymerase', 'Tổng hợp RNA từ khuôn DNA'], ['Enzyme phiên mã ngược', 'Tổng hợp DNA từ khuôn RNA']] },
        { ten: 'Quá trình và sản phẩm', ds: [['Tái bản', 'Hai phân tử DNA'], ['Phiên mã', 'Phân tử RNA'], ['Dịch mã', 'Chuỗi polypeptide'], ['Phiên mã ngược', 'cDNA']] },
        { ten: 'Mã di truyền', ds: [['Tính đặc hiệu', 'Một bộ ba chỉ mã hóa một loại amino acid'], ['Tính thoái hóa', 'Nhiều bộ ba cùng mã hóa một amino acid'], ['Tính phổ biến', 'Hầu hết sinh vật dùng chung một bộ mã'], ['Codon mở đầu', '5’AUG3’'], ['Codon kết thúc', 'UAA, UAG, UGA']] },
        { ten: 'Operon lac', ds: [['Gene lacI', 'Mã hóa protein điều hòa'], ['Vùng O', 'Nơi protein điều hòa bám vào'], ['Vùng P', 'Nơi RNA polymerase bám vào'], ['lacZ, lacY, lacA', 'Mã hóa các protein giúp dùng lactose'], ['Lactose (allolactose)', 'Làm protein điều hòa không bám được vùng O']] },
        { ten: 'Đột biến điểm', ds: [['Mất hoặc thêm một cặp nucleotide', 'Dịch khung đọc'], ['Đột biến đồng nghĩa', 'Amino acid không đổi'], ['Đột biến sai nghĩa', 'Đổi một amino acid'], ['Đột biến vô nghĩa', 'Xuất hiện codon kết thúc sớm']] },
        { ten: 'Phép lai và tỉ lệ kiểu hình', ds: [['Aa × Aa, trội hoàn toàn', '3 : 1'], ['Aa × aa', '1 : 1'], ['Aa × Aa, trội không hoàn toàn', '1 : 2 : 1'], ['AaBb × AaBb, phân li độc lập', '9 : 3 : 3 : 1'], ['AaBb × aabb, phân li độc lập', '1 : 1 : 1 : 1']] }],
      thang: [
        { ten: 'Số nhiễm sắc thể 2n', tu: 'Ít hơn', den: 'Nhiều hơn', hoi: 'Loài này có bao nhiêu nhiễm sắc thể?', ds: [['Ruồi giấm', 8, '2n = 8'], ['Đậu Hà Lan', 14, '2n = 14'], ['Ngô', 20, '2n = 20'], ['Lúa', 24, '2n = 24'], ['Mèo', 38, '2n = 38'], ['Người', 46, '2n = 46'], ['Tinh tinh', 48, '2n = 48'], ['Bò', 60, '2n = 60'], ['Ngựa', 64, '2n = 64'], ['Gà', 78, '2n = 78']] },
        { ten: 'Các mức cuộn xoắn', tu: 'Mảnh hơn', den: 'To hơn', hoi: 'Đường kính của mức này nằm ở đâu?', ds: [['Phân tử DNA', 2, '2 nm'], ['Chuỗi nucleosome', 10, '10 nm'], ['Sợi nhiễm sắc', 30, '30 nm'], ['Vùng xếp cuộn', 300, '300 nm'], ['Chromatid', 700, '700 nm'], ['Nhiễm sắc thể kép ở kì giữa', 1400, '1.400 nm']] }]
    },
    su: { cap: SU_CAP, thang: SU_THANG },
    qa: { cap: SU_CAP, thang: SU_THANG },
    dia: {
      cap: [
        { ten: 'Số liệu nước ta năm 2024', ds: [['Số dân', '101,3 triệu người'], ['Tỉ lệ dân thành thị', '38,5%'], ['Lực lượng lao động', '52,9 triệu người'], ['Lao động đã qua đào tạo', '28,4%'], ['Thủy sản nuôi trồng', '5,82 triệu tấn'], ['Thủy sản khai thác', '3,84 triệu tấn']] },
        { ten: 'Chọn biểu đồ', ds: [['Cơ cấu trong ít năm', 'Biểu đồ tròn'], ['Cơ cấu từ 4 năm trở lên', 'Biểu đồ miền'], ['Hai đại lượng khác đơn vị', 'Biểu đồ kết hợp'], ['Tốc độ tăng trưởng của nhiều đối tượng', 'Biểu đồ đường']] },
        { ten: 'Công thức tính', ds: [['Tỉ trọng', 'phần : tổng × 100'], ['Tốc độ tăng trưởng', 'năm sau : năm gốc × 100'], ['Tỉ số giới tính', 'nam : nữ × 100'], ['Gia tăng tự nhiên (%)', '(sinh – tử) : 10'], ['Độ che phủ rừng', 'rừng : diện tích tự nhiên × 100'], ['Bình quân đầu người', 'tổng : số dân']] },
        { ten: 'Vùng biển, đảo', ds: [['1 hải lí', '1,852 km'], ['Lãnh hải', 'rộng 12 hải lí'], ['Lãnh hải hợp với vùng đặc quyền kinh tế', 'rộng 200 hải lí'], ['Quần đảo Trường Sa', 'tỉnh Khánh Hòa'], ['Quần đảo Hoàng Sa', 'thành phố Đà Nẵng']] },
        { ten: 'Vùng nào, biện pháp nào', ds: [['Chống xói mòn ở đồi núi', 'Ruộng bậc thang, hố vảy cá'], ['Hạn, mặn ở đồng bằng ven biển', 'Làm thủy lợi'], ['Biến đổi khí hậu ở ven biển', 'Trồng rừng ngập mặn'], ['Ranh giới khí hậu Bắc – Nam', 'Dãy Bạch Mã']] }],
      thang: [{ ten: 'Từ Nam ra Bắc', tu: 'Về phía nam', den: 'Về phía bắc', hoi: 'Nơi này nằm ở đâu trên bản đồ?', ds: [['Cà Mau', 9.18, '9°11’B'], ['Cần Thơ', 10.03, '10°02’B'], ['Vũng Tàu', 10.35, '10°21’B'], ['TP. Hồ Chí Minh', 10.78, '10°47’B'], ['Đà Lạt', 11.94, '11°56’B'], ['Nha Trang', 12.24, '12°14’B'], ['Quy Nhơn', 13.77, '13°46’B'], ['Quảng Ngãi', 15.12, '15°07’B'], ['Đà Nẵng', 16.07, '16°04’B'], ['Huế', 16.46, '16°28’B'], ['Đồng Hới', 17.47, '17°28’B'], ['Vinh', 18.68, '18°41’B'], ['Thanh Hóa', 19.81, '19°48’B'], ['Hà Nội', 21.03, '21°02’B'], ['Lũng Cú', 23.36, '23°22’B']] }]
    },
    gdqp: {
      cap: [
        { ten: 'Phong trào, lực lượng', ds: [['Ba sẵn sàng', 'Thanh niên miền Bắc, 8/1964'], ['Ba đảm đang', 'Phụ nữ miền Bắc, 3/1965'], ['Đội quân tóc dài', 'Phụ nữ Bến Tre, Đồng khởi 1960']] },
        { ten: 'Mốc cần nhớ', ds: [['Ngày truyền thống LLVT TP. Hồ Chí Minh', '4/9/1945'], ['Ngày truyền thống LLVT Bà Rịa – Vũng Tàu', '9/3/1946'], ['Chị Võ Thị Sáu hi sinh ở Côn Đảo', '23/1/1952'], ['Chiến dịch Bình Giã mở màn', '2/12/1964'], ['Mẹ Thứ được phong Mẹ Việt Nam Anh hùng', '1994']] },
        { ten: 'Khái niệm và cụm từ khóa', ds: [['Diễn biến hòa bình', 'Biện pháp phi quân sự, từ bên trong'], ['Bạo loạn lật đổ', 'Bạo lực, có tổ chức'], ['Quan hệ giữa hai chiến lược trên', 'Diễn biến hòa bình đi trước, tạo điều kiện'], ['Chiến lược bị Bình Giã góp phần làm phá sản', 'Chiến tranh đặc biệt']] }],
      thang: [{ ten: 'Dòng thời gian', tu: 'Sớm hơn', den: 'Muộn hơn', hoi: 'Sự kiện này nằm ở đâu?', nam: true, ds: [['Ngày truyền thống LLVT TP. Hồ Chí Minh', n(1945, 9, 4), '4/9/1945'], ['Ngày truyền thống LLVT Bà Rịa – Vũng Tàu', n(1946, 3, 9), '9/3/1946'], ['Chị Võ Thị Sáu hi sinh', n(1952, 1, 23), '23/1/1952'], ['Đội quân tóc dài ra đời', n(1960, 1), '1960'], ['Phong trào Ba sẵn sàng', n(1964, 8), '8/1964'], ['Chiến dịch Bình Giã mở màn', n(1964, 12, 2), '2/12/1964'], ['Phong trào Ba đảm đang', n(1965, 3), '3/1965'], ['Truy tặng Anh hùng LLVT cho chị Võ Thị Sáu', n(1993), '1993'], ['Phong tặng Mẹ Việt Nam Anh hùng cho Mẹ Thứ', n(1994), '1994'], ['Mẹ Thứ qua đời', n(2010), '2010']] }]
    },
    anh: { cap: (g.TU_ANH || []).map(function (u, i) { return { ten: 'Unit ' + (i + 1), ds: u, bai: 'u' + (i + 1) }; }) }
  };
})(window);
