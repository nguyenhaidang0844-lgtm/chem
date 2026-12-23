'use strict';
/* Sinh dữ liệu đề Vật lý 12 (Ôn thi HK1) từ JSON soạn sẵn.
   Chạy: node tools/build-ly.js [thư_mục_json] [thư_mục_word]
   Mặc định: ../../vat-ly-hk1/json và ../../vat-ly-hk1/word (so với thư mục tools/).
   Ghi: js/ly/exams/meta.js, js/ly/exams/lyN.js, cập nhật khối <script> trong vat-ly.html,
        chép De_NN_On_thi_HK1_Vat_ly_12.docx (nếu có) vào files/vat-ly/. */
var fs = require('fs');
var path = require('path');

var SITE = path.join(__dirname, '..');
var JSON_DIR = path.resolve(process.argv[2] || path.join(SITE, '..', 'vat-ly-hk1', 'json'));
var WORD_DIR = path.resolve(process.argv[3] || path.join(SITE, '..', 'vat-ly-hk1', 'word'));
var OUT_DIR = path.join(SITE, 'js', 'ly', 'exams');
var FILES_DIR = path.join(SITE, 'files', 'vat-ly');
var HTML = path.join(SITE, 'vat-ly.html');

// Giống chem() trong js/engine.js, dùng cho đơn vị (render.js chèn q.unit nguyên văn vào HTML)
function chem(s) {
  var t = String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  t = t.replace(/([A-Za-z\)\]])(\d+)/g, '$1<sub>$2</sub>');
  t = t.replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>');
  t = t.replace(/_\{([^}]*)\}/g, '<sub>$1</sub>');
  return t;
}

// Tên ngắn của đề: mệnh đề đầu của focus, tối đa ~44 ký tự
function shortFocus(f) {
  f = String(f || '').trim();
  var first = (f.split(/\s*(?:[.;:(]|\s[–—-]\s)\s*/)[0] || f).trim();
  if (first.length > 44) {
    var parts = first.split(/,\s*/), acc = parts[0];
    for (var i = 1; i < parts.length && (acc + ', ' + parts[i]).length <= 44; i++) acc += ', ' + parts[i];
    if (acc.length > 44) {
      var cut = acc.slice(0, 44), sp = cut.lastIndexOf(' ');
      acc = (sp > 20 ? cut.slice(0, sp) : cut).replace(/[,\s]+$/, '') + '…';
    }
    first = acc;
  }
  return first;
}

// Câu có phương án tham chiếu nhau ("Cả A và B"...) thì không xáo thứ tự phương án
var REF = /(cả\s+(?:A|B|C|D)\b|cả hai|cả ba|tất cả các|không (?:có )?phương án|phương án\s+[A-D]\b|\b[A-D]\s+và\s+[A-D]\b)/i;

function mcq(q) {
  var o = { text: q.text, options: q.options.slice(), answer: q.answer, explain: q.explain, ch: q.chapter };
  if (q.options.some(function (t) { return REF.test(t); })) o.fixed = true;
  return o;
}
function tf(q) {
  return { text: q.text, ch: q.chapter, items: q.items.map(function (x) { return { t: x.t, a: !!x.a, explain: x.explain }; }) };
}
function short(q) {
  return { text: q.text, ch: q.chapter, answer: q.answer, explain: q.explain, tol: q.tol, unit: q.unit ? chem(q.unit) : '' };
}

function list(arr, fn) {
  return '[\n' + arr.map(function (q) { return '    ' + JSON.stringify(fn(q)); }).join(',\n') + '\n  ]';
}
function two(n) { return (n < 10 ? '0' : '') + n; }

var files = fs.readdirSync(JSON_DIR).filter(function (f) { return /^de\d\d\.json$/.test(f); }).sort();
if (!files.length) { console.error('Không thấy deNN.json trong ' + JSON_DIR); process.exit(1); }

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(FILES_DIR, { recursive: true });
// Xóa dữ liệu cũ do chính script này sinh ra
fs.readdirSync(OUT_DIR).forEach(function (f) { if (/^ly\d+\.js$/.test(f)) fs.unlinkSync(path.join(OUT_DIR, f)); });

var metas = [], ids = [], nDocx = 0;
files.forEach(function (f) {
  var d = JSON.parse(fs.readFileSync(path.join(JSON_DIR, f), 'utf8'));
  var n = parseInt(f.match(/\d+/)[0], 10), id = 'ly' + n;
  if (d.mcq.length !== 18 || d.tf.length !== 4 || d.short.length !== 6) throw new Error(f + ': cần 18/4/6 câu');
  var docx = 'De_' + two(n) + '_On_thi_HK1_Vat_ly_12.docx', href = null;
  var src = path.join(WORD_DIR, docx);
  if (fs.existsSync(src)) { fs.copyFileSync(src, path.join(FILES_DIR, docx)); href = 'files/vat-ly/' + docx; nDocx++; }
  else if (fs.existsSync(path.join(FILES_DIR, docx))) href = 'files/vat-ly/' + docx; // không có bản Word mới thì giữ bản đang có trên web
  metas.push({ id: id, title: 'Đề ' + n + ' · ' + shortFocus(d.focus), desc: String(d.focus || ''), docx: href });
  ids.push(id);
  var js = '/* ' + 'Đề ' + n + ' · Vật lý 12 — file sinh tự động bởi tools/build-ly.js, đừng sửa tay */\n' +
    '(function (g) {\n  \'use strict\';\n  var E = g.Chem.Exams;\n' +
    '  E.part(\'' + id + '\', \'mcq\', ' + list(d.mcq, mcq) + ');\n' +
    '  E.part(\'' + id + '\', \'tf\', ' + list(d.tf, tf) + ');\n' +
    '  E.part(\'' + id + '\', \'short\', ' + list(d.short, short) + ');\n' +
    '})(window);\n';
  fs.writeFileSync(path.join(OUT_DIR, id + '.js'), js);
});

var meta = '/* Danh sách đề Vật lý 12 — file sinh tự động bởi tools/build-ly.js, đừng sửa tay */\n' +
  '(function (g) {\n  \'use strict\';\n  var E = g.Chem.Exams, chap = \'Chương 1 – 2 · Vật lí nhiệt, Khí lí tưởng\';\n' +
  '  E.section({ id: 1, title: \'20 đề tự soạn\', desc: \'Theo cấu trúc đề kiểm tra học kì I, 45 phút, có bản Word để in. Không phải đề chính thức của nhà trường.\' });\n' +
  metas.map(function (m) {
    return '  E.define(' + JSON.stringify({ id: m.id, chapter: '__CHAP__', title: m.title, desc: m.desc, docx: m.docx }).replace('"__CHAP__"', 'chap') + ');';
  }).join('\n') + '\n})(window);\n';
fs.writeFileSync(path.join(OUT_DIR, 'meta.js'), meta);

// Cập nhật khối script trong vat-ly.html
if (fs.existsSync(HTML)) {
  var h = fs.readFileSync(HTML, 'utf8');
  var block = '<!-- ly-exams:begin -->\n  <script src="js/ly/exams/meta.js"></script>\n' +
    ids.map(function (i) { return '  <script src="js/ly/exams/' + i + '.js"></script>\n'; }).join('') + '  <!-- ly-exams:end -->';
  var re = /<!-- ly-exams:begin -->[\s\S]*?<!-- ly-exams:end -->/;
  if (re.test(h)) { fs.writeFileSync(HTML, h.replace(re, function () { return block; })); }
  else console.warn('vat-ly.html thiếu khối <!-- ly-exams:begin/end -->, chưa cập nhật script.');
}
console.log('OK: ' + ids.length + ' đề (' + ids.join(', ') + '), ' + nDocx + ' file Word chép vào files/vat-ly/');
