/* www/js altındaki içerik dosyalarını tarayıcı olmadan yükler (Node). */
const fs = require("fs"), path = require("path"), vm = require("vm");
// opts.onQuestion(q, orijinalŞıklar, orijinalDoğruŞık): her soru eklendiğinde çağrılır (denetim araçları için).
module.exports = function loadContent(opts) {
  const dir = path.join(__dirname, "..", "www", "js");
  const ctx = { window: {}, console };
  ctx.window.window = ctx.window;
  vm.createContext(ctx);
  const files = ["content.js", "data-matematik.js", "data-fen.js", "data-turkce.js", "data-inkilap.js", "data-din.js", "data-ingilizce.js", "data-sorular-2.js", "data-sorular-3.js", "data-deneme-1.js", "data-deneme-2.js", "data-lgs-puan.js",
    "data-etkinlikler.js", "data-videolar.js", "data-meb.js", "generators.js"];
  for (const f of files) {
    const p = path.join(dir, f);
    if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, "utf8"), ctx, { filename: f });
    if (f === "content.js" && opts && opts.onQuestion) {
      const R = ctx.window.ROTA, orig = R.q;
      R.q = function (t, d, stem, options, correctKey) { const q = orig.apply(this, arguments); opts.onQuestion(q, options.slice(), correctKey, f); return q; };
    }
  }
  return ctx.window.ROTA;
};
