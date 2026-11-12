/* Giao diện dùng chung của mục Công nghệ: hình pixel (hoa anh đào, bánh răng), hoa rơi, thanh trên.
   Dùng bởi cn-reader.js, cn-hub.js, cn-exam.js, cn-hsg.js. */
(function (g) {
  'use strict';
  var FLOWER = ['....PP...PP....', '...PLLP.PLLP...', '..PLLLLPLLLLP..', '..PLLLLLLLLLP..', '...PLLLLLLLP...', '..PPLLLLLLLPP..', '.PLLLLLYLLLLLP.',
    'PLLLLLYDYLLLLLP', '.PLLLLLYLLLLLP.', '..PPLLLLLLLPP..', '...PLLLLLLLP...', '..PLLLLLLLLLP..', '..PLLLLPLLLLP..', '...PLLP.PLLP...', '....PP...PP....'];
  var COL = { P: '#ff8fb3', L: '#ffd3e2', Y: '#ffd166', D: '#9b1c40' };

  function wrap(rects) { return '<svg viewBox="0 0 15 15" aria-hidden="true" shape-rendering="crispEdges">' + rects + '</svg>'; }
  function rect(x, y, fill) { return '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + fill + '"/>'; }

  function sakura() {
    var r = '';
    FLOWER.forEach(function (row, y) { for (var x = 0; x < row.length; x++) { var c = COL[row.charAt(x)]; if (c) r += rect(x, y, c); } });
    return wrap(r);
  }
  // Bánh răng 15×15 cùng bảng màu hoa anh đào, sinh bằng mã
  function gear() {
    var C = 7, r = '', x, y;
    function body(px, py) {
      var dx = px - C, dy = py - C, d = Math.sqrt(dx * dx + dy * dy);
      if (d <= 5.2) return true;
      if (d <= 7.4) { var m = ((Math.atan2(dy, dx) * 180 / Math.PI) + 360) % 45; return m < 11.5 || m > 33.5; }
      return false;
    }
    for (y = 0; y < 15; y++) {
      for (x = 0; x < 15; x++) {
        if (!body(x, y)) continue;
        var d = Math.sqrt((x - C) * (x - C) + (y - C) * (y - C)), fill;
        if (d <= 1.6) fill = COL.D;
        else if (d <= 2.7) fill = COL.Y;
        else if (!body(x - 1, y) || !body(x + 1, y) || !body(x, y - 1) || !body(x, y + 1)) fill = COL.P;
        else fill = COL.L;
        r += rect(x, y, fill);
      }
    }
    return wrap(r);
  }
  function petals() {
    var h = '<div class="petals" aria-hidden="true">';
    for (var i = 0; i < 16; i++) {
      h += '<i style="--x:' + (3 + (i * 37) % 94) + '%;--s:' + (6 + (i * 5) % 9) + 'px;--d:' + (9 + (i * 7) % 8) + 's;--l:-' + ((i * 3) % 12) + 's;--dx:' + ((i % 2 ? 1 : -1) * (30 + (i * 11) % 60)) + 'px"></i>';
    }
    return h + '</div>';
  }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  function link(href, label) { return '<a class="link" href="' + href + '" style="color:#fff">' + label + '</a>'; }
  // Nút "Tài khoản" do gate.js xử lý (data-g="acct"); gate.js chỉ chèn một lần nên trang vẽ lại thanh trên phải tự kèm
  function acct() {
    return g.Backend && g.Backend.enabled ? '<button class="link" type="button" data-g="acct" style="color:#fff;background:none;border:0;cursor:pointer;font:inherit">Tài khoản</button>' : '';
  }
  // sub: chữ nhỏ cạnh tên; right: HTML các liên kết/nút bên phải; noAcct: bỏ nút Tài khoản (màn làm bài cần chỗ cho đồng hồ và nút nộp)
  function topbar(sub, right, noAcct) {
    return '<header class="topbar"><div class="wrap topbar-in"><a class="logo" href="index.html" style="color:inherit;text-decoration:none">' + sakura() + '<span>Công nghệ' +
      (sub ? '<small>' + g.CN.esc(sub) + '</small>' : '') + '</span></a><div class="tb-right">' + (noAcct ? '' : acct()) + (right || '') + '</div></div></header>';
  }
  function footer(left, right) {
    return '<footer class="foot"><div class="wrap"><span>' + left + '</span><span>' + (right || 'Nội dung soạn theo Chương trình GDPT 2018 (bám sách Kết nối tri thức), hãy đối chiếu SGK và giáo viên khi cần.') + '</span></div></footer>';
  }

  g.CNUI = { sakura: sakura, gear: gear, petals: petals, two: two, link: link, topbar: topbar, footer: footer };
})(window);
