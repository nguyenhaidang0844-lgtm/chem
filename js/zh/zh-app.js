/* Giao diện học tiếng Trung: lộ trình 44 chương, bài học tương tác, tập viết chữ Hán
   (xem mẫu → đồ → che mẫu), ôn ngắt quãng, trò chơi, tem và huy hiệu.
   Tiến độ lưu trong trình duyệt (localStorage, khóa zh.v1). */
(function () {
  'use strict';
  var BOOK = window.ZH_BOOK, Z = window.ZH, HW = window.HanziWriter;
  var C = BOOK.chapters, app = document.getElementById('app');
  var KEY = 'zh.v1';

  // ---------- Lưu tiến độ ----------
  var P = (function () { try { var s = JSON.parse(localStorage.getItem(KEY)); if (s && s.v === 1) return Object.assign(Z.newProfile(), s); } catch (e) { /* bỏ qua */ } return Z.newProfile(); }());
  P.lessonReview = P.lessonReview || {};
  function save() { try { localStorage.setItem(KEY, JSON.stringify(P)); } catch (e) { /* bỏ qua */ } }

  // ---------- Tiện ích ----------
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel, r) { return (r || document).querySelector(sel); }
  function $$(sel, r) { return Array.prototype.slice.call((r || document).querySelectorAll(sel)); }
  var HAN = /[㐀-鿿]/;
  function zhOnly(s) { return (String(s).match(/[㐀-鿿0-9，。、；：！？“”%％]+/g) || []).join('，'); }
  function chOf(lessonN) { return C[Math.floor((lessonN - 1) / 4)]; }
  var LEVELS = [
    { n: 1, name: 'Làm quen', from: 1, to: 8, goal: 'Nghe món và người thân, viết pinyin và chữ đơn.' },
    { n: 2, name: 'Sơ cấp', from: 9, to: 20, goal: 'Tự xử lý một ngày đi học, mua sắm, hẹn gặp.' },
    { n: 3, name: 'Giao tiếp độc lập', from: 21, to: 24, goal: 'Viết tin nhắn 40–60 chữ, xác nhận hẹn khi có thay đổi.' },
    { n: 4, name: 'Kể và giải thích', from: 25, to: 28, goal: 'Viết 80–120 chữ, kể lại 90 giây.' },
    { n: 5, name: 'Phân tích', from: 29, to: 32, goal: 'Viết 140–200 chữ cân nhắc hai phía.' },
    { n: 6, name: 'Học thuật', from: 33, to: 36, goal: 'Báo cáo 250–350 chữ, bảo vệ phương pháp.' },
    { n: 7, name: 'Nghề nghiệp', from: 37, to: 40, goal: 'Biên bản 260–380 chữ, sửa theo tin mới.' },
    { n: 8, name: 'Master', from: 41, to: 44, goal: 'Viết tay 600–900 chữ, bảo vệ 5 phút.' }
  ];
  var CHALLENGE = { 16: 'Biển tên ở quán', 32: 'Trang lịch gia đình', 48: 'Hóa đơn tự viết', 64: 'Bưu thiếp đường đi', 80: 'Một buổi hẹn trọn vẹn' };

  // từ điển chữ/từ để tách mảnh và tra nhanh
  var DICT = {}, CHARINFO = {};
  C.forEach(function (c) {
    (c.vocab || []).forEach(function (v) { if (v.zh) { DICT[v.zh] = v; if (v.zh.length === 1 && !CHARINFO[v.zh]) CHARINFO[v.zh] = { py: v.py, vi: v.vi, ch: c.n }; } });
    (c.sheet.chars || []).forEach(function (x) { CHARINFO[x.zh] = Object.assign({ py: x.py, vi: x.vi, ch: c.n }, CHARINFO[x.zh] && CHARINFO[x.zh].note ? { note: CHARINFO[x.zh].note } : {}); });
    (c.cards || []).forEach(function (t) { var z = t.charAt(0); if (HAN.test(z)) { CHARINFO[z] = CHARINFO[z] || { ch: c.n }; CHARINFO[z].note = t.replace(/^\S+ \S+ — /, ''); } });
    if (c.cardNote) (c.chars || []).forEach(function (x) { CHARINFO[x.zh] = CHARINFO[x.zh] || { py: x.py, vi: x.vi, ch: c.n }; CHARINFO[x.zh].note = c.cardNote; });
  });

  // ---------- Giọng đọc ----------
  var voice = null, voiceTried = false;
  function pickVoice() {
    if (!('speechSynthesis' in window)) return null;
    var vs = speechSynthesis.getVoices();
    voice = vs.filter(function (v) { return /^zh[-_]CN/i.test(v.lang); })[0] || vs.filter(function (v) { return /^zh/i.test(v.lang) || /Chinese|中文|普通话/.test(v.name); })[0] || null;
    return voice;
  }
  if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  function speak(text, rate) {
    if (!('speechSynthesis' in window)) { toast('Trình duyệt này không có giọng đọc. Hãy nhờ người đọc giúp.'); return; }
    if (!voice) pickVoice();
    if (!voice && !voiceTried) { voiceTried = true; toast('Máy chưa có giọng tiếng Trung; trình duyệt sẽ đọc bằng giọng mặc định. Trên Windows: Cài đặt › Thời gian & ngôn ngữ › Giọng nói › thêm tiếng Trung.'); }
    speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(String(text).replace(/[“”]/g, ''));
    u.lang = 'zh-CN'; if (voice) u.voice = voice; u.rate = rate || 0.8;
    speechSynthesis.speak(u);
  }

  // ---------- Thông báo, thưởng ----------
  function toast(msg, kind) {
    var t = document.createElement('div'); t.className = 'zt ' + (kind || ''); t.innerHTML = msg;
    var box = $('#ztoasts') || (function () { var b = document.createElement('div'); b.id = 'ztoasts'; b.setAttribute('aria-live', 'polite'); document.body.appendChild(b); return b; }());
    box.appendChild(t); setTimeout(function () { t.classList.add('out'); }, 3600); setTimeout(function () { t.remove(); }, 4100);
  }
  function burst(x, y) {
    var b = document.createElement('div'); b.className = 'burst'; b.style.left = x + 'px'; b.style.top = y + 'px';
    for (var i = 0; i < 14; i++) { var s = document.createElement('i'); s.style.setProperty('--a', (i * 360 / 14) + 'deg'); s.style.setProperty('--d', (40 + (i % 3) * 22) + 'px'); b.appendChild(s); }
    document.body.appendChild(b); setTimeout(function () { b.remove(); }, 900);
  }
  function award(xp, why, ev) {
    var before = Z.level(P.xp).n;
    Z.addXp(P, xp);
    var got = Z.evalBadges(P);
    save(); hud();
    toast('<b>+' + xp + ' XP</b> ' + esc(why || ''), 'good');
    if (ev && ev.clientX) burst(ev.clientX, ev.clientY);
    var after = Z.level(P.xp);
    if (after.n > before) toast('Lên cấp ' + after.n + ': <b>' + esc(after.name) + '</b>', 'lv');
    got.forEach(function (b) { toast('Huy hiệu mới: <b>' + esc(b.name) + '</b> · ' + esc(b.desc), 'lv'); });
    var d = P.days[Z.today()] || 0;
    if (d >= P.goal && d - xp < P.goal) toast('Đạt mục tiêu hôm nay (' + P.goal + ' XP). Chuỗi ' + Z.streak(P) + ' ngày!', 'lv');
  }

  // ---------- Khung trang ----------
  function hud() {
    var h = $('#hud'); if (!h) return;
    var lv = Z.level(P.xp), d = P.days[Z.today()] || 0, pct = Math.min(1, d / P.goal);
    h.innerHTML =
      '<span class="hud-i" title="Chuỗi ngày học"><b class="pix">' + Z.streak(P) + '</b> ngày</span>' +
      '<span class="hud-i ring" title="Mục tiêu hôm nay: ' + d + '/' + P.goal + ' XP" style="--p:' + (pct * 100) + '%"><b class="pix">' + d + '</b>/' + P.goal + '</span>' +
      '<span class="hud-i" title="' + esc(lv.name) + '">Cấp <b class="pix">' + lv.n + '</b> · <b class="pix">' + P.xp + '</b> XP</span>';
  }
  function shell(inner, crumbs) {
    app.innerHTML =
      '<header class="topbar"><div class="wrap topbar-in">' +
      '<a class="logo" href="#/" style="color:#fff;text-decoration:none"><span class="zlogo" aria-hidden="true">中</span><span>Tiếng Trung</span></a>' +
      '<div class="tb-right"><div id="hud" class="hud"></div><a class="link" href="index.html" style="color:#fff">Môn học</a></div>' +
      '</div></header>' +
      (crumbs ? '<nav class="wrap zcrumb">' + crumbs + '</nav>' : '') +
      '<main class="wrap zmain">' + inner + '</main>' +
      '<footer class="wrap zfoot">Nội dung từ <i>Giáo trình tiếng Trung 176 bài</i> và <i>Vở tập viết 44 phiếu</i>, đã kiểm tra và sửa (<a href="#/kiem-tra">xem báo cáo</a>). Thứ tự nét: Hanzi Writer (dữ liệu Make Me a Hanzi). Giọng đọc: giọng tiếng Trung có sẵn trong trình duyệt.</footer>';
    hud(); window.scrollTo(0, 0);
  }

  // ---------- Trang chủ: bản đồ khu phố ----------
  function lessonsDone(c) { return c.lessons.filter(function (l) { return P.lessons[l.n]; }).length; }
  function nextLesson() { for (var i = 1; i <= 176; i++) if (!P.lessons[i]) return i; return 176; }
  function dueChars() { var d = Z.today(); return Object.keys(P.chars).filter(function (z) { return Z.isDue(P.chars[z].srs, d); }); }
  function dueLessons() { var d = Z.today(); return Object.keys(P.lessonReview).filter(function (n) { return Z.isDue(P.lessonReview[n], d); }).map(Number); }

  function viewHub() {
    var lv = Z.level(P.xp), nx = nextLesson(), nc = chOf(nx), due = dueChars().length + dueLessons().length;
    var d = P.days[Z.today()] || 0;
    var h = '<section class="zhero">' +
      '<div><span class="chip dark">44 chương · 176 bài · 131 chữ tập viết</span>' +
      '<h1>Khu phố<br><em>tiếng Trung</em></h1>' +
      '<p>Mỗi bài là một việc nhỏ ở khu phố: gọi trà, ghi lịch hẹn, chỉ đường. Nghe, viết pinyin, tập chữ Hán theo nét rồi che mẫu tự viết. Làm đúng nhận XP, giữ chuỗi ngày và sưu tầm tem.</p>' +
      '<div class="hero-cta"><a class="btn" href="#/c/' + nc.n + '/' + nx + '">' + (nx === 1 && !P.lessons[1] ? 'Bắt đầu bài 01' : 'Tiếp tục bài ' + nx) + '</a>' +
      '<a class="btn dark" href="#/viet">Tập viết chữ Hán</a>' +
      '<a class="btn ghost2" href="#/on">Ôn hôm nay' + (due ? ' <span class="pill">' + due + '</span>' : '') + '</a></div></div>' +
      '<div class="zstat">' +
      '<div class="zlv"><div class="pix big">' + lv.n + '</div><div><b>' + esc(lv.name) + '</b><div class="bar"><i style="width:' + Math.round(lv.pct * 100) + '%"></i></div><small>' + P.xp + (lv.to ? ' / ' + lv.to : '') + ' XP</small></div></div>' +
      '<div class="zrow"><div class="ring big" style="--p:' + Math.min(100, d / P.goal * 100) + '%"><b class="pix">' + d + '</b><small>/' + P.goal + ' XP</small></div>' +
      '<div><b class="pix big2">' + Z.streak(P) + '</b> ngày liên tiếp<br><small>Mục tiêu mỗi ngày: <select id="goal">' + [20, 30, 50, 80].map(function (g) { return '<option' + (g === P.goal ? ' selected' : '') + '>' + g + '</option>'; }).join('') + '</select> XP</small></div></div>' +
      '</div></section>';

    h += '<section class="zsec"><h2 class="sec-title">Lộ trình 8 cấp</h2><p class="muted">Người mới bắt đầu từ bài 01. Đã học tới gia đình và sở hữu (Duolingo “Phần 1, Cửa 5”) có thể vào thẳng <a href="#/c/6">chương 6</a>. Chương 1–20 là 80 bài nền tảng; chương 21–44 là 96 bài mở rộng.</p>';
    LEVELS.forEach(function (L) {
      var chs = C.slice(L.from - 1, L.to), done = chs.reduce(function (s, c) { return s + lessonsDone(c); }, 0), tot = chs.length * 4;
      h += '<div class="zlevel' + (done === tot ? ' full' : '') + '"><div class="zlevel-h"><span class="tag">Cấp ' + L.n + '</span><h3>' + L.name + '</h3><small>' + esc(L.goal) + '</small><span class="zcount pix">' + done + '/' + tot + '</span></div>';
      if (L.n === 3) h += '<p class="zwarn"><b>Bậc cầu.</b> Từ chương 21, ngữ liệu dùng nhiều chữ chưa được dạy (giáo trình chỉ giải nghĩa 3 từ mỗi chương). Bấm vào bất kỳ chữ nào để nghe và tập viết; nên ôn hết chữ của chương 1–20 trước.</p>';
      h += '<div class="zmap">';
      chs.forEach(function (c) {
        var k = lessonsDone(c), chars = c.sheet.chars.map(function (x) { return x.zh; }).join('');
        h += '<a class="ztile' + (k === 4 ? ' done' : k ? ' part' : '') + '" href="#/c/' + c.n + '"><span class="no pix">' + ('0' + c.n).slice(-2) + '</span><span class="zh">' + esc(chars) + '</span><span class="t">' + esc(c.title) + '</span><span class="dots">' + c.lessons.map(function (l) { return '<i class="' + (P.lessons[l.n] ? 'on' : '') + (CHALLENGE[l.n] ? ' star' : '') + '"></i>'; }).join('') + '</span>' + (k === 4 ? '<span class="stamp">印</span>' : '') + '</a>';
      });
      h += '</div></div>';
    });
    h += '</section>';

    h += '<section class="zsec zgrid2"><div class="card"><span class="chap">Trò chơi</span><h3>Luyện tai, luyện mắt</h3><p>Quán trà 60 giây: nghe khách gọi món, chọn đúng chữ. Săn thanh điệu: nghe và chọn thanh 1–4. Đều tính XP.</p><div class="cardfoot"><a class="btn small" href="#/choi">Vào chơi</a></div></div>' +
      '<div class="card"><span class="chap">Bộ sưu tập</span><h3>Tem và huy hiệu</h3>' + stampsHtml() + '<div class="badges">' + Z.BADGES.map(function (b) { return '<span class="badge-z' + (P.badges[b.id] ? ' on' : '') + '" title="' + esc(b.name + ': ' + b.desc) + '"><b>' + b.icon + '</b><small>' + esc(b.name) + '</small></span>'; }).join('') + '</div></div></section>';
    h += '<section class="zsec"><div class="card mixz"><span class="chap">Kiểm tra giáo trình</span><h3>Đã sửa ' + BOOK.fixes.length + ' lỗi, còn ' + FINDINGS.length + ' điểm cần biết</h3><p>Mâu thuẫn chữ tập viết, chữ dùng trước khi dạy, độ vênh giữa chương 20 và 21, mục tiêu viết 600–900 chữ khi chỉ có 131 chữ được luyện…</p><div class="cardfoot"><a class="btn small" href="#/kiem-tra">Xem báo cáo</a> <button class="link" id="reset" style="color:var(--muted)">Xóa tiến độ</button></div></div></section>';
    shell(h);
    $('#goal').onchange = function () { P.goal = +this.value; save(); viewHub(); };
    $('#reset').onclick = function () { if (confirm('Xóa toàn bộ XP, tem và tiến độ tập viết trên máy này?')) { P = Z.newProfile(); P.lessonReview = {}; save(); viewHub(); } };
    $$('.stampbox').forEach(function (s) { s.onclick = function () { speak(s.getAttribute('data-say')); }; });
  }
  function stampsHtml() {
    var h = '<div class="stamps">';
    Object.keys(CHALLENGE).forEach(function (n) {
      var l = chOf(+n).lessons[(n - 1) % 4], on = !!P.lessons[n];
      h += '<button class="stampbox' + (on ? ' on' : '') + '" ' + (on ? 'data-say="' + esc(l.zh) + '" title="Chạm để nghe lại: ' + esc(l.zh) + '"' : 'disabled title="Hoàn thành bài ' + n + ' để nhận tem"') + '><b>' + n + '</b><small>' + esc(CHALLENGE[n]) + '</small></button>';
    });
    LEVELS.forEach(function (L) {
      var all = true; for (var i = (L.from - 1) * 4 + 1; i <= L.to * 4; i++) if (!P.lessons[i]) all = false;
      h += '<span class="stampbox lvl' + (all ? ' on' : '') + '" title="Hoàn thành cấp ' + L.n + '"><b>C' + L.n + '</b><small>' + esc(L.name) + '</small></span>';
    });
    return h + '</div>';
  }

  // ---------- Chương ----------
  function clickableZh(s) {
    return esc(s).replace(/[㐀-鿿]/g, function (z) { return '<span class="hz" data-z="' + z + '">' + z + '</span>'; });
  }
  function vocabCard(v) {
    if (!v.zh) return '<span class="vc grp"><b>' + esc(v.group || v.raw) + '</b><small>' + esc(v.vi || '') + '</small></span>';
    return '<button class="vc" data-say="' + esc(v.zh) + '"><b class="zh">' + esc(v.zh) + '</b><span class="py">' + esc(v.py) + '</span><small>' + esc(v.vi) + (v.added ? ' <em class="added" title="Bổ sung khi kiểm tra giáo trình">bổ sung</em>' : '') + '</small></button>';
  }
  function viewChapter(n, focus) {
    var c = C[n - 1]; if (!c) return viewHub();
    var L = LEVELS.filter(function (x) { return n >= x.from && n <= x.to; })[0];
    var chars = c.sheet.chars.map(function (x) { return x.zh; }).join('');
    var h = '<section class="zch-head"><div><span class="tag">Cấp ' + L.n + ' · ' + L.name + '</span><h1><span class="pix">' + ('0' + n).slice(-2) + '</span> ' + esc(c.title) + '</h1>' +
      '<p>' + esc(c.scene || 'Bài ' + c.lessons[0].n + '–' + c.lessons[3].n + '. Đọc ngữ liệu, làm bốn nhiệm vụ rồi tự đối chiếu với mốc mẫu.') + '</p></div>' +
      '<div class="zch-write"><small>Chữ tập viết của phiếu ' + n + '</small><div class="big-zh">' + esc(chars) + '</div><a class="btn small" href="#/viet/' + encodeURIComponent(chars) + '?c=' + n + '">Tập viết ngay</a> <a class="link" href="#/in/' + n + '">In phiếu</a></div></section>';

    if (n <= 20) {
      h += '<section class="zsec"><h2 class="sec-title">Từ và mẫu câu <small class="muted">bấm để nghe</small></h2><div class="vcs">' + c.vocab.map(vocabCard).join('') + '</div>' +
        '<div class="note"><b>Mẫu câu.</b> ' + clickableZh(c.grammar) + '</div><div class="note sound"><b>Nghe và đọc.</b> ' + clickableZh(c.sound) + '</div></section>';
    } else {
      h += '<section class="zsec"><h2 class="sec-title">Ngữ liệu tình huống <small class="muted">bấm một chữ để nghe và tập viết</small></h2>' +
        c.texts.map(function (t) { var m = t.match(/^([A-D])\. ([\s\S]*)$/); var body = m ? m[2] : t; return '<div class="ztext"><button class="say" data-say="' + esc(zhOnly(body)) + '" aria-label="Nghe đoạn ' + (m ? m[1] : '') + '">▶</button><b>' + (m ? m[1] : '') + '</b><p>' + clickableZh(body) + '</p></div>'; }).join('') +
        '<div class="vcs">' + c.vocab.map(vocabCard).join('') + '</div><div class="note"><b>Cách dùng và đọc.</b> ' + clickableZh(c.grammar) + '</div></section>';
    }

    h += '<section class="zsec"><h2 class="sec-title">Bốn bài thực hành</h2><div class="lessons">' + c.lessons.map(lessonHtml).join('') + '</div></section>';

    h += '<section class="zsec"><h2 class="sec-title">Thẻ chữ để tập viết</h2><div class="zcards">';
    c.sheet.chars.forEach(function (x) {
      var info = CHARINFO[x.zh] || {}, st = P.chars[x.zh];
      h += '<a class="zcard" href="#/viet/' + encodeURIComponent(x.zh) + '?c=' + n + '"><span class="big-zh">' + x.zh + '</span><span><b>' + esc(x.py) + '</b> — ' + esc(x.vi) + '<small>' + esc(info.note || '') + '</small></span><span class="stars">' + starStr(st ? st.best : 0) + '</span></a>';
    });
    h += '</div>';
    if (c.fix) h += '<div class="note tip"><b>Sửa lỗi thường gặp.</b> ' + clickableZh(c.fix) + '</div>';
    if (c.writePrompt) h += '<div class="note tip"><b>Dùng chữ vừa viết.</b> ' + esc(c.writePrompt) + '</div>';
    h += '</section>';

    var dic = c.sheetDictation || c.dictation;
    if (dic) h += '<section class="zsec"><h2 class="sec-title">Chính tả phiếu ' + n + '</h2><div class="dict"><button class="btn small" data-say="' + esc(dic.zh) + '">▶ Nghe</button><button class="btn small dark" data-say-slow="' + esc(dic.zh) + '">▶ Chậm</button>' +
      '<p class="muted">Viết bằng tay lên giấy hoặc bảng dưới đây (chữ Hán, dòng sau ghi pinyin), rồi mới mở đáp án.</p><div class="pad-wrap"><canvas class="pad" width="900" height="220"></canvas><button class="link padclr">Xóa bảng</button></div>' +
      '<details class="reveal"><summary>Mở đáp án</summary><p class="zh-l">' + esc(dic.zh) + '</p><p class="py">' + esc(dic.py) + '</p><div class="rate" data-dict="' + n + '"><button class="btn small" data-ok="1">Mình viết đúng</button><button class="btn small dark" data-ok="0">Còn sai, ôn lại</button></div></details></div></section>';

    h += '<nav class="znav">' + (n > 1 ? '<a class="btn dark" href="#/c/' + (n - 1) + '">← Chương ' + (n - 1) + '</a>' : '<span></span>') + (n < 44 ? '<a class="btn" href="#/c/' + (n + 1) + '">Chương ' + (n + 1) + ' →</a>' : '') + '</nav>';
    shell(h, '<a href="#/">Lộ trình</a> › Chương ' + n);
    bindCommon(app);
    c.lessons.forEach(function (l) { bindLesson(l, c); });
    var pad = $('.pad'); if (pad) drawPad(pad, $('.padclr'));
    $$('.rate[data-dict] button').forEach(function (b) { b.onclick = function (ev) { var key = 'd' + n; var first = !P.games[key]; P.games[key] = 1; if (b.getAttribute('data-ok') === '1') award(first ? 6 : 2, 'chính tả phiếu ' + n, ev); else toast('Ghi lại chữ còn sai và tập viết chữ đó ở phần thẻ chữ.'); b.parentNode.innerHTML = '<span class="ok-l">Đã ghi nhận.</span>'; save(); }; });
    if (focus) { var el = document.getElementById('L' + focus); if (el) { el.scrollIntoView({ block: 'start' }); el.classList.add('focus'); } }
  }
  function starStr(k) { return '<i class="' + (k >= 1 ? 'on' : '') + '">★</i><i class="' + (k >= 2 ? 'on' : '') + '">★</i><i class="' + (k >= 3 ? 'on' : '') + '">★</i>'; }

  var LV_TXT = { 3: 'Tự làm', 2: 'Làm được sau gợi ý', 1: 'Cần mẫu' };
  function lessonHtml(l) {
    var done = P.lessons[l.n];
    var h = '<article class="lesson' + (done ? ' done' : '') + (CHALLENGE[l.n] ? ' chal' : '') + '" id="L' + l.n + '">' +
      '<header><span class="pix ln">' + l.n + '</span><h3>' + esc(l.title) + '</h3>' + (CHALLENGE[l.n] ? '<span class="tag">Thử thách · tem</span>' : '') +
      (done ? '<span class="lvtag lv' + done.lv + '">' + LV_TXT[done.lv] + '</span>' : '') + '</header>' +
      '<p class="task">' + clickableZh(l.task) + '</p>';
    if (l.write) h += '<a class="wchip" href="#/viet/' + encodeURIComponent(l.write) + '?c=' + chOf(l.n).n + '&l=' + l.n + '">Viết <b>' + esc(l.write) + '</b></a>';
    h += '<div class="play" data-l="' + l.n + '"></div></article>';
    return h;
  }
  function answerHtml(l) {
    if (l.kind === 'open') return '<p class="zh-l">' + clickableZh(l.model) + '</p>';
    var zh = l.zh || (l.kind === 'pinyin' && l.n === 25 ? '086' : '');
    return (zh ? '<p class="zh-l">' + clickableZh(zh) + '</p>' : '') + '<p class="py">' + esc(l.py || l.target || '') + '</p>' + (l.vi ? '<p class="vi">' + esc(l.vi) + '</p>' : '') + (l.explain ? '<p class="vi">' + esc(l.explain) + '</p>' : '');
  }
  function sayOf(l) { return l.zh || (l.n === 2 ? '马' : l.n === 25 ? '零八六' : ''); }

  function finishLesson(l, lv, ev) {
    var prev = P.lessons[l.n];
    P.lessons[l.n] = { lv: Math.max(lv, prev ? prev.lv : 0), day: Z.today() };
    if (lv < 3) P.lessonReview[l.n] = Z.srsReview(P.lessonReview[l.n], false);
    else if (P.lessonReview[l.n]) P.lessonReview[l.n] = Z.srsReview(P.lessonReview[l.n], true);
    var xp = prev ? Z.XP.lessonRepeat : (lv === 3 ? Z.XP.lessonFirst : lv === 2 ? 6 : 3);
    if (l.kind === 'open' && !prev) xp = lv >= 2 ? Z.XP.open : 5;
    award(xp, 'bài ' + l.n + (prev ? ' (luyện lại)' : ''), ev);
    if (CHALLENGE[l.n] && !prev) toast('Nhận tem <b>' + esc(CHALLENGE[l.n]) + '</b>. Chạm tem ở trang chủ để nghe lại câu của bạn.', 'lv');
    var c = chOf(l.n);
    if (lessonsDone(c) === 4 && !prev) toast('Xong chương ' + c.n + '! Đóng dấu 印 lên bản đồ.', 'lv');
    var art = document.getElementById('L' + l.n);
    if (art) { art.classList.add('done'); var hd = $('header', art), t = $('.lvtag', hd); if (t) t.remove(); hd.insertAdjacentHTML('beforeend', '<span class="lvtag lv' + P.lessons[l.n].lv + '">' + LV_TXT[P.lessons[l.n].lv] + '</span>'); }
  }

  function bindLesson(l, c) {
    var box = $('.play[data-l="' + l.n + '"]'); if (!box) return;
    var tries = 0, revealed = false;
    function reveal(extra) {
      revealed = true;
      var r = $('.ans', box) || (function () { var d = document.createElement('div'); d.className = 'ans'; box.appendChild(d); return d; }());
      r.innerHTML = (extra || '') + answerHtml(l) + (sayOf(l) ? '<button class="btn small dark" data-say="' + esc(sayOf(l)) + '">▶ Nghe mẫu</button>' : '');
      bindCommon(r);
    }
    function after(ok, ev) {
      var lv = revealed ? 1 : tries === 0 ? 3 : 2;
      if (ok) { reveal('<p class="ok-l">Đúng rồi!</p>'); finishLesson(l, lv, ev); }
    }
    var listen = sayOf(l) ? '<button class="btn small dark" data-say="' + esc(sayOf(l)) + '">▶ Nghe</button><button class="btn small dark" data-say-slow="' + esc(sayOf(l)) + '">▶ Chậm</button>' : '';

    if (l.kind === 'tone') {
      box.innerHTML = '<p class="hint">Hai mẫu: ' + l.choices.map(function (p, i) { return '<button class="btn small dark" data-say-slow="' + (i ? '骂' : '妈') + '">▶ Mẫu ' + (i + 1) + '</button>'; }).join(' ') + '. Mẫu nào có giọng rơi xuống?</p><div class="opts-z">' + l.choices.map(function (p, i) { return '<button class="opt-z" data-i="' + i + '">Mẫu ' + (i + 1) + ': ' + p + '</button>'; }).join('') + '</div>';
      $$('.opt-z', box).forEach(function (b) { b.onclick = function (ev) { if (l.choices[+b.getAttribute('data-i')] === l.py) { b.classList.add('right'); after(true, ev); } else { tries++; b.classList.add('wrong'); toast('Mẫu này đi ngang (thanh 1). Nghe lại hai mẫu.'); } }; });
    } else if (l.kind === 'pinyin') {
      box.innerHTML = '<div class="row">' + listen + '</div>' + pinyinInput('Viết pinyin có dấu') + '<div class="fb"></div><button class="link showans">Xem đáp án</button>';
      bindPinyin(box, l.target, function (ok, ev) { if (ok) after(true, ev); else tries++; });
      $('.showans', box).onclick = function () { reveal(); finishLesson(l, 1); };
    } else if (l.kind === 'build') {
      var tokens = Z.tokenize(l.zh, DICT), goal = Z.stripPunct(l.zh), pool = Z.shuffle(tokens, l.n * 7919 + 3);
      if (tokens.length < 2) { // câu quá ngắn: chọn đúng từ trong 4 phương án của chương
        var opts = [l.zh].concat(Z.shuffle(c.vocab.filter(function (v) { return v.zh && v.zh !== l.zh; }).map(function (v) { return v.zh; }), l.n).slice(0, 3));
        opts = Z.shuffle(opts, l.n + 11);
        box.innerHTML = '<div class="row">' + listen + '</div><p class="hint">Nghe rồi chọn chữ đúng:</p><div class="opts-z">' + opts.map(function (o) { return '<button class="opt-z zh" data-v="' + esc(o) + '">' + esc(o) + '</button>'; }).join('') + '</div><button class="link showans">Xem đáp án</button>';
        $$('.opt-z', box).forEach(function (b) { b.onclick = function (ev) { if (b.getAttribute('data-v') === l.zh) { b.classList.add('right'); after(true, ev); } else { tries++; b.classList.add('wrong'); } }; });
      } else {
        box.innerHTML = '<div class="row">' + listen + '<span class="vi-hint">' + esc(l.vi || '') + '</span></div><p class="hint">Xếp các mảnh thành câu trả lời:</p><div class="slot"></div><div class="pool">' + pool.map(function (t, i) { return '<button class="tile" data-i="' + i + '">' + esc(t) + '</button>'; }).join('') + '</div>' +
          '<div class="row"><button class="btn small check">Kiểm tra</button><button class="link undo">Làm lại</button><button class="link showans">Xem đáp án</button></div>';
        var slot = $('.slot', box);
        $$('.tile', box).forEach(function (t) { t.onclick = function () { if (t.parentNode === slot) $('.pool', box).appendChild(t); else slot.appendChild(t); }; });
        $('.undo', box).onclick = function () { $$('.tile', slot).forEach(function (t) { $('.pool', box).appendChild(t); }); };
        $('.check', box).onclick = function (ev) {
          var got = $$('.tile', slot).map(function (t) { return t.textContent; }).join('');
          if (got === goal) { $$('.tile', box).forEach(function (t) { t.disabled = true; }); slot.classList.add('right'); after(true, ev); speak(l.zh); }
          else { tries++; slot.classList.add('shake'); setTimeout(function () { slot.classList.remove('shake'); }, 450); toast(got.length < goal.length ? 'Câu còn thiếu mảnh.' : tries >= 2 && c.fix ? 'Gợi ý: ' + esc(c.fix) : 'Chưa đúng thứ tự. Nghe lại câu mẫu.'); }
        };
      }
      var sa = $('.showans', box); if (sa) sa.onclick = function () { reveal(); finishLesson(l, 1); };
      if (l.py) { var extra = document.createElement('div'); extra.className = 'pyextra'; extra.innerHTML = '<details><summary>Thêm: tự viết pinyin của đáp án (+3 XP)</summary>' + pinyinInput('Viết pinyin cả câu') + '<div class="fb"></div></details>'; box.appendChild(extra); bindPinyin(extra, l.py, function (ok, ev) { if (ok && !P.games['py' + l.n]) { P.games['py' + l.n] = 1; award(3, 'pinyin bài ' + l.n, ev); } }); }
    } else { // open: nhiệm vụ mở (chương 21–44)
      box.innerHTML = '<textarea class="draft" rows="3" placeholder="Bản nháp: gõ chữ Hán (bộ gõ tiếng Trung) hoặc ghi ý tiếng Việt. Bài viết dài hãy viết tay trên giấy."></textarea>' +
        '<details class="reveal"><summary>Mở mốc đối chiếu</summary><div class="ans"></div>' +
        '<p class="hint">Tự chấm theo thang của giáo trình:</p><div class="rate">' +
        [[0, 'Chưa xong'], [1, 'Làm được khi có mẫu'], [2, 'Độc lập với đề quen'], [3, 'Độc lập với dữ kiện mới']].map(function (r) { return '<button class="btn small' + (r[0] < 2 ? ' dark' : '') + '" data-r="' + r[0] + '">' + r[0] + ' · ' + r[1] + '</button>'; }).join('') + '</div></details>';
      var key = 'draft' + l.n, ta = $('.draft', box);
      try { ta.value = localStorage.getItem('zh.' + key) || ''; } catch (e) { /* bỏ qua */ }
      ta.oninput = function () { try { localStorage.setItem('zh.' + key, ta.value); } catch (e) { /* bỏ qua */ } };
      $('details', box).addEventListener('toggle', function () { var a = $('.ans', box); if (!a.innerHTML) { a.innerHTML = answerHtml(l) + (zhOnly(l.model) ? '<button class="btn small dark" data-say="' + esc(zhOnly(l.model)) + '">▶ Nghe mẫu</button>' : ''); bindCommon(a); } });
      $$('.rate button', box).forEach(function (b) { b.onclick = function (ev) { var r = +b.getAttribute('data-r'); if (r === 0) { toast('Lưu bản nháp, quay lại khi sẵn sàng.'); return; } finishLesson(l, r === 1 ? 1 : r === 2 ? 2 : 3, ev); $('.rate', box).innerHTML = '<span class="ok-l">Đã lưu mức ' + r + '.</span>'; }; });
    }
  }

  // ô nhập pinyin + bàn phím dấu
  function pinyinInput(ph) {
    return '<div class="pyin"><input type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + ph + ' (vd. shui3 hoặc shuǐ)"><div class="tonekeys">' +
      ['ā', 'á', 'ǎ', 'à', 'ē', 'é', 'ě', 'è', 'ī', 'í', 'ǐ', 'ì', 'ō', 'ó', 'ǒ', 'ò', 'ū', 'ú', 'ǔ', 'ù', 'ü', 'ǚ', 'ǜ'].map(function (k) { return '<button type="button" class="tk">' + k + '</button>'; }).join('') + '</div><button class="btn small check-py">Kiểm tra</button></div>';
  }
  function bindPinyin(box, target, cb) {
    var inp = $('.pyin input', box), fb = $('.fb', box);
    $$('.tk', box).forEach(function (k) { k.onclick = function () { var s = inp.selectionStart || inp.value.length; inp.value = inp.value.slice(0, s) + k.textContent + inp.value.slice(inp.selectionEnd || s); inp.focus(); inp.setSelectionRange(s + 1, s + 1); }; });
    function go(ev) {
      var r = Z.checkPinyin(inp.value, target);
      fb.className = 'fb ' + (r.ok ? 'ok' : 'bad'); fb.textContent = r.ok ? 'Chính xác: ' + target : r.msg;
      if (r.ok) inp.value = Z.numToMarks(inp.value);
      cb(r.ok, ev);
    }
    $('.check-py', box).onclick = go;
    inp.onkeydown = function (e) { if (e.key === 'Enter') go(e); };
  }

  function bindCommon(root) {
    $$('[data-say]', root).forEach(function (b) { b.onclick = function (e) { e.preventDefault(); speak(b.getAttribute('data-say')); }; });
    $$('[data-say-slow]', root).forEach(function (b) { b.onclick = function (e) { e.preventDefault(); speak(b.getAttribute('data-say-slow'), 0.5); }; });
    $$('.hz', root).forEach(function (s) { s.onclick = function (e) { e.stopPropagation(); hzPop(s); }; });
  }
  function hzPop(s) {
    var z = s.getAttribute('data-z'); speak(z, 0.7);
    var old = $('.hzpop'); if (old) old.remove();
    var info = CHARINFO[z], p = document.createElement('div'); p.className = 'hzpop';
    p.innerHTML = '<b class="zh">' + z + '</b>' + (info && info.py ? '<span>' + esc(info.py) + ' — ' + esc(info.vi || '') + '</span>' : '<span class="muted">Chưa có trong phiếu tập viết</span>') + '<a class="btn small" href="#/viet/' + encodeURIComponent(z) + '">Tập viết</a>';
    document.body.appendChild(p);
    var r = s.getBoundingClientRect(); p.style.left = Math.max(8, Math.min(window.innerWidth - 240, r.left + window.scrollX - 20)) + 'px'; p.style.top = (r.bottom + window.scrollY + 6) + 'px';
    setTimeout(function () { document.addEventListener('click', function off(ev) { if (!p.contains(ev.target)) { p.remove(); document.removeEventListener('click', off); } }); }, 0);
  }

  // bảng viết tay tự do
  function drawPad(cv, clr) {
    var ctx = cv.getContext('2d'), down = false, last = null;
    function grid() { ctx.clearRect(0, 0, cv.width, cv.height); ctx.strokeStyle = '#f3c5d4'; ctx.lineWidth = 1; for (var x = 0; x <= cv.width; x += 110) { ctx.strokeRect(x, 0, 110, 110); } ctx.setLineDash([4, 6]); for (x = 0; x < cv.width; x += 110) { ctx.beginPath(); ctx.moveTo(x + 55, 0); ctx.lineTo(x + 55, 110); ctx.moveTo(x, 55); ctx.lineTo(x + 110, 55); ctx.stroke(); } ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(0, 170); ctx.lineTo(cv.width, 170); ctx.stroke(); }
    grid();
    function pt(e) { var r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * cv.width / r.width, y: (e.clientY - r.top) * cv.height / r.height }; }
    cv.onpointerdown = function (e) { down = true; last = pt(e); cv.setPointerCapture(e.pointerId); };
    cv.onpointermove = function (e) { if (!down) return; var p = pt(e); ctx.strokeStyle = '#2a0a14'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(last.x, last.y); ctx.lineTo(p.x, p.y); ctx.stroke(); last = p; };
    cv.onpointerup = cv.onpointercancel = function () { down = false; };
    if (clr) clr.onclick = grid;
  }

  // ---------- Tập viết ----------
  var GRID_SVG = '<svg class="tzg" viewBox="0 0 100 100" aria-hidden="true"><rect x="1" y="1" width="98" height="98"/><line x1="0" y1="0" x2="100" y2="100"/><line x1="100" y1="0" x2="0" y2="100"/><line x1="50" y1="0" x2="50" y2="100"/><line x1="0" y1="50" x2="100" y2="50"/></svg>';
  function viewWriteHub() {
    var h = '<section class="zch-head"><div><span class="tag">Tập viết</span><h1>Bàn tập chữ Hán</h1><p>Mỗi chữ đi qua bốn bước giống vở tập viết: <b>xem mẫu</b> thứ tự nét → <b>đồ</b> trên chữ mờ → <b>che mẫu</b> tự viết → <b>viết pinyin</b>. Viết bằng chuột, bút hoặc ngón tay; sai nét nào, máy chỉ đúng nét đó. Chữ viết xong được hẹn ôn lại sau 1, 3, 7, 14 ngày.</p></div>' +
      '<div class="zch-write"><small>Tập chữ bất kỳ</small><form id="anyf"><input id="anyc" maxlength="12" placeholder="Gõ chữ Hán, vd. 爱"><button class="btn small">Tập</button></form></div></section>';
    h += '<section class="zsec"><div class="legend"><span><i class="s0"></i>chưa tập</span><span><i class="s1"></i>1★</span><span><i class="s2"></i>2★</span><span><i class="s3"></i>3★</span><span><i class="due"></i>đến hạn ôn</span></div>';
    LEVELS.forEach(function (L) {
      h += '<h3 class="wl">Cấp ' + L.n + ' · ' + L.name + '</h3><div class="wgrid">';
      C.slice(L.from - 1, L.to).forEach(function (c) {
        var cs = c.sheet.chars.map(function (x) { return x.zh; }).join('');
        h += '<div class="wset"><a class="wset-h" href="#/viet/' + encodeURIComponent(cs) + '?c=' + c.n + '"><span class="pix">' + ('0' + c.n).slice(-2) + '</span> ' + esc(c.title) + '</a><div>' +
          c.sheet.chars.map(function (x) { var st = P.chars[x.zh], k = st ? st.best : 0, due = st && Z.isDue(st.srs); return '<a class="wch s' + k + (due ? ' due' : '') + '" href="#/viet/' + encodeURIComponent(x.zh) + '?c=' + c.n + '" title="' + esc(x.py + ' — ' + x.vi) + '">' + x.zh + '</a>'; }).join('') + '</div></div>';
      });
      h += '</div>';
    });
    h += '</section><section class="zsec"><h2 class="sec-title">Vở pinyin</h2><p class="muted">Nghe một âm tiết rồi viết có dấu. Lỗi thiếu dấu, sai thanh và đặt dấu sai nguyên âm có lời nhắc riêng.</p><div id="pyd"></div></section>';
    shell(h, '<a href="#/">Lộ trình</a> › Tập viết');
    $('#anyf').onsubmit = function (e) { e.preventDefault(); var v = ($('#anyc').value.match(/[㐀-鿿]/g) || []).join(''); if (v) location.hash = '#/viet/' + encodeURIComponent(v); else toast('Hãy gõ ít nhất một chữ Hán.'); };
    pinyinDrill($('#pyd'));
  }
  function pinyinDrill(root) {
    var pool = []; C.slice(0, 20).forEach(function (c) { c.vocab.forEach(function (v) { if (v.zh && v.py && Z.syllables(v.py)) pool.push(v); }); });
    var cur, streakN = 0;
    function next() {
      cur = pool[Math.floor(Math.random() * pool.length)];
      root.innerHTML = '<div class="pydrill"><div class="row"><button class="btn small dark say1">▶ Nghe</button><button class="btn small dark say2">▶ Chậm</button><span class="muted">Nghĩa: ' + esc(cur.vi) + '</span><span class="combo pix">chuỗi ' + streakN + '</span></div>' + pinyinInput('Viết pinyin') + '<div class="fb"></div><div class="row"><button class="link skip">Đổi từ khác</button><button class="link showz">Hiện chữ</button></div></div>';
      $('.say1', root).onclick = function () { speak(cur.zh); }; $('.say2', root).onclick = function () { speak(cur.zh, 0.5); };
      $('.skip', root).onclick = function () { streakN = 0; next(); };
      $('.showz', root).onclick = function () { this.outerHTML = '<span class="zh-l">' + esc(cur.zh) + '</span>'; };
      bindPinyin(root, cur.py, function (ok, ev) { if (ok) { streakN++; award(streakN >= 5 ? 3 : 2, 'pinyin ' + cur.py + (streakN >= 5 ? ' (chuỗi ' + streakN + ')' : ''), ev); setTimeout(next, 900); } else streakN = 0; });
      speak(cur.zh);
    }
    next();
  }

  function viewWrite(chars, q) {
    var list = (chars.match(/[㐀-鿿]/g) || []);
    if (!list.length) return viewWriteHub();
    var review = q.mode === 'on', back = q.c ? '#/c/' + q.c + (q.l ? '/' + q.l : '') : review ? '#/on' : '#/viet';
    var idx = 0, results = [];
    shell('<section class="wbox"><div class="wtop"><a class="link" href="' + back + '">← ' + (q.c ? 'Về chương ' + q.c : review ? 'Về ôn tập' : 'Về bàn tập') + '</a><div class="wprog"></div></div><div id="wstage"></div></section>',
      '<a href="#/">Lộ trình</a> › <a href="#/viet">Tập viết</a> › ' + esc(list.join('')));
    if (!HW) { $('#wstage').innerHTML = '<p class="zwarn">Không tải được thư viện thứ tự nét (cần mạng). Hãy kiểm tra kết nối rồi tải lại trang.</p>'; return; }
    function prog() { $('.wprog').innerHTML = list.map(function (z, i) { return '<span class="' + (i < idx ? 'past' : i === idx ? 'cur' : '') + '">' + z + '</span>'; }).join(''); }
    function stage(z) {
      prog();
      var info = CHARINFO[z] || {}, st = $('#wstage');
      st.innerHTML = '<div class="wsteps">' + ['1 Xem mẫu', '2 Đồ nét', '3 Che mẫu', '4 Pinyin'].map(function (s, i) { return '<span data-s="' + i + '">' + s + '</span>'; }).join('') + '</div>' +
        '<div class="wmain"><div class="wpaper">' + GRID_SVG + '<div id="hw"></div></div><div class="wside">' +
        '<div class="winfo"><b class="big-zh">' + z + '</b><div><b>' + esc(info.py || '') + '</b> ' + (info.vi ? '— ' + esc(info.vi) : '') + '<small>' + esc(info.note || '') + '</small></div></div>' +
        '<div class="wctrl"></div><div class="wmsg" aria-live="polite"></div></div></div><div class="strip"></div>';
      var size = Math.min(320, Math.max(240, window.innerWidth - 80));
      var w = HW.create('hw', z, { width: size, height: size, padding: 14, strokeColor: '#2a0a14', radicalColor: '#9b1c40', outlineColor: '#e9c9d4', highlightColor: '#ff8fb3', drawingColor: '#2a0a14', drawingWidth: 26, strokeAnimationSpeed: 0.9, delayBetweenStrokes: 280, showCharacter: false, showOutline: true,
        onLoadCharDataError: function () { $('.wmsg').innerHTML = '<span class="bad-l">Không có dữ liệu nét cho chữ ' + z + ' (hoặc mất mạng).</span>'; } });
      var nStrokes = 0, mistakesTotal = 0;
      HW.loadCharacterData(z).then(function (data) { nStrokes = data.strokes.length; strip(data); if (info && !info.py) $('.winfo div').insertAdjacentHTML('afterbegin', '<b>' + nStrokes + ' nét</b> '); }).catch(function () { /* đã báo */ });
      function step(s) { $$('.wsteps span').forEach(function (e, i) { e.className = i < s ? 'past' : i === s ? 'cur' : ''; }); }
      function guide() {
        step(0); w.hideCharacter(); w.showOutline();
        $('.wctrl').innerHTML = '<button class="btn small dark" id="anim">▶ Xem viết</button><button class="btn small dark" id="say">▶ Nghe</button><button class="btn small" id="go">Đồ nét →</button>' +
          '<ul class="rules"><li>Ngang trước, sổ sau · phẩy trước, mác sau</li><li>Trên trước, dưới sau · trái trước, phải sau</li><li>Ngoài trước, trong sau · đóng khung sau cùng</li><li>Giữa trước, hai bên sau (như 水, 小)</li></ul>';
        $('#anim').onclick = function () { w.hideCharacter(); w.animateCharacter(); };
        $('#say').onclick = function () { speak(z, 0.6); };
        $('#go').onclick = trace;
        if (review) blind(); else setTimeout(function () { w.animateCharacter(); }, 300);
      }
      function trace() {
        step(1); w.cancelQuiz && w.cancelQuiz(); w.hideCharacter(); w.showOutline();
        $('.wctrl').innerHTML = '<button class="btn small dark" id="hint">Gợi ý nét</button><button class="link" id="skip">Bỏ qua bước đồ</button>';
        $('.wmsg').textContent = 'Viết từng nét lên chữ mờ, đúng thứ tự và chiều.';
        $('#hint').onclick = function () { w.cancelQuiz(); w.animateCharacter({ onComplete: trace }); };
        $('#skip').onclick = blind;
        w.quiz({ showHintAfterMisses: 1, highlightOnComplete: true, leniency: 1.2,
          onMistake: function (d) { $('.wmsg').innerHTML = '<span class="bad-l">Nét ' + (d.strokeNum + 1) + ' chưa đúng. Theo nét nhấp nháy.</span>'; },
          onCorrectStroke: function (d) { $('.wmsg').textContent = 'Nét ' + (d.strokeNum + 1) + '/' + (d.strokeNum + 1 + d.strokesRemaining) + ' ✓'; },
          onComplete: function () { $('.wmsg').innerHTML = '<span class="ok-l">Đồ xong! Giờ che mẫu và tự viết.</span>'; setTimeout(blind, 900); } });
      }
      function blind() {
        step(2); w.hideOutline(); w.hideCharacter();
        $('.wctrl').innerHTML = '<span class="muted">Mẫu đã che. Sai 3 lần ở một nét, máy mới gợi ý.</span>';
        $('.wmsg').textContent = '';
        mistakesTotal = 0;
        w.quiz({ showHintAfterMisses: 3, highlightOnComplete: true,
          onMistake: function (d) { mistakesTotal++; $('.wmsg').innerHTML = '<span class="bad-l">Nét ' + (d.strokeNum + 1) + ' lệch (' + mistakesTotal + ' lỗi)</span>'; },
          onCorrectStroke: function (d) { $('.wmsg').textContent = (d.strokesRemaining ? 'Còn ' + d.strokesRemaining + ' nét' : ''); },
          onComplete: function (d) { done(d.totalMistakes != null ? d.totalMistakes : mistakesTotal); } });
      }
      function done(mist) {
        var stars = Z.starsFor(mist, nStrokes || 6), rec = P.chars[z] || { best: 0 };
        var wasDue = rec.srs && Z.isDue(rec.srs), first = !rec.best;
        rec.best = Math.max(rec.best, stars); rec.n = (rec.n || 0) + 1; rec.srs = Z.srsReview(rec.srs, stars >= 2);
        P.chars[z] = rec; save();
        var xp = wasDue && stars >= 2 ? Z.XP.reviewDue : stars === 3 ? Z.XP.charPerfect : stars === 2 ? Z.XP.charGood : Z.XP.charOk;
        if (!first && !wasDue) xp = Math.ceil(xp / 2);
        results.push({ z: z, stars: stars });
        w.showOutline();
        $('.wmsg').innerHTML = '<div class="starsbig">' + starStr(stars) + '</div>' + (mist ? mist + ' lỗi nét. ' : 'Không trượt nét nào! ') + 'Ôn lại vào ' + fmtDay(rec.srs.due) + '.';
        award(xp, 'viết ' + z + ' ' + stars + '★' + (wasDue ? ' (ôn đúng hạn)' : ''), { clientX: window.innerWidth / 2, clientY: 200 });
        $('.wctrl').innerHTML = '<button class="btn small dark" id="again">Viết lại</button><button class="btn small" id="topy">Viết pinyin →</button>';
        $('#again').onclick = blind; $('#topy').onclick = info.py ? pinyinStep : nextChar;
        if (!info.py) $('#topy').textContent = idx + 1 < list.length ? 'Chữ tiếp theo →' : 'Xong';
      }
      function pinyinStep() {
        step(3);
        $('.wctrl').innerHTML = pinyinInput('Pinyin của ' + z) + '<div class="fb"></div><button class="link" id="nx">' + (idx + 1 < list.length ? 'Chữ tiếp theo →' : 'Xong') + '</button>';
        $('#nx').onclick = nextChar;
        bindPinyin($('.wctrl'), info.py.split(/[,;]/)[0], function (ok, ev) { if (ok) { if (!P.games['pyc' + z]) { P.games['pyc' + z] = 1; award(2, 'pinyin ' + z, ev); } speak(z); setTimeout(nextChar, 1100); } });
      }
      guide();
    }
    function strip(data) {
      var el = $('.strip'); if (!el) return;
      var n = data.strokes.length, h = '<small>Thứ tự nét · ' + n + ' nét</small><div>';
      for (var i = 0; i < n; i++) {
        h += '<svg viewBox="0 0 1024 1024" class="sframe"><g transform="translate(0,900) scale(1,-1)">';
        for (var k = 0; k < n; k++) h += '<path d="' + data.strokes[k] + '" fill="' + (k < i ? '#2a0a14' : k === i ? '#e2386d' : '#eedde3') + '"/>';
        h += '</g><text x="40" y="150" font-size="140" fill="#9b1c40">' + (i + 1) + '</text></svg>';
      }
      el.innerHTML = h + '</div>';
    }
    function nextChar() {
      idx++;
      if (idx < list.length) return stage(list[idx]);
      prog();
      $('#wstage').innerHTML = '<div class="wdone"><h2>Xong ' + results.length + ' chữ</h2><div class="wres">' + results.map(function (r) { return '<span><b class="big-zh">' + r.z + '</b>' + starStr(r.stars) + '</span>'; }).join('') + '</div>' +
        '<p>Đừng quên viết lại trên giấy khi che mẫu: <a href="#/in/' + (q.c || chOf(nextLesson()).n) + '">in phiếu ô vuông</a>.</p><div class="row"><a class="btn" href="' + back + '">Tiếp tục</a><a class="btn dark" href="#/viet/' + encodeURIComponent(list.join('')) + (q.c ? '?c=' + q.c : '') + '">Viết lại cả lượt</a></div></div>';
    }
    stage(list[0]);
  }
  function fmtDay(d) { var n = Z.diffDays(Z.today(), d); return n <= 0 ? 'hôm nay' : n === 1 ? 'ngày mai' : n + ' ngày nữa (' + d.split('-').reverse().slice(0, 2).join('/') + ')'; }

  // ---------- Ôn hôm nay ----------
  function viewReview() {
    var dc = dueChars(), dl = dueLessons();
    var h = '<section class="zch-head"><div><span class="tag">Ôn ngắt quãng</span><h1>Ôn hôm nay</h1><p>Chữ viết đúng được hẹn lại sau 1, 3, 7, 14 rồi 30 ngày; viết sai thì quay về lần ôn gần. Bài làm sau gợi ý hoặc cần mẫu cũng được hẹn làm lại. Ôn đúng hạn: +4 XP mỗi mục.</p></div></section>';
    if (!dc.length && !dl.length) {
      var soon = Object.keys(P.chars).map(function (z) { return P.chars[z].srs && P.chars[z].srs.due; }).filter(Boolean).sort()[0];
      h += '<section class="zsec"><div class="card"><h3>Không có mục nào đến hạn</h3><p>' + (soon ? 'Lượt ôn kế tiếp: ' + fmtDay(soon) + '.' : 'Hãy tập viết vài chữ để bắt đầu lịch ôn.') + '</p><div class="cardfoot"><a class="btn small" href="#/c/' + chOf(nextLesson()).n + '">Học bài mới</a> <a class="btn small dark" href="#/viet">Tập viết</a></div></div></section>';
    } else {
      if (dc.length) h += '<section class="zsec"><h2 class="sec-title">' + dc.length + ' chữ cần viết lại</h2><p class="big-zh line">' + esc(dc.join(' ')) + '</p><a class="btn" href="#/viet/' + encodeURIComponent(dc.join('')) + '?mode=on">Viết lại khi che mẫu</a></section>';
      if (dl.length) h += '<section class="zsec"><h2 class="sec-title">' + dl.length + ' bài cần làm lại</h2><div class="relist">' + dl.map(function (n) { var c = chOf(n), l = c.lessons[(n - 1) % 4]; return '<a class="ztile part" href="#/c/' + c.n + '/' + n + '"><span class="no pix">' + n + '</span><span class="t">' + esc(l.title) + '</span><small>Chương ' + c.n + '</small></a>'; }).join('') + '</div></section>';
    }
    shell(h, '<a href="#/">Lộ trình</a> › Ôn hôm nay');
  }

  // ---------- Trò chơi ----------
  function learnedVocab(single) {
    var maxCh = Math.max(3, chOf(nextLesson()).n);
    var out = []; C.slice(0, Math.min(20, maxCh)).forEach(function (c) { c.vocab.forEach(function (v) { if (v.zh && v.py && (!single || (v.zh.length === 1 && Z.syllables(v.py) && Z.syllables(v.py).length === 1 && Z.syllables(v.py)[0].tone))) out.push(v); }); });
    return out;
  }
  function viewGames() {
    var g = P.games;
    shell('<section class="zch-head"><div><span class="tag">Trò chơi</span><h1>Sân chơi khu phố</h1><p>Từ vựng lấy từ các chương bạn đã mở (chương 1–20). Mỗi câu đúng +1 XP; trả lời liền mạch được nhân điểm.</p></div></section>' +
      '<section class="zsec zgrid2"><div class="card"><span class="no pix">茶</span><h3>Quán trà 60 giây</h3><p>Khách gọi món bằng giọng nói. Chọn đúng chữ để giao. Đúng liền 3 câu: điểm ×2; 6 câu: ×3.</p><p class="muted">Kỷ lục: <b>' + (g.teaBest || 0) + '</b></p><div class="cardfoot"><a class="btn small" href="#/choi/tra">Mở quán</a></div></div>' +
      '<div class="card"><span class="no pix">耳</span><h3>Săn thanh điệu</h3><p>Nghe một tiếng, chọn thanh 1–4. Sai thì được nghe lại cặp đối chiếu.</p><p class="muted">Đã đúng: <b>' + (g.toneHits || 0) + '</b> câu</p><div class="cardfoot"><a class="btn small" href="#/choi/thanh">Bắt đầu</a></div></div></section>',
      '<a href="#/">Lộ trình</a> › Trò chơi');
  }
  function gameTea() {
    var pool = learnedVocab(false), score = 0, combo = 0, left = 60, cur, timer, over = false;
    shell('<section class="game"><div class="ghead"><span class="pix big2" id="gt">60</span><span>Điểm <b class="pix" id="gs">0</b></span><span class="combo pix" id="gc">×1</span><a class="link" href="#/choi">Thoát</a></div>' +
      '<div class="order"><div class="cust">客</div><div class="bubble"><button class="btn small dark" id="rep">▶ Nghe lại món</button><span id="gvi" class="muted"></span></div></div><div class="opts-z big" id="go"></div></section>', '<a href="#/choi">Trò chơi</a> › Quán trà');
    function mult() { return combo >= 6 ? 3 : combo >= 3 ? 2 : 1; }
    function round() {
      cur = pool[Math.floor(Math.random() * pool.length)];
      var opts = [cur].concat(Z.shuffle(pool.filter(function (v) { return v.zh !== cur.zh; }), Date.now()).slice(0, 3));
      opts = Z.shuffle(opts, Date.now() + 7);
      $('#go').innerHTML = opts.map(function (o) { return '<button class="opt-z zh" data-v="' + esc(o.zh) + '">' + esc(o.zh) + '</button>'; }).join('');
      $('#gvi').textContent = '';
      speak(cur.zh);
      $$('#go .opt-z').forEach(function (b) { b.onclick = function (ev) {
        if (over) return;
        if (b.getAttribute('data-v') === cur.zh) { combo++; score += mult(); b.classList.add('right'); burst(ev.clientX, ev.clientY); }
        else { combo = 0; b.classList.add('wrong'); $('#gvi').textContent = 'Khách gọi ' + cur.zh + ' ' + cur.py + ' (' + cur.vi + ')'; }
        $('#gs').textContent = score; $('#gc').textContent = '×' + mult();
        setTimeout(round, b.classList.contains('right') ? 450 : 1400);
      }; });
    }
    $('#rep').onclick = function () { speak(cur.zh, 0.7); };
    timer = setInterval(function () { if (!$('#gt')) { clearInterval(timer); return; } left--; $('#gt').textContent = left; if (left <= 0) { clearInterval(timer); end(); } }, 1000);
    function end() {
      over = true; var best = P.games.teaBest || 0; if (score > best) P.games.teaBest = score; save();
      $('#go').innerHTML = '<div class="wdone"><h2>Đóng quán: ' + score + ' điểm</h2><p>' + (score > best ? 'Kỷ lục mới!' : 'Kỷ lục: ' + best) + '</p><div class="row"><button class="btn" id="again">Chơi lại</button><a class="btn dark" href="#/choi">Trò khác</a></div></div>';
      $('#again').onclick = gameTea;
      if (score) award(score, 'Quán trà');
    }
    round();
  }
  function gameTone() {
    var pool = learnedVocab(true), cur, hits = 0, n = 0;
    shell('<section class="game"><div class="ghead"><span>Câu <b class="pix" id="tn">1</b>/15</span><span>Đúng <b class="pix" id="th">0</b></span><a class="link" href="#/choi">Thoát</a></div>' +
      '<div class="order"><div class="cust">耳</div><div class="bubble"><button class="btn small dark" id="rep">▶ Nghe</button><span id="tsyl" class="pix big2"></span></div></div><div class="opts-z big" id="to"></div><div class="fb" id="tfb"></div></section>', '<a href="#/choi">Trò chơi</a> › Săn thanh điệu');
    function round() {
      if (n >= 15) return end();
      cur = pool[Math.floor(Math.random() * pool.length)];
      var s = Z.syllables(cur.py)[0];
      $('#tsyl').textContent = s.base.replace('v', 'ü'); $('#tn').textContent = n + 1; $('#tfb').textContent = '';
      $('#to').innerHTML = [1, 2, 3, 4].map(function (t) { return '<button class="opt-z" data-t="' + t + '">' + Z.mark(s.base, t) + '<small>thanh ' + t + '</small></button>'; }).join('');
      speak(cur.zh, 0.6);
      $$('#to .opt-z').forEach(function (b) { b.onclick = function (ev) {
        var ok = +b.getAttribute('data-t') === s.tone; n++;
        if (ok) { hits++; P.games.toneHits = (P.games.toneHits || 0) + 1; b.classList.add('right'); award(1, 'thanh ' + s.tone, ev); }
        else { b.classList.add('wrong'); $('#tfb').innerHTML = 'Đáp án: <b>' + esc(cur.py) + '</b> ' + esc(cur.zh) + ' — ' + esc(cur.vi) + '. ' + Z.TONE_NAME[s.tone] + '.'; }
        $('#th').textContent = hits; save();
        setTimeout(round, ok ? 600 : 2200);
      }; });
    }
    $('#rep').onclick = function () { speak(cur.zh, 0.5); };
    function end() { $('#to').innerHTML = '<div class="wdone"><h2>' + hits + '/15 đúng</h2><div class="row"><button class="btn" id="again">Chơi lại</button><a class="btn dark" href="#/viet">Vở pinyin</a></div></div>'; $('#again').onclick = gameTone; }
    round();
  }

  // ---------- In phiếu ô vuông ----------
  function viewPrint(n) {
    var c = C[n - 1]; if (!c) return viewHub();
    var box = function (z, cls) { return '<span class="pbox ' + (cls || '') + '">' + GRID_SVG + (z ? '<b>' + z + '</b>' : '') + '</span>'; };
    var h = '<div class="noprint row"><a class="link" href="#/c/' + n + '">← Về chương ' + n + '</a><button class="btn small" onclick="window.print()">In phiếu</button></div>' +
      '<section class="psheet"><h2>Phiếu ' + ('0' + n).slice(-2) + ' · ' + esc(c.title) + '</h2><p>Ngày luyện ________ &nbsp; Ngày viết lại ________</p>' +
      '<h3>1. Viết pinyin rồi đọc thành tiếng</h3><p class="pyline"><span>' + esc(c.sheet.py) + '</span><span class="faint">' + esc(c.sheet.py) + '</span><span></span><span></span></p>' +
      '<h3>2. Đồ một lượt, che mẫu và tự viết</h3>';
    c.sheet.chars.forEach(function (x) { h += '<div class="prow"><span class="plab"><b>' + esc(x.py) + '</b><small>' + esc(x.vi) + '</small></span>' + box(x.zh) + box(x.zh, 'faint') + box(x.zh, 'faint') + box() + box() + box() + box() + box() + box() + '</div>'; });
    h += '<h3>3. Nghe và viết từ trí nhớ</h3><div class="prow">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function () { return box(); }).join('') + '</div><h3>4. Dùng chữ vừa viết</h3><p>' + esc(c.sheet.use) + '</p><div class="plines"></div></section>';
    shell(h, '<a href="#/">Lộ trình</a> › <a href="#/c/' + n + '">Chương ' + n + '</a> › In phiếu');
  }

  // ---------- Báo cáo kiểm tra ----------
  var FINDINGS = [
    { t: 'Độ dốc giữa chương 20 và 21', d: 'Chương 1–20 dạy 59 chữ có phiếu tập viết, câu dài nhất khoảng 15 chữ. Từ chương 21, mỗi ngữ liệu có 30–90 chữ khác nhau, phần lớn chưa dạy, trong khi mỗi chương chỉ giải nghĩa 3 từ và tập 3 chữ. Người học xong 80 bài nền tảng khó tự đọc được chương 21.', fix: 'Trên web: bấm chữ bất kỳ trong ngữ liệu để nghe và tập viết; cảnh báo “Bậc cầu” ở cấp 3. Nên soạn thêm khoảng 6–10 chương cầu nối (tương đương HSK 2–3) trước chương 21.' },
    { t: 'Mục tiêu viết vượt xa lượng chữ được dạy', d: 'Toàn giáo trình dùng khoảng 600 chữ khác nhau nhưng chỉ 131 chữ có phiếu tập viết. Chương 44 yêu cầu viết tay 600–900 chữ Hán, cấp 6 đã yêu cầu 250–350 chữ.', fix: 'Coi các bài viết dài ở chương 33–44 là mục tiêu xa; chuẩn HSK/GF0025-2021 ở trình độ cao cần vài nghìn chữ. Cần thêm phiếu tập viết theo từng ngữ liệu.' },
    { t: 'Tên “Master” và cấp độ', d: 'Giáo trình tự đặt 8 cấp, gọi cấp cuối là “Master” và có nhắc GF0025-2021, nhưng không đối chiếu cấp nào với chuẩn đó. Chính sách xếp cấp HSK cần bài đánh giá riêng (sách cũng tự ghi chú như vậy).', fix: 'Trên web gọi là “cấp nội bộ của giáo trình”, không quy đổi sang HSK.' },
    { t: 'Chữ “Viết …” thường không có trong đáp án', d: 'Khoảng 30/80 bài nền tảng giao chữ cần viết không xuất hiện trong câu trả lời của bài (ví dụ bài 30 “Viết 日” với đáp án 三点半; bài 37 “Viết 早” với 我七点起床). Đây là cách sách luân phiên chữ của phiếu, nhưng dễ gây hiểu nhầm.', fix: 'Trên web, nút “Viết …” dẫn thẳng tới bàn tập chữ đó; giữ nguyên phân công của sách. Riêng bài 52 đã sửa vì mâu thuẫn trực tiếp với nhiệm vụ.' },
    { t: 'Từ dùng trước khi dạy', d: '见 (bài 32, 64) chỉ được giải nghĩa ở chương 19; 去 (bài 58) ở chương 19; 很 (bài 61) và 做 (bài 68) không được giải nghĩa ở đâu; 我 dùng ở bài 8 trước khi học ở chương 3 (sách có dạy cụm 我要 ở chương 2 nên chấp nhận được).', fix: 'Đã bổ sung 见, 去, 很, 做 vào “Từ và mẫu câu” của chương dùng lần đầu (gắn nhãn “bổ sung”).' },
    { t: 'Ngữ pháp nêu mà ngữ liệu không dùng', d: 'Chương 30 nêu 尽管……还是……, chương 31 nêu 从……升至…… (câu chính tả lại dùng 升到), chương 32 nêu 一方面……另一方面……; ngữ liệu các chương này không có các mẫu đó.', fix: 'Giữ nguyên; người học nên tự đặt một câu với mẫu đó khi làm bài viết.' },
    { t: 'Trùng từ và câu chính tả ngoài chương', d: '最后 được giải nghĩa ở cả chương 25 và 26. Câu chính tả phiếu 25 dùng 终于, không có trong chương.', fix: 'Đã thêm 终于 vào chương 25 để phân biệt với 最后.' }
  ];
  function viewAudit() {
    var h = '<section class="zch-head"><div><span class="tag">Kiểm tra giáo trình</span><h1>Báo cáo kiểm tra</h1><p>Hai bản PDF (giáo trình 176 bài, vở tập viết 44 phiếu) được tách thành dữ liệu rồi dò tự động: số bài, pinyin khớp số chữ Hán, chữ tập viết có trong bài, chữ dùng trước khi dạy, nhắc tới bài chưa học; sau đó đọc lại toàn bộ ngữ liệu chương 21–44 và kiểm các phép tính (148 lượt, 2.400 tệ, 20 điểm phần trăm…). Các phép tính và pinyin của câu chính tả đều đúng.</p></div></section>';
    h += '<section class="zsec"><h2 class="sec-title">Đã sửa (' + BOOK.fixes.length + ')</h2><div class="tablewrap"><table class="ztable"><thead><tr><th>Vị trí</th><th>Vấn đề</th><th>Bản PDF</th><th>Trên web</th></tr></thead><tbody>' +
      BOOK.fixes.map(function (f) { return '<tr><td>' + esc(f.where) + '</td><td>' + esc(f.why) + '</td><td>' + esc(f.before) + '</td><td>' + esc(f.after) + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
    h += '<section class="zsec"><h2 class="sec-title">Điểm cần biết về cấu trúc (' + FINDINGS.length + ')</h2>' + FINDINGS.map(function (f, i) { return '<div class="find"><span class="pix">' + (i + 1) + '</span><div><h3>' + esc(f.t) + '</h3><p>' + esc(f.d) + '</p><p class="fixl"><b>Xử lý:</b> ' + esc(f.fix) + '</p></div></div>'; }).join('') + '</section>';
    h += '<section class="zsec"><h2 class="sec-title">Xây dựng lại trên web</h2><ul class="zlist"><li>Mỗi bài nền tảng thành một trò nhỏ: nghe câu mẫu, xếp mảnh thành câu, tự viết pinyin; tự xếp mức “Tự làm / Sau gợi ý / Cần mẫu” theo đúng thang của sách.</li><li>Bài 1, 2, 25 (không có câu tiếng Trung) đổi thành bài chọn thanh và viết pinyin.</li><li>Chương 21–44: bản nháp tự lưu, mốc đối chiếu mở sau khi làm, tự chấm 0–3 theo bảng chấm cuối sách.</li><li>Tập viết 4 bước (xem mẫu, đồ, che mẫu, pinyin) cho 131 chữ của 44 phiếu và mọi chữ khác; in phiếu ô vuông giống vở.</li><li>Điểm theo đề xuất của sách: 10 XP lần đầu tự làm đúng, 4 XP cho lượt ôn đúng hạn; ôn sau 1, 3, 7, 14 ngày; tem cho thử thách 16, 32, 48, 64, 80 và cho từng cấp.</li></ul></section>';
    shell(h, '<a href="#/">Lộ trình</a> › Kiểm tra giáo trình');
  }

  // ---------- Điều hướng ----------
  function route() {
    var hs = location.hash.replace(/^#\/?/, ''), qs = {}, qi = hs.indexOf('?');
    if (qi >= 0) { hs.slice(qi + 1).split('&').forEach(function (kv) { var p = kv.split('='); qs[p[0]] = decodeURIComponent(p[1] || ''); }); hs = hs.slice(0, qi); }
    var p = hs.split('/').map(function (x) { return decodeURIComponent(x); });
    var old = $('.hzpop'); if (old) old.remove();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    if (p[0] === 'c') return viewChapter(+p[1], +p[2] || 0);
    if (p[0] === 'viet') return p[1] ? viewWrite(p[1], qs) : viewWriteHub();
    if (p[0] === 'on') return viewReview();
    if (p[0] === 'choi') return p[1] === 'tra' ? gameTea() : p[1] === 'thanh' ? gameTone() : viewGames();
    if (p[0] === 'in') return viewPrint(+p[1]);
    if (p[0] === 'kiem-tra') return viewAudit();
    viewHub();
  }
  window.addEventListener('hashchange', route);
  route();
}());
