/* Lõi mục Công nghệ: RNG theo seed, định dạng chữ, gom câu hỏi, dựng đề, chấm điểm.
   Chạy được trong trình duyệt (window.CN) và trong Node (module.exports) để kiểm thử bằng tools/test-cn.js. */
(function (g) {
  'use strict';

  var QUOTA = { mcq: 24, tf: 4 };             // cấu trúc đề THPT môn Công nghệ: 24 trắc nghiệm + 4 đúng/sai
  var TF_SCORE = [0, 0.1, 0.25, 0.5, 1];      // đúng 0/1/2/3/4 ý
  var TRACKS = { ind: { name: 'Công nghiệp' }, agr: { name: 'Nông nghiệp' } };
  var GRADE_MC = 8;                           // đề định hướng: số trắc nghiệm mỗi lớp
  var GRADE_TF = { 10: 1, 11: 1, 12: 2 };     // đề định hướng: số bộ đúng/sai mỗi lớp
  var LESSON_CAP = 2;                         // tối đa số câu cùng loại của một bài trong một đề
  // Kiểm tra nhanh một chương: 10 trắc nghiệm × 0,6 + 2 đúng/sai × 2 = thang 10, giữ tỉ lệ 6/4 như đề THPT
  var QUICK = { mcq: 10, tf: 2, mcPts: 0.6, tfPts: 2, minutes: 15 };

  var CN = { chapters: {}, hsgSets: {}, QUOTA: QUOTA, QUICK: QUICK, TF_SCORE: TF_SCORE, TRACKS: TRACKS };

  // ---------- RNG theo seed (mulberry32) ----------
  function rng(seed) {
    var a = (seed >>> 0) || 1;
    function next() {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    return {
      next: next,
      int: function (lo, hi) { return lo + Math.floor(next() * (hi - lo + 1)); },
      pick: function (arr) { return arr[Math.floor(next() * arr.length)]; },
      shuffle: function (arr) {
        var b = arr.slice();
        for (var i = b.length - 1; i > 0; i--) {
          var j = Math.floor(next() * (i + 1)), t = b[i]; b[i] = b[j]; b[j] = t;
        }
        return b;
      }
    };
  }
  function hashSeed(s) {   // FNV-1a 32 bit: chuỗi -> seed
    var h = 2166136261; s = String(s);
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  // ---------- Định dạng chữ ----------
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  // Văn bản trong câu hỏi: escape hết, chỉ trả lại b, i, sub, sup, br; _{x} -> chỉ số dưới, ^{x} -> chỉ số trên
  function text(s) {
    var t = esc(s);
    t = t.replace(/&lt;(\/?)(b|i|sub|sup)&gt;/g, '<$1$2>').replace(/&lt;br\s*\/?&gt;/g, '<br>');
    t = t.replace(/_\{([^}]*)\}/g, '<sub>$1</sub>').replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>');
    return t.replace(/\n/g, '<br>');
  }
  function fmt(x, dp) {   // số kiểu Việt Nam: 12,5 ; bỏ số 0 thừa
    if (dp === undefined) dp = 2;
    if (typeof x !== 'number' || !isFinite(x)) return '—';
    var p = Math.pow(10, dp), r = Math.round(x * p + (x >= 0 ? 1e-9 : -1e-9)) / p, s = r.toFixed(dp);
    if (s.indexOf('.') >= 0) s = s.replace(/0+$/, '').replace(/\.$/, '');
    return s.replace('.', ',');
  }

  // ---------- Đăng ký chương, gom câu hỏi ----------
  function gradeOf(book) { var m = /^cn(\d+)-/.exec(book); return m ? +m[1] : 0; }
  function chapter(def) { CN.chapters[def.book + ':' + def.ch] = def; }
  function questions(bookIds) {
    var out = [];
    (bookIds || []).forEach(function (b) {
      Object.keys(CN.chapters).map(function (k) { return CN.chapters[k]; })
        .filter(function (d) { return d.book === b; })
        .sort(function (x, y) { return x.ch - y.ch; })
        .forEach(function (d) {
          (d.lessons || []).forEach(function (ls) {
            (ls.qs || []).forEach(function (q, i) {
              var o = {};
              Object.keys(q).forEach(function (k) { o[k] = q[k]; });
              o.id = b + ':' + d.ch + ':' + ls.no + ':' + i;
              o.book = b; o.grade = gradeOf(b); o.ch = d.ch; o.lesson = ls.no; o.lv = q.lv || 2;
              out.push(o);
            });
          });
        });
    });
    return out;
  }

  // ---------- Dựng đề ----------
  // Chia `total` suất cho các nhóm theo tỉ lệ `weights`, không vượt `caps`; phần dư dồn cho nhóm còn chỗ.
  function allocate(total, weights, caps) {
    var sum = weights.reduce(function (a, b) { return a + b; }, 0), out = [], used = 0, rem = [], i;
    if (!sum) return weights.map(function () { return 0; });
    for (i = 0; i < weights.length; i++) {
      var exact = total * weights[i] / sum, f = Math.floor(exact);
      out[i] = Math.min(f, caps[i]); used += out[i]; rem.push({ i: i, r: exact - f });
    }
    rem.sort(function (a, b) { return b.r - a.r || a.i - b.i; });
    var moved = true;
    while (used < total && moved) {
      moved = false;
      for (var k = 0; k < rem.length && used < total; k++) {
        var j = rem[k].i;
        if (out[j] < caps[j]) { out[j]++; used++; moved = true; }
      }
    }
    return out;
  }
  // Lấy n câu từ một nhóm: xáo, mỗi bài tối đa LESSON_CAP câu; thiếu thì nới giới hạn
  function pickFrom(list, n, r, taken) {
    var order = r.shuffle(list), out = [], i;
    for (i = 0; i < order.length && out.length < n; i++) {
      var key = order[i].book + ':' + order[i].ch + ':' + order[i].lesson;
      if ((taken[key] || 0) < LESSON_CAP) { out.push(order[i]); taken[key] = (taken[key] || 0) + 1; }
    }
    for (i = 0; i < order.length && out.length < n; i++) { if (out.indexOf(order[i]) < 0) out.push(order[i]); }
    return out;
  }
  function select(pool, entry, kind, r) {
    var total = (entry.quota || QUOTA)[kind], groups = {}, keys, quotas, taken = {}, out = [], i;
    var err = function () { return new Error('Không đủ câu hỏi để dựng đề (' + kind + ')'); };
    pool.forEach(function (q) { var k = entry.kind === 'track' ? q.grade : (entry.kind === 'quick' ? q.lesson : q.ch); (groups[k] = groups[k] || []).push(q); });
    if (entry.kind === 'track') {
      keys = [10, 11, 12];
      quotas = keys.map(function (gr) { return kind === 'mcq' ? GRADE_MC : GRADE_TF[gr]; });
    } else {
      keys = Object.keys(groups).map(Number).sort(function (a, b) { return a - b; });
      if (entry.kind === 'quick') keys = r.shuffle(keys);   // chia suất theo bài; bài nhận suất dư được bốc ngẫu nhiên
      var sizes = keys.map(function (k) { return groups[k].length; });
      quotas = allocate(total, sizes, sizes);
    }
    for (i = 0; i < keys.length; i++) {
      var list = groups[keys[i]] || [];
      if (list.length < quotas[i]) throw err();
      out = out.concat(pickFrom(list, quotas[i], r, taken));
    }
    if (out.length < total) throw err();
    return out;
  }
  function lessonOrder(n) { return n === 0 ? 1e6 : n; }   // bài "Tổng ôn" (no = 0) nằm cuối chương
  function byCurriculum(a, b) {
    return a.grade - b.grade || a.ch - b.ch || lessonOrder(a.lesson) - lessonOrder(b.lesson) || (+a.id.split(':')[3]) - (+b.id.split(':')[3]);
  }
  // Thứ tự hiện phương án trong bài học: câu không đánh dấu fix được xáo theo mã câu (cố định mỗi lần tải),
  // để đáp án đúng không dồn vào vài vị trí như khi giữ nguyên thứ tự soạn. Trả về mảng chỉ số phương án gốc.
  function optionOrder(q, id) {
    var idx = [0, 1, 2, 3];
    return q.fix ? idx : rng(hashSeed('opt:' + id)).shuffle(idx);
  }
  // Lời giải từng ý đúng/sai mở đầu bằng "Đúng." hoặc "Sai." (nhiều ý chỉ có đúng chữ đó). Bảng kết quả đã in nhãn
  // ĐÚNG/SAI nên bỏ chữ ấy nếu nó khớp đáp án; lệch đáp án thì giữ nguyên để không che dữ liệu sai.
  function trimVerdict(explain, truth) {
    var s = explain == null ? '' : String(explain), m = /^(Đúng|Sai)\.(?:\s+|$)/.exec(s);
    return m && (m[1] === 'Đúng') === !!truth ? s.slice(m[0].length) : s;
  }
  function buildExam(entry, seed) {
    var s = (entry.mode === 'fixed' && typeof entry.seed === 'number' ? entry.seed : seed) >>> 0;
    var r = rng(s), all = questions(entry.books), out = [], max = entry.max || {};
    if (entry.kind === 'quick') all = all.filter(function (q) { return q.ch === entry.ch; });
    var mc = select(all.filter(function (q) { return q.t === 'mc'; }), entry, 'mcq', r);
    var tf = select(all.filter(function (q) { return q.t === 'tf'; }), entry, 'tf', r);
    mc.sort(byCurriculum).forEach(function (q) {
      var idx = [0, 1, 2, 3];
      if (!q.fix) idx = rng((s ^ hashSeed(q.id)) >>> 0).shuffle(idx);
      out.push(withMax({ type: 'mcq', id: q.id, text: q.q, options: idx.map(function (i) { return q.o[i]; }), correct: idx.indexOf(q.a), explain: q.why || '' }, max.mcq));
    });
    tf.sort(byCurriculum).forEach(function (q) {
      out.push(withMax({ type: 'tf', id: q.id, text: q.q, items: q.it.map(function (it) { return { t: it[0], a: !!it[1], explain: it[2] || '' }; }) }, max.tf));
    });
    return out;
  }

  // ---------- Chấm điểm: trắc nghiệm 0,25 ; đúng/sai theo TF_SCORE (đề kiểm tra nhanh đặt q.max riêng) ----------
  function round2(x) { return Math.round(x * 100) / 100; }
  function withMax(q, max) { if (max) q.max = max; return q; }
  function maxScore(q) { return q.max || (q.type === 'tf' ? 1 : 0.25); }   // điểm tối đa một câu
  function scoreQuestion(q, a) {   // điểm một câu; a là chỉ số đáp án (mcq) hoặc mảng 4 true/false/undefined (tf)
    if (q.type === 'mcq') return a === q.correct ? maxScore(q) : 0;
    if (q.type === 'tf' && a) {
      var ok = 0;
      q.items.forEach(function (it, k) { if (a[k] === it.a) ok++; });
      return round2(TF_SCORE[ok] * maxScore(q));
    }
    return 0;
  }
  function scoreExam(qs, answers) {
    var mcq = 0, tf = 0;
    qs.forEach(function (q, i) {
      var s = scoreQuestion(q, answers ? answers[i] : undefined);
      if (q.type === 'mcq') mcq += s; else tf += s;
    });
    return { parts: { mcq: round2(mcq), tf: round2(tf) }, total: round2(mcq + tf) };
  }

  // ---------- Đề tự luận HSG: đăng ký bộ đề, tính điểm tự chấm ----------
  function hsg(set) { CN.hsgSets[set.id] = set; }
  // ticks: { 'câu.phần.mục': true } (chỉ số từ 0); khóa lạ hoặc giá trị khác true bị bỏ qua
  function hsgScore(set, ticks) {
    var perQ = set.qs.map(function (q, qi) {
      var s = 0;
      q.parts.forEach(function (p, pi) {
        p.rub.forEach(function (r, ri) { if (ticks && ticks[qi + '.' + pi + '.' + ri] === true) s += r[1]; });
      });
      return round2(s);
    });
    return { perQ: perQ, total: round2(perQ.reduce(function (a, b) { return a + b; }, 0)) };
  }

  // Chuỗi JSON trong localStorage -> bản đồ { khóa: giá trị }, chỉ giữ giá trị qua được valueOk; hỏng thì {}
  function parseMap(raw, valueOk) {
    var v, out = {};
    try { v = JSON.parse(raw); } catch (e) { return out; }
    if (!v || typeof v !== 'object' || Array.isArray(v)) return out;
    Object.keys(v).forEach(function (k) { if (valueOk(v[k])) out[k] = v[k]; });
    return out;
  }

  // ---------- Lịch sử làm bài (lưu trong trình duyệt), đồng hồ ----------
  var HISTORY_MAX = 200;
  function validHistoryItem(h) {
    return !!h && typeof h === 'object' && typeof h.id === 'string' && typeof h.title === 'string' && typeof h.date === 'string' &&
      (h.mode === 'thi' || h.mode === 'luyen') && typeof h.total === 'number' && isFinite(h.total) && h.total >= 0 && h.total <= 10;
  }
  // Chuỗi lưu trong localStorage -> mảng hợp lệ; hỏng thì trả [] (không ném lỗi)
  function parseHistory(raw) {
    var v;
    try { v = JSON.parse(raw); } catch (e) { return []; }
    return Array.isArray(v) ? v.filter(validHistoryItem).slice(0, HISTORY_MAX) : [];
  }
  function addHistory(list, item) { return [item].concat(list).slice(0, HISTORY_MAX); }
  function mmss(s) { s = Math.max(0, Math.floor(s)); var m = Math.floor(s / 60), x = s % 60; return (m < 10 ? '0' : '') + m + ':' + (x < 10 ? '0' : '') + x; }
  // ?dur=<giây> rút ngắn đồng hồ để kiểm thử; không hợp lệ (ngoài 1–7200) thì dùng mặc định
  function durationFrom(search, def) {
    var m = /[?&]dur=(\d+)(?:&|$)/.exec(String(search || '')), n = m ? parseInt(m[1], 10) : 0;
    return n >= 1 && n <= 7200 ? n : def;
  }

  // ---------- Kiểm tra nhanh theo chương ----------
  // Đề của một chương (book là mục trong CN_BOOKS); null nếu sách không có chương đó
  function quickEntry(book, ch, manifest) {
    var meta = book && book.chapters.filter(function (c) { return c.ch === ch; })[0];
    if (!meta) return null;
    var m = ((manifest && manifest.chapters) || {})[book.id + ':' + ch] || {}, mc = m.mc || 0, tf = m.tf || 0, ok = mc >= QUICK.mcq && tf >= QUICK.tf;
    var e = { id: 'q:' + book.id + ':' + ch, kind: 'quick', book: book.id, ch: ch, books: [book.id], track: book.track, grade: book.grade, mode: 'random',
      quota: { mcq: QUICK.mcq, tf: QUICK.tf }, max: { mcq: QUICK.mcPts, tf: QUICK.tfPts }, minutes: QUICK.minutes, available: ok,
      title: 'Kiểm tra nhanh · Chương ' + ch + ' · ' + meta.title };
    if (!ok) e.reason = 'Chương chưa đủ câu hỏi (cần ≥ ' + QUICK.mcq + ' trắc nghiệm và ≥ ' + QUICK.tf + ' đúng/sai, hiện có ' + mc + ' và ' + tf + ').';
    return e;
  }
  // Tham số ?quick=<mã sách>:<chương> -> { book, ch } hoặc null
  function quickRef(s, books) {
    var m = /^([a-z0-9-]+):(\d+)$/.exec(String(s || ''));
    if (!m) return null;
    var book = (books || []).filter(function (b) { return b.id === m[1]; })[0], ch = parseInt(m[2], 10);
    return book && book.chapters.some(function (c) { return c.ch === ch; }) ? { book: book, ch: ch } : null;
  }

  // ---------- Danh mục đề ----------
  function examCatalog(books, manifest) {
    var chap = (manifest && manifest.chapters) || {}, out = [], byTrack = {};
    function count(bookId, f) {
      var t = 0;
      Object.keys(chap).forEach(function (k) { if (k.indexOf(bookId + ':') === 0) t += chap[k][f] || 0; });
      return t;
    }
    function ext(base, more) { var o = {}; Object.keys(base).forEach(function (k) { o[k] = base[k]; }); Object.keys(more).forEach(function (k) { o[k] = more[k]; }); return o; }
    books.forEach(function (b) {
      var mc = count(b.id, 'mc'), tf = count(b.id, 'tf'), ok = mc >= QUOTA.mcq && tf >= QUOTA.tf;
      var base = { kind: 'book', book: b.id, books: [b.id], track: b.track, grade: b.grade, available: ok };
      if (!ok) base.reason = 'Chưa đủ câu hỏi (cần ≥ ' + QUOTA.mcq + ' trắc nghiệm và ≥ ' + QUOTA.tf + ' đúng/sai, hiện có ' + mc + ' và ' + tf + ').';
      out.push(ext(base, { id: 'b:' + b.id + ':r', mode: 'random', title: 'Đề trộn · ' + b.short, desc: 'Mỗi lần làm là một đề khác: 24 trắc nghiệm + 4 đúng/sai bốc ngẫu nhiên từ các bài của sách.' }));
      [1, 2].forEach(function (n) {
        out.push(ext(base, { id: 'b:' + b.id + ':' + n, mode: 'fixed', seed: hashSeed('b:' + b.id + ':' + n), title: 'Đề số ' + n + ' · ' + b.short, desc: 'Đề cố định, mỗi lần làm ra cùng một đề để so điểm.' }));
      });
      (byTrack[b.track] = byTrack[b.track] || []).push(b);
    });
    Object.keys(byTrack).forEach(function (t) {
      var ids = [], reason = '', name = (TRACKS[t] || { name: t }).name;
      [10, 11, 12].forEach(function (gr) {
        var b = byTrack[t].filter(function (x) { return x.grade === gr; })[0];
        if (!b) { reason = reason || 'Cần đủ 3 sách lớp 10, 11, 12 của định hướng ' + name + '.'; return; }
        ids.push(b.id);
        if (count(b.id, 'mc') < GRADE_MC || count(b.id, 'tf') < GRADE_TF[gr]) reason = reason || 'Chưa đủ câu hỏi ở sách lớp ' + gr + '.';
      });
      var base = { kind: 'track', track: t, books: ids, available: !reason };
      if (reason) base.reason = reason;
      out.push(ext(base, { id: 't:' + t + ':r', mode: 'random', title: 'Tổng hợp ' + name + ' · Đề trộn', desc: 'Mỗi lần làm là một đề khác: chia đều ba lớp 10, 11, 12.' }));
      [1, 2, 3].forEach(function (n) {
        out.push(ext(base, { id: 't:' + t + ':' + n, mode: 'fixed', seed: hashSeed('t:' + t + ':' + n), title: 'Tổng hợp ' + name + ' · Đề số ' + n, desc: 'Đề cố định ba lớp, mỗi lần làm ra cùng một đề.' }));
      });
    });
    return out;
  }

  CN.rng = rng; CN.hashSeed = hashSeed; CN.esc = esc; CN.text = text; CN.fmt = fmt;
  CN.chapter = chapter; CN.questions = questions; CN.examCatalog = examCatalog; CN.buildExam = buildExam; CN.scoreExam = scoreExam;
  CN.hsg = hsg; CN.hsgScore = hsgScore; CN.parseMap = parseMap;
  CN.scoreQuestion = scoreQuestion; CN.maxScore = maxScore; CN.parseHistory = parseHistory; CN.addHistory = addHistory; CN.mmss = mmss; CN.durationFrom = durationFrom;
  CN.quickEntry = quickEntry; CN.quickRef = quickRef; CN.optionOrder = optionOrder; CN.trimVerdict = trimVerdict;

  g.CN = CN;
  if (typeof module !== 'undefined' && module.exports) module.exports = CN;
})(typeof window !== 'undefined' ? window : globalThis);
