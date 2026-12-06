/* Luyện đề trắc nghiệm Công nghệ kiểu THPT: 24 trắc nghiệm + 4 đúng/sai, 50 phút, thang 10.
   Thêm kiểm tra nhanh theo chương (cong-nghe-de.html?quick=<sách>:<chương>): 10 trắc nghiệm + 2 đúng/sai, 15 phút.
   Luồng giống hoa.html (chọn chế độ → danh sách đề → làm bài → kết quả), không có bảng xếp hạng.
   Logic thuần (dựng đề, chấm điểm, lịch sử) nằm trong cn-core.js; file này chỉ lo giao diện. */
(function (g) {
  'use strict';
  var doc = g.document, CN = g.CN, UI = g.CNUI, BOOKS = g.CN_BOOKS || [], MAN = g.CN_MANIFEST || { chapters: {}, hsg: [] };
  var app = doc.getElementById('app'), L = ['A', 'B', 'C', 'D'];
  var HKEY = 'cn.history.v1', DURATION = CN.durationFrom(g.location.search, 50 * 60);
  var CAT = CN.examCatalog(BOOKS, MAN), ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
  var S = null, timer = null, pickMode = 'thi', onlyBook = '', quick = null;   // quick: đề kiểm tra nhanh đang mở

  function $(s, el) { return (el || doc).querySelector(s); }
  function esc(s) { return CN.esc(s); }
  function two(n) { return UI.two(n); }
  function param(k) {
    var m = new RegExp('[?&]' + k + '=([^&#]*)').exec(g.location.search);
    try { return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : ''; } catch (e) { return ''; }
  }
  function bookOf(id) { return BOOKS.filter(function (b) { return b.id === id; })[0]; }
  if (bookOf(param('b'))) onlyBook = param('b');
  function newSeed() { return 100000 + Math.floor(Math.random() * 900000); }

  // ---------- Lịch sử trong trình duyệt (hỏng hoặc bị chặn thì bỏ qua êm) ----------
  function loadHistory() { try { return CN.parseHistory(g.localStorage.getItem(HKEY)); } catch (e) { return []; } }
  function saveHistory(list) { try { g.localStorage.setItem(HKEY, JSON.stringify(list)); } catch (e) { /* bỏ qua */ } }
  function best(id) {
    var b = null;
    loadHistory().forEach(function (h) { if (h.id === id && h.mode === 'thi' && (b === null || h.total > b)) b = h.total; });
    return b;
  }

  // ---------- Danh sách đề ----------
  function entryTitle(e) {
    if (e.kind === 'quick') return 'Kiểm tra nhanh · Chương ' + e.ch;
    return e.id.slice(-1) === 'r' ? 'Đề trộn' : 'Đề số ' + e.id.split(':')[2];
  }
  function entryScope(e) { return e.kind === 'track' ? CN.TRACKS[e.track].name : bookOf(e.book).short; }
  function durationOf(e) { return CN.durationFrom(g.location.search, (e.minutes || 50) * 60); }
  function findEntry(id) {
    if (id.indexOf('q:') === 0) { var ref = CN.quickRef(id.slice(2), BOOKS); return ref && CN.quickEntry(ref.book, ref.ch, MAN); }
    return CAT.filter(function (x) { return x.id === id; })[0];
  }
  function entryCard(e, n) {
    var mix = e.mode === 'random', b = best(e.id);
    var chap = e.kind === 'book' ? 'Lớp ' + e.grade + ' · ' + esc(bookOf(e.book).short) : esc(CN.TRACKS[e.track].name) + ' · Cả ba lớp';
    var foot = e.available
      ? '<span>28 câu · 10 điểm' + (b !== null ? '<br>Cao nhất: <b>' + CN.fmt(b) + '</b>' : '') + '</span><button class="btn" data-act="start" data-id="' + e.id + '">Làm bài</button>'
      : '<span class="cn-reason">' + esc(e.reason || 'Chưa mở') + '</span>';
    return '<div class="card' + (mix ? ' mix' : '') + (e.available ? '' : ' cn-soon') + '"><div class="no">' + (mix ? '<span class="tag">Trộn ngẫu nhiên</span>' : '') + two(n) + '</div>' +
      '<div class="chap">' + chap + '</div><h3>' + entryTitle(e) + '</h3><p>' + esc(e.desc) + '</p><div class="cardfoot">' + foot + '</div></div>';
  }
  function group(title, list) {
    if (!list.length) return '';
    var ok = list.filter(function (e) { return e.available; });
    var h = '<h4 class="cn-sub">' + title + '</h4>';
    if (!ok.length) return h + '<div class="cn-empty">Sắp ra mắt. ' + esc(list[0].reason || '') + '</div>';
    return h + '<div class="grid">' + list.map(function (e, i) { return entryCard(e, i + 1); }).join('') + '</div>';
  }
  function trackSection(t, name) {
    var h = '<div class="phan"><h3 class="phan-title">Định hướng ' + name + '</h3></div>';
    if (!onlyBook) h += group('Tổng hợp cả ba lớp', CAT.filter(function (e) { return e.kind === 'track' && e.track === t; }));
    BOOKS.filter(function (b) { return b.track === t && (!onlyBook || b.id === onlyBook); }).sort(function (a, b) { return a.grade - b.grade; }).forEach(function (b) {
      h += group('Lớp ' + b.grade + ' · ' + esc(b.short), CAT.filter(function (e) { return e.kind === 'book' && e.book === b.id; }));
    });
    return /cn-sub/.test(h) ? h : '';
  }

  function topbarHome() {
    return UI.topbar('Luyện đề · Trắc nghiệm', UI.link('cong-nghe.html', 'Lý thuyết') + (quick ? UI.link('cong-nghe-de.html', 'Tất cả đề') : UI.link('#modes', 'Bộ đề') + UI.link('#nhanh', 'Kiểm tra nhanh') + UI.link('#scoring', 'Điểm')) + UI.link('cong-nghe-hsg.html', 'Tự luận HSG') + UI.link('index.html', 'Trang chủ'));
  }
  function modeButtons(sec) {
    return '<div class="modes"><button class="mode' + (pickMode === 'thi' ? ' on' : '') + '" data-act="mode" data-v="thi"><b>Thi thử</b><small>' + Math.round(sec / 60) + ' phút, chấm điểm khi nộp bài</small></button>' +
      '<button class="mode' + (pickMode === 'luyen' ? ' on' : '') + '" data-act="mode" data-v="luyen"><b>Luyện tập</b><small>Không giới hạn giờ, xem đáp án ngay</small></button></div>';
  }
  function historyPanel(hist, own) {   // own: chỉ lịch sử của bài đang mở (không kèm nút xóa toàn bộ)
    var h = '<section class="cream"><div class="wrap"><div class="panel"><div class="histhead"><h2 class="sec-title" style="font-size:1.2rem">' + (own ? 'Lần làm gần đây' : 'Lịch sử làm bài') + '</h2>' + (hist.length && !own ? '<button class="link" data-act="clear">Xóa lịch sử</button>' : '') + '</div>';
    if (!hist.length) h += '<p class="muted" style="margin:0">' + (own ? 'Bạn chưa làm bài kiểm tra của chương này.' : 'Chưa có bài nào. Hãy chọn một đề để bắt đầu.') + '</p>';
    else {
      h += '<div class="tablewrap"><table><thead><tr><th>Thời gian</th><th>Đề</th><th>Chế độ</th><th>Điểm</th></tr></thead><tbody>';
      hist.slice(0, 15).forEach(function (x) { h += '<tr><td>' + esc(x.date) + '</td><td>' + esc(x.title) + '</td><td>' + (x.mode === 'thi' ? 'Thi thử' : 'Luyện tập') + '</td><td><b>' + CN.fmt(x.total) + '</b>/10</td></tr>'; });
      h += '</tbody></table></div>';
    }
    return h + '</div></div></section>';
  }
  // Danh sách chương để kiểm tra nhanh, gom theo sách
  function quickList() {
    var h = '<section class="cream" id="nhanh"><div class="wrap"><h2 class="sec-title">Kiểm tra nhanh theo chương</h2>' +
      '<p class="sec-sub">' + CN.QUICK.mcq + ' câu trắc nghiệm + ' + CN.QUICK.tf + ' câu đúng/sai lấy từ một chương, ' + CN.QUICK.minutes + ' phút, thang 10. Hợp để ôn ngay sau khi đọc xong chương.</p>';
    BOOKS.filter(function (b) { return !onlyBook || b.id === onlyBook; }).forEach(function (b) {
      h += '<h4 class="cn-sub">Lớp ' + b.grade + ' · ' + esc(b.short) + '</h4><div class="cn-quick">';
      b.chapters.forEach(function (c) {
        var e = CN.quickEntry(b, c.ch, MAN), sc = e.available ? best(e.id) : null;
        var inner = '<span class="rn">' + (ROMAN[c.ch] || c.ch) + '</span><span class="tt">' + esc(c.title) + '</span>' + (sc !== null ? '<small>Cao nhất ' + CN.fmt(sc) + '</small>' : (e.available ? '' : '<small>Sắp ra mắt</small>'));
        h += e.available ? '<a href="cong-nghe-de.html?quick=' + b.id + ':' + c.ch + '">' + inner + '</a>' : '<span class="soon">' + inner + '</span>';
      });
      h += '</div>';
    });
    return h + '</div></section>';
  }
  // Màn mở đầu của một bài kiểm tra nhanh
  function quickHome() {
    stopTimer(); S = null; g.scrollTo(0, 0);
    var e = quick, b = bookOf(e.book), meta = b.chapters.filter(function (c) { return c.ch === e.ch; })[0], sc = best(e.id), dur = durationOf(e);
    var read = 'cn.html?b=' + b.id + '&amp;c=' + e.ch;
    doc.title = entryTitle(e) + ' · ' + b.short;
    var h = topbarHome();
    h += '<section class="hero nochem">' + UI.petals() + '<div class="wrap"><div><span class="chip">Lớp ' + b.grade + ' · ' + esc(b.short) + ' · Chương ' + e.ch + '</span><h1>Kiểm tra<br>nhanh</h1>' +
      '<p class="lead"><b>' + esc(meta.title) + '</b>: ' + CN.QUICK.mcq + ' câu trắc nghiệm (' + CN.fmt(CN.QUICK.mcPts) + ' điểm/câu) + ' + CN.QUICK.tf + ' câu đúng/sai (' + CN.fmt(CN.QUICK.tfPts) + ' điểm/câu), thang 10. Mỗi lần làm bốc câu khác từ các bài trong chương.</p>' +
      '<div class="hero-cta">' + (e.available ? '<a class="btn" href="#modes">Chọn chế độ</a>' : '') + '<a class="btn ghost" href="' + read + '">Đọc lại lý thuyết</a></div></div>' +
      '<div class="pixcard"><div class="pixpanel">' + UI.gear() + '</div><div class="pixcap">Chương ' + e.ch + ' · ' + esc(b.short) + '</div>' +
      '<div class="stats"><div class="stat"><b>' + two(CN.QUICK.mcq + CN.QUICK.tf) + '</b><span>Câu</span></div><div class="stat"><b>' + two(Math.round(dur / 60)) + '</b><span>Phút</span></div><div class="stat"><b>' + (sc === null ? '—' : CN.fmt(sc)) + '</b><span>Cao nhất</span></div></div></div></div></section>';
    h += '<section class="cream" id="modes"><div class="wrap">';
    if (!e.available) h += '<div class="cn-empty">' + esc(e.reason) + '</div>';
    else h += '<h2 class="sec-title">Chọn chế độ</h2><p class="sec-sub">Thi thử để làm như thi thật, luyện tập để xem đáp án từng câu.</p>' + modeButtons(dur) +
      '<p style="margin:26px 0 8px"><button class="btn" data-act="start" data-id="' + e.id + '">Bắt đầu làm bài</button></p>';
    h += '</div></section>' + historyPanel(loadHistory().filter(function (x) { return x.id === e.id; }), true);
    app.innerHTML = h + UI.footer('<b>Công nghệ</b> · Kiểm tra nhanh theo chương', 'Đáp án và lời giải do người soạn viết, hãy đối chiếu SGK và giáo viên khi cần.');
  }
  function back() { if (quick) quickHome(); else home(); }
  function home() {
    stopTimer(); S = null; quick = null; g.scrollTo(0, 0);
    doc.title = 'Luyện đề trắc nghiệm Công nghệ';
    var hist = loadHistory(), h = topbarHome();
    h += '<section class="hero nochem">' + UI.petals() + '<div class="wrap"><div><span class="chip">Công nghệ · Kiểu THPT</span><h1>Luyện đề<br>Công nghệ</h1>' +
      '<p class="lead">Đề trắc nghiệm theo cấu trúc đề tốt nghiệp THPT: 24 câu trắc nghiệm + 4 câu đúng/sai, 50 phút, thang 10. Đề trộn bốc ngẫu nhiên từ các bài (mỗi lần làm là một đề khác), đề cố định để so điểm. Có lời giải từng câu sau khi nộp bài.</p>' +
      '<div class="hero-cta"><a class="btn" href="#modes">Chọn đề</a><a class="btn ghost" href="#scoring">Cách tính điểm</a></div></div>' +
      '<div class="pixcard"><div class="pixpanel">' + UI.gear() + '</div><div class="pixcap">Cấu trúc mỗi đề · 28 câu · 50 phút</div>' +
      '<div class="stats"><div class="stat"><b>24</b><span>Trắc nghiệm</span></div><div class="stat"><b>04</b><span>Đúng / Sai</span></div><div class="stat"><b>50</b><span>Phút</span></div></div></div></div></section>';

    h += '<section class="cream" id="modes"><div class="wrap"><h2 class="sec-title">Chọn chế độ</h2><p class="sec-sub">Thi thử để làm như thi thật, luyện tập để xem đáp án từng câu.</p>' +
      modeButtons(DURATION) +
      '<h2 class="sec-title" style="margin-top:44px">Bộ đề</h2>';
    if (onlyBook) h += '<p class="sec-sub">Đang chỉ hiện đề của <b>' + esc(bookOf(onlyBook).title) + '</b>. <button class="link" data-act="allbooks" style="padding-left:0">Hiện tất cả đề</button></p>';
    else h += '<p class="sec-sub">Chọn đề theo từng sách hoặc đề tổng hợp ba lớp của một định hướng. Đề trộn bốc lại câu hỏi mỗi lần làm, đề cố định cho cùng một đề để so điểm.</p>';
    var tracks = trackSection('ind', 'Công nghiệp') + trackSection('agr', 'Nông nghiệp');
    h += tracks || '<div class="cn-empty">Sách này chưa có đề.</div>';
    h += '</div></section>';

    h += quickList();

    h += '<section class="pinkband" id="scoring"><div class="wrap"><h2 class="sec-title">Cách tính điểm</h2><p class="sec-sub">Thang điểm theo cấu trúc đề thi tốt nghiệp THPT môn Công nghệ.</p><div class="scoregrid">' +
      '<div class="score"><b>6,0</b><h4>Phần I · 24 câu</h4><p>Trắc nghiệm nhiều lựa chọn, 0,25 điểm mỗi câu.</p></div>' +
      '<div class="score"><b>4,0</b><h4>Phần II · 4 câu</h4><p>Đúng/sai, mỗi câu 4 ý: đúng 1 ý 0,1 · 2 ý 0,25 · 3 ý 0,5 · 4 ý 1,0 điểm.</p></div>' +
      '<div class="score"><b>50\'</b><h4>Thời gian</h4><p>50 phút cho 28 câu. Hết giờ hệ thống tự nộp bài.</p></div></div></div></section>';

    h += historyPanel(hist) + UI.footer('<b>Công nghệ</b> · Luyện đề trắc nghiệm', 'Đáp án và lời giải do người soạn viết, hãy đối chiếu SGK và giáo viên khi cần.');
    app.innerHTML = h;
    if (g.location.hash) { var el = doc.getElementById(g.location.hash.slice(1)); if (el) el.scrollIntoView(); }
  }

  // ---------- Nạp dữ liệu các chương của đề ----------
  function loadScript(src, cb) {
    var s = doc.createElement('script'); s.src = src;
    s.onload = function () { cb(true); }; s.onerror = function () { cb(false); };
    doc.body.appendChild(s);
  }
  function loadBooks(ids, cb) {
    var files = [];
    ids.forEach(function (b) {
      Object.keys(MAN.chapters).forEach(function (k) { if (k.indexOf(b + ':') === 0 && !CN.chapters[k]) files.push(MAN.chapters[k].file); });
    });
    var left = files.length, failed = false;
    if (!left) return cb(false);
    files.forEach(function (f) { loadScript(f, function (ok) { if (!ok) failed = true; if (--left === 0) cb(failed); }); });
  }
  function fail(msg) {
    app.innerHTML = topbarHome() + '<div class="wrap"><div class="cn-missing"><h2>Không dựng được đề</h2><p>' + esc(msg) + '</p><button class="btn" data-act="home">Về danh sách đề</button></div></div>';
  }

  // ---------- Làm bài ----------
  function start(id, seed, mode) {
    var e = findEntry(id);
    if (!e || !e.available) return;
    stopTimer();
    app.innerHTML = topbarHome() + '<div class="wrap"><p class="cn-loading">Đang tải đề…</p></div>';
    loadBooks(e.books, function (err) {
      if (err) return fail('Không nạp được nội dung các chương. Hãy kiểm tra mạng rồi thử lại.');
      var qs, dur = durationOf(e);
      try { qs = CN.buildExam(e, seed); } catch (ex) { return fail(ex.message); }
      S = { id: id, entry: e, seed: seed, mode: mode, qs: qs, answers: {}, checked: {}, t0: Date.now(), dur: dur, left: dur, done: false };
      examView();
      if (mode === 'thi') timer = g.setInterval(tick, 1000);
    });
  }
  function stopTimer() { if (timer) { g.clearInterval(timer); timer = null; } }
  function tick() {
    if (!S || S.done) return;
    S.left = S.dur - Math.floor((Date.now() - S.t0) / 1000);
    var el = $('#clock'); if (el) { el.textContent = CN.mmss(S.left); el.classList.toggle('warn', S.left <= 300); }
    if (S.left <= 0) submit(true);
  }
  var SECT = [['mcq', 'Phần I. Trắc nghiệm nhiều phương án lựa chọn'], ['tf', 'Phần II. Trắc nghiệm đúng/sai']];
  function sectNote(kind) {
    var q = S.qs.filter(function (x) { return x.type === kind; })[0], max = q ? CN.maxScore(q) : 0;
    if (kind === 'mcq') return 'Mỗi câu chỉ có một đáp án đúng · ' + CN.fmt(max) + ' điểm/câu';
    return [1, 2, 3, 4].map(function (n) { return (n === 1 ? 'Đúng ' : '') + n + ' ý: ' + CN.fmt(CN.TF_SCORE[n] * max); }).join(' · ') + ' điểm';
  }

  function answered(q, a) {
    if (q.type === 'tf') return !!a && a.some(function (x) { return x === true || x === false; });
    return a !== undefined && a !== null;
  }
  function explainBlock(q) {
    var t;
    if (q.type === 'tf') {
      t = q.items.map(function (it, k) {
        var e = CN.trimVerdict(it.explain, it.a);   // bỏ chữ "Đúng."/"Sai." lặp lại nhãn ĐÚNG/SAI
        return '<b>' + String.fromCharCode(97 + k) + ') ' + (it.a ? 'ĐÚNG' : 'SAI') + '</b>' + (e ? ' — ' + CN.text(e) : '');
      }).join('<br>');
    } else {
      t = '<b>Đáp án đúng: ' + L[q.correct] + '.</b>' + (q.explain ? ' ' + CN.text(q.explain) : '');
    }
    return '<div class="explain"><b>Lời giải</b><div>' + t + '</div></div>';
  }
  // state: 'open' (đang làm) hoặc 'checked' (đã kiểm tra / xem lại)
  function questionHTML(q, i, ans, state) {
    var checked = state === 'checked';
    var h = '<article class="q" id="q' + i + '" data-i="' + i + '"><div class="qhead"><span class="qnum">Câu ' + (i + 1) + '</span>';
    if (checked) {
      var s = CN.scoreQuestion(q, ans), full = CN.maxScore(q);
      var cls = s >= full ? 'ok' : (s > 0 ? 'part' : (answered(q, ans) ? 'bad' : 'skip'));
      var label = s >= full ? 'Đúng' : (s > 0 ? 'Đúng một phần' : (answered(q, ans) ? 'Sai' : 'Chưa làm'));
      h += '<span class="badge ' + cls + '">' + label + ' · ' + CN.fmt(s) + ' đ</span>';
    }
    h += '</div><div class="qtext">' + CN.text(q.text) + '</div>';
    if (q.type === 'mcq') {
      h += '<div class="opts">';
      q.options.forEach(function (o, k) {
        var c = 'opt';
        if (ans === k) c += ' sel';
        if (checked && k === q.correct) c += ' right';
        if (checked && ans === k && k !== q.correct) c += ' wrong';
        h += '<button class="' + c + '" data-act="mcq" data-k="' + k + '"' + (checked ? ' disabled' : '') + '><b>' + L[k] + '.</b> <span>' + CN.text(o) + '</span></button>';
      });
      h += '</div>';
    } else {
      h += '<div class="tf">';
      q.items.forEach(function (it, k) {
        var a = ans ? ans[k] : undefined, rc = checked ? (a === it.a ? ' right' : ' wrong') : '';
        h += '<div class="tfrow' + rc + '"><div class="tftext"><b>' + String.fromCharCode(97 + k) + ')</b> ' + CN.text(it.t) + '</div><div class="tfbtns">' +
          '<button class="tfb' + (a === true ? ' sel' : '') + '" data-act="tf" data-k="' + k + '" data-v="1"' + (checked ? ' disabled' : '') + '>Đúng</button>' +
          '<button class="tfb' + (a === false ? ' sel' : '') + '" data-act="tf" data-k="' + k + '" data-v="0"' + (checked ? ' disabled' : '') + '>Sai</button></div></div>';
      });
      h += '</div>';
    }
    if (checked) h += explainBlock(q);
    return h + '</article>';
  }
  function qHTML(i) {
    var q = S.qs[i], state = (S.done || S.checked[i]) ? 'checked' : 'open', h = questionHTML(q, i, S.answers[i], state);
    if (S.mode === 'luyen' && !S.done && state === 'open' && q.type !== 'mcq') h = h.replace(/<\/article>$/, '<button class="btn small" data-act="check">Kiểm tra đáp án</button></article>');
    return h;
  }
  function examView() {
    g.scrollTo(0, 0);
    doc.title = entryTitle(S.entry) + ' · Luyện đề Công nghệ';
    var h = UI.topbar(entryTitle(S.entry) + ' · ' + (S.mode === 'thi' ? 'Thi thử' : 'Luyện tập'),
      (S.mode === 'thi' ? '<div class="clock" id="clock">' + CN.mmss(S.left) + '</div>' : '') + '<button class="link" data-act="home" style="color:#fff">Thoát</button><button class="btn" data-act="submit">Nộp bài</button>', true);
    h += '<div class="wrap layout"><main id="qs">';
    SECT.forEach(function (s) {
      h += '<h2 class="sect">' + s[1] + '<small>' + sectNote(s[0]) + '</small></h2>';
      S.qs.forEach(function (q, i) { if (q.type === s[0]) h += qHTML(i); });
    });
    h += '</main><aside class="palette"><h4>Danh sách câu</h4><div class="pgrid" id="pal">';
    S.qs.forEach(function (q, i) { h += '<a href="#q' + i + '" id="p' + i + '">' + (i + 1) + '</a>'; });
    h += '</div><div class="pcount" id="pcount"></div></aside></div>';
    app.innerHTML = h;
    S.qs.forEach(function (q, i) { paint(i); });
    counter();
  }
  function paint(i) { var p = $('#p' + i); if (p) p.className = answered(S.qs[i], S.answers[i]) ? 'done' : ''; }
  function counter() {
    var n = 0; S.qs.forEach(function (q, i) { if (answered(q, S.answers[i])) n++; });
    var el = $('#pcount'); if (el) el.textContent = 'Đã làm ' + n + '/' + S.qs.length + ' câu';
  }
  function redraw(i) {
    var el = $('#q' + i); if (!el) return;
    var tmp = doc.createElement('div'); tmp.innerHTML = qHTML(i);
    el.replaceWith(tmp.firstChild);
  }

  // ---------- Nộp bài và kết quả ----------
  function submit(auto) {
    if (!S || S.done) return;   // chỉ nộp một lần
    if (!auto) {
      var left = S.qs.filter(function (q, i) { return !answered(q, S.answers[i]); }).length;
      if (!g.confirm(left ? 'Bạn còn ' + left + ' câu chưa làm. Vẫn nộp bài?' : 'Nộp bài ngay bây giờ?')) return;
    }
    stopTimer(); S.done = true;
    var sc = CN.scoreExam(S.qs, S.answers), used = Math.min(S.dur, Math.floor((Date.now() - S.t0) / 1000)), d = new Date();
    saveHistory(CN.addHistory(loadHistory(), { id: S.id, title: entryTitle(S.entry) + ' · ' + entryScope(S.entry),
      seed: S.seed, mode: S.mode, total: sc.total, parts: sc.parts, used: used,
      date: two(d.getDate()) + '/' + two(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + two(d.getHours()) + ':' + two(d.getMinutes()) }));
    result(sc, used, auto);
  }
  function result(sc, used, auto) {
    g.scrollTo(0, 0);
    var again = S.entry.mode === 'random' ? '<button class="btn" data-act="again" data-same="0">Làm đề mới</button><button class="btn ghost" data-act="again" data-same="1">Làm lại đúng đề này</button>' : '<button class="btn" data-act="again" data-same="1">Làm lại đề này</button>';
    if (S.entry.kind === 'quick') again += '<a class="btn ghost" href="cn.html?b=' + S.entry.book + '&amp;c=' + S.entry.ch + '">Đọc lại chương này</a>';
    var h = UI.topbar('Kết quả · ' + entryTitle(S.entry), (quick ? '<button class="link" data-act="home" style="color:#fff">Bài kiểm tra</button>' : '') + '<button class="link" data-act="all" style="color:#fff">Danh sách đề</button>');
    h += '<section class="resultband"><div class="wrap"><div class="big">' + CN.fmt(sc.total) + '<small>/10</small></div><div><p style="margin:0">' + (auto ? 'Hết giờ, hệ thống đã tự nộp bài. ' : '') + 'Thời gian làm bài: <b>' + CN.mmss(used) + '</b></p>' +
      '<ul class="parts"><li>Phần I: <b>' + CN.fmt(sc.parts.mcq) + '</b>/6</li><li>Phần II: <b>' + CN.fmt(sc.parts.tf) + '</b>/4</li></ul>' +
      '<div class="rbtns">' + again + '</div></div></div></section>';
    h += '<div class="wrap" style="padding-bottom:40px"><main id="qs">';
    SECT.forEach(function (s) {
      h += '<h2 class="sect">' + s[1] + '</h2>';
      S.qs.forEach(function (q, i) { if (q.type === s[0]) h += questionHTML(q, i, S.answers[i], 'checked'); });
    });
    app.innerHTML = h + '</main></div>';
  }

  // ---------- Sự kiện ----------
  function qIndex(el) { var a = el.closest('.q'); return a ? parseInt(a.getAttribute('data-i'), 10) : -1; }
  doc.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]'); if (!t) return;
    var act = t.getAttribute('data-act'), i = qIndex(t);
    if (act === 'mode') { pickMode = t.getAttribute('data-v'); var y = g.scrollY; back(); g.scrollTo(0, y); }
    else if (act === 'start') start(t.getAttribute('data-id'), newSeed(), pickMode);
    else if (act === 'allbooks') { onlyBook = ''; home(); }
    else if (act === 'clear') { if (g.confirm('Xóa toàn bộ lịch sử làm bài?')) { saveHistory([]); home(); } }
    else if (act === 'home') { if (!S || S.done || g.confirm('Thoát và bỏ bài đang làm?')) back(); }
    else if (act === 'all') home();
    else if (act === 'submit') submit(false);
    else if (act === 'again') { var same = t.getAttribute('data-same') === '1'; start(S.id, same ? S.seed : newSeed(), S.mode); }
    else if (act === 'mcq' && i >= 0 && S && !S.done) {
      S.answers[i] = parseInt(t.getAttribute('data-k'), 10);
      if (S.mode === 'luyen') S.checked[i] = true;
      redraw(i); paint(i); counter();
    } else if (act === 'tf' && i >= 0 && S && !S.done) {
      var a = S.answers[i] || [undefined, undefined, undefined, undefined];
      a[parseInt(t.getAttribute('data-k'), 10)] = t.getAttribute('data-v') === '1';
      S.answers[i] = a; redraw(i); paint(i); counter();
    } else if (act === 'check' && i >= 0 && S) { S.checked[i] = true; redraw(i); }
  });
  g.addEventListener('beforeunload', function (e) { if (S && !S.done && S.mode === 'thi') { e.preventDefault(); e.returnValue = ''; } });

  var ref = CN.quickRef(param('quick'), BOOKS);
  if (ref) { quick = CN.quickEntry(ref.book, ref.ch, MAN); quickHome(); } else home();
})(window);
