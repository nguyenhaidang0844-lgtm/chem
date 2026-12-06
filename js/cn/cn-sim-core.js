/* Lõi các mô phỏng mục Công nghệ (thuần, không đụng DOM; kiểm thử bằng tools/test-cn.js):
   danh mục mô phỏng, vạch màu điện trở, cổng logic, phân bón – thức ăn, động cơ 4 kì, hình chiếu vật thể ghép khối.
   Trong trình duyệt nạp SAU cn-core.js; giao diện nằm ở cn-sim.js và js/cn/sim/*.js. */
(function (g) {
  'use strict';
  var CN = g.CN || (typeof require === 'function' ? require('./cn-core.js') : null);

  // ---------- Danh mục: at = [sách, chương, bài] nơi mô phỏng được nhúng ----------
  var SIMS = [
    { id: 'hinh-chieu', title: 'Hình chiếu vuông góc', file: 'js/cn/sim/hinh-chieu.js', at: [['cn10-tk', 2, 9]],
      desc: 'Chọn một vật thể ghép khối, xem ba hình chiếu theo phương pháp góc thứ nhất (có nét khuất), rồi tự đố chọn hình chiếu cạnh.',
      keys: 'hình chiếu đứng bằng cạnh góc chiếu thứ nhất nét đứt nét khuất bản vẽ vẽ kĩ thuật trục đo' },
    { id: 'dong-co', title: 'Động cơ đốt trong 4 kì', file: 'js/cn/sim/dong-co.js', at: [['cn11-ck', 6, 18]],
      desc: 'Cho pít tông chạy qua bốn kì, xem xu páp đóng mở, bu gi đánh lửa hay vòi phun nhiên liệu; so sánh động cơ xăng và Diesel.',
      keys: 'động cơ xăng diesel pít tông trục khuỷu thanh truyền xu páp bu gi vòi phun điểm chết ĐCT ĐCD kì nạp nén cháy giãn nở thải' },
    { id: 'dien-tro', title: 'Đọc vạch màu điện trở', file: 'js/cn/sim/dien-tro.js', at: [['cn12-ddt', 6, 15]],
      desc: 'Chọn màu từng vạch (4 hoặc 5 vạch) để đọc trị số và khoảng sai số, rồi luyện đọc nhanh bằng câu đố.',
      keys: 'điện trở vạch màu sai số hệ số nhân ôm kilô linh kiện điện tử' },
    { id: 'cong-logic', title: 'Cổng logic cơ bản', file: 'js/cn/sim/cong-logic.js', at: [['cn12-ddt', 8, 21]],
      desc: 'Bật tắt các lối vào của cổng NOT, AND, OR, NAND, NOR, XOR, xem đèn lối ra và dòng tương ứng trong bảng chân lí.',
      keys: 'cổng logic AND OR NOT NAND NOR XOR bảng chân lí điện tử số' },
    { id: 'phan-bon', title: 'Tính lượng phân bón', file: 'js/cn/sim/tinh-toan.js', at: [['cn10-tt', 3, 8]],
      desc: 'Nhập lượng N, P₂O₅, K₂O cần bón và diện tích, tính khối lượng urea, superphosphate, kali chloride hoặc phối hợp phân NPK.',
      keys: 'phân bón urea đạm lân kali superphosphate NPK tính lượng phân' },
    { id: 'thuc-an', title: 'Tính thức ăn theo FCR', file: 'js/cn/sim/tinh-toan.js', at: [['cn12-lts', 7, 16]],
      desc: 'Tính sản lượng, khối lượng tăng thêm và lượng thức ăn cần cho một vụ nuôi từ hệ số chuyển hóa thức ăn FCR.',
      keys: 'thức ăn thủy sản FCR hệ số chuyển hóa tỉ lệ sống sản lượng tôm cá' }
  ];
  function simsAt(book, ch, lesson) {
    return SIMS.filter(function (s) { return s.at.some(function (a) { return a[0] === book && a[1] === ch && a[2] === lesson; }); });
  }
  function simById(id) { return SIMS.filter(function (s) { return s.id === id; })[0] || null; }

  // ---------- Số ----------
  function clean(x) { return Number(x.toPrecision(12)); }                 // bỏ rác dấu phẩy động
  function round1(x) { return Math.round(x * 10 + 1e-9) / 10; }
  function num(x) { return typeof x === 'number' && isFinite(x); }

  // ---------- Điện trở vạch màu (bảng màu theo bài 15, Công nghệ 12 Điện – điện tử) ----------
  var COLORS = [
    { id: 'den', name: 'Đen', hex: '#16100f', digit: 0, mult: 1, tol: null },
    { id: 'nau', name: 'Nâu', hex: '#7a4420', digit: 1, mult: 10, tol: 1 },
    { id: 'do', name: 'Đỏ', hex: '#d62828', digit: 2, mult: 100, tol: 2 },
    { id: 'cam', name: 'Cam', hex: '#f57c00', digit: 3, mult: 1e3, tol: null },
    { id: 'vang', name: 'Vàng', hex: '#f5d000', digit: 4, mult: 1e4, tol: null },
    { id: 'luc', name: 'Xanh lục', hex: '#2e9e44', digit: 5, mult: 1e5, tol: 0.5 },
    { id: 'lam', name: 'Xanh lam', hex: '#2563c9', digit: 6, mult: 1e6, tol: 0.25 },
    { id: 'tim', name: 'Tím', hex: '#7b2fbe', digit: 7, mult: 1e7, tol: 0.1 },
    { id: 'xam', name: 'Xám', hex: '#8d8d8d', digit: 8, mult: 1e8, tol: 0.05 },
    { id: 'trang', name: 'Trắng', hex: '#ffffff', digit: 9, mult: 1e9, tol: null },
    { id: 'kim', name: 'Vàng kim', hex: '#c9a227', digit: null, mult: 0.1, tol: 5 },
    { id: 'bac', name: 'Bạc', hex: '#c4c4cc', digit: null, mult: 0.01, tol: 10 },
    { id: 'khong', name: 'Không vạch', hex: '', digit: null, mult: null, tol: 20 }
  ];
  function color(id) { return COLORS.filter(function (c) { return c.id === id; })[0] || null; }
  // Vai trò của vạch thứ pos trong điện trở n vạch: 'digit' | 'mult' | 'tol'
  function bandRole(n, pos) { return pos < n - 2 ? 'digit' : (pos === n - 2 ? 'mult' : 'tol'); }
  function bandChoices(n, pos) {
    var role = bandRole(n, pos);
    return COLORS.filter(function (c) {
      if (role === 'digit') return c.digit !== null && !(pos === 0 && c.digit === 0);
      if (role === 'mult') return c.mult !== null;
      return c.tol !== null && !(n === 5 && c.id === 'khong');
    }).map(function (c) { return c.id; });
  }
  function readResistor(bands) {
    var n = bands && bands.length;
    if (n !== 4 && n !== 5) return { error: 'Chỉ đọc điện trở 4 hoặc 5 vạch.' };
    for (var i = 0; i < n; i++) if (bandChoices(n, i).indexOf(bands[i]) < 0) return { error: 'Vạch ' + (i + 1) + ' không dùng được màu này.' };
    var digits = 0;
    for (i = 0; i < n - 2; i++) digits = digits * 10 + color(bands[i]).digit;
    var ohms = clean(digits * color(bands[n - 2]).mult), tol = color(bands[n - 1]).tol;
    return { ohms: ohms, tol: tol, min: clean(ohms * (1 - tol / 100)), max: clean(ohms * (1 + tol / 100)) };
  }
  function fmtOhm(x) {
    var units = [[1e9, 'GΩ'], [1e6, 'MΩ'], [1e3, 'kΩ']], i;
    for (i = 0; i < units.length; i++) if (x >= units[i][0]) return CN.fmt(clean(x / units[i][0]), 3) + ' ' + units[i][1];
    return CN.fmt(x, 3) + ' Ω';
  }
  function resistorLabel(ohms, tol) { return fmtOhm(ohms) + ' ±' + String(tol).replace('.', ',') + ' %'; }
  function digitColor(d) { return COLORS[d].id; }
  // Câu đố đọc trị số: bands + 4 phương án (nhiễu là các lỗi đọc hay gặp)
  function resistorQuiz(seed) {
    var r = CN.rng((seed ^ 0x5EED) >>> 0), n = r.next() < 0.75 ? 4 : 5;
    var ds = [r.int(1, 9)], i;
    for (i = 1; i < n - 2; i++) ds.push(r.int(0, 9));
    var mult = r.next() < 0.1 ? 'kim' : digitColor(r.int(0, 5));
    var tol = r.pick(n === 4 ? ['kim', 'bac'] : ['nau', 'do']);
    var bands = ds.map(digitColor).concat([mult, tol]), v = readResistor(bands), right = resistorLabel(v.ohms, v.tol);
    var value = ds.reduce(function (a, d) { return a * 10 + d; }, 0), m = color(mult).mult;
    var swapped = ds.slice(); swapped[0] = ds[1]; swapped[1] = ds[0];
    var wrong = [resistorLabel(clean(v.ohms * 10), v.tol), resistorLabel(clean(v.ohms / 10), v.tol),
      resistorLabel(v.ohms, color(n === 4 ? (tol === 'kim' ? 'bac' : 'kim') : (tol === 'nau' ? 'do' : 'nau')).tol),
      resistorLabel(clean(v.ohms * 100), v.tol), resistorLabel(clean((value + 1) * m), v.tol)];
    if (swapped[0] !== 0) wrong.push(resistorLabel(clean(swapped.reduce(function (a, d) { return a * 10 + d; }, 0) * m), v.tol));
    var seen = {}; seen[right] = 1;
    var pool = r.shuffle(wrong).filter(function (w) { if (seen[w]) return false; seen[w] = 1; return true; });
    var options = r.shuffle([right].concat(pool.slice(0, 3)));
    return { bands: bands, options: options, answer: options.indexOf(right) };
  }

  // ---------- Cổng logic (bài 21) ----------
  var GATES = [
    { id: 'not', name: 'NOT', vi: 'ĐẢO', inputs: 1, expr: 'y = x̄', rule: 'Ra 1 khi lối vào bằng 0.' },
    { id: 'and', name: 'AND', vi: 'VÀ', inputs: 2, expr: 'y = x₁ · x₂', rule: 'Ra 1 khi tất cả lối vào bằng 1.' },
    { id: 'or', name: 'OR', vi: 'HOẶC', inputs: 2, expr: 'y = x₁ + x₂', rule: 'Ra 1 khi ít nhất một lối vào bằng 1.' },
    { id: 'nand', name: 'NAND', vi: 'VÀ – ĐẢO', inputs: 2, expr: 'y = đảo của (x₁ · x₂)', rule: 'Ra 0 chỉ khi tất cả lối vào bằng 1.' },
    { id: 'nor', name: 'NOR', vi: 'HOẶC – ĐẢO', inputs: 2, expr: 'y = đảo của (x₁ + x₂)', rule: 'Ra 1 chỉ khi tất cả lối vào bằng 0.' },
    { id: 'xor', name: 'XOR', vi: 'mở rộng', inputs: 2, expr: 'y = x₁ ⊕ x₂', rule: 'Ra 1 khi hai lối vào khác nhau.' }
  ];
  function gate(id, a, b) {
    if (id === 'not') return a ? 0 : 1;
    if (id === 'and') return a & b;
    if (id === 'or') return a | b;
    if (id === 'nand') return (a & b) ? 0 : 1;
    if (id === 'nor') return (a | b) ? 0 : 1;
    return a ^ b;
  }
  function truthTable(id) {
    if (id === 'not') return [[0, 1], [1, 0]];
    return [[0, 0], [0, 1], [1, 0], [1, 1]].map(function (x) { return [x[0], x[1], gate(id, x[0], x[1])]; });
  }

  // ---------- Phân bón ----------
  var GRADE = { urea: 46, lan: 16, kali: 60 };   // % N, % P2O5, % K2O của phân đơn hay gặp trong đề
  // area (ha), n/p/k: lượng chất cần (kg/ha); npk: [%N, %P2O5, %K2O] nếu dùng phân hỗn hợp
  function fertPlan(o) {
    var grade = { urea: GRADE.urea, lan: GRADE.lan, kali: GRADE.kali }, k;
    for (k in o.grade || {}) grade[k] = o.grade[k];
    if (!num(o.area) || o.area <= 0) return { error: 'Diện tích phải lớn hơn 0.' };
    var need = [o.n, o.p, o.k];
    if (!need.every(function (x) { return num(x) && x >= 0; })) return { error: 'Lượng N, P₂O₅, K₂O phải là số không âm.' };
    if (![grade.urea, grade.lan, grade.kali].every(function (x) { return num(x) && x > 0 && x <= 100; })) return { error: 'Hàm lượng phân đơn phải trong khoảng 0 – 100 %.' };
    var total = need.map(function (x) { return x * o.area; }), items = [], got = [0, 0, 0];
    if (o.npk) {
      var pc = o.npk;
      if (pc.length !== 3 || !pc.every(function (x) { return num(x) && x >= 0 && x <= 100; }) || !(pc[0] + pc[1] + pc[2] > 0)) return { error: 'Tỉ lệ NPK không hợp lệ.' };
      // bón NPK nhiều nhất mà không thừa chất nào
      var kg = Math.min.apply(null, [0, 1, 2].filter(function (i) { return pc[i] > 0; }).map(function (i) { return total[i] / (pc[i] / 100); }));
      got = pc.map(function (x) { return kg * x / 100; });
      items.push({ id: 'npk', name: 'NPK ' + pc.join('-'), kg: round1(kg) });
    }
    var rest = total.map(function (x, i) { return Math.max(0, x - got[i]); });
    items.push({ id: 'urea', name: 'Urea (' + grade.urea + ' % N)', kg: round1(rest[0] / (grade.urea / 100)) });
    items.push({ id: 'lan', name: 'Superphosphate (' + grade.lan + ' % P₂O₅)', kg: round1(rest[1] / (grade.lan / 100)) });
    items.push({ id: 'kali', name: 'Kali chloride KCl (' + grade.kali + ' % K₂O)', kg: round1(rest[2] / (grade.kali / 100)) });
    var out = { items: items };
    if (o.npk) out.fromNpk = { n: round1(got[0]), p: round1(got[1]), k: round1(got[2]) };
    return out;
  }

  // ---------- Thức ăn theo FCR: thức ăn = FCR × (khối lượng thu hoạch − khối lượng thả) ----------
  function feedPlan(o) {
    if (!num(o.count) || o.count <= 0) return { error: 'Số con thả phải lớn hơn 0.' };
    if (!num(o.survival) || o.survival <= 0 || o.survival > 100) return { error: 'Tỉ lệ sống phải trong khoảng 0 – 100 %.' };
    if (!num(o.startG) || o.startG <= 0 || !num(o.endG) || o.endG <= 0) return { error: 'Khối lượng mỗi con phải lớn hơn 0.' };
    if (!num(o.fcr) || o.fcr <= 0) return { error: 'FCR phải lớn hơn 0.' };
    var alive = Math.round(o.count * o.survival / 100), startKg = o.count * o.startG / 1000, endKg = alive * o.endG / 1000, gain = endKg - startKg;
    if (gain <= 0) return { error: 'Khối lượng thu hoạch không lớn hơn khối lượng thả nên không tính được.' };
    return { alive: alive, startKg: round1(startKg), endKg: round1(endKg), gainKg: round1(gain), feedKg: round1(o.fcr * gain) };
  }

  // ---------- Động cơ 4 kì (bài 18) ----------
  var STROKES = [
    { id: 'nap', name: 'Nạp', move: 'ĐCT → ĐCD', xang: 'Xu páp nạp mở, pít tông đi xuống làm áp suất giảm, hòa khí được hút vào xi lanh.', diesel: 'Xu páp nạp mở, pít tông đi xuống, chỉ không khí được hút vào xi lanh.' },
    { id: 'nen', name: 'Nén', move: 'ĐCD → ĐCT', xang: 'Hai xu páp đóng, pít tông đi lên nén hòa khí; gần ĐCT bu gi bật tia lửa.', diesel: 'Hai xu páp đóng, pít tông đi lên nén không khí; cuối kì vòi phun phun nhiên liệu áp suất cao, hỗn hợp tự cháy.' },
    { id: 'chay', name: 'Cháy – giãn nở', move: 'ĐCT → ĐCD', xang: 'Hai xu páp đóng, khí cháy giãn nở đẩy pít tông đi xuống, sinh công.', diesel: 'Hai xu páp đóng, khí cháy giãn nở đẩy pít tông đi xuống, sinh công.' },
    { id: 'thai', name: 'Thải', move: 'ĐCD → ĐCT', xang: 'Xu páp thải mở, pít tông đi lên đẩy khí cháy ra ngoài.', diesel: 'Xu páp thải mở, pít tông đi lên đẩy khí cháy ra ngoài.' }
  ];
  var ROD = 3.5;   // chiều dài thanh truyền / bán kính khuỷu
  function pistonFrac(angle) {   // 0 = ĐCT, 1 = ĐCD
    var t = angle * Math.PI / 180, s = (1 - Math.cos(t)) + ROD - Math.sqrt(ROD * ROD - Math.sin(t) * Math.sin(t));
    return Math.round(s / 2 * 1e12) / 1e12;
  }
  function engineState(angle, fuel) {
    var a = ((angle % 720) + 720) % 720, k = Math.floor(a / 180), diesel = fuel === 'diesel';
    return { angle: a, stroke: k, s: STROKES[k], piston: pistonFrac(a), intake: k === 0, exhaust: k === 3,
      spark: !diesel && a >= 345 && a < 370, inject: diesel && a >= 345 && a < 380 };
  }

  // ---------- Hình chiếu vật thể ghép khối ----------
  // Hệ trục: x sang phải, y lên trên, z hướng ra người nhìn từ trước. Hộp [x0,y0,z0,x1,y1,z1] (nửa mở).
  var SOLIDS = [
    { id: 'khoi-l', name: 'Khối chữ L', size: [4, 3, 3], add: [[0, 0, 0, 4, 1, 3], [0, 1, 0, 1, 3, 3]] },
    { id: 'bac-thang', name: 'Khối bậc thang', size: [3, 3, 3], add: [[0, 0, 0, 3, 1, 3], [1, 1, 0, 3, 2, 3], [2, 2, 0, 3, 3, 3]] },
    { id: 'ranh', name: 'Khối có rãnh dọc', size: [4, 2, 3], add: [[0, 0, 0, 4, 2, 3]], cut: [[1, 1, 0, 3, 2, 3]] },
    { id: 'chu-t', name: 'Khối chữ T ngược', size: [3, 3, 2], add: [[0, 0, 0, 3, 1, 2], [1, 1, 0, 2, 3, 2]] },
    { id: 'khoet-goc', name: 'Khối khoét góc sau', size: [3, 3, 3], add: [[0, 0, 0, 3, 3, 3]], cut: [[1, 1, 0, 3, 3, 1]] },
    { id: 'lo-vuong', name: 'Tấm có lỗ vuông', size: [3, 2, 3], add: [[0, 0, 0, 3, 2, 3]], cut: [[1, 0, 1, 2, 2, 2]] },
    { id: 'gia-do', name: 'Giá đỡ có rãnh', size: [4, 3, 3], add: [[0, 0, 0, 4, 1, 3], [0, 1, 0, 4, 3, 1]], cut: [[1, 2, 0, 3, 3, 1]] },
    { id: 'ba-bac', name: 'Khối ba bậc lệch', size: [3, 3, 3], add: [[0, 0, 0, 3, 1, 3], [0, 1, 0, 2, 2, 2], [0, 2, 0, 1, 3, 1]] }
  ];
  function inBox(b, x, y, z) { return x >= b[0] && x < b[3] && y >= b[1] && y < b[4] && z >= b[2] && z < b[5]; }
  function occupancy(s) {
    return function (x, y, z) {
      if (x < 0 || y < 0 || z < 0 || x >= s.size[0] || y >= s.size[1] || z >= s.size[2]) return false;
      return s.add.some(function (b) { return inBox(b, x, y, z); }) && !(s.cut || []).some(function (b) { return inBox(b, x, y, z); });
    };
  }
  // Lưới nhìn theo một hướng: u sang phải, v xuống dưới, t = 0 là lớp gần người nhìn nhất.
  // Góc chiếu thứ nhất: hình chiếu bằng có mặt trước ở phía dưới, hình chiếu cạnh (nhìn từ trái) có mặt trước ở bên phải.
  function viewGrid(s, view) {
    var occ = occupancy(s), W = s.size[0], H = s.size[1], D = s.size[2];
    if (view === 'front') return { U: W, V: H, T: D, at: function (u, v, t) { return occ(u, H - 1 - v, D - 1 - t); } };
    if (view === 'top') return { U: W, V: D, T: H, at: function (u, v, t) { return occ(u, H - 1 - t, v); } };
    if (view === 'right') return { U: D, V: H, T: W, at: function (u, v, t) { return occ(W - 1 - t, H - 1 - v, D - 1 - u); } };
    return { U: D, V: H, T: W, at: function (u, v, t) { return occ(t, H - 1 - v, u); } };
  }
  // Gộp đoạn đơn vị ('v:x:y' dọc, 'h:x:y' ngang) thành đường dài cùng kiểu nét
  function mergeSegs(w, h, segs) {
    var lines = [];
    function run(dir, outer, inner) {
      for (var a = 0; a <= outer; a++) {
        var start = -1, kind = null;
        for (var b = 0; b <= inner; b++) {
          var key = dir === 'v' ? 'v:' + a + ':' + b : 'h:' + b + ':' + a, k = b < inner && key in segs ? segs[key] : null;
          if (k !== kind) {
            if (kind !== null) lines.push(dir === 'v' ? { x1: a, y1: start, x2: a, y2: b, hidden: kind } : { x1: start, y1: a, x2: b, y2: a, hidden: kind });
            start = b; kind = k;
          }
        }
      }
    }
    run('v', w, h); run('h', h, w);
    return { w: w, h: h, lines: lines };
  }
  function splitSegs(view) {
    var segs = {};
    view.lines.forEach(function (l) {
      var i;
      if (l.x1 === l.x2) for (i = l.y1; i < l.y2; i++) segs['v:' + l.x1 + ':' + i] = l.hidden;
      else for (i = l.x1; i < l.x2; i++) segs['h:' + i + ':' + l.y1] = l.hidden;
    });
    return segs;
  }
  function projection(s, view) {
    var G = viewGrid(s, view), segs = {}, u, v;
    function front(u, v) { for (var t = 0; t < G.T; t++) if (G.at(u, v, t)) return t; return -1; }
    // cạnh thật giữa hai ô kề (side0, side1) tại ranh giới độ sâu t: số ô đặc lẻ, hoặc hai ô chéo nhau
    function edgeAt(at0, at1) {
      for (var t = 0; t <= G.T; t++) {
        var a = at0(t - 1), b = at1(t - 1), c = at0(t), d = at1(t), n = a + b + c + d;
        if (n === 1 || n === 3 || (n === 2 && a === d)) return true;
      }
      return false;
    }
    function seg(key, u0, v0, u1, v1) {
      if (front(u0, v0) !== front(u1, v1)) segs[key] = false;                // mặt trước đổi độ sâu: nét thấy
      else if (edgeAt(function (t) { return G.at(u0, v0, t); }, function (t) { return G.at(u1, v1, t); })) segs[key] = true;
    }
    for (u = 0; u <= G.U; u++) for (v = 0; v < G.V; v++) seg('v:' + u + ':' + v, u - 1, v, u, v);
    for (v = 0; v <= G.V; v++) for (u = 0; u < G.U; u++) seg('h:' + u + ':' + v, u, v - 1, u, v);
    return mergeSegs(G.U, G.V, segs);
  }
  function viewKey(view) {
    var s = splitSegs(view);
    return view.w + 'x' + view.h + '|' + Object.keys(s).sort().map(function (k) { return k + (s[k] ? '-' : ''); }).join(' ');
  }
  // Điểm 3D -> màn hình (trục đo vuông góc đều, nhìn từ trước – trên – trái)
  function iso(p) { return [(p[0] + p[2]) * 0.866, (p[2] - p[0]) / 2 - p[1]]; }
  var FACES = [
    { kind: 'top', n: [0, 1, 0], c: [[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]], side: [[0, 0, -1], [1, 0, 0], [0, 0, 1], [-1, 0, 0]] },
    { kind: 'front', n: [0, 0, 1], c: [[0, 0, 1], [1, 0, 1], [1, 1, 1], [0, 1, 1]], side: [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]] },
    { kind: 'left', n: [-1, 0, 0], c: [[0, 0, 0], [0, 0, 1], [0, 1, 1], [0, 1, 0]], side: [[0, -1, 0], [0, 0, 1], [0, 1, 0], [0, 0, -1]] }
  ];
  function isoDrawing(s) {
    var occ = occupancy(s), cells = [], x, y, z;
    for (x = 0; x < s.size[0]; x++) for (y = 0; y < s.size[1]; y++) for (z = 0; z < s.size[2]; z++) if (occ(x, y, z)) cells.push([x, y, z]);
    cells.sort(function (a, b) { return (-a[0] + a[1] + a[2]) - (-b[0] + b[1] + b[2]); });   // vẽ từ xa tới gần
    var faces = [];
    function add(p, d) { return [p[0] + d[0], p[1] + d[1], p[2] + d[2]]; }
    function has(p) { return occ(p[0], p[1], p[2]); }
    function less(a, b) { return a[0] - b[0] || a[1] - b[1] || a[2] - b[2]; }
    cells.forEach(function (p) {
      FACES.forEach(function (f) {
        if (has(add(p, f.n))) return;
        var c3 = f.c.map(function (c) { return add(p, c); }), edges = [], edges3 = [];
        f.side.forEach(function (d, i) {
          var q = add(p, d);
          if (has(q) && !has(add(q, f.n))) return;   // mặt kề đồng phẳng: không có cạnh
          var a = c3[i], b = c3[(i + 1) % 4];
          if (less(a, b) > 0) { var tmp = a; a = b; b = tmp; }
          edges3.push(a.concat(b)); edges.push(iso(a).concat(iso(b)));
        });
        faces.push({ kind: f.kind, pts: c3.map(iso), edges: edges, edges3: edges3 });
      });
    });
    var xs = [], ys = [];
    faces.forEach(function (f) { f.pts.forEach(function (p) { xs.push(p[0]); ys.push(p[1]); }); });
    return { faces: faces, box: { minX: Math.min.apply(null, xs), maxX: Math.max.apply(null, xs), minY: Math.min.apply(null, ys), maxY: Math.max.apply(null, ys) } };
  }
  // Câu đố: chọn hình chiếu cạnh đúng của một vật thể. Nhiễu là các lỗi hay gặp, thiếu thì sửa vài nét bên trong.
  function sideQuiz(seed) {
    var r = CN.rng((seed ^ 0xC0DE) >>> 0), s = r.pick(SOLIDS), right = projection(s, 'left'), base = splitSegs(right);
    var seen = {}; seen[viewKey(right)] = 1;
    var wrong = [];
    function offer(v) { var k = viewKey(v); if (!seen[k]) { seen[k] = 1; wrong.push(v); } }
    function restyle(f) { var o = {}; Object.keys(base).forEach(function (k) { var v = f(base[k]); if (v !== null) o[k] = v; }); return mergeSegs(right.w, right.h, o); }
    offer(projection(s, 'right'));                                       // nhìn nhầm từ bên phải
    offer(restyle(function () { return false; }));                      // vẽ nét khuất thành nét liền
    offer(restyle(function (h) { return h ? null : h; }));              // bỏ quên nét khuất
    SOLIDS.forEach(function (o) { if (o !== s && o.size[2] === s.size[2] && o.size[1] === s.size[1]) offer(projection(o, 'left')); });
    wrong = r.shuffle(wrong).slice(0, 3);
    var inner = [], u, v;
    for (u = 1; u < right.w; u++) for (v = 0; v < right.h; v++) inner.push('v:' + u + ':' + v);
    for (v = 1; v < right.h; v++) for (u = 0; u < right.w; u++) inner.push('h:' + u + ':' + v);
    for (var guard = 0; wrong.length < 3 && guard < 200; guard++) {
      var k = r.pick(inner), segs = {};
      Object.keys(base).forEach(function (key) { segs[key] = base[key]; });
      if (!(k in segs)) segs[k] = r.next() < 0.5;
      else if (r.next() < 0.5) delete segs[k];
      else segs[k] = !segs[k];
      offer(mergeSegs(right.w, right.h, segs));
    }
    var options = r.shuffle([right].concat(wrong));
    return { solid: s, options: options, answer: options.indexOf(right) };
  }

  var CNSim = { SIMS: SIMS, simsAt: simsAt, simById: simById,
    COLORS: COLORS, color: color, bandRole: bandRole, bandChoices: bandChoices, readResistor: readResistor, fmtOhm: fmtOhm, resistorLabel: resistorLabel, resistorQuiz: resistorQuiz,
    GATES: GATES, gate: gate, truthTable: truthTable,
    GRADE: GRADE, fertPlan: fertPlan, feedPlan: feedPlan,
    STROKES: STROKES, pistonFrac: pistonFrac, engineState: engineState,
    SOLIDS: SOLIDS, occupancy: occupancy, projection: projection, viewKey: viewKey, isoDrawing: isoDrawing, sideQuiz: sideQuiz };
  g.CNSimCore = CNSim;
  if (typeof module !== 'undefined' && module.exports) module.exports = CNSim;
})(typeof window !== 'undefined' ? window : globalThis);
