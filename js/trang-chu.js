/* Trang chủ: hoa và quái trên dòng của từng môn, bài đang làm dở. Chỉ đọc localStorage, không nạp kho câu. */
(function (g, doc) {
  'use strict';
  var L = g.Luu, U = g.Khung, H = g.Hinh, ds = [];
  doc.querySelector('.nha .to .wrap').insertAdjacentHTML('beforeend', H.hoaTo());
  // Mọi môn đo hoa bằng cành ngắn nhất trong danh sách, để nhìn là so được môn nào học nhiều hơn
  function daiChung() { return Math.min.apply(null, U.$$('.mons:first-of-type .bongs').map(function (b) { return b.clientWidth; }).filter(Boolean).concat(560)); }
  var trong = U.$$('.mon-o').map(function (o) {
    var id = o.getAttribute('data-mon'), q = L.quai(id), nho = U.$('small', o);
    if (q.sai && nho) { nho.className = 'sai'; nho.textContent = q.sai + ' câu sai'; }
    o.insertAdjacentHTML('beforeend', '<span class="bongs"></span>' + H.quai(id, q.tt) + (q.tt === 'ngu' ? '<i class="zz" aria-hidden="true">z</i>' : '') +
      '<span class="an">' + (q.bong ? ', ' + q.bong + ' câu đã đúng' : '') + (q.tt === 'ngu' ? ', quái đang ngủ' : q.ngay === null ? '' : ', ' + q.ngay + ' ngày chưa ôn') + '</span>');
    return { id: id, q: q, el: U.$('.bongs', o) };
  });
  // Bông nào mới có từ lần mở trang chủ trước thì nở lần lượt
  trong.forEach(function (x) {
    var cu = +L.doc('mon.' + x.id + '.thay', 0) || 0;
    U.canh(x.el, { n: x.q.bong, tuoi: x.q.tuoi, moi: Math.max(0, x.q.bong - cu), dai: daiChung });
    if (x.q.bong !== cu) L.ghi('mon.' + x.id + '.thay', x.q.bong);
  });
  U.$('.nha-quai').innerHTML = ['ly', 'hoa', 'su', 'anh', 'cn', 'dia', 'gdqp', 'sinh', 'van'].map(function (id) { return H.quai(id, 'thuc'); }).join('');

  // Bài đang làm dở: mỗi môn chỉ hiện bài mới nhất, vì đường dẫn #lam mở lại đúng bài đó
  g.MON.ds.forEach(function (d) {
    var dang = L.doc('mon.' + d.id + '.do', {}), v = Object.keys(dang || {}).map(function (k) { return dang[k]; }).filter(function (x) { return x && x.de && x.luc; }).sort(function (a, b) { return b.luc - a.luc; })[0];
    if (v) ds.push({ d: d, v: v });
  });
  ds = ds.sort(function (a, b) { return b.v.luc - a.v.luc; }).slice(0, 3); if (!ds.length) return;
  var box = doc.getElementById('lam-do'); box.hidden = false;
  box.innerHTML = '<h2>Đang làm dở</h2>' + ds.map(function (x) {
    return '<div class="do-o"><span><b>' + U.esc(x.v.de.ten) + '</b> ' + U.esc(x.d.ten) + '<small>' + x.v.lam + '/' + x.v.so + ' câu</small></span><a class="btn small" href="' + x.d.trang + '#lam">Làm tiếp</a></div>';
  }).join('');
})(window, document);
