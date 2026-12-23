/* Câu tự kiểm tra của trang ôn nhanh Tiếng Anh 12 (tieng-anh-on-nhanh.html) và trang môn tieng-anh.html. Câu tự soạn, không lấy từ sách hay đề.
   Mỗi khóa ứng với một ô data-quiz trong trang. correct = vị trí phương án đúng (0–3).
   [[...]] là phần gạch chân. Đừng viết chữ liền số (kiểu V3): js/engine.js sẽ biến thành chỉ số dưới. */
window.ONNHANH = {
  u1: [
    { type: 'mcq', text: 'At 9 p.m. last night, we ______ a documentary about General Vo Nguyen Giap.', options: ['watched', 'were watching', 'have watched', 'are watching'], correct: 1,
      explain: 'at 9 p.m. last night là một thời điểm rõ ràng trong quá khứ, lúc đó việc đang diễn ra: was / were + V-ing.' },
    { type: 'mcq', text: 'She ______ her whole life to teaching children in remote areas.', options: ['admired', 'resigned', 'devoted', 'attended'], correct: 2,
      explain: 'devote sth to V-ing: dành hết, cống hiến cho việc gì.' },
    { type: 'mcq', text: 'Steve Jobs dropped ______ college after only one semester.', options: ['out of', 'out', 'off', 'away'], correct: 0,
      explain: 'drop out of + nơi học: bỏ học giữa chừng. Có danh từ phía sau thì phải đủ out of.' },
    { type: 'mcq', text: 'While they ______ in the park, they ______ an old friend.', options: ['walked – were meeting', 'were walking – were meeting', 'are walking – met', 'were walking – met'], correct: 3,
      explain: 'Việc đang diễn ra (đi dạo) dùng quá khứ tiếp diễn, việc chen ngang (gặp bạn) dùng quá khứ đơn.' }
  ],
  u2: [
    { type: 'mcq', text: 'Ao dai is the traditional ______ of Vietnamese women.', options: ['custom', 'costume', 'cuisine', 'origin'], correct: 1,
      explain: 'costume: trang phục. custom là phong tục, cuisine là ẩm thực, origin là nguồn gốc.' },
    { type: 'mcq', text: 'Rice is the ______ food in many Asian countries; people eat it almost every day.', options: ['staple', 'anxious', 'confusing', 'captivating'], correct: 0,
      explain: 'staple food: lương thực chính, thứ người ta ăn hằng ngày.' },
    { type: 'mcq', text: 'My cousin is studying in ______ US, and she can play ______ piano very well.', options: ['Ø – a', 'a – the', 'Ø – the', 'the – the'], correct: 3,
      explain: 'Tên nước có States, Kingdom đi với the: the US, the UK. Chơi nhạc cụ: play the piano.' },
    { type: 'mcq', text: 'She is ______ honest girl who wants to study at ______ university in Hue.', options: ['a – an', 'an – an', 'an – a', 'a – a'], correct: 2,
      explain: 'Chọn theo âm đọc: honest có h câm nên bắt đầu bằng nguyên âm (an); university bắt đầu bằng âm /j/ nên dùng a.' }
  ],
  u3: [
    { type: 'mcq', text: 'Our future depends ______ how we treat the planet today.', options: ['in', 'for', 'about', 'on'], correct: 3,
      explain: 'depend on: phụ thuộc vào.' },
    { type: 'mcq', text: 'My neighbours throw food waste and glass into the same bin, ______ makes recycling harder.', options: ['that', 'what', 'which', 'who'], correct: 2,
      explain: 'Có dấu phẩy và chỗ trống thay cho cả câu trước (việc bỏ chung rác) nên dùng which.' },
    { type: 'mcq', text: 'Fruit peel ______ quickly in soil, while plastic may take hundreds of years.', options: ['decomposes', 'contaminates', 'rinses out', 'relies on'], correct: 0,
      explain: 'decompose: phân hủy. contaminate (làm nhiễm bẩn) phải có tân ngữ.' },
    { type: 'mcq', text: 'Please ______ the milk cartons before you put them in the recycling bin.', options: ['look after', 'rinse out', 'depend on', 'work out'], correct: 1,
      explain: 'rinse out: tráng sạch. look after là chăm sóc, work out là tìm ra cách.' }
  ],
  u4: [
    { type: 'mcq', text: 'This is the first time my grandparents ______ by metro.', options: ['travelled', 'had travelled', 'have travelled', 'are travelling'], correct: 2,
      explain: 'This is the first time + S + have / has + phân từ hai.' },
    { type: 'mcq', text: 'The more people move to big cities, ______ housing becomes.', options: ['more expensive', 'the more expensive', 'the most expensive', 'the expensive'], correct: 1,
      explain: 'Càng … càng: The + so sánh hơn + S + V, the + so sánh hơn + S + V. Cả hai vế đều có the.' },
    { type: 'mcq', text: 'Many young couples can’t ______ to buy a flat in the city centre.', options: ['afford', 'expand', 'employ', 'rely'], correct: 0,
      explain: 'can’t afford to V: không đủ tiền để làm gì.' },
    { type: 'mcq', text: 'The city has expanded rapidly ______ the past ten years.', options: ['since', 'ago', 'at', 'over'], correct: 3,
      explain: 'over the past ten years: trong mười năm qua, đi với hiện tại hoàn thành. since phải đi với một mốc: since 2016.' }
  ],
  u5: [
    { type: 'mcq', text: 'My sister followed in our father’s ______ and became a firefighter.', options: ['footprints', 'footsteps', 'shifts', 'wages'], correct: 1,
      explain: 'follow in sb’s footsteps: nối nghiệp ai. footprint là dấu chân.' },
    { type: 'mcq', text: '______ the job is stressful, she finds it very rewarding.', options: ['Despite', 'However', 'Although', 'Because of'], correct: 2,
      explain: 'Sau chỗ trống là S + V và hai vế trái nhau nên dùng although. despite và because of đi với danh từ hoặc V-ing.' },
    { type: 'mcq', text: 'He had little experience; ______, he got the job because of his positive attitude.', options: ['although', 'but', 'so', 'however'], correct: 3,
      explain: 'Đứng giữa dấu chấm phẩy và dấu phẩy là however. but, so chỉ có dấu phẩy phía trước.' },
    { type: 'mcq', text: 'There are two ______ for part-time waiters at this café, so I’m going to send an application letter.', options: ['vacancies', 'bonuses', 'wages', 'customers'], correct: 0,
      explain: 'vacancy: vị trí còn trống. Có chỗ trống thì mới gửi thư xin việc.' }
  ],
  d6: [
    { type: 'mcq', text: 'We are looking for volunteers ______ in protecting the environment.', options: ['interest', 'interested', 'interesting', 'interests'], correct: 1,
      explain: 'Rút gọn từ volunteers who are interested in …: quan tâm đến việc gì.' },
    { type: 'mcq', text: 'Join our ______ this weekend!', options: ['green living workshop free', 'workshop free green living', 'green free living workshop', 'free green living workshop'], correct: 3,
      explain: 'Danh từ chính (workshop) đứng cuối, danh từ phụ (green living) đứng ngay trước nó, tính từ (free) đứng đầu.' },
    { type: 'mcq', text: '______ throwing old clothes away, donate them to our charity shop.', options: ['Despite', 'Because', 'Instead of', 'However'], correct: 2,
      explain: 'Sau chỗ trống là V-ing và nghĩa là “thay vì vứt đi, hãy tặng”: instead of.' },
    { type: 'mcq', text: 'If you have ______ questions, please contact us by email.', options: ['any other', 'another', 'others', 'every'], correct: 0,
      explain: 'questions là số nhiều. another và every đi với danh từ số ít, others đứng một mình.' }
  ],
  d7: [
    { type: 'mcq', text: 'Sắp xếp thành hội thoại đúng:\na. Nam: Great! Let’s meet at the school gate at 7 a.m.\nb. Nam: Would you like to join our beach clean-up this Sunday?\nc. Mai: I’d love to. What time does it start?', options: ['b – c – a', 'c – b – a', 'a – c – b', 'b – a – c'], correct: 0,
      explain: 'Lời mời (b) mở đầu, Mai nhận lời và hỏi giờ (c), Nam trả lời giờ hẹn (a).' },
    { type: 'mcq', text: '______, many young people hope to find better-paid jobs.', options: ['They move to big cities', 'Moved to big cities', 'Moving to big cities', 'Big cities are moving'], correct: 2,
      explain: 'Sau dấu phẩy đã có S + V nên phía trước chỉ cần cụm V-ing. Người chuyển lên thành phố chính là many young people nên câu đúng.' },
    { type: 'mcq', text: 'The workshop, ______, attracted more than 200 students.', options: ['was held in the school hall', 'which was held in the school hall', 'it was held in the school hall', 'held it in the school hall'], correct: 1,
      explain: 'Câu đã có động từ chính attracted, phần chen giữa hai dấu phẩy phải là mệnh đề quan hệ.' }
  ],
  d8: [
    { type: 'mcq', text: 'What is the passage mainly about?', options: ['How to find a well-paid job in the city', 'Why the countryside is better than the city', 'The history of metro lines', 'Problems facing newcomers to cities and one possible solution'], correct: 3,
      explain: 'Bài nêu khó khăn (nhà đắt, kẹt xe) rồi một cách giải quyết (nhà giá rẻ gần metro). Ba phương án kia chỉ chạm một chi tiết hoặc không có trong bài.' },
    { type: 'mcq', text: 'The word “ease” is CLOSEST in meaning to ______.', options: ['increase', 'reduce', 'ignore', 'discuss'], correct: 1,
      explain: 'Thay vào câu: để làm nhẹ bớt các vấn đề này, tức là reduce.' },
    { type: 'mcq', text: 'The word “They” refers to ______.', options: ['big cities', 'better-paid jobs', 'newcomers', 'workplaces'], correct: 2,
      explain: 'Nhìn lên câu trước: người phải ở phòng nhỏ, xa chỗ làm là newcomers. Họ cũng là người mất nhiều giờ trên đường.' }
  ],
  d9: [
    { type: 'mcq', text: 'Phần gạch chân của từ nào đọc khác các từ còn lại?', options: ['cr[[ow]]d', 'd[[ow]]ntown', 'gr[[ow]]th', 'br[[ow]]n'], correct: 2,
      explain: 'growth đọc /əʊ/, ba từ kia đọc /aʊ/.' },
    { type: 'mcq', text: 'Phần gạch chân của từ nào đọc khác các từ còn lại?', options: ['admir[[ed]]', 'devot[[ed]]', 'adopt[[ed]]', 'expand[[ed]]'], correct: 0,
      explain: 'Sau t và d, đuôi -ed đọc /ɪd/: devoted, adopted, expanded. admired đọc /d/.' },
    { type: 'mcq', text: 'Từ nào có trọng âm chính khác các từ còn lại?', options: ['admire', 'expand', 'employ', 'custom'], correct: 3,
      explain: 'custom là danh từ hai âm tiết, nhấn âm 1. Ba động từ kia nhấn âm 2.' },
    { type: 'mcq', text: 'Từ nào có trọng âm chính khác các từ còn lại?', options: ['diversity', 'origin', 'identity', 'proportion'], correct: 1,
      explain: 'origin nhấn âm 1. diversity, identity nhấn ngay trước đuôi -ity, proportion nhấn ngay trước đuôi -tion: đều là âm 2.' }
  ]
};
