/* Trang tìm kiếm toàn mục Công nghệ: cong-nghe-tim.html?q=...
   Nạp mọi file chương và đề HSG bằng thẻ <script> (chạy được cả khi mở file://), rồi tìm bằng cn-search-core.js.
   Không gửi dữ liệu đi đâu: mọi thứ tìm ngay trong trình duyệt. */
(function (g) {
  'use strict';
  var doc = g.document, CN = g.CN, UI = g.CNUI, F = g.CNSearch, S = g.CNSimCore, BOOKS = g.CN_BOOKS || [], MAN = g.CN_MANIFEST || { chapters: {}, hsg: [] };
  var app = doc.getElementById('app');
  var TYPES = [['all', 'Tất cả'], ['bai', 'Lí thuyết'], ['hsg', 'Đề HSG'], ['sim', 'Mô phỏng']];
  var TRACKS = [['all', 'Cả hai định hướng'], ['ind', 'Công nghiệp'], ['agr', 'Nông nghiệp']];
  var TAG = { bai: 'Lí thuyết', hsg: 'Đề HSG', sim: 'Mô phỏng' };
  var EXAMPLES = ['hình chiếu vuông góc', 'động cơ 4 kì', 'vạch màu điện trở', 'cổng logic', 'bón phân', 'nuôi tôm', 'chuồng nuôi', 'FCR'];
  var LIMIT = 50;
  var parts = [], sims = [], jobs = [], done = 0, failed = 0, state = { q: '', type: 'all', track: 'all' }, timer = 0, list = [];

  function $(s) { return doc.querySelector(s); }
  function esc(s) { return CN.esc(s); }
  function param(k) {
    var m = new RegExp('[?&]' + k + '=([^&#]*)').exec(g.location.search);
    try { return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : ''; } catch (e) { return ''; }
  }
  function bookOf(id) { return BOOKS.filter(function (b) { return b.id === id; })[0]; }
  function all() { return list; }
  function rebuild() { list = [].concat.apply([], parts.filter(Boolean)).concat(sims); }

  // ---------- Nạp dữ liệu ----------
  function plan() {
    Object.keys(MAN.chapters).forEach(function (k) {
      jobs.push({ file: MAN.chapters[k].file, take: function () { var d = CN.chapters[k], b = d && bookOf(d.book); return b ? F.chapterDocs(d, b) : null; } });
    });
    MAN.hsg.forEach(function (e) {
      jobs.push({ file: e.file, take: function () { var d = CN.hsgSets[e.id]; return d ? F.hsgDocs(d) : null; } });
    });
  }
  function finish(i, got) {
    done++;
    if (got) parts[i] = got; else failed++;
    rebuild(); status(); schedule(done === jobs.length ? 0 : 80);
  }
  function load() {
    sims = F.simDocs(S.SIMS, BOOKS); rebuild();
    jobs.forEach(function (j, i) {
      var s = doc.createElement('script'); s.src = j.file;
      s.onload = function () { finish(i, j.take()); };
      s.onerror = function () { finish(i, null); };
      doc.body.appendChild(s);
    });
  }

  // ---------- Giao diện ----------
  function shell() {
    var h = UI.topbar('Tìm kiếm', UI.link('cong-nghe.html#on', 'Mục lục') + UI.link('cong-nghe.html#full-de', 'Luyện đề') + UI.link('cong-nghe-mo-phong.html', 'Mô phỏng') + UI.link('index.html', 'Trang chủ'));
    h += '<section class="cream cn-find"><div class="wrap"><h1 class="sec-title">Tìm trong Công nghệ</h1>' +
      '<p class="sec-sub" id="cn-lead">Gõ từ khóa, có dấu hay không dấu đều được.</p>' +
      '<form class="cn-find-form" role="search" id="cn-form"><input type="search" id="cn-q" name="q" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ví dụ: động cơ 4 kì, vạch màu điện trở, bón phân…" aria-label="Từ khóa tìm kiếm"><button class="btn" type="submit">Tìm</button></form>' +
      '<div class="cn-chips" id="cn-chips"></div><div class="cn-filters"><div class="picks" id="cn-type" role="group" aria-label="Loại nội dung"></div><div class="picks" id="cn-track" role="group" aria-label="Định hướng"></div></div>' +
      '<p class="cn-stat" id="cn-stat" aria-live="polite"></p><ol class="cn-hits" id="cn-hits"></ol></div></section>';
    app.innerHTML = h + UI.footer('<b>Công nghệ</b> · Tìm kiếm toàn mục', 'Tìm ngay trong trình duyệt, không gửi từ khóa đi đâu.');
    doc.title = 'Tìm kiếm · Công nghệ';
  }
  function chips() {
    $('#cn-chips').innerHTML = '<span>Thử:</span>' + EXAMPLES.map(function (e) { return '<button type="button" data-q="' + esc(e) + '">' + esc(e) + '</button>'; }).join('');
  }
  function pickHTML(group, items, cur, counts) {
    return items.map(function (t) {
      var c = counts && counts[t[0]] !== undefined ? ' <small>' + counts[t[0]] + '</small>' : '';
      return '<button type="button" class="pick" data-f="' + group + '" data-v="' + t[0] + '" aria-pressed="' + (t[0] === cur) + '">' + esc(t[1]) + c + '</button>';
    }).join('');
  }
  function status() {
    var n = { bai: 0, hsg: 0, sim: 0 };
    list.forEach(function (d) { n[d.type]++; });
    var lead = $('#cn-lead');
    if (done < jobs.length) lead.textContent = 'Đang nạp dữ liệu (' + done + '/' + jobs.length + ')…';
    else lead.textContent = 'Tìm trong ' + n.bai + ' bài lí thuyết, ' + n.hsg + ' câu đề HSG và ' + n.sim + ' mô phỏng. Gõ có dấu hay không dấu đều được.';
    if (failed) lead.textContent += ' Có ' + failed + ' tệp không nạp được nên kết quả có thể thiếu; hãy tải lại trang.';
  }
  function hitHTML(h) {
    var d = h.doc, meta = [TAG[d.type]];
    if (d.grade) meta.push('Lớp ' + d.grade);
    if (CN.TRACKS[d.track]) meta.push(CN.TRACKS[d.track].name);
    return '<li class="cn-hit t-' + d.type + '"><a href="' + esc(d.href) + '"><span class="cn-hit-meta">' + meta.map(function (m) { return '<i>' + esc(m) + '</i>'; }).join('') + '</span>' +
      '<b class="cn-hit-title">' + h.title + '</b><span class="cn-hit-crumb">' + esc(d.crumb) + '</span><span class="cn-hit-snip">' + h.snippet + '</span></a></li>';
  }
  function run() {
    timer = 0;
    var q = state.q, stat = $('#cn-stat'), box = $('#cn-hits');
    if (!F.parse(q).length) {
      box.innerHTML = ''; stat.textContent = ''; $('#cn-type').innerHTML = pickHTML('type', TYPES, state.type); $('#cn-track').innerHTML = pickHTML('track', TRACKS, state.track);
      return;
    }
    var counts = {}, r = null;
    TYPES.forEach(function (t) {
      var x = F.search(all(), q, { type: t[0], track: state.track, limit: t[0] === state.type ? LIMIT : 1 });
      counts[t[0]] = x.total; if (t[0] === state.type) r = x;
    });
    $('#cn-type').innerHTML = pickHTML('type', TYPES, state.type, counts);
    $('#cn-track').innerHTML = pickHTML('track', TRACKS, state.track);
    box.innerHTML = r.results.map(hitHTML).join('');
    var wait = done < jobs.length ? ' Đang nạp dữ liệu, kết quả có thể chưa đủ.' : '';
    if (!r.total) {
      stat.innerHTML = 'Không thấy kết quả cho <b>' + esc(q.trim()) + '</b>. Thử bỏ bớt từ khóa, gõ không dấu, hoặc đổi bộ lọc.' + wait;
    } else {
      stat.innerHTML = '<b>' + r.total + '</b> kết quả' + (r.total > LIMIT ? ', hiện ' + LIMIT + ' kết quả đầu (thêm từ khóa để thu hẹp)' : '') + '.' + wait;
    }
  }
  function schedule(ms) { if (timer) g.clearTimeout(timer); timer = g.setTimeout(run, ms); }
  function syncURL() {
    try {
      var sp = new g.URLSearchParams(g.location.search);
      if (state.q.trim()) sp.set('q', state.q.trim()); else sp.delete('q');
      var s = sp.toString();
      g.history.replaceState(null, '', g.location.pathname + (s ? '?' + s : '') + g.location.hash);
    } catch (e) { /* mở bằng file:// hoặc trình duyệt cũ: bỏ qua */ }
  }
  function ask(q, now) {
    var inp = $('#cn-q'); state.q = q; if (inp.value !== q) inp.value = q;
    syncURL(); schedule(now ? 0 : 140);
  }

  function wire() {
    var inp = $('#cn-q');
    inp.addEventListener('input', function () { ask(inp.value, false); });
    $('#cn-form').addEventListener('submit', function (e) { e.preventDefault(); ask(inp.value, true); inp.blur(); });
    app.addEventListener('click', function (e) {
      var c = e.target.closest('[data-q]'), f = e.target.closest('[data-f]');
      if (c) { ask(c.getAttribute('data-q'), true); inp.focus(); }
      else if (f) { state[f.getAttribute('data-f')] = f.getAttribute('data-v'); schedule(0); }
    });
  }

  shell(); chips(); plan(); wire();
  state.q = param('q'); $('#cn-q').value = state.q;
  $('#cn-type').innerHTML = pickHTML('type', TYPES, state.type); $('#cn-track').innerHTML = pickHTML('track', TRACKS, state.track);
  if (!('ontouchstart' in g)) $('#cn-q').focus();
  status(); load(); run();
})(window);
