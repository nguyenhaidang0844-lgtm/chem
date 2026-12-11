/* Lõi logic tiếng Trung (thuần, chạy cả trong Node để kiểm thử):
   pinyin & dấu thanh, chấm pinyin có lời nhắc cụ thể, tách từ để xếp câu,
   ôn ngắt quãng 1-3-7-14-30 ngày, điểm XP / chuỗi ngày / cấp / huy hiệu. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api; else root.ZH = api;
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ---------- Pinyin ----------
  var MARKS = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', v: 'ǖǘǚǜ' };
  var UNMARK = {};
  Object.keys(MARKS).forEach(function (b) { MARKS[b].split('').forEach(function (c, i) { UNMARK[c] = { b: b, t: i + 1 }; }); });
  var SYL = ('a ai an ang ao ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu ca cai can cang cao ce cen ceng cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo ci cong cou cu cuan cui cun cuo da dai dan dang dao de dei den deng di dian diao die ding diu dong dou du duan dui dun duo e ei en eng er fa fan fang fei fen feng fo fou fu ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun huo ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun ka kai kan kang kao ke kei ken keng kong kou ku kua kuai kuan kuang kui kun kuo la lai lan lang lao le lei leng li lia lian liang liao lie lin ling liu lo long lou lu luan lun luo lv lve ma mai man mang mao me mei men meng mi mian miao mie min ming miu mo mou mu na nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nou nu nuan nuo nv nve o ou pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun ran rang rao re ren reng ri rong rou ru rua ruan rui run ruo sa sai san sang sao se sen seng sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo si song sou su suan sui sun suo ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo wa wai wan wang wei wen weng wo wu xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun ya yan yang yao ye yi yin ying yo yong you yu yuan yue yun za zai zan zang zao ze zei zen zeng zha zhai zhan zhang zhao zhe zhei zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo zi zong zou zu zuan zui zun zuo').split(' ');
  var SYLSET = {}; SYL.forEach(function (s) { SYLSET[s] = 1; });

  // vị trí đặt dấu trong một âm tiết (chữ cái không dấu, ü = v)
  function markIndex(base) {
    var a = base.indexOf('a'); if (a >= 0) return a;
    var e = base.indexOf('e'); if (e >= 0) return e;
    var ou = base.indexOf('ou'); if (ou >= 0) return ou;
    for (var i = base.length - 1; i >= 0; i--) if ('iouv'.indexOf(base[i]) >= 0) return i;
    return -1;
  }
  function display(base) { return base.replace(/v/g, 'ü'); }
  // "shui3" -> "shuǐ"; tone 0/5 = thanh nhẹ
  function mark(base, tone) {
    base = base.toLowerCase().replace(/ü|u:/g, 'v');
    if (!tone || tone === 5) return display(base);
    var i = markIndex(base); if (i < 0) return display(base);
    return display(base.slice(0, i)) + MARKS[base[i]][tone - 1] + display(base.slice(i + 1));
  }
  // chuyển chuỗi gõ số ("ni3 hao3", "nv3'er2") sang dấu
  function numToMarks(s) {
    return String(s).replace(/([a-züv:]+)([0-5])/gi, function (_, b, t) { return mark(b, +t); });
  }
  // tách một chữ (đã có dấu) thành { base, tone, at } -- at: vị trí dấu
  function strip(word) {
    var base = '', tones = [];
    word.toLowerCase().split('').forEach(function (c) {
      if (UNMARK[c]) { tones.push({ t: UNMARK[c].t, at: base.length }); base += UNMARK[c].b; }
      else if (c === 'ü') base += 'v'; else base += c;
    });
    return { base: base, tones: tones };
  }
  function segment(base) {
    if (!base) return [];
    for (var k = Math.min(6, base.length); k >= 1; k--) {
      var h = base.slice(0, k);
      if (SYLSET[h]) { var r = segment(base.slice(k)); if (r) return [h].concat(r); }
    }
    return null;
  }
  // phân tích cả cụm thành danh sách âm tiết {base, tone, at(trong âm tiết)}
  function syllables(text) {
    var words = numToMarks(text).toLowerCase().replace(/[’'`]/g, ' ').replace(/[^a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜü\s]/g, ' ').trim().split(/\s+/).filter(Boolean);
    var out = [];
    for (var w = 0; w < words.length; w++) {
      var st = strip(words[w]); var seg = segment(st.base);
      if (!seg) return null;
      var pos = 0;
      seg.forEach(function (s) {
        var t = 0, at = -1;
        st.tones.forEach(function (m) { if (m.at >= pos && m.at < pos + s.length) { t = m.t; at = m.at - pos; } });
        out.push({ base: s, tone: t, at: at });
        pos += s.length;
      });
    }
    return out;
  }
  var TONE_NAME = ['thanh nhẹ', 'thanh 1', 'thanh 2', 'thanh 3', 'thanh 4'];
  // Chấm pinyin: { ok, msg } với lời nhắc cụ thể như giáo trình yêu cầu
  function checkPinyin(input, target) {
    var a = syllables(input), b = syllables(target);
    if (!b) return { ok: false, msg: 'Đáp án mẫu không đọc được.' };
    if (!a || !a.length) return { ok: false, msg: 'Chưa nhận ra âm tiết pinyin nào. Gõ chữ cái La-tinh, thêm số 1–4 sau âm tiết hoặc bấm nút dấu.' };
    if (a.length !== b.length) return { ok: false, msg: 'Cần ' + b.length + ' âm tiết, bạn viết ' + a.length + '. Nghe lại và đếm số tiếng.' };
    for (var i = 0; i < b.length; i++) {
      var x = a[i], y = b[i], show = mark(y.base, y.tone);
      if (x.base !== y.base) return { ok: false, idx: i, msg: 'Âm tiết thứ ' + (i + 1) + ' sai chữ cái: bạn viết “' + mark(x.base, x.tone) + '”, đúng là “' + show + '”.' };
      if (y.tone && !x.tone) return { ok: false, idx: i, msg: 'Thiếu dấu thanh ở “' + display(x.base) + '”. Âm này mang ' + TONE_NAME[y.tone] + '.' };
      if (!y.tone && x.tone) return { ok: false, idx: i, msg: '“' + display(y.base) + '” ở đây đọc nhẹ, không đánh dấu.' };
      if (x.tone !== y.tone) return { ok: false, idx: i, msg: 'Bạn đã nghe ' + TONE_NAME[x.tone] + ' ở “' + display(y.base) + '”, mẫu là ' + TONE_NAME[y.tone] + '. Nghe lại hướng đi của giọng.' };
      if (y.tone && x.at !== y.at) return { ok: false, idx: i, msg: 'Bạn đã nghe đúng ' + TONE_NAME[y.tone] + '. Trong “' + display(y.base) + '”, hãy đặt dấu trên ' + display(y.base[y.at]) + ': ' + show + '.' };
    }
    return { ok: true, msg: 'Chính xác!' };
  }

  // ---------- Xếp câu ----------
  var PUNCT = /[，。、；：！？“”（）…—,.!?;:\s]/;
  function tokenize(zh, dict) {
    // tách theo vế câu, không ghép mảnh vượt qua dấu câu
    var out = [], cl = [];
    String(zh).split(PUNCT).filter(Boolean).forEach(function (s, ci) {
      var i = 0;
      while (i < s.length) {
        var hit = 1;
        for (var k = Math.min(4, s.length - i); k >= 2; k--) if (dict[s.substr(i, k)]) { hit = k; break; }
        out.push(s.substr(i, hit)); cl.push(ci); i += hit;
      }
    });
    // quá nhiều mảnh: gộp cặp liền nhau (cùng vế) ngắn nhất
    while (out.length > 8) {
      var j = -1, best = 99;
      for (var q = 0; q < out.length - 1; q++) {
        var len = out[q].length + out[q + 1].length;
        if (cl[q] === cl[q + 1] && len < best) { best = len; j = q; }
      }
      if (j < 0) break;
      out.splice(j, 2, out[j] + out[j + 1]); cl.splice(j, 1);
    }
    return out;
  }
  function stripPunct(s) { return String(s).split('').filter(function (c) { return !PUNCT.test(c); }).join(''); }
  function rng(seed) { var x = (seed | 0) || 1; return function () { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 1e6) / 1e6; }; }
  function shuffle(arr, seed) {
    var a = arr.slice(), r = rng(seed || Date.now());
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    if (a.length > 1 && a.join('|') === arr.join('|')) { var f = a.shift(); a.push(f); }
    return a;
  }

  // ---------- Âm thanh: chuẩn hóa chuỗi đọc + tên file ----------
  // Trang và công cụ tạo MP3 (tools/build-audio.js) phải tính cùng một tên, nên đặt ở lõi dùng chung.
  function cleanSay(t) { return String(t || '').replace(/[“”"「」（）()《》]/g, '').replace(/[A-Za-zÀ-ỹ]+/g, ' ').replace(/\s+/g, ' ').trim(); }
  function zhOnly(s) { return (String(s).match(/[㐀-鿿0-9，。、；：！？“”%％]+/g) || []).join('，'); }
  function sayHash(s) { // FNV-1a 32 bit
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ('0000000' + h.toString(16)).slice(-8);
  }

  // ---------- Ngày ----------
  function today(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function addDays(day, n) { var p = day.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2] + n); return today(d); }
  function diffDays(a, b) { var pa = a.split('-'), pb = b.split('-'); return Math.round((new Date(+pb[0], +pb[1] - 1, +pb[2]) - new Date(+pa[0], +pa[1] - 1, +pa[2])) / 864e5); }

  // ---------- Ôn ngắt quãng (giáo trình: 1, 3, 7, 14 ngày; thêm 30) ----------
  var GAPS = [1, 3, 7, 14, 30];
  function srsReview(item, ok, day) {
    day = day || today();
    item = item || { box: 0 };
    if (ok) { item.box = Math.min((item.box || 0) + 1, GAPS.length); }
    else item.box = Math.max((item.box || 0) - 1, 0);
    item.due = addDays(day, ok ? GAPS[item.box - 1] : 1);
    item.last = day;
    return item;
  }
  function isDue(item, day) { return !!item && !!item.due && item.due <= (day || today()); }

  // ---------- Hồ sơ chơi ----------
  var LEVELS = [
    [0, 'Khách mới đến phố'], [60, 'Người gọi trà'], [180, 'Bạn quen của quán'], [400, 'Người ghi lịch hẹn'],
    [750, 'Người chỉ đường'], [1200, 'Người kể chuyện'], [1800, 'Người phân tích'], [2600, 'Nhà nghiên cứu nhỏ'],
    [3600, 'Người điều phối'], [5000, 'Người dẫn đường Master']
  ];
  function level(xp) {
    var i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++;
    var cur = LEVELS[i], next = LEVELS[i + 1];
    return { n: i + 1, name: cur[1], from: cur[0], to: next ? next[0] : null, pct: next ? (xp - cur[0]) / (next[0] - cur[0]) : 1 };
  }
  function newProfile() { return { v: 1, xp: 0, days: {}, lessons: {}, chars: {}, stamps: {}, badges: {}, goal: 30, games: {} }; }
  function addXp(p, n, day) { day = day || today(); p.xp += n; p.days[day] = (p.days[day] || 0) + n; return p; }
  function streak(p, day) {
    day = day || today(); var n = 0, d = day;
    if (!p.days[d]) d = addDays(d, -1); // hôm nay chưa học thì vẫn giữ chuỗi đến hôm qua
    while (p.days[d]) { n++; d = addDays(d, -1); }
    return n;
  }
  // điểm theo giáo trình: 10 điểm lần đầu tự làm đúng, 4 điểm cho lượt ôn đến hạn làm đúng
  var XP = { lessonFirst: 10, lessonRepeat: 2, reviewDue: 4, charPerfect: 6, charGood: 4, charOk: 2, gameHit: 1, open: 12 };
  function starsFor(mistakes, strokes) {
    if (mistakes === 0) return 3;
    if (mistakes <= Math.max(1, Math.round(strokes / 4))) return 2;
    return 1;
  }
  var BADGES = [
    { id: 'first-char', name: 'Nét đầu tiên', desc: 'Viết xong chữ Hán đầu tiên khi che mẫu', icon: '一' },
    { id: 'ten-chars', name: 'Mười chữ', desc: 'Viết 10 chữ khác nhau khi che mẫu', icon: '十' },
    { id: 'fifty-chars', name: 'Ngòi bút vững', desc: 'Viết 50 chữ khác nhau khi che mẫu', icon: '笔' },
    { id: 'perfect-5', name: 'Không trượt nét', desc: '5 chữ đạt 3 sao', icon: '★' },
    { id: 'streak-3', name: 'Ba ngày liền', desc: 'Học 3 ngày liên tiếp', icon: '三' },
    { id: 'streak-7', name: 'Một tuần', desc: 'Học 7 ngày liên tiếp', icon: '七' },
    { id: 'tones', name: 'Tai thính', desc: 'Đúng 20 câu ở trò Săn thanh điệu', icon: '耳' },
    { id: 'tea', name: 'Chủ quán', desc: 'Đạt 30 điểm một lượt Quán trà', icon: '茶' },
    { id: 'base', name: 'Qua phần nền tảng', desc: 'Hoàn thành 80 bài đầu', icon: '门' },
    { id: 'master', name: 'Master', desc: 'Hoàn thành cả 176 bài', icon: '辩' }
  ];
  function evalBadges(p, day) {
    var got = [];
    var chars = Object.keys(p.chars).filter(function (c) { return p.chars[c].best > 0; });
    var perfect = Object.keys(p.chars).filter(function (c) { return p.chars[c].best === 3; }).length;
    var nLessons = Object.keys(p.lessons).filter(function (k) { return /^\d+$/.test(k); }).length; // chỉ 176 bài của sách
    var base = 0; for (var i = 1; i <= 80; i++) if (p.lessons[i]) base++;
    var s = streak(p, day);
    var cond = {
      'first-char': chars.length >= 1, 'ten-chars': chars.length >= 10, 'fifty-chars': chars.length >= 50, 'perfect-5': perfect >= 5,
      'streak-3': s >= 3, 'streak-7': s >= 7, tones: (p.games.toneHits || 0) >= 20, tea: (p.games.teaBest || 0) >= 30,
      base: base >= 80, master: nLessons >= 176
    };
    BADGES.forEach(function (b) { if (cond[b.id] && !p.badges[b.id]) { p.badges[b.id] = day || today(); got.push(b); } });
    return got;
  }

  return {
    mark: mark, numToMarks: numToMarks, syllables: syllables, checkPinyin: checkPinyin, segment: segment, TONE_NAME: TONE_NAME,
    tokenize: tokenize, stripPunct: stripPunct, shuffle: shuffle, rng: rng,
    cleanSay: cleanSay, zhOnly: zhOnly, sayHash: sayHash,
    today: today, addDays: addDays, diffDays: diffDays,
    GAPS: GAPS, srsReview: srsReview, isDue: isDue,
    LEVELS: LEVELS, level: level, newProfile: newProfile, addXp: addXp, streak: streak, XP: XP, starsFor: starsFor,
    BADGES: BADGES, evalBadges: evalBadges
  };
}));
