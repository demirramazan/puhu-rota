/* İçeriği ortak JSON formatında (docs/data-formats.md) content/*.json dosyalarına aktarır ve temel denetimleri yapar.
   Sunucuya geçildiğinde bu dosyalar API'ye yüklenebilir. Kullanım: node tools/export-content.js */
const fs = require("fs"), path = require("path");
const R = require("./load-content")();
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
