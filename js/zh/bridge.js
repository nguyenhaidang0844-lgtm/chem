/* Bậc cầu C1–C6: soạn thêm khi kiểm tra giáo trình (không có trong bản PDF).
   Mục đích: dạy trước khoảng 50 chữ mà ngữ liệu chương 21–24 dùng nhưng chương 1–20 chưa dạy.
   Cùng định dạng với chương 1–20 (bài kiểu build: zh / py / vi). Pinyin ghi thanh gốc của 一 và 不 như sách. */
(function () {
  'use strict';
  var L = function (n, title, write, task, zh, py, vi) { return { n: n, title: title, write: write, task: task, zh: zh, py: py, vi: vi, kind: 'build' }; };
  window.ZH_BOOK.bridge = [
    {
      title: 'Ở quầy lễ tân khách sạn', scene: 'Bạn trực quầy lễ tân một khách sạn nhỏ: chào khách bằng 您, báo tầng phòng và giờ ăn sáng.',
      vocab: [
        { zh: '您', py: 'nín', vi: 'ông, bà, anh, chị (cách nói lịch sự của 你)' }, { zh: '楼', py: 'lóu', vi: 'tầng; tòa nhà' },
        { zh: '前台', py: 'qiántái', vi: 'quầy lễ tân' }, { zh: '客人', py: 'kèrén', vi: 'khách' },
        { zh: '早餐', py: 'zǎocān', vi: 'bữa sáng (ở khách sạn, nhà hàng)' }, { zh: '给', py: 'gěi', vi: 'cho, đưa cho' }
      ],
      grammar: 'Dùng 您 thay 你 khi nói với khách, người lớn tuổi. Số + 楼 chỉ tầng: 三楼 là tầng ba. Ôn 从……到…… (chương 15) để nói khoảng giờ. 给 + người + vật: đưa vật cho ai.',
      sound: 'Phân biệt nín (thanh 2) với nǐ (thanh 3). Trong 客人 kèrén, k bật hơi mạnh. Âm cuối -ai của tái giữ miệng mở rồi khép dần.',
      lessons: [
        L('C1-1', 'Báo số phòng', '楼', 'Khách hỏi phòng ở đâu. Báo lịch sự rằng phòng của khách ở tầng ba.', '您的房间在三楼。', 'Nín de fángjiān zài sān lóu.', 'Phòng của anh/chị ở tầng ba.'),
        L('C1-2', 'Giờ ăn sáng', '客', 'Bảng ở quầy ghi bữa sáng từ 7 đến 9 giờ. Dùng 从 và 到 để báo cho khách.', '早餐从七点到九点。', 'Zǎocān cóng qī diǎn dào jiǔ diǎn.', 'Bữa sáng từ bảy giờ đến chín giờ.'),
        L('C1-3', 'Mời khách ly nước', '客', 'Khách vừa đến mệt. Kể lại: lễ tân đưa cho khách một ly nước. Đặt 给 trước người nhận.', '前台给客人一杯水。', 'Qiántái gěi kèrén yī bēi shuǐ.', 'Lễ tân đưa cho khách một ly nước.'),
        L('C1-4', 'Hỏi tên khách', '您', 'Chào khách và hỏi tên bằng cách nói lịch sự. Đổi 你 thành 您 ở cả hai chỗ.', '您好，请问您叫什么名字？', 'Nín hǎo, qǐngwèn nín jiào shénme míngzi?', 'Chào anh/chị, xin hỏi anh/chị tên gì?')
      ],
      chars: [{ zh: '您', py: 'nín', vi: 'ngài, anh chị', note: '你 ở trên, 心 (trái tim) ở dưới: hỏi người khác “bằng cả tấm lòng”. Mẹo nhớ do bậc cầu đặt.' },
        { zh: '楼', py: 'lóu', vi: 'tầng, tòa nhà', note: '木 bên trái (nhà xưa làm bằng gỗ), 娄 bên phải gợi âm.' },
        { zh: '客', py: 'kè', vi: 'khách', note: '宀 mái nhà ở trên, 各 ở dưới: người đến dưới mái nhà mình là khách.' }],
      fix: 'Nếu viết 你的房间, vẫn đúng nghĩa nhưng kém lịch sự ở quầy lễ tân. Nếu đặt 给 sau vật (给一杯水客人), tách lại thành 给 + người + vật.',
      dictation: { zh: '您的房间在三楼。', py: 'Nín de fángjiān zài sān lóu.' }, pinyin: 'nín', use: 'Viết hai câu báo cho khách tầng phòng và giờ ăn sáng.'
    },
    {
      title: 'Tàu trễ, đến muộn', scene: 'Chuyến tàu của bạn bị trễ. Bạn báo giờ đến, phân biệt “mới đến” (才) với “đã đến sớm” (就) và nhờ giữ phòng.',
      vocab: [
        { zh: '火车', py: 'huǒchē', vi: 'tàu hỏa' }, { zh: '晚点', py: 'wǎndiǎn', vi: 'trễ giờ (tàu, xe, máy bay)' },
        { zh: '才', py: 'cái', vi: 'mới (muộn hơn mong đợi)' }, { zh: '就', py: 'jiù', vi: 'đã, ngay (sớm hơn mong đợi)' },
        { zh: '帮', py: 'bāng', vi: 'giúp' }, { zh: '留', py: 'liú', vi: 'giữ lại, để lại' }, { zh: '留言', py: 'liúyán', vi: 'lời nhắn' }, { zh: '个', py: 'gè', vi: 'cái (lượng từ chung; trong 一个 đọc nhẹ ge)' }
      ],
      grammar: 'Thời gian + 才 + động từ: làm muộn hơn dự kiến (十点才到, không thêm 了). Thời gian + 就 + động từ + 了: làm sớm hơn dự kiến (七点就到了). 请帮我 + việc: nhờ ai làm giúp.',
      sound: 'Phân biệt cái (才, thanh 2) với cài (菜, thanh 4). huǒ trong 火车 có dấu trên o của uo. Trong 晚点 wǎndiǎn, hai thanh 3 liền nhau: đọc gần wándiǎn.',
      lessons: [
        L('C2-1', 'Báo tàu trễ', '火', 'Bạn nhắn cho khách sạn: tàu của mình bị trễ. Dùng 晚点 và kết câu bằng 了.', '我的火车晚点了。', 'Wǒ de huǒchē wǎndiǎn le.', 'Tàu của tôi bị trễ rồi.'),
        L('C2-2', 'Mười giờ mới đến', '才', 'Lẽ ra bạn đến lúc bảy giờ, nhưng mười giờ mới tới. Đặt 才 ngay trước động từ.', '我十点才到。', 'Wǒ shí diǎn cái dào.', 'Mười giờ tôi mới đến.'),
        L('C2-3', 'Bạn đến sớm', '就', 'Ngược lại, bạn của bạn bảy giờ đã đến rồi. Dùng 就 và 了.', '他七点就到了。', 'Tā qī diǎn jiù dào le.', 'Bảy giờ anh ấy đã đến rồi.'),
        L('C2-4', 'Nhờ giữ phòng', '才', 'Viết lời nhờ lễ tân giữ giúp mình một phòng. Mở đầu bằng 请帮我.', '请帮我留一个房间。', 'Qǐng bāng wǒ liú yī ge fángjiān.', 'Xin giữ giúp tôi một phòng.')
      ],
      chars: [{ zh: '火', py: 'huǒ', vi: 'lửa', note: 'Chữ tượng hình ngọn lửa. Viết hai nét nhỏ hai bên trước, rồi phẩy dài và mác.' },
        { zh: '才', py: 'cái', vi: 'mới (muộn)', note: 'Ba nét: ngang, sổ móc, phẩy. Đừng nhầm với 寸.' },
        { zh: '就', py: 'jiù', vi: 'đã, ngay', note: '京 bên trái, 尤 bên phải. Viết hết phần 京 rồi mới sang 尤.' }],
      fix: 'Nếu viết 我十点才到了, bỏ 了: câu với 才 không dùng 了. Nếu lẫn 才 và 就, hỏi lại: sự việc muộn hơn (才) hay sớm hơn (就) so với dự kiến?',
      dictation: { zh: '我十点才到。', py: 'Wǒ shí diǎn cái dào.' }, pinyin: 'huǒchē', use: 'Viết tin nhắn hai câu: tàu trễ và mấy giờ bạn mới đến.'
    },
    {
      title: 'Đồ thất lạc và màu sắc', scene: 'Bạn làm mất ô và túi. Ở quầy đồ thất lạc, bạn tả màu, nói trên đồ có ghi gì và hỏi đã tìm thấy chưa.',
      vocab: [
        { zh: '丢', py: 'diū', vi: 'đánh mất' }, { zh: '找', py: 'zhǎo', vi: 'tìm' }, { zh: '找到', py: 'zhǎodào', vi: 'tìm thấy' },
        { zh: '包', py: 'bāo', vi: 'túi, cặp' }, { zh: '把', py: 'bǎ', vi: 'cái (lượng từ cho đồ có tay cầm: ô, ghế)' },
        { zh: '黑色', py: 'hēisè', vi: 'màu đen' }, { zh: '蓝色', py: 'lánsè', vi: 'màu xanh lam' }, { zh: '和', py: 'hé', vi: 'và' }, { zh: '写着', py: 'xiězhe', vi: 'có ghi, có viết (chữ vẫn còn trên đó)' },
        { zh: '失物', py: 'shīwù', vi: 'đồ thất lạc (失物台: quầy đồ thất lạc)' }, { zh: '来电者', py: 'láidiànzhě', vi: 'người gọi điện đến' }
      ],
      grammar: '是……的 tả đặc điểm: 我的包是蓝色的. Vị trí + 写着 + nội dung: trên đồ vật có ghi gì. Động từ + 到 cho biết đã có kết quả: 找 là tìm, 找到 là tìm thấy. 一把伞 (ô) nhưng 一个包 (túi).',
      sound: 'diū có vần iu, dấu trên u. Phân biệt zhǎo (找) với zǎo (早). zhe trong 写着 đọc nhẹ, ngắn.',
      lessons: [
        L('C3-1', 'Báo mất ô', '丢', 'Bạn để quên ô trên tàu. Báo với quầy rằng mình làm mất một cái ô. Chọn lượng từ 把.', '我丢了一把伞。', 'Wǒ diū le yī bǎ sǎn.', 'Tôi làm mất một cái ô.'),
        L('C3-2', 'Tả màu túi', '色', 'Nhân viên đưa ra một túi đen. Nói túi của bạn màu xanh lam, không phải màu đen.', '我的包是蓝色的，不是黑色的。', 'Wǒ de bāo shì lánsè de, bù shì hēisè de.', 'Túi của tôi màu xanh lam, không phải màu đen.'),
        L('C3-3', 'Dấu nhận biết', '蓝', 'Trên ô của bạn có ghi tên 兰. Dùng 写着 để mô tả.', '伞上写着“兰”。', 'Sǎn shang xiězhe “Lán”.', 'Trên ô có ghi chữ “Lan”.'),
        L('C3-4', 'Hỏi kết quả', '丢', 'Bạn gọi lại hôm sau. Hỏi nhân viên đã tìm thấy chưa.', '你找到了吗？', 'Nǐ zhǎodào le ma?', 'Bạn tìm thấy chưa?')
      ],
      chars: [{ zh: '丢', py: 'diū', vi: 'mất', note: 'Giống chữ 去 (đi) có thêm một nét phẩy trên đầu: đồ đã “đi” mất.' },
        { zh: '蓝', py: 'lán', vi: 'xanh lam', note: '艹 ở trên như trong 茶, 监 ở dưới. Đọc giống 兰 (tên Lan).' },
        { zh: '色', py: 'sè', vi: 'màu', note: 'Phần dưới là 巴, đã gặp ở chân chữ 爸.' }],
      fix: 'Nếu viết 一个伞, đổi thành 一把伞. Nếu nói 我找了 khi đã có đồ trong tay, thêm 到: 我找到了.',
      dictation: { zh: '我丢了一把黑伞。', py: 'Wǒ diū le yī bǎ hēi sǎn.' }, pinyin: 'lánsè', use: 'Viết phiếu tìm đồ: món gì, màu gì, trên đó ghi gì.'
    },
    {
      title: 'Chọn tuyến xe', scene: 'Bạn so hai tuyến đi học: tuyến nào rẻ hơn, tuyến nào không phải đổi xe, rồi chọn một tuyến.',
      vocab: [
        { zh: '线', py: 'xiàn', vi: 'tuyến (xe, tàu)' }, { zh: '换车', py: 'huàn chē', vi: 'đổi xe, chuyển tuyến' },
        { zh: '便宜', py: 'piányi', vi: 'rẻ' }, { zh: '方便', py: 'fāngbiàn', vi: 'tiện' }, { zh: '比', py: 'bǐ', vi: 'hơn (so sánh)' },
        { zh: '但是', py: 'dànshì', vi: 'nhưng' }, { zh: '不用', py: 'bùyòng', vi: 'không cần' }, { zh: '甲', py: 'jiǎ', vi: 'A, thứ nhất (dùng để đặt tên phương án)' },
        { zh: '乙', py: 'yǐ', vi: 'B, thứ hai' }, { zh: '选', py: 'xuǎn', vi: 'chọn' }, { zh: '哪个', py: 'nǎge', vi: 'cái nào' },
        { zh: '大', py: 'dà', vi: 'to, lớn' }, { zh: '小', py: 'xiǎo', vi: 'nhỏ' }, { zh: '小林', py: 'Xiǎo Lín', vi: 'Tiểu Lâm (tên; 小 + họ là cách gọi thân mật)' }
      ],
      grammar: 'A 比 B + tính từ: A hơn B (一号线比二号线便宜). Không thêm 很 sau 比. Ưu điểm + 但是 + nhược điểm. 不用 + động từ: không cần làm.',
      sound: '便 có hai cách đọc: pián trong 便宜, biàn trong 方便. Trong 便宜 piányi, âm thứ hai đọc nhẹ. 比 bǐ thanh 3, khác 笔 bǐ (bút) chỉ ở chữ.',
      lessons: [
        L('C4-1', 'So giá vé', '比', 'Tuyến 1 giá thấp hơn tuyến 2. Nói bằng mẫu A 比 B + tính từ.', '一号线比二号线便宜。', 'Yī hào xiàn bǐ èr hào xiàn piányi.', 'Tuyến số 1 rẻ hơn tuyến số 2.'),
        L('C4-2', 'Không cần đổi xe', '用', 'Đi tàu điện ngầm thì đi thẳng tới trường. Dùng 不用 để nói điều này.', '坐地铁不用换车。', 'Zuò dìtiě bùyòng huàn chē.', 'Đi tàu điện ngầm không cần đổi xe.'),
        L('C4-3', 'Ưu và nhược', '但', 'Xe buýt rẻ nhưng phải đổi xe. Nối hai ý bằng 但是.', '公共汽车便宜，但是要换车。', 'Gōnggòng qìchē piányi, dànshì yào huàn chē.', 'Xe buýt rẻ, nhưng phải đổi xe.'),
        L('C4-4', 'Hỏi bạn chọn tuyến', '比', 'Có hai phương án 甲 và 乙. Hỏi bạn chọn tuyến nào.', '甲线和乙线，你选哪个？', 'Jiǎ xiàn hé yǐ xiàn, nǐ xuǎn nǎge?', 'Tuyến A và tuyến B, bạn chọn cái nào?')
      ],
      chars: [{ zh: '比', py: 'bǐ', vi: 'so, hơn', note: 'Hai chữ 匕 đứng cạnh nhau như hai người đang so chiều cao.' },
        { zh: '但', py: 'dàn', vi: 'nhưng', note: '亻 bên trái, 旦 (mặt trời 日 trên đường chân trời 一) bên phải.' },
        { zh: '用', py: 'yòng', vi: 'dùng, cần', note: 'Năm nét. Khung giống 月 nhưng nét sổ giữa kéo xuyên qua hai nét ngang.' }],
      fix: 'Nếu viết 一号线比二号线很便宜, bỏ 很. Nếu đọc 便宜 thành biànyi, nhắc: “rẻ” là pián, “tiện” mới là biàn.',
      dictation: { zh: '坐地铁不用换车。', py: 'Zuò dìtiě bùyòng huàn chē.' }, pinyin: 'piányi', use: 'So hai cách đến trường của bạn trong một câu có 比 và một câu có 但是.'
    },
    {
      title: 'Kế hoạch thay đổi', scene: 'Bạn định đi chơi nhưng phải lên lớp. Hai bạn đổi lịch, đặt điều kiện khi trời mưa và hẹn ở thư viện.',
      vocab: [
        { zh: '本来', py: 'běnlái', vi: 'vốn định, lúc đầu' }, { zh: '可是', py: 'kěshì', vi: 'nhưng' }, { zh: '得', py: 'děi', vi: 'phải' },
        { zh: '改', py: 'gǎi', vi: 'đổi, sửa' }, { zh: '约', py: 'yuē', vi: 'hẹn' }, { zh: '要是', py: 'yàoshi', vi: 'nếu' },
        { zh: '图书馆', py: 'túshūguǎn', vi: 'thư viện' }, { zh: '咖啡馆', py: 'kāfēiguǎn', vi: 'quán cà phê' }, { zh: '旁边', py: 'pángbiān', vi: 'bên cạnh' }, { zh: '开门', py: 'kāimén', vi: 'mở cửa' }
      ],
      grammar: '本来……可是……: kế hoạch ban đầu và lý do thay đổi. 改到 + thời gian: dời sang. 要是……就……: nếu…thì…. Nơi chốn + 旁边 + 有 + vật: bên cạnh có gì (ôn chương 13).',
      sound: '得 trong 我得上课 đọc děi (phải), khác de trong 跑得快. 改 gǎi thanh 3, 开 kāi thanh 1. 馆 guǎn có dấu trên a của uan.',
      lessons: [
        L('C5-1', 'Kế hoạch ban đầu', '得', 'Bạn vốn định đi nhưng phải lên lớp. Dùng 本来, 可是 và 得.', '我本来想去，可是我得上课。', 'Wǒ běnlái xiǎng qù, kěshì wǒ děi shàngkè.', 'Tôi vốn định đi, nhưng tôi phải lên lớp.'),
        L('C5-2', 'Dời hẹn', '得', 'Đề nghị bạn dời buổi hẹn sang ngày mai. Kết câu bằng 吧.', '我们改到明天吧。', 'Wǒmen gǎi dào míngtiān ba.', 'Chúng mình dời sang ngày mai nhé.'),
        L('C5-3', 'Nếu trời mưa', '图', 'Đặt điều kiện: nếu trời mưa thì ở nhà xem phim. Dùng 要是……就…….', '要是下雨，我们就在家看电影。', 'Yàoshi xiàyǔ, wǒmen jiù zài jiā kàn diànyǐng.', 'Nếu trời mưa, chúng mình ở nhà xem phim.'),
        L('C5-4', 'Chỗ hẹn dự phòng', '边', 'Chỉ cho bạn: cạnh thư viện có một quán cà phê.', '图书馆旁边有一个咖啡馆。', 'Túshūguǎn pángbiān yǒu yī ge kāfēiguǎn.', 'Bên cạnh thư viện có một quán cà phê.')
      ],
      chars: [{ zh: '得', py: 'děi', vi: 'phải', note: '彳 bên trái (hai nét phẩy và một nét sổ). Bên phải là 日, một nét ngang dài và 寸.' },
        { zh: '图', py: 'tú', vi: 'tranh, bản đồ', note: 'Khung 囗 bao ngoài, bên trong là 冬. Viết khung trái và trên, phần trong, rồi đóng đáy sau cùng.' },
        { zh: '边', py: 'biān', vi: 'bên', note: 'Viết 力 trước, bộ 辶 (bước đi) viết sau cùng và đỡ cả chữ.' }],
      fix: 'Nếu đọc 我得上课 thành wǒ de shàngkè, nghe lại: “phải” là děi. Nếu đặt 就 trước chủ ngữ (就我们在家), chuyển 就 xuống sau chủ ngữ: 我们就在家.',
      dictation: { zh: '要是下雨，我们就在家。', py: 'Yàoshi xiàyǔ, wǒmen jiù zài jiā.' }, pinyin: 'túshūguǎn', use: 'Viết tin nhắn dời hẹn: kế hoạch cũ, lý do và giờ mới.'
    },
    {
      title: 'Tin nhắn tổng hợp: sẵn sàng cho chương 21', scene: 'Bài tổng kết bậc cầu. Bạn gửi tin nhắn mới, báo còn chỗ trống, chọn tuyến tiết kiệm rồi tự viết một tin nhắn đổi hẹn hoàn chỉnh.',
      vocab: [
        { zh: '发', py: 'fā', vi: 'gửi (tin nhắn)' }, { zh: '新', py: 'xīn', vi: 'mới' }, { zh: '消息', py: 'xiāoxi', vi: 'tin, tin nhắn' },
        { zh: '空位', py: 'kòngwèi', vi: 'chỗ trống' }, { zh: '能', py: 'néng', vi: 'có thể' }, { zh: '省', py: 'shěng', vi: 'tiết kiệm' },
        { zh: '原来', py: 'yuánlái', vi: 'ban đầu, vốn' }, { zh: '不过', py: 'bùguò', vi: 'có điều, nhưng' }
      ],
      grammar: '给 + người + 发 + tin: gửi tin cho ai. 能 + động từ: có thể (làm được trong điều kiện này). Ôn 才, 就, 要是……就……, 改到 trong một tin nhắn dài.',
      sound: 'xiāoxi: âm thứ hai đọc nhẹ. néng kết thúc bằng -eng, khác nén. Phân biệt kòng (空, rảnh, trống) với kōng (trống rỗng) đã gặp ở chương 19.',
      lessons: [
        L('C6-1', 'Gửi tin mới', '发', 'Báo với bạn rằng bạn vừa gửi cho họ một tin nhắn mới. Dùng 给……发.', '我给你发了一个新消息。', 'Wǒ gěi nǐ fā le yī ge xīn xiāoxi.', 'Tôi đã gửi cho bạn một tin nhắn mới.'),
        L('C6-2', 'Còn chỗ trống', '新', 'Quán cà phê báo còn chỗ. Viết lại thông báo ngắn.', '咖啡馆有空位。', 'Kāfēiguǎn yǒu kòngwèi.', 'Quán cà phê còn chỗ trống.'),
        L('C6-3', 'Tuyến tiết kiệm', '能', 'Đi tuyến 乙 thì đỡ được hai tệ. Dùng 能 và 省.', '坐乙线能省两块钱。', 'Zuò yǐ xiàn néng shěng liǎng kuài qián.', 'Đi tuyến B có thể tiết kiệm hai tệ.'),
        L('C6-4', 'Thử thách: tin nhắn đổi hẹn', '能', 'Viết tin nhắn hoàn chỉnh: tàu trễ, mười giờ mới đến; nếu bạn không rảnh thì dời sang ngày mai. Đây là cửa vào chương 21.', '我的火车晚点了，我十点才到。要是你没空，我们就改到明天吧。', 'Wǒ de huǒchē wǎndiǎn le, wǒ shí diǎn cái dào. Yàoshi nǐ méi kòng, wǒmen jiù gǎi dào míngtiān ba.', 'Tàu của tôi bị trễ, mười giờ tôi mới đến. Nếu bạn không rảnh, mình dời sang ngày mai nhé.')
      ],
      chars: [{ zh: '发', py: 'fā', vi: 'gửi, phát', note: 'Năm nét. Chấm cuối cùng ở góc trên bên phải, viết sau cùng.' },
        { zh: '新', py: 'xīn', vi: 'mới', note: '亲 bên trái, 斤 bên phải (斤 đã gặp trong 听).' },
        { zh: '能', py: 'néng', vi: 'có thể', note: 'Bên trái 厶 trên 月. Bên phải hai chữ 匕 chồng lên nhau, giống nửa chữ 比.' }],
      fix: 'Nếu viết 我发给你一个新消息, câu vẫn hiểu được; mẫu của bài là 我给你发了. Ở bài thử thách, kiểm tra đủ bốn ý: tàu trễ, giờ đến, điều kiện, giờ mới.',
      dictation: { zh: '咖啡馆有空位。', py: 'Kāfēiguǎn yǒu kòngwèi.' }, pinyin: 'xiāoxi', use: 'Tự viết tin nhắn 30–40 chữ đổi hẹn vì đến muộn.'
    }
  ].map(function (c, i) {
    var k = i + 1;
    c.key = 'c' + k; c.bridge = true; c.n = k;
    c.sheet = { n: 'C' + k, title: c.title, py: c.pinyin, chars: c.chars.map(function (x) { return { zh: x.zh, py: x.py, vi: x.vi }; }), use: c.use };
    c.sheetDictation = c.dictation; delete c.dictation;
    c.cards = c.chars.map(function (x) { return x.zh + ' ' + x.py + ' — ' + x.vi + '. ' + x.note; });
    delete c.chars; delete c.pinyin; delete c.use;
    return c;
  });
}());
