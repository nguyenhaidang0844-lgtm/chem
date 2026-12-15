/* Vật lý 12 · Đề cương ôn tập cuối học kì I (vat-ly-de-cuong.html). Dữ liệu ở js/ly/dc-data.js.
   Luyện theo phần (đáp án hiện ngay) và đề thử 18 + 4 + 6 câu, 45 phút, bốc từ đề cương theo ma trận đặc tả của tổ Vật lí.
   Dùng js/engine.js (xáo, chấm) và js/render.js (hiển thị câu hỏi). Không có bảng xếp hạng. */
(function (g) {
  'use strict';
  var C = g.Chem, R = g.Render, D = g.LY12DC, $ = function (s, el) { return (el || document).querySelector(s); };
  var app = $('#app'), HKEY = 'ly12dc.history.v1', EXAM_MIN = 45;
  var S = null, timer = null;

  function ch(list, c) { return list.filter(function (q) { return q.ch === c; }); }
  var SETS = {
    c1: { title: 'Phần I · Chương 1', name: 'Vật lí nhiệt', desc: 'Cấu trúc chất, chuyển thể, nội năng, định luật I, thang nhiệt độ, nhiệt dung riêng, nhiệt nóng chảy và hóa hơi riêng.', qs: function () { return ch(D.mcq, 1).map(mcqOf); } },
    c2: { title: 'Phần I · Chương 2', name: 'Khí lí tưởng', desc: 'Mô hình động học phân tử, định luật Boyle, Charles, phương trình trạng thái, áp suất và động năng phân tử.', qs: function () { return ch(D.mcq, 2).map(mcqOf); } },
    ds: { title: 'Phần II', name: 'Đúng / sai', desc: 'Toàn bộ 7 câu đúng/sai của đề cương, mỗi câu 4 ý, có đồ thị chuyển thể và chu trình p–V.', qs: function () { return D.tf.map(tfOf); } },
    tln: { title: 'Phần III', name: 'Trả lời ngắn', desc: '10 bài tính: nhiệt lượng, cân bằng nhiệt, định luật I, khí lí tưởng hai bình, cột thủy ngân.', qs: function () { return D.short.map(shortOf); } },
    all: { title: 'Cả đề cương', name: 'Làm theo thứ tự đề cương', desc: 'Đủ 47 câu theo đúng thứ tự trong đề cương của trường, không xáo câu.', qs: function () { return D.mcq.map(mcqOf).concat(D.tf.map(tfOf), D.short.map(shortOf)); }, keep: true }
  };
  SETS.c1.foot = ch(D.mcq, 1).length + ' câu'; SETS.c2.foot = ch(D.mcq, 2).length + ' câu';
  SETS.ds.foot = D.tf.length + ' câu · 28 ý'; SETS.tln.foot = D.short.length + ' câu'; SETS.all.foot = '30 + 7 + 10 câu';

  function load() { try { return JSON.parse(localStorage.getItem(HKEY)) || []; } catch (e) { return []; } }
  function save(l) { try { localStorage.setItem(HKEY, JSON.stringify(l.slice(0, 50))); } catch (e) { /* bỏ qua */ } }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function mmss(s) { s = Math.max(0, s); return two(Math.floor(s / 60)) + ':' + two(s % 60); }
  var R0 = null;
  function rng() { return C.makeRng(1 + Math.floor(Math.random() * 1e9)); }

  // ---------- Dựng câu ----------
  function mcqOf(q) {
    var idx = R0 ? R0.shuffle([0, 1, 2, 3]) : [0, 1, 2, 3];
    return { type: 'mcq', n: q.n, text: q.text, options: idx.map(function (i) { return q.options[i]; }), correct: idx.indexOf(q.answer), explain: q.explain };
  }
  function tfOf(q) { return { type: 'tf', n: q.n, text: q.text, items: q.items, img: q.img }; }
  function shortOf(q) { return { type: 'short', n: q.n, text: q.text, answer: q.answer, unit: q.unit ? C.esc(q.unit) : '', explain: q.explain, tol: 0.0051 }; }
  function full(q) { return q.type === 'tf' ? 1 : 0.25; }
  function right(q, a) { return C.scoreQuestion(q, a) === full(q); }

  // ---------- Khung trang ----------
  var FLOWER = ['....PP...PP....', '...PLLP.PLLP...', '..PLLLLPLLLLP..', '..PLLLLLLLLLP..', '...PLLLLLLLP...', '..PPLLLLLLLPP..', '.PLLLLLYLLLLLP.',
    'PLLLLLYDYLLLLLP', '.PLLLLLYLLLLLP.', '..PPLLLLLLLPP..', '...PLLLLLLLP...', '..PLLLLLLLLLP..', '..PLLLLPLLLLP..', '...PLLP.PLLP...', '....PP...PP....'];
  var COL = { P: '#ff8fb3', L: '#ffd3e2', Y: '#ffd166', D: '#9b1c40' };
  function sakura() {
    var r = '';
    FLOWER.forEach(function (row, y) { for (var x = 0; x < row.length; x++) { var c = COL[row.charAt(x)]; if (c) r += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + c + '"/>'; } });
    return '<svg viewBox="0 0 15 15" aria-hidden="true">' + r + '</svg>';
  }
  function top(extra, rightHtml) {
    return '<header class="topbar"><div class="wrap topbar-in"><a class="logo" href="index.html" style="color:inherit;text-decoration:none">' + sakura() + '<span>Lý 12<small>' + extra + '</small></span></a><div class="tb-right">' + rightHtml + '</div></div></header>';
  }
  function navlink(href, t) { return '<a class="link" href="' + href + '" style="color:#fff">' + t + '</a>'; }

  function home() {
    stop(); S = null; window.scrollTo(0, 0);
    var hist = load();
    var h = top('Đề cương HK1', navlink('#luyen', 'Luyện tập') + navlink('#cautruc', 'Cấu trúc đề') + navlink('vat-ly.html', '20 đề tự soạn'));
    h += '<section class="hero"><div class="wrap"><div><span class="chip">Chuyên Lê Quý Đôn · 2026 – 2027</span><h1>Đề cương<br>Vật lý 12</h1>' +
      '<p class="lead">Đề cương ôn tập cuối học kì I: Chương I Vật lí nhiệt và Chương II Khí lí tưởng. 30 câu trắc nghiệm, 7 câu đúng/sai, 10 câu trả lời ngắn, đáp án theo bảng đáp án của trường, kèm lời giải từng câu. Luyện từng phần rồi làm đề thử đúng cấu trúc đề kiểm tra.</p>' +
      '<div class="hero-cta"><button class="btn" data-act="exam">Làm đề thử</button><a class="btn ghost" href="#luyen">Luyện theo phần</a></div></div>' +
      '<div class="pixcard"><div class="pixpanel">' + sakura() + '</div><div class="pixcap">Đề thử · 28 câu · ' + EXAM_MIN + ' phút</div>' +
      '<div class="stats"><div class="stat"><b>30</b><span>Trắc nghiệm</span></div><div class="stat"><b>07</b><span>Đúng / Sai</span></div><div class="stat"><b>10</b><span>Trả lời ngắn</span></div></div></div></div></section>';

    h += '<section class="cream" id="luyen"><div class="wrap"><h2 class="sec-title">Luyện theo phần</h2><p class="sec-sub">Không giới hạn giờ. Trắc nghiệm hiện đáp án ngay khi chọn; câu đúng/sai và trả lời ngắn bấm “Kiểm tra đáp án”.</p><div class="grid">';
    Object.keys(SETS).forEach(function (k, i) {
      var s = SETS[k];
      h += '<div class="card"><div class="no">' + two(i + 1) + '</div><div class="chap">' + s.title + '</div><h3>' + s.name + '</h3><p>' + s.desc + '</p><div class="cardfoot"><span>' + s.foot + '</span><button class="btn" data-act="set" data-id="' + k + '">Luyện</button></div></div>';
    });
    h += '<div class="card mix"><div class="no"><span class="tag">Trộn ngẫu nhiên</span>06</div><div class="chap">Theo ma trận đề kiểm tra</div><h3>Đề thử học kì I</h3><p>18 trắc nghiệm, 4 đúng/sai, 6 trả lời ngắn bốc từ đề cương theo tỉ lệ chương của ma trận đặc tả (Chương I: 8 · 3 · 2 câu; Chương II: 10 · 1 · 4 câu). Mỗi lần làm là một đề khác.</p><div class="cardfoot"><span>' + EXAM_MIN + ' phút · 10 điểm</span><button class="btn" data-act="exam">Làm bài</button></div></div>';
    h += '</div></div></section>';

    h += '<section class="pinkband" id="cautruc"><div class="wrap"><h2 class="sec-title">Cấu trúc đề kiểm tra cuối kì I</h2><p class="sec-sub">Theo ma trận và bản đặc tả của tổ Vật lí – Công nghệ: 28 câu, 40 lệnh hỏi, 45 phút; bốn mã đề dùng chung ngân hàng câu hỏi và ma trận.</p><div class="scoregrid">' +
      '<div class="score"><b>4,5</b><h4>Phần I · 18 câu</h4><p>Trắc nghiệm nhiều lựa chọn, 0,25 điểm mỗi câu. 9 câu Biết, 6 Hiểu, 3 Vận dụng.</p></div>' +
      '<div class="score"><b>4,0</b><h4>Phần II · 4 câu</h4><p>Đúng/sai, mỗi câu 4 ý: đúng 1 ý 0,1 · 2 ý 0,25 · 3 ý 0,5 · 4 ý 1,0 điểm.</p></div>' +
      '<div class="score"><b>1,5</b><h4>Phần III · 6 câu</h4><p>Trả lời ngắn, 0,25 điểm mỗi câu, cả 6 câu ở mức Vận dụng.</p></div></div>' +
      '<div class="panel" style="margin-top:24px"><p style="margin:0 0 8px"><b>Mức độ (theo lệnh hỏi):</b> Biết 11/40 (27,5%) · Hiểu 15/40 (37,5%) · Vận dụng 14/40 (35%).</p>' +
      '<p style="margin:0 0 8px"><b>Chương I · Vật lí nhiệt:</b> 22 lệnh hỏi = 8 trắc nghiệm, 12 ý đúng/sai (3 câu), 2 trả lời ngắn. Nặng nhất là Bài 4 Nhiệt dung riêng (9 lệnh hỏi, có câu đánh giá thí nghiệm đo c bằng dây đốt).</p>' +
      '<p style="margin:0"><b>Chương II · Khí lí tưởng:</b> 18 lệnh hỏi = 10 trắc nghiệm, 4 ý đúng/sai (1 câu), 4 trả lời ngắn. Trọng tâm Bài 9 Định luật Boyle và Bài 11 Phương trình trạng thái (6 lệnh hỏi mỗi bài).</p></div></div></section>';

    h += '<section class="cream"><div class="wrap"><div class="panel"><div class="histhead"><h2 class="sec-title" style="font-size:1.2rem">Lịch sử đề thử</h2>' + (hist.length ? '<button class="link" data-act="clear">Xóa lịch sử</button>' : '') + '</div>';
    if (!hist.length) h += '<p class="muted" style="margin:0">Chưa làm đề thử nào.</p>';
    else h += '<div class="tablewrap"><table><thead><tr><th>Thời gian</th><th>Phần I</th><th>Phần II</th><th>Phần III</th><th>Điểm</th></tr></thead><tbody>' + hist.slice(0, 15).map(function (x) {
      return '<tr><td>' + C.esc(x.date) + '</td><td>' + C.fmt(x.p.mcq) + '/4,5</td><td>' + C.fmt(x.p.tf) + '/4</td><td>' + C.fmt(x.p.short) + '/1,5</td><td><b>' + C.fmt(x.total) + '</b>/10</td></tr>';
    }).join('') + '</tbody></table></div>';
    h += '</div></div></section><footer class="foot"><div class="wrap"><span><b>Vật lý 12</b> · Đề cương ôn tập cuối học kì I</span><span>Đề và đáp án theo đề cương của trường; lời giải được soạn thêm, hãy đối chiếu với giáo viên khi cần.</span></div></footer>';
    app.innerHTML = h;
  }

  // ---------- Làm bài ----------
  function begin(title, qs, exam) {
    S = { title: title, qs: qs, exam: exam, ans: {}, checked: {}, t0: Date.now(), done: false };
    stop(); draw();
    if (exam) timer = setInterval(tick, 1000);
  }
  function startSet(id) {
    var s = SETS[id];
    R0 = s.keep ? null : rng();
    var qs = s.qs();
    if (R0) qs = R0.shuffle(qs);
    R0 = null;
    begin(s.title + ' · ' + s.name, qs, false); S.set = id;
  }
  function startExam() {
    var r = rng(), take = function (list, n) { return r.shuffle(list).slice(0, n); };
    R0 = r;
    var qs = take(ch(D.mcq, 1), 8).concat(take(ch(D.mcq, 2), 10)).map(mcqOf);
    qs = r.shuffle(qs).concat(r.shuffle(take(ch(D.tf, 1), 3).concat(take(ch(D.tf, 2), 1))).map(tfOf),
      r.shuffle(take(ch(D.short, 1), 2).concat(take(ch(D.short, 2), 4))).map(shortOf));
    R0 = null;
    begin('Đề thử', qs, true);
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function left() { return EXAM_MIN * 60 - Math.floor((Date.now() - S.t0) / 1000); }
  function tick() { var el = $('#clock'), l = left(); if (el) { el.textContent = mmss(l); el.classList.toggle('warn', l <= 300); } if (l <= 0) submit(true); }

  var SECT = { mcq: ['Phần I. Trắc nghiệm nhiều phương án lựa chọn', 'Mỗi câu chỉ có một đáp án đúng · 0,25 điểm/câu'],
    tf: ['Phần II. Trắc nghiệm đúng/sai', 'Đúng 1 ý: 0,1 · 2 ý: 0,25 · 3 ý: 0,5 · 4 ý: 1,0 điểm'],
    short: ['Phần III. Trắc nghiệm trả lời ngắn', 'Nhập kết quả dạng số, dùng dấu phẩy · 0,25 điểm/câu'] };
  function qHTML(i) {
    var q = S.qs[i], chk = S.done || S.checked[i], h = R.questionHTML(q, i, S.ans[i], chk ? 'checked' : 'open');
    if (!S.exam && S.set === 'all' && q.n) h = h.replace('<span class="qnum">Câu ' + (i + 1) + '</span>', '<span class="qnum">Câu ' + (i + 1) + ' · đề cương ' + ({ mcq: 'I', tf: 'II', short: 'III' })[q.type] + '.' + q.n + '</span>');
    if (!chk && !S.exam && q.type !== 'mcq') h = h.replace(/<\/article>$/, '<button class="btn small" data-act="check">Kiểm tra đáp án</button></article>');
    return h;
  }
  function list() {
    var h = '', prev = null;
    S.qs.forEach(function (q, i) {
      if (q.type !== prev && (S.exam || S.set === 'all')) h += '<h2 class="sect">' + SECT[q.type][0] + '<small>' + SECT[q.type][1] + '</small></h2>';
      prev = q.type; h += qHTML(i);
    });
    return h;
  }
  function draw() {
    window.scrollTo(0, 0);
    var h = top(C.esc(S.title), (S.exam ? '<div class="clock" id="clock">' + mmss(left()) + '</div>' : '') + '<button class="link" data-act="home" style="color:#fff">Thoát</button>' + (S.exam ? '<button class="btn" data-act="submit">Nộp bài</button>' : ''));
    h += '<div class="wrap layout"><main id="qs">' + list() + (S.exam ? '' : '<div class="rbtns" style="margin-top:24px"><button class="btn" data-act="again">Luyện lại</button><button class="btn dark" data-act="home">Về trang đề cương</button></div>') +
      '</main><aside class="palette"><h4>Danh sách câu</h4><div class="pgrid">' + S.qs.map(function (q, i) { return '<a href="#q' + i + '" id="p' + i + '">' + (i + 1) + '</a>'; }).join('') + '</div><div class="pcount" id="pcount"></div></aside></div>';
    app.innerHTML = h; count();
  }
  function count() {
    var n = 0, ok = 0, chk = 0;
    S.qs.forEach(function (q, i) {
      var a = C.isAnswered(q, S.ans[i]), p = $('#p' + i); if (a) n++;
      if (p) p.className = a ? 'done' : '';
      if (S.checked[i]) { chk++; if (right(q, S.ans[i])) ok++; }
    });
    var el = $('#pcount'); if (el) el.textContent = 'Đã làm ' + n + '/' + S.qs.length + ' câu' + (!S.exam && chk ? ' · đúng ' + ok + '/' + chk : '');
  }
  function redraw(i) { var el = $('#q' + i), t = document.createElement('div'); t.innerHTML = qHTML(i); if (el) el.replaceWith(t.firstChild); count(); }

  function submit(auto) {
    if (!S || S.done) return;
    if (!auto) {
      var l = S.qs.filter(function (q, i) { return !C.isAnswered(q, S.ans[i]); }).length;
      if (!confirm(l ? 'Bạn còn ' + l + ' câu chưa làm. Vẫn nộp bài?' : 'Nộp bài ngay bây giờ?')) return;
    }
    stop(); S.done = true;
    var sc = C.scoreExam(S.qs, S.ans), used = Math.min(EXAM_MIN * 60, Math.floor((Date.now() - S.t0) / 1000)), d = new Date(), hist = load();
    hist.unshift({ date: two(d.getDate()) + '/' + two(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + two(d.getHours()) + ':' + two(d.getMinutes()), p: sc.parts, total: sc.total });
    save(hist); window.scrollTo(0, 0);
    app.innerHTML = top('Kết quả', '<button class="link" data-act="home" style="color:#fff">Về trang đề cương</button>') +
      '<section class="resultband"><div class="wrap"><div class="big">' + C.fmt(sc.total) + '<small>/10</small></div><div><p style="margin:0">' + (auto ? 'Hết giờ, hệ thống đã tự nộp bài. ' : '') + 'Thời gian làm bài: <b>' + mmss(used) + '</b></p>' +
      '<ul class="parts"><li>Phần I: <b>' + C.fmt(sc.parts.mcq) + '</b>/4,5</li><li>Phần II: <b>' + C.fmt(sc.parts.tf) + '</b>/4</li><li>Phần III: <b>' + C.fmt(sc.parts.short) + '</b>/1,5</li></ul><div class="rbtns"><button class="btn" data-act="exam">Làm đề khác</button></div></div></div></section>' +
      '<div class="wrap" style="padding-bottom:40px"><main id="qs">' + list() + '</main></div>';
  }

  // ---------- Sự kiện ----------
  function qi(el) { var a = el.closest('.q'); return a ? +a.getAttribute('data-i') : -1; }
  function busy() { return S && S.exam && !S.done; }
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]'); if (!t) return;
    var act = t.getAttribute('data-act'), i = qi(t);
    if (act === 'set') startSet(t.getAttribute('data-id'));
    else if (act === 'again') startSet(S.set);
    else if (act === 'exam') { if (!busy() || confirm('Bỏ bài đang làm?')) startExam(); }
    else if (act === 'home') { if (!busy() || confirm('Thoát và bỏ bài đang làm?')) home(); }
    else if (act === 'submit') submit(false);
    else if (act === 'clear') { if (confirm('Xóa toàn bộ lịch sử đề thử?')) { save([]); home(); } }
    else if (act === 'mcq' && i >= 0 && !S.done && !S.checked[i]) { S.ans[i] = +t.getAttribute('data-k'); if (!S.exam) S.checked[i] = true; redraw(i); }
    else if (act === 'tf' && i >= 0 && !S.done && !S.checked[i]) { (S.ans[i] = S.ans[i] || [undefined, undefined, undefined, undefined])[+t.getAttribute('data-k')] = t.getAttribute('data-v') === '1'; redraw(i); }
    else if (act === 'check' && i >= 0) { S.checked[i] = true; redraw(i); }
  });
  app.addEventListener('input', function (e) {
    var t = e.target; if (t.getAttribute('data-act') !== 'short' || !S) return;
    var i = qi(t); if (i < 0) return;
    S.ans[i] = t.value; count();
  });
  window.addEventListener('beforeunload', function (e) { if (busy()) { e.preventDefault(); e.returnValue = ''; } });

  home();
})(window);
