/* Öğretmen kontrol paketi: her ders için yazdırılabilir bir HTML dosyası üretir.
   İçinde konu anlatımı, kazanım kodları ve bütün sorular öğrencinin gördüğü şık sırasıyla, doğru cevap,
   açıklama, (varsa) adım adım çözüm ve öğretmenin işaretleyeceği "Uygun / Düzeltilmeli" kutuları bulunur.
   Kullanım: node tools/ogretmen-paketi.js  →  ogretmen-kontrol/*.html (git'e girmez)
   Tarayıcıda açıp Yazdır › PDF olarak kaydet ile öğretmene gönderilebilir. */
const fs = require("fs"), path = require("path");
const R = require("./load-content")();
const out = path.join(__dirname, "..", "ogretmen-kontrol");
fs.mkdirSync(out, { recursive: true });

const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\^(\(?-?[\w.]+\)?)/g, "<sup>$1</sup>").replace(/\n/g, "<br>");
const LVL = ["", "Kolay", "Orta", "Zor"];
const today = new Date().toISOString().slice(0, 10);

const css = `body{font:14px/1.5 system-ui,Segoe UI,sans-serif;color:#222;max-width:900px;margin:24px auto;padding:0 16px}
h1{font-size:22px}h2{font-size:18px;margin-top:36px;border-bottom:2px solid #333;padding-bottom:4px;break-after:avoid}
h3{font-size:15px;margin:18px 0 6px}.meta{color:#555;font-size:12px}.note{background:#f4f1e6;padding:10px 14px;border-radius:8px}
.sec{margin:6px 0}.ex{background:#eef4fb;padding:6px 10px;border-radius:6px}.tip{background:#f1f8ee;padding:6px 10px;border-radius:6px}
.q{border:1px solid #bbb;border-radius:8px;padding:10px 14px;margin:12px 0;break-inside:avoid}
.q .h{display:flex;justify-content:space-between;font-size:12px;color:#555}.para{background:#f7f7f7;padding:6px 10px;border-left:3px solid #999;margin:6px 0}
ol.o{list-style:none;padding:0;margin:6px 0}ol.o li{padding:2px 6px}ol.o li.c{background:#dff3df;font-weight:600}
.box{margin-top:8px;font-size:13px;border-top:1px dashed #bbb;padding-top:6px}.box span{margin-right:18px}
.lines{border-bottom:1px solid #ccc;height:22px}.video{font-size:12px;color:#555}
@media print{body{margin:0}a{color:inherit}}`;

const subjects = R.subjects.map(S => {
  const topics = R.topicsOf(S.key);
  let n = 0, qTotal = 0;
  let body = "";
  topics.forEach(t => {
    const qs = R.questionsOf(t.id);
    qTotal += qs.length;
    body += `<h2>${esc(t.title)}</h2><p class="meta">Ünite: ${esc(t.unit)} · Kazanımlar: ${esc(t.outcomeCodes.join(", "))} · Konu kimliği: ${esc(t.id)} · ${qs.length} soru</p>`;
    body += `<h3>Konu anlatımı</h3>` + t.sections.map(s => {
      if (s.type === "text") return `<p class="sec">${fmt(s.body)}</p>`;
      if (s.type === "example") return `<p class="sec ex">${fmt(s.body)}</p>`;
      if (s.type === "tip") return `<p class="sec tip">${fmt(s.body)}</p>`;
      if (s.type === "list") return `<ul>${s.items.map(x => `<li>${fmt(x)}</li>`).join("")}</ul>`;
      if (s.type === "video") return `<p class="video">▶ Video: ${esc(s.title)} (${esc(s.channel || "")}) · https://youtu.be/${esc(s.youtubeId)}</p>`;
      return "";
    }).join("");
    body += `<div class="box"><span>☐ Anlatım uygun</span><span>☐ Düzeltilmeli</span><span>☐ Kazanım kodları doğru</span><div class="lines"></div></div>`;
    body += `<h3>Sorular</h3>`;
    qs.forEach(q => {
      n++;
      body += `<div class="q"><div class="h"><b>Soru ${n}</b><span>${LVL[q.difficulty] || ""} · ${esc(q.id)}</span></div>` +
        (q.passage ? `<div class="para">${fmt(q.passage)}</div>` : "") +
        `<div>${fmt(q.stem)}</div><ol class="o">${q.options.map(o => `<li class="${o.key === q.correctKey ? "c" : ""}">${o.key}) ${fmt(o.text)}${o.key === q.correctKey ? " ✓" : ""}</li>`).join("")}</ol>` +
        `<div><b>Açıklama:</b> ${fmt(q.explanation)}</div>` +
        (q.steps ? `<div><b>Adımlar:</b> ${q.steps.map(fmt).join(" → ")}</div>` : "") +
        (q.tip ? `<div><b>Taktik:</b> ${fmt(q.tip)}</div>` : "") +
        `<div class="box"><span>☐ Uygun</span><span>☐ Cevap yanlış</span><span>☐ Açıklama düzeltilmeli</span><span>☐ Zorluk farklı olmalı</span><div class="lines"></div></div></div>`;
    });
  });
  const html = `<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><title>Puhu Rota · ${esc(S.name)} · Öğretmen kontrolü</title><style>${css}</style></head><body>
<h1>Puhu Rota · ${esc(S.name)} · Öğretmen kontrol paketi</h1>
<p class="meta">Hazırlanma: ${today} · ${topics.length} konu · ${qTotal} soru · LGS'de ${S.lgsCount} soru</p>
<div class="note"><b>Değerli öğretmenim,</b> bu belge 8. sınıf öğrencileri için hazırlanan ücretsiz Puhu Rota uygulamasındaki ${esc(S.name)} içeriğidir.
Lütfen her konu anlatımını ve soruyu inceleyip kutuları işaretleyin; düzeltme gerekiyorsa alttaki çizgiye ya da kenara not düşün.
Özellikle bakılmasını istediklerimiz: <b>doğru cevap</b> (yeşil satır, ✓), açıklamanın doğruluğu, kazanım kodu, sorunun 8. sınıf düzeyine ve LGS tarzına uygunluğu, zorluk derecesi.
Şıkların sırası uygulamada öğrencinin gördüğü sıradır.</div>
${body}
<h2>Genel görüş</h2><div class="lines"></div><div class="lines"></div><div class="lines"></div>
<p class="meta">Kontrol eden öğretmen: ______________________ · Tarih: ____________</p>
</body></html>`;
  const file = "puhu-rota-" + S.key + ".html";
  fs.writeFileSync(path.join(out, file), html);
  return { file, topics: topics.length, q: qTotal };
});
subjects.forEach(s => console.log("ogretmen-kontrol/" + s.file + " · " + s.topics + " konu, " + s.q + " soru"));
