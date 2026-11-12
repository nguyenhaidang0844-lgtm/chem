'use strict';
/* Kiểm tra dữ liệu mục Công nghệ và sinh js/cn/manifest.js.
   Dùng:  node tools/check-cn.js [--strict] [--write]
   --strict  mỗi file chương phải có đủ mọi bài của chương theo js/cn/books.js
   --write   ghi js/cn/manifest.js (chỉ khi không có lỗi)
   Thoát mã 1 nếu có lỗi. */
var fs = require('fs');
var path = require('path');
var vm = require('vm');

var VOID = { br: 1, hr: 1, img: 1, input: 1, meta: 1, link: 1, col: 1, source: 1, area: 1, base: 1, wbr: 1 };
function isStr(x) { return typeof x === 'string' && x.trim() !== ''; }

// Thẻ HTML phải cân nhau. Trả về mô tả lỗi, hoặc '' nếu ổn.
function balanceError(html) {
  var s = String(html).replace(/<!--[\s\S]*?-->/g, '');
  var re = /<(\/?)([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g, m, stack = [];
  while ((m = re.exec(s))) {
    var closing = m[1] === '/', name = m[2].toLowerCase();
    if (!closing) {
      if (/\/\s*$/.test(m[3]) || VOID[name]) continue;
      stack.push(name);
    } else {
      if (VOID[name]) continue;
      var top = stack.pop();
      if (top === undefined) return 'thẻ đóng </' + name + '> thừa';
      if (top !== name) return 'thẻ <' + top + '> không đóng (gặp </' + name + '>)';
    }
  }
  return stack.length ? 'thẻ <' + stack[stack.length - 1] + '> không đóng' : '';
}
function badChars(str, where, errs, label) {
  if (str.indexOf('${') >= 0) errs.push(where + ': ' + label + ' chứa "${" (chuỗi mẫu chưa được tính?)');
  if (str.indexOf('`') >= 0) errs.push(where + ': ' + label + ' chứa dấu huyền (`)');
}

function validateQuestion(q, where, errs, counts) {
  if (!q || typeof q !== 'object') { errs.push(where + ': câu hỏi không hợp lệ'); return; }
  if (q.t === 'mc') {
    counts.mc++;
    if (!isStr(q.q)) errs.push(where + ': thiếu q');
    if (!Array.isArray(q.o) || q.o.length !== 4) errs.push(where + ': o phải có đúng 4 đáp án');
    else {
      if (!q.o.every(isStr)) errs.push(where + ': có đáp án rỗng');
      var seen = {};
      q.o.forEach(function (x) { var k = String(x).trim(); if (seen[k]) errs.push(where + ': đáp án trùng "' + k + '"'); seen[k] = 1; });
    }
    if (!(Number.isInteger(q.a) && q.a >= 0 && q.a <= 3)) errs.push(where + ': a phải là số nguyên từ 0 đến 3');
    if (!isStr(q.why)) errs.push(where + ': thiếu why (giải thích)');
  } else if (q.t === 'tf') {
    counts.tf++;
    if (!isStr(q.q)) errs.push(where + ': thiếu q');
    if (!Array.isArray(q.it) || q.it.length !== 4) errs.push(where + ': it phải có đúng 4 ý');
    else q.it.forEach(function (it, k) {
      if (!Array.isArray(it) || it.length < 3 || !isStr(it[0]) || !isStr(it[2])) errs.push(where + ': ý ' + (k + 1) + ' cần [phát biểu, 0|1, giải thích]');
      else if (it[1] !== 0 && it[1] !== 1) errs.push(where + ': ý ' + (k + 1) + ' phải là 0 hoặc 1');
    });
  } else { errs.push(where + ': t phải là "mc" hoặc "tf"'); return; }
  if (q.lv !== undefined && [1, 2, 3].indexOf(q.lv) < 0) errs.push(where + ': lv phải là 1, 2 hoặc 3');
  if (q.fix !== undefined && q.fix !== 0 && q.fix !== 1) errs.push(where + ': fix phải là 0 hoặc 1');
  [q.q].concat(q.o || [], q.why ? [q.why] : [], (q.it || []).map(function (it) { return (it && it[0]) + ' ' + (it && it[2]); })).forEach(function (s) {
    if (typeof s === 'string') badChars(s, where, errs, 'câu hỏi');
  });
}

// def: nội dung một chương; book: mục sách trong books.js; opts: { strict, warnings: [] }
function validateChapter(def, book, opts) {
  opts = opts || {};
  var errs = [], warn = opts.warnings || [];
  if (!def || typeof def !== 'object') return ['chương không hợp lệ'];
  var where = def.book + ' c' + def.ch;
  if (!book) return [where + ': không có trong danh mục sách'];
  if (def.book !== book.id) errs.push(where + ': book "' + def.book + '" không khớp sách ' + book.id);
  var meta = book.chapters.filter(function (c) { return c.ch === def.ch; })[0];
  if (!meta) return errs.concat(where + ': chương ' + def.ch + ' không có trong danh mục');
  if (def.title !== meta.title) errs.push(where + ': title "' + def.title + '" khác danh mục "' + meta.title + '"');
  if (!isStr(def.lead)) errs.push(where + ': thiếu lead');
  if (!Array.isArray(def.lessons) || !def.lessons.length) return errs.concat(where + ': thiếu lessons');
  var last = -1;
  def.lessons.forEach(function (ls) {
    var w = where + ' bài ' + ls.no, idx = -1, counts = { mc: 0, tf: 0 };
    meta.lessons.forEach(function (x, i) { if (x[0] === ls.no) idx = i; });
    if (idx < 0) errs.push(w + ': số bài không có trong danh mục');
    else {
      if (meta.lessons[idx][1] !== ls.title) errs.push(w + ': tiêu đề "' + ls.title + '" khác danh mục "' + meta.lessons[idx][1] + '"');
      if (idx <= last) errs.push(w + ': sai thứ tự hoặc trùng'); last = idx;
    }
    if (!isStr(ls.aim)) errs.push(w + ': thiếu aim');
    if (!isStr(ls.html)) errs.push(w + ': thiếu html');
    else {
      var be = balanceError(ls.html); if (be) errs.push(w + ': html: ' + be);
      badChars(ls.html, w, errs, 'html');
    }
    if (ls.ex !== undefined) {
      if (!Array.isArray(ls.ex)) errs.push(w + ': ex phải là mảng {q, a}');
      else ls.ex.forEach(function (e, k) {
        if (!e || !isStr(e.q) || !isStr(e.a)) errs.push(w + ': ex[' + k + '] cần q và a'); else { var b2 = balanceError(e.a); if (b2) errs.push(w + ': ex[' + k + '] ' + b2); }
      });
    }
    if (!Array.isArray(ls.qs) || !ls.qs.length) errs.push(w + ': thiếu qs');
    else ls.qs.forEach(function (q, i) { validateQuestion(q, w + ' câu ' + (i + 1), errs, counts); });
    if (counts.mc < 4) errs.push(w + ': tối thiểu 4 trắc nghiệm (có ' + counts.mc + ')');
    else if (counts.mc < 5) warn.push(w + ': mới có ' + counts.mc + ' trắc nghiệm, nên đủ 5–6');
    if (counts.tf < 1) errs.push(w + ': tối thiểu 1 bộ đúng/sai');
  });
  if (opts.strict) {
    meta.lessons.forEach(function (x) {
      if (!def.lessons.some(function (l) { return l.no === x[0]; })) errs.push(where + ': thiếu bài ' + x[0] + ': ' + x[1]);
    });
  }
  return errs;
}

// Danh mục sách (books.js): cấu trúc từng sách, không bắt buộc đủ 6 sách
function validateBooks(books) {
  var errs = [], ids = {};
  if (!Array.isArray(books) || !books.length) return ['danh mục sách rỗng'];
  books.forEach(function (b) {
    var w = 'sách ' + (b && b.id);
    if (!b || !/^cn(10|11|12)-[a-z]+$/.test(b.id)) { errs.push(w + ': id phải có dạng cnNN-xx'); return; }
    if (ids[b.id]) errs.push(w + ': trùng id'); ids[b.id] = 1;
    if (b.grade !== +b.id.slice(2, 4)) errs.push(w + ': lớp không khớp id');
    if (b.track !== 'ind' && b.track !== 'agr') errs.push(w + ': định hướng phải là ind hoặc agr');
    ['short', 'title', 'desc'].forEach(function (k) { if (!isStr(b[k])) errs.push(w + ': thiếu ' + k); });
    if (['verified', 'summary', 'partial'].indexOf(b.toc) < 0) errs.push(w + ': toc phải là verified, summary hoặc partial');
    if (!Array.isArray(b.chapters) || !b.chapters.length) { errs.push(w + ': thiếu chapters'); return; }
    var last = 0;
    b.chapters.forEach(function (c, ci) {
      if (c.ch !== ci + 1) errs.push(w + ': chương phải đánh số 1, 2, 3…');
      if (!isStr(c.title)) errs.push(w + ' chương ' + c.ch + ': thiếu title');
      if (!Array.isArray(c.lessons) || !c.lessons.length) { errs.push(w + ' chương ' + c.ch + ': thiếu lessons'); return; }
      c.lessons.forEach(function (l, li) {
        var no = l[0];
        if (!isStr(l[1])) errs.push(w + ': bài ' + no + ' thiếu tên');
        if (no === 0) {
          if (!(ci === b.chapters.length - 1 && li === c.lessons.length - 1) || !/^Tổng ôn/.test(l[1])) errs.push(w + ': bài Tổng ôn (no = 0) chỉ được đặt cuối chương cuối và tên bắt đầu bằng "Tổng ôn"');
        } else {
          if (no <= last) errs.push(w + ': số bài ' + no + ' không tăng dần');
          last = no;
        }
      });
    });
  });
  return errs;
}

// Bộ đề tự luận HSG: tổng điểm các mục biểu điểm phải bằng total
function validateHsg(set) {
  var errs = [];
  if (!set || typeof set !== 'object') return ['bộ đề không hợp lệ'];
  var w = 'bộ ' + set.id, sum = 0;
  if (!/^hsg-(ind|agr)-\d+$/.test(set.id || '')) errs.push(w + ': id phải có dạng hsg-ind-N hoặc hsg-agr-N');
  if (set.track !== 'ind' && set.track !== 'agr') errs.push(w + ': định hướng phải là ind hoặc agr');
  if (!isStr(set.title)) errs.push(w + ': thiếu title');
  if (set.scope !== undefined && !isStr(set.scope)) errs.push(w + ': scope phải là chuỗi không rỗng');
  if (!(typeof set.time === 'number' && set.time > 0)) errs.push(w + ': time phải là số dương (phút)');
  if (!(typeof set.total === 'number' && set.total > 0)) errs.push(w + ': total phải là số dương');
  if (!Array.isArray(set.qs) || !set.qs.length) return errs.concat(w + ': thiếu qs');
  function html(s, where, label) {
    if (!isStr(s)) { errs.push(where + ': thiếu ' + label); return; }
    var be = balanceError(s); if (be) errs.push(where + ': ' + label + ': ' + be);
    badChars(s, where, errs, label);
  }
  set.qs.forEach(function (q, qi) {
    var wq = w + ' câu ' + (qi + 1);
    if (q.no !== qi + 1) errs.push(wq + ': số câu phải là ' + (qi + 1) + ' (no = ' + q.no + ')');
    if (!isStr(q.scope)) errs.push(wq + ': thiếu scope');
    html(q.text, wq, 'text');
    if (!Array.isArray(q.parts) || !q.parts.length) { errs.push(wq + ': thiếu parts'); return; }
    q.parts.forEach(function (p, pi) {
      var wp = wq + ' ý ' + (pi + 1);
      if (!isStr(p.k)) errs.push(wp + ': thiếu k');
      html(p.text, wp, 'text'); html(p.ans, wp, 'ans');
      if (!Array.isArray(p.rub) || !p.rub.length) { errs.push(wp + ': thiếu rub (biểu điểm)'); return; }
      p.rub.forEach(function (r, ri) {
        if (!Array.isArray(r) || !isStr(r[0])) errs.push(wp + ' rub[' + ri + ']: cần [mô tả, điểm]');
        else if (!(typeof r[1] === 'number' && r[1] > 0)) errs.push(wp + ' rub[' + ri + ']: điểm phải là số dương');
        else sum += r[1];
      });
    });
  });
  sum = Math.round(sum * 100) / 100;
  if (typeof set.total === 'number' && Math.abs(sum - set.total) > 1e-9) errs.push(w + ': tổng điểm biểu điểm (' + sum + ') khác total (' + set.total + ')');
  return errs;
}

function readVm(file, ctx) {
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file, timeout: 3000 });
  return ctx;
}
function loadBooks(root) { return readVm(path.join(root, 'js', 'cn', 'books.js'), { window: {} }).window.CN_BOOKS; }
function rel(root, f) { return path.relative(root, f).split(path.sep).join('/'); }

// Quét toàn bộ dữ liệu; trả về { errors, warnings, manifest, stats }
function checkAll(root, opts) {
  opts = opts || {};
  var errors = [], warnings = [], manifest = { chapters: {}, hsg: [] }, stats = { chapters: 0, lessons: 0, mc: 0, tf: 0 };
  var books;
  try { books = loadBooks(root); } catch (e) { return { errors: ['không đọc được js/cn/books.js: ' + e.message], warnings: warnings, manifest: manifest, stats: stats }; }
  errors = errors.concat(validateBooks(books));
  var dataDir = path.join(root, 'js', 'cn', 'data');
  if (fs.existsSync(dataDir)) {
    fs.readdirSync(dataDir).sort().forEach(function (bookId) {
      var dir = path.join(dataDir, bookId);
      if (!fs.statSync(dir).isDirectory()) return;
      var book = books.filter(function (b) { return b.id === bookId; })[0];
      fs.readdirSync(dir).sort().forEach(function (name) {
        var file = path.join(dir, name), where = rel(root, file), m = /^c(\d+)\.js$/.exec(name);
        if (!m) { warnings.push(where + ': tên file lạ, bỏ qua'); return; }
        if (!book) { errors.push(where + ': thư mục "' + bookId + '" không có trong danh mục'); return; }
        var defs = [];
        try { readVm(file, { CN: { chapter: function (d) { defs.push(d); } } }); } catch (e) { errors.push(where + ': không chạy được: ' + e.message); return; }
        if (defs.length !== 1) { errors.push(where + ': file phải gọi đúng một lần CN.chapter(...) (gọi ' + defs.length + ' lần)'); return; }
        var def = defs[0];
        if (def.book !== bookId || def.ch !== +m[1]) { errors.push(where + ': book/ch trong nội dung (' + def.book + ' c' + def.ch + ') không khớp tên file'); return; }
        validateChapter(def, book, { strict: opts.strict, warnings: warnings }).forEach(function (e) { errors.push(where + ' → ' + e); });
        var mc = 0, tf = 0;
        (def.lessons || []).forEach(function (ls) { (ls.qs || []).forEach(function (q) { if (q && q.t === 'mc') mc++; else if (q && q.t === 'tf') tf++; }); });
        manifest.chapters[def.book + ':' + def.ch] = { file: where, lessons: (def.lessons || []).length, mc: mc, tf: tf };
        stats.chapters++; stats.lessons += (def.lessons || []).length; stats.mc += mc; stats.tf += tf;
      });
    });
  }
  var hsgDir = path.join(root, 'js', 'cn', 'hsg');
  if (fs.existsSync(hsgDir)) {
    fs.readdirSync(hsgDir).sort().forEach(function (name) {
      if (!/\.js$/.test(name)) return;
      var file = path.join(hsgDir, name), where = rel(root, file), sets = [];
      try { readVm(file, { CN: { hsg: function (s) { sets.push(s); } } }); } catch (e) { errors.push(where + ': không chạy được: ' + e.message); return; }
      if (sets.length !== 1) { errors.push(where + ': file phải gọi đúng một lần CN.hsg(...)'); return; }
      if (sets[0].id + '.js' !== name) { errors.push(where + ': id "' + sets[0].id + '" không khớp tên file'); return; }
      validateHsg(sets[0]).forEach(function (e) { errors.push(where + ' → ' + e); });
      var scopes = [];
      (sets[0].qs || []).forEach(function (q) { if (q && isStr(q.scope) && scopes.indexOf(q.scope) < 0) scopes.push(q.scope); });
      manifest.hsg.push({ id: sets[0].id, file: where, track: sets[0].track, title: sets[0].title, time: sets[0].time, total: sets[0].total, qs: (sets[0].qs || []).length, scope: isStr(sets[0].scope) ? sets[0].scope.trim() : scopes.join('; ') });
    });
  }
  return { errors: errors, warnings: warnings, manifest: manifest, stats: stats };
}
function buildManifest(root, opts) { return checkAll(root, opts).manifest; }

function manifestSource(m) {
  var keys = Object.keys(m.chapters).sort(function (a, b) {
    var x = a.split(':'), y = b.split(':');
    return x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : (+x[1]) - (+y[1]);
  });
  var body = keys.map(function (k) { return '    ' + JSON.stringify(k) + ': ' + JSON.stringify(m.chapters[k]); }).join(',\n');
  return '/* SINH TỰ ĐỘNG bởi tools/check-cn.js, đừng sửa tay. */\nwindow.CN_MANIFEST = {\n  "chapters": {' + (body ? '\n' + body + '\n  ' : '') + '},\n  "hsg": ' + JSON.stringify(m.hsg) + '\n};\n';
}

module.exports = { validateChapter: validateChapter, validateBooks: validateBooks, validateHsg: validateHsg, checkAll: checkAll, buildManifest: buildManifest, manifestSource: manifestSource, balanceError: balanceError };

if (require.main === module) {
  var args = process.argv.slice(2), root = path.join(__dirname, '..');
  var r = checkAll(root, { strict: args.indexOf('--strict') >= 0 });
  r.warnings.forEach(function (w) { console.log('cảnh báo: ' + w); });
  r.errors.forEach(function (e) { console.log('LỖI: ' + e); });
  console.log(r.stats.chapters + ' chương · ' + r.stats.lessons + ' bài · ' + r.stats.mc + ' trắc nghiệm · ' + r.stats.tf + ' bộ đúng/sai · ' + r.errors.length + ' lỗi · ' + r.warnings.length + ' cảnh báo');
  if (r.errors.length) process.exit(1);
  if (args.indexOf('--write') >= 0) {
    fs.writeFileSync(path.join(root, 'js', 'cn', 'manifest.js'), manifestSource(r.manifest));
    console.log('đã ghi js/cn/manifest.js');
  }
}
