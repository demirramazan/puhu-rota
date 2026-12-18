/* İçeriği ortak JSON formatında (docs/data-formats.md) content/*.json dosyalarına aktarır ve temel denetimleri yapar.
   Sunucuya geçildiğinde bu dosyalar API'ye yüklenebilir. Kullanım: node tools/export-content.js */
const fs = require("fs"), path = require("path");
// Doğru şık dengelemek için yer değiştiren sorular: açıklamada o şıkların harfi geçerse öğrenci yanlış şıkka yönlendirilir.
const moved = [];
const R = require("./load-content")({ onQuestion(q, options, key) { if (q.correctKey !== key) moved.push({ q, from: key }); } });
const out = path.join(__dirname, "..", "content");
fs.mkdirSync(out, { recursive: true });

const problems = [];
const topicIds = new Set(R.topics.map(t => t.id));
R.questions.forEach(q => {
  if (!topicIds.has(q.topicId)) problems.push(q.id + ": konu yok (" + q.topicId + ")");
  if (q.options.length !== 4) problems.push(q.id + ": 4 şık olmalı");
  if (!q.options.some(o => o.key === q.correctKey)) problems.push(q.id + ": doğru şık yok");
  if (new Set(q.options.map(o => o.text)).size !== 4) problems.push(q.id + ": aynı metinli şık var");
  if (!q.explanation) problems.push(q.id + ": açıklama yok");
  if (!q.source || !q.source.type) problems.push(q.id + ": kaynak (source) yok");
});
// "B'de", "A'daki", "C şıkkı", "D seçeneği", "A ve D …" gibi şık göndermeleri (DNA bazları, İngilizce "A …" yanlış alarm vermesin diye dar tutuldu)
const LETTER_REF = /(?:^|[^A-Za-zÇĞİÖŞÜçğıöşü0-9])([A-D])(?:['’](?:da|de|ta|te|daki|deki|taki|teki|dan|den|nın|nin|ya|ye|yı|yi)\b|\s+(?:şıkk|seçene)|\s+ve\s+[A-D]\s+(?:şık|seçenek|cümle|neden|amaç|yanlış|doğru))/;
moved.forEach(({ q, from }) => {
  const txt = [q.explanation || "", ...(q.steps || []), q.tip || ""].join(" ");
  const m = LETTER_REF.exec(txt);
  if (m) problems.push(q.id + ": doğru şık " + from + " → " + q.correctKey + " yer değiştirdi ama açıklamada şık harfi geçiyor (" + m[0].trim() + "). Harf yerine şıkkın kendisini yazın.");
});
R.games.forEach(g => { if (g.topicId && !topicIds.has(g.topicId)) problems.push(g.id + ": konu yok (" + g.topicId + ")"); });

function write(name, data) { fs.writeFileSync(path.join(out, name), JSON.stringify(data, null, 2)); console.log("content/" + name + " · " + (Array.isArray(data) ? data.length + " kayıt" : "nesne")); }
write("subjects.json", { subjects: R.subjects, sessions: R.sessions, wrongPenaltyRatio: R.wrongPenaltyRatio });
write("topics.json", R.topics);
write("questions.json", R.questions);
write("games.json", R.games);
write("badges.json", R.badges);
write("videos.json", R.videos);
write("past-exams.json", { pastExams: R.pastExams, mebSamples: R.mebSamples });

if (problems.length) { console.error("Denetim: " + problems.length + " sorun\n  " + problems.join("\n  ")); process.exit(1); }
console.log("Denetim: " + R.questions.length + " soru, " + R.topics.length + " konu, " + R.games.length + " etkinlik sorunsuz.");
