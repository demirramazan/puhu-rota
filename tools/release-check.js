// Yayın öncesi kişisel bilgi / gizli anahtar taraması.
// Git'e eklenmiş tüm metin dosyalarında e-posta, Windows kullanıcı yolu, iş alan adı, şifre ve anahtar arar.
// Bulursa hata verir ve sürüm (release) derlemesini durdurur.  Kullanım: node release-check.js
"use strict";
const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const ALLOW_FILE = path.join(__dirname, "release-check-allow.txt");
// İzin verilen ifadeler (ör. gizlilik politikasındaki iletişim e-postası) — her satıra bir tane
const allow = fs.existsSync(ALLOW_FILE)
  ? fs.readFileSync(ALLOW_FILE, "utf8").split(/\r?\n/).map(s => s.trim()).filter(s => s && !s.startsWith("#"))
  : [];

const BINARY = /\.(png|jpe?g|gif|webp|ico|apk|aab|jar|pdf|zip|jks|keystore|ttf|otf|woff2?|mp4|webm|wav|mp3)$/i;
const RULES = [
  { name: "e-posta adresi", re: /[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}/g },
  { name: "Windows kullanıcı klasörü yolu", re: /[A-Za-z]\\?:[\\/]+Users[\\/]+[^\\/\s"'<>]+/gi },
  { name: "iş / kurum alan adı", re: /\bhmb\.gov\.tr\b/gi },
  { name: "özel anahtar", re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/g },
  { name: "şifre satırı", re: /\b(storePassword|keyPassword|password|passwd|secret|api[_-]?key)\s*[=:]\s*["']?[^\s"']{4,}/gi }
];
// Bu dosyaların git'te hiç olmaması gerekir
const FORBIDDEN = [/(^|\/)keystore\.properties$/, /\.jks$/i, /\.keystore$/i, /(^|\/)local\.properties$/, /(^|\/)\.env$/, /google-services\.json$/];
// Kuralın kendisini tanımlayan dosyalar ve yer tutucular
const SKIP_FILES = new Set(["tools/release-check.js", "tools/release-check-allow.txt", "tools/package-lock.json"]);
const PLACEHOLDER = /BURAYA_|example\.com|noreply@anthropic\.com|users\.noreply\.github\.com|\[İLETİŞİM E-POSTASI\]/i;

// Git deposu varsa git'teki dosyalar, yoksa (henüz git init yapılmadıysa) klasördeki dosyalar taranır
const IGNORE_DIRS = new Set([".git", "node_modules", "build", ".gradle", ".idea", ".claude"]);
const IGNORE_FILES = /(^|\/)(local\.properties|keystore\.properties)$|\.jks$|\.keystore$/i;
function walk(dir, rel) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(d => {
    const r = rel ? rel + "/" + d.name : d.name;
    if (d.isDirectory()) return IGNORE_DIRS.has(d.name) ? [] : walk(path.join(dir, d.name), r);
    return IGNORE_FILES.test(r) ? [] : [r];
  });
}
let files = [];
try { files = execSync("git ls-files", { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).split(/\r?\n/).filter(Boolean); } catch (e) { }
if (!files.length) files = walk(root, "");
const problems = [];
for (const f of files) {
  if (FORBIDDEN.some(r => r.test(f))) problems.push(`${f}: bu dosya git'e eklenmemeli`);
  if (BINARY.test(f) || SKIP_FILES.has(f)) continue;
  let text;
  try { text = fs.readFileSync(path.join(root, f), "utf8"); } catch (e) { continue; }
  const lines = text.split(/\r?\n/);
  lines.forEach((line, i) => {
    for (const rule of RULES) {
      rule.re.lastIndex = 0;
      let m;
      while ((m = rule.re.exec(line))) {
        const hit = m[0];
        if (PLACEHOLDER.test(hit) || PLACEHOLDER.test(line) && rule.name === "şifre satırı") continue;
        // Yalnızca sayı ve virgülden oluşan değerler (ör. kitap dizinindeki sayfa numaraları) şifre değildir
        if (rule.name === "şifre satırı" && /[=:]\s*["']?[\d,]+$/.test(hit)) continue;
        if (allow.some(a => hit.includes(a) || a.includes(hit))) continue;
        problems.push(`${f}:${i + 1}: ${rule.name} → ${hit.length > 60 ? hit.slice(0, 60) + "…" : hit}`);
      }
    }
  });
}

// Bu depoda commit e-postası olarak gerçek adres kullanılıyorsa uyar (hata değil)
try {
  const email = execSync("git config user.email", { cwd: root, encoding: "utf8" }).trim();
  if (email && !/noreply/i.test(email)) console.warn("⚠️  Bu depoda commit e-postası gizli değil: " + email + " (GitHub noreply adresi önerilir)");
} catch (e) { /* ayarlı değil */ }

if (problems.length) {
  console.error("❌ Yayın öncesi kontrol: " + problems.length + " sorun bulundu\n  " + problems.join("\n  "));
  console.error("İzin vermek istediğiniz bir ifade varsa tools/release-check-allow.txt dosyasına ekleyin.");
  process.exit(1);
}
console.log("✅ Yayın öncesi kontrol: " + files.length + " dosyada kişisel bilgi veya gizli anahtar bulunmadı.");
