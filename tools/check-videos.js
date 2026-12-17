/* Video ve oynatma listesi kimliklerini YouTube oEmbed ile doğrular. Kullanım: node tools/check-videos.js */
const R = require("./load-content")();
const V = R.videos, ids = new Map();
const add = (kind, id, where) => { const k = kind + ":" + id; if (!ids.has(k)) ids.set(k, { kind, id, where: [] }); ids.get(k).where.push(where); };
Object.entries(V.byTopic).forEach(([t, list]) => list.forEach(x => add("v", x.v, t)));
V.lists.concat(V.solutions).forEach(x => x.list ? add("list", x.list, x.t) : add("v", x.v, x.t));
V.meb.forEach(x => add("v", x.v, x.t));
(async () => {
  let bad = 0;
  for (const it of ids.values()) {
    const url = it.kind === "v" ? "https://www.youtube.com/watch?v=" + it.id : "https://www.youtube.com/playlist?list=" + it.id;
    const r = await fetch("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent(url));
    if (r.ok) { const j = await r.json(); console.log("OK  ", it.id, "|", j.author_name, "|", j.title.slice(0, 70)); }
    else { bad++; console.log("FAIL", it.id, r.status, it.where.join(", ")); }
  }
  console.log(bad ? bad + " kimlik doğrulanamadı" : "Tümü doğrulandı (" + ids.size + ")");
  process.exitCode = bad ? 1 : 0;
})();
