/* Luyện đề tự luận kiểu HSG TP.HCM: chọn bộ đề → làm (nháp lưu trong trình duyệt, đồng hồ tùy chọn)
   → xem đáp án mẫu và tự chấm bằng biểu điểm dạng ô tích. Không chấm tự động, không gửi dữ liệu đi đâu. */
(function (g) {
  'use strict';
  var doc = g.document, CN = g.CN, UI = g.CNUI, MAN = g.CN_MANIFEST || { chapters: {}, hsg: [] };
  var app = doc.getElementById('app');
  var DKEY = 'cn.hsg.draft.', RKEY = 'cn.hsg.rub.', SKEY = 'cn.hsg.score.';
  var LABEL = 'Đề luyện tự soạn theo hình thức HSG TP.HCM, không phải đề chính thức.';
  var cur = null, drafts = {}, ticks = {}, timer = null, left = 0, DURATION = 0, pendingHash = '';

  function $(s) { return doc.querySelector(s); }
  function esc(s) { return CN.esc(s); }
  function lsGet(k) { try { return g.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { g.localStorage.setItem(k, v); } catch (e) { /* bỏ qua */ } }
  function lsDel(k) { try { g.localStorage.removeItem(k); } catch (e) { /* bỏ qua */ } }
  function param(k) {
    var m = new RegExp('[?&]' + k + '=([^&#]*)').exec(g.location.search);
    try { return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : ''; } catch (e) { return ''; }
  }
  // Bỏ ?id= khỏi địa chỉ khi về danh sách (trang tìm kiếm mở thẳng một bộ đề bằng ?id=…#eqN)
  function dropId() {
    try {
      if (!param('id')) return;
      var sp = new g.URLSearchParams(g.location.search), s;
      sp.delete('id'); s = sp.toString();
      g.history.replaceState(null, '', g.location.pathname + (s ? '?' + s : ''));
    } catch (e) { /* mở bằng file:// hoặc trình duyệt cũ: bỏ qua */ }
  }
  function isStr(v) { return typeof v === 'string'; }
  function isTrue(v) { return v === true; }
  function partMax(p) { return p.rub.reduce(function (a, r) { return a + r[1]; }, 0); }
  function qMax(q) { return q.parts.reduce(function (a, p) { return a + partMax(p); }, 0); }
  function pts(n) { return CN.fmt(n) + ' đ'; }
  function lastScore(entry) {
    var v = parseFloat(lsGet(SKEY + entry.id));
    return isFinite(v) && v >= 0 && v <= entry.total ? v : null;
  }

  // ---------- Danh sách bộ đề ----------
  function topbar() {
    return UI.topbar('Luyện đề · Tự luận HSG', UI.link('cong-nghe.html', 'Lý thuyết') + UI.link('cong-nghe-de.html', 'Trắc nghiệm') + UI.link('cong-nghe.html#hsg', 'Về kỳ thi') + UI.link('index.html', 'Trang chủ'));
  }
  function setCard(e, n) {
    var sc = lastScore(e);
    return '<div class="card"><div class="no">' + UI.two(n) + '</div><div class="chap">Tự luận · Định hướng ' + esc(CN.TRACKS[e.track].name) + '</div><h3>' + esc(e.title) + '</h3>' +
      '<p>Phạm vi: ' + esc(e.scope || 'nhiều chương') + '.</p><div class="cardfoot"><span>' + e.qs + ' câu · ' + e.total + ' điểm · ' + e.time + ' phút' + (sc !== null ? '<br>Tự chấm gần nhất: <b>' + CN.fmt(sc) + '</b>/' + e.total : '') + '</span>' +
      '<button class="btn" data-act="open" data-id="' + esc(e.id) + '">Làm đề</button></div></div>';
  }
  function home() {
    stopTimer(); cur = null; pendingHash = ''; dropId(); g.scrollTo(0, 0);
    doc.title = 'Luyện đề tự luận HSG Công nghệ';
    var h = topbar(), n = MAN.hsg.length;
    h += '<section class="hero nochem">' + UI.petals() + '<div class="wrap"><div><span class="chip">Công nghệ · Kiểu HSG TP.HCM</span><h1>Đề tự luận<br>HSG</h1>' +
      '<p class="lead">Đề luyện theo hình thức kỳ thi HSG lớp 12 TP.HCM: tự luận, 120 phút, thang 20. Làm trên giấy hoặc gõ nháp ngay trên trang, rồi xem đáp án mẫu và tự chấm theo biểu điểm dạng ô tích.</p>' +
      '<div class="hero-cta"><a class="btn" href="#bode">Chọn bộ đề</a><a class="btn ghost" href="cong-nghe.html#hsg">Thông tin kỳ thi</a></div></div>' +
      '<div class="pixcard"><div class="pixpanel">' + UI.gear() + '</div><div class="pixcap">Tự soạn · không phải đề chính thức</div>' +
      '<div class="stats"><div class="stat"><b>120</b><span>Phút</span></div><div class="stat"><b>20</b><span>Điểm</span></div><div class="stat"><b>' + UI.two(n) + '</b><span>Bộ đề</span></div></div></div></div></section>';
    h += '<section class="cream" id="bode"><div class="wrap"><div class="cn-notice"><b>' + LABEL + '</b> Công nghệ chỉ có trong kỳ HSG lớp 12 TP.HCM từ năm học 2025–2026 và đề chính thức chưa được công bố công khai, nên các bộ đề ở đây bám hình thức đã biết (tự luận, 120 phút) chứ không phải đề thật.</div>' +
      '<h2 class="sec-title">Chọn bộ đề</h2><p class="sec-sub">Mỗi bộ có đáp án mẫu và biểu điểm chi tiết từng ý. Bản nháp và điểm tự chấm được lưu trong trình duyệt của bạn.</p>';
    [['ind', 'Công nghiệp'], ['agr', 'Nông nghiệp']].forEach(function (t) {
      var list = MAN.hsg.filter(function (e) { return e.track === t[0]; });
      h += '<div class="phan"><h3 class="phan-title">Định hướng ' + t[1] + '</h3></div>';
      h += list.length ? '<div class="grid">' + list.map(function (e, i) { return setCard(e, i + 1); }).join('') + '</div>' : '<div class="cn-empty">Sắp ra mắt.</div>';
    });
    app.innerHTML = h + '</div></section>' + UI.footer('<b>Công nghệ</b> · Luyện đề tự luận HSG', 'Đáp án mẫu do người soạn viết, hãy đối chiếu SGK và giáo viên khi cần.');
  }

  // ---------- Làm một bộ đề ----------
  function setHTML(set) {
    var h = '<div class="wrap es-wrap"><div class="cn-notice"><b>' + LABEL + '</b> Tự luận · ' + set.time + ' phút · thang ' + set.total + ' điểm. Làm trên giấy hoặc gõ nháp dưới mỗi ý (lưu tạm trong trình duyệt), rồi bấm "Xem đáp án mẫu" để đối chiếu và tự chấm theo biểu điểm.</div>' +
      '<div class="es-bar"><button class="btn small" data-act="timer" id="timerBtn">Tính giờ ' + set.time + ' phút</button><span class="clock" id="esClock" style="display:none">' + CN.mmss(DURATION) + '</span>' +
      '<button class="btn small dark" data-act="reveal" id="revealBtn">Xem đáp án mẫu &amp; chấm điểm</button><button class="link" data-act="reset" style="color:var(--burg-700)">Làm lại từ đầu</button></div><div id="esMsg"></div>' +
      '<main id="hsg-root" class="es-root">';
    set.qs.forEach(function (q, qi) {
      h += '<article class="q es" id="eq' + q.no + '"><div class="qhead"><span class="qnum">Câu ' + q.no + '</span><span class="es-scope">' + esc(q.scope) + '</span><span class="es-pts">' + pts(qMax(q)) + '</span></div><div class="qtext">' + q.text + '</div>';
      q.parts.forEach(function (p, pi) {
        var key = qi + '.' + pi;
        h += '<div class="es-part"><div class="es-pt"><b>' + esc(p.k) + ')</b> ' + p.text + ' <span class="es-pts">(' + pts(partMax(p)) + ')</span></div>' +
          '<textarea class="es-draft" data-key="' + key + '" rows="3" placeholder="Gõ nháp (không bắt buộc)…" aria-label="Nháp câu ' + q.no + ' ý ' + esc(p.k) + '"></textarea>' +
          '<div class="es-key"><div class="explain"><b>Đáp án mẫu</b><div>' + p.ans + '</div></div><div class="rub"><b class="rub-h">Biểu điểm · tích mục bạn đạt</b>';
        p.rub.forEach(function (r, ri) { h += '<label class="rub-i"><input type="checkbox" data-k="' + key + '.' + ri + '"><span>' + esc(r[0]) + '</span><i>' + CN.fmt(r[1]) + ' đ</i></label>'; });
        h += '<div class="rub-sum" data-sum="' + key + '"></div></div></div></div>';
      });
      h += '<div class="es-qsum es-key" data-qsum="' + qi + '"></div></article>';
    });
    return h + '</main></div><div class="es-score" id="esScore"><span>Tổng điểm tự chấm</span><b id="esTotal">0</b><small>/ ' + set.total + '</small></div>';
  }
  function refreshScore() {
    var r = CN.hsgScore(cur, ticks);
    cur.qs.forEach(function (q, qi) {
      q.parts.forEach(function (p, pi) {
        var s = 0; p.rub.forEach(function (x, ri) { if (ticks[qi + '.' + pi + '.' + ri] === true) s += x[1]; });
        var el = $('[data-sum="' + qi + '.' + pi + '"]'); if (el) el.textContent = 'Ý này: ' + CN.fmt(s) + '/' + CN.fmt(partMax(p)) + ' điểm';
      });
      var qs = $('[data-qsum="' + qi + '"]'); if (qs) qs.innerHTML = '<b>Câu ' + q.no + ':</b> ' + CN.fmt(r.perQ[qi]) + '/' + CN.fmt(qMax(q)) + ' điểm';
    });
    var t = $('#esTotal'); if (t) t.textContent = CN.fmt(r.total);
    return r.total;
  }
  function show(set) {
    cur = set; g.scrollTo(0, 0); stopTimer();
    DURATION = CN.durationFrom(g.location.search, set.time * 60);
    drafts = CN.parseMap(lsGet(DKEY + set.id), isStr); ticks = CN.parseMap(lsGet(RKEY + set.id), isTrue);
    doc.title = set.title + ' · Tự luận HSG Công nghệ';
    app.innerHTML = UI.topbar('Tự luận HSG · ' + set.title, '<button class="link" data-act="home" style="color:#fff">Thoát</button>', true) + setHTML(set) + UI.footer('<b>Công nghệ</b> · ' + esc(set.title), LABEL);
    Array.prototype.forEach.call(doc.querySelectorAll('.es-draft'), function (t) { t.value = drafts[t.getAttribute('data-key')] || ''; });
    Array.prototype.forEach.call(doc.querySelectorAll('.rub-i input'), function (c) { c.checked = ticks[c.getAttribute('data-k')] === true; });
    refreshScore();
    if (pendingHash) {   // liên kết sâu tới một câu (#eqN) từ trang tìm kiếm
      var el = doc.getElementById(pendingHash.slice(1)); pendingHash = '';
      if (el) el.scrollIntoView();
    }
  }
  function open(id) {
    var e = MAN.hsg.filter(function (x) { return x.id === id; })[0];
    if (!e) return;
    if (CN.hsgSets[id]) return show(CN.hsgSets[id]);
    app.innerHTML = topbar() + '<div class="wrap"><p class="cn-loading">Đang tải đề…</p></div>';
    var s = doc.createElement('script'); s.src = e.file;
    s.onload = function () { if (CN.hsgSets[id]) show(CN.hsgSets[id]); else fail(); };
    s.onerror = fail;
    doc.body.appendChild(s);
  }
  function fail() {
    app.innerHTML = topbar() + '<div class="wrap"><div class="cn-missing"><h2>Không nạp được bộ đề</h2><p>Hãy kiểm tra mạng rồi thử lại.</p><button class="btn" data-act="home">Về danh sách</button></div></div>';
  }

  // ---------- Đồng hồ tùy chọn ----------
  function stopTimer() { if (timer) { g.clearInterval(timer); timer = null; } }
  function tick() {
    left--;
    var c = $('#esClock'); if (c) { c.textContent = CN.mmss(left); c.classList.toggle('warn', left <= 300); }
    if (left <= 0) {
      stopTimer();
      var m = $('#esMsg'); if (m) m.innerHTML = '<div class="cn-notice warn"><b>Hết giờ.</b> Hãy dừng viết và chuyển sang đối chiếu đáp án mẫu.</div>';
      var b = $('#timerBtn'); if (b) b.textContent = 'Tính giờ lại';
    }
  }
  function toggleTimer() {
    var b = $('#timerBtn'), c = $('#esClock'), m = $('#esMsg');
    if (timer) { stopTimer(); if (c) c.style.display = 'none'; if (b) b.textContent = 'Tính giờ ' + cur.time + ' phút'; return; }
    left = DURATION; if (m) m.innerHTML = '';
    if (c) { c.style.display = ''; c.textContent = CN.mmss(left); c.classList.remove('warn'); }
    if (b) b.textContent = 'Dừng tính giờ';
    timer = g.setInterval(tick, 1000);
  }

  // ---------- Sự kiện ----------
  doc.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]'); if (!t) return;
    var act = t.getAttribute('data-act');
    if (act === 'open') open(t.getAttribute('data-id'));
    else if (act === 'home') home();
    else if (act === 'timer' && cur) toggleTimer();
    else if (act === 'reveal' && cur) {
      var root = $('#hsg-root'), on = root.classList.toggle('rv');
      $('#esScore').classList.toggle('on', on);
      t.innerHTML = on ? 'Ẩn đáp án mẫu' : 'Xem đáp án mẫu &amp; chấm điểm';
    } else if (act === 'reset' && cur) {
      if (g.confirm('Xóa bản nháp và điểm tự chấm của bộ đề này?')) { lsDel(DKEY + cur.id); lsDel(RKEY + cur.id); lsDel(SKEY + cur.id); show(cur); }
    }
  });
  doc.addEventListener('input', function (e) {
    var t = e.target;
    if (!cur) return;
    if (t.classList && t.classList.contains('es-draft')) {
      var v = t.value;
      if (v) drafts[t.getAttribute('data-key')] = v; else delete drafts[t.getAttribute('data-key')];
      lsSet(DKEY + cur.id, JSON.stringify(drafts));
    }
  });
  doc.addEventListener('change', function (e) {
    var t = e.target;
    if (!cur || !t.matches || !t.matches('.rub-i input')) return;
    if (t.checked) ticks[t.getAttribute('data-k')] = true; else delete ticks[t.getAttribute('data-k')];
    lsSet(RKEY + cur.id, JSON.stringify(ticks));
    lsSet(SKEY + cur.id, String(refreshScore()));
  });

  var want = param('id');
  if (want && MAN.hsg.some(function (x) { return x.id === want; })) { pendingHash = g.location.hash; open(want); } else home();
})(window);
