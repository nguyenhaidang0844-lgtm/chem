/* Hiển thị câu hỏi (dùng cho làm bài, luyện tập, xem lại, trò chơi).
   Câu có q.chu = 'thuong' thì viết chữ thường (C.text), còn lại theo kiểu công thức (C.chem: C4H8O2 tự hạ chỉ số). */
(function (g) {
  'use strict';
  var C = g.Chem, L = ['A', 'B', 'C', 'D'];
  function kieu(q) { return q.chu === 'thuong' ? C.text : C.chem; }
  function attr(s) { return C.esc(s).replace(/"/g, '&quot;'); }
  // Nét bút chì khoanh quanh chữ cái phương án, và quanh chữ Đúng / Sai
  var KHOANH = '<svg class="khoanh" viewBox="0 0 48 48" aria-hidden="true"><path pathLength="1" d="M31 5C18 1 5 10 4 24c-1 12 9 20 21 19 12-1 20-10 19-22C43 10 33 3 19 6"/></svg>';
  var KHOANH_DAI = '<svg class="khoanh" viewBox="0 0 80 46" aria-hidden="true"><path pathLength="1" d="M52 4C28 0 4 8 3 23c-1 13 17 20 38 19 21-1 37-9 36-21C76 9 53 2 27 6"/></svg>';

  function explainBlock(q, F) {
    var t = q.explain, y = '';
    if (q.type === 'tf') y = '<ul class="giai-y">' + q.items.map(function (it, i) { return '<li><b>' + String.fromCharCode(97 + i) + '</b><span><strong class="' + (it.a ? 'dung">Đúng' : 'sai">Sai') + '</strong>' + (it.explain ? ' ' + F(it.explain) : '') + '</span></li>'; }).join('') + '</ul>';
    if (q.type === 'mcq' && !t) t = 'Đáp án đúng: ' + L[q.correct] + '.';
    if (!t && !y) return '';
    return '<div class="explain"><b>Lời giải</b>' + (t ? '<div>' + F(t) + '</div>' : '') + y + '</div>';
  }

  // Đoạn văn có chỗ trống (điền cụm từ): q.seg = [chữ, { key }, chữ…]
  function clozeHTML(q, ans, checked, F) {
    var n = 0, a = ans || [], h = '<div class="qtext dien">';
    q.seg.forEach(function (s) {
      if (typeof s === 'string') { h += F(s); return; }
      var v = a[n] || '', ok = checked && C.sameWords(v, s.key);
      h += '<input type="text" class="' + (checked ? (ok ? 'dung' : 'sai') : '') + '" data-act="blank" data-k="' + n + '" aria-label="Chỗ trống ' + (n + 1) + '" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="(' + (n + 1) + ')" value="' + attr(v) + '"' +
        (checked ? ' disabled' : '') + ' style="width:min(100%,' + Math.max(8, s.key.length + 3) + 'ch)">';
      if (checked && !ok) h += ' <b class="dap">' + F(s.key) + '</b>';
      n++;
    });
    h += '</div>';
    if (!checked) h += '<details class="goi-y"><summary>Gợi ý: danh sách cụm từ</summary><p>' + q.bank.map(F).join(' · ') + '</p></details>';
    return h;
  }

  // state: 'open' (đang làm), 'checked' (đã kiểm tra / xem lại). opt.khongDiem: nhãn kết quả không kèm số điểm
  function questionHTML(q, i, ans, state, opt) {
    var F = kieu(q), checked = state === 'checked';
    var h = '<article class="q" id="q' + i + '" data-i="' + i + '" data-so="' + (i + 1) + '"><div class="qhead"><span class="qnum">Câu ' + (i + 1) + '</span>';
    if (checked) {
      var s = C.scoreQuestion(q, ans), full = C.fullScore(q);
      var cls = s >= full - 1e-9 ? 'ok' : (s > 0 ? 'part' : (C.isAnswered(q, ans) ? 'bad' : 'skip'));
      var label = { ok: 'Đúng', part: 'Đúng một phần', bad: 'Sai', skip: 'Chưa làm' }[cls];
      h += '<span class="badge ' + cls + '">' + label + (opt && opt.khongDiem ? '' : ' · ' + C.fmt(s) + ' đ') + '</span>';
    }
    if (q.nhan) h += '<span class="qnhan">' + C.esc(q.nhan) + '</span>';
    h += '</div>';
    if (q.doan) h += '<div class="qdoan">' + F(q.doan) + '</div>';
    if (q.type === 'cloze') return h + (q.text ? '<div class="qtext"><b>' + F(q.text) + '</b></div>' : '') + clozeHTML(q, ans, checked, F) + '</article>';
    h += '<div class="qtext">' + F(q.text) + '</div>';
    if (q.img) h += '<figure class="qimg"><img src="' + C.esc(q.img.src) + '" alt="' + attr(q.img.alt || '') + '"></figure>';

    (q.tables || []).forEach(function (t) {
      function row(tag, r) { return '<tr>' + r.map(function (c) { return '<' + tag + '>' + F(c) + '</' + tag + '>'; }).join('') + '</tr>'; }
      h += '<div class="tablewrap qbang"><table><thead>' + row('th', t.head) + '</thead><tbody>' + t.rows.map(function (r) { return row('td', r); }).join('') + '</tbody></table></div>';
    });

    if (q.type === 'mcq') {
      h += '<div class="opts">';
      q.options.forEach(function (o, k) {
        var c = 'opt';
        if (ans === k) c += ' sel';
        if (checked && k === q.correct) c += ' right';
        if (checked && ans === k && k !== q.correct) c += ' wrong';
        h += '<button type="button" class="' + c + '" data-act="mcq" data-k="' + k + '"' + (checked ? ' disabled' : ' aria-pressed="' + (ans === k) + '"') + '><b>' + L[k] + (ans === k ? KHOANH : '') + '</b><span>' + F(o) + '</span></button>';
      });
      h += '</div>';
    } else if (q.type === 'tf') {
      h += '<div class="tf">';
      q.items.forEach(function (it, k) {
        var a = ans ? ans[k] : undefined, rc = '', y = String.fromCharCode(97 + k);
        if (checked) rc = a === it.a ? ' right' : ' wrong';
        function nut(v, ten) {
          return '<button type="button" class="tfb' + (a === v ? ' sel' : '') + '" data-act="tf" data-k="' + k + '" data-v="' + (v ? 1 : 0) + '" aria-label="Ý ' + y + ': ' + ten + '"' + (checked ? ' disabled' : ' aria-pressed="' + (a === v) + '"') + '>' + ten + (a === v ? KHOANH_DAI : '') + '</button>';
        }
        h += '<div class="tfrow' + rc + '"><div class="tftext"><b>' + y + '</b> ' + F(it.t) + '</div><div class="tfbtns">' + nut(true, 'Đúng') + nut(false, 'Sai') + '</div></div>';
      });
      h += '</div>';
    } else {
      var val = ans === undefined ? '' : attr(ans);
      h += '<div class="short"><input type="text" inputmode="decimal" autocomplete="off" aria-label="Đáp án câu ' + (i + 1) + '" placeholder="Viết đáp số, ví dụ 12,5" data-act="short" value="' + val + '"' + (checked ? ' disabled' : '') + '>';
      if (q.unit) h += '<span class="unit">' + q.unit + '</span>';
      if (checked) h += '<div class="keyline">Đáp án: <b>' + C.fmt(q.answer, 4) + (q.unit || '') + '</b></div>';
      h += '</div>';
    }
    if (checked) h += explainBlock(q, F);
    h += '</article>';
    return h;
  }

  g.Render = { questionHTML: questionHTML, L: L, chu: function (q, s) { return kieu(q)(s); } };
})(window);
