/* Danh mục 6 sách Công nghệ 10–12 (bám khung bài sách Kết nối tri thức, CT GDPT 2018).
   Đây là nguồn duy nhất cho tên sách/chương/bài; file chương trong js/cn/data/ phải khớp từng tên.
   toc: verified = mục lục đã đọc nguyên văn · summary = từ bản tóm tắt tự động, đối chiếu lại khi viết · partial = chưa đủ.
   Bài no = 0 là bài "Tổng ôn" cuối sách. */
(function (g) {
  'use strict';
  var BOOKS = [
    {
      id: 'cn10-tk', track: 'ind', grade: 10, short: 'Thiết kế và Công nghệ', title: 'Công nghệ 10 · Thiết kế và Công nghệ', toc: 'verified',
      desc: 'Đại cương về công nghệ, vẽ kĩ thuật (hình chiếu, hình cắt, trục đo, phối cảnh, ren, bản vẽ cơ khí và xây dựng) và quy trình thiết kế kĩ thuật.',
      chapters: [
        { ch: 1, title: 'Đại cương về công nghệ', lessons: [[1, 'Công nghệ và đời sống'], [2, 'Hệ thống kĩ thuật'], [3, 'Công nghệ phổ biến'], [4, 'Một số công nghệ mới'], [5, 'Đánh giá công nghệ'], [6, 'Cách mạng công nghiệp'], [7, 'Ngành nghề kĩ thuật, công nghệ']] },
        { ch: 2, title: 'Vẽ kĩ thuật', lessons: [[8, 'Bản vẽ kĩ thuật và tiêu chuẩn trình bày bản vẽ kĩ thuật'], [9, 'Hình chiếu vuông góc'], [10, 'Hình cắt và mặt cắt'], [11, 'Hình chiếu trục đo'], [12, 'Hình chiếu phối cảnh'], [13, 'Biểu diễn quy ước ren'], [14, 'Bản vẽ cơ khí'], [15, 'Bản vẽ xây dựng'], [16, 'Vẽ kĩ thuật với sự trợ giúp của máy tính']] },
        { ch: 3, title: 'Thiết kế kĩ thuật', lessons: [[17, 'Khái quát về thiết kế kĩ thuật'], [18, 'Quy trình thiết kế kĩ thuật'], [19, 'Những yếu tố ảnh hưởng đến thiết kế kĩ thuật'], [20, 'Nguyên tắc thiết kế kĩ thuật'], [21, 'Phương pháp, phương tiện hỗ trợ thiết kế kĩ thuật'], [0, 'Tổng ôn Công nghệ 10 · Thiết kế và Công nghệ']] }
      ]
    },
    {
      id: 'cn11-ck', track: 'ind', grade: 11, short: 'Cơ khí', title: 'Công nghệ 11 · Công nghệ cơ khí', toc: 'verified',
      note: 'Mục lục khớp ở loigiaihay và vietjack; Bài 10 là bài dự án (chỉ thấy tên ở nguồn giáo án).',
      desc: 'Cơ khí chế tạo (vật liệu, các phương pháp gia công, sản xuất và tự động hóa) và cơ khí động lực (động cơ đốt trong, ô tô).',
      chapters: [
        { ch: 1, title: 'Giới thiệu chung về cơ khí chế tạo', lessons: [[1, 'Khái quát về cơ khí chế tạo'], [2, 'Ngành nghề trong lĩnh vực cơ khí chế tạo']] },
        { ch: 2, title: 'Vật liệu cơ khí', lessons: [[3, 'Tổng quan về vật liệu cơ khí'], [4, 'Vật liệu kim loại và hợp kim'], [5, 'Vật liệu phi kim loại'], [6, 'Vật liệu mới']] },
        { ch: 3, title: 'Các phương pháp gia công cơ khí', lessons: [[7, 'Khái quát về gia công cơ khí'], [8, 'Một số phương pháp gia công cơ khí'], [9, 'Quy trình công nghệ gia công chi tiết'], [10, 'Dự án: Chế tạo sản phẩm bằng phương pháp gia công cắt gọt']] },
        { ch: 4, title: 'Sản xuất cơ khí', lessons: [[11, 'Quá trình sản xuất cơ khí'], [12, 'Dây chuyền sản xuất tự động với sự tham gia của robot'], [13, 'Tự động hóa quá trình sản xuất dưới tác động của cách mạng công nghiệp lần thứ 4'], [14, 'An toàn lao động và bảo vệ môi trường trong sản xuất cơ khí']] },
        { ch: 5, title: 'Giới thiệu chung về cơ khí động lực', lessons: [[15, 'Khái quát về cơ khí động lực'], [16, 'Ngành nghề trong lĩnh vực cơ khí động lực']] },
        { ch: 6, title: 'Động cơ đốt trong', lessons: [[17, 'Đại cương về động cơ đốt trong'], [18, 'Nguyên lí làm việc của động cơ đốt trong'], [19, 'Các cơ cấu trong động cơ đốt trong'], [20, 'Các hệ thống trong động cơ đốt trong']] },
        { ch: 7, title: 'Ô tô', lessons: [[21, 'Khái quát chung về ô tô'], [22, 'Hệ thống truyền lực'], [23, 'Bánh xe và hệ thống treo'], [24, 'Hệ thống lái'], [25, 'Hệ thống phanh và an toàn khi tham gia giao thông'], [0, 'Tổng ôn Công nghệ 11 · Cơ khí']] }
      ]
    },
    {
      id: 'cn12-ddt', track: 'ind', grade: 12, short: 'Điện – điện tử', title: 'Công nghệ 12 · Công nghệ Điện – điện tử', toc: 'partial',
      note: 'Mới có phần Kĩ thuật điện (Bài 1–12, đọc nguyên văn). Phần Điện tử (từ Bài 13, có Khuếch đại thuật toán, Tín hiệu số và cổng logic, Mạch xử lí tín hiệu điện tử số, Khái quát về vi điều khiển, Bo mạch lập trình vi điều khiển) chưa xác nhận tên chương/bài; bài Tổng ôn thêm khi đủ.',
      desc: 'Kĩ thuật điện: mạch điện xoay chiều ba pha, hệ thống điện quốc gia, hệ thống điện trong gia đình, an toàn và tiết kiệm điện năng. Phần điện tử sẽ được bổ sung.',
      chapters: [
        { ch: 1, title: 'Giới thiệu chung về kĩ thuật điện', lessons: [[1, 'Giới thiệu tổng quan về kĩ thuật điện'], [2, 'Ngành nghề trong lĩnh vực kĩ thuật điện']] },
        { ch: 2, title: 'Hệ thống điện quốc gia', lessons: [[3, 'Mạch điện xoay chiều ba pha'], [4, 'Hệ thống điện quốc gia'], [5, 'Sản xuất điện năng'], [6, 'Mạng điện sản xuất quy mô nhỏ'], [7, 'Mạch điện hạ áp dùng trong sinh hoạt']] },
        { ch: 3, title: 'Hệ thống điện trong gia đình', lessons: [[8, 'Hệ thống điện trong gia đình'], [9, 'Thiết bị điện trong hệ thống điện gia đình'], [10, 'Thiết kế và lắp đặt mạch điện điều khiển trong gia đình']] },
        { ch: 4, title: 'An toàn và tiết kiệm điện năng', lessons: [[11, 'An toàn điện'], [12, 'Tiết kiệm điện năng']] }
      ]
    },
    {
      id: 'cn10-tt', track: 'agr', grade: 10, short: 'Trồng trọt', title: 'Công nghệ 10 · Công nghệ trồng trọt', toc: 'summary',
      desc: 'Đất trồng, phân bón, giống cây trồng, phòng trừ sâu bệnh, kĩ thuật trồng trọt, trồng trọt công nghệ cao và bảo vệ môi trường.',
      chapters: [
        { ch: 1, title: 'Giới thiệu chung về trồng trọt', lessons: [[1, 'Giới thiệu về trồng trọt'], [2, 'Cây trồng và các yếu tố chính trong trồng trọt']] },
        { ch: 2, title: 'Đất trồng', lessons: [[3, 'Giới thiệu về đất trồng'], [4, 'Sử dụng, cải tạo và bảo vệ đất trồng'], [5, 'Giá thể trồng cây'], [6, 'Thực hành: Xác định độ chua và độ mặn của đất']] },
        { ch: 3, title: 'Phân bón', lessons: [[7, 'Giới thiệu về phân bón'], [8, 'Sử dụng và bảo quản phân bón'], [9, 'Sử dụng công nghệ vi sinh trong sản xuất phân bón'], [10, 'Thực hành: Nhận biết một số loại phân bón hoá học']] },
        { ch: 4, title: 'Công nghệ giống cây trồng', lessons: [[11, 'Khái niệm và vai trò của giống cây trồng'], [12, 'Một số phương pháp chọn, tạo giống cây trồng'], [13, 'Nhân giống cây trồng'], [14, 'Thực hành: Nhân giống cây ăn quả bằng phương pháp ghép']] },
        { ch: 5, title: 'Phòng trừ sâu, bệnh hại cây trồng', lessons: [[15, 'Sâu, bệnh hại cây trồng và ý nghĩa của việc phòng trừ'], [16, 'Một số sâu hại cây trồng thường gặp và biện pháp phòng trừ'], [17, 'Một số bệnh hại cây trồng thường gặp và biện pháp phòng trừ'], [18, 'Ứng dụng công nghệ vi sinh trong phòng trừ sâu, bệnh hại cây trồng']] },
        { ch: 6, title: 'Kĩ thuật trồng trọt', lessons: [[19, 'Quy trình trồng trọt và cơ giới hoá trong trồng trọt'], [20, 'Công nghệ cao trong thu hoạch và bảo quản sản phẩm trồng trọt'], [21, 'Chế biến sản phẩm trồng trọt'], [22, 'Dự án trồng hoa trong chậu']] },
        { ch: 7, title: 'Trồng trọt công nghệ cao', lessons: [[23, 'Giới thiệu về trồng trọt công nghệ cao'], [24, 'Một số công nghệ cao trong trồng trọt'], [25, 'Công nghệ trồng cây không dùng đất']] },
        { ch: 8, title: 'Bảo vệ môi trường trong trồng trọt', lessons: [[26, 'Sự cần thiết phải bảo vệ môi trường trong trồng trọt'], [27, 'Ứng dụng công nghệ vi sinh trong bảo vệ môi trường và xử lí chất thải trồng trọt'], [28, 'Thực hành: Sử dụng rơm, rạ để trồng nấm rơm'], [0, 'Tổng ôn Công nghệ 10 · Trồng trọt']] }
      ]
    },
    {
      id: 'cn11-cn', track: 'agr', grade: 11, short: 'Chăn nuôi', title: 'Công nghệ 11 · Công nghệ chăn nuôi', toc: 'summary',
      desc: 'Giống vật nuôi, thức ăn chăn nuôi, phòng và trị bệnh, chuồng nuôi và chăm sóc, chăn nuôi công nghệ cao, bảo vệ môi trường.',
      chapters: [
        { ch: 1, title: 'Giới thiệu chung về chăn nuôi', lessons: [[1, 'Vai trò và triển vọng của chăn nuôi'], [2, 'Vật nuôi và phương thức chăn nuôi']] },
        { ch: 2, title: 'Công nghệ giống vật nuôi', lessons: [[3, 'Khái niệm, vai trò của giống trong chăn nuôi'], [4, 'Chọn giống vật nuôi'], [5, 'Nhân giống vật nuôi'], [6, 'Ứng dụng công nghệ sinh học trong chọn và nhân giống vật nuôi']] },
        { ch: 3, title: 'Công nghệ thức ăn chăn nuôi', lessons: [[7, 'Thức ăn và nhu cầu dinh dưỡng của vật nuôi'], [8, 'Sản xuất và chế biến thức ăn chăn nuôi'], [9, 'Bảo quản thức ăn chăn nuôi'], [10, 'Thực hành chế biến, bảo quản thức ăn cho vật nuôi']] },
        { ch: 4, title: 'Phòng, trị bệnh cho vật nuôi', lessons: [[11, 'Vai trò của phòng, trị bệnh trong chăn nuôi'], [12, 'Một số bệnh phổ biến ở lợn và biện pháp phòng, trị'], [13, 'Một số bệnh phổ biến ở gia cầm và biện pháp phòng, trị'], [14, 'Một số bệnh phổ biến ở trâu, bò và biện pháp phòng, trị'], [15, 'Ứng dụng công nghệ sinh học trong phòng, trị bệnh vật nuôi']] },
        { ch: 5, title: 'Công nghệ chăn nuôi', lessons: [[16, 'Chuồng nuôi và biện pháp vệ sinh trong chăn nuôi'], [17, 'Nuôi dưỡng và chăm sóc vật nuôi'], [18, 'Chăn nuôi theo tiêu chuẩn VietGAP'], [19, 'Chăn nuôi công nghệ cao'], [20, 'Bảo quản và chế biến sản phẩm chăn nuôi']] },
        { ch: 6, title: 'Bảo vệ môi trường', lessons: [[21, 'Sự cần thiết phải bảo vệ môi trường trong chăn nuôi'], [22, 'Xử lí chất thải chăn nuôi'], [0, 'Tổng ôn Công nghệ 11 · Chăn nuôi']] }
      ]
    },
    {
      id: 'cn12-lts', track: 'agr', grade: 12, short: 'Lâm nghiệp – Thủy sản', title: 'Công nghệ 12 · Công nghệ Lâm nghiệp – Thủy sản', toc: 'partial',
      note: 'Nguồn tóm tắt liệt kê 5 chương, 12 bài; sách có thể còn các chương nuôi thủy sản ở cuối, chưa xác nhận. Bài Tổng ôn thêm khi đủ.',
      desc: 'Lâm nghiệp: vai trò, trồng và chăm sóc, bảo vệ và khai thác rừng bền vững. Thủy sản: vai trò, các nhóm thủy sản và môi trường nuôi.',
      chapters: [
        { ch: 1, title: 'Giới thiệu chung về lâm nghiệp', lessons: [[1, 'Vai trò và triển vọng của lâm nghiệp'], [2, 'Các hoạt động lâm nghiệp cơ bản và nguyên nhân chủ yếu làm suy thoái tài nguyên rừng']] },
        { ch: 2, title: 'Trồng và chăm sóc rừng', lessons: [[3, 'Vai trò, nhiệm vụ của trồng và chăm sóc rừng'], [4, 'Quy luật sinh trưởng và phát triển của cây rừng'], [5, 'Kĩ thuật trồng và chăm sóc rừng']] },
        { ch: 3, title: 'Bảo vệ và khai thác tài nguyên rừng bền vững', lessons: [[6, 'Ý nghĩa, nhiệm vụ, thực trạng của việc bảo vệ và khai thác rừng'], [7, 'Biện pháp bảo vệ và khai thác tài nguyên rừng']] },
        { ch: 4, title: 'Giới thiệu chung về thủy sản', lessons: [[8, 'Vai trò và triển vọng của thủy sản'], [9, 'Các nhóm thủy sản và một số phương thức nuôi phổ biến']] },
        { ch: 5, title: 'Môi trường nuôi thủy sản', lessons: [[10, 'Giới thiệu về môi trường nuôi thủy sản'], [11, 'Quản lí môi trường nuôi thủy sản'], [12, 'Biện pháp xử lí môi trường nuôi thủy sản']] }
      ]
    }
  ];
  g.CN_BOOKS = BOOKS;
  if (typeof module !== 'undefined' && module.exports) module.exports = BOOKS;
})(typeof window !== 'undefined' ? window : globalThis);
