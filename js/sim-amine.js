/* Mô phỏng Chương 3 · Amine
   1. Đồng phân và tên gọi   2. Thang lực base   3. Bàn thí nghiệm   4. Máy tính bài toán */
(function (g) {
  'use strict';
  var LT = g.LT, C = LT.chem, F = LT.fmt;

  // ================= 1. ĐỒNG PHÂN VÀ TÊN GỌI =================
  // f: công thức cấu tạo thu gọn · b: bậc amine · gc: tên gốc chức (hoặc tên thường) · tt: tên thay thế · ar: amine thơm (N gắn trực tiếp vòng benzene)
  function I(f, b, gc, tt, ar) { return { f: f, b: b, gc: gc, tt: tt, ar: !!ar }; }
  var ISO = {
    c1: { mf: 'CH5N', list: [I('CH3NH2', 1, 'methylamine', 'methanamine')] },
    c2: { mf: 'C2H7N', list: [
      I('CH3CH2NH2', 1, 'ethylamine', 'ethanamine'),
      I('CH3NHCH3', 2, 'dimethylamine', 'N-methylmethanamine')] },
    c3: { mf: 'C3H9N', list: [
      I('CH3CH2CH2NH2', 1, 'propylamine', 'propan-1-amine'),
      I('CH3CH(NH2)CH3', 1, 'isopropylamine', 'propan-2-amine'),
      I('CH3NHCH2CH3', 2, 'ethylmethylamine', 'N-methylethanamine'),
      I('(CH3)3N', 3, 'trimethylamine', 'N,N-dimethylmethanamine')] },
    c4: { mf: 'C4H11N', list: [
      I('CH3CH2CH2CH2NH2', 1, 'butylamine', 'butan-1-amine'),
      I('CH3CH2CH(NH2)CH3', 1, 'sec-butylamine', 'butan-2-amine'),
      I('(CH3)2CHCH2NH2', 1, 'isobutylamine', '2-methylpropan-1-amine'),
      I('(CH3)3CNH2', 1, 'tert-butylamine', '2-methylpropan-2-amine'),
      I('CH3NHCH2CH2CH3', 2, 'methylpropylamine', 'N-methylpropan-1-amine'),
      I('CH3NHCH(CH3)2', 2, 'isopropylmethylamine', 'N-methylpropan-2-amine'),
      I('CH3CH2NHCH2CH3', 2, 'diethylamine', 'N-ethylethanamine'),
      I('(CH3)2NCH2CH3', 3, 'ethyldimethylamine', 'N,N-dimethylethanamine')] },
    ar: { mf: 'C7H9N', list: [
      I('C6H5CH2NH2', 1, 'benzylamine', 'phenylmethanamine', false),
      I('o-CH3C6H4NH2', 1, 'o-toluidine', '2-methylaniline', true),
      I('m-CH3C6H4NH2', 1, 'm-toluidine', '3-methylaniline', true),
      I('p-CH3C6H4NH2', 1, 'p-toluidine', '4-methylaniline', true),
      I('C6H5NHCH3', 2, 'methylphenylamine', 'N-methylaniline', true)] }
  };
  var NOTE = {
    c1: 'Chỉ có 1 amine: methylamine (bậc I).',
    c2: '2 đồng phân: 1 bậc I, 1 bậc II. Không có amine bậc III vì bậc III cần ít nhất 3 nguyên tử C.',
    c3: '4 đồng phân: 2 bậc I (khác vị trí nhóm –NH2), 1 bậc II, 1 bậc III.',
    c4: '8 đồng phân: 4 bậc I, 3 bậc II, 1 bậc III. Mẹo: amine no, đơn chức C_{n}H_{2n+3}N với n = 1 → 4 có 2^{n–1} đồng phân (1, 2, 4, 8); C5 có 17 đồng phân, không theo quy luật này.',
    ar: '5 đồng phân chứa vòng benzene. Benzylamine C6H5CH2NH2 có N gắn vào nhóm CH2, không gắn trực tiếp vòng benzene nên không phải amine thơm (nó có tính base mạnh hơn aniline).'
  };

  // ================= 2. THANG LỰC BASE =================
  // r: thứ tự lực base tăng dần (theo cách so sánh trong chương trình phổ thông)
  var BASE = [
    { id: 'dpa', f: '(C6H5)2NH', name: 'diphenylamine', r: 1, why: 'Hai gốc phenyl cùng hút electron, cặp electron của N bị kéo vào hai vòng benzene: base rất yếu.' },
    { id: 'ani', f: 'C6H5NH2', name: 'aniline', r: 2, why: 'Gốc phenyl hút electron, cặp electron của N liên hợp với vòng benzene: base yếu hơn NH3, không làm đổi màu quỳ tím.' },
    { id: 'nh3', f: 'NH3', name: 'ammonia', r: 3, why: 'Mốc so sánh: N không gắn gốc hydrocarbon nào.' },
    { id: 'ma', f: 'CH3NH2', name: 'methylamine', r: 4, why: 'Gốc methyl đẩy electron làm tăng mật độ electron trên N: base mạnh hơn NH3.' },
    { id: 'ea', f: 'C2H5NH2', name: 'ethylamine', r: 5, why: 'Gốc ethyl đẩy electron mạnh hơn gốc methyl.' },
    { id: 'dma', f: '(CH3)2NH', name: 'dimethylamine', r: 6, why: 'Amine béo bậc II: hai gốc alkyl cùng đẩy electron về N.' },
    { id: 'dea', f: '(C2H5)2NH', name: 'diethylamine', r: 7, why: 'Hai gốc ethyl đẩy electron mạnh nhất trong dãy amine ở đây.' },
    { id: 'naoh', f: 'NaOH', name: 'sodium hydroxide', r: 8, why: 'Base mạnh (phân li hoàn toàn), mạnh hơn mọi amine.' }
  ];
  function sortBase(ids) {
    return BASE.filter(function (x) { return ids.indexOf(x.id) >= 0; }).sort(function (a, b) { return a.r - b.r; });
  }

  // ================= 3. BÀN THÍ NGHIỆM =================
  var SUBS = [
    { id: 'ma', name: 'Methylamine', f: 'CH3NH2' },
    { id: 'ea', name: 'Ethylamine', f: 'C2H5NH2' },
    { id: 'dma', name: 'Dimethylamine', f: '(CH3)2NH' },
    { id: 'ani', name: 'Aniline', f: 'C6H5NH2' }
  ];
  var RG = [
    { id: 'qt', name: 'Quỳ tím', full: 'nhúng giấy quỳ tím' },
    { id: 'pp', name: 'Phenolphthalein', full: 'nhỏ vài giọt phenolphthalein' },
    { id: 'hcl', name: 'HCl', full: 'dung dịch HCl' },
    { id: 'br', name: 'Nước bromine', full: 'nước bromine' },
    { id: 'fe', name: 'FeCl3', full: 'dung dịch FeCl3' },
    { id: 'cu', name: 'CuSO4 (amine dư)', full: 'dung dịch CuSO4, rồi thêm amine đến dư' },
    { id: 'no2', name: 'NaNO2 + HCl', full: 'NaNO2 và HCl (nitrous acid HONO)' }
  ];
  var CLR = '#e9f4fb', BLUE = '#3f6fd1', VIO = '#8a5bb5', PINK = '#ff6fae', FE = '#f3d27a', RUST = '#a5401f', CUSUS = '#cfe6f6', DEEP = '#1f3fa3', ORG = '#f0a43a', EMUL = '#efe9df';
  function L(liq, extra) { var o = { liq: liq }; for (var k in extra) o[k] = extra[k]; return o; }
  var LAB = {
    qt: {
      ma: [L(CLR, { paper: BLUE }), 'Quỳ tím hóa xanh: dung dịch methylamine có tính base (mạnh hơn NH3).', 'CH3NH2 + H2O ⇌ CH3NH3^{+} + OH^{–}', 'xanh'],
      ea: [L(CLR, { paper: BLUE }), 'Quỳ tím hóa xanh.', 'C2H5NH2 + H2O ⇌ C2H5NH3^{+} + OH^{–}', 'xanh'],
      dma: [L(CLR, { paper: BLUE }), 'Quỳ tím hóa xanh.', '(CH3)2NH + H2O ⇌ (CH3)2NH2^{+} + OH^{–}', 'xanh'],
      ani: [L(EMUL, { paper: VIO, oil: 1 }), 'Quỳ tím không đổi màu: aniline có tính base rất yếu. Aniline ít tan, tạo hỗn hợp vẩn đục, để yên thì tách lớp.', '', 'không đổi']
    },
    pp: {
      ma: [L(PINK), 'Dung dịch chuyển sang màu hồng.', '', 'hồng'],
      ea: [L(PINK), 'Dung dịch chuyển sang màu hồng.', '', 'hồng'],
      dma: [L(PINK), 'Dung dịch chuyển sang màu hồng.', '', 'hồng'],
      ani: [L(EMUL, { oil: 1 }), 'Không đổi màu: aniline không làm phenolphthalein hóa hồng.', '', 'không màu']
    },
    hcl: {
      ma: [L(CLR, { smoke: 1 }), 'Phản ứng tạo muối tan, dung dịch vẫn trong suốt. Đưa đũa thủy tinh nhúng HCl đặc lại gần miệng lọ methylamine đặc thấy có khói trắng (tinh thể muối).', 'CH3NH2 + HCl → CH3NH3Cl (methylammonium chloride)', 'muối tan'],
      ea: [L(CLR), 'Phản ứng tạo muối tan, dung dịch trong suốt.', 'C2H5NH2 + HCl → C2H5NH3Cl (ethylammonium chloride)', 'muối tan'],
      dma: [L(CLR), 'Phản ứng tạo muối tan, dung dịch trong suốt.', '(CH3)2NH + HCl → (CH3)2NH2Cl (dimethylammonium chloride)', 'muối tan'],
      ani: [L(CLR), 'Aniline vốn không tan, nay tan dần tạo dung dịch đồng nhất trong suốt (muối phenylammonium chloride tan tốt). Thêm NaOH vào lại thấy vẩn đục do aniline được giải phóng.', 'C6H5NH2 + HCl → C6H5NH3Cl; C6H5NH3Cl + NaOH → C6H5NH2 + NaCl + H2O', 'tan']
    },
    br: {
      ma: [L('#f7e2a6'), 'Không xuất hiện kết tủa trắng: amine béo không có phản ứng thế vào vòng benzene.', '', '–'],
      ea: [L('#f7e2a6'), 'Không xuất hiện kết tủa trắng.', '', '–'],
      dma: [L('#f7e2a6'), 'Không xuất hiện kết tủa trắng.', '', '–'],
      ani: [L('#dcebf5', { ppt: '#ffffff' }), 'Nước bromine mất màu, xuất hiện kết tủa trắng 2,4,6-tribromoaniline. Dùng phản ứng này để nhận biết aniline.', 'C6H5NH2 + 3Br2 → C6H2Br3NH2↓ (trắng) + 3HBr', '↓ trắng']
    },
    fe: {
      ma: [L(FE, { ppt: RUST }), 'Xuất hiện kết tủa nâu đỏ Fe(OH)3: methylamine thể hiện tính base giống NH3.', '3CH3NH2 + FeCl3 + 3H2O → Fe(OH)3↓ + 3CH3NH3Cl', '↓ nâu đỏ'],
      ea: [L(FE, { ppt: RUST }), 'Xuất hiện kết tủa nâu đỏ Fe(OH)3.', '3C2H5NH2 + FeCl3 + 3H2O → Fe(OH)3↓ + 3C2H5NH3Cl', '↓ nâu đỏ'],
      dma: [L(FE, { ppt: RUST }), 'Xuất hiện kết tủa nâu đỏ Fe(OH)3.', '3(CH3)2NH + FeCl3 + 3H2O → Fe(OH)3↓ + 3(CH3)2NH2Cl', '↓ nâu đỏ'],
      ani: [L(FE, { oil: 1 }), 'Không có kết tủa nâu đỏ: tính base của aniline quá yếu.', '', '–']
    },
    cu: {
      ma: [L(DEEP), 'Đầu tiên có kết tủa xanh Cu(OH)2; khi methylamine dư, kết tủa tan tạo dung dịch màu xanh lam thẫm (phức chất), giống với NH3.', 'CuSO4 + 2CH3NH2 + 2H2O → Cu(OH)2↓ + (CH3NH3)2SO4; Cu(OH)2 + 4CH3NH2 → [Cu(CH3NH2)4](OH)2', 'xanh thẫm'],
      ea: [L(DEEP), 'Có kết tủa xanh Cu(OH)2, sau đó tan trong ethylamine dư tạo dung dịch xanh lam thẫm.', '', 'xanh thẫm'],
      dma: [L(DEEP), 'Có kết tủa xanh Cu(OH)2, sau đó tan trong dimethylamine dư tạo dung dịch xanh lam thẫm.', '', 'xanh thẫm'],
      ani: [L(CUSUS, { oil: 1 }), 'Không có kết tủa Cu(OH)2: aniline có tính base quá yếu.', '', '–']
    },
    no2: {
      ma: [L(CLR, { gas: 1 }), 'Ở nhiệt độ thường, sủi bọt khí không màu (N2): amine béo bậc I phản ứng với nitrous acid tạo alcohol.', 'CH3NH2 + HONO → CH3OH + N2↑ + H2O', 'bọt khí N2'],
      ea: [L(CLR, { gas: 1 }), 'Ở nhiệt độ thường, sủi bọt khí N2, tạo ethanol.', 'C2H5NH2 + HONO → C2H5OH + N2↑ + H2O', 'bọt khí N2'],
      dma: [L('#fbf1c4', { oil: 1 }), 'Không sủi bọt khí N2: chỉ amine béo bậc I mới giải phóng N2. (Amine bậc II tạo hợp chất N-nitroso màu vàng, không thuộc yêu cầu của chương trình.)', '', 'không có khí'],
      ani: [L(CLR, { cold: 1 }), 'Làm lạnh ở 0 – 5 °C: aniline tan dần tạo dung dịch muối diazonium, không sủi bọt khí. Muối diazonium dùng để tổng hợp phẩm nhuộm azo.', 'C6H5NH2 + HONO + HCl →{0 – 5 °C} C6H5N2^{+}Cl^{–} + 2H2O', 'muối diazonium']
    }
  };
  function lab(sub, rg) { var r = LAB[rg][sub]; return { look: r[0], text: r[1], eq: r[2], tag: r[3] }; }

  // ================= 4. MÁY TÍNH BÀI TOÁN =================
  // Amine no, đơn chức, mạch hở C_{n}H_{2n+3}N: M = 14n + 17
  var ISO_N = { 1: [1, 1, 0, 0], 2: [2, 1, 1, 0], 3: [4, 2, 1, 1], 4: [8, 4, 3, 1], 5: [17, 8, 6, 3] }; // [tổng, bậc I, bậc II, bậc III]
  function fromM(M) {
    var n = (M - 17) / 14, k = Math.round(n);
    if (k >= 1 && Math.abs(n - k) < 0.08) return { n: k, f: (k === 1 ? 'C' : 'C' + k) + 'H' + (2 * k + 3) + 'N', iso: ISO_N[k] || null };
    return null;
  }
  function calcHCl(o) { // o.m: khối lượng amine; o.mm: khối lượng muối
    var nHCl = (o.mm - o.m) / 36.5, M = o.m / nHCl;
    return { nHCl: nHCl, M: M, id: fromM(M) };
  }
  function calcBurn(o) { // o.co2, o.h2o (mol)
    var n = (o.h2o - o.co2) / 1.5, c = o.co2 / n;
    return { n: n, c: c, nN2: n / 2, nO2: o.co2 + o.h2o / 2, id: fromM(14 * c + 17) };
  }
  function calcBr(o) { // o.m: khối lượng aniline
    var n = o.m / 93;
    return { n: n, nBr: 3 * n, mBr: 3 * n * 160, mP: n * 330 };
  }
  function calcN(o) { // o.p: % khối lượng N trong amine đơn chức
    var M = 14 * 100 / o.p;
    return { M: M, id: fromM(M) };
  }

  g.SimAmine = { ISO: ISO, BASE: BASE, sortBase: sortBase, SUBS: SUBS, RG: RG, lab: lab, fromM: fromM, calcHCl: calcHCl, calcBurn: calcBurn, calcBr: calcBr, calcN: calcN };
  if (!g.document) return;

  function $(s, el) { return (el || document).querySelector(s); }
  function eqBox(eq) { return '<div class="eq">' + C(eq) + '</div>'; }
  var BAC = ['', 'I', 'II', 'III'];

  // ---- 1. Đồng phân và tên gọi ----
  (function () {
    var root = document.getElementById('sim-iso'); if (!root) return;
    var body = $('.sim-body', root), st = { c: 'c3', b: 0 };
    body.innerHTML = '<div class="ctl"><span>① Chọn công thức phân tử</span><div id="si-c"></div></div><div class="ctl"><span>② Lọc theo bậc</span><div id="si-b"></div></div>' +
      '<div class="facts" id="si-facts"></div><div class="tbl" id="si-tbl"></div><p class="capt" id="si-note" aria-live="polite"></p>';
    LT.picks($('#si-c', body), ['c1', 'c2', 'c3', 'c4', 'ar'].map(function (k) { return { id: k, label: C(ISO[k].mf) + (k === 'ar' ? ' (có vòng benzene)' : '') }; }), st.c, function (v) { st.c = v; draw(); });
    LT.picks($('#si-b', body), [{ id: '0', label: 'Tất cả' }, { id: '1', label: 'Bậc I' }, { id: '2', label: 'Bậc II' }, { id: '3', label: 'Bậc III' }], '0', function (v) { st.b = +v; draw(); });
    function draw() {
      var d = ISO[st.c], all = d.list, cnt = [0, 0, 0, 0];
      all.forEach(function (x) { cnt[x.b]++; });
      $('#si-facts', body).innerHTML = '<div class="fact"><b>' + all.length + '</b><span>Tổng số đồng phân</span></div>' +
        [1, 2, 3].map(function (b) { return '<div class="fact"><b>' + cnt[b] + '</b><span>Bậc ' + BAC[b] + '</span></div>'; }).join('');
      var rows = all.filter(function (x) { return !st.b || x.b === st.b; });
      var isAr = st.c === 'ar';
      $('#si-tbl', body).innerHTML = '<table><thead><tr><th>#</th><th>Công thức cấu tạo</th><th>Bậc</th><th>' + (isAr ? 'Tên gốc chức / tên thường' : 'Tên gốc chức') + '</th><th>Tên thay thế</th>' + (isAr ? '<th>Amine thơm?</th>' : '') + '</tr></thead><tbody>' +
        (rows.length ? rows.map(function (x, i) {
          return '<tr><td>' + (i + 1) + '</td><td><b>' + C(x.f) + '</b></td><td class="c">' + BAC[x.b] + '</td><td>' + x.gc + '</td><td>' + x.tt + '</td>' + (isAr ? '<td class="' + (x.ar ? 'yes' : 'no') + '">' + (x.ar ? 'Có' : 'Không') + '</td>' : '') + '</tr>';
        }).join('') : '<tr><td colspan="' + (isAr ? 6 : 5) + '" class="c">Không có đồng phân bậc ' + BAC[st.b] + ' ứng với ' + C(d.mf) + '.</td></tr>') + '</tbody></table>';
      $('#si-note', body).innerHTML = C(NOTE[st.c]);
    }
    draw();
  })();

  // ---- 2. Thang lực base ----
  (function () {
    var root = document.getElementById('sim-base'); if (!root) return;
    var body = $('.sim-body', root), on = ['ani', 'nh3', 'ma', 'dma'];
    body.innerHTML = '<div class="ctl"><span>Bấm để thêm / bỏ chất cần so sánh</span><div class="picks" id="sb-p"></div></div><div class="stage" style="padding:12px 14px" id="sb-bars"></div><div class="out" id="sb-out" aria-live="polite"></div>';
    var pk = $('#sb-p', body);
    pk.innerHTML = BASE.map(function (x) { return '<button type="button" class="pick" data-id="' + x.id + '" aria-pressed="' + (on.indexOf(x.id) >= 0) + '">' + C(x.f) + '</button>'; }).join('');
    pk.addEventListener('click', function (e) {
      var b = e.target.closest('.pick'); if (!b) return;
      var id = b.getAttribute('data-id'), i = on.indexOf(id);
      if (i >= 0) on.splice(i, 1); else on.push(id);
      b.setAttribute('aria-pressed', i < 0 ? 'true' : 'false');
      draw();
    });
    function draw() {
      var s = sortBase(on);
      if (s.length < 2) { $('#sb-bars', body).innerHTML = '<p class="muted" style="margin:0">Chọn ít nhất 2 chất.</p>'; $('#sb-out', body).innerHTML = ''; return; }
      $('#sb-bars', body).innerHTML = s.map(function (x) {
        var w = 12 + x.r * 11, col = x.r < 3 ? '#c8301a' : x.r === 3 ? '#8a6d78' : x.r === 8 ? '#3b0a1a' : '#2e6fb5';
        return '<div style="display:flex;align-items:center;gap:10px;margin:6px 0"><span style="min-width:112px;font-weight:800">' + C(x.f) + '</span><span style="flex:1"><span style="display:block;height:16px;width:' + w + '%;background:' + col + ';border:2px solid #3b0a1a"></span></span></div>';
      }).join('') + '<p style="margin:8px 0 0;font-size:.8rem;color:var(--muted)">Thanh càng dài, tính base càng mạnh (chỉ so sánh thứ tự, không theo tỉ lệ).</p>';
      $('#sb-out', body).innerHTML = '<h5>Thứ tự lực base tăng dần</h5><p class="big-f" style="font-size:1.15rem">' + s.map(function (x) { return C(x.f); }).join(' &lt; ') + '</p><h5>Vì sao</h5><ul>' +
        s.map(function (x) { return '<li><b>' + C(x.f) + '</b> (' + x.name + '): ' + C(x.why) + '</li>'; }).join('') + '</ul>';
    }
    draw();
  })();

  // ---- 3. Bàn thí nghiệm ----
  (function () {
    var root = document.getElementById('sim-lab'); if (!root) return;
    var body = $('.sim-body', root), st = { s: 'ma', r: 'qt' };
    body.innerHTML = '<div class="ctl"><span>① Chọn amine</span><div id="sl-s"></div></div><div class="ctl"><span>② Chọn thuốc thử</span><div id="sl-r"></div></div>' +
      '<div class="tube-wrap"><div class="stage" id="sl-tube"></div><div class="out" id="sl-out" style="margin-top:0" aria-live="polite"></div></div>' +
      '<h5 style="margin:18px 0 6px;font-size:.78rem;letter-spacing:.08em;text-transform:uppercase;color:var(--burg-600)">Bảng tổng hợp (bấm vào ô để xem)</h5><div class="tbl" id="sl-mx"></div>';
    LT.picks($('#sl-s', body), SUBS.map(function (x) { return { id: x.id, label: x.name }; }), st.s, function (v) { st.s = v; draw(); });
    LT.picks($('#sl-r', body), RG.map(function (x) { return { id: x.id, label: C(x.name) }; }), st.r, function (v) { st.r = v; draw(); });
    function tube(k) {
      var s = '<svg viewBox="0 0 170 270" role="img" aria-label="Ống nghiệm"><defs><clipPath id="sl-clip"><path d="M60 26 V200 A25 25 0 0 0 110 200 V26 Z"/></clipPath></defs>';
      s += '<g clip-path="url(#sl-clip)"><rect x="55" y="96" width="60" height="140" fill="' + k.liq + '"/>';
      if (k.ppt) s += '<rect x="55" y="198" width="60" height="40" fill="' + k.ppt + '"/><path d="M58 199 q6 -5 12 0 t12 0 t12 0 t12 0 t12 0" fill="none" stroke="#b9a8ae" stroke-width="1.4"/>';
      if (k.oil) s += '<circle cx="72" cy="150" r="5" fill="#e8c98a" stroke="#a88a4a"/><circle cx="92" cy="128" r="4" fill="#e8c98a" stroke="#a88a4a"/><circle cx="84" cy="176" r="6" fill="#e8c98a" stroke="#a88a4a"/><circle cx="98" cy="160" r="3.5" fill="#e8c98a" stroke="#a88a4a"/>';
      if (k.gas) s += '<circle cx="74" cy="120" r="4" fill="none" stroke="#5a6b7a" stroke-width="1.5"/><circle cx="90" cy="150" r="5" fill="none" stroke="#5a6b7a" stroke-width="1.5"/><circle cx="80" cy="180" r="3.5" fill="none" stroke="#5a6b7a" stroke-width="1.5"/><circle cx="96" cy="112" r="3" fill="none" stroke="#5a6b7a" stroke-width="1.5"/><circle cx="70" cy="160" r="3" fill="none" stroke="#5a6b7a" stroke-width="1.5"/>';
      s += '</g><path d="M60 26 V200 A25 25 0 0 0 110 200 V26" fill="none" stroke="#3b0a1a" stroke-width="3"/><line x1="52" y1="26" x2="118" y2="26" stroke="#3b0a1a" stroke-width="3"/>';
      if (k.paper) s += '<rect x="118" y="40" width="14" height="96" fill="' + k.paper + '" stroke="#3b0a1a" stroke-width="2" transform="rotate(12 125 88)"/><text x="140" y="34" font-size="11" font-weight="700" fill="#3b0a1a" text-anchor="middle">quỳ</text>';
      if (k.gas) s += '<text x="85" y="18" font-size="12" font-weight="800" fill="#3b0a1a" text-anchor="middle">N₂↑</text>';
      if (k.smoke) s += '<path d="M70 20 q-6 -8 2 -14 M86 18 q-6 -8 2 -14 M100 20 q-6 -8 2 -14" fill="none" stroke="#b9a8ae" stroke-width="3" stroke-linecap="round"/>';
      if (k.cold) s += '<rect x="30" y="150" width="110" height="100" fill="#d9eefb" opacity=".55" stroke="#2e6fb5" stroke-width="2"/><text x="85" y="262" font-size="12" font-weight="800" fill="#2e6fb5" text-anchor="middle">đá · 0 – 5 °C</text>';
      return s + '</svg>';
    }
    function matrix() {
      var h = '<table class="mini-matrix"><thead><tr><th>Thuốc thử</th>' + SUBS.map(function (x) { return '<th>' + x.name + '</th>'; }).join('') + '</tr></thead><tbody>';
      RG.forEach(function (r) {
        h += '<tr><td style="text-align:left">' + C(r.name) + '</td>' + SUBS.map(function (x) {
          var on = x.id === st.s && r.id === st.r;
          return '<td class="' + (on ? 'on' : '') + '" data-s="' + x.id + '" data-r="' + r.id + '" style="cursor:pointer">' + LT.esc(lab(x.id, r.id).tag) + '</td>';
        }).join('') + '</tr>';
      });
      return h + '</tbody></table>';
    }
    function sync() {
      Array.prototype.forEach.call(body.querySelectorAll('#sl-s .pick'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-id') === st.s ? 'true' : 'false'); });
      Array.prototype.forEach.call(body.querySelectorAll('#sl-r .pick'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-id') === st.r ? 'true' : 'false'); });
    }
    function draw() {
      var x = lab(st.s, st.r), sub = SUBS.filter(function (o) { return o.id === st.s; })[0], rg = RG.filter(function (o) { return o.id === st.r; })[0];
      $('#sl-tube', body).innerHTML = tube(x.look);
      $('#sl-out', body).innerHTML = '<h5 style="text-transform:none;letter-spacing:0;font-size:.95rem">' + sub.name + ' (' + C(sub.f) + ') + ' + C(rg.full) + '</h5><p style="margin:4px 0 8px;font-weight:600">' + C(x.text) + '</p>' +
        (x.eq ? x.eq.split('; ').map(eqBox).join('') : '');
      $('#sl-mx', body).innerHTML = matrix();
    }
    body.addEventListener('click', function (e) {
      var td = e.target.closest('td[data-s]'); if (!td) return;
      st.s = td.getAttribute('data-s'); st.r = td.getAttribute('data-r'); sync(); draw();
    });
    draw();
  })();

  // ---- 4. Máy tính bài toán ----
  (function () {
    var root = document.getElementById('sim-calc'); if (!root) return;
    var body = $('.sim-body', root), tab = 'hcl';
    var TABS = [{ id: 'hcl', label: 'Amine + HCl' }, { id: 'burn', label: 'Đốt cháy amine' }, { id: 'br', label: 'Aniline + nước bromine' }, { id: 'pn', label: 'Theo % nitrogen' }];
    body.innerHTML = '<div id="sc-t"></div><div id="sc-form"></div><div class="out calc-out" id="sc-out" aria-live="polite"></div>';
    function field(id, label, val) { return '<label class="ctl"><span>' + label + '</span><input type="number" data-k="' + id + '" value="' + val + '" min="0" step="any"></label>'; }
    var FORMS = {
      hcl: '<p class="note">Amine no, đơn chức, mạch hở tác dụng vừa đủ với HCl.</p><div class="sim-row">' + field('m', 'Khối lượng amine (g)', 4.5) + field('mm', 'Khối lượng muối thu được (g)', 8.15) + '</div>',
      burn: '<p class="note">Đốt cháy hoàn toàn amine no, đơn chức, mạch hở.</p><div class="sim-row">' + field('co2', 'Số mol CO<sub>2</sub>', 0.2) + field('h2o', 'Số mol H<sub>2</sub>O', 0.35) + '</div>',
      br: '<div class="sim-row">' + field('m', 'Khối lượng aniline (g)', 9.3) + '</div>',
      pn: '<p class="note">Amine đơn chức (phân tử có 1 nguyên tử N).</p><div class="sim-row">' + field('p', 'Phần trăm khối lượng N (%)', 23.73) + '</div>'
    };
    function vals() { var o = {}; Array.prototype.forEach.call(body.querySelectorAll('[data-k]'), function (el) { o[el.getAttribute('data-k')] = parseFloat(String(el.value).replace(',', '.')); }); return o; }
    function ok(o, keys) { return keys.every(function (k) { return isFinite(o[k]) && o[k] > 0; }); }
    function li(t) { return '<li>' + t + '</li>'; }
    function idLine(id) {
      if (!id) return li('Giá trị M không ứng với amine no, đơn chức C<sub>n</sub>H<sub>2n+3</sub>N nào (kiểm tra lại số liệu hoặc amine không no / amine thơm).');
      var s = 'M = 14n + 17 → n = <b>' + id.n + '</b> → công thức <b>' + C(id.f) + '</b>';
      if (id.iso) s += '; có ' + id.iso[0] + ' đồng phân (bậc I: ' + id.iso[1] + ', bậc II: ' + id.iso[2] + ', bậc III: ' + id.iso[3] + ')';
      return li(s);
    }
    function out() {
      var o = vals(), h = '';
      if (tab === 'hcl') {
        if (!ok(o, ['m', 'mm']) || o.mm <= o.m) h = '<p class="muted">Nhập số dương, khối lượng muối phải lớn hơn khối lượng amine.</p>';
        else {
          var r = calcHCl(o);
          h = eqBox('C_{n}H_{2n+3}N + HCl → C_{n}H_{2n+3}NHCl') + '<ul class="steps">' +
            li('Bảo toàn khối lượng: m<sub>HCl</sub> = ' + F(o.mm) + ' − ' + F(o.m) + ' = <b>' + F(o.mm - o.m, 3) + ' g</b> → n<sub>HCl</sub> = ' + F(o.mm - o.m, 3) + ' : 36,5 = <b>' + F(r.nHCl, 4) + ' mol</b>') +
            li('Amine đơn chức: n<sub>amine</sub> = n<sub>HCl</sub> → M = ' + F(o.m) + ' : ' + F(r.nHCl, 4) + ' = <b>' + F(r.M, 2) + '</b>') + idLine(r.id) + '</ul>' +
            (r.id ? '<div class="result-line">Amine là <b>' + C(r.id.f) + '</b> (M = ' + (14 * r.id.n + 17) + ')</div>' : '');
        }
      } else if (tab === 'burn') {
        if (!ok(o, ['co2', 'h2o']) || o.h2o <= o.co2) h = '<p class="muted">Với amine no, đơn chức luôn có n<sub>H2O</sub> &gt; n<sub>CO2</sub>.</p>';
        else {
          var b = calcBurn(o);
          h = eqBox('C_{n}H_{2n+3}N + (6n+3)/4 O2 →{t°} nCO2 + (2n+3)/2 H2O + 1/2 N2') + '<ul class="steps">' +
            li('n<sub>amine</sub> = (n<sub>H<sub>2</sub>O</sub> − n<sub>CO<sub>2</sub></sub>) : 1,5 = (' + F(o.h2o, 4) + ' − ' + F(o.co2, 4) + ') : 1,5 = <b>' + F(b.n, 4) + ' mol</b>') +
            li('Số nguyên tử C = n<sub>CO<sub>2</sub></sub> : n<sub>amine</sub> = ' + F(o.co2, 4) + ' : ' + F(b.n, 4) + ' = <b>' + F(b.c, 3) + '</b>' + (Math.abs(b.c - Math.round(b.c)) > 0.05 ? ' (không nguyên → hỗn hợp, số C trung bình)' : '')) +
            li('n<sub>N<sub>2</sub></sub> = n<sub>amine</sub> : 2 = <b>' + F(b.nN2, 4) + ' mol</b>; bảo toàn O: n<sub>O<sub>2</sub></sub> = n<sub>CO<sub>2</sub></sub> + n<sub>H<sub>2</sub>O</sub> : 2 = <b>' + F(b.nO2, 4) + ' mol</b>') +
            (Math.abs(b.c - Math.round(b.c)) <= 0.05 ? idLine(b.id) : '') + '</ul>' +
            '<div class="result-line">n<sub>amine</sub> = <b>' + F(b.n, 4) + '</b> mol · số C ' + (Math.abs(b.c - Math.round(b.c)) <= 0.05 ? '= <b>' + Math.round(b.c) + '</b>' : 'trung bình = <b>' + F(b.c, 2) + '</b>') + '</div>';
        }
      } else if (tab === 'br') {
        if (!ok(o, ['m'])) h = '<p class="muted">Nhập khối lượng dương.</p>';
        else {
          var a = calcBr(o);
          h = eqBox('C6H5NH2 + 3Br2 → C6H2Br3NH2↓ + 3HBr') + '<ul class="steps">' +
            li('n<sub>aniline</sub> = ' + F(o.m) + ' : 93 = <b>' + F(a.n, 4) + ' mol</b>') +
            li('n<sub>Br<sub>2</sub></sub> = 3 × ' + F(a.n, 4) + ' = <b>' + F(a.nBr, 4) + ' mol</b> → m<sub>Br<sub>2</sub></sub> = <b>' + F(a.mBr, 3) + ' g</b>') +
            li('n<sub>kết tủa</sub> = n<sub>aniline</sub> → m = ' + F(a.n, 4) + ' × 330 = <b>' + F(a.mP, 3) + ' g</b> 2,4,6-tribromoaniline') + '</ul>' +
            '<div class="result-line">Khối lượng kết tủa trắng: <b>' + F(a.mP, 2) + ' g</b></div>';
        }
      } else {
        if (!ok(o, ['p']) || o.p >= 100) h = '<p class="muted">Nhập phần trăm từ 0 đến 100.</p>';
        else {
          var q = calcN(o);
          h = '<ul class="steps">' + li('Amine đơn chức có 1 nguyên tử N: M = 14 × 100 : ' + F(o.p) + ' = <b>' + F(q.M, 2) + '</b>') + idLine(q.id) + '</ul>' +
            (q.id ? '<div class="result-line">Amine là <b>' + C(q.id.f) + '</b></div>' : '');
        }
      }
      $('#sc-out', body).innerHTML = h;
    }
    function form() { $('#sc-form', body).innerHTML = FORMS[tab]; out(); }
    LT.picks($('#sc-t', body), TABS, tab, function (v) { tab = v; form(); });
    body.addEventListener('input', function (e) { if (e.target.closest('#sc-form')) out(); });
    form();
  })();
})(typeof window !== 'undefined' ? window : globalThis);
