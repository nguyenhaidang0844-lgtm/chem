// Tạo sẵn file MP3 cho mọi chuỗi tiếng Trung mà trang tieng-trung.html có thể đọc,
// để trang phát âm thanh từ chính site (không phụ thuộc giọng của máy hay dịch vụ ngoài lúc chạy).
//
//   node tools/build-audio.js --list        đếm chuỗi, chưa tải gì
//   node tools/build-audio.js               tải các file còn thiếu vào audio/zh/, ghi js/zh/audio-index.js
//   node tools/build-audio.js --check       kiểm tra: đủ file, đúng MP3, không thừa file
//
// Tên file = ZH.sayHash(ZH.cleanSay(chuỗi)) + '.mp3' (cùng hàm với trang). Nguồn giọng: Google Translate TTS
// (gọi từ máy, không kèm Referer). Câu dài > 150 ký tự được tách theo dấu câu rồi ghép các đoạn MP3.
'use strict';
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const ZH = require(path.join(ROOT, 'js/zh/zh-core.js'));
global.window = {};
['book.js', 'bridge.js', 'gloss.js'].forEach(f => require(path.join(ROOT, 'js/zh', f)));
const BOOK = window.ZH_BOOK, GLOSS = window.ZH_GLOSS || {};
const OUT = path.join(ROOT, 'audio/zh'), INDEX = path.join(ROOT, 'js/zh/audio-index.js');
const H = s => (String(s || '').match(/[㐀-鿿]/g) || []);

// ---- Gom chuỗi (phải khớp với các chỗ gọi speak() trong js/zh/zh-app.js) ----
function collect() {
  const raw = [];
  const add = s => { if (s) raw.push(s); };
  const chs = BOOK.chapters.concat(BOOK.bridge || []);
  const allText = [];
  chs.forEach(c => {
    (c.vocab || []).forEach(v => add(v.zh));                       // thẻ từ
    (c.sheet.chars || []).forEach(x => add(x.zh));                 // thẻ chữ, bàn tập viết
    c.lessons.forEach(l => {
      add(l.zh);                                                   // nút Nghe / Chậm / Nghe mẫu, tem
      if (l.model) add(ZH.zhOnly(l.model));                        // mốc mẫu chương 21–44
      allText.push(l.task, l.zh, l.model);
    });
    const d = c.sheetDictation || c.dictation; if (d) add(d.zh);   // chính tả
    if (c.dictation) add(c.dictation.zh);
    (c.texts || []).forEach(t => { const m = t.match(/^([A-D])\. ([\s\S]*)$/); add(ZH.zhOnly(m ? m[2] : t)); allText.push(t); });
    allText.push(c.grammar, c.sound, c.fix, (c.cards || []).join(' '), c.cardNote, c.scene);
    (c.vocab || []).forEach(v => allText.push(v.zh));
  });
  Object.keys(GLOSS).forEach(n => GLOSS[n].gloss.forEach(g => add(g.zh)));  // từ mới, khung tra chữ
  ['马', '零八六', '妈', '骂', '你好'].forEach(add);                    // bài 1, 2, 25, nút thử
  const chars = new Set(); allText.forEach(t => H(t).forEach(z => chars.add(z)));
  chars.forEach(add);                                              // bấm từng chữ trong bài
  const map = new Map();
  raw.forEach(s => {
    const c = ZH.cleanSay(s); if (!c || !H(c).length) return;
    const h = ZH.sayHash(c);
    if (map.has(h) && map.get(h) !== c) throw new Error('Trùng mã ' + h + ': “' + map.get(h) + '” và “' + c + '”');
    map.set(h, c);
  });
  return map; // hash -> chuỗi đã chuẩn hóa
}

function chunks(s) {
  const out = []; let cur = '';
  s.split(/(?<=[，。！？；、,.!?;])/).forEach(p => { if ((cur + p).length > 150 && cur) { out.push(cur); cur = ''; } cur += p; });
  if (cur) out.push(cur);
  return out.flatMap(c => { const a = []; while (c.length > 150) { a.push(c.slice(0, 150)); c = c.slice(150); } if (c) a.push(c); return a; });
}
const isMp3 = b => b.length > 200 && ((b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33) || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0));
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function tts(text) {
  const url = 'https://translate.google.com/translate_tts?ie=UTF-8&tl=zh-CN&client=tw-ob&q=' + encodeURIComponent(text);
  for (let attempt = 1; attempt <= 5; attempt++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130 Safari/537.36' }, referrerPolicy: 'no-referrer' });
      if (r.ok) { const b = Buffer.from(await r.arrayBuffer()); if (isMp3(b)) return b; throw new Error('không phải MP3'); }
      throw new Error('HTTP ' + r.status);
    } catch (e) {
      if (attempt === 5) throw e;
      await sleep(1500 * attempt * attempt); // lùi dần khi bị giới hạn tần suất
    }
  }
}

function writeIndex(hashes) {
  fs.writeFileSync(INDEX, '/* Sinh bởi tools/build-audio.js: danh sách file audio/zh/<mã>.mp3 có sẵn. Đừng sửa tay. */\nwindow.ZH_AUDIO = "' + hashes.sort().join(' ') + '";\n');
}

async function main() {
  const map = collect();
  const mode = process.argv[2] || '';
  if (mode === '--list') {
    const lens = [...map.values()].map(s => s.length);
    console.log(map.size, 'chuỗi;', lens.filter(l => l === 1).length, 'chữ đơn;', lens.filter(l => l > 150).length, 'chuỗi dài > 150 ký tự; tổng', lens.reduce((a, b) => a + b, 0), 'ký tự');
    return;
  }
  fs.mkdirSync(OUT, { recursive: true });
  if (mode === '--check') {
    let bad = 0;
    const files = new Set(fs.readdirSync(OUT).filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4)));
    for (const [h, s] of map) {
      if (!files.has(h)) { bad++; console.log('THIẾU', h, s.slice(0, 40)); continue; }
      const b = fs.readFileSync(path.join(OUT, h + '.mp3')); if (!isMp3(b)) { bad++; console.log('HỎNG', h, s.slice(0, 40)); }
    }
    files.forEach(h => { if (!map.has(h)) { bad++; console.log('THỪA', h + '.mp3'); } });
    const idx = fs.existsSync(INDEX) ? fs.readFileSync(INDEX, 'utf8') : '';
    const listed = new Set(((idx.match(/"([0-9a-f ]*)"/) || [])[1] || '').split(' ').filter(Boolean));
    if (listed.size !== map.size || [...map.keys()].some(h => !listed.has(h))) { bad++; console.log('audio-index.js chưa khớp (chạy lại không tham số để ghi lại)'); }
    console.log(bad ? bad + ' lỗi' : 'OK ' + map.size + ' file, ' + (fs.readdirSync(OUT).reduce((a, f) => a + fs.statSync(path.join(OUT, f)).size, 0) / 1048576).toFixed(1) + ' MB');
    process.exit(bad ? 1 : 0);
  }
  const todo = [...map].filter(([h]) => !fs.existsSync(path.join(OUT, h + '.mp3')));
  console.log('cần tải', todo.length, '/', map.size);
  let done = 0, fail = 0;
  for (const [h, s] of todo) {
    try {
      const parts = []; for (const c of chunks(s)) { parts.push(await tts(c)); await sleep(250); }
      fs.writeFileSync(path.join(OUT, h + '.mp3'), Buffer.concat(parts));
      done++;
    } catch (e) { fail++; console.log('LỖI', h, s.slice(0, 30), e.message); }
    if ((done + fail) % 100 === 0) console.log('…', done + fail, '/', todo.length);
  }
  // bỏ file thừa (chuỗi không còn dùng) và ghi chỉ mục
  fs.readdirSync(OUT).filter(f => f.endsWith('.mp3') && !map.has(f.slice(0, -4))).forEach(f => fs.unlinkSync(path.join(OUT, f)));
  writeIndex([...map.keys()].filter(h => fs.existsSync(path.join(OUT, h + '.mp3'))));
  console.log('xong: tải', done, ', lỗi', fail);
  process.exit(fail ? 1 : 0);
}
main();
