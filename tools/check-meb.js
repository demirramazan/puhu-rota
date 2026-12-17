/* MEB kitapçık adreslerinin erişilebilir olduğunu ve anahtar uzunluklarını denetler. Kullanım: node tools/check-meb.js */
const R = require("./load-content")();
const expect = { turkce: 20, inkilap: 10, din: 10, ingilizce: 10, matematik: 20, fen: 20 };
(async () => {
  let bad = 0;
  for (const e of R.pastExams.concat(R.mebSamples)) for (const s of e.sessions) {
    const n = s.parts.reduce((a, p) => a + p.key.length, 0);
    if (e.id.startsWith("lgs-")) s.parts.forEach(p => { if (p.key.length !== expect[p.subject]) { bad++; console.log("ANAHTAR", s.id, p.subject, p.key.length); } });
    s.parts.forEach(p => { if (!/^[ABCD]+$/.test(p.key)) { bad++; console.log("HARF", s.id, p.subject); } });
    let st = "?";
    try { const r = await fetch(s.pdf, { method: "HEAD", redirect: "follow" }); st = r.status + " " + r.headers.get("content-type"); if (!r.ok) bad++; } catch (x) { st = "HATA " + x.message; bad++; }
    console.log(s.id.padEnd(28), String(n).padStart(3), st);
  }
  console.log(bad ? bad + " sorun" : "Tümü uygun");
})();
