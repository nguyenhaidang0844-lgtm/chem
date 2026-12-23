'use strict';
/* Lấy 81 từ và cụm từ trong tieng-anh-on-nhanh.html ra js/choi/tu-anh.js cho trò Ghép đôi.
   Sửa danh sách từ trong trang HTML xong thì chạy: node tools/lay-tu-anh.js  (tools/test-choi.js sẽ báo nếu quên) */
var fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
function lay() {
  var h = fs.readFileSync(path.join(ROOT, 'tieng-anh-on-nhanh.html'), 'utf8'), chu = function (s) { return s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim(); };
  return (h.match(/<ul class="on-tu">[\s\S]*?<\/ul>/g) || []).map(function (u) {
    return (u.match(/<li>[\s\S]*?<\/li>/g) || []).map(function (li) { return [chu(/<b>([\s\S]*?)<\/b>/.exec(li)[1]), chu(/<span class="n">([\s\S]*?)<\/span>/.exec(li)[1])]; });
  });
}
module.exports = lay;
if (require.main === module) {
  var u = lay();
  fs.writeFileSync(path.join(ROOT, 'js/choi/tu-anh.js'), '/* SINH TỰ ĐỘNG bởi tools/lay-tu-anh.js từ tieng-anh-on-nhanh.html, đừng sửa tay. Mỗi mảng con là một unit. */\nwindow.TU_ANH = [\n' + u.map(function (x) { return '  ' + JSON.stringify(x); }).join(',\n') + '\n];\n');
  console.log('OK: ' + u.map(function (x) { return x.length; }).join(' + ') + ' từ');
}
