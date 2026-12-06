/* Mô phỏng: cổng logic cơ bản. Hàm logic và bảng chân lí ở cn-sim-core.js (bài 21, Công nghệ 12 Điện – điện tử). */
(function (g) {
  'use strict';
  var S = g.CNSimCore, UI = g.CNSim;
  var HI = '#c8301a', LO = '#9d8a92';
  var BODY = {
    not: { d: 'M105 40 L170 70 L105 100 Z', bubble: 176, out: 182 },
    and: { d: 'M100 30 H140 A40 40 0 0 1 140 110 H100 Z', out: 180 },
    or: { d: 'M95 30 Q150 30 188 70 Q150 110 95 110 Q120 70 95 30 Z', out: 188 },
    nand: { d: 'M100 30 H140 A40 40 0 0 1 140 110 H100 Z', bubble: 186, out: 192 },
    nor: { d: 'M95 30 Q150 30 188 70 Q150 110 95 110 Q120 70 95 30 Z', bubble: 194, out: 200 },
    xor: { d: 'M103 30 Q158 30 196 70 Q158 110 103 110 Q128 70 103 30 Z', extra: 'M89 30 Q114 70 89 110', out: 196 }
  };
  function wire(d, v) { return '<path d="' + d + '" fill="none" stroke="' + (v ? HI : LO) + '" stroke-width="' + (v ? 4.5 : 3) + '"/>'; }
  function lab(x, y, t, v) { return '<text x="' + x + '" y="' + y + '" font-size="14" font-weight="800" fill="' + (v ? HI : '#2a0a14') + '">' + t + '</text>'; }
  function svg(G, x1, x2, y) {
    var b = BODY[G.id], one = G.inputs === 1;
    var h = '<svg viewBox="0 0 320 140" role="img" aria-label="Cổng ' + G.name + ', lối ra bằng ' + y + '">';
    h += one ? wire('M40 70 H112', x1) + lab(6, 75, 'x = ' + x1, x1).replace('font-size="14"', 'font-size="13"') : wire('M44 46 H118', x1) + wire('M44 94 H118', x2) + lab(4, 51, 'x₁=' + x1, x1) + lab(4, 99, 'x₂=' + x2, x2);
    h += wire('M' + b.out + ' 70 H242', y) + (b.extra ? '<path d="' + b.extra + '" fill="none" stroke="#2a0a14" stroke-width="2.5"/>' : '') +
      '<path d="' + b.d + '" fill="#ffe6ee" stroke="#2a0a14" stroke-width="2.5"/>' + (b.bubble ? '<circle cx="' + b.bubble + '" cy="70" r="6" fill="#fff" stroke="#2a0a14" stroke-width="2.5"/>' : '') +
      '<circle cx="262" cy="70" r="20" fill="' + (y ? '#ffd166' : '#fff') + '" stroke="#2a0a14" stroke-width="2.5"/>' + (y ? '<path d="M262 40 V30 M285 47 L293 39 M292 70 H302 M285 93 L293 101 M262 100 V110" stroke="#c9a227" stroke-width="3"/>' : '') +
      lab(248, 134, 'y = ' + y, y) + '<text x="140" y="134" font-size="13" font-weight="900" fill="#9b1c40" text-anchor="middle">' + G.name + '</text></svg>';
    return h;
  }

  UI.register('cong-logic', function (root) {
    var id = 'and', x = [0, 0];
    root.innerHTML = '<div class="lg-pick"></div><div class="stage lg-stage"></div><div class="lg-in"></div><div class="out lg-out" aria-live="polite"></div><div class="tbl narrow lg-wrap"><table class="mini-matrix lg-tb"></table></div>';
    var q = function (s) { return root.querySelector(s); };
    function G() { return S.GATES.filter(function (z) { return z.id === id; })[0]; }
    function draw() {
      var gt = G(), one = gt.inputs === 1, y = S.gate(id, x[0], x[1]);
      q('.lg-stage').innerHTML = svg(gt, x[0], x[1], y);
      q('.lg-in').innerHTML = (one ? [0] : [0, 1]).map(function (i) {
        return '<button type="button" class="pick" data-i="' + i + '" aria-pressed="' + (x[i] === 1) + '">Lối vào ' + (one ? 'x' : 'x' + (i === 0 ? '₁' : '₂')) + ' = ' + x[i] + '</button>';
      }).join('');
      q('.lg-out').innerHTML = '<div class="big-f">' + gt.name + ' (' + gt.vi + '): y = ' + y + '</div><p><b>' + gt.expr + '</b>. ' + gt.rule + '</p>';
      q('.lg-tb').innerHTML = '<thead><tr>' + (one ? '<th>x</th>' : '<th>x₁</th><th>x₂</th>') + '<th>y</th></tr></thead><tbody>' + S.truthTable(id).map(function (r) {
        var on = r[0] === x[0] && (one || r[1] === x[1]) ? ' class="on"' : '';
        return '<tr>' + r.map(function (v) { return '<td' + on + '>' + v + '</td>'; }).join('') + '</tr>';
      }).join('') + '</tbody>';
    }
    UI.picks(q('.lg-pick'), S.GATES.map(function (z) { return { id: z.id, label: z.name }; }), id, function (v) { id = v; draw(); });
    q('.lg-in').classList.add('picks');
    q('.lg-in').addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (!b) return; var i = +b.getAttribute('data-i'); x[i] = x[i] ? 0 : 1; draw(); });
    draw();
  });
})(window);
