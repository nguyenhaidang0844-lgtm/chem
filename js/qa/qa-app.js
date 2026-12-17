/* Quiz của Quỳnh Anh (quynh-anh.html). Dữ liệu ở js/qa/data.js, dùng js/engine.js và js/render.js.
   Chấm ngay từng câu; câu làm sai được nhớ trên máy này và ra khỏi danh sách khi làm đúng lại. */
(function (g) {
  'use strict';
  var C = g.Chem, R = g.Render, D = g.QA, app = document.getElementById('app'), KEY = 'qa.wrong.v1', S = null;
  function $(s) { return document.querySelector(s); }
  // Nhớ theo nội dung câu hỏi để thêm, bớt câu không làm lệch danh sách
  function wrong() { try { var l = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
  function mark(q, ok) {
    var l = wrong().filter(function (t) { return t !== q.text; }); if (!ok) l.push(q.text);
    try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) { /* bỏ qua */ }
  }
  function wrongQs() { var l = wrong(); return D.bank.filter(function (q) { return l.indexOf(q.text) >= 0; }); }
  function of(id) { return D.bank.filter(function (q) { return q.s === id; }); }
  function two(n) { return (n < 10 ? '0' : '') + n; }

  var FLOWER = ['....PP...PP....', '...PLLP.PLLP...', '..PLLLLPLLLLP..', '..PLLLLLLLLLP..', '...PLLLLLLLP...', '..PPLLLLLLLPP..', '.PLLLLLYLLLLLP.',
    'PLLLLLYDYLLLLLP', '.PLLLLLYLLLLLP.', '..PPLLLLLLLPP..', '...PLLLLLLLP...', '..PLLLLLLLLLP..', '..PLLLLPLLLLP..', '...PLLP.PLLP...', '....PP...PP....'];
  var COL = { P: '#ff8fb3', L: '#ffd3e2', Y: '#ffd166', D: '#9b1c40' };
  function sakura() {
    var r = '';
    FLOWER.forEach(function (row, y) { for (var x = 0; x < row.length; x++) { var c = COL[row.charAt(x)]; if (c) r += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + c + '"/>'; } });
    return '<svg viewBox="0 0 15 15" aria-hidden="true">' + r + '</svg>';
  }
  function top(sub, right) {
    return '<header class="topbar"><div class="wrap topbar-in"><a class="logo" href="index.html" style="color:inherit;text-decoration:none">' + sakura() + '<span>Quỳnh Anh<small>' + sub + '</small></span></a><div class="tb-right">' + right + '</div></div></header>';
  }
  function card(no, chap, name, desc, foot, id, btn, mix) {
    return '<div class="card' + (mix ? ' mix' : '') + '"><div class="no">' + no + '</div><div class="chap">' + chap + '</div><h3>' + name + '</h3><p>' + desc + '</p><div class="cardfoot"><span>' + foot + '</span>' + (btn ? '<button class="btn" data-act="start" data-id="' + id + '">' + btn + '</button>' : '') + '</div></div>';
  }

  function home() {
    S = null; window.scrollTo(0, 0);
    var n = D.bank.length, w = wrongQs().length;
    var h = top('Quiz riêng', '<a class="link" href="index.html" style="color:#fff">Trang chủ</a>');
    h += '<section class="hero"><div class="wrap"><div><span class="chip">Lịch sử 12 · Học kì I</span><h1>Quiz của<br>Quỳnh Anh</h1>' +
      '<p class="lead">' + n + ' câu trắc nghiệm kiểm tra kiến thức, bám đề cương của trường. Chọn là biết đúng sai ngay, kèm lý do. Câu nào sai sẽ được giữ lại để làm đến khi đúng.</p>' +
      '<div class="hero-cta"><button class="btn" data-act="start" data-id="quick">Làm nhanh 20 câu</button><a class="btn ghost" href="#phan">Chọn phần</a></div></div>' +
      '<div class="pixcard"><div class="pixpanel">' + sakura() + '</div><div class="pixcap">Không giới hạn giờ</div><div class="stats"><div class="stat"><b>' + n + '</b><span>Câu hỏi</span></div><div class="stat"><b>04</b><span>Phần ôn</span></div><div class="stat"><b>' + two(w) + '</b><span>Câu đang sai</span></div></div></div></div></section>';
    h += '<section class="cream" id="phan"><div class="wrap"><h2 class="sec-title">Chọn phần để làm</h2><p class="sec-sub">Thứ tự câu và đáp án được xáo mỗi lần.</p><div class="grid">';
    Object.keys(D.sets).forEach(function (k, i) { h += card(two(i + 1), 'Lịch sử 12', D.sets[k].name, D.sets[k].desc, of(k).length + ' câu', k, 'Làm bài'); });
    h += card('05', 'Ôn lại', 'Câu đang sai', 'Gom các câu làm sai ở mọi phần. Làm đúng thì câu đó ra khỏi danh sách.', w ? w + ' câu' : 'Chưa có câu nào', 'wrong', w ? 'Làm lại' : '');
    h += card('06', 'Tổng hợp', 'Làm hết ' + n + ' câu', 'Toàn bộ bốn phần trộn lẫn, hợp để thử sức trước hôm kiểm tra.', n + ' câu', 'all', 'Làm bài', true);
    h += '</div></div></section><footer class="foot"><div class="wrap"><span><b>Quiz của Quỳnh Anh</b> · Lịch sử 12</span><span>Câu hỏi theo đề cương học kì I; phương án nhiễu và giải thích được soạn thêm, đối chiếu SGK khi cần.</span></div></footer>';
    app.innerHTML = h;
  }

  var NAMES = { quick: '20 câu nhanh', wrong: 'Câu đang sai', all: 'Tổng hợp' };
  function start(id, only) {
    var r = C.makeRng(1 + Math.floor(Math.random() * 1e9)), l = only || (id === 'wrong' ? wrongQs() : D.sets[id] ? of(id) : D.bank);
    l = r.shuffle(l); if (id === 'quick' && !only) l = l.slice(0, 20);
    if (!l.length) return home();
    S = { id: id, ans: {}, src: l, qs: l.map(function (q) { var x = r.shuffle([0, 1, 2, 3]); return { type: 'mcq', text: q.text, options: x.map(function (i) { return q.options[i]; }), correct: x.indexOf(0), explain: q.explain + '\nĐề cương: ' + (q.src.charAt(0) === 'B' ? 'phần B, câu ' + q.src.slice(1) : 'câu ' + q.src) + '.' }; }) };
    window.scrollTo(0, 0);
    app.innerHTML = top(NAMES[id] || D.sets[id].name, '<button class="link" data-act="home" style="color:#fff">Thoát</button>') +
      '<div class="wrap layout"><main id="qs">' + S.qs.map(function (q, i) { return qHTML(i); }).join('') + '<div id="end"></div></main>' +
      '<aside class="palette"><h4>Danh sách câu</h4><div class="pgrid">' + S.qs.map(function (q, i) { return '<a href="#q' + i + '" id="p' + i + '">' + (i + 1) + '</a>'; }).join('') + '</div><div class="pcount" id="pcount" aria-live="polite"></div></aside></div>';
    count();
  }
  function qHTML(i) { return R.questionHTML(S.qs[i], i, S.ans[i], S.ans[i] === undefined ? 'open' : 'checked').replace(/ · [\d,]+ đ<\/span>/, '</span>'); }
  function missed() { return S.src.filter(function (q, i) { return S.ans[i] !== undefined && S.ans[i] !== S.qs[i].correct; }); }
  function count() {
    var n = Object.keys(S.ans).length, t = S.qs.length, m = missed().length;
    $('#pcount').textContent = 'Đã làm ' + n + '/' + t + ' · đúng ' + (n - m);
    $('#end').innerHTML = (n < t ? '' : '<div class="panel" style="margin-top:24px"><h2 class="sec-title" style="font-size:1.3rem">Đúng ' + (t - m) + '/' + t + ' câu</h2><p style="margin:0">' + (m ? 'Còn ' + m + ' câu cần xem lại, đã lưu vào mục “Câu đang sai”.' : 'Không sai câu nào.') + '</p></div>') +
      '<div class="rbtns" style="margin-top:24px">' + (n === t && m ? '<button class="btn" data-act="redo">Làm lại ' + m + ' câu sai</button>' : '') +
      '<button class="btn" data-act="again">' + (S.id === 'quick' ? '20 câu khác' : 'Làm lại từ đầu') + '</button><button class="btn dark" data-act="home">Về trang quiz</button></div>';
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]'); if (!t) return;
    var act = t.getAttribute('data-act');
    if (act === 'start') start(t.getAttribute('data-id'));
    else if (act === 'home') home();
    else if (act === 'again') start(S.id);
    else if (act === 'redo') start(S.id, missed());
    else if (act === 'mcq' && S) {
      var el = t.closest('.q'), i = +el.getAttribute('data-i'); if (S.ans[i] !== undefined) return;
      S.ans[i] = +t.getAttribute('data-k'); var ok = S.ans[i] === S.qs[i].correct; mark(S.src[i], ok);
      el.outerHTML = qHTML(i); var p = $('#p' + i); p.className = 'done'; if (!ok) p.style.background = '#f4b6a8'; count();
    }
  });
  home();
})(window);
