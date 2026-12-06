/* Mô phỏng: đọc vạch màu điện trở (4 hoặc 5 vạch) và câu đố đọc nhanh. Bảng màu ở cn-sim-core.js. */
(function (g) {
  'use strict';
  var S = g.CNSimCore, UI = g.CNSim;
  var X = { 4: [96, 136, 176, 250], 5: [92, 124, 156, 188, 250] };
  var ROLE = { digit: 'chữ số', mult: 'hệ số nhân', tol: 'sai số' };

  function svg(bands) {
    var n = bands.length, marks = '', nums = '';
    bands.forEach(function (id, i) {
      var c = S.color(id), x = X[n][i];
      if (c.hex) marks += '<rect x="' + x + '" y="27" width="15" height="46" fill="' + c.hex + '" stroke="#2a0a14" stroke-width="1"/>';
      nums += '<text x="' + (x + 7.5) + '" y="94">' + (i + 1) + '</text>';
    });
    return '<svg viewBox="0 0 360 104" role="img" aria-label="Điện trở ' + n + ' vạch: ' + bands.map(function (id) { return S.color(id).name; }).join(', ') + '">' +
      '<path d="M12 50 H70 M290 50 H348" stroke="#2a0a14" stroke-width="3" fill="none"/>' +
      '<rect x="70" y="26" width="220" height="48" rx="14" fill="#f3d9b1" stroke="#2a0a14" stroke-width="2.5"/>' + marks +
      '<g font-size="12" font-weight="800" fill="#9b1c40" text-anchor="middle">' + nums + '</g></svg>';
  }
  function describe(bands) {
    var n = bands.length, v = S.readResistor(bands), ds = bands.slice(0, n - 2).map(function (id) { return S.color(id).digit; }).join('');
    var m = S.color(bands[n - 2]).mult;
    return { v: v, how: ds + ' × ' + UI.fmtN(m, 2) };
  }

  UI.register('dien-tro', function (root) {
    var n = 4, bands = ['vang', 'tim', 'do', 'kim'];
    root.innerHTML = '<div class="rs-n"></div><div class="stage rs-stage"></div><div class="rs-bands"></div><div class="out rs-out" aria-live="polite"></div><div class="sim-quiz rs-quiz"></div>';
    var stage = root.querySelector('.rs-stage'), box = root.querySelector('.rs-bands'), out = root.querySelector('.rs-out');
    UI.picks(root.querySelector('.rs-n'), [{ id: '4', label: '4 vạch' }, { id: '5', label: '5 vạch' }], '4', function (id) {
      n = +id; bands = n === 4 ? ['vang', 'tim', 'do', 'kim'] : ['nau', 'den', 'den', 'nau', 'nau']; controls(); draw();
    });
    function controls() {
      box.innerHTML = bands.map(function (cur, i) {
        return '<label class="ctl"><span>Vạch ' + (i + 1) + ' · ' + ROLE[S.bandRole(n, i)] + '</span><span class="rs-sel"><i class="sw" data-i="' + i + '"></i><select data-i="' + i + '">' +
          S.bandChoices(n, i).map(function (id) { return '<option value="' + id + '"' + (id === cur ? ' selected' : '') + '>' + S.color(id).name + '</option>'; }).join('') + '</select></span></label>';
      }).join('');
    }
    function draw() {
      stage.innerHTML = svg(bands);
      bands.forEach(function (id, i) { var c = S.color(id), sw = box.querySelector('.sw[data-i="' + i + '"]'); if (sw) { sw.style.background = c.hex || '#fff'; sw.classList.toggle('none', !c.hex); } });
      var d = describe(bands), v = d.v;
      out.innerHTML = '<div class="big-f">' + S.resistorLabel(v.ohms, v.tol) + '</div><div class="facts"><div class="fact"><b>' + d.how + ' Ω</b><span>Chữ số × hệ số nhân</span></div>' +
        '<div class="fact"><b>' + S.fmtOhm(v.min) + ' – ' + S.fmtOhm(v.max) + '</b><span>Khoảng trị số thật</span></div></div>' +
        '<p class="note">Giá trị đo được nằm trong khoảng trên thì điện trở còn đạt.</p>';
    }
    box.addEventListener('change', function (e) {
      var s = e.target.closest('select'); if (!s) return;
      bands[+s.getAttribute('data-i')] = s.value; draw();
    });
    controls(); draw();
    UI.quiz(root.querySelector('.rs-quiz'), 'Đố đọc nhanh', function () {
      var q = S.resistorQuiz(UI.newSeed()), d = describe(q.bands);
      return { head: '<div class="stage">' + svg(q.bands) + '</div><p>Trị số của điện trở này (vạch đọc từ trái sang) là</p>', options: q.options, answer: q.answer,
        why: q.bands.map(function (id) { return S.color(id).name.toLowerCase(); }).join(' – ') + ': ' + d.how + ' Ω = <b>' + S.resistorLabel(d.v.ohms, d.v.tol) + '</b>.' };
    });
  });
})(window);
