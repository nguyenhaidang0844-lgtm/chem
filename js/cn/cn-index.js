/* Điền số liệu mục Công nghệ ở trang chủ từ manifest (khỏi gõ tay nên không bị lệch).
   #cn-foot: dòng "N bài · M đề" của thẻ Công nghệ · #st-exams: số "Đề luyện" ở hero = data-base (Hóa + Sinh) + đề Công nghệ. */
(function (g) {
  'use strict';
  var CN = g.CN, books = g.CN_BOOKS || [], man = g.CN_MANIFEST || { chapters: {}, hsg: [] }, d = g.document;
  var lessons = 0;
  Object.keys(man.chapters).forEach(function (k) { lessons += man.chapters[k].lessons; });
  var exams = CN.examCatalog(books, man).filter(function (e) { return e.available; }).length + man.hsg.length;
  var foot = d.getElementById('cn-foot'), st = d.getElementById('st-exams');
  if (foot) foot.textContent = lessons ? lessons + ' bài · ' + exams + ' đề' : 'Đang biên soạn';
  if (st) st.textContent = String((parseInt(st.getAttribute('data-base'), 10) || 0) + exams);
})(window);
