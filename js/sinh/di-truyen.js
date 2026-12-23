/* 3 đề luyện Di truyền phân tử (Sinh học 12, Chương 1). Trước nằm trong di-truyen-phan-tu.html, nay tách ra để dùng chung kho câu với các đề khác.
   Chữ viết thường: không tự hạ chỉ số (E1, C3'), chỉ số trên viết ^{15}N. Kiểm thử: node tools/test-sinh-gdqp.js */
(function (g) {
  'use strict';
  var E = g.Chem.Exams, chap = 'Chương 1 · Di truyền phân tử';
  function mc(t, o, a, e) { return { text: t, options: o, answer: a, explain: e }; }
  function tf(t, arr, x) { return { text: t, items: arr.map(function (r) { return { t: r[0], a: r[1], explain: r[2] }; }), tables: x }; }
  function sh(t, a, e, x) { return { text: t, answer: a, explain: e, tol: 0.001, tables: x }; }

  E.section({ id: 'dt', title: 'Di truyền phân tử', desc: 'Ba đề theo chương, 50 phút.' });
  E.define({ id: 'dt1', chapter: chap, minutes: 50, title: 'Đề 1 · DNA và tái bản DNA', desc: 'Cấu trúc DNA, nguyên tắc bổ sung, tái bản bán bảo toàn, đoạn Okazaki.' });
  E.define({ id: 'dt2', chapter: chap, minutes: 50, title: 'Đề 2 · Gene, phiên mã, RNA', desc: 'Gene phân mảnh, phiên mã, cắt nối exon, phiên mã ngược, HIV.' });
  E.define({ id: 'dt3', chapter: chap, minutes: 50, title: 'Đề 3 · Mã di truyền và dịch mã', desc: 'Codon, anticodon, các giai đoạn dịch mã, polyribosome.' });

  // ==================== DNA và tái bản DNA ====================
  E.part('dt1', 'mcq', [
    mc("Các nucleotide trên cùng một mạch DNA liên kết với nhau bằng", ["liên kết hydrogen giữa các base", "liên kết cộng hoá trị giữa đường của nucleotide này với nhóm phosphate của nucleotide kế tiếp", "liên kết peptide", "liên kết ion giữa các base"], 1, "Trong một mạch, các nucleotide nối với nhau bằng liên kết cộng hoá trị đường – phosphate. Liên kết hydrogen là liên kết giữa hai mạch."),
    mc("Giữa G và C trên hai mạch của DNA có bao nhiêu liên kết hydrogen?", ["1", "2", "3", "4"], 2, "G–C có 3 liên kết hydrogen, A–T có 2."),
    mc("Một mạch DNA có trình tự 5'–ATGCTA–3'. Mạch bổ sung của nó là", ["5'–TACGAT–3'", "3'–TACGAT–5'", "3'–UACGAU–5'", "5'–ATGCTA–3'"], 1, "Theo NTBS và nguyên tắc ngược chiều, mạch bổ sung là 3'–TACGAT–5'. Phương án 5'–TACGAT–3' sai chiều."),
    mc("Thành phần nào sau đây KHÔNG có trong cấu tạo của nucleotide DNA?", ["Nhóm phosphate", "Đường deoxyribose", "Base nitrogen", "Đường ribose"], 3, "Ribose có trong RNA. DNA chứa deoxyribose."),
    mc("Theo mô hình Watson – Crick, mỗi chu kì xoắn của DNA", ["dài 3,4 nm và gồm 10 cặp nucleotide", "dài 0,34 nm và gồm 1 cặp nucleotide", "dài 2 nm và gồm 20 cặp nucleotide", "dài 34 nm và gồm 100 cặp nucleotide"], 0, "Mỗi chu kì xoắn dài 3,4 nm, có 10 cặp nucleotide, mỗi cặp cách nhau 0,34 nm."),
    mc("Vai trò của đoạn mồi trong tái bản DNA là", ["nối các đoạn Okazaki", "cung cấp đầu 3'-OH để DNA polymerase bắt đầu gắn nucleotide", "tháo xoắn phân tử DNA", "xác định điểm kết thúc tái bản"], 1, "DNA polymerase chỉ gắn nucleotide vào đầu 3'-OH có sẵn, nên cần đoạn mồi."),
    mc("Đoạn Okazaki là", ["đoạn RNA mồi", "đoạn DNA ngắn được tổng hợp trên mạch gián đoạn", "đoạn intron bị cắt khỏi tiền mRNA", "đoạn DNA ở đầu mút NST"], 1, "Mạch gián đoạn được tổng hợp thành từng đoạn ngắn gọi là đoạn Okazaki."),
    mc("Sau khi các đoạn Okazaki được tổng hợp, enzyme loại bỏ đoạn mồi và tổng hợp đoạn DNA thay thế là", ["DNA polymerase", "ligase", "RNA polymerase", "enzyme tách mạch"], 0, "Theo SGK, DNA polymerase loại bỏ mồi và thay bằng DNA, sau đó ligase nối các đoạn."),
    mc("Một đơn vị tái bản gồm", ["một chạc sao chép", "hai chạc sao chép cùng xuất phát từ một điểm khởi đầu (Ori)", "toàn bộ phân tử DNA", "một đoạn Okazaki"], 1, "Tái bản đi theo hai hướng ngược nhau từ Ori, tạo nên một đơn vị tái bản gồm hai chạc chữ Y."),
    mc("Tại một chạc sao chép, mạch mới được tổng hợp liên tục khi mạch khuôn có chiều", ["5'→3' tính theo hướng chạc tháo xoắn", "3'→5' tính theo hướng chạc tháo xoắn", "bất kì chiều nào", "chiều do enzyme ligase quyết định"], 1, "Mạch mới luôn kéo dài 5'→3'. Nếu khuôn chạy 3'→5' theo hướng chạc thì mạch mới đi cùng hướng chạc, nên được tổng hợp liên tục."),
    mc("Kết quả của một lần tái bản từ một phân tử DNA là", ["hai DNA con, một DNA hoàn toàn cũ và một DNA hoàn toàn mới", "hai DNA con giống nhau và giống DNA mẹ, mỗi DNA có một mạch cũ và một mạch mới", "bốn DNA con giống nhau", "một DNA con và một phân tử RNA"], 1, "Đây là nguyên tắc bán bảo toàn."),
    mc("Số điểm khởi đầu sao chép trên một phân tử DNA của sinh vật nhân sơ là", ["1", "2", "nhiều", "không có"], 0, "DNA nhân sơ chỉ có một Ori. DNA nhân thực có nhiều Ori."),
    mc("Loại base nitrogen nào có trong DNA nhưng KHÔNG có trong RNA?", ["Adenine", "Guanine", "Thymine", "Cytosine"], 2, "T chỉ có ở DNA. U chỉ có ở RNA."),
    mc("Nhờ đặc điểm nào mà thông tin di truyền trong DNA được truyền đạt gần như nguyên vẹn qua các thế hệ tế bào?", ["DNA có kích thước lớn", "Sự kết cặp đặc hiệu A – T và G – C", "DNA nằm trong nhân", "DNA có nhiều gene"], 1, "Kết cặp đặc hiệu giúp tái bản chính xác."),
    mc("Protein tạo nên tính trạng nhưng không đảm nhận được chức năng vật chất di truyền, chủ yếu vì protein", ["có cấu trúc không gian", "không có khả năng tự tái bản theo nguyên tắc bổ sung", "có kích thước nhỏ hơn DNA", "được cấu tạo từ 20 loại amino acid"], 1, "Vật chất di truyền phải tự sao chép chính xác được. Protein không có cơ chế bắt cặp bổ sung để làm điều này."),
    mc("Ứng dụng nào sau đây dựa trực tiếp trên cơ chế tái bản DNA trong ống nghiệm?", ["Nhân bản DNA từ mẫu vật hiện trường vụ án để truy tìm thủ phạm", "Cắt intron nối exon", "Dịch mã tạo insulin", "Lai tế bào sinh dưỡng"], 0, "Theo mục Khoa học và đời sống trong SGK: nhân bản DNA từ mẫu vật hiện trường, tìm tác nhân gây bệnh, giải trình tự gene."),
    mc("Sinh vật nhân thực tái bản DNA nhanh hơn trên toàn bộ hệ gene chủ yếu là nhờ", ["DNA polymerase chạy theo cả hai chiều", "có nhiều điểm khởi đầu sao chép trên mỗi phân tử DNA", "không cần đoạn mồi", "không có mạch gián đoạn"], 1, "Nhiều Ori cho phép tái bản đồng thời ở nhiều vùng trên một phân tử DNA."),
    mc("Kết quả phân tích thành phần base của 4 mẫu DNA mạch kép như sau. Mẫu I: A = 30%. Mẫu II: G = 35%. Mẫu III: T = 25%. Mẫu IV: C = 15%. Mẫu có liên kết giữa hai mạch bền nhất (nhiệt độ tách mạch cao nhất) là", ["Mẫu I", "Mẫu II", "Mẫu III", "Mẫu IV"], 1, "Tỉ lệ G + C lần lượt là: I = 40%, II = 70%, III = 50%, IV = 30%. G + C càng cao thì càng nhiều liên kết hydrogen và càng bền.")
  ]);
  E.part('dt1', 'tf', [
    tf("Vi khuẩn E. coli được nuôi lâu trong môi trường chỉ có ^{15}N, sau đó chuyển sang môi trường chỉ có ^{14}N. Sau mỗi thế hệ, người ta tách DNA và li tâm. DNA nặng (^{15}N–^{15}N), DNA lai và DNA nhẹ (^{14}N–^{14}N) tạo thành các băng ở vị trí khác nhau.", [
      ["Sau thế hệ thứ nhất chỉ thu được băng DNA lai.", true, ""],
      ["Sau 3 thế hệ, DNA lai chiếm 25% tổng số phân tử DNA.", true, "Có 8 phân tử, trong đó 2 phân tử lai, bằng 25%."],
      ["Băng DNA nặng xuất hiện ở mọi thế hệ trong môi trường ^{14}N.", false, "Sau lần tái bản đầu tiên không còn DNA nặng."],
      ["Nếu DNA tái bản theo kiểu bảo toàn, sau thế hệ thứ nhất sẽ thấy băng nặng và băng nhẹ mà không có băng lai.", true, "Bảo toàn nghĩa là DNA mẹ giữ nguyên (nặng) và DNA con hoàn toàn mới (nhẹ)."]
    ]),
    tf("Tại một chạc sao chép, theo hướng chạc tháo xoắn, mạch khuôn I có chiều 3'→5' và mạch khuôn II có chiều 5'→3'.", [
      ["Mạch mới trên khuôn I được tổng hợp liên tục.", true, ""],
      ["Trên khuôn II, mỗi đoạn Okazaki được kéo dài theo chiều 3'→5'.", false, "Mọi mạch mới đều kéo dài 5'→3'."],
      ["Số đoạn mồi cần cho mạch mới trên khuôn II nhiều hơn trên khuôn I.", true, "Mỗi đoạn Okazaki cần một mồi."],
      ["Nếu thiếu ligase, mạch mới trên khuôn II vẫn là một chuỗi polynucleotide liền mạch.", false, "Ligase là enzyme nối các đoạn Okazaki."]
    ]),
    tf("Bảng thành phần base (%) trong vật chất di truyền của 4 loài:", [
      ["Vật chất di truyền của loài 3 là DNA mạch đơn.", true, "Có T nhưng A ≠ T và G ≠ C, nên không tuân theo NTBS giữa hai mạch."],
      ["DNA của loài 2 bền nhiệt hơn DNA của loài 1.", true, "G + C bằng 60% so với 40%."],
      ["Vật chất di truyền của loài 4 là DNA mạch kép.", false, "Có U và không có T, nên đây là RNA."],
      ["Nếu DNA loài 1 có 2000 cặp nucleotide thì có 4800 liên kết hydrogen.", true, "N = 4000, A = 1200, G = 800, H = 2400 + 2400 = 4800."]
    ], [{"head":["Loài","A","T","U","G","C"],"rows":[["1","30","30","0","20","20"],["2","20","20","0","30","30"],["3","25","35","0","15","25"],["4","25","0","25","25","25"]]}]),
    tf("Nhiều enzyme tái bản ở vi khuẩn khác với enzyme cùng loại ở người. Thuốc X ức chế đặc hiệu ligase của vi khuẩn. Thuốc Y ức chế mọi loại DNA polymerase.", [
      ["Thuốc X làm các đoạn Okazaki của vi khuẩn không được nối lại.", true, ""],
      ["Thuốc Y ít gây tác dụng phụ cho người bệnh hơn thuốc X.", false, "Y ức chế cả DNA polymerase của người nên gây hại nhiều hơn."],
      ["Thuốc X ảnh hưởng đến việc hoàn thiện mạch gián đoạn nhiều hơn mạch liên tục.", true, "Mạch gián đoạn gồm nhiều đoạn cần nối."],
      ["Thuốc X có thể dùng để điều trị nhiễm HIV.", false, "HIV là virus, không phải vi khuẩn, và không dùng ligase của vi khuẩn."]
    ])
  ]);
  E.part('dt1', 'short', [
    sh("Một gene có 2400 nucleotide, trong đó số nucleotide loại A là 480. Tính số liên kết hydrogen của gene.", 3120, "G = (2400 − 2 × 480) / 2 = 720. H = 2 × 480 + 3 × 720 = 3120."),
    sh("Một gene có 150 chu kì xoắn. Chiều dài của gene là bao nhiêu nm?", 510, "N = 150 × 20 = 3000, tức 1500 cặp. L = 1500 × 0,34 = 510 nm."),
    sh("Một phân tử DNA mạch kép có 3600 liên kết hydrogen và 600 nucleotide loại G. Số nucleotide loại A là bao nhiêu?", 900, "2A + 3 × 600 = 3600, suy ra A = 900."),
    sh("Có 5 phân tử DNA cùng nhân đôi 4 lần. Tổng số phân tử DNA con tạo ra là bao nhiêu?", 80, "5 × 2^{4} = 80."),
    sh("Cũng 5 phân tử DNA trên nhân đôi 4 lần. Có bao nhiêu mạch polynucleotide mới được tổng hợp?", 150, "Mỗi DNA tạo 16 DNA con = 32 mạch, trong đó 2 mạch cũ, nên 30 mạch mới. 5 × 30 = 150."),
    sh("Một gene có 1200 nucleotide, A chiếm 20%. Gene nhân đôi 2 lần. Môi trường cung cấp bao nhiêu nucleotide loại G?", 1080, "G = 30% × 1200 = 360. G_{mt} = 360 × (2^{2} − 1) = 1080.")
  ]);

  // ==================== Gene, phiên mã, RNA ====================
  E.part('dt2', 'mcq', [
    mc("Gene là", ["một đoạn DNA mang thông tin quy định sản phẩm là chuỗi polypeptide hoặc RNA", "toàn bộ phân tử DNA trong tế bào", "một đoạn mRNA mang thông tin mã hoá protein", "một chuỗi polypeptide"], 0, "Đây là định nghĩa trong SGK."),
    mc("Mạch polynucleotide của gene KHÔNG được dùng làm khuôn tổng hợp mRNA được gọi là", ["mạch khuôn", "mạch mã hoá", "mạch gián đoạn", "mạch liên tục"], 1, "Mạch dùng làm khuôn là mạch khuôn. Mạch còn lại là mạch mã hoá."),
    mc("Promoter – nơi enzyme phiên mã liên kết – nằm ở vùng nào của gene?", ["Vùng mã hoá", "Vùng kết thúc", "Vùng điều hoà", "Intron"], 2, "Vùng điều hoà ở đầu 3' mạch khuôn chứa promoter."),
    mc("Trong phiên mã, mRNA được tổng hợp theo chiều", ["3'→5'", "5'→3'", "cả hai chiều", "ngẫu nhiên"], 1, "RNA polymerase tổng hợp RNA theo chiều 5'→3', đọc mạch khuôn theo chiều 3'→5'."),
    mc("Mạch mã hoá của một gene có trình tự 5'–ATG GCA–3'. Trình tự mRNA tương ứng là", ["5'–UAC CGU–3'", "3'–UAC CGU–5'", "5'–AUG GCA–3'", "5'–ATG GCA–3'"], 2, "mRNA giống mạch mã hoá, chỉ thay T bằng U."),
    mc("Vùng kết thúc của gene nằm ở", ["đầu 3' của mạch khuôn", "đầu 5' của mạch khuôn", "giữa các exon", "trước promoter"], 1, "Vùng kết thúc ở đầu 5' mạch khuôn và mang tín hiệu kết thúc phiên mã."),
    mc("Ở sinh vật nhân thực, quá trình cắt intron và nối exon diễn ra", ["ở ribosome", "ở tế bào chất", "trong nhân, trước khi mRNA ra tế bào chất", "sau khi dịch mã xong"], 2, "Tiền mRNA được hoàn thiện trong nhân, sau đó mRNA trưởng thành mới ra khỏi nhân."),
    mc("Loại RNA có cấu trúc gồm ba thuỳ, trong đó một thuỳ mang bộ ba đối mã là", ["mRNA", "tRNA", "rRNA", "tiền mRNA"], 1, "tRNA có 3 thuỳ, một thuỳ mang anticodon."),
    mc("Chức năng của rRNA là", ["làm khuôn cho dịch mã", "vận chuyển amino acid", "cấu tạo nên ribosome", "mang tín hiệu kết thúc phiên mã"], 2, "Mọi loại rRNA đều là thành phần cấu tạo nên ribosome."),
    mc("Đầu 3' của phân tử tRNA là nơi", ["mang anticodon", "liên kết với amino acid", "liên kết với mRNA", "liên kết với promoter"], 1, "Đầu 3' của mọi tRNA có cấu trúc giống nhau và là nơi gắn amino acid."),
    mc("Gene điều hoà là gene", ["tạo sản phẩm cấu tạo nên màng tế bào", "tạo sản phẩm điều hoà sự biểu hiện của các gene khác", "không bao giờ được phiên mã", "chỉ có ở sinh vật nhân sơ"], 1, "Theo chức năng, gene được chia thành gene cấu trúc và gene điều hoà."),
    mc("Enzyme phiên mã ngược thường gặp ở", ["mọi loại vi khuẩn", "một số loại virus có vật chất di truyền là RNA", "tất cả tế bào sinh dưỡng của thực vật", "ribosome"], 1, "Ví dụ HIV: virus có RNA và mang enzyme phiên mã ngược."),
    mc("Telomerase kéo dài đầu mút NST bằng cách", ["dùng mạch DNA làm khuôn tổng hợp RNA", "dùng mạch RNA có sẵn trong enzyme làm khuôn tổng hợp mạch DNA", "nối các đoạn Okazaki", "cắt bỏ intron"], 1, "Telomerase là một enzyme phiên mã ngược. Nhờ đó đoạn đầu mút bị ngắn đi trong nhân đôi được phục hồi ở tế bào sinh giao tử."),
    mc("cDNA tổng hợp từ mRNA trưởng thành của sinh vật nhân thực khác gene gốc ở chỗ", ["cDNA có thêm intron", "cDNA không có intron", "cDNA có U thay T", "cDNA là mạch RNA"], 1, "mRNA trưởng thành đã bị cắt intron, nên cDNA không có intron. Nhờ vậy có thể chuyển vào vi khuẩn để biểu hiện."),
    mc("Tổng số gene mã hoá protein trong hệ gene người được ước tính khoảng", ["3,2 tỉ", "21 300", "2 130 000", "213"], 1, "3,2 tỉ là số cặp nucleotide, không phải số gene."),
    mc("Khi so sánh hệ gene người với các loài linh trưởng, loài có quan hệ họ hàng gần nhất với người là", ["khỉ đột", "đười ươi", "tinh tinh", "vượn"], 2, "Theo SGK, tinh tinh có hệ gene giống người nhất."),
    mc("Ở sinh vật nhân sơ, các gene có liên quan về chức năng thường", ["mỗi gene có vùng điều hoà riêng", "nằm thành nhóm, có chung một vùng điều hoà và một vùng kết thúc", "đều là gene phân mảnh", "nằm trên các phân tử DNA khác nhau"], 1, "Xem Hình 2.2a trong SGK."),
    mc("Một gene nhân thực gồm 4 exon (E1, E2, E3, E4) xen kẽ 3 intron. E1 và E4 luôn được giữ lại, E2 và E3 có thể bị cắt bỏ cùng intron, và thứ tự các exon không đổi. Theo lí thuyết, gene này tạo ra tối đa bao nhiêu loại mRNA trưởng thành?", ["2", "3", "4", "6"], 2, "Mỗi exon E2, E3 có 2 khả năng (giữ hoặc bỏ): 2 × 2 = 4, gồm E1-E2-E3-E4, E1-E2-E4, E1-E3-E4 và E1-E4.")
  ]);
  E.part('dt2', 'tf', [
    tf("Một gene nhân thực có cấu trúc: vùng điều hoà – E1 (90 nu) – I1 (200 nu) – E2 (60 nu) – I2 (150 nu) – E3 (120 nu) – vùng kết thúc. Ở con cái, mRNA trưởng thành gồm E1–E2–E3. Ở con đực, mRNA trưởng thành gồm E1–E3. Giả sử khung đọc không đổi và không phát sinh codon kết thúc mới.", [
      ["Đây là gene phân mảnh.", true, "Có intron."],
      ["Phần exon trong mRNA trưởng thành của con đực ngắn hơn con cái 210 nucleotide.", false, "Chỉ ngắn hơn 60 nucleotide (thiếu E2)."],
      ["Intron I1 có mặt trong mRNA trưởng thành của con cái.", false, "Mọi intron đều bị cắt bỏ."],
      ["Chuỗi polypeptide ở con đực ít hơn con cái 20 amino acid.", true, "60 : 3 = 20 amino acid."]
    ]),
    tf("Cho đoạn mạch khuôn của một gene ở vi khuẩn: 3'–TAC GGT CAA ATT–5'.", [
      ["mRNA phiên mã từ đoạn này là 5'–AUG CCA GUU UAA–3'.", true, ""],
      ["RNA polymerase tổng hợp mRNA theo chiều 3'→5'.", false, "mRNA được tổng hợp theo chiều 5'→3'."],
      ["Mạch mã hoá tương ứng là 5'–ATG CCA GTT TAA–3'.", true, "Mạch mã hoá giống mRNA, với T thay U."],
      ["Đoạn mRNA này chứa 4 codon mã hoá amino acid.", false, "UAA là codon kết thúc, nên chỉ có 3 codon mã hoá (Met, Pro, Val)."]
    ]),
    tf("Khi nói về các loại RNA:", [
      ["Ở sinh vật nhân sơ, một phân tử mRNA có thể chứa trình tự mã hoá của nhiều gene.", true, ""],
      ["Đầu 3' của các loại tRNA có cấu trúc giống nhau và là nơi gắn amino acid.", true, ""],
      ["rRNA có cấu trúc mạch kép hoàn toàn giống DNA.", false, "rRNA là mạch đơn, chỉ có một số đoạn bắt cặp với nhau."],
      ["Anticodon của tRNA bắt cặp bổ sung với codon trên rRNA.", false, "Anticodon bắt cặp với codon trên mRNA."]
    ]),
    tf("HIV có vật chất di truyền là RNA. Thuốc AZT ức chế enzyme phiên mã ngược. Xét nghiệm RT-PCR dùng để phát hiện SARS-CoV-2.", [
      ["Sau khi vào tế bào, HIV tổng hợp DNA từ khuôn RNA rồi tích hợp DNA đó vào NST của tế bào chủ.", true, ""],
      ["Thuốc AZT ngăn cản bước tạo DNA của virus từ RNA.", true, ""],
      ["RT-PCR cần bước phiên mã ngược vì hệ gene SARS-CoV-2 là RNA.", true, ""],
      ["Thuốc AZT ngăn cản trực tiếp quá trình dịch mã protein của virus từ DNA.", false, "Dịch mã diễn ra trên mRNA chứ không trực tiếp từ DNA. AZT tác động vào bước phiên mã ngược."]
    ])
  ]);
  E.part('dt2', 'short', [
    sh("Đoạn mRNA của vi khuẩn tính từ codon mở đầu đến hết codon kết thúc dài 900 nucleotide. Chuỗi polypeptide hoàn chỉnh (đã cắt amino acid mở đầu) có bao nhiêu amino acid?", 298, "900 : 3 = 300 codon. Trừ codon kết thúc còn 299 amino acid, trừ tiếp amino acid mở đầu còn 298."),
    sh("Một mRNA có A = 150, U = 200, G = 250, C = 300. Gene tạo ra mRNA này phiên mã 5 lần. Môi trường cung cấp bao nhiêu nucleotide loại U?", 1000, "Mỗi lần phiên mã cần 200 U. 200 × 5 = 1000."),
    sh("Một mRNA có tỉ lệ A = 10%, U = 20%, G = 30%, C = 40%. Tỉ lệ % nucleotide loại G của đoạn gene (mạch kép) tương ứng là bao nhiêu?", 35, "G_{gene} = (G_{mRNA} + C_{mRNA}) / 2 = (30 + 40) / 2 = 35%."),
    sh("Tổng số nucleotide trong các exon của toàn bộ gene quy định protein ở người chiếm khoảng bao nhiêu % hệ gene? (Ghi dạng số thập phân, ví dụ 2,5)", 1.5, "Theo SGK (dẫn từ Campbell): exon khoảng 1,5%, vùng điều hoà khoảng 5%, intron khoảng 20%."),
    sh("Một gene nhân thực có 5 exon. Exon đầu và exon cuối luôn được giữ, 3 exon giữa có thể được giữ hoặc bị cắt, và thứ tự không đổi. Số loại mRNA trưởng thành tối đa là bao nhiêu?", 8, "2 × 2 × 2 = 8 (xem Mô phỏng 4)."),
    sh("Từ 4 loại nucleotide A, U, G, C, có bao nhiêu bộ ba chứa ít nhất một nucleotide loại A?", 37, "Tổng 4^{3} = 64. Số bộ ba không chứa A là 3^{3} = 27. 64 − 27 = 37.")
  ]);

  // ==================== Mã di truyền và dịch mã ====================
  E.part('dt3', 'mcq', [
    mc("Tính đặc hiệu của mã di truyền thể hiện ở chỗ", ["mỗi bộ ba chỉ mã hoá cho một loại amino acid", "nhiều bộ ba cùng mã hoá một amino acid", "tất cả các loài dùng chung một bộ mã", "mã được đọc liên tục từ một điểm"], 0, "Đặc hiệu: 1 codon cho 1 amino acid. Thoái hoá là trường hợp ngược lại (nhiều codon cho 1 amino acid)."),
    mc("Codon mở đầu trên mRNA là", ["UAA", "AUG", "UGA", "UAG"], 1, "AUG vừa là codon mở đầu vừa mã hoá Met (nhân thực) hoặc fMet (nhân sơ)."),
    mc("Số bộ ba mã hoá amino acid trong bảng mã di truyền chuẩn là", ["64", "20", "61", "60"], 2, "Có 64 bộ ba, trừ 3 bộ ba kết thúc còn 61."),
    mc("Nhóm bộ ba nào sau đây gồm toàn bộ ba kết thúc?", ["UAA, UAG, UGA", "AUG, UAA, UGA", "UAA, UGG, UAG", "UGA, AGA, UAC"], 0, "Trong mã chuẩn, ba bộ ba kết thúc là UAA, UAG, UGA."),
    mc("Anticodon của tRNA mang amino acid mở đầu là", ["5'UAC3'", "3'UAC5'", "3'AUG5'", "5'AUG3'"], 1, "Anticodon bổ sung và ngược chiều với codon 5'AUG3', nên là 3'UAC5'."),
    mc("Trong dịch mã, ribosome di chuyển trên mRNA theo chiều", ["3'→5'", "5'→3'", "từ codon kết thúc về codon mở đầu", "ngẫu nhiên"], 1, "Ribosome đọc mRNA theo chiều 5'→3'."),
    mc("tRNA không còn mang amino acid rời khỏi ribosome tại vị trí", ["A", "P", "E", "cả A và P"], 2, "E là lối ra (exit)."),
    mc("Amino acid mở đầu trong dịch mã ở sinh vật nhân sơ là", ["methionine", "formylmethionine", "tryptophan", "serine"], 1, "Nhân sơ dùng fMet, nhân thực dùng Met."),
    mc("Hiện tượng polyribosome có ý nghĩa", ["tạo nhiều loại protein khác nhau từ một mRNA", "tăng hiệu suất tổng hợp: tạo nhiều chuỗi polypeptide cùng loại trong thời gian ngắn", "giúp cắt intron", "giúp mRNA ra khỏi nhân"], 1, "Nhiều ribosome cùng dịch một mRNA tạo ra nhiều chuỗi giống hệt nhau."),
    mc("Quá trình dịch mã kết thúc khi", ["ribosome gặp codon AUG", "ribosome gặp codon kết thúc và yếu tố giải phóng tách chuỗi polypeptide", "hết tRNA trong tế bào", "ribosome gặp intron"], 1, "Không có tRNA nào khớp với codon kết thúc. Yếu tố giải phóng tách chuỗi và ribosome tách thành hai tiểu phần."),
    mc("Trước khi dịch mã, amino acid được gắn vào tRNA tương ứng nhờ", ["ligase nối DNA", "20 loại enzyme, mỗi loại gắn một loại amino acid vào tRNA tương ứng", "RNA polymerase", "ribosome"], 1, "Theo SGK, mỗi tế bào có 20 loại enzyme gắn amino acid vào tRNA."),
    mc("Trường hợp nào sau đây thể hiện mã di truyền có ngoại lệ, tức là không hoàn toàn phổ biến?", ["UAU mã hoá Tyr ở mọi loài", "Trong ti thể người, UGA mã hoá Trp", "AUG là codon mở đầu", "GCU mã hoá Ala"], 1, "Trong ti thể người: UGA mã hoá Trp, AUA mã hoá Met, AGA và AGG là codon kết thúc."),
    mc("Amino acid nào sau đây chỉ được mã hoá bởi một bộ ba duy nhất?", ["Leucine", "Serine", "Tryptophan", "Arginine"], 2, "Trp chỉ có UGG, Met chỉ có AUG. Leu, Ser, Arg mỗi loại có 6 bộ ba."),
    mc("Đoạn mRNA 5'AUGGUUGCC3' được ribosome đọc thành AUG – GUU – GCC. Điều này thể hiện đặc điểm nào của mã di truyền?", ["Tính thoái hoá", "Mã được đọc theo từng bộ ba, liên tục và không gối lên nhau", "Tính phổ biến", "Tính đặc hiệu"], 1, "Đây đúng là ví dụ trong SGK."),
    mc("Một đột biến thay nucleotide thứ ba của codon GCU thành GCA nhưng chuỗi polypeptide không thay đổi. Điều này là nhờ", ["tính đặc hiệu", "tính thoái hoá", "tính phổ biến", "codon mở đầu"], 1, "GCU và GCA đều mã hoá Ala. Nhiều codon cùng mã hoá một amino acid, đó là tính thoái hoá."),
    mc("Sắp xếp các sự kiện của giai đoạn khởi đầu dịch mã: (1) tiểu phần lớn liên kết tạo ribosome hoàn chỉnh; (2) tiểu phần nhỏ liên kết với mRNA tại codon mở đầu; (3) tRNA mang fMet liên kết với codon AUG. Thứ tự đúng là", ["(1) → (2) → (3)", "(2) → (3) → (1)", "(3) → (1) → (2)", "(2) → (1) → (3)"], 1, "Theo SGK, Hình 2.6."),
    mc("Mối quan hệ giữa gene và tính trạng được biểu hiện theo sơ đồ", ["Protein → mRNA → gene → tính trạng", "Gene (DNA) → mRNA → protein → tính trạng", "mRNA → gene → protein → tính trạng", "Gene → protein → mRNA → tính trạng"], 1, "Đây là quá trình truyền đạt thông tin từ DNA qua mRNA tới protein."),
    mc("Một chuỗi peptide có trình tự His – Ala – Pro – Pro – Tyr (kí hiệu một chữ cái: HAPPY). Đoạn mRNA nào sau đây có thể mã hoá cho chuỗi này?", ["5'–CAC GCA CCU CCU UAA–3'", "5'–CAA GCA CCU CCU UAC–3'", "5'–CAC GCA CCU CCU UAC–3'", "3'–CAC GCA CCU CCU UAC–5'"], 2, "CAC = His, GCA = Ala, CCU = Pro, UAC = Tyr. Các phương án còn lại sai vì: có UAA là codon kết thúc; có CAA mã hoá Gln; hoặc ghi ngược chiều 3'→5'. Đây là dạng câu đã ra trong đề thi 2026.")
  ]);
  E.part('dt3', 'tf', [
    tf("Mạch mã hoá của một gene ở vi khuẩn: 5'–ATG CAC GCA CCT CCT TAC TAA–3'.", [
      ["mRNA tương ứng là 5'–AUG CAC GCA CCU CCU UAC UAA–3'.", true, ""],
      ["Chuỗi polypeptide hoàn chỉnh (đã cắt amino acid mở đầu) là His–Ala–Pro–Pro–Tyr.", true, "Chuỗi là HAPPY."],
      ["Anticodon của tRNA vận chuyển Tyr là 3'AUG5'.", true, "Codon 5'UAC3' bắt cặp với anticodon 3'AUG5'."],
      ["Nếu nucleotide thứ ba của codon CAC (His) bị thay C bằng A thì chuỗi polypeptide không đổi.", false, "CAA mã hoá Gln, nên His bị thay bằng Gln."]
    ]),
    tf("Tại một thời điểm dịch mã: vị trí P chứa tRNA mang chuỗi fMet–Leu, vị trí A vừa nhận tRNA mang Ser.", [
      ["Liên kết peptide tiếp theo được hình thành giữa Leu và Ser.", true, ""],
      ["Sau khi ribosome dịch chuyển, tRNA đang mang chuỗi peptide nằm ở vị trí P.", true, "Chuỗi fMet–Leu–Ser chuyển sang P."],
      ["tRNA ở vị trí E vẫn còn mang amino acid khi rời ribosome.", false, "tRNA ở vị trí E đã trao amino acid đi."],
      ["Khi codon kết thúc vào vị trí A, một tRNA đặc biệt mang \"amino acid kết thúc\" sẽ gắn vào.", false, "Không có tRNA nào khớp với codon kết thúc; yếu tố giải phóng mới là thứ gắn vào."]
    ]),
    tf("Một mRNA của vi khuẩn có 5 ribosome cùng trượt qua một lần. Mỗi chuỗi polypeptide khi vừa tổng hợp xong (chưa cắt amino acid mở đầu) có 300 amino acid.", [
      ["Tạo ra 5 chuỗi polypeptide cùng loại.", true, ""],
      ["Các ribosome tổng hợp các chuỗi khác nhau về trình tự amino acid.", false, "Cùng một khuôn mRNA nên các chuỗi giống nhau."],
      ["Đoạn mRNA từ codon mở đầu đến hết codon kết thúc có 903 nucleotide.", true, "300 codon mã hoá + 1 codon kết thúc = 301 codon, × 3 = 903."],
      ["Tổng số liên kết peptide hình thành trong 5 chuỗi là 1495.", true, "Mỗi chuỗi có 299 liên kết, × 5 = 1495."]
    ]),
    tf("Khi nói về tính phổ biến của mã di truyền:", [
      ["Mã di truyền về cơ bản được dùng chung cho mọi sinh vật trên Trái Đất.", true, ""],
      ["Trong DNA ti thể người, UGA mã hoá tryptophan.", true, ""],
      ["Trong DNA ti thể người, AGA mã hoá arginine giống như mã chuẩn.", false, "AGA và AGG là codon kết thúc trong ti thể người."],
      ["Trong DNA ti thể người, AUA mã hoá isoleucine giống như mã chuẩn.", false, "AUA mã hoá Met trong ti thể người."]
    ])
  ]);
  E.part('dt3', 'short', [
    sh("Một gene của vi khuẩn tái bản liên tiếp 4 lần. Mỗi gene con phiên mã 3 lần, và mỗi mRNA có 6 ribosome trượt qua một lần. Tổng số chuỗi polypeptide được tạo ra là bao nhiêu?", 288, "2^{4} × 3 × 6 = 16 × 3 × 6 = 288."),
    sh("Một protein hoàn chỉnh (đã cắt amino acid mở đầu) có 198 amino acid, được mã hoá bởi một gene không phân mảnh. Vùng mã hoá của gene (tính cả hai mạch) có bao nhiêu nucleotide?", 1200, "198 + 1 (mở đầu) + 1 (codon kết thúc) = 200 codon, tương ứng 600 nucleotide mỗi mạch. Hai mạch: 1200."),
    sh("Trong bảng mã di truyền chuẩn, có bao nhiêu loại amino acid được mã hoá bởi đúng 4 bộ ba?", 5, "Val, Pro, Thr, Ala, Gly (dùng Mô phỏng 5 để kiểm tra)."),
    sh("Đoạn mRNA 5'–AUG UUU UUC UUU UAA–3' được dịch mã. Giả sử mỗi codon chỉ được nhận bởi anticodon bổ sung hoàn toàn với nó. Có bao nhiêu loại anticodon khác nhau tham gia?", 3, "Các codon mã hoá là AUG, UUU, UUC, UUU. Có 3 loại khác nhau. UAA không có tRNA."),
    sh("Chuỗi polypeptide hoàn chỉnh có 198 amino acid thì có bao nhiêu liên kết peptide?", 197, "Số liên kết peptide = số amino acid − 1."),
    sh("Có bao nhiêu trình tự mRNA khác nhau (chỉ tính 3 codon mã hoá, không tính codon kết thúc) cùng mã hoá tripeptide Met – Leu – Ser?", 36, "Met có 1 codon, Leu 6, Ser 6. 1 × 6 × 6 = 36.")
  ]);
})(window);
