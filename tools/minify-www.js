// Puhu Rota web dosyalarını (www) küçültüp okunması zor hâle getirerek hedef klasöre kopyalar.
// Kullanım: node minify-www.js <kaynak-www> <hedef-www>
// Android sürüm (release) derlemesinde Gradle otomatik çalıştırır; iOS sürümü henüz yok
"use strict";
const fs = require("fs");
const path = require("path");

let terser;
try { terser = require("terser"); } catch (e) {
  console.error("terser bulunamadı. Bir kez şu komutu çalıştırın:  cd tools  ve  npm install");
  process.exit(1);
}

const [src, dst] = process.argv.slice(2);
if (!src || !dst) { console.error("Kullanım: node minify-www.js <kaynak-www> <hedef-www>"); process.exit(1); }
const BANNER = "/*! Puhu Rota · © 2026 Ramazan Demir · Tüm hakları saklıdır. İzinsiz kopyalanamaz, çoğaltılamaz, dağıtılamaz. */";

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(d => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : [p];
  });
}

function minifyCss(css) {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([{};:,>])\s*/g, "$1")
    .replace(/;}/g, "}")
    .trim();
}

(async () => {
  const files = walk(src);
  let before = 0, after = 0;
  fs.rmSync(dst, { recursive: true, force: true });
  for (const f of files) {
    const rel = path.relative(src, f), out = path.join(dst, rel);
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const buf = fs.readFileSync(f);
    before += buf.length;
    let data = buf;
    if (f.endsWith(".js")) {
      const r = await terser.minify(buf.toString("utf8"), {
        compress: { passes: 2 },
        mangle: true,          // yerel değişken adlarını kısalt (genel adlar korunur)
        format: { comments: false, preamble: BANNER, ascii_only: false }
      });
      if (!r.code) throw new Error("küçültülemedi: " + rel);
      data = Buffer.from(r.code, "utf8");
    } else if (f.endsWith(".css")) {
      data = Buffer.from(BANNER + "\n" + minifyCss(buf.toString("utf8")), "utf8");
    }
    fs.writeFileSync(out, data);
    after += data.length;
  }
  console.log("www küçültüldü: " + files.length + " dosya, " + Math.round(before / 1024) + " KB → " + Math.round(after / 1024) + " KB → " + dst);
})().catch(e => { console.error(e.message); process.exit(1); });
