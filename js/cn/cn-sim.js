/* Giao diện chung của mô phỏng Công nghệ: khung, đăng ký, nạp file theo nhu cầu, vài tiện ích.
   Nạp sau cn-core.js và cn-sim-core.js. Mỗi file trong js/cn/sim/ gọi CNSim.register(id, hàm dựng). */
(function (g) {
  'use strict';
  var doc = g.document, CN = g.CN, S = g.CNSimCore, builders = {}, files = {};

  function esc(s) { return CN.esc(s); }
  function shell(m) {
    return '<div class="sim cn-sim" data-sim="' + m.id + '"><span class="sim-lbl">Mô phỏng</span><h4 id="mp-' + m.id + '">' + esc(m.title) + '</h4><p class="note">' + esc(m.desc) + '</p><div class="sim-body"><p class="note">Đang tải mô phỏng…</p></div></div>';
  }
  function register(id, fn) { builders[id] = fn; }
  // Nạp mỗi file một lần; lỗi mạng vẫn gọi lại để khung hiện thông báo
  function need(file, cb) {
    var f = files[file];
    if (f && f.done) return cb();
    if (f) return f.wait.push(cb);
    f = files[file] = { done: false, wait: [cb] };
    var s = doc.createElement('script'); s.src = file;
    s.onload = s.onerror = function () { f.done = true; f.wait.splice(0).forEach(function (c) { c(); }); };
    doc.body.appendChild(s);
  }
  // Dựng mọi khung .cn-sim trong root; gọi done() khi tất cả đã dựng (hoặc báo lỗi)
  function mount(root, done) {
    var list = Array.prototype.slice.call(root.querySelectorAll('.cn-sim')), left = list.length;
    if (!left) { if (done) done(); return; }
    list.forEach(function (el) {
      var id = el.getAttribute('data-sim'), m = S.simById(id), body = el.querySelector('.sim-body');
      function finish() {
        if (m && builders[id]) { body.innerHTML = ''; builders[id](body); }
        else body.innerHTML = '<p class="note">Không tải được mô phỏng. Hãy kiểm tra mạng rồi tải lại trang.</p>';
        if (--left === 0 && done) done();
      }
      if (m) need(m.file, finish); else finish();
    });
  }

  // ---------- Tiện ích dựng giao diện ----------
  function el(html) { var d = doc.createElement('div'); d.innerHTML = html; return d.firstElementChild; }
  // Nhóm nút chọn một: list = [{ id, label }] (label là HTML)
  function picks(box, list, cur, onPick) {
    box.classList.add('picks');
    box.innerHTML = list.map(function (o) { return '<button type="button" class="pick" data-id="' + o.id + '" aria-pressed="' + (o.id === cur) + '">' + o.label + '</button>'; }).join('');
    function mark(id) { Array.prototype.forEach.call(box.querySelectorAll('.pick'), function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-id') === id)); }); }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('.pick'); if (!b || !box.contains(b)) return;
      mark(b.getAttribute('data-id')); onPick(b.getAttribute('data-id'));
    });
    return mark;
  }
  function num(s) { var t = String(s == null ? '' : s).replace(/\s/g, '').replace(',', '.'); return t === '' ? NaN : Number(t); }
  // Số kiểu Việt Nam, tách hàng nghìn bằng khoảng trắng: 5 100 ; 130,4
  function fmtN(x, dp) {
    var s = CN.fmt(x, dp === undefined ? 1 : dp), i = s.indexOf(','), ip = i < 0 ? s : s.slice(0, i);
    if (ip.replace('-', '').length > 3) ip = ip.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
    return ip + (i < 0 ? '' : s.slice(i));
  }
  // Câu đố một đáp án đúng: vẽ phương án, chấm khi bấm, đếm điểm. make(n) -> { head (HTML), options: [HTML], answer, why (HTML) }
  function quiz(box, title, make, cls) {
    var n = 0, ok = 0, done = 0, cur = null, answered = false;
    box.innerHTML = '<div class="sq-head"><h5>' + title + '</h5><span class="sq-score" aria-live="polite"></span></div><div class="sq-q"></div><div class="sq-opts ' + (cls || '') + '"></div><div class="sq-why" aria-live="polite"></div><button type="button" class="btn sm sq-next">Câu khác</button>';
    var q = box.querySelector('.sq-q'), opts = box.querySelector('.sq-opts'), why = box.querySelector('.sq-why'), score = box.querySelector('.sq-score');
    function show() {
      cur = make(n); answered = false;
      q.innerHTML = cur.head; why.innerHTML = ''; why.className = 'sq-why';
      opts.innerHTML = cur.options.map(function (o, i) { return '<button type="button" class="sq-opt" data-i="' + i + '"><b>' + 'ABCD'.charAt(i) + '</b>' + o + '</button>'; }).join('');
      score.textContent = done ? 'Đúng ' + ok + '/' + done : 'Bấm một phương án';
    }
    box.addEventListener('click', function (e) {
      if (e.target.closest('.sq-next')) { n++; show(); return; }
      var b = e.target.closest('.sq-opt'); if (!b || answered) return;
      var i = +b.getAttribute('data-i'); answered = true; done++; if (i === cur.answer) ok++;
      Array.prototype.forEach.call(opts.children, function (o, k) { o.disabled = true; if (k === cur.answer) o.classList.add('right'); });
      if (i !== cur.answer) b.classList.add('wrong');
      why.className = 'sq-why on'; why.innerHTML = (i === cur.answer ? '<b>Đúng.</b> ' : '<b>Chưa đúng.</b> ') + cur.why;
      score.textContent = 'Đúng ' + ok + '/' + done;
    });
    show();
  }
  function newSeed() { return 1 + Math.floor(Math.random() * 1e9); }

  g.CNSim = { shell: shell, register: register, mount: mount, el: el, picks: picks, quiz: quiz, num: num, fmtN: fmtN, newSeed: newSeed };
})(window);
