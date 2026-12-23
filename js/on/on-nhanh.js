/* Trang ôn nhanh (tieng-anh-on-nhanh.html, vat-ly-on-nhanh.html): nút "Che nghĩa" ở danh sách từ và các ô tự kiểm tra.
   Nội dung thẻ nằm thẳng trong HTML; câu hỏi ở js/on/*-data.js (window.ONNHANH), hiển thị bằng js/render.js. */
(function (g, doc) {
  'use strict';
  var C = g.Chem, R = g.Render, D = g.ONNHANH || {};
  var Q = [], ANS = [], CHK = [], BOX = [];

  // ---------- Tự kiểm tra ----------
  function html(i) {
    var q = Q[i], h = R.questionHTML(q, i, ANS[i], CHK[i] ? 'checked' : 'open');
    h = h.replace(/(<span class="badge[^>]*>[^<]*?) · [\d,]+ đ/, '$1').replace(/\[\[(.+?)\]\]/g, '<u>$1</u>');
    if (!CHK[i] && q.type !== 'mcq') h = h.replace(/<\/article>$/, '<button type="button" class="btn small" data-act="check">Kiểm tra đáp án</button></article>');
    return h;
  }
  function right(q, a) { return C.scoreQuestion(q, a) === (q.type === 'tf' ? 1 : 0.25); }
  function tally(b) {
    var n = 0, ok = 0;
    b.ids.forEach(function (i) { if (CHK[i]) { n++; if (right(Q[i], ANS[i])) ok++; } });
    b.sum.textContent = n ? 'Đúng ' + ok + '/' + n + (n < b.ids.length ? ' câu đã làm' : ' câu') : '';
    b.again.hidden = !n;
  }
  function boxOf(i) { return BOX.filter(function (b) { return b.ids.indexOf(i) >= 0; })[0]; }
  function redraw(i) {
    var el = doc.getElementById('q' + i), t = doc.createElement('div');
    t.innerHTML = html(i);
    if (el) el.replaceWith(t.firstChild);
    tally(boxOf(i));
  }
  [].forEach.call(doc.querySelectorAll('[data-quiz]'), function (el) {
    var b = { ids: [], sum: doc.createElement('span'), again: doc.createElement('button') };
    (D[el.getAttribute('data-quiz')] || []).forEach(function (q) { b.ids.push(Q.length); Q.push(q); });
    el.innerHTML = b.ids.map(html).join('');
    var foot = doc.createElement('p');
    foot.className = 'on-tong';
    b.sum.setAttribute('role', 'status');
    b.again.type = 'button'; b.again.className = 'link'; b.again.textContent = 'Làm lại';
    b.again.addEventListener('click', function () { b.ids.forEach(function (i) { ANS[i] = undefined; CHK[i] = false; redraw(i); }); });
    foot.appendChild(b.sum); foot.appendChild(b.again); el.appendChild(foot);
    BOX.push(b); tally(b);
  });

  doc.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]'), a = t && t.closest('.q');
    if (!a) return;
    var i = +a.getAttribute('data-i'), act = t.getAttribute('data-act'), k = +t.getAttribute('data-k');
    if (CHK[i]) return;
    if (act === 'mcq') { ANS[i] = k; CHK[i] = true; }
    else if (act === 'tf') (ANS[i] = ANS[i] || [undefined, undefined, undefined, undefined])[k] = t.getAttribute('data-v') === '1';
    else if (act === 'check') CHK[i] = true;
    else return;
    redraw(i);
  });
  doc.addEventListener('input', function (e) {
    var t = e.target;
    if (t.getAttribute('data-act') === 'short') ANS[+t.closest('.q').getAttribute('data-i')] = t.value;
  });
  doc.addEventListener('keydown', function (e) {
    var t = e.target;
    if (e.key === 'Enter' && t.getAttribute && t.getAttribute('data-act') === 'short') { var i = +t.closest('.q').getAttribute('data-i'); CHK[i] = true; redraw(i); }
  });

  // ---------- Che nghĩa: chạm vào từng từ để mở ----------
  function flip(li) { var m = li.classList.toggle('mo'); li.setAttribute('aria-expanded', m ? 'true' : 'false'); }
  [].forEach.call(doc.querySelectorAll('.on-che'), function (btn) {
    var ul = btn.closest('.nv-o').querySelector('.on-tu'), lis = [].slice.call(ul.children);
    btn.addEventListener('click', function () {
      var on = ul.classList.toggle('che');
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.textContent = on ? 'Hiện nghĩa' : 'Che nghĩa';
      lis.forEach(function (li) {
        li.classList.remove('mo');
        if (on) { li.tabIndex = 0; li.setAttribute('role', 'button'); li.setAttribute('aria-expanded', 'false'); }
        else { li.removeAttribute('tabindex'); li.removeAttribute('role'); li.removeAttribute('aria-expanded'); }
      });
    });
    ul.addEventListener('click', function (e) { var li = e.target.closest('li'); if (li && ul.classList.contains('che')) flip(li); });
    ul.addEventListener('keydown', function (e) {
      if (!ul.classList.contains('che') || (e.key !== 'Enter' && e.key !== ' ') || e.target.tagName !== 'LI') return;
      e.preventDefault(); flip(e.target);
    });
  });
})(window, document);
