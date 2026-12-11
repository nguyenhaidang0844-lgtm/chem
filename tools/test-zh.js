// Kiểm thử lõi tiếng Trung và dữ liệu giáo trình: node tools/test-zh.js
'use strict';
const assert = require('assert');
const path = require('path');
const ZH = require('../js/zh/zh-core.js');
global.window = {};
require(path.join(__dirname, '../js/zh/book.js'));
require(path.join(__dirname, '../js/zh/bridge.js'));
const BOOK = window.ZH_BOOK;
let n = 0; const t = (name, fn) => { fn(); n++; };

t('pinyin ngữ liệu và từ mới chương 21–44 (gloss.js)', () => {
  require(path.join(__dirname, '../js/zh/gloss.js'));
  const G = window.ZH_GLOSS, H = s => (String(s).match(/[㐀-鿿]/g) || []);
  for (let n = 21; n <= 44; n++) {
    const c = BOOK.chapters[n - 1], g = G[n];
    assert.ok(g, 'thiếu chương ' + n);
    assert.strictEqual(g.textsPy.length, c.texts.length, 'số đoạn ' + n);
    c.texts.forEach((t, i) => {
      if (!H(t).length) { assert.strictEqual(g.textsPy[i], '', 'đoạn tiếng Việt ' + n + '/' + i); return; }
      let py = g.textsPy[i].replace(/^[A-D]\.\s*/, '');
      // phần tiếng Việt có sẵn trong ngữ liệu gốc được giữ nguyên, không tính là pinyin
      t.replace(/^[A-D]\.\s*/, '').split(/[㐀-鿿，。、；：！？“”]+/).map(r => r.trim()).filter(r => /[A-Za-zÀ-ỹ]/.test(r)).forEach(r => { py = py.split(r).join(' '); });
      const s = ZH.syllables(py.replace(/[“”‘’"「」《》（）()…—]/g, ' '));
      assert.ok(s, 'pinyin không hợp lệ ' + n + '/' + i);
      assert.strictEqual(s.length, H(t).length, 'số âm tiết ' + n + '/' + i);
    });
    const src = c.texts.join('') + c.lessons.map(l => l.model).join('') + c.dictation.zh;
    g.gloss.forEach(w => {
      assert.ok(src.includes(w.zh), n + ': ' + w.zh + ' không có trong chương');
      assert.strictEqual((ZH.syllables(w.py) || []).length, H(w.zh).length, n + ': ' + w.zh + ' ' + w.py);
      assert.ok(w.vi, n + ': thiếu nghĩa ' + w.zh);
    });
  }
});

t('bậc cầu C1–C6 hợp lệ và phủ chữ của chương 21–24', () => {
  const BR = BOOK.bridge, H = s => (String(s).match(/[㐀-鿿]/g) || []);
  assert.strictEqual(BR.length, 6);
  BR.forEach((c, i) => {
    assert.strictEqual(c.key, 'c' + (i + 1));
    assert.strictEqual(c.lessons.length, 4);
    c.lessons.forEach((l, j) => {
      assert.strictEqual(l.n, 'C' + (i + 1) + '-' + (j + 1));
      const syl = ZH.syllables(l.py); assert.ok(syl, 'pinyin ' + l.n + ': ' + l.py);
      assert.strictEqual(syl.length, H(l.zh).length, 'số âm tiết ' + l.n + ' ' + l.zh);
      assert.ok(c.sheet.chars.some(x => x.zh === l.write), 'chữ viết ' + l.n);
    });
    c.vocab.forEach(v => assert.ok(ZH.syllables(v.py) && ZH.syllables(v.py).length === H(v.zh).length, 'từ ' + v.zh + ' ' + v.py));
    c.sheet.chars.forEach(x => assert.strictEqual(ZH.syllables(x.py).length, 1, x.zh));
    assert.strictEqual(ZH.syllables(c.sheetDictation.py).length, H(c.sheetDictation.zh).length, 'chính tả ' + c.key);
  });
  // chữ chương 21–24 cần mà chương 1–20 chưa dạy: bậc cầu phải dạy phần lớn
  const known = new Set();
  BOOK.chapters.slice(0, 20).forEach(c => { c.vocab.forEach(v => H(v.zh || v.group).forEach(z => known.add(z))); c.lessons.forEach(l => H((l.zh || '') + l.task).forEach(z => known.add(z))); });
  const need = new Set();
  BOOK.chapters.slice(20, 24).forEach(c => H(c.texts.join('') + c.vocab.map(v => v.zh).join('')).forEach(z => { if (!known.has(z)) need.add(z); }));
  const taught = new Set(); BR.forEach(c => { c.vocab.forEach(v => H(v.zh).forEach(z => taught.add(z))); c.lessons.forEach(l => H(l.zh).forEach(z => taught.add(z))); });
  const miss = [...need].filter(z => !taught.has(z));
  assert.ok(miss.length <= need.size * 0.25, 'bậc cầu còn thiếu nhiều chữ: ' + miss.join(''));
  console.log('  bậc cầu dạy trước ' + (need.size - miss.length) + '/' + need.size + ' chữ chương 21–24 cần; còn lại: ' + miss.join(''));
});

t('đặt dấu', () => {
  assert.strictEqual(ZH.mark('shui', 3), 'shuǐ');
  assert.strictEqual(ZH.mark('liu', 4), 'liù');
  assert.strictEqual(ZH.mark('hao', 3), 'hǎo');
  assert.strictEqual(ZH.mark('dou', 1), 'dōu');
  assert.strictEqual(ZH.mark('nv', 3), 'nǚ');
  assert.strictEqual(ZH.mark('xue', 2), 'xué');
  assert.strictEqual(ZH.numToMarks('ni3 hao3'), 'nǐ hǎo');
});
t('chấm pinyin có lời nhắc', () => {
  assert.ok(ZH.checkPinyin('shui3', 'shuǐ').ok);
  assert.ok(ZH.checkPinyin('kāfēi', 'kāfēi').ok);
  assert.ok(ZH.checkPinyin('ka1fei1', 'kāfēi').ok);
  assert.ok(ZH.checkPinyin("nv3'er2", 'nǚ’ér').ok);
  assert.match(ZH.checkPinyin('shǔi', 'shuǐ').msg, /đặt dấu trên i/);
  assert.match(ZH.checkPinyin('shui', 'shuǐ').msg, /Thiếu dấu/);
  assert.match(ZH.checkPinyin('shuí', 'shuǐ').msg, /thanh 2.*thanh 3/);
  assert.match(ZH.checkPinyin('suǐ', 'shuǐ').msg, /sai chữ cái/);
  assert.match(ZH.checkPinyin('mā', 'māma').msg, /Cần 2 âm tiết/);
  assert.match(ZH.checkPinyin('māmā', 'māma').msg, /đọc nhẹ/);
  assert.ok(ZH.checkPinyin('Nǐ hǎo!', 'nǐ hǎo').ok);
});
t('chuẩn hóa chuỗi đọc và tên file âm thanh', () => {
  assert.strictEqual(ZH.cleanSay('“你好”'), '你好');
  assert.strictEqual(ZH.cleanSay('Mẫu 我先问问经理'), '我先问问经理');
  assert.strictEqual(ZH.sayHash('你好'), ZH.sayHash(ZH.cleanSay(' 你好 ')));
  assert.match(ZH.sayHash('茶'), /^[0-9a-f]{8}$/);
  assert.notStrictEqual(ZH.sayHash('他'), ZH.sayHash('她'));
});
t('tách từ xếp câu', () => {
  const dict = { '我们': 1, '越南': 1 };
  assert.deepStrictEqual(ZH.tokenize('我们是越南人。', dict), ['我们', '是', '越南', '人']);
  const long = ZH.tokenize('这是我妈妈。我要两杯茶。三点在车站见！', {});
  assert.ok(long.length <= 8, long);
  assert.strictEqual(long.join(''), ZH.stripPunct('这是我妈妈。我要两杯茶。三点在车站见！'));
});
t('ôn ngắt quãng 1-3-7-14', () => {
  let it = ZH.srsReview(null, true, '2026-01-01'); assert.strictEqual(it.due, '2026-01-02');
  it = ZH.srsReview(it, true, '2026-01-02'); assert.strictEqual(it.due, '2026-01-05');
  it = ZH.srsReview(it, true, '2026-01-05'); assert.strictEqual(it.due, '2026-01-12');
  it = ZH.srsReview(it, false, '2026-01-12'); assert.strictEqual(it.box, 2); assert.strictEqual(it.due, '2026-01-13');
  assert.ok(ZH.isDue(it, '2026-01-13')); assert.ok(!ZH.isDue(it, '2026-01-12'));
});
t('chuỗi ngày, cấp, huy hiệu', () => {
  const p = ZH.newProfile();
  ZH.addXp(p, 10, '2026-03-01'); ZH.addXp(p, 10, '2026-03-02'); ZH.addXp(p, 50, '2026-03-03');
  assert.strictEqual(ZH.streak(p, '2026-03-03'), 3);
  assert.strictEqual(ZH.streak(p, '2026-03-04'), 3); // chưa học hôm nay vẫn giữ
  assert.strictEqual(ZH.streak(p, '2026-03-05'), 0);
  assert.strictEqual(ZH.level(70).n, 2);
  p.chars['水'] = { best: 3 };
  const got = ZH.evalBadges(p, '2026-03-03').map(b => b.id);
  assert.ok(got.includes('first-char') && got.includes('streak-3'));
  assert.strictEqual(ZH.evalBadges(p, '2026-03-03').length, 0);
  assert.strictEqual(ZH.starsFor(0, 8), 3); assert.strictEqual(ZH.starsFor(2, 8), 2); assert.strictEqual(ZH.starsFor(5, 8), 1);
});
t('dữ liệu giáo trình đủ và nhất quán', () => {
  const C = BOOK.chapters;
  assert.strictEqual(C.length, 44);
  let nl = 0;
  C.forEach((c, i) => {
    assert.strictEqual(c.n, i + 1);
    assert.strictEqual(c.lessons.length, 4, 'chương ' + c.n);
    c.lessons.forEach((l, j) => { nl++; assert.strictEqual(l.n, i * 4 + j + 1); assert.ok(l.title && l.task, 'bài ' + l.n); assert.ok(l.kind); });
    assert.ok(c.sheet && c.sheet.chars.length >= 2, 'phiếu ' + c.n);
    c.sheet.chars.forEach(x => assert.ok(/^[㐀-鿿]$/.test(x.zh) && x.py && x.vi, 'phiếu ' + c.n + ' ' + JSON.stringify(x)));
    if (c.n <= 20) c.lessons.forEach(l => {
      if (l.kind === 'build') { assert.ok(l.zh && l.py && l.vi, 'bài ' + l.n); const s = ZH.syllables(l.py); assert.ok(s, 'pinyin bài ' + l.n + ': ' + l.py); }
      if (l.kind === 'pinyin') assert.ok(ZH.syllables(l.target));
      if (l.write) assert.ok(c.sheet.chars.some(x => x.zh === l.write), 'chữ viết bài ' + l.n);
    });
    else { assert.ok(c.texts.length >= 2 && c.dictation.zh, 'chương ' + c.n); c.lessons.forEach(l => assert.ok(l.model, 'mẫu bài ' + l.n)); }
  });
  assert.strictEqual(nl, 176);
  // pinyin của đáp án khớp số chữ Hán (chương 1–20)
  C.slice(0, 20).forEach(c => c.lessons.filter(l => l.kind === 'build').forEach(l => {
    const han = ZH.stripPunct(l.zh).replace(/[^㐀-鿿]/g, '').length;
    assert.strictEqual(ZH.syllables(l.py).length, han, 'bài ' + l.n + ' ' + l.zh + ' / ' + l.py);
  }));
  // không còn dấu cách giữa hai chữ Hán
  assert.ok(!/[㐀-鿿] [㐀-鿿]/.test(JSON.stringify(C)));
});
console.log('OK', n, 'nhóm kiểm thử');
