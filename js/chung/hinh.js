/* Hình pixel dùng chung: quái của từng môn, bông đào, biểu tượng. Mỗi hình là lưới ký tự, một ký tự một ô màu.
   Hinh.quai('hoa', 'ngu')  quái môn Hóa; trạng thái 'thuc' | 'gat' | 'ngu' (Luu.quai(id) tính sẵn theo lần học gần nhất)
   Hinh.icon('phieu')       biểu tượng 16 x 16
   Hinh.hoaTo()             bông đào phóng to ở đầu trang
   Hinh.dongHoa(n)          n bông mọc trên dòng kẻ, bông đầu sát con quái
   Thêm môn: thêm một lưới 16 x 16 vào Q. E = mắt (hai ô 2 x 2), M = miệng. */
(function (g, doc) {
  'use strict';
  // Gộp ô liền nhau cùng màu thành một đường, mỗi màu một <path>
  function ve(luoi, mau, lop) {
    var d = {}, tt = [];
    luoi.forEach(function (r, y) { for (var x = 0, n; x < r.length; x += n) { var c = r.charAt(x); n = 1; while (r.charAt(x + n) === c) n++; if (mau[c]) { if (!d[c]) { d[c] = ''; tt.push(c); } d[c] += 'M' + x + ' ' + y + 'h' + n + 'v1h-' + n + 'z'; } } });
    return '<svg' + (lop ? ' class="' + lop + '"' : '') + ' viewBox="0 0 ' + luoi[0].length + ' ' + luoi.length + '" shape-rendering="crispEdges" aria-hidden="true">' + tt.map(function (c) { return '<path ' + (c === 'k' ? 'class="v" style="--k:' : 'style="fill:') + mau[c] + '" d="' + d[c] + '"/>'; }).join('') + '</svg>';
  }

  // ---------- Quái ----------
  // nen: màu nằm dưới mắt khi nhắm; sang, toi, nham: màu đốm sáng, tròng mắt, vạch mắt nhắm (bỏ trống thì trắng, k, k)
  var Q = {
    hoa: { nen: 'b', c: { k: '#5c1732', n: '#c08a5b', g: '#fbe7ef', w: '#ffffff', b: '#ff8fb3', h: '#ffc2d6', s: '#e8668f' }, r: ['......kkkk......', '.....knnnnk.....', '.....knnnnk.....', '......kkkk......', '......kwgk......', '......kwgk......', '.....kwgggk.....', '....kwgggggk....', '...kwgggggggk...', '..kbbbbbbbbbbk..', '..kbEEbbbbEEsk..', '.kbhEEbbbbEEbsk.', '.kbhbbbMMbbbbsk.', '.kbbbbbbbbbbssk.', '..kssssssssssk..', '...kkkkkkkkkk...'] },
    ly: { nen: 'r', c: { k: '#5a1020', r: '#ef5b66', h: '#ff9a98', s: '#c93a4b', w: '#ffffff', g: '#b9b3c4' }, r: ['................', '....kkkkkkkk....', '...krrrrrrrrk...', '..krhhrrrrrrsk..', '.krhrrrrrrrrrsk.', '.krhrrrrrrrrrsk.', '.krrEErrrrEErsk.', '.krrEErrrrEErsk.', '.krrrrrMMrrrrsk.', '.krrrrkkkkrrrsk.', '.krrrk....krrsk.', '.krrsk....krrsk.', '.kkkkk....kkkkk.', '.kwwgk....kwwgk.', '.kwwgk....kwwgk.', '.kkkkk....kkkkk.'] },
    sinh: { nen: 'b', c: { k: '#1f4a3a', b: '#8fd6a8', h: '#c9f0d3', s: '#5fb184', t: '#e9c46a' }, r: ['......kkkk......', '....kkbbbbkk....', '...khhbbbbbbk...', '..khbbbbbbbbsk..', '..kbEEbbbbEEsk..', '..kbEEbbbbEEsk..', '..kbbbbMMbbbsk..', '...kbbbbbbssk...', '....kksssskk....', '......kttk......', '......kttk......', '....kkkttkkk....', '...k..kkkk..k...', '..k..k....k..k..', '..k..k....k..k..', '.kk.kk....kk.kk.'] },
    su: { nen: 'y', c: { k: '#5b3410', y: '#eec065', h: '#ffe3a1', s: '#c98f38', o: '#b0782a' }, r: ['................', '.kkkkkkkkkkkkkk.', 'khhyyyyyyyyyyysk', 'kyoyoyoyoyoyoysk', '.kssssssssssssk.', '..kkkkkkkkkkkk..', '..khyyyyyyyysk..', '..kyEEyyyyEEsk..', '..kyEEyyyyEEsk..', '..kyyyyMMyyysk..', '...kyyyyyyysk...', '...kyoyoyoysk...', '..khyyyyyyyysk..', '.khyyyyyyyyyysk.', '.kssssssssssssk.', '..kkkkkkkkkkkk..'] },
    dia: { nen: 'b', c: { k: '#1f3f5e', b: '#8cc7ea', h: '#c5e5f7', a: '#93cf8d', s: '#5a9fca', n: '#c08a5b' }, r: ['.....kkkkkk.....', '...kkhhbbaakk...', '..khhbbbbaaaak..', '.khaabbbbbaaask.', '.kaaabbbbbbaask.', 'khaaEEbbbbEEbbsk', 'kbaaEEbbbbEEbbsk', 'kbbabbbMMbbbbbsk', 'kbbbbbbbbbbaabsk', '.kbbaabbbbaaask.', '.kbaaabbbbbassk.', '..kkaabbbbsskk..', '....kkkkkkkk....', '......knnk......', '....kknnnnkk....', '....kkkkkkkk....'] },
    anh: { nen: 'r', c: { k: '#4a1d2c', r: '#ff8a70', h: '#ffc0ab', g: '#7fcf9a', s: '#4fa477', y: '#f6c453', b: '#7fb8e6' }, r: ['......kkkkk.....', '....kkrrrrrk....', '...krhhrrrrrk...', '...krEErrrrrk...', '.kkkrEErrrrrk...', 'kyyykrrrrrrrrk..', 'kykykrrrrrrrrk..', '.kkkrrrrrkkkkk..', '..krrrrrkggggsk.', '..krrrrrkgggggsk', '..krrrrrkggggssk', '..krrrrrrkggssk.', '...krrrrrrkkkk..', '....kkkkkkkbbk..', '.....kyk.kykbbk.', '.............kk.'] },
    van: { nen: 'b', c: { k: '#33163f', b: '#a98ad0', h: '#d6c4ec', s: '#7f5fae', w: '#ffffff', g: '#ffd3e2', c: '#c08a5b' }, r: ['.............kk.', '...........kkwk.', '..........kwwgk.', '.........kwwgk..', '.........kwgk...', '....kkkkkkwk....', '....kccccckk....', '.....kkkkkk.....', '...kkhhbbbbkk...', '..khhbbbbbbbsk..', '..kbEEbbbbEEsk..', '..kbEEbbbbEEsk..', '..kbbbbMMbbbsk..', '..kbbbbbbbbssk..', '..kssssssssssk..', '...kkkkkkkkkk...'] },
    gdqp: { nen: 'f', c: { k: '#2c3b1c', g: '#9dbb6b', h: '#cfe0a4', s: '#718f46', y: '#ffd166', f: '#ffd9c2' }, r: ['................', '.....kkkkkk.....', '....khhggggk....', '...khhggggggk...', '..khgggyyggggk..', '..kgggyyyygggk..', '..kggggyygggsk..', '.kgggggggggggsk.', 'kggsssssssssssgk', '.kkkkkkkkkkkkkk.', '...kfEEffEEfk...', '...kfEEffEEfk...', '...kfffMMfffk...', '....kffffffk....', '....kkkkkkkk....', '....kk....kk....'] },
    cn: { nen: 'd', sang: '#ffe9a8', toi: '#ffe9a8', nham: '#ffe9a8', c: { k: '#33304a', b: '#b8b6d6', h: '#e4e3f3', s: '#8f8cb8', d: '#3f3c5c', y: '#ffd166', o: '#ff8fb3' }, r: ['.......oo.......', '.......kk.......', '..kkkkkkkkkkkk..', '.khhbbbbbbbbbsk.', '.khkkkkkkkkkksk.', '.kbkddddddddksk.', 'kkbkdEEddEEdkskk', 'kkbkdEEddEEdkskk', '.kbkdddMMdddksk.', '.kbkkkkkkkkkksk.', '.kbbbbbbbbbbssk.', '..kkkkkkkkkkkk..', '....kbbyybsk....', '..kkkbbbbbskkk..', '..kk.kkkkkk.kk..', '....kkk..kkk....'] },
    qa: { nen: 'b', c: { k: '#5c1732', b: '#ffe6ee', p: '#ffb3cb', n: '#ff8fb3', r: '#d6336c', s: '#f6c6d6' }, r: ['................', '..kk........kk..', '.kbbk......kbbk.', '.kbpbkkkkkkbpbk.', '.kbbbbbbbbbbbbk.', '.kbbbbbbbbbbbbk.', 'kbbbEEbbbbEEbbbk', 'kbbbEEbbbbEEbbbk', 'kbppbbbnnbbbppbk', '.kbbbbbMMbbbbbk.', '..kkbbbbbbbbkk..', '..krrkrrrrkrrk..', '..krrrkrrkrrrk..', '..krrkbbbbkrrk..', '...kkbbbbbskk...', '....kkkkkkkk....'] },
    sat: { nen: 'w', c: { k: '#2f4a1c', b: '#b5d86b', h: '#dcf0a8', s: '#86ad45', y: '#7a1633', w: '#ffffff' }, r: ['................', '...k....k.......', '...kk..kk.......', '..kkkkkkkk......', '.khhbbbbbbk.....', 'khyyyybyyyyk....', 'kbyEEyyyEEyk....', 'kbyEEybyEEykkk..', 'kbyyyybyyyykbsk.', 'kbbbbMMbbbbkbbsk', '.kbbbbbbbbskbbsk', '..kksssssskbbbsk', '....kkkkkkkbbssk', '....khbbbbbbbsk.', '....kssssssssk..', '.....kkkkkkkk...'] },
    zh: { nen: 'k', toi: '#170c11', nham: '#ffffff', c: { k: '#3a2230', w: '#fffafc', s: '#e6d3dc', n: '#3a2230' }, r: ['................', '.kkk........kkk.', 'kkkkkkkkkkkkkkkk', 'kkkkwwwwwwwwkkkk', '.kkwwwwwwwwwwkk.', '..kwwwwwwwwwwk..', '.kwkkkkwwkkkkwk.', '.kwkEEkwwkEEkwk.', '.kwkEEkwwkEEkwk.', '.kwwkkwnnwkkwwk.', '.kwwwwwMMwwwwsk.', '..kwwwwwwwwwsk..', '...kkkkkkkkkk...', '..kkkwwwwwskkk..', '..kkkwwwwwskkk..', '...kkkkkkkkkk...'] }
  };
  // Đổi E, M thành ô màu theo trạng thái: 1 đốm sáng, 2 tròng mắt, 3 vạch mắt nhắm
  function quai(id, tt, lop) {
    var q = Q[id]; if (!q) return '';
    var r = q.r.map(function (d, y) {
      return d.replace(/[EM]/g, function (c, x) {
        if (c === 'M') { var ben = d.charAt(x - 1) === 'M' ? d.charAt(x - 2) : d.charAt(x - 1); return tt === 'ngu' ? ben : q.toi && id === 'cn' ? '2' : 'k'; }
        var tren = q.r[y - 1].charAt(x) !== 'E', trai = d.charAt(x - 1) !== 'E';
        if (tt === 'ngu') return tren ? q.nen : '3';
        if (tt === 'gat') return tren ? q.nen : trai ? '1' : '2';
        return tren && trai ? '1' : '2';
      });
    }), mau = { 1: q.sang || '#ffffff', 2: q.toi || q.c.k, 3: q.nham || q.c.k };
    Object.keys(q.c).forEach(function (k) { mau[k] = q.c[k]; });
    return ve(r, mau, 'quai' + (lop ? ' ' + lop : ''));
  }

  // Cách gọi con quái trong câu chữ. Quiz của một người thì không gọi bằng tên người đó
  function goi(id, ngan) { return id === 'qa' ? 'Mèo con' : 'Quái ' + ngan.replace(/ 1[02].*$/, ''); }

  // ---------- Bông đào ----------
  var HOA = ['....PP...PP....', '...PLLP.PLLP...', '..PLLLLPLLLLP..', '..PLLLMLMLLLP..', '...PLLMLMLLP...', '..PPLLLMLLLPP..', '.PLLMMLYLMMLLP.', 'PLLLLLYDYLLLLLP', '.PLLMMLYLMMLLP.', '..PPLLLMLLLPP..', '...PLLMLMLLP...', '..PLLLMLMLLLP..', '..PLLLLPLLLLP..', '...PLLP.PLLP...', '....PP...PP....'];
  function hoaTo(lop) { return ve(HOA, { P: 'var(--b-vien)', L: 'var(--b-canh)', M: 'var(--b-gan)', Y: 'var(--b-nhuy)', D: 'var(--b-tam)' }, 'hoa-to' + (lop ? ' ' + lop : '')); }
  // Bông nhỏ trên dòng kẻ và trên phiếu là ảnh nền của class .bong, ba sắc độ cho đỡ đều
  var SAC = [['#ff8fb3', '#ffd3e2', '#ffb9ce'], ['#ff9fbe', '#ffe3ec', '#ffc9d9'], ['#f2769f', '#ffbfd3', '#ff9dbb']];
  function anh(s) { return 'url("data:image/svg+xml,' + encodeURIComponent(s.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')) + '")'; }
  if (doc && doc.head) {
    var st = doc.createElement('style');
    st.textContent = SAC.map(function (m, i) { return (i ? '.bong.b' + (i + 1) : '.bong,.ph-c .no::before') + '{background-image:' + anh(ve(HOA, { P: m[0], L: m[1], M: m[2], Y: '#ffd166', D: '#9b1c40' })) + '}'; }).join('');
    doc.head.appendChild(st);
  }
  /* Số bông vẽ ra: ít câu thì mỗi câu một bông, nhiều thì dày dần rồi đầy cành. tuoi: 1 là mới học, dưới 1 là bỏ lâu nên rụng bớt.
     dai: chỗ trống trên dòng, co: cạnh một bông (px). Đầy hàng dưới thì mọc tầng hai, tầng ba so le phía trên. */
  function soBong(n, dai, co, tuoi) {
    var hang = Math.floor((dai - co) / (co * 0.72)) + 1, cho = Math.round(hang * 2.6); if (!n || hang < 1) return { hang: 1, so: 0 };
    var so = n <= 5 ? Math.min(n, cho) : Math.min(cho, Math.max(5, Math.round(cho * (1 - Math.exp(-n / (cho * 2))))));
    return { hang: hang, so: Math.max(1, Math.round(so * (tuoi === undefined ? 1 : tuoi))) };
  }
  function dongHoa(n, dai, co, tuoi) {
    var buoc = co * 0.72, s = soBong(n, dai, co, tuoi), h = '';
    for (var i = 0; i < s.so; i++) {
      var tang = Math.floor(i / s.hang), k = i % s.hang, x = k * buoc + (tang === 1 ? buoc / 2 : 0), y = [0, 5, 2, 8, 3, 6, 1, 7][(i * 3 + tang) % 8] / 20 * co + tang * co * 0.52 - co * 0.3;
      h += '<i class="bong' + ['', ' b2', '', ' b3', ' b2'][(i * 2 + tang) % 5] + '" style="right:' + x.toFixed(1) + 'px;bottom:' + y.toFixed(1) + 'px;--i:' + i + '"></i>';
    }
    return h;
  }

  // ---------- Biểu tượng ----------
  var MI = { k: '#5a1028', w: '#ffffff', p: '#ffc2d6', r: '#ff8fb3', c: '#f3b6ca', d: '#2a0a14', y: '#ffd166', g: '#8fd6a8', b: '#8cc7ea', n: '#3a2f36' };
  var I = {
    the: ['................', '....kkkkkkkkkk..', '....krrrrrrrrk..', '..kkkkkkkkkkrk..', '..kwwwwwwwwkrk..', '..kwrrrrrwwkrk..', '..kwwwwwwwwkrk..', '..kwccccccwkrk..', '..kwwwwwwwwkrk..', '..kwccccwwwkrk..', '..kwwwwwwwwkrk..', '..kwccccccwkkk..', '..kwwwwwwwwk....', '..kkkkkkkkkk....', '................', '................'],
    vo: ['................', '.kkkkkkkkkkkk...', '.kwwwwwwwwwwkkk.', '.kwccccccwwwkrk.', '.kwwwwwwwwwwkrk.', '.kwccccwwwwwkkk.', '.kwwwwwwwwwwkyk.', '.kwcccccccwwkyk.', '.kwwwwwwwwwwkkk.', '.kwcccccwwwwkgk.', '.kwwwwwwwwwwkgk.', '.kwccccccwwwkkk.', '.kwwwwwwwwwwk...', '.kkkkkkkkkkkk...', '................', '................'],
    phieu: ['................', '..kkkkkkkkkkkk..', '..kdwwwwwwwwdk..', '..kwwwwwwwwwwk..', '..kwrwnwrwrwwk..', '..kwwwwwwwwwwk..', '..kwnwrwrwrwwk..', '..kwwwwwwwwwwk..', '..kwrwrwrwnwwk..', '..kwwwwwwwwwwk..', '..kwrwnwrwrwwk..', '..kwwwwwwwwwwk..', '..kdwwwwwwwwdk..', '..kkkkkkkkkkkk..', '................', '................'],
    choi: ['................', '................', '................', '...kkkk..kkkk...', '..krrrrkkrrrrk..', '.krrkrrrrrrrrrk.', '.krkkkrrrrryrrk.', '.krrkrrrrryrrrk.', '.krrrrrrrrrrrrk.', '.krrrrkkkkrrrrk.', '.krrrk....krrrk.', '..kkk......kkk..', '................', '................', '................', '................']
  };
  function icon(t, lop) { return I[t] ? ve(I[t], MI, lop || 'icon') : ''; }

  // Trang lý thuyết, ôn nhanh (HTML tĩnh): <section class="hero" data-quai="van"> thì con quái đứng ở góc, đang gà gật vì có người học.
  // <script src="js/chung/hinh.js" data-hoc="van"> ghi lại là môn này vừa được học
  function dan() {
    var h = doc.querySelector('.hero[data-quai] .wrap'), the = doc.querySelector('script[data-hoc]');
    if (h) h.insertAdjacentHTML('beforeend', '<div class="hero-quai">' + quai(h.parentNode.getAttribute('data-quai'), 'gat') + '</div>');
    if (the) try { g.localStorage.setItem('mon.' + the.getAttribute('data-hoc') + '.luc', String(Date.now())); } catch (e) { /* bị chặn thì thôi */ }
  }
  if (doc && doc.querySelector) { if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', dan); else dan(); }

  g.Hinh = { ve: ve, quai: quai, goi: goi, hoaTo: hoaTo, dongHoa: dongHoa, soBong: soBong, icon: icon, Q: Q, HOA: HOA };
})(window, typeof document === 'undefined' ? null : document);
