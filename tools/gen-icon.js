// Puhu Rota uygulama simgesi: Android adaptive icon vektörlerini üretir (arka plan + ön plan)
const fs = require("fs"), path = require("path");
const out = process.argv[2] || path.join(__dirname, "../Puhu-Rota-Android/app/src/main/res/drawable");
const f = n => +n.toFixed(2);
const ell = (cx, cy, rx, ry) => `M${f(cx - rx)},${cy} a${rx},${ry} 0 1,0 ${f(2 * rx)},0 a${rx},${ry} 0 1,0 ${f(-2 * rx)},0`;
const circ = (cx, cy, r) => ell(cx, cy, r, r);
const P = (d, fill, extra = "") => `    <path android:pathData="${d}" android:fillColor="${fill}"${extra} />`;
const S = (d, color, w) => `    <path android:pathData="${d}" android:strokeColor="${color}" android:strokeWidth="${w}" android:strokeLineCap="round" android:strokeLineJoin="round" />`;
const lin = (x1, y1, x2, y2, stops) => `<aapt:attr name="android:fillColor"><gradient android:type="linear" android:startX="${x1}" android:startY="${y1}" android:endX="${x2}" android:endY="${y2}">${stops.map(s => `<item android:offset="${s[0]}" android:color="${s[1]}" />`).join("")}</gradient></aapt:attr>`;
const rad = (cx, cy, r, stops) => `<aapt:attr name="android:fillColor"><gradient android:type="radial" android:centerX="${cx}" android:centerY="${cy}" android:gradientRadius="${r}">${stops.map(s => `<item android:offset="${s[0]}" android:color="${s[1]}" />`).join("")}</gradient></aapt:attr>`;
const GP = (d, grad) => `    <path android:pathData="${d}">${grad}</path>`;

// Noktalı rota: kübik eğri boyunca eşit aralıklı noktalar
function dots(segs, gap, r) {
  let pts = [], carry = 0;
  segs.forEach(([p0, p1, p2, p3]) => {
    const B = t => [0, 1].map(i => (1 - t) ** 3 * p0[i] + 3 * (1 - t) ** 2 * t * p1[i] + 3 * (1 - t) * t * t * p2[i] + t ** 3 * p3[i]);
    let prev = B(0), acc = carry;
    if (!pts.length) pts.push(prev);
    for (let k = 1; k <= 400; k++) {
      const c = B(k / 400); acc += Math.hypot(c[0] - prev[0], c[1] - prev[1]); prev = c;
      if (acc >= gap) { pts.push(c); acc = 0; }
    }
    carry = 0;
  });
  return pts.map(p => circ(f(p[0]), f(p[1]), r)).join(" ");
}

const head = `<?xml version="1.0" encoding="utf-8"?>\n<vector xmlns:android="http://schemas.android.com/apk/res/android" xmlns:aapt="http://schemas.android.com/aapt"\n    android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">\n`;

const bg = head + `    <!-- Puhu Rota simgesi (arka plan): mor-gece mavisi gökyüzü, sıcak ışıltı, hedef yıldızına giden noktalı rota -->\n` + [
  GP("M0,0 h108 v108 h-108 Z", lin(18, 18, 90, 90, [[0, "#FF8B5CF6"], [0.5, "#FF4F46E5"], [1, "#FF1E1B4B"]])),
  GP(circ(54, 60, 34), rad(54, 60, 34, [[0, "#99FFD166"], [1, "#00FFD166"]])),
  P(dots([[[25, 80], [20, 60], [30, 40], [46, 32]]], 4.6, 1.1), "#FFD166"),
  P(dots([[[66, 31], [70, 31], [73, 33], [75, 35]]], 4.6, 1.1), "#FFD166"),
  P("M78,26.5 l1.9,3.9 4.3,0.6 -3.1,3 0.7,4.3 -3.8,-2 -3.8,2 0.7,-4.3 -3.1,-3 4.3,-0.6 Z", "#FFD166"),
  P([circ(34, 28, 1.1), circ(28, 44, 0.8), circ(84, 48, 1), circ(80, 64, 0.75), circ(58, 24, 0.8)].join(" "), "#FFFFFF"),
].join("\n") + "\n</vector>\n";

const fg = head + `    <!-- Puhu Rota simgesi (ön plan): mezuniyet kepli turkuaz baykuş -->\n    <group android:pivotX="54" android:pivotY="62" android:scaleX="0.86" android:scaleY="0.86">\n` + [
  GP(ell(54, 66, 27, 25), lin(0, 44, 0, 88, [[0, "#FF2DD4F0"], [1, "#FF0A86A8"]])),
  P("M28,66 q-4,14 8,22 q-2,-12 2,-20 Z M80,66 q4,14 -8,22 q2,-12 -2,-20 Z", "#0A6F8C"),
  P(ell(54, 84, 13, 8), "#FDF3E1"),
  S("M47,82 q3.5,3 7,0 q3.5,3 7,0", "#E7CBA0", 1.4),
  P(circ(43.5, 63, 11.5) + " " + circ(64.5, 63, 11.5), "#FDF3E1"),
  P(circ(43.5, 63, 8.6) + " " + circ(64.5, 63, 8.6), "#FFFFFF"),
  P(circ(45, 64, 4.9) + " " + circ(63, 64, 4.9), "#1B1830"),
  P(circ(46.8, 62, 1.7) + " " + circ(64.8, 62, 1.7), "#FFFFFF"),
  P("M50,72 L58,72 L54,79 Z", "#F5B83D"),
  P("M38,44 L38,50 Q54,57 70,50 L70,44 Z", "#2E2B4F"),
  P("M26,41 L54,30 L82,41 L54,52 Z", "#1F1D36"),
  S("M30,41 L54,31.6 L78,41", "#4A4672", 1),
  S("M54,41 L31,45 L31,55", "#FFD166", 1.8),
  P("M29,54 h4 l1,6 h-6 Z", "#FFD166"),
  P(circ(54, 41, 2), "#FFD166"),
].map(l => "    " + l).join("\n") + "\n    </group>\n</vector>\n";

fs.writeFileSync(path.join(out, "ic_bg_art.xml"), bg);
fs.writeFileSync(path.join(out, "ic_fg.xml"), fg);
console.log("ok", bg.length, fg.length);
