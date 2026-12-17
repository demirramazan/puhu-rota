/* www/js altındaki içerik dosyalarını tarayıcı olmadan yükler (Node). */
const fs = require("fs"), path = require("path"), vm = require("vm");
module.exports = function loadContent() {
  const dir = path.join(__dirname, "..", "www", "js");
  const ctx = { window: {}, console };
  ctx.window.window = ctx.window;
  vm.createContext(ctx);
  const files = ["content.js", "data-matematik.js", "data-fen.js", "data-turkce.js", "data-inkilap.js", "data-din.js", "data-ingilizce.js", "data-sorular-2.js", "data-sorular-3.js", "data-deneme-1.js", "data-deneme-2.js", "data-lgs-puan.js",
    "data-etkinlikler.js", "data-videolar.js", "data-meb.js", "generators.js"];
  for (const f of files) {
    const p = path.join(dir, f);
    if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, "utf8"), ctx, { filename: f });
  }
  return ctx.window.ROTA;
};
