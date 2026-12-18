// Play Store görsellerini üretir: uygulama simgesi (512), öne çıkan görsel (1024x500) ve telefon ekran görüntüleri (1080x1920).
// Kullanım (tools klasöründe):  node store-shots.js
//   Çıktı: ../Puhu-Rota-Android/store/icon-512.png, feature-1024x500.png, screenshots/01-...png
// Uygulamayı gizli (headless) Chrome/Edge'de açar; telefon çerçevesi + başlıkla fotoğraflar. İnternet gerekmez.
// Görsellerde örnek öğrenci adı "Elif" kullanılır; gerçek bir öğrencinin adı görünmez.
"use strict";
const http = require("http"), fs = require("fs"), path = require("path"), os = require("os");
const { spawn } = require("child_process");

const WWW = path.resolve(__dirname, "../www");
const STORE = path.join(__dirname, "store");
const RES = path.resolve(__dirname, "../Puhu-Rota-Android/app/src/main/res/drawable");
const OUT = path.resolve(__dirname, "../Puhu-Rota-Android/store");
const BROWSERS = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"
];
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".json": "application/json", ".woff2": "font/woff2" };
const sl = ms => new Promise(r => setTimeout(r, ms));

// ---- Android vektör simgesini (adaptive icon) SVG'ye çevir: Play simgesi uygulamadakiyle birebir aynı olsun ----
function argb(c) {
  const h = c.replace("#", "");
  if (h.length === 6) return { c: "#" + h, a: 1 };
  return { c: "#" + h.slice(2), a: +(parseInt(h.slice(0, 2), 16) / 255).toFixed(3) };
}
function vectorToSvg(xml, idp) {
  const at = (s, n) => { const m = s.match(new RegExp("android:" + n + '="([^"]*)"')); return m ? m[1] : null; };
  let defs = "", gid = 0;
  const body = xml
    .replace(/<\?xml[^>]*>|<!--[\s\S]*?-->/g, "")
    .replace(/<vector[^>]*>|<\/vector>/g, "")
    .replace(/<group([^>]*)>/g, (m, a) => {
      const px = +(at(a, "pivotX") || 0), py = +(at(a, "pivotY") || 0), sx = +(at(a, "scaleX") || 1), sy = +(at(a, "scaleY") || 1);
      const tx = +(at(a, "translateX") || 0), ty = +(at(a, "translateY") || 0);
      return `<g transform="translate(${tx + px},${ty + py}) scale(${sx},${sy}) translate(${-px},${-py})">`;
    })
    .replace(/<\/group>/g, "</g>")
    // düz renkli yol
    .replace(/<path([^>]*)\/>/g, (m, a) => {
      const d = at(a, "pathData"), fc = at(a, "fillColor"), sc = at(a, "strokeColor");
      let s = `<path d="${d}"`;
      if (fc) { const c = argb(fc); s += ` fill="${c.c}" fill-opacity="${c.a}"`; } else s += ` fill="none"`;
      if (sc) { const c = argb(sc); s += ` stroke="${c.c}" stroke-opacity="${c.a}" stroke-width="${at(a, "strokeWidth") || 1}" stroke-linecap="${at(a, "strokeLineCap") || "butt"}" stroke-linejoin="${at(a, "strokeLineJoin") || "miter"}"`; }
      return s + "/>";
    })
    // gradyanlı yol (düz yollardan sonra: çıktısı düz yol kalıbına yeniden uymasın)
    .replace(/<path([^>]*)><aapt:attr name="android:fillColor">([\s\S]*?)<\/aapt:attr><\/path>/g, (m, a, g) => {
      const id = idp + (++gid), stops = [...g.matchAll(/<item([^>]*)\/>/g)].map(x => {
        const c = argb(at(x[1], "color")); return `<stop offset="${at(x[1], "offset")}" stop-color="${c.c}" stop-opacity="${c.a}"/>`;
      }).join("");
      if (at(g, "type") === "radial") defs += `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${at(g, "centerX")}" cy="${at(g, "centerY")}" r="${at(g, "gradientRadius")}">${stops}</radialGradient>`;
      else defs += `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${at(g, "startX")}" y1="${at(g, "startY")}" x2="${at(g, "endX")}" y2="${at(g, "endY")}">${stops}</linearGradient>`;
      return `<path d="${at(a, "pathData")}" fill="url(#${id})"/>`;
    });
  return { defs, body };
}
function iconSvg() {
  const bg = vectorToSvg(fs.readFileSync(path.join(RES, "ic_bg_art.xml"), "utf8"), "b");
  const fg = vectorToSvg(fs.readFileSync(path.join(RES, "ic_fg.xml"), "utf8"), "f");
  // Adaptive icon 108 birimlik tuvalin ortadaki 72 birimi görünür; Play simgesi de bu alanı kullanır (köşeleri Google yuvarlar).
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="18 18 72 72" width="512" height="512"><defs>${bg.defs}${fg.defs}</defs>${bg.body}${fg.body}</svg>`;
}

// ---- Yerel sunucu: /app/* → www, /__* → tools/store, /__icon.svg → simge ----
function serve() {
  return new Promise(res => {
    const srv = http.createServer((req, rsp) => {
      const p = decodeURIComponent(req.url.split("?")[0]);
      if (p === "/__icon.svg") { rsp.writeHead(200, { "Content-Type": MIME[".svg"] }); return rsp.end(iconSvg()); }
      const root = p.startsWith("/__") ? STORE : WWW;
      const file = p.startsWith("/__") ? path.join(STORE, p.slice(3)) : path.join(WWW, p.replace(/^\/app/, "") === "/" ? "index.html" : p.replace(/^\/app/, ""));
      if (!path.resolve(file).startsWith(path.resolve(root))) { rsp.writeHead(403); return rsp.end(); }
      fs.readFile(file, (e, d) => { if (e) { rsp.writeHead(404); return rsp.end(); } rsp.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" }); rsp.end(d); });
    });
    srv.listen(0, "127.0.0.1", () => res(srv));
  });
}

// ---- Chrome DevTools Protocol ----
async function cdp(wsUrl) {
  const ws = new WebSocket(wsUrl); let id = 0; const wait = {}, events = [];
  await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
  ws.onmessage = m => {
    const d = JSON.parse(m.data);
    if (d.id && wait[d.id]) { wait[d.id](d); delete wait[d.id]; }
    else if (d.method === "Runtime.exceptionThrown") console.log("  [sayfa hatası]", d.params.exceptionDetails.exception && d.params.exceptionDetails.exception.description);
    else if (d.method) events.push(d.method);
  };
  const send = (method, params = {}) => new Promise((r, j) => { const i = ++id; wait[i] = d => d.error ? j(new Error(method + ": " + d.error.message)) : r(d.result); ws.send(JSON.stringify({ id: i, method, params })); });
  const evalJs = async expr => { const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception ? r.exceptionDetails.exception.description : r.exceptionDetails.text); return r.result.value; };
  const loaded = async () => { for (let k = 0; k < 100; k++) { const i = events.indexOf("Page.loadEventFired"); if (i >= 0) { events.splice(i, 1); return; } await sl(100); } throw new Error("sayfa yüklenmedi"); };
  return { send, evalJs, loaded, close: () => ws.close() };
}

(async () => {
  const exe = BROWSERS.find(p => fs.existsSync(p));
  if (!exe) throw new Error("Chrome veya Edge bulunamadı");
  const srv = await serve(), base = "http://127.0.0.1:" + srv.address().port;
  const port = 9300 + Math.floor(Math.random() * 500), prof = fs.mkdtempSync(path.join(os.tmpdir(), "rota-shots-"));
  const br = spawn(exe, ["--headless=new", "--remote-debugging-port=" + port, "--user-data-dir=" + prof, "--no-first-run", "--hide-scrollbars", "--mute-audio", "--force-color-profile=srgb", "about:blank"], { stdio: "ignore" });
  const only = process.argv[2]; // ör. "icon", "feature" ya da "3" (yalnızca 3. ekran)
  try {
    let page = null;
    for (let k = 0; k < 60 && !page; k++) { try { page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find(t => t.type === "page"); } catch (e) { } if (!page) await sl(250); }
    if (!page) throw new Error("tarayıcıya bağlanılamadı");
    const c = await cdp(page.webSocketDebuggerUrl);
    await c.send("Page.enable"); await c.send("Runtime.enable");
    await c.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-color-scheme", value: "light" }, { name: "prefers-reduced-motion", value: "reduce" }] });
    fs.mkdirSync(path.join(OUT, "screenshots"), { recursive: true });
    const rel = f => path.relative(path.resolve(__dirname, ".."), f);

    // 1) Simge 512x512
    if (!only || only === "icon") {
      await c.send("Emulation.setDeviceMetricsOverride", { width: 512, height: 512, deviceScaleFactor: 1, mobile: false });
      await c.send("Page.navigate", { url: base + "/__icon.svg" }); await c.loaded(); await sl(200);
      const img = await c.send("Page.captureScreenshot", { format: "png", clip: { x: 0, y: 0, width: 512, height: 512, scale: 1 } });
      const f = path.join(OUT, "icon-512.png"); fs.writeFileSync(f, Buffer.from(img.data, "base64")); console.log("✔ " + rel(f));
    }

    // 2) Ekran görüntüleri: 540x960 CSS piksel x2 = 1080x1920
    if (!only || /^\d+$/.test(only)) {
      await c.send("Emulation.setDeviceMetricsOverride", { width: 540, height: 960, deviceScaleFactor: 2, mobile: false });
      await c.send("Page.navigate", { url: base + "/__frame.html" }); await c.loaded(); await sl(300);
      const names = await c.evalJs("window.SHOT_NAMES");
      for (let i = 0; i < names.length; i++) {
        if (only && +only !== i + 1) continue;
        await c.evalJs(`shot(${i})`);
        const img = await c.send("Page.captureScreenshot", { format: "png" });
        const f = path.join(OUT, "screenshots", names[i] + ".png");
        fs.writeFileSync(f, Buffer.from(img.data, "base64")); console.log("✔ " + rel(f));
      }
    }

    // 3) Öne çıkan görsel: 512x250 x2 = 1024x500
    if (!only || only === "feature") {
      await c.send("Emulation.setDeviceMetricsOverride", { width: 512, height: 250, deviceScaleFactor: 2, mobile: false });
      await c.send("Page.navigate", { url: base + "/__feature.html" }); await c.loaded();
      await c.evalJs("window.ready"); await sl(300);
      const img = await c.send("Page.captureScreenshot", { format: "png" });
      const f = path.join(OUT, "feature-1024x500.png"); fs.writeFileSync(f, Buffer.from(img.data, "base64")); console.log("✔ " + rel(f));
    }
    c.close();
  } finally {
    br.kill(); srv.close();
    await sl(500); try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
  }
})().catch(e => { console.error("❌ " + e.message); process.exit(1); });
