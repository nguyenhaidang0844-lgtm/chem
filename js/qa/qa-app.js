/* Quiz của Quỳnh Anh (quynh-anh.html). Lịch sử ở js/qa/data.js, Địa lí ở js/qa/dia.js, dùng js/engine.js và js/render.js.
   Chấm ngay từng câu; câu làm sai được nhớ trên máy này và ra khỏi danh sách khi làm đúng lại. */
(function (g) {
  'use strict';
  var C = g.Chem, R = g.Render, D = g.QA, A = g.QADIA, app = document.getElementById('app'), KEY = 'qa.wrong.v1', S = null;
  function $(s) { return document.querySelector(s); }
  // ---------- Địa lí: gộp về cùng dạng { type, s, key, … } ----------
  var BAI = { b8: ['Lao động, việc làm', 'Bài 8'], b9: ['Đô thị hóa', 'Bài 9'], b11: ['Chuyển dịch cơ cấu kinh tế', 'Bài 11'], b12: ['Nông nghiệp', 'Bài 12'], b13: ['Lâm nghiệp, thủy sản', 'Bài 13'] };
  var DANG = {
    ds: ['Đúng/sai: chuyển dịch cơ cấu kinh tế', 'Theo ngành, theo thành phần, theo lãnh thổ. Mỗi câu 4 ý.'],
    tl: ['Tính tỉ lệ dân thành thị', 'Tính tỉ lệ, số dân thành thị, tổng số dân. Có câu tự đổi số mỗi lần làm.'],
    ns: ['Tính năng suất lúa', 'Tạ/ha, tấn/ha, tính ngược ra sản lượng. Có câu tự đổi số mỗi lần làm.'],
    bd: ['Chọn biểu đồ', 'Kết hợp, cột ghép hai trục tung, tròn, miền: khi nào dùng loại nào.'],
    nx: ['Nhận xét bảng số liệu', 'Qua nhiều năm: tăng giảm. Cùng một năm: xếp hạng.']
  };
  function doi(l, type) { return l.map(function (q, i) { return { type: type, goc: q, s: q.bai, key: q.text || 'dia.' + type + '.' + i }; }); }
  var DIA = doi(A.mcq, 'mcq').concat(doi(A.mcqThem, 'mcq'), doi(A.tf, 'tf'), doi(A.short, 'short'));
  D.bank.forEach(function (q) { q.key = q.text; });
  var KHO = D.bank.concat(DIA);

  // Nhớ theo nội dung câu hỏi để thêm, bớt câu không làm lệch danh sách
  function wrong() { try { var l = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
  function mark(q, ok) {
    var l = wrong().filter(function (t) { return t !== q.key; }); if (!ok) l.push(q.key);
    try { localStorage.setItem(KEY, JSON.stringify(l)); } catch (e) { /* bỏ qua */ }
  }
  function wrongQs() { var l = wrong(); return KHO.filter(function (q) { return l.indexOf(q.key) >= 0; }); }
  function of(id) { return id === 'dia40' ? DIA.filter(function (q) { return q.goc.src; }) : KHO.filter(function (q) { return q.s === id; }); }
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
    h += '<section class="hero"><div class="wrap"><div><span class="chip">Lịch sử và Địa lí 12 · Học kì I</span><h1>Quiz của<br>Quỳnh Anh</h1>' +
      '<p class="lead">Trắc nghiệm, đúng/sai và bài tính. Chọn là biết đúng sai ngay, kèm lý do. Câu nào sai sẽ được giữ lại để làm đến khi đúng.</p>' +
      '<div class="hero-cta"><a class="btn" href="#dia">Địa lí</a><a class="btn ghost" href="#phan">Lịch sử</a></div></div>' +
      '<div class="pixcard"><div class="pixpanel">' + sakura() + '</div><div class="pixcap">Không giới hạn giờ</div><div class="stats"><div class="stat"><b>' + DIA.length + '</b><span>Câu Địa</span></div><div class="stat"><b>' + n + '</b><span>Câu Sử</span></div><div class="stat"><b>' + two(w) + '</b><span>Câu đang sai</span></div></div></div></div></section>';
    if (w) h += '<section><div class="wrap"><div class="grid">' + card(two(w), 'Ôn lại', 'Câu đang sai', 'Gom các câu làm sai ở cả hai môn. Làm đúng thì câu đó ra khỏi danh sách.', w + ' câu', 'wrong', 'Làm lại', true) + '</div></div></section>';
    h += '<section class="cream" id="dia"><div class="wrap"><h2 class="sec-title">Địa lí: các dạng bài</h2><p class="sec-sub">Xem ôn nhanh trước, rồi làm từng dạng.</p><div class="grid">';
    h += '<div class="card"><div class="no">00</div><div class="chap">Địa lí 12</div><h3>Ôn nhanh</h3><p>Hai biểu đồ mẫu, cách nhận xét, công thức tính tỉ lệ dân thành thị và năng suất lúa.</p><div class="cardfoot"><span>' + A.nho.length + ' thẻ</span><button class="btn" data-act="on">Xem</button></div></div>';
    Object.keys(DANG).forEach(function (k, i) { h += card(two(i + 1), 'Địa lí 12', DANG[k][0], DANG[k][1], of(k).length + ' câu', k, 'Làm bài'); });
    h += '</div><h2 class="sec-title" style="margin-top:40px">Địa lí: trắc nghiệm 12A12</h2><p class="sec-sub">Đáp án theo file của lớp.</p><div class="grid">';
    Object.keys(BAI).forEach(function (k, i) { h += card(two(i + 1), BAI[k][1], BAI[k][0], 'Trắc nghiệm 4 phương án, có giải thích từng câu.', of(k).length + ' câu', k, 'Làm bài'); });
    h += card('06', 'Tổng hợp', 'Làm hết 40 câu', 'Cả năm bài trộn lẫn.', '40 câu', 'dia40', 'Làm bài', true);
    h += '</div></div></section><section id="phan"><div class="wrap"><h2 class="sec-title">Lịch sử</h2><p class="sec-sub">Thứ tự câu và đáp án được xáo mỗi lần.</p><div class="grid">';
    Object.keys(D.sets).forEach(function (k, i) { h += card(two(i + 1), 'Lịch sử 12', D.sets[k].name, D.sets[k].desc, of(k).length + ' câu', k, 'Làm bài'); });
    h += card('05', 'Làm nhanh', '20 câu bất kì', 'Bốc ngẫu nhiên từ cả bốn phần Lịch sử, mỗi lần một bộ khác.', '20 câu', 'quick', 'Làm bài');
    h += card('06', 'Tổng hợp', 'Làm hết ' + n + ' câu', 'Toàn bộ bốn phần trộn lẫn, hợp để thử sức trước hôm kiểm tra.', n + ' câu', 'all', 'Làm bài', true);
    h += '</div></div></section><footer class="foot"><div class="wrap"><span><b>Quiz của Quỳnh Anh</b> · Lịch sử và Địa lí 12</span><span>Lịch sử theo đề cương học kì I. Địa lí: 40 câu và đáp án theo file của lớp 12A12; các dạng bài và giải thích được soạn thêm.</span></div></footer>';
    app.innerHTML = h;
  }

  function onNhanh() {
    S = null; window.scrollTo(0, 0);
    app.innerHTML = top('Ôn nhanh Địa lí', '<button class="link" data-act="home" style="color:#fff">Quay lại</button>') + '<section class="cream"><div class="wrap"><h2 class="sec-title">Ôn nhanh Địa lí</h2><div class="grid" style="margin-top:20px">' +
      A.hinh.map(function (x) { return '<div class="card"><h3>' + C.esc(x.ten) + '</h3><img src="' + x.src + '" alt="' + C.esc(x.alt) + '" width="640" height="370" style="display:block;width:100%;height:auto;margin:8px 0"><p>' + C.esc(x.vi) + '</p></div>'; }).join('') +
      A.nho.map(function (x) { return '<div class="card"><h3>' + C.esc(x.t) + '</h3><p>' + C.esc(x.d).replace(/ · /g, '<br>') + '</p></div>'; }).join('') +
      '</div><div class="rbtns" style="margin-top:24px"><button class="btn dark" data-act="home">Về trang quiz</button></div></div></section>';
  }

  // Dựng một câu để hiện: Lịch sử và phần Địa soạn thêm luôn xáo; câu của lớp có phương án toàn số thì giữ thứ tự
  function dung(q, r) {
    if (q.type && q.type !== 'mcq') { var y = q.goc.goc ? q.goc.goc(r) : JSON.parse(JSON.stringify(q.goc)); y.type = q.type; return y; }
    var g0 = q.goc || q, dap = q.goc ? g0.answer : 0, so = q.goc && g0.options.every(function (t) { return /^[\d.,\s%]/.test(t); }), x = so ? [0, 1, 2, 3] : r.shuffle([0, 1, 2, 3]);
    return { type: 'mcq', text: g0.text, tables: g0.tables, img: g0.img, options: x.map(function (i) { return g0.options[i]; }), correct: x.indexOf(dap),
      explain: g0.explain + (!q.goc ? '\nĐề cương: ' + (q.src.charAt(0) === 'B' ? 'phần B, câu ' + q.src.slice(1) : 'câu ' + q.src) + '.' : g0.src ? '\nCâu ' + g0.src + ' trong file của lớp.' : '') };
  }
  function dungHet(i) { return C.scoreQuestion(S.qs[i], S.ans[i]) >= (S.qs[i].type === 'tf' ? 1 : 0.25); }
  function ten(id) { return NAMES[id] || (D.sets[id] ? D.sets[id].name : (BAI[id] || DANG[id])[0]); }

  var NAMES = { dia40: 'Địa lí: 40 câu', quick: '20 câu nhanh', wrong: 'Câu đang sai', all: 'Tổng hợp' };
  function start(id, only) {
    var r = C.makeRng(1 + Math.floor(Math.random() * 1e9)), l = only || (id === 'wrong' ? wrongQs() : id === 'quick' || id === 'all' ? D.bank : of(id));
    l = r.shuffle(l); if (id === 'quick' && !only) l = l.slice(0, 20);
    if (!l.length) return home();
    S = { id: id, ans: {}, xong: {}, src: l, qs: l.map(function (q) { return dung(q, r); }) };
    window.scrollTo(0, 0);
    app.innerHTML = top(C.esc(ten(id)), '<button class="link" data-act="home" style="color:#fff">Thoát</button>') +
      '<div class="wrap layout"><main id="qs">' + S.qs.map(function (q, i) { return qHTML(i); }).join('') + '<div id="end"></div></main>' +
      '<aside class="palette"><h4>Danh sách câu</h4><div class="pgrid">' + S.qs.map(function (q, i) { return '<a href="#q' + i + '" id="p' + i + '">' + (i + 1) + '</a>'; }).join('') + '</div><div class="pcount" id="pcount" aria-live="polite"></div></aside></div>';
    count();
  }
  function qHTML(i) {
    var h = R.questionHTML(S.qs[i], i, S.ans[i], S.xong[i] ? 'checked' : 'open').replace(/ · [\d,]+ đ<\/span>/, '</span>');
    return S.xong[i] || S.qs[i].type === 'mcq' ? h : h.replace(/<\/article>$/, '<button class="btn small" data-act="check">Kiểm tra đáp án</button></article>');
  }
  function missed() { return S.src.filter(function (q, i) { return S.xong[i] && !dungHet(i); }); }
  function cham(i) {
    S.xong[i] = true; var ok = dungHet(i); mark(S.src[i], ok); $('#q' + i).outerHTML = qHTML(i);
    var p = $('#p' + i); p.className = 'done'; if (!ok) p.style.background = '#f4b6a8'; count();
  }
  function count() {
    var n = Object.keys(S.xong).length, t = S.qs.length, m = missed().length;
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
    else if (act === 'on') onNhanh();
    else if (S && t.closest('.q')) {
      var i = +t.closest('.q').getAttribute('data-i'), k = +t.getAttribute('data-k'); if (S.xong[i]) return;
      if (act === 'mcq') { S.ans[i] = k; cham(i); }
      else if (act === 'tf') { (S.ans[i] = S.ans[i] || [undefined, undefined, undefined, undefined])[k] = t.getAttribute('data-v') === '1'; $('#q' + i).outerHTML = qHTML(i); }
      else if (act === 'check') {
        // Chưa làm đủ thì chưa chấm, kẻo bấm nhầm là lộ đáp án
        if (S.qs[i].type === 'tf' ? [0, 1, 2, 3].every(function (n) { return S.ans[i] && S.ans[i][n] !== undefined; }) : !isNaN(C.parseNum(S.ans[i]))) cham(i);
        else t.textContent = S.qs[i].type === 'tf' ? 'Chọn đủ 4 ý rồi bấm lại' : 'Nhập số rồi bấm lại';
      }
    }
  });
  app.addEventListener('input', function (e) { var a = e.target.closest('.q'); if (S && a && e.target.getAttribute('data-act') === 'short') S.ans[+a.getAttribute('data-i')] = e.target.value; });
  app.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.getAttribute('data-act') === 'short') { var b = e.target.closest('.q').querySelector('[data-act="check"]'); if (b) b.click(); } });
  home();
})(window);
