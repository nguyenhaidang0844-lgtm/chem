'use strict';
/* Kiểm thử dữ liệu Quiz của Quỳnh Anh (js/qa/data.js). Chạy: node tools/test-qa.js */
var fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
var ctx = {}; ctx.window = ctx; vm.createContext(ctx);
['js/engine.js', 'js/render.js', 'js/qa/data.js'].forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(__dirname, '..', f), 'utf8'), ctx, { filename: f }); });
var D = ctx.QA, seen = {}, src = {}, longest = 0;
D.bank.forEach(function (q) {
  assert(!seen[q.text], 'trùng: ' + q.text); seen[q.text] = 1;
  assert(D.sets[q.s] && q.explain && q.options.length === 4 && new Set(q.options).size === 4, q.text);
  String(q.src).split(', ').forEach(function (s) { src[s] = 1; });
  if (q.options.slice(1).every(function (o) { return o.length < q.options[0].length; })) longest++;
  var h = ctx.Render.questionHTML({ type: 'mcq', text: q.text, options: q.options, correct: 0, explain: q.explain }, 0, 0, 'checked');
  assert(!/undefined|<sub>|<sup>/.test(h), q.text);
});
for (var i = 1; i <= 48; i++) assert(src[i], 'thiếu câu ' + i + ' của đề cương');
for (i = 1; i <= 8; i++) assert(src['B' + i], 'thiếu tư liệu B' + i);
console.log('OK: ' + D.bank.length + ' câu, phủ đủ 48 câu + 8 tư liệu; đáp án đúng dài nhất ở ' + longest + ' câu.');
