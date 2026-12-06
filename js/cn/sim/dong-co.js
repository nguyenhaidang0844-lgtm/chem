/* Mô phỏng: động cơ đốt trong 4 kì (xăng / Diesel). Vị trí pít tông, xu páp, tia lửa tính ở cn-sim-core.js. */
(function (g) {
  'use strict';
  var doc = g.document, S = g.CNSimCore, UI = g.CNSim;
  var CX = 160, CY = 330, R = 50, L = 175;   // tâm trục khuỷu, bán kính khuỷu, chiều dài thanh truyền
  var SPEED = 150;                           // độ trục khuỷu mỗi giây khi chạy

  function svg() {
    return '<svg viewBox="0 0 320 420" role="img" aria-label="Mô phỏng xi lanh, pít tông, thanh truyền và trục khuỷu">' +
      '<rect class="gas" x="107" y="60" width="106" height="15"/>' +
      // cửa nạp, cửa thải, nắp máy, thành xi lanh
      '<path d="M40 22 H118 V60 M40 48 H96 V60" fill="none" stroke="#2a0a14" stroke-width="3"/>' +
      '<path d="M280 22 H202 V60 M280 48 H224 V60" fill="none" stroke="#2a0a14" stroke-width="3"/>' +
      '<path d="M96 60 H118 M144 60 H176 M202 60 H224 M105 60 V262 M215 60 V262" fill="none" stroke="#2a0a14" stroke-width="4"/>' +
      '<g class="valve in"><path d="M131 8 V60" stroke="#2a0a14" stroke-width="4"/><path d="M116 60 H146 L138 52 H124 Z" fill="#ff8fb3" stroke="#2a0a14" stroke-width="2"/></g>' +
      '<g class="valve ex"><path d="M189 8 V60" stroke="#2a0a14" stroke-width="4"/><path d="M174 60 H204 L196 52 H182 Z" fill="#c4c4cc" stroke="#2a0a14" stroke-width="2"/></g>' +
      '<g class="plug"><rect x="153" y="18" width="14" height="34" fill="#fff" stroke="#2a0a14" stroke-width="2"/><path d="M157 52 V62 M163 52 V59 H157" stroke="#2a0a14" stroke-width="2" fill="none"/></g>' +
      '<g class="injector"><path d="M152 18 H168 V46 L160 60 L152 46 Z" fill="#ffd166" stroke="#2a0a14" stroke-width="2"/></g>' +
      // tia lửa và tia phun nằm gọn trong buồng cháy (y 60 đến 75) để pít tông ở ĐCT không che mất
      '<path class="spark" d="M160 61 L163 66 L173 64 L167 69 L172 75 L160 71 L148 75 L153 69 L147 64 L157 66 Z" fill="#fff3b0" stroke="#c8301a" stroke-width="1.5"/>' +
      '<path class="spray" d="M160 61 L132 71 M160 61 L145 74 M160 61 L160 74 M160 61 L175 74 M160 61 L188 71" stroke="#8a5a00" stroke-width="2" stroke-dasharray="3 3" fill="none"/>' +
      // ĐCT, ĐCD
      '<path d="M215 75 H262 M215 175 H262" stroke="#9b1c40" stroke-width="1.5" stroke-dasharray="5 4"/>' +
      '<g font-size="12" font-weight="800" fill="#9b1c40"><text x="266" y="79">ĐCT</text><text x="266" y="179">ĐCD</text><text x="40" y="39">Nạp →</text><text x="236" y="39">→ Thải</text></g>' +
      // trục khuỷu, thanh truyền, pít tông
      '<circle cx="' + CX + '" cy="' + CY + '" r="64" fill="#ffe6ee" stroke="#2a0a14" stroke-width="3"/>' +
      '<line class="arm" stroke="#9b1c40" stroke-width="16" stroke-linecap="round"/>' +
      '<line class="rod" stroke="#2a0a14" stroke-width="9" stroke-linecap="round"/>' +
      '<g class="piston"><rect x="108" y="-30" width="104" height="50" fill="#ffc2d6" stroke="#2a0a14" stroke-width="3"/><path d="M108 -18 H212 M108 -9 H212" stroke="#2a0a14" stroke-width="2"/><circle cx="160" cy="0" r="6" fill="#2a0a14"/></g>' +
      '<circle cx="' + CX + '" cy="' + CY + '" r="9" fill="#2a0a14"/><circle class="pin" r="7" fill="#ffd166" stroke="#2a0a14" stroke-width="2"/>' +
      '<text x="160" y="412" font-size="12" font-weight="700" fill="#6d4a57" text-anchor="middle">Trục khuỷu quay theo chiều kim đồng hồ</text></svg>';
  }

  UI.register('dong-co', function (root) {
    var angle = 90, fuel = 'xang', playing = false, last = 0, raf = 0;
    root.innerHTML = '<div class="dc-fuel"></div><div class="dc-grid"><div class="stage dc-stage">' + svg() + '</div><div class="dc-side">' +
      '<div class="dc-strokes"></div><label class="ctl"><span>Góc quay trục khuỷu: <b class="dc-deg"></b></span><input type="range" min="0" max="719" step="1" class="dc-range" aria-label="Góc quay trục khuỷu"></label>' +
      '<div class="stepbar"><button type="button" class="btn sm dc-play"></button><button type="button" class="btn sm ghost" data-d="-15">◀ 15°</button><button type="button" class="btn sm ghost" data-d="15">15° ▶</button></div>' +
      '<div class="out dc-out" aria-live="polite"></div></div></div><div class="tbl narrow dc-tbl"><table class="mini-matrix"><thead><tr><th>Kì</th><th>Pít tông</th><th>Góc (độ)</th><th>Xu páp nạp</th><th>Xu páp thải</th></tr></thead><tbody class="dc-tb"></tbody></table></div>';
    var q = function (s) { return root.querySelector(s); };
    var gas = q('.gas'), vin = q('.valve.in'), vex = q('.valve.ex'), spark = q('.spark'), spray = q('.spray'), plug = q('.plug'), inj = q('.injector');
    var arm = q('.arm'), rod = q('.rod'), pis = q('.piston'), pin = q('.pin'), range = q('.dc-range'), deg = q('.dc-deg'), out = q('.dc-out'), play = q('.dc-play');
    var shown = -1;
    var markStroke = UI.picks(q('.dc-strokes'), S.STROKES.map(function (s, i) { return { id: String(i), label: s.name }; }), '0', function (id) { stop(); angle = +id * 180 + 90; draw(); });
    UI.picks(q('.dc-fuel'), [{ id: 'xang', label: 'Động cơ xăng' }, { id: 'diesel', label: 'Động cơ Diesel' }], fuel, function (id) { fuel = id; shown = -1; draw(); });

    function gasLook(st) {
      var k = st.stroke, diesel = fuel === 'diesel';
      if (k === 0) return [diesel ? '#bfe3ff' : '#ffd3e2', 0.85];
      if (k === 1) return [diesel ? '#6fb4ee' : '#ff8fb3', 0.55 + 0.45 * (1 - st.piston)];
      if (k === 2) return ['#ff8a2a', 0.35 + 0.65 * (1 - st.piston)];
      return ['#b9a9b0', 0.8];
    }
    function draw() {
      var st = S.engineState(angle, fuel), t = st.angle * Math.PI / 180;
      var px = CX + R * Math.sin(t), py = CY - R * Math.cos(t), wy = py - Math.sqrt(L * L - (px - CX) * (px - CX));
      pis.setAttribute('transform', 'translate(0 ' + wy.toFixed(2) + ')');
      rod.setAttribute('x1', CX); rod.setAttribute('y1', wy.toFixed(2)); rod.setAttribute('x2', px.toFixed(2)); rod.setAttribute('y2', py.toFixed(2));
      arm.setAttribute('x1', CX); arm.setAttribute('y1', CY); arm.setAttribute('x2', px.toFixed(2)); arm.setAttribute('y2', py.toFixed(2));
      pin.setAttribute('cx', px.toFixed(2)); pin.setAttribute('cy', py.toFixed(2));
      var look = gasLook(st);
      gas.setAttribute('height', Math.max(0, wy - 30 - 60).toFixed(2)); gas.setAttribute('fill', look[0]); gas.setAttribute('opacity', look[1].toFixed(2));
      vin.setAttribute('transform', 'translate(0 ' + (st.intake ? 12 : 0) + ')'); vex.setAttribute('transform', 'translate(0 ' + (st.exhaust ? 12 : 0) + ')');
      plug.style.display = fuel === 'xang' ? '' : 'none'; inj.style.display = fuel === 'diesel' ? '' : 'none';
      spark.style.display = st.spark ? '' : 'none'; spray.style.display = st.inject ? '' : 'none';
      var d = Math.floor(st.angle);
      range.value = d; deg.textContent = d + '°';
      if (shown !== st.stroke) {
        shown = st.stroke; markStroke(String(st.stroke));
        q('.dc-tb').innerHTML = S.STROKES.map(function (s, i) {
          var on = i === st.stroke ? ' class="on"' : '';
          return '<tr><td' + on + '>' + s.name + '</td><td' + on + '>' + s.move + '</td><td' + on + '>' + i * 180 + ' – ' + (i + 1) * 180 + '</td><td' + on + '>' + (i === 0 ? 'Mở' : 'Đóng') + '</td><td' + on + '>' + (i === 3 ? 'Mở' : 'Đóng') + '</td></tr>';
        }).join('');
        out.innerHTML = '<div class="big-f">Kì ' + st.s.name.toLowerCase() + '</div><p>' + st.s[fuel] + '</p><div class="facts"><div class="fact"><b>' + st.s.move + '</b><span>Pít tông</span></div>' +
          '<div class="fact"><b>' + (st.intake ? 'Mở' : 'Đóng') + '</b><span>Xu páp nạp</span></div><div class="fact"><b>' + (st.exhaust ? 'Mở' : 'Đóng') + '</b><span>Xu páp thải</span></div>' +
          '<div class="fact"><b>' + (st.stroke === 2 ? 'Có' : 'Không') + '</b><span>Sinh công</span></div></div>' +
          '<p class="note">' + (fuel === 'xang' ? 'Bu gi bật tia lửa ở cuối kì nén, hơi sớm trước ĐCT.' : 'Không có bu gi: vòi phun đưa nhiên liệu vào cuối kì nén, hỗn hợp tự cháy.') + '</p>';
      }
    }
    function frame(ts) {
      if (!playing) return;
      if (!root.isConnected) { playing = false; return; }
      var dt = last ? Math.min(0.05, (ts - last) / 1000) : 0; last = ts;
      angle = (angle + SPEED * dt) % 720; draw();
      raf = g.requestAnimationFrame(frame);
    }
    function label() { play.textContent = playing ? 'Tạm dừng' : 'Cho chạy'; }
    function stop() { playing = false; g.cancelAnimationFrame(raf); label(); }
    play.addEventListener('click', function () {
      if (playing) return stop();
      playing = true; last = 0; label(); raf = g.requestAnimationFrame(frame);
    });
    q('.stepbar').addEventListener('click', function (e) {
      var b = e.target.closest('[data-d]'); if (!b) return;
      stop(); angle = (Math.floor(angle) + +b.getAttribute('data-d') + 720) % 720; draw();
    });
    range.addEventListener('input', function () { stop(); angle = +range.value; draw(); });
    // dừng khi cuộn khỏi mô phỏng, đỡ tốn pin
    if (g.IntersectionObserver) new g.IntersectionObserver(function (es) { if (playing && !es[es.length - 1].isIntersecting) stop(); }).observe(root);
    doc.addEventListener('visibilitychange', function () { if (doc.hidden && playing) stop(); });
    label(); draw();
  });
})(window);
