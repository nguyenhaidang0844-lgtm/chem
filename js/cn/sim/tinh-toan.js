/* Công cụ tính của định hướng Nông nghiệp: lượng phân bón và lượng thức ăn theo FCR. Công thức ở cn-sim-core.js. */
(function (g) {
  'use strict';
  var S = g.CNSimCore, UI = g.CNSim, N = UI.fmtN;
  function field(key, label, val) {
    return '<label class="ctl"><span>' + label + '</span><input type="text" inputmode="decimal" autocomplete="off" data-k="' + key + '" value="' + String(val).replace('.', ',') + '"></label>';
  }
  function values(root) {
    var o = {};
    Array.prototype.forEach.call(root.querySelectorAll('input[data-k]'), function (i) { o[i.getAttribute('data-k')] = UI.num(i.value); });
    return o;
  }
  function fill(root, o) { Object.keys(o).forEach(function (k) { var i = root.querySelector('input[data-k="' + k + '"]'); if (i) i.value = String(o[k]).replace('.', ','); }); }
  function bad(msg) { return '<p><span class="flag bad">Chưa tính được</span> ' + msg + '</p>'; }

  UI.register('phan-bon', function (root) {
    var mode = 'don';
    root.innerHTML = '<div class="tt-mode"></div><div class="tt-grid">' + field('area', 'Diện tích (ha)', 1) + field('n', 'N cần bón (kg/ha)', 92) + field('p', 'P₂O₅ cần bón (kg/ha)', 64) + field('k', 'K₂O cần bón (kg/ha)', 60) + '</div>' +
      '<div class="tt-grid tt-npk" hidden>' + field('npkN', '% N trong NPK', 20) + field('npkP', '% P₂O₅ trong NPK', 20) + field('npkK', '% K₂O trong NPK', 15) + '</div>' +
      '<details class="ans"><summary>Hàm lượng phân đơn</summary><div><div class="tt-grid">' + field('urea', 'Urea (% N)', S.GRADE.urea) + field('lan', 'Superphosphate (% P₂O₅)', S.GRADE.lan) + field('kali', 'KCl (% K₂O)', S.GRADE.kali) + '</div></div></details>' +
      '<div class="stepbar"><button type="button" class="btn sm ghost" data-ex="don">Ví dụ phân đơn</button><button type="button" class="btn sm ghost" data-ex="npk">Ví dụ NPK 20-20-15</button></div><div class="out calc-out" aria-live="polite"></div>';
    var out = root.querySelector('.out');
    var mark = UI.picks(root.querySelector('.tt-mode'), [{ id: 'don', label: 'Chỉ dùng phân đơn' }, { id: 'npk', label: 'NPK hỗn hợp + phân đơn bù' }], mode, function (id) { mode = id; draw(); });
    function draw() {
      root.querySelector('.tt-npk').hidden = mode !== 'npk';
      var v = values(root), plan = S.fertPlan({ area: v.area, n: v.n, p: v.p, k: v.k, grade: { urea: v.urea, lan: v.lan, kali: v.kali }, npk: mode === 'npk' ? [v.npkN, v.npkP, v.npkK] : null });
      if (plan.error) { out.innerHTML = bad(plan.error); return; }
      var total = [v.n * v.area, v.p * v.area, v.k * v.area], steps = [];
      steps.push('Lượng chất cần cho ' + N(v.area, 3) + ' ha: <b>' + N(total[0]) + ' kg N</b>, <b>' + N(total[1]) + ' kg P₂O₅</b>, <b>' + N(total[2]) + ' kg K₂O</b>.');
      if (plan.fromNpk) steps.push('Bón NPK nhiều nhất mà không thừa chất nào: <b>' + N(plan.items[0].kg) + ' kg</b>, cung cấp ' + N(plan.fromNpk.n) + ' kg N, ' + N(plan.fromNpk.p) + ' kg P₂O₅, ' + N(plan.fromNpk.k) + ' kg K₂O.');
      var rest = plan.fromNpk ? [total[0] - plan.fromNpk.n, total[1] - plan.fromNpk.p, total[2] - plan.fromNpk.k] : total;
      [['urea', 'Urea', v.urea, 0], ['lan', 'Superphosphate', v.lan, 1], ['kali', 'KCl', v.kali, 2]].forEach(function (x) {
        var it = plan.items.filter(function (i) { return i.id === x[0]; })[0];
        steps.push(x[1] + ': ' + N(Math.max(0, rest[x[3]])) + ' : ' + N(x[2]) + ' % = <b>' + N(it.kg) + ' kg</b>.');
      });
      out.innerHTML = '<div class="facts">' + plan.items.map(function (i) { return '<div class="fact"><b>' + N(i.kg) + ' kg</b><span>' + i.name + '</span></div>'; }).join('') + '</div><h5>Cách tính</h5><ol class="steps">' + steps.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>';
    }
    root.addEventListener('input', draw);
    root.querySelector('.stepbar').addEventListener('click', function (e) {
      var b = e.target.closest('[data-ex]'); if (!b) return;
      mode = b.getAttribute('data-ex'); mark(mode);
      fill(root, mode === 'npk' ? { area: 1, n: 100, p: 60, k: 45, npkN: 20, npkP: 20, npkK: 15 } : { area: 1, n: 92, p: 64, k: 60 });
      draw();
    });
    draw();
  });

  UI.register('thuc-an', function (root) {
    root.innerHTML = '<div class="tt-grid">' + field('count', 'Số con thả', 240000) + field('survival', 'Tỉ lệ sống (%)', 85) + field('startG', 'Khối lượng 1 con khi thả (g)', 5) + field('endG', 'Khối lượng 1 con khi thu (g)', 25) + field('fcr', 'Hệ số FCR', 1.2) + '</div>' +
      '<p class="note">Đề thường cho cỡ giống theo số con/kg: cỡ 200 con/kg tức mỗi con 1 000 : 200 = 5 g.</p><div class="out calc-out" aria-live="polite"></div>';
    var out = root.querySelector('.out');
    function draw() {
      var v = values(root), r = S.feedPlan(v);
      if (r.error) { out.innerHTML = bad(r.error); return; }
      out.innerHTML = '<div class="facts"><div class="fact"><b>' + N(r.alive, 0) + ' con</b><span>Còn sống</span></div><div class="fact"><b>' + N(r.startKg) + ' kg</b><span>Khối lượng thả</span></div><div class="fact"><b>' + N(r.endKg) + ' kg</b><span>Sản lượng thu</span></div><div class="fact"><b>' + N(r.gainKg) + ' kg</b><span>Tăng thêm</span></div></div>' +
        '<h5>Cách tính</h5><ol class="steps"><li>Số con còn sống: ' + N(v.count, 0) + ' × ' + N(v.survival, 2) + ' % = <b>' + N(r.alive, 0) + ' con</b>.</li><li>Sản lượng: ' + N(r.alive, 0) + ' × ' + N(v.endG, 2) + ' g = <b>' + N(r.endKg) + ' kg</b>.</li>' +
        '<li>Khối lượng tăng thêm: ' + N(r.endKg) + ' − ' + N(r.startKg) + ' = <b>' + N(r.gainKg) + ' kg</b>.</li><li>Thức ăn cần: FCR × khối lượng tăng thêm = ' + N(v.fcr, 2) + ' × ' + N(r.gainKg) + '.</li></ol>' +
        '<div class="result-line">Lượng thức ăn cần: <b>' + N(r.feedKg) + ' kg</b></div>';
    }
    root.addEventListener('input', draw);
    draw();
  });
})(window);
