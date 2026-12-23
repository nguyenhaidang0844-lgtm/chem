/* Đèn bàn: bật là nền sáng, tắt là nền tối. Mặc định bật, chỉ đổi khi bấm nút đèn; lựa chọn nhớ trên máy.
   Nạp trong <head> của mọi trang, trước CSS, để trang tối không chớp trắng lúc mở.
   Trang nào vẽ thanh đầu trang bằng JS thì chèn Den.nut() vào .tb-right; trang HTML tĩnh thì nút tự được thêm. */
(function (g, doc) {
  'use strict';
  var KHOA = 'mon.den', goc = doc.documentElement, mauGoc = null;
  function tat() { return goc.getAttribute('data-den') === 'tat'; }
  function doc1() { try { return g.localStorage.getItem(KHOA); } catch (e) { return null; } }
  function mau() { // thanh trình duyệt trên điện thoại theo màu đầu trang
    var m = doc.querySelector('meta[name="theme-color"]'); if (!m) return;
    if (mauGoc === null) mauGoc = m.getAttribute('content');
    m.setAttribute('content', tat() ? (mauGoc === '#ffffff' ? '#1c0c13' : '#4a1730') : mauGoc);
  }
  function dat(v) { if (v === 'tat') goc.setAttribute('data-den', 'tat'); else goc.removeAttribute('data-den'); }
  dat(doc1());

  // Đèn bàn pixel. b = bóng, đổi màu theo bật hay tắt (css/style.css)
  var HINH = '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">' +
    '<path class="d-k" d="M11 1h3v1h-3zM10 2h1v1h-1zM14 2h1v2h-1zM9 3h1v1h-1zM11 3h2v1h-2zM8 4h1v1h-1zM12 4h1v1h-1zM13 4h1v1h-1zM5 4h3v1h-3zM4 5h1v1h-1zM10 5h1v1h-1zM3 6h1v1h-1zM10 6h1v1h-1zM2 7h1v1h-1zM10 7h1v1h-1zM1 8h1v1h-1zM10 8h1v1h-1zM1 9h10v1h-10zM12 5h1v8h-1zM8 13h7v1h-7z"/>' +
    '<path class="d-c" d="M5 5h5v1h-5zM4 6h6v1h-6zM3 7h7v1h-7zM2 8h8v1h-8zM11 2h3v1h-3zM10 3h1v1h-1zM9 4h2v1h-2z"/>' +
    '<path class="d-b" d="M3 10h6v1h-6zM4 11h4v1h-4z"/></svg>';
  function nut() { return '<button class="den" type="button" data-den-nut aria-pressed="' + tat() + '" aria-label="Nền tối" title="Bật, tắt đèn">' + HINH + '</button>'; }
  function them() { // trang HTML tĩnh
    mau();
    var b = doc.querySelector('.topbar .tb-right'); if (b && !b.querySelector('[data-den-nut]')) b.insertAdjacentHTML('beforeend', nut());
  }
  function doi() {
    dat(tat() ? 'bat' : 'tat');
    try { g.localStorage.setItem(KHOA, tat() ? 'tat' : 'bat'); } catch (e) { /* bị chặn thì chỉ đổi cho lần này */ }
    Array.prototype.forEach.call(doc.querySelectorAll('[data-den-nut]'), function (b) { b.setAttribute('aria-pressed', tat()); });
    mau();
  }
  doc.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-den-nut]')) doi(); });
  g.addEventListener('storage', function (e) { if (e.key === KHOA) { dat(e.newValue); mau(); } });
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', them); else them();
  g.Den = { tat: tat, doi: doi, nut: nut };
})(window, document);
