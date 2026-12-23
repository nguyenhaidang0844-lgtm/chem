/* Trang làm đề dùng chung cho Vật lý 12 (mặc định) và Sinh học 12 (sinh-de.html đặt window.EXAM_PAGE trước khi nạp file này).
   Bản rút gọn của js/app.js — không lý thuyết, không bảng xếp hạng (Firestore chỉ nhận đề Hóa) */
(function (g) {
  'use strict';
  var C = g.Chem, R = g.Render, $ = function (s, el) { return (el || document).querySelector(s); };
  var app = $('#app');
  var P = g.EXAM_PAGE || {
    key: 'ly12.history.v1', short: 'Lý 12', h1: 'Ôn thi<br>Vật lý 12', chip: 'Chương 1 · Vật lí nhiệt · Chương 2 · Khí lí tưởng',
    lead: 'Ôn thi học kì I: Vật lí nhiệt và Khí lí tưởng. Chọn một trong ba phần bên dưới, câu nào cũng có lời giải.',
    hub: true, // trang mở đầu chỉ có 3 phần: ôn nhanh, làm theo phần, làm full đề
    minutes: 45, mins: '45 – 50 phút', foot: 'Vật lí nhiệt · Khí lí tưởng · Ôn thi HK1'
  };
  var HKEY = P.key;
  function duration(meta) { return (meta.minutes || P.minutes) * 60; }
  var S = null, timer = null;

  function loadHistory() { try { return JSON.parse(localStorage.getItem(HKEY)) || []; } catch (e) { return []; } }
  function saveHistory(list) { try { localStorage.setItem(HKEY, JSON.stringify(list.slice(0, 200))); } catch (e) { /* bỏ qua */ } }
  function best(id) { var b = null; loadHistory().forEach(function (h) { if (h.id === id && h.mode === 'thi' && (b === null || h.total > b)) b = h.total; }); return b; }
  function mmss(s) { s = Math.max(0, s); var m = Math.floor(s / 60), x = s % 60; return (m < 10 ? '0' : '') + m + ':' + (x < 10 ? '0' : '') + x; }
  function newSeed() { return 100000 + Math.floor(Math.random() * 900000); }
  function two(n) { return (n < 10 ? '0' : '') + n; }

  // ---------- Đăng nhập (chỉ hiển thị tài khoản; Lý không có bảng xếp hạng nên không gửi điểm) ----------
  var B = g.Backend, U = null;
  function authHTML() {
    if (!B.enabled) return '<a class="btn" href="#modes">Bắt đầu</a>';
    if (!U) return '<button class="btn" data-act="login">Đăng nhập</button>';
    return '<span class="who" style="color:#fff">' + C.esc(U.name || '') + '</span><button class="link" data-act="logout" style="color:#fff">Đăng xuất</button>';
  }
  function onAuth(u) {
    U = u;
    var box = $('#authbox'); if (box) box.innerHTML = authHTML();
  }

  // ---------- Hoa anh đào pixel ----------
  var FLOWER = ['....PP...PP....', '...PLLP.PLLP...', '..PLLLLPLLLLP..', '..PLLLLLLLLLP..', '...PLLLLLLLP...', '..PPLLLLLLLPP..', '.PLLLLLYLLLLLP.',
    'PLLLLLYDYLLLLLP', '.PLLLLLYLLLLLP.', '..PPLLLLLLLPP..', '...PLLLLLLLP...', '..PLLLLLLLLLP..', '..PLLLLPLLLLP..', '...PLLP.PLLP...', '....PP...PP....'];
  var COL = { P: '#ff8fb3', L: '#ffd3e2', Y: '#ffd166', D: '#9b1c40' };
  function sakura() {
    var r = '';
    FLOWER.forEach(function (row, y) { for (var x = 0; x < row.length; x++) { var c = COL[row.charAt(x)]; if (c) r += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + c + '"/>'; } });
    return '<svg viewBox="0 0 15 15" aria-hidden="true">' + r + '</svg>';
  }
  function petals() {
    var h = '<div class="petals" aria-hidden="true">';
    for (var i = 0; i < 16; i++) {
      var s = 6 + (i * 5) % 9;
      h += '<i style="--x:' + (3 + (i * 37) % 94) + '%;--s:' + s + 'px;--d:' + (9 + (i * 7) % 8) + 's;--l:-' + ((i * 3) % 12) + 's;--dx:' + ((i % 2 ? 1 : -1) * (30 + (i * 11) % 60)) + 'px"></i>';
    }
    return h + '</div>';
  }
  function logo(extra) { return '<a class="logo" href="index.html" style="color:inherit;text-decoration:none">' + sakura() + '<span>' + P.short + (extra ? '<small>' + extra + '</small>' : '') + '</span></a>'; }

  // ---------- Trang chủ ----------
  var pickMode = 'thi';

  // ---------- Vật lý: trang mở đầu 3 phần và mục Làm theo phần ----------
  var VIEWS = { '#theo-phan': 'phan', '#full-de': 'de', '#hardcore': 'hard' }, pickCh = 0, SEEN = 'ly12.seen.v1';
  function viewNow() { return P.hub ? (VIEWS[location.hash] || 'hub') : 'de'; }
  function bar(extra, back) {
    return '<header class="topbar"><div class="wrap topbar-in">' + logo(extra) + '<div class="tb-right">' + (back ? '<a class="link" href="#" style="color:#fff">← Vật lý</a>' : '') + '<span id="authbox">' + authHTML() + '</span></div></div></header>';
  }
  function bigCard(no, chap, name, desc, foot, link) {
    return '<div class="card"><div class="no">' + no + '</div><div class="chap">' + chap + '</div><h3>' + name + '</h3><p>' + desc + '</p><div class="cardfoot"><span>' + foot + '</span>' + link + '</div></div>';
  }
  function hub() {
    app.innerHTML = bar('Ôn thi HK1') + '<section class="hero">' + petals() + '<div class="wrap"><div><span class="chip">' + P.chip + '</span><h1>' + P.h1 + '</h1><p class="lead">' + P.lead + '</p></div></div></section>' +
      '<section class="cream"><div class="wrap"><div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(250px,1fr))">' +
      bigCard('01', 'Ít thời gian', 'Ôn nhanh', 'Tờ công thức, cách làm từng dạng, chỗ hay sai và 20 câu tự kiểm tra. Có bản PDF để in.', '7 thẻ', '<a class="btn" href="vat-ly-on-nhanh.html">Ôn nhanh</a>') +
      bigCard('02', 'Luyện từng dạng', 'Làm theo phần', 'Chọn riêng trắc nghiệm, đúng/sai hoặc trả lời ngắn, theo từng chương. Xem đáp án ngay sau mỗi câu.', 'Phần I · II · III', '<a class="btn" href="#theo-phan">Chọn phần</a>') +
      bigCard('03', 'Như thi thật', 'Làm full đề', '2 đề ôn thầy cô phát, đề cương của trường và 20 đề tự soạn. Có tính giờ, nộp bài xong có điểm và lời giải. Có đề hardcore, máy tự bốc và trộn nhiều đề.', '28 câu mỗi đề', '<a class="btn" href="#full-de">Chọn đề</a>') +
      '</div></div></section><footer class="foot"><div class="wrap"><span><b>' + P.short + '</b> · ' + P.foot + '</span></div></footer>';
  }
  var PARTS = [['mcq', 'Phần I', 'Trắc nghiệm', 18], ['tf', 'Phần II', 'Đúng / sai', 4], ['short', 'Phần III', 'Trả lời ngắn', 6]];
  function cauDeCuong(kind) {
    var D = g.LY12DC;
    return kind === 'short' ? D.short.map(function (q) { var o = JSON.parse(JSON.stringify(q)); o.unit = q.unit ? C.esc(q.unit) : ''; return o; }) : D[kind];
  }
  // Kho câu: mọi đề trong trang + đề cương của trường, bỏ câu trùng
  function pool(kind, ch) {
    var D = g.LY12DC, all = [];
    C.Exams.list().forEach(function (m) { all = all.concat(C.Exams.parts(m.id)[kind]); });
    if (D) all = all.concat(cauDeCuong(kind));
    return khongTrung(all).filter(function (q) { return !ch || q.ch === ch; });
  }
  function khongTrung(list) {
    var seen = {};
    return list.filter(function (q) {
      var k = q.text + (q.options ? q.options.slice().sort().join() : '') + (q.items ? q.items.map(function (x) { return x.t; }).join() : '');
      if (seen[k]) return false;
      return (seen[k] = true);
    });
  }
  function qkey(q) { var s = q.text, h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h.toString(36); }
  // Bốc câu chưa gặp trước; gặp hết rồi thì quay vòng lại từ đầu
  function draw(kind, ch, n) {
    var r = C.makeRng(newSeed()), list = r.shuffle(pool(kind, ch)), old = {};
    try { old = JSON.parse(localStorage.getItem(SEEN)) || {}; } catch (e) { /* bỏ qua */ }
    var fresh = list.filter(function (q) { return !old[qkey(q)]; }), got = fresh.slice(0, n);
    if (got.length < n) {
      list.forEach(function (q) { delete old[qkey(q)]; });
      got = got.concat(list.filter(function (q) { return got.indexOf(q) < 0; }).slice(0, n - got.length));
    }
    got.forEach(function (q) { old[qkey(q)] = 1; });
    try { localStorage.setItem(SEEN, JSON.stringify(old)); } catch (e) { /* bỏ qua */ }
    return got.map(function (q) { return xao(q, kind, r); });
  }
  function xao(q, kind, r) {
    var o = JSON.parse(JSON.stringify(q)), idx = [0, 1, 2, 3]; o.type = kind;
    if (kind === 'mcq') {
      if (!o.fixed && !C.nhacChuCai(o.explain)) idx = r.shuffle(idx);
      o.correct = idx.indexOf(q.answer); o.options = idx.map(function (i) { return q.options[i]; });
    }
    return o;
  }
  function phan() {
    var h = bar('Làm theo phần', true) + '<section class="cream"><div class="wrap"><h2 class="sec-title">Làm theo phần</h2><p class="sec-sub">Mỗi lượt lấy số câu bằng đúng một phần trong đề thi, ưu tiên câu bạn chưa gặp. Không tính giờ.</p><div class="modes" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">';
    [[0, 'Cả hai chương', 'Trộn chung'], [1, 'Chương 1', 'Vật lí nhiệt'], [2, 'Chương 2', 'Khí lí tưởng']].forEach(function (x) {
      h += '<button class="mode' + (pickCh === x[0] ? ' on' : '') + '" data-act="ch" data-v="' + x[0] + '"><b>' + x[1] + '</b><small>' + x[2] + '</small></button>';
    });
    h += '</div><div class="grid" style="margin-top:28px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr))">';
    PARTS.forEach(function (p, i) {
      h += bigCard('0' + (i + 1), p[1], p[2], p[3] + ' câu mỗi lượt, lấy từ kho ' + pool(p[0], pickCh).length + ' câu.', p[3] + ' câu', '<button class="btn" data-act="part" data-v="' + p[0] + '">Làm bài</button>');
    });
    app.innerHTML = h + '</div></div></section>';
  }
  function startPart(kind) {
    var p = PARTS.filter(function (x) { return x[0] === kind; })[0];
    S = { id: 'phan', part: kind, meta: { title: p[1] + ' · ' + p[2] }, mode: 'luyen', qs: draw(kind, pickCh, p[3]), answers: {}, checked: {}, t0: Date.now(), done: false };
    exam();
  }

  // ---------- Hardcore: tự chọn đề để trộn (tools/test-ly-hard.js) ----------
  var HKEEP = 'ly12.hard.v1', KINDS = ['mcq', 'tf', 'short'], hard = { ids: [], n: 28 };
  var SIZES = [[28, '28 câu', 'Bằng một đề thi: 18 – 4 – 6'], [56, '56 câu', 'Gấp đôi đề thi: 36 – 8 – 12'], [0, 'Làm hết', 'Mọi câu của các đề đã chọn']];
  function hardSources() {
    var l = C.Exams.list().map(function (m) { var on = m.section === 'on'; return { id: m.id, on: on, label: (on ? 'Đề ôn ' : 'Đề ') + m.id.replace(/\D/g, ''), name: on ? 'Thầy cô phát' : m.title.split('·').pop().trim() }; });
    if (g.LY12DC) l.splice(l.filter(function (x) { return x.on; }).length, 0, { id: 'dc', on: true, label: 'Đề cương', name: 'Của trường, 47 câu' });
    return l;
  }
  function loadHard() {
    try { var o = JSON.parse(localStorage.getItem(HKEEP)); if (o && Array.isArray(o.ids)) hard = { ids: o.ids, n: o.n }; } catch (e) { /* bỏ qua */ }
    hard.ids = hardSources().map(function (x) { return x.id; }).filter(function (id) { return hard.ids.indexOf(id) >= 0; });
    if (!SIZES.some(function (x) { return x[0] === hard.n; })) hard.n = 28;
  }
  function keepHard() { try { localStorage.setItem(HKEEP, JSON.stringify(hard)); } catch (e) { /* bỏ qua */ } }
  // Các câu của những đề đã chọn, bỏ câu trùng, mỗi câu nhớ mình ở đề nào
  function hardPool(ids, kind) {
    var all = [];
    hardSources().forEach(function (s) {
      if (ids.indexOf(s.id) < 0) return;
      (s.id === 'dc' ? cauDeCuong(kind) : C.Exams.parts(s.id)[kind]).forEach(function (q) { var o = JSON.parse(JSON.stringify(q)); o.src = s.label; all.push(o); });
    });
    return khongTrung(all);
  }
  function quota(kind, n) { return n ? { mcq: 18, tf: 4, short: 6 }[kind] * n / 28 : Infinity; }
  function hardCount(ids, n) { return KINDS.reduce(function (a, k) { return a + Math.min(quota(k, n), hardPool(ids, k).length); }, 0); }
  function hardMinutes(count) { return Math.ceil(count * P.minutes / 28 / 5) * 5; }
  // Ý sau nối theo ý trước ("khi đó", "quá trình này") thì giữ thứ tự a b c d
  function noiY(q) { return q.items.some(function (x) { return /(khi|lúc) đó| này(?=[\s.,;:]|$)/i.test(x.t); }); }
  function buildHard(ids, n, seed) {
    var r = C.makeRng(seed), out = [], used = {};
    KINDS.forEach(function (kind) {
      var by = {}, got = [], need = quota(kind, n), order;
      r.shuffle(hardPool(ids, kind)).forEach(function (q) { (by[q.src] = by[q.src] || []).push(q); });
      order = r.shuffle(Object.keys(by));
      // luôn lấy từ đề đang góp ít câu nhất, để đề nào đã chọn cũng có câu
      while (got.length < need && order.length) {
        var k = order.reduce(function (a, b) { return (used[b] || 0) < (used[a] || 0) ? b : a; });
        got.push(by[k].pop()); used[k] = (used[k] || 0) + 1;
        if (!by[k].length) order.splice(order.indexOf(k), 1);
      }
      got.forEach(function (q) {
        var o = xao(q, kind, r);
        if (kind === 'tf' && !noiY(o)) o.items = r.shuffle(o.items);
        out.push(o);
      });
    });
    return r.shuffle(out);
  }
  function hardMax(qs) { return qs.reduce(function (a, q) { return a + (q.type === 'tf' ? 1 : 0.25); }, 0); }
  function hardPage() {
    loadHard();
    var src = hardSources(), n = hard.ids.length, count = hardCount(hard.ids, hard.n), ok = n >= 2;
    function chip(act, v, on, a, b) { return '<button class="mode' + (on ? ' on' : '') + '" aria-pressed="' + on + '" data-act="' + act + '" data-v="' + v + '"><b>' + C.esc(a) + '</b><small>' + C.esc(b) + '</small></button>'; }
    function group(title, on) {
      return '<div class="phan"><h3 class="phan-title">' + title + '</h3></div><div class="modes" style="margin-top:14px;gap:14px;grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">' +
        src.filter(function (x) { return x.on === on; }).map(function (x) { return chip('hpick', x.id, hard.ids.indexOf(x.id) >= 0, x.label, x.name); }).join('') + '</div>';
    }
    app.innerHTML = bar('Hardcore', true) + '<section class="cream"><div class="wrap"><h2 class="sec-title">Hardcore tự trộn</h2>' +
      '<p class="sec-sub">Chọn từ 2 đề trở lên. Trắc nghiệm, đúng/sai và trả lời ngắn nằm lẫn vào nhau, đảo cả câu lẫn phương án. Nộp bài mới biết đáp án.</p>' +
      '<div class="rbtns"><button class="btn small" data-act="hrand">Bốc ngẫu nhiên 3 đề</button><button class="link" data-act="hall">Chọn hết</button><button class="link" data-act="hnone">Bỏ chọn hết</button></div>' +
      group('Đề của trường, thầy cô', true) + group('20 đề tự soạn', false) +
      '<div class="phan"><h3 class="phan-title">Số câu</h3></div><div class="modes" style="margin-top:14px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">' +
      SIZES.map(function (x) { return chip('hsize', x[0], hard.n === x[0], x[1], x[2]); }).join('') + '</div>' +
      '<div class="panel" style="position:sticky;bottom:12px;z-index:5;margin-top:28px;padding:14px 18px;display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap"><span>' +
      (ok ? 'Đã chọn <b>' + n + ' đề</b> · <b>' + count + ' câu</b> · ' + hardMinutes(count) + ' phút' : n ? 'Đã chọn 1 đề, chọn thêm ít nhất 1 đề nữa.' : 'Chưa chọn đề nào.') +
      '</span><button class="btn" data-act="hgo"' + (ok ? '' : ' disabled style="opacity:.45"') + '>Làm bài</button></div></div></section>';
  }
  function hardAgain(t) { // vẽ lại trang chọn, giữ vị trí cuộn và nút đang bấm
    keepHard(); var y = window.scrollY, a = t.getAttribute('data-act'), v = t.getAttribute('data-v');
    hardPage(); window.scrollTo(0, y);
    var b = $('[data-act="' + a + '"]' + (v === null ? '' : '[data-v="' + v + '"]')); if (b) b.focus({ preventScroll: true });
  }
  // Máy tự bốc: 4 đề bất kì, 28 câu
  function startAuto() { startHard(C.makeRng(newSeed()).shuffle(hardSources().map(function (x) { return x.id; })).slice(0, 4), 28, newSeed(), true); }
  function startHard(ids, n, seed, auto) {
    if (ids.length < 2) return;
    stopTimer();
    var qs = buildHard(ids, n, seed), names = hardSources().filter(function (x) { return ids.indexOf(x.id) >= 0; }).map(function (x) { return x.label; });
    S = { id: 'hard', hard: { ids: ids.slice(), n: n, auto: !!auto }, max: hardMax(qs), seed: seed, mode: 'thi', qs: qs, answers: {}, checked: {}, t0: Date.now(), done: false,
      meta: { minutes: hardMinutes(qs.length), title: 'Hardcore · ' + (names.length > 4 ? names.slice(0, 3).join(' + ') + ' + ' + (names.length - 3) + ' đề khác' : names.join(' + ')) } };
    S.left = duration(S.meta);
    exam(); timer = setInterval(tick, 1000);
  }
  function home() {
    stopTimer(); S = null; window.scrollTo(0, 0);
    var v = viewNow();
    if (v === 'hub') return hub();
    if (v === 'phan') return phan();
    if (v === 'hard') return hardPage();
    var exams = C.Exams.list(), hist = loadHistory();
        var h = P.hub ? bar('Làm full đề', true) : '<header class="topbar"><div class="wrap topbar-in">' + logo('Ôn thi HK1') + '<div class="tb-right">' + '<a class="link" href="#modes" style="color:#fff">Bộ đề</a><a class="link" href="#scoring" style="color:#fff">Điểm</a>' + '<span id="authbox">' + authHTML() + '</span></div></div></header>';
    if (!P.hub) h += '<section class="hero">' + petals() + '<div class="wrap"><div><span class="chip">' + P.chip + '</span>' +
      '<h1>' + P.h1 + '</h1>' +
      '<p class="lead">' + P.lead + '</p>' +
      '<div class="hero-cta">' + '<a class="btn" href="#modes">Chọn đề</a><a class="btn ghost" href="#scoring">Cách tính điểm</a>' + '</div></div>' +
      '<div class="pixcard"><div class="pixpanel">' + sakura() + '</div><div class="pixcap">Cấu trúc mỗi đề · 28 câu · ' + P.mins + '</div>' +
      '<div class="stats"><div class="stat"><b>18</b><span>Trắc nghiệm</span></div><div class="stat"><b>04</b><span>Đúng / Sai</span></div><div class="stat"><b>06</b><span>Trả lời ngắn</span></div></div></div></div></section>';

    h += '<section class="cream" id="modes"><div class="wrap">' + (P.hub ? '<div class="grid" style="margin-bottom:44px"><div class="card mix"><div class="no"><span class="tag">Máy tự bốc</span>HC</div><div class="chap">Mỗi lần bấm ra một đề khác</div><h3>Hardcore</h3><p>Máy tự bốc 4 đề bất kì rồi trộn thành một đề 28 câu, 45 phút. Các dạng câu nằm lẫn vào nhau, đảo cả đáp án, nộp bài mới biết đúng sai.</p><div class="cardfoot"><button class="btn" data-act="hauto">Bốc đề, làm luôn</button><a class="link" href="#hardcore">Tự chọn đề</a></div></div></div>' : '') + '<h2 class="sec-title">Chọn chế độ</h2><p class="sec-sub">Thi thử để làm như thi thật, luyện tập để xem đáp án từng câu.</p>' +
      '<div class="modes"><button class="mode' + (pickMode === 'thi' ? ' on' : '') + '" data-act="mode" data-v="thi"><b>Thi thử</b><small>' + P.mins + ', chấm điểm khi nộp bài</small></button>' +
      '<button class="mode' + (pickMode === 'luyen' ? ' on' : '') + '" data-act="mode" data-v="luyen"><b>Luyện tập</b><small>Không giới hạn giờ, xem đáp án ngay</small></button></div>' +
      '<h2 class="sec-title" style="margin-top:44px">Bộ đề</h2><p class="sec-sub">' + exams.length + ' đề · mỗi đề 10 điểm.</p>';
    var secs = C.Exams.sections();
    if (!secs.length) secs = [{ id: undefined }];
    secs.forEach(function (s) {
      var list = exams.filter(function (e) { return e.section === s.id; });
      if (!list.length) return;
      if (s.title) h += '<div class="phan"><h3 class="phan-title">' + C.esc(s.title) + '</h3>' + (s.desc ? '<p class="sec-sub">' + C.esc(s.desc) + '</p>' : '') +
        (s.theory ? '<a class="link" href="' + s.theory.href + '" style="padding-left:0">Ôn lý thuyết ' + C.esc(s.theory.chap.toLowerCase()) + ' trước khi làm đề →</a>' : '') + '</div>';
      h += '<div class="grid">';
      list.forEach(function (e) {
      var b = best(e.id), no = (e.id.match(/\d+/) || ['0'])[0], name = e.title.split('·').pop().trim();
      h += '<div class="card' + (e.mix ? ' mix' : '') + '"><div class="no">' + (e.mix ? '<span class="tag">Trộn ngẫu nhiên</span>' : '') + two(parseInt(no, 10)) + '</div><div class="chap">' + C.esc(e.chapter) + '</div><h3>' + C.esc(name) + '</h3><p>' + C.esc(e.desc) + '</p>' +
        '<div class="cardfoot"><span>28 câu · 10 điểm' + (b !== null ? '<br>Cao nhất: <b>' + C.fmt(b) + '</b>' : '') + '</span><div style="display:flex;gap:8px;flex-wrap:wrap">' + (e.docx ? '<a class="btn dark" href="' + C.esc(e.docx) + '" download>Tải Word</a>' : '') + '<button class="btn" data-act="start" data-id="' + e.id + '">Làm bài</button></div></div></div>';
      });
      h += '</div>';
      if (P.hub && s.id === 'on') h += '<div class="phan"><h3 class="phan-title">Đề cương của trường</h3><p class="sec-sub">Đáp án của trường, có lời giải. Làm đủ 47 câu hoặc làm đề thử 28 câu theo ma trận.</p></div><div class="grid">' +
        bigCard('ĐC', 'Cuối học kì I', 'Đề cương ôn tập', '30 trắc nghiệm, 7 đúng/sai, 10 trả lời ngắn.', '47 câu', '<a class="btn" href="vat-ly-de-cuong.html">Vào làm</a>') + '</div>';
    });
    h += '</div></section>';

    h += '<section class="pinkband" id="scoring"><div class="wrap"><h2 class="sec-title">Cách tính điểm</h2><p class="sec-sub">Thang điểm giống đề thi tốt nghiệp THPT.</p><div class="scoregrid">' +
      '<div class="score"><b>4,5</b><h4>Phần I · 18 câu</h4><p>Trắc nghiệm nhiều lựa chọn, 0,25 điểm mỗi câu.</p></div>' +
      '<div class="score"><b>4,0</b><h4>Phần II · 4 câu</h4><p>Đúng/sai, mỗi câu 4 ý: đúng 1 ý 0,1 · 2 ý 0,25 · 3 ý 0,5 · 4 ý 1,0 điểm.</p></div>' +
      '<div class="score"><b>1,5</b><h4>Phần III · 6 câu</h4><p>Trả lời ngắn bằng số, 0,25 điểm mỗi câu.</p></div></div></div></section>';

    h += '<section class="cream"><div class="wrap"><div class="panel"><div class="histhead"><h2 class="sec-title" style="font-size:1.2rem">Lịch sử làm bài</h2>' + (hist.length ? '<button class="link" data-act="clear">Xóa lịch sử</button>' : '') + '</div>';
    if (!hist.length) h += '<p class="muted" style="margin:0">Chưa có bài nào. Hãy chọn một đề để bắt đầu.</p>';
    else {
      h += '<div class="tablewrap"><table><thead><tr><th>Thời gian</th><th>Đề</th><th>Chế độ</th><th>Điểm</th></tr></thead><tbody>';
      hist.slice(0, 15).forEach(function (x) {
        h += '<tr><td>' + C.esc(x.date) + '</td><td>' + C.esc(x.title) + '</td><td>' + (x.id === 'hard' ? 'Hardcore' : x.mode === 'thi' ? 'Thi thử' : 'Luyện tập') + '</td><td><b>' + C.fmt(x.total) + '</b>/10</td></tr>';
      });
      h += '</tbody></table></div>';
    }
    h += '</div></div></section><footer class="foot"><div class="wrap"><span><b>' + P.short + '</b> · ' + P.foot + '</span><span>Đáp án và lời giải do hệ thống tự tính, hãy đối chiếu với giáo viên khi cần.</span></div></footer>';
    app.innerHTML = h;
  }

  // ---------- Bắt đầu / làm bài ----------
  function start(id, seed, mode) {
    var meta = C.Exams.list().filter(function (e) { return e.id === id; })[0];
    S = { id: id, meta: meta, seed: seed, mode: mode, qs: C.build(id, seed), answers: {}, checked: {}, t0: Date.now(), left: duration(meta), done: false };
    exam();
    if (mode === 'thi') { timer = setInterval(tick, 1000); }
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function tick() {
    S.left = duration(S.meta) - Math.floor((Date.now() - S.t0) / 1000);
    var el = $('#clock'); if (el) { el.textContent = mmss(S.left); el.classList.toggle('warn', S.left <= 300); }
    if (S.left <= 0) submit(true);
  }
  var SECT = [['mcq', 'Phần I. Trắc nghiệm nhiều phương án lựa chọn', 'Mỗi câu chỉ có một đáp án đúng · 0,25 điểm/câu'],
    ['tf', 'Phần II. Trắc nghiệm đúng/sai', 'Đúng 1 ý: 0,1 · 2 ý: 0,25 · 3 ý: 0,5 · 4 ý: 1,0 điểm'],
    ['short', 'Phần III. Trắc nghiệm trả lời ngắn', 'Nhập kết quả dạng số · 0,25 điểm/câu']];

  function qHTML(i) {
    var q = S.qs[i], state = (S.done || S.checked[i]) ? 'checked' : 'open';
    var h = R.questionHTML(q, i, S.answers[i], state);
    if (S.mode === 'luyen' && !S.done && state === 'open' && q.type !== 'mcq') {
      h = h.replace(/<\/article>$/, '<button class="btn small" data-act="check">Kiểm tra đáp án</button></article>');
    }
    return h;
  }
  function exam() {
    window.scrollTo(0, 0);
    var h = '<header class="topbar"><div class="wrap topbar-in"><div>' + logo(C.esc(S.meta.title) + ' · ' + (S.mode === 'thi' ? 'Thi thử' : 'Luyện tập')) + '</div><div class="tb-right">' +
      (S.mode === 'thi' ? '<div class="clock" id="clock">' + mmss(S.left) + '</div>' : '') +
      '<button class="link" data-act="home" style="color:#fff">Thoát</button><button class="btn" data-act="submit">Nộp bài</button></div></div></header>';
    h += '<div class="wrap layout"><main id="qs">';
    if (S.hard) h += hardHead() + S.qs.map(function (q, i) { return qHTML(i); }).join('');
    else SECT.forEach(function (s) {
      if (S.part && S.part !== s[0]) return;
      h += '<h2 class="sect">' + s[1] + '<small>' + s[2] + '</small></h2>';
      S.qs.forEach(function (q, i) { if (q.type === s[0]) h += qHTML(i); });
    });
    h += '</main><aside class="palette"><h4>Danh sách câu</h4><div class="pgrid" id="pal">';
    S.qs.forEach(function (q, i) { h += '<a href="#q' + i + '" id="p' + i + '">' + (i + 1) + '</a>'; });
    h += '</div><div class="pcount" id="pcount"></div></aside></div>';
    app.innerHTML = h;
    S.qs.forEach(function (q, i) { paint(i); });
    counter();
  }
  function hardHead() { return '<h2 class="sect">' + C.esc(S.meta.title) + '<small>Trắc nghiệm và trả lời ngắn 0,25 điểm/câu · Đúng/sai: 1 ý 0,1 · 2 ý 0,25 · 3 ý 0,5 · 4 ý 1,0 điểm · tổng ' + (S.max === 10 ? '10 điểm' : C.fmt(S.max) + ' điểm, quy về 10') + '</small></h2>'; }
  function paint(i) {
    var p = $('#p' + i); if (!p) return;
    p.className = C.isAnswered(S.qs[i], S.answers[i]) ? 'done' : '';
  }
  function counter() {
    var n = 0; S.qs.forEach(function (q, i) { if (C.isAnswered(q, S.answers[i])) n++; });
    var el = $('#pcount'); if (el) el.textContent = 'Đã làm ' + n + '/' + S.qs.length + ' câu';
  }
  function redraw(i) {
    var el = $('#q' + i); if (!el) return;
    var tmp = document.createElement('div'); tmp.innerHTML = qHTML(i);
    el.replaceWith(tmp.firstChild);
  }

  // ---------- Nộp bài & kết quả ----------
  function submit(auto) {
    if (!S || S.done) return;
    if (!auto) {
      var left = S.qs.filter(function (q, i) { return !C.isAnswered(q, S.answers[i]); }).length;
      if (!confirm(left ? 'Bạn còn ' + left + ' câu chưa làm. Vẫn nộp bài?' : 'Nộp bài ngay bây giờ?')) return;
    }
    stopTimer(); S.done = true;
    var sc = C.scoreExam(S.qs, S.answers), used = Math.floor((Date.now() - S.t0) / 1000);
    if (S.part) { result(sc, used, auto); return; } // làm theo phần không ghi vào lịch sử điểm /10
    if (S.hard) sc.total = Math.round(sc.total / S.max * 1000) / 100;
    var list = loadHistory();
    var d = new Date();
    list.unshift({ id: S.id, title: S.meta.title, seed: S.seed, mode: S.mode, total: sc.total, parts: sc.parts, used: used,
      date: two(d.getDate()) + '/' + two(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + two(d.getHours()) + ':' + two(d.getMinutes()) });
    saveHistory(list);
    result(sc, used, auto);
  }
  function hardParts(sc) {
    return [['mcq', 'Trắc nghiệm'], ['tf', 'Đúng/sai'], ['short', 'Trả lời ngắn']].map(function (x) {
      return '<li>' + x[1] + ': <b>' + C.fmt(sc.parts[x[0]]) + '</b>/' + C.fmt(hardMax(S.qs.filter(function (q) { return q.type === x[0]; }))) + ' đ</li>';
    }).join('');
  }
  function result(sc, used, auto) {
    window.scrollTo(0, 0);
    var h = '<header class="topbar"><div class="wrap topbar-in"><div>' + logo('Kết quả · ' + C.esc(S.meta.title)) + '</div><div class="tb-right"><button class="link" data-act="home" style="color:#fff">Trang chủ</button></div></div></header>';
    var full = S.part === 'tf' ? 1 : 0.25, dung = S.qs.filter(function (q, i) { return C.scoreQuestion(q, S.answers[i]) >= full; }).length;
    if (S.part) h += '<section class="resultband"><div class="wrap"><div class="big">' + dung + '<small>/' + S.qs.length + '</small></div><div><p style="margin:0">' + (S.part === 'tf' ? 'Số câu đúng cả 4 ý' : 'Số câu đúng') + ' · Thời gian: <b>' + mmss(used) + '</b></p><ul class="parts"><li>Điểm phần này: <b>' + C.fmt(sc.total) + '</b>/' + C.fmt(full * S.qs.length) + '</li></ul>' +
      '<div class="rbtns"><button class="btn" data-act="part" data-v="' + S.part + '">Làm lượt khác</button><button class="btn ghost" data-act="home">Chọn phần khác</button></div></div></div></section>';
    else h += '<section class="resultband"><div class="wrap"><div class="big">' + C.fmt(sc.total) + '<small>/10</small></div><div><p style="margin:0">' + (auto ? 'Hết giờ, hệ thống đã tự nộp bài. ' : '') + 'Thời gian làm bài: <b>' + mmss(used) + '</b></p>' +
      '<ul class="parts">' + (S.hard ? hardParts(sc) : '<li>Phần I: <b>' + C.fmt(sc.parts.mcq) + '</b>/4,5</li><li>Phần II: <b>' + C.fmt(sc.parts.tf) + '</b>/4</li><li>Phần III: <b>' + C.fmt(sc.parts.short) + '</b>/1,5</li>') + '</ul>' +
      '<div class="rbtns"><button class="btn" data-act="again" data-same="0">' + (S.hard ? (S.hard.auto ? 'Bốc đề khác' : 'Trộn lại đề mới') : 'Làm lại (xáo phương án)') + '</button><button class="btn ghost" data-act="again" data-same="1">Làm lại đúng đề này</button></div></div></div></section>';
    h += '<div class="wrap" style="padding-bottom:40px"><main id="qs">';
    if (S.hard) h += hardHead() + S.qs.map(function (q, i) { return R.questionHTML(q, i, S.answers[i], 'checked').replace('</span>', '</span><span class="muted" style="font-size:.85rem">' + C.esc(q.src) + '</span>'); }).join('');
    else SECT.forEach(function (s) {
      if (S.part && S.part !== s[0]) return;
      h += '<h2 class="sect">' + s[1] + '</h2>';
      S.qs.forEach(function (q, i) { if (q.type === s[0]) h += R.questionHTML(q, i, S.answers[i], 'checked'); });
    });
    h += '</main></div>';
    app.innerHTML = h;
  }

  // ---------- Sự kiện ----------
  function qIndex(el) { var a = el.closest('.q'); return a ? parseInt(a.getAttribute('data-i'), 10) : -1; }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]'); if (!t) return;
    var act = t.getAttribute('data-act'), i = qIndex(t);
    if (act === 'mode') { pickMode = t.getAttribute('data-v'); var y = window.scrollY; home(); window.scrollTo(0, y); }
    else if (act === 'ch') { pickCh = +t.getAttribute('data-v'); phan(); }
    else if (act === 'hpick') { var id = t.getAttribute('data-v'), at = hard.ids.indexOf(id); if (at < 0) hard.ids.push(id); else hard.ids.splice(at, 1); hardAgain(t); }
    else if (act === 'hsize') { hard.n = +t.getAttribute('data-v'); hardAgain(t); }
    else if (act === 'hall' || act === 'hnone' || act === 'hrand') {
      var ids = hardSources().map(function (x) { return x.id; });
      hard.ids = act === 'hall' ? ids : act === 'hnone' ? [] : C.makeRng(newSeed()).shuffle(ids).slice(0, 3); hardAgain(t);
    }
    else if (act === 'hauto') startAuto();
    else if (act === 'hgo') startHard(hard.ids, hard.n, newSeed());
    else if (act === 'part') startPart(t.getAttribute('data-v'));
    else if (act === 'start') {
      start(t.getAttribute('data-id'), newSeed(), pickMode);
    }
    else if (act === 'clear') { if (confirm('Xóa toàn bộ lịch sử làm bài?')) { saveHistory([]); home(); } }
    else if (act === 'home') { if (!S || S.done || confirm('Thoát và bỏ bài đang làm?')) home(); }
    else if (act === 'submit') submit(false);
    else if (act === 'again') { var same = t.getAttribute('data-same') === '1'; if (S.hard && S.hard.auto && !same) startAuto(); else if (S.hard) startHard(S.hard.ids, S.hard.n, same ? S.seed : newSeed(), S.hard.auto); else start(S.id, same ? S.seed : newSeed(), S.mode); }
    else if (act === 'mcq' && i >= 0 && !S.done) {
      S.answers[i] = parseInt(t.getAttribute('data-k'), 10);
      if (S.mode === 'luyen') S.checked[i] = true;
      redraw(i); paint(i); counter();
    }
    else if (act === 'tf' && i >= 0 && !S.done) {
      var a = S.answers[i] || [undefined, undefined, undefined, undefined];
      a[parseInt(t.getAttribute('data-k'), 10)] = t.getAttribute('data-v') === '1';
      S.answers[i] = a; redraw(i); paint(i); counter();
    }
    else if (act === 'check' && i >= 0) { S.checked[i] = true; redraw(i); }
    else if (act === 'login') { B.signIn().catch(function (err) { var c = (err && err.code) || ''; if (c !== 'auth/popup-closed-by-user' && c !== 'auth/cancelled-popup-request') alert('Không đăng nhập được (' + (c || 'lỗi mạng') + '). Hãy thử lại.'); }); }
    else if (act === 'logout') { B.signOut(); }
  });
  app.addEventListener('input', function (e) {
    var t = e.target; if (t.getAttribute('data-act') !== 'short') return;
    var i = qIndex(t); if (i < 0 || !S) return;
    S.answers[i] = t.value; paint(i); counter();
  });
  // Nút Quay lại của trình duyệt: đổi giữa 3 phần; đang làm bài thì hỏi trước
  if (P.hub) window.addEventListener('hashchange', function (e) {
    if (S && !S.done && S.qs.some(function (q, i) { return C.isAnswered(q, S.answers[i]); }) && !confirm('Thoát và bỏ bài đang làm?')) {
      history.replaceState(null, '', e.oldURL); return;
    }
    home();
  });
  window.addEventListener('beforeunload', function (e) { if (S && !S.done && S.mode === 'thi') { e.preventDefault(); e.returnValue = ''; } });

  if (P.hub) g.LY12HARD = { build: buildHard, sources: hardSources, count: hardCount, max: hardMax, linked: noiY }; // cho tools/test-ly-hard.js
  home();
  if (B.enabled) B.onChange(onAuth);
})(window);
