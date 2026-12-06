/* Lõi tìm kiếm toàn mục Công nghệ (thuần, không đụng DOM; kiểm thử bằng tools/test-cn.js).
   Tài liệu = một bài lí thuyết / một câu đề HSG / một mô phỏng. Tìm theo đầu chữ, đủ mọi từ:
   từ gõ KHÔNG dấu khớp mọi dấu; từ gõ CÓ dấu phải đúng dấu. Mọi biến đổi giữ nguyên độ dài chuỗi
   để cắt đoạn trích từ chữ gốc theo vị trí tìm được. */
(function (g) {
  'use strict';

  var SUB = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9' };
  // Hai cách đặt dấu thanh (hoà/hòa, thuỷ/thủy) đưa về một kiểu
  var TONE = { 'oà': 'òa', 'oá': 'óa', 'oả': 'ỏa', 'oã': 'õa', 'oạ': 'ọa', 'oè': 'òe', 'oé': 'óe', 'oẻ': 'ỏe', 'oẽ': 'õe', 'oẹ': 'ọe',
    'uỳ': 'ùy', 'uý': 'úy', 'uỷ': 'ủy', 'uỹ': 'ũy', 'uỵ': 'ụy' };
  var ENT = { lt: '<', gt: '>', amp: '&', quot: '"', nbsp: ' ' };
  var INLINE = /<\/?(?:b|i|u|em|strong|sub|sup|span|small|mark|code|a|abbr|font)\b[^>]*>/gi;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }

  // Chữ thường, NFC, chỉ số trên/dưới thành số thường, một kiểu đặt dấu thanh; độ dài = độ dài chuỗi NFC
  function low(s) {
    var n = String(s == null ? '' : s).normalize('NFC'), t = n.toLowerCase();
    if (t.length !== n.length) t = n.replace(/[\s\S]/g, function (c) { var l = c.toLowerCase(); return l.length === 1 ? l : c; });
    return t.replace(/[₀-₉]/g, function (c) { return String(c.charCodeAt(0) - 0x2080); })
      .replace(/[⁰¹²³⁴-⁹]/g, function (c) { return SUB[c]; })
      .replace(/o[àáảãạèéẻẽẹ]|u[ỳýỷỹỵ]/g, function (m) { return TONE[m]; });
  }
  // Bỏ dấu, đ thành d; mỗi ký tự một ký tự
  function fold(s) {
    return String(s).replace(/[^\u0000-\u007f]/g, function (c) {
      var b = c.normalize('NFD').charAt(0);
      return b === 'đ' ? 'd' : b === 'Đ' ? 'D' : b;
    });
  }
  function decode(m, e) {
    var k = e.toLowerCase();
    if (ENT[k] !== undefined) return ENT[k];
    if (k.charAt(0) === '#') {
      var n = k.charAt(1) === 'x' ? parseInt(k.slice(2), 16) : parseInt(k.slice(1), 10);
      return n > 0 && n < 0x110000 ? String.fromCodePoint(n) : m;
    }
    return m;
  }
  // HTML hoặc văn bản có _{} ^{} -> chữ thường: thẻ nội dòng nối liền, thẻ khác thành khoảng trắng
  function plain(h) {
    if (h == null) return '';
    // nhãn đầu khối (<b class="lbl">Ghi nhớ</b>Nội dung) tách khỏi nội dung; thẻ nội dòng khác nối liền chữ
    return String(h).replace(/<b class="lbl">([\s\S]*?)<\/b>/gi, ' $1 ').replace(INLINE, '').replace(/<[^>]*>/g, ' ').replace(/[_^]\{([^}]*)\}/g, '$1')
      .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, decode).replace(/\s+/g, ' ').trim();
  }

  // ---------- Tài liệu ----------
  function chapterDocs(def, book) {
    return def.lessons.map(function (ls) {
      var tong = ls.no === 0, p = [ls.aim, ls.html];
      (ls.ex || []).forEach(function (e) { p.push(e.q, e.a); });
      (ls.qs || []).forEach(function (q) {
        p.push(q.q);
        if (q.t === 'mc') p.push((q.o || []).join(' '), q.why);
        else (q.it || []).forEach(function (it) { p.push(it[0], it[2]); });
      });
      return { type: 'bai', track: book.track, grade: book.grade, book: book.id, ch: def.ch,
        title: tong ? ls.title : 'Bài ' + ls.no + ' · ' + ls.title,
        crumb: book.short + ' · Chương ' + def.ch + ' · ' + def.title,
        href: 'cn.html?b=' + book.id + '&c=' + def.ch + '#' + (tong ? 'tong-on' : 'b' + ls.no), body: plain(p.join(' ')) };
    });
  }
  function hsgDocs(def) {
    return def.qs.map(function (q) {
      var p = [q.text];
      q.parts.forEach(function (x) { p.push(x.text, x.ans); });
      p.push(q.scope);
      return { type: 'hsg', track: def.track, id: def.id, no: q.no, title: def.title + ' · Câu ' + q.no,
        crumb: 'Đề tự luận HSG · ' + q.scope, href: 'cong-nghe-hsg.html?id=' + def.id + '#eq' + q.no, body: plain(p.join(' ')) };
    });
  }
  function simDocs(sims, books) {
    return sims.map(function (m) {
      var a = m.at[0], book = books.filter(function (b) { return b.id === a[0]; })[0];
      return { type: 'sim', track: book.track, grade: book.grade, id: m.id, title: m.title,
        crumb: 'Mô phỏng · ' + book.short + ' · Bài ' + a[2], href: 'cong-nghe-mo-phong.html?s=' + m.id, body: plain(m.desc + ' ' + (m.keys || '')) };
    });
  }

  // ---------- Tìm ----------
  function isWord(c) { return /[\p{L}\p{N}]/u.test(c); }
  // Vị trí đầu chữ đầu tiên (từ from) bắt đầu bằng needle, hoặc -1
  function find(h, n, from) {
    var i = h.indexOf(n, from || 0);
    while (i >= 0) {
      if (i === 0 || !isWord(h.charAt(i - 1))) return i;
      i = h.indexOf(n, i + 1);
    }
    return -1;
  }
  function count(h, n, cap) {
    var c = 0, i = find(h, n, 0);
    while (i >= 0 && c < cap) { c++; i = find(h, n, i + n.length); }
    return c;
  }
  function parse(q) { return low(q).split(/[^\p{L}\p{N}]+/u).filter(Boolean); }
  function index(d) {
    if (!d._i) {
      var to = String(d.title).normalize('NFC'), bo = String(d.body).normalize('NFC'), t = low(to), b = low(bo);
      d._i = { to: to, bo: bo, t: t, tf: fold(t), b: b, bf: fold(b) };
    }
    return d._i;
  }
  // Mọi đoạn khớp [bắt đầu, kết thúc), đã gộp các đoạn chồng nhau
  function ranges(hay, hayFold, terms, sens) {
    var out = [];
    terms.forEach(function (t, k) {
      var h = sens[k] ? hay : hayFold, i = find(h, t, 0), cap = 200;
      while (i >= 0 && cap-- > 0) { out.push([i, i + t.length]); i = find(h, t, i + t.length); }
    });
    out.sort(function (a, b) { return a[0] - b[0] || b[1] - a[1]; });
    var m = [];
    out.forEach(function (r) {
      var last = m[m.length - 1];
      if (last && r[0] <= last[1]) { if (r[1] > last[1]) last[1] = r[1]; } else m.push([r[0], r[1]]);
    });
    return m;
  }
  function mark(text, rs, from, to) {
    var out = '', pos = from;
    rs.forEach(function (r) {
      if (r[1] <= from || r[0] >= to) return;
      var s = Math.max(r[0], from), e = Math.min(r[1], to);
      out += esc(text.slice(pos, s)) + '<mark>' + esc(text.slice(s, e)) + '</mark>';
      pos = e;
    });
    return out + esc(text.slice(pos, to));
  }
  function snippet(text, rs, p) {
    var n = text.length, from = Math.max(0, p - 60), to = Math.min(n, p + 120), sp;
    if (from > 0) { sp = text.indexOf(' ', from); if (sp >= 0 && sp < p) from = sp + 1; }
    if (to < n) { sp = text.lastIndexOf(' ', to); if (sp > p) to = sp; }
    return (from > 0 ? '… ' : '') + mark(text, rs, from, to) + (to < n ? ' …' : '');
  }

  // opts: type ('all' | 'bai' | 'hsg' | 'sim'), track ('all' | 'ind' | 'agr'), limit (mặc định 50)
  function search(docs, query, opts) {
    opts = opts || {};
    var terms = parse(query), res = { terms: terms, total: 0, results: [] };
    if (!terms.length) return res;
    var sens = terms.map(function (t) { return fold(t) !== t; }), allSens = sens.every(Boolean);
    var phrase = terms.length > 1 ? terms.join(' ') : '', phraseF = phrase && fold(phrase), hits = [];
    docs.forEach(function (d, order) {
      if (opts.type && opts.type !== 'all' && d.type !== opts.type) return;
      if (opts.track && opts.track !== 'all' && d.track !== opts.track) return;
      var ix = index(d), score = 0, ok = true, k;
      for (k = 0; k < terms.length && ok; k++) {
        var inT = find(sens[k] ? ix.t : ix.tf, terms[k], 0) >= 0, nB = count(sens[k] ? ix.b : ix.bf, terms[k], 5);
        if (!inT && !nB) ok = false; else score += (inT ? 10 : 0) + nB;
      }
      if (!ok) return;
      if (phrase) {
        if (find(allSens ? ix.t : ix.tf, allSens ? phrase : phraseF, 0) >= 0) score += 30;
        if (find(allSens ? ix.b : ix.bf, allSens ? phrase : phraseF, 0) >= 0) score += 12;
      }
      hits.push({ doc: d, score: score, order: order });
    });
    hits.sort(function (a, b) { return b.score - a.score || a.order - b.order; });
    res.total = hits.length;
    res.results = hits.slice(0, opts.limit || 50).map(function (h) {
      var ix = index(h.doc), p = phrase ? find(allSens ? ix.b : ix.bf, allSens ? phrase : phraseF, 0) : -1;
      var br = ranges(ix.b, ix.bf, terms, sens);
      if (p < 0 && br.length) p = br[0][0];
      return { doc: h.doc, score: h.score, title: mark(ix.to, ranges(ix.t, ix.tf, terms, sens), 0, ix.to.length), snippet: snippet(ix.bo, br, Math.max(p, 0)) };
    });
    return res;
  }

  var API = { low: low, fold: fold, plain: plain, chapterDocs: chapterDocs, hsgDocs: hsgDocs, simDocs: simDocs, search: search, parse: parse };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  g.CNSearch = API;
})(typeof window !== 'undefined' ? window : globalThis);
