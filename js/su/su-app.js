/* Lịch sử 12 (lich-su.html): luyện theo chuyên đề, câu đúng/sai, đề thử 24 trắc nghiệm + 4 đúng/sai, đề hardcore (toàn bộ câu, xáo hết). Dữ liệu ở js/su/data.js.
   Dùng js/engine.js (xáo, chấm) và js/render.js (hiển thị câu hỏi). Không có bảng xếp hạng. */
(function (g) {
  'use strict';
  var C = g.Chem, R = g.Render, D = g.SU12, $ = function (s, el) { return (el || document).querySelector(s); };
  var app = $('#app'), HKEY = 'su12.history.v1', EXAM_MIN = 50, HARD_MIN = 60;
  var S = null, timer = null;

  var SETS = {
    cd1: { title: 'Chuyên đề 1', name: 'Thế giới sau 1945', desc: 'Liên hợp quốc, Hội nghị Ianta và trật tự hai cực, các xu thế phát triển sau Chiến tranh lạnh.' },
    cd2: { title: 'Chuyên đề 2', name: 'ASEAN', desc: 'Bối cảnh ra đời, mục tiêu, quá trình mở rộng và Cộng đồng ASEAN.' },
    cd3: { title: 'Chuyên đề 3', name: 'Cách mạng tháng Tám và chống Pháp', desc: 'Thời cơ, diễn biến, ý nghĩa Cách mạng tháng Tám 1945; kháng chiến chống thực dân Pháp 1945 – 1954.' },
    cd4: { title: 'Chuyên đề 3', name: 'Chống Mỹ và bảo vệ Tổ quốc', desc: 'Kháng chiến chống Mỹ, cứu nước 1954 – 1975; đấu tranh bảo vệ Tổ quốc từ sau tháng 4/1975, Biển Đông.' },
    cd5: { title: 'Chuyên đề 4', name: 'Công cuộc Đổi mới', desc: 'Bối cảnh, đường lối và thành tựu Đổi mới từ năm 1986.' },
    ds: { title: 'Phần II', name: 'Câu đúng/sai', desc: 'Toàn bộ 8 câu đọc tư liệu trong đề cương, mỗi câu 4 ý.', foot: '8 câu đúng/sai' }
  };
  function of(list, id) { return list.filter(function (q) { return q.cd === id; }); }
  Object.keys(SETS).forEach(function (k) { var n = of(D.tf, k).length; SETS[k].foot = SETS[k].foot || of(D.bank, k).length + ' trắc nghiệm' + (n ? ' · ' + n + ' đúng/sai' : ''); });

  function load() { try { return JSON.parse(localStorage.getItem(HKEY)) || []; } catch (e) { return []; } }
  function save(l) { try { localStorage.setItem(HKEY, JSON.stringify(l.slice(0, 50))); } catch (e) { /* bỏ qua */ } }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function mmss(s) { s = Math.max(0, s); return two(Math.floor(s / 60)) + ':' + two(s % 60); }
  function rng() { return C.makeRng(1 + Math.floor(Math.random() * 1e9)); }

  // ---------- Dựng câu ----------
  function mcq(q, r) {
    var idx = r.shuffle([0, 1, 2, 3]);
    return { type: 'mcq', text: q.text, options: idx.map(function (i) { return q.options[i]; }), correct: idx.indexOf(q.answer), explain: q.explain };
  }
  function tf(q) { return { type: 'tf', text: q.text, items: q.items, tables: q.tables }; }
  function tfMix(q, r) { var t = tf(q); t.items = r.shuffle(q.items); return t; }
  function right(q, a) { return C.scoreQuestion(q, a) === (q.type === 'tf' ? 1 : 0.25); }
  function answered(q, a) { return C.isAnswered(q, a); }

  // ---------- Khung trang ----------
  var FLOWER = ['....PP...PP....', '...PLLP.PLLP...', '..PLLLLPLLLLP..', '..PLLLLLLLLLP..', '...PLLLLLLLP...', '..PPLLLLLLLPP..', '.PLLLLLYLLLLLP.',
    'PLLLLLYDYLLLLLP', '.PLLLLLYLLLLLP.', '..PPLLLLLLLPP..', '...PLLLLLLLP...', '..PLLLLLLLLLP..', '..PLLLLPLLLLP..', '...PLLP.PLLP...', '....PP...PP....'];
  var COL = { P: '#ff8fb3', L: '#ffd3e2', Y: '#ffd166', D: '#9b1c40' };
  function sakura() {
    var r = '';
    FLOWER.forEach(function (row, y) { for (var x = 0; x < row.length; x++) { var c = COL[row.charAt(x)]; if (c) r += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + c + '"/>'; } });
    return '<svg viewBox="0 0 15 15" aria-hidden="true">' + r + '</svg>';
  }
  function top(extra, right) {
    return '<header class="topbar"><div class="wrap topbar-in"><a class="logo" href="index.html" style="color:inherit;text-decoration:none">' + sakura() + '<span>Sử 12<small>' + extra + '</small></span></a><div class="tb-right">' + right + '</div></div></header>';
  }
  function navlink(href, t) { return '<a class="link" href="' + href + '" style="color:#fff">' + t + '</a>'; }

  function home() {
    stop(); S = null; window.scrollTo(0, 0);
    var hist = load();
    var h = top('Ôn thi HK1', navlink('#luyen', 'Luyện tập') + navlink('#ghinho', 'Ghi nhớ') + navlink('index.html', 'Trang chủ'));
    h += '<section class="hero"><div class="wrap"><div><span class="chip">Chuyên Lê Quý Đôn · 2026 – 2027</span><h1>Ôn thi<br>Lịch sử 12</h1>' +
      '<p class="lead">Toàn bộ đề cương kiểm tra học kì I khối 12: 48 câu trắc nghiệm và 8 câu đúng/sai, đáp án theo đề cương của trường, kèm giải thích ngắn. Luyện từng chuyên đề, rồi làm đề thử.</p>' +
      '<div class="hero-cta"><button class="btn" data-act="exam">Làm đề thử</button><button class="btn dark" data-act="hard">Đề hardcore</button><a class="btn ghost" href="#luyen">Luyện theo chuyên đề</a></div></div>' +
      '<div class="pixcard"><div class="pixpanel">' + sakura() + '</div><div class="pixcap">Đề thử · 28 câu · ' + EXAM_MIN + ' phút</div>' +
      '<div class="stats"><div class="stat"><b>48</b><span>Trắc nghiệm</span></div><div class="stat"><b>08</b><span>Đúng / Sai</span></div><div class="stat"><b>05</b><span>Phần ôn</span></div></div></div></div></section>';

    h += '<section class="cream" id="luyen"><div class="wrap"><h2 class="sec-title">Luyện theo chuyên đề</h2><p class="sec-sub">Không giới hạn giờ, đáp án và giải thích hiện ngay. Thứ tự câu và phương án được xáo mỗi lần.</p><div class="grid">';
    Object.keys(SETS).forEach(function (k, i) {
      var s = SETS[k];
      h += '<div class="card"><div class="no">' + two(i + 1) + '</div><div class="chap">' + s.title + '</div><h3>' + s.name + '</h3><p>' + s.desc + '</p><div class="cardfoot"><span>' + s.foot + '</span><button class="btn" data-act="set" data-id="' + k + '">Luyện</button></div></div>';
    });
    h += '<div class="card mix"><div class="no"><span class="tag">Trộn ngẫu nhiên</span>07</div><div class="chap">Tổng hợp cả đề cương</div><h3>Đề thử học kì I</h3><p>24 câu trắc nghiệm (6 điểm) và 4 câu đúng/sai (4 điểm), bốc từ đề cương theo tỉ lệ từng chuyên đề; mỗi lần làm là một đề khác. Đề cương chỉ ghi Phần II 4 điểm, 4 câu; số câu Phần I và thời gian là phỏng theo đề THPT.</p><div class="cardfoot"><span>' + EXAM_MIN + ' phút · 10 điểm</span><button class="btn" data-act="exam">Làm bài</button></div></div>';
    h += '<div class="card mix"><div class="no"><span class="tag">Xáo hết</span>08</div><div class="chap">Không chừa câu nào</div><h3>Đề hardcore</h3><p>Đủ ' + D.bank.length + ' câu trắc nghiệm và ' + D.tf.length + ' câu đúng/sai của đề cương trong một đề. Hai dạng nằm lẫn vào nhau, đảo thứ tự câu, đảo đáp án A B C D và đảo cả các ý đúng/sai. Nộp bài mới biết đáp án; tổng 20 điểm, quy về thang 10.</p><div class="cardfoot"><span>' + HARD_MIN + ' phút · ' + (D.bank.length + D.tf.length) + ' câu</span><button class="btn" data-act="hard">Làm bài</button></div></div>';
    h += '</div></div></section>';

    h += '<section class="cream" id="ghinho"><div class="wrap"><h2 class="sec-title">Mốc cần nhớ</h2><p class="sec-sub">Tóm tắt soạn thêm theo nội dung đề cương, dùng để ôn nhanh trước khi làm bài.</p><div class="grid">';
    D.notes.forEach(function (n) { h += '<div class="card"><h3>' + C.esc(n.t) + '</h3><p>' + C.esc(n.d) + '</p></div>'; });
    h += '</div></div></section>';

    h += '<section class="cream"><div class="wrap"><div class="panel"><div class="histhead"><h2 class="sec-title" style="font-size:1.2rem">Lịch sử đề thử</h2>' + (hist.length ? '<button class="link" data-act="clear">Xóa lịch sử</button>' : '') + '</div>';
    if (!hist.length) h += '<p class="muted" style="margin:0">Chưa làm đề thử nào.</p>';
    else h += '<div class="tablewrap"><table><thead><tr><th>Thời gian</th><th>Đề</th><th>Trắc nghiệm</th><th>Đúng/sai</th><th>Điểm</th></tr></thead><tbody>' + hist.slice(0, 15).map(function (x) {
      return '<tr><td>' + C.esc(x.date) + '</td><td>' + (x.hard ? 'Hardcore' : 'Đề thử') + '</td><td>' + x.mc + '/' + (x.hard ? D.bank.length : 24) + ' câu</td><td>' + C.fmt(x.ds) + '/' + (x.hard ? D.tf.length : 4) + ' đ</td><td><b>' + C.fmt(x.total) + '</b>/10</td></tr>';
    }).join('') + '</tbody></table></div>';
    h += '</div></div></section><footer class="foot"><div class="wrap"><span><b>Lịch sử 12</b> · Ôn tập học kì I</span><span>Đáp án theo đề cương của trường; phần giải thích được soạn thêm, hãy đối chiếu với SGK khi cần.</span></div></footer>';
    app.innerHTML = h;
  }

  // ---------- Làm bài ----------
  function begin(title, qs, exam, hard) {
    S = { title: title, qs: qs, exam: exam, hard: !!hard, min: hard ? HARD_MIN : EXAM_MIN, ans: {}, checked: {}, t0: Date.now(), done: false };
    stop(); draw();
    if (exam) timer = setInterval(tick, 1000);
  }
  function startSet(id) {
    var r = rng(), qs;
    if (id === 'ds') qs = r.shuffle(D.tf).map(tf);
    else qs = r.shuffle(of(D.bank, id)).map(function (q) { return mcq(q, r); }).concat(of(D.tf, id).map(tf));
    begin(SETS[id].title, qs, false); S.set = id;
  }
  function startExam() {
    var r = rng(), take = function (list, n) { return r.shuffle(list).slice(0, n); }, pick = [];
    [['cd1', 7], ['cd2', 3], ['cd3', 6], ['cd4', 6], ['cd5', 2]].forEach(function (x) { pick = pick.concat(take(of(D.bank, x[0]), x[1])); });
    var ds = take(of(D.tf, 'cd1').concat(of(D.tf, 'cd2')), 1).concat(take(of(D.tf, 'cd3'), 2), take(of(D.tf, 'cd4'), 1));
    var qs = pick.map(function (q) { return mcq(q, r); }).concat(ds.map(tf));
    begin('Đề thử', qs, true);
  }
  // Hardcore: mọi câu trong đề cương, trộn lẫn hai dạng, xáo câu + phương án + ý đúng/sai
  function startHard() {
    var r = rng();
    begin('Đề hardcore', r.shuffle(D.bank.map(function (q) { return mcq(q, r); }).concat(D.tf.map(function (q) { return tfMix(q, r); }))), true, true);
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function left() { return S.min * 60 - Math.floor((Date.now() - S.t0) / 1000); }
  function tick() { var el = $('#clock'), l = left(); if (el) { el.textContent = mmss(l); el.classList.toggle('warn', l <= 300); } if (l <= 0) submit(true); }

  function qHTML(i) {
    var q = S.qs[i], chk = S.done || S.checked[i], h = R.questionHTML(q, i, S.ans[i], chk ? 'checked' : 'open');
    if (!chk && !S.exam && q.type === 'tf') h = h.replace(/<\/article>$/, '<button class="btn small" data-act="check">Kiểm tra đáp án</button></article>');
    return h;
  }
  function list() {
    var h = '', k = S.qs.filter(function (q) { return q.type === 'mcq'; }).length;
    S.qs.forEach(function (q, i) {
      if (S.hard && i === 0) h += '<h2 class="sect">Toàn bộ đề cương, xáo trộn<small>Trắc nghiệm 0,25 điểm/câu · Đúng/sai: 1 ý 0,1 · 2 ý 0,25 · 3 ý 0,5 · 4 ý 1,0 điểm · tổng 20, quy về 10</small></h2>';
      if (S.exam && !S.hard && i === 0) h += '<h2 class="sect">Phần I. Trắc nghiệm<small>24 câu · 0,25 điểm/câu</small></h2>';
      if (S.exam && !S.hard && i === k) h += '<h2 class="sect">Phần II. Trắc nghiệm đúng/sai<small>Đúng 1 ý: 0,1 · 2 ý: 0,25 · 3 ý: 0,5 · 4 ý: 1,0 điểm</small></h2>';
      h += qHTML(i);
    });
    return h;
  }
  function draw() {
    window.scrollTo(0, 0);
    var h = top(S.title, (S.exam ? '<div class="clock" id="clock">' + mmss(left()) + '</div>' : '') + '<button class="link" data-act="home" style="color:#fff">Thoát</button>' + (S.exam ? '<button class="btn" data-act="submit">Nộp bài</button>' : ''));
    h += '<div class="wrap layout"><main id="qs">' + list() + (S.exam ? '' : '<div class="rbtns" style="margin-top:24px"><button class="btn" data-act="again">Luyện lại</button><button class="btn dark" data-act="home">Về trang Lịch sử</button></div>') +
      '</main><aside class="palette"><h4>Danh sách câu</h4><div class="pgrid">' + S.qs.map(function (q, i) { return '<a href="#q' + i + '" id="p' + i + '">' + (i + 1) + '</a>'; }).join('') + '</div><div class="pcount" id="pcount"></div></aside></div>';
    app.innerHTML = h; count();
  }
  function count() {
    var n = 0, ok = 0, chk = 0;
    S.qs.forEach(function (q, i) {
      var a = answered(q, S.ans[i]), p = $('#p' + i); if (a) n++;
      if (p) p.className = a ? 'done' : '';
      if (S.checked[i]) { chk++; if (right(q, S.ans[i])) ok++; }
    });
    var el = $('#pcount'); if (el) el.textContent = 'Đã làm ' + n + '/' + S.qs.length + ' câu' + (!S.exam && chk ? ' · đúng ' + ok : '');
  }
  function redraw(i) { var el = $('#q' + i), t = document.createElement('div'); t.innerHTML = qHTML(i); if (el) el.replaceWith(t.firstChild); count(); }

  function submit(auto) {
    if (!S || S.done) return;
    if (!auto) {
      var l = S.qs.filter(function (q, i) { return !answered(q, S.ans[i]); }).length;
      if (!confirm(l ? 'Bạn còn ' + l + ' câu chưa làm. Vẫn nộp bài?' : 'Nộp bài ngay bây giờ?')) return;
    }
    stop(); S.done = true;
    var mc = 0, ds = 0, used = Math.min(S.min * 60, Math.floor((Date.now() - S.t0) / 1000));
    S.qs.forEach(function (q, i) { if (q.type === 'tf') ds += C.scoreQuestion(q, S.ans[i]); else if (right(q, S.ans[i])) mc++; });
    var total = Math.round((mc * 0.25 + ds) / (S.hard ? 2 : 1) * 100) / 100, d = new Date(), hist = load();
    hist.unshift({ date: two(d.getDate()) + '/' + two(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + two(d.getHours()) + ':' + two(d.getMinutes()), mc: mc, ds: ds, total: total, hard: S.hard });
    save(hist); window.scrollTo(0, 0);
    app.innerHTML = top('Kết quả', '<button class="link" data-act="home" style="color:#fff">Về trang Lịch sử</button>') +
      '<section class="resultband"><div class="wrap"><div class="big">' + C.fmt(total) + '<small>/10</small></div><div><p style="margin:0">' + (auto ? 'Hết giờ, hệ thống đã tự nộp bài. ' : '') + 'Thời gian làm bài: <b>' + mmss(used) + '</b></p>' +
      '<ul class="parts"><li>Trắc nghiệm: <b>' + mc + '</b>/' + (S.hard ? D.bank.length : 24) + ' câu</li><li>Đúng/sai: <b>' + C.fmt(ds) + '</b>/' + (S.hard ? D.tf.length : 4) + ' điểm</li></ul><div class="rbtns"><button class="btn" data-act="' + (S.hard ? 'hard' : 'exam') + '">' + (S.hard ? 'Xáo lại, làm tiếp' : 'Làm đề khác') + '</button></div></div></div></section>' +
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
    else if (act === 'exam') startExam();
    else if (act === 'hard') startHard();
    else if (act === 'home') { if (!busy() || confirm('Thoát và bỏ bài đang làm?')) home(); }
    else if (act === 'submit') submit(false);
    else if (act === 'clear') { if (confirm('Xóa toàn bộ lịch sử đề thử?')) { save([]); home(); } }
    else if (act === 'mcq' && i >= 0 && !S.done && !S.checked[i]) { S.ans[i] = +t.getAttribute('data-k'); if (!S.exam) S.checked[i] = true; redraw(i); }
    else if (act === 'tf' && i >= 0 && !S.done && !S.checked[i]) { (S.ans[i] = S.ans[i] || [undefined, undefined, undefined, undefined])[+t.getAttribute('data-k')] = t.getAttribute('data-v') === '1'; redraw(i); }
    else if (act === 'check' && i >= 0) { S.checked[i] = true; redraw(i); }
  });
  window.addEventListener('beforeunload', function (e) { if (busy()) { e.preventDefault(); e.returnValue = ''; } });

  home();
})(window);
