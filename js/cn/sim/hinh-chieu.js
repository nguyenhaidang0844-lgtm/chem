/* Mô phỏng: hình chiếu vuông góc (phương pháp góc thứ nhất) của vật thể ghép khối, kèm câu đố chọn hình chiếu cạnh.
   Hình chiếu, nét khuất, hình trục đo đều tính từ khối trong cn-sim-core.js. */
(function (g) {
  'use strict';
  var S = g.CNSimCore, UI = g.CNSim;
  var U = 30, FILL = { top: '#ffe6ee', front: '#ffc2d6', left: '#ff8fb3' };
  var NAMES = { front: 'Hình chiếu đứng', top: 'Hình chiếu bằng', left: 'Hình chiếu cạnh' };
  function f(x) { return Math.round(x * 100) / 100; }

  // Hình trục đo; arrows: vẽ thêm ba hướng chiếu, hl: hướng đang chọn
  function isoSVG(solid, arrows, hl) {
    var d = S.isoDrawing(solid), pts = [], h = '';
    d.faces.forEach(function (face) {
      h += '<polygon points="' + face.pts.map(function (p) { return f(p[0] * U) + ',' + f(p[1] * U); }).join(' ') + '" fill="' + FILL[face.kind] + '"/>';
      face.edges.forEach(function (e) { h += '<line x1="' + f(e[0] * U) + '" y1="' + f(e[1] * U) + '" x2="' + f(e[2] * U) + '" y2="' + f(e[3] * U) + '" stroke="#2a0a14" stroke-width="2" stroke-linecap="round"/>'; });
      face.pts.forEach(function (p) { pts.push([p[0] * U, p[1] * U]); });
    });
    if (arrows) {
      var W = solid.size[0], H = solid.size[1], D = solid.size[2];
      // điểm giữa mặt hộp bao và hướng đi ra ngoài (đã chiếu lên màn hình)
      [['front', [W / 2, H / 2, D], [0.866, 0.5], 'Từ trước'], ['top', [W / 2, H, D / 2], [0, -1], 'Từ trên'], ['left', [0, H / 2, D / 2], [-0.866, 0.5], 'Từ trái']].forEach(function (a) {
        var p = a[1], c = [(p[0] + p[2]) * 0.866, (p[2] - p[0]) / 2 - p[1]], dir = a[2];
        var s = [(c[0] + dir[0] * 2.4) * U, (c[1] + dir[1] * 2.4) * U], e = [(c[0] + dir[0] * 1.1) * U, (c[1] + dir[1] * 1.1) * U];
        var on = hl === a[0], col = on ? '#c8301a' : '#9b1c40', ang = Math.atan2(e[1] - s[1], e[0] - s[0]);
        var head = [e, [e[0] - 10 * Math.cos(ang - 0.45), e[1] - 10 * Math.sin(ang - 0.45)], [e[0] - 10 * Math.cos(ang + 0.45), e[1] - 10 * Math.sin(ang + 0.45)]];
        var tx = s[0] + dir[0] * 8, ty = s[1] + (dir[1] < 0 ? -6 : 16), anchor = dir[0] < 0 ? 'middle' : (dir[0] > 0 ? 'middle' : 'middle');
        h += '<g class="hc-arrow' + (on ? ' on' : '') + '" data-v="' + a[0] + '"><line x1="' + f(s[0]) + '" y1="' + f(s[1]) + '" x2="' + f(e[0]) + '" y2="' + f(e[1]) + '" stroke="' + col + '" stroke-width="' + (on ? 4 : 2.5) + '"/>' +
          '<polygon points="' + head.map(function (q) { return f(q[0]) + ',' + f(q[1]); }).join(' ') + '" fill="' + col + '"/>' +
          '<text x="' + f(tx) + '" y="' + f(ty) + '" font-size="13" font-weight="800" fill="' + col + '" text-anchor="' + anchor + '">' + a[3] + '</text></g>';
        pts.push(s, [tx - 32, ty - 13], [tx + 32, ty + 4]);
      });
    }
    var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs) - 6, y0 = Math.min.apply(null, ys) - 6, w = Math.max.apply(null, xs) - x0 + 6, ht = Math.max.apply(null, ys) - y0 + 6;
    return '<svg class="hc-iso" viewBox="' + [f(x0), f(y0), f(w), f(ht)].join(' ') + '" style="max-width:' + Math.round(w * 1.1) + 'px" role="img" aria-label="Hình trục đo của ' + solid.name + '">' + h + '</svg>';
  }
  // Một hình chiếu đặt tại (ox, oy); showHidden: có vẽ nét khuất
  function viewG(v, ox, oy, showHidden, grid) {
    var h = '', i;
    if (grid) {
      for (i = 0; i <= v.w; i++) h += '<line x1="' + (ox + i * U) + '" y1="' + oy + '" x2="' + (ox + i * U) + '" y2="' + (oy + v.h * U) + '" stroke="#ffe6ee" stroke-width="1"/>';
      for (i = 0; i <= v.h; i++) h += '<line x1="' + ox + '" y1="' + (oy + i * U) + '" x2="' + (ox + v.w * U) + '" y2="' + (oy + i * U) + '" stroke="#ffe6ee" stroke-width="1"/>';
    }
    v.lines.forEach(function (l) {
      if (l.hidden && !showHidden) return;
      h += '<line x1="' + (ox + l.x1 * U) + '" y1="' + (oy + l.y1 * U) + '" x2="' + (ox + l.x2 * U) + '" y2="' + (oy + l.y2 * U) + '" ' +
        (l.hidden ? 'stroke="#9b1c40" stroke-width="1.8" stroke-dasharray="6 4"' : 'stroke="#2a0a14" stroke-width="2.8" stroke-linecap="square"') + '/>';
    });
    return h;
  }
  // Bản vẽ ba hình chiếu: đứng trên trái, cạnh bên phải, bằng bên dưới; parts: hình nào được vẽ
  function sheet(solid, showHidden, hl, parts) {
    var F = S.projection(solid, 'front'), T = S.projection(solid, 'top'), L = S.projection(solid, 'left');
    var pad = 14, gap = 34, lab = 20, ox = pad, oy = pad, rx = pad + F.w * U + gap, by = pad + F.h * U + lab + gap;
    var w = rx + Math.max(L.w * U, 118) + pad, ht = by + T.h * U + lab + 6, h = '';
    [['front', F, ox, oy], ['left', L, rx, oy], ['top', T, ox, by]].forEach(function (p) {
      var key = p[0], v = p[1], x = p[2], y = p[3], on = hl === key;
      if (parts && parts.indexOf(key) < 0) {
        h += '<rect x="' + x + '" y="' + y + '" width="' + (v.w * U) + '" height="' + (v.h * U) + '" fill="#fff3f7" stroke="#9b1c40" stroke-dasharray="4 4"/>' +
          '<text x="' + (x + v.w * U / 2) + '" y="' + (y + v.h * U / 2 + 9) + '" font-size="26" font-weight="900" fill="#9b1c40" text-anchor="middle">?</text>';
      } else {
        h += '<g class="hc-view" data-v="' + key + '"><rect x="' + (x - 6) + '" y="' + (y - 6) + '" width="' + (v.w * U + 12) + '" height="' + (v.h * U + 12) + '" fill="' + (on ? '#fff0c9' : 'transparent') + '"/>' + viewG(v, x, y, showHidden, true) + '</g>';
      }
      h += '<text x="' + x + '" y="' + (y + v.h * U + lab - 2) + '" font-size="11" font-weight="800" fill="' + (on ? '#c8301a' : '#6d4a57') + '">' + NAMES[key] + '</text>';
    });
    return '<svg class="hc-sheet" viewBox="0 0 ' + w + ' ' + ht + '" style="max-width:' + Math.round(w * 1.15) + 'px" role="img" aria-label="Ba hình chiếu của ' + solid.name + ' theo góc chiếu thứ nhất">' + h + '</svg>';
  }
  function optionSVG(v) {
    return '<svg viewBox="-6 -6 ' + (v.w * U + 12) + ' ' + (v.h * U + 12) + '" style="max-width:' + (v.w * U + 12) + 'px" aria-hidden="true">' + viewG(v, 0, 0, true, false) + '</svg>';
  }

  UI.register('hinh-chieu', function (root) {
    var cur = S.SOLIDS[0], hidden = true, hl = 'front';
    root.innerHTML = '<div class="hc-pick"></div><label class="hc-check"><input type="checkbox" class="hc-hidden" checked> Hiện nét khuất (nét đứt)</label>' +
      '<div class="hc-grid"><div class="stage hc-a"></div><div class="stage hc-b"></div></div><div class="hc-dir"></div><p class="capt hc-capt" aria-live="polite"></p><div class="sim-quiz hc-quiz"></div>';
    var q = function (s) { return root.querySelector(s); };
    var CAPT = { front: 'Hình chiếu đứng: nhìn từ trước vào, cho biết chiều dài và chiều cao. Đặt ở trên, bên trái.', top: 'Hình chiếu bằng: nhìn từ trên xuống, cho biết chiều dài và chiều rộng. Đặt ngay dưới hình chiếu đứng, mặt trước của vật thể nằm ở phía dưới.', left: 'Hình chiếu cạnh: nhìn từ trái sang, cho biết chiều rộng và chiều cao. Đặt bên phải hình chiếu đứng, mặt trước của vật thể nằm ở phía bên phải.' };
    function draw() {
      q('.hc-a').innerHTML = isoSVG(cur, true, hl);
      q('.hc-b').innerHTML = sheet(cur, hidden, hl);
      q('.hc-capt').textContent = CAPT[hl];
    }
    UI.picks(q('.hc-pick'), S.SOLIDS.map(function (s) { return { id: s.id, label: s.name }; }), cur.id, function (id) { cur = S.SOLIDS.filter(function (s) { return s.id === id; })[0]; draw(); });
    var mark = UI.picks(q('.hc-dir'), [{ id: 'front', label: 'Hướng chiếu đứng' }, { id: 'top', label: 'Hướng chiếu bằng' }, { id: 'left', label: 'Hướng chiếu cạnh' }], hl, function (id) { hl = id; draw(); });
    q('.hc-hidden').addEventListener('change', function (e) { hidden = e.target.checked; draw(); });
    q('.hc-grid').addEventListener('click', function (e) { var v = e.target.closest('[data-v]'); if (v) { hl = v.getAttribute('data-v'); mark(hl); draw(); } });
    draw();
    UI.quiz(q('.hc-quiz'), 'Đố: hình chiếu cạnh nào đúng?', function () {
      var z = S.sideQuiz(UI.newSeed());
      return { head: '<div class="hc-grid"><div class="stage">' + isoSVG(z.solid, true, 'left') + '</div><div class="stage">' + sheet(z.solid, true, null, ['front', 'top']) + '</div></div>',
        options: z.options.map(optionSVG), answer: z.answer,
        why: 'Nhìn vật thể từ bên trái: mặt trước nằm bên phải hình; cạnh nhìn thấy vẽ nét liền đậm, cạnh bị che vẽ nét đứt. Phương án đúng là <b>' + 'ABCD'.charAt(z.answer) + '</b>.' };
    }, 'hc-opts');
  });
})(window);
