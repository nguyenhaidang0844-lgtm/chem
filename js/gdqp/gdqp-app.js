/* GDQP–AN 12 (gdqp.html): luyện trắc nghiệm theo bài, câu liên hệ, điền cụm từ, đề thử. Dữ liệu ở js/gdqp/data.js.
   Dùng chung js/engine.js (xáo, chấm) và js/render.js (hiển thị câu hỏi). Không có bảng xếp hạng. */
(function (g) {
  'use strict';
  var C = g.Chem, R = g.Render, D = g.GDQP, $ = function (s, el) { return (el || document).querySelector(s); };
  var app = $('#app'), HKEY = 'gdqp12.history.v1', EXAM_MIN = 35;
  var S = null, timer = null;

  var SETS = {
    bai4: { title: 'Bài 4', name: 'Diễn biến hòa bình, bạo loạn lật đổ', desc: 'Khái niệm, âm mưu, thủ đoạn trên từng lĩnh vực, giải pháp phòng chống và trách nhiệm của học sinh.', foot: '20 câu · xem đáp án ngay' },
    bai5: { title: 'Bài 5', name: 'Lực lượng vũ trang địa phương', desc: 'Thành phần, truyền thống, nghệ thuật quân sự của lực lượng vũ trang địa phương và trách nhiệm của học sinh.', foot: '20 câu · xem đáp án ngay' },
    lienhe: { title: 'Liên hệ', name: 'Câu hỏi liên hệ', desc: 'Các phong trào thi đua, ngày truyền thống LLVT, chiến dịch Bình Giã, Mẹ Thứ, Võ Thị Sáu, Đội quân tóc dài. Câu hỏi tự soạn theo đầu mục trong đề cương.', foot: D.lienhe.length + ' câu · xem đáp án ngay' },
    dien: { title: 'Điền cụm từ', name: 'Điền cụm từ', desc: 'Gõ đúng cụm từ theo SGK vào các khái niệm, đoạn trích trong đề cương. Có gợi ý danh sách cụm từ khi cần.', foot: D.cloze.length + ' đoạn · kiểm tra từng đoạn' }
  };

  function load() { try { return JSON.parse(localStorage.getItem(HKEY)) || []; } catch (e) { return []; } }
  function save(l) { try { localStorage.setItem(HKEY, JSON.stringify(l.slice(0, 50))); } catch (e) { /* bỏ qua */ } }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function mmss(s) { s = Math.max(0, s); return two(Math.floor(s / 60)) + ':' + two(s % 60); }
  function rng() { return C.makeRng(1 + Math.floor(Math.random() * 1e9)); }

  // ---------- So cụm từ: bỏ qua hoa/thường, dấu câu, khoảng trắng và kiểu đặt dấu (hoà = hòa) ----------
  function norm(s) {
    return String(s || '').toLowerCase().replace(/[“”"'.,;:()]/g, ' ').trim().split(/\s+/).map(function (w) {
      var tone = '', base = w.normalize('NFD').replace(/[̣̀́̃̉]/g, function (m) { tone += m; return ''; });
      return base + tone;
    }).join(' ');
  }

  // ---------- Dựng câu ----------
  function mcq(q, r) {
    var idx = r.shuffle([0, 1, 2, 3]);
    return { type: 'mcq', text: q.text, options: idx.map(function (i) { return q.options[i]; }), correct: idx.indexOf(q.answer), explain: q.explain };
  }
  // keep: số chỗ trống giữ lại (không truyền = tất cả)
  function cloze(c, r, keep) {
    var parts = c.text.split(/\[\[|\]\]/), n = (parts.length - 1) / 2, on = [], i;
    for (i = 0; i < n; i++) on.push(i);
    if (keep && keep < n) on = r.shuffle(on).slice(0, keep);
    var out = [], bank = [];
    parts.forEach(function (p, k) {
      if (k % 2 && on.indexOf((k - 1) / 2) >= 0) { out.push({ key: p }); bank.push(p); } else out.push(p);
    });
    return { type: 'cloze', title: c.title, seg: out, keys: bank, bank: r.shuffle(bank) };
  }
  function clozeRight(q, a) { return q.keys.filter(function (k, i) { return a && norm(a[i]) === norm(k); }).length; }
  function answered(q, a) { return q.type === 'cloze' ? !!a && a.some(function (x) { return x && x.trim(); }) : C.isAnswered(q, a); }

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
    return '<header class="topbar"><div class="wrap topbar-in"><a class="logo" href="index.html" style="color:inherit;text-decoration:none">' + sakura() + '<span>GDQP 12<small>' + extra + '</small></span></a><div class="tb-right">' + right + '</div></div></header>';
  }
  function navlink(href, t) { return '<a class="link" href="' + href + '" style="color:#fff">' + t + '</a>'; }

  function home() {
    stop(); S = null; window.scrollTo(0, 0);
    var hist = load();
    var h = top('Ôn thi HK1', navlink('#luyen', 'Luyện tập') + navlink('#ghinho', 'Ghi nhớ') + navlink('index.html', 'Trang chủ'));
    h += '<section class="hero"><div class="wrap"><div><span class="chip">Bài 4 · Bài 5 · Liên hệ</span><h1>Ôn thi<br>GDQP – AN 12</h1>' +
      '<p class="lead">Nội dung ôn tập học kì I theo đề cương khối 12: trắc nghiệm, câu hỏi liên hệ và điền cụm từ theo SGK. Luyện từng phần trước, rồi làm đề thử.</p>' +
      '<div class="hero-cta"><button class="btn" data-act="exam">Làm đề thử</button><a class="btn ghost" href="#luyen">Luyện từng phần</a></div></div>' +
      '<div class="pixcard"><div class="pixpanel">' + sakura() + '</div><div class="pixcap">Đề thử · 28 câu + 2 đoạn điền từ · ' + EXAM_MIN + ' phút</div>' +
      '<div class="stats"><div class="stat"><b>40</b><span>Câu đề cương</span></div><div class="stat"><b>' + D.lienhe.length + '</b><span>Câu liên hệ</span></div><div class="stat"><b>' + two(D.cloze.length) + '</b><span>Đoạn điền từ</span></div></div></div></div></section>';

    h += '<section class="cream" id="luyen"><div class="wrap"><h2 class="sec-title">Luyện từng phần</h2><p class="sec-sub">Không giới hạn giờ, đáp án và giải thích hiện ngay. Thứ tự câu và phương án được xáo mỗi lần.</p><div class="grid">';
    Object.keys(SETS).forEach(function (k, i) {
      var s = SETS[k];
      h += '<div class="card"><div class="no">' + two(i + 1) + '</div><div class="chap">' + s.title + '</div><h3>' + s.name + '</h3><p>' + s.desc + '</p><div class="cardfoot"><span>' + s.foot + '</span><button class="btn" data-act="set" data-id="' + k + '">Luyện</button></div></div>';
    });
    h += '<div class="card mix"><div class="no"><span class="tag">Trộn ngẫu nhiên</span>05</div><div class="chap">Theo cấu trúc trong đề cương</div><h3>Đề thử học kì I</h3><p>24 câu Bài 4, 5 và 4 câu liên hệ (0,25 điểm/câu), thêm 2 đoạn điền 6 cụm từ (0,5 điểm). Tổng 7,5 điểm; đề cương không nêu phần điểm còn lại nên đề thử không có.</p><div class="cardfoot"><span>' + EXAM_MIN + ' phút · chấm khi nộp</span><button class="btn" data-act="exam">Làm bài</button></div></div>';
    h += '</div></div></section>';

    h += '<section class="cream" id="ghinho"><div class="wrap"><h2 class="sec-title">Khái niệm cần thuộc</h2><p class="sec-sub">Phần in đậm là cụm từ hay bị bỏ trống.</p>';
    D.cloze.forEach(function (c) {
      h += '<div class="panel"><h3 style="margin-bottom:8px;color:var(--burg-800)">' + C.esc(c.title) + '</h3><p style="margin:0">' + C.esc(c.text).replace(/\[\[/g, '<b>').replace(/\]\]/g, '</b>') + '</p></div>';
    });
    h += '<h2 class="sec-title" style="margin-top:44px">Nội dung liên hệ</h2><p class="sec-sub">Đề cương chỉ nêu đầu mục; phần tóm tắt dưới đây được soạn thêm, hãy đối chiếu với vở ghi.</p><div class="grid">';
    D.notes.forEach(function (n) { h += '<div class="card"><h3>' + C.esc(n.t) + '</h3><p>' + C.esc(n.d) + '</p></div>'; });
    h += '</div></div></section>';

    h += '<section class="cream"><div class="wrap"><div class="panel"><div class="histhead"><h2 class="sec-title" style="font-size:1.2rem">Lịch sử đề thử</h2>' + (hist.length ? '<button class="link" data-act="clear">Xóa lịch sử</button>' : '') + '</div>';
    if (!hist.length) h += '<p class="muted" style="margin:0">Chưa làm đề thử nào.</p>';
    else h += '<div class="tablewrap"><table><thead><tr><th>Thời gian</th><th>Trắc nghiệm</th><th>Điền từ</th><th>Điểm</th></tr></thead><tbody>' + hist.slice(0, 15).map(function (x) {
      return '<tr><td>' + C.esc(x.date) + '</td><td>' + x.mc + '/28</td><td>' + x.cl + '/6</td><td><b>' + C.fmt(x.total) + '</b>/7,5</td></tr>';
    }).join('') + '</tbody></table></div>';
    h += '</div></div></section><footer class="foot"><div class="wrap"><span><b>GDQP – AN 12</b> · Ôn tập học kì I</span><span>Đề cương không kèm đáp án; đáp án trên trang do hệ thống giải, hãy đối chiếu với giáo viên.</span></div></footer>';
    app.innerHTML = h;
  }

  // ---------- Làm bài ----------
  function begin(title, qs, exam) {
    S = { title: title, qs: qs, exam: exam, ans: {}, checked: {}, t0: Date.now(), done: false };
    stop(); draw();
    if (exam) timer = setInterval(tick, 1000);
  }
  function startSet(id) {
    var r = rng(), qs;
    if (id === 'dien') qs = D.cloze.map(function (c) { return cloze(c, r); });
    else qs = r.shuffle(id === 'lienhe' ? D.lienhe : D.bank.filter(function (q) { return 'bai' + q.bai === id; })).map(function (q) { return mcq(q, r); });
    begin(SETS[id].title, qs, false); S.set = id;
  }
  function startExam() {
    var r = rng(), by = function (b) { return r.shuffle(D.bank.filter(function (q) { return q.bai === b; })).slice(0, 12); };
    var qs = by(4).concat(by(5), r.shuffle(D.lienhe).slice(0, 4)).map(function (q) { return mcq(q, r); });
    r.shuffle(D.cloze).slice(0, 2).forEach(function (c) { qs.push(cloze(c, r, 3)); });
    begin('Đề thử', qs, true);
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function left() { return EXAM_MIN * 60 - Math.floor((Date.now() - S.t0) / 1000); }
  function tick() { var el = $('#clock'), l = left(); if (el) { el.textContent = mmss(l); el.classList.toggle('warn', l <= 300); } if (l <= 0) submit(true); }

  function clozeHTML(q, i) {
    var a = S.ans[i] || [], chk = S.done || S.checked[i], n = 0, ok = clozeRight(q, a);
    var h = '<article class="q" id="q' + i + '" data-i="' + i + '"><div class="qhead"><span class="qnum">Câu ' + (i + 1) + '</span><b>' + C.esc(q.title) + '</b>' +
      (chk ? '<span class="badge ' + (ok === q.keys.length ? 'ok' : ok ? 'part' : 'bad') + '">' + ok + '/' + q.keys.length + ' cụm đúng</span>' : '') + '</div><div class="qtext" style="line-height:2.5">';
    q.seg.forEach(function (s) {
      if (typeof s === 'string') { h += C.esc(s); return; }
      var v = a[n] || '', good = norm(v) === norm(s.key);
      h += '<input type="text" data-act="blank" data-k="' + n + '" aria-label="Chỗ trống ' + (n + 1) + '" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="(' + (n + 1) + ')" value="' + C.esc(v).replace(/"/g, '&quot;') + '"' + (chk ? ' disabled' : '') +
        ' style="width:min(100%,' + Math.max(8, s.key.length + 3) + 'ch);padding:3px 8px;line-height:1.5;color:var(--ink);border:2px solid var(' + (chk ? (good ? '--ok' : '--bad') : '--burg-900') + ');background:' + (chk ? (good ? 'var(--ok-soft)' : 'var(--bad-soft)') : '#fff') + '">';
      if (chk && !good) h += ' <b style="color:var(--ok)">' + C.esc(s.key) + '</b>';
      n++;
    });
    h += '</div>';
    if (!chk) {
      h += '<details><summary style="cursor:pointer;font-weight:700;color:var(--burg-700)">Gợi ý: danh sách cụm từ</summary><p class="muted" style="margin:8px 0 0">' + q.bank.map(C.esc).join(' · ') + '</p></details>';
      if (!S.exam) h += '<button class="btn small" data-act="check">Kiểm tra</button>';
    }
    return h + '</article>';
  }
  function qHTML(i) { var q = S.qs[i]; return q.type === 'cloze' ? clozeHTML(q, i) : R.questionHTML(q, i, S.ans[i], S.done || S.checked[i] ? 'checked' : 'open'); }
  function list() {
    var h = '', k = S.qs.filter(function (q) { return q.type === 'mcq'; }).length;
    S.qs.forEach(function (q, i) {
      if (S.exam && i === 0) h += '<h2 class="sect">Phần I. Trắc nghiệm<small>28 câu · 0,25 điểm/câu</small></h2>';
      if (S.exam && i === k) h += '<h2 class="sect">Phần II. Điền cụm từ<small>2 đoạn · 6 cụm từ · 0,5 điểm. Không phân biệt chữ hoa, chữ thường</small></h2>';
      h += qHTML(i);
    });
    return h;
  }
  function draw() {
    window.scrollTo(0, 0);
    var h = top(S.title, (S.exam ? '<div class="clock" id="clock">' + mmss(left()) + '</div>' : '') + '<button class="link" data-act="home" style="color:#fff">Thoát</button>' + (S.exam ? '<button class="btn" data-act="submit">Nộp bài</button>' : ''));
    h += '<div class="wrap layout"><main id="qs">' + list() + (S.exam ? '' : '<div class="rbtns" style="margin-top:24px"><button class="btn" data-act="again">Luyện lại</button><button class="btn dark" data-act="home">Về trang GDQP</button></div>') +
      '</main><aside class="palette"><h4>Danh sách câu</h4><div class="pgrid">' + S.qs.map(function (q, i) { return '<a href="#q' + i + '" id="p' + i + '">' + (i + 1) + '</a>'; }).join('') + '</div><div class="pcount" id="pcount"></div></aside></div>';
    app.innerHTML = h; count();
  }
  function count() {
    var n = 0, ok = 0, chk = 0;
    S.qs.forEach(function (q, i) {
      var a = answered(q, S.ans[i]), p = $('#p' + i); if (a) n++;
      if (p) p.className = a ? 'done' : '';
      if (S.checked[i]) { chk++; if (q.type === 'cloze' ? clozeRight(q, S.ans[i]) === q.keys.length : S.ans[i] === q.correct) ok++; }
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
    var mc = 0, cl = 0, used = Math.min(EXAM_MIN * 60, Math.floor((Date.now() - S.t0) / 1000));
    S.qs.forEach(function (q, i) { if (q.type === 'cloze') cl += clozeRight(q, S.ans[i]); else if (S.ans[i] === q.correct) mc++; });
    var total = mc * 0.25 + cl * 0.5 / 6, d = new Date(), hist = load();
    hist.unshift({ date: two(d.getDate()) + '/' + two(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + two(d.getHours()) + ':' + two(d.getMinutes()), mc: mc, cl: cl, total: total });
    save(hist); window.scrollTo(0, 0);
    app.innerHTML = top('Kết quả', '<button class="link" data-act="home" style="color:#fff">Về trang GDQP</button>') +
      '<section class="resultband"><div class="wrap"><div class="big">' + C.fmt(total) + '<small>/7,5</small></div><div><p style="margin:0">' + (auto ? 'Hết giờ, hệ thống đã tự nộp bài. ' : '') + 'Thời gian làm bài: <b>' + mmss(used) + '</b></p>' +
      '<ul class="parts"><li>Trắc nghiệm: <b>' + mc + '</b>/28 câu</li><li>Điền từ: <b>' + cl + '</b>/6 cụm</li></ul><div class="rbtns"><button class="btn" data-act="exam">Làm đề khác</button></div></div></div></section>' +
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
    else if (act === 'home') { if (!busy() || confirm('Thoát và bỏ bài đang làm?')) home(); }
    else if (act === 'submit') submit(false);
    else if (act === 'clear') { if (confirm('Xóa toàn bộ lịch sử đề thử?')) { save([]); home(); } }
    else if (act === 'mcq' && i >= 0 && !S.done && !S.checked[i]) { S.ans[i] = +t.getAttribute('data-k'); if (!S.exam) S.checked[i] = true; redraw(i); }
    else if (act === 'check' && i >= 0) { S.checked[i] = true; redraw(i); }
  });
  app.addEventListener('input', function (e) {
    var t = e.target; if (t.getAttribute('data-act') !== 'blank' || !S) return;
    var i = qi(t); (S.ans[i] = S.ans[i] || [])[+t.getAttribute('data-k')] = t.value; count();
  });
  window.addEventListener('beforeunload', function (e) { if (busy()) { e.preventDefault(); e.returnValue = ''; } });

  home();
})(window);
