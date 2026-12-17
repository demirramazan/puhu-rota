/* Puhu maskotu: SVG baykuş. Ruh hâlleri: happy (sevinen), think (düşünen), cheer (cesaretlendiren), party (kutlayan).
   Profil avatarı aynı çizimi kullanır: renk ve aksesuar öğrenciye özgüdür. */
(function () {
  "use strict";
  var COLORS = {
    gece: ["#3730A3", "#4F46E5"], orman: ["#166534", "#22A35A"], kehribar: ["#9A4A10", "#D9771F"], gul: ["#9D174D", "#DB2777"],
    deniz: ["#0E7490", "#0EA5C6"], kul: ["#475569", "#64748B"], mor: ["#6B21A8", "#9333EA"], toprak: ["#5B3A29", "#8D5B3A"]
  };
  var ACCS = ["yok", "gozluk", "kulaklik", "bere", "kep", "yildiz"];
  var ACC_NAMES = { yok: "Sade", gozluk: "Gözlük", kulaklik: "Kulaklık", bere: "Bere", kep: "Kep", yildiz: "Yıldız rozet" };
  var COLOR_NAMES = { gece: "Gece", orman: "Orman", kehribar: "Kehribar", gul: "Gül", deniz: "Deniz", kul: "Kül", mor: "Mor", toprak: "Toprak" };

  function eyes(mood) {
    var s = "";
    // göz akı
    s += '<circle cx="44" cy="54" r="15" fill="#fff"/><circle cx="76" cy="54" r="15" fill="#fff"/>';
    s += '<circle cx="44" cy="54" r="15" fill="none" stroke="#F5B83D" stroke-width="3.5"/><circle cx="76" cy="54" r="15" fill="none" stroke="#F5B83D" stroke-width="3.5"/>';
    if (mood === "party") {
      // mutluluktan kapanmış gözler
      s += '<path d="M36 56 q8 -9 16 0" fill="none" stroke="#1B1830" stroke-width="4" stroke-linecap="round"/>';
      s += '<path d="M68 56 q8 -9 16 0" fill="none" stroke="#1B1830" stroke-width="4" stroke-linecap="round"/>';
      return s;
    }
    var dx = 0, dy = 0;
    if (mood === "think") { dx = -3; dy = -4; }
    if (mood === "cheer") { dy = 1; }
    s += '<circle cx="' + (44 + dx) + '" cy="' + (55 + dy) + '" r="7" fill="#1B1830"/><circle cx="' + (76 + dx) + '" cy="' + (55 + dy) + '" r="7" fill="#1B1830"/>';
    s += '<circle cx="' + (46.5 + dx) + '" cy="' + (52 + dy) + '" r="2.4" fill="#fff"/><circle cx="' + (78.5 + dx) + '" cy="' + (52 + dy) + '" r="2.4" fill="#fff"/>';
    // göz kırpma kapağı
    s += '<g class="lid"><ellipse cx="44" cy="54" rx="15.5" ry="15.5" fill="var(--owl-a)"/><ellipse cx="76" cy="54" rx="15.5" ry="15.5" fill="var(--owl-a)"/></g>';
    if (mood === "think") s += '<path d="M64 33 q12 -6 22 2" fill="none" stroke="#1B1830" stroke-width="3" stroke-linecap="round"/>';
    if (mood === "cheer") s += '<path d="M33 36 q10 -4 20 1 M67 37 q10 -5 20 -1" fill="none" stroke="#1B1830" stroke-width="2.6" stroke-linecap="round"/>';
    return s;
  }

  function beak(mood) {
    if (mood === "party" || mood === "happy") return '<path d="M53 66 L67 66 L60 78 Z" fill="#F5B83D"/><path d="M55 70 q5 5 10 0" fill="#B45309"/>';
    return '<path d="M53 66 L67 66 L60 77 Z" fill="#F5B83D"/>';
  }

  function wings(mood) {
    if (mood === "party") return '<path d="M20 76 q-16 -18 -10 -38 q10 12 22 26 Z" fill="var(--owl-a)"/><path d="M100 76 q16 -18 10 -38 q-10 12 -22 26 Z" fill="var(--owl-a)"/>';
    if (mood === "cheer") return '<path d="M22 72 q-12 18 2 34 q8 -16 4 -32 Z" fill="var(--owl-a)"/><path d="M98 80 q14 -10 16 -30 q-12 2 -20 18 Z" fill="var(--owl-a)"/><circle cx="113" cy="48" r="5" fill="var(--owl-a)"/>';
    if (mood === "think") return '<path d="M22 72 q-12 18 2 34 q8 -16 4 -32 Z" fill="var(--owl-a)"/><path d="M98 76 q-6 8 -22 6 q6 -10 18 -14 Z" fill="var(--owl-a)"/>';
    return '<path d="M22 72 q-12 18 2 34 q8 -16 4 -32 Z" fill="var(--owl-a)"/><path d="M98 72 q12 18 -2 34 q-8 -16 -4 -32 Z" fill="var(--owl-a)"/>';
  }

  function acc(a) {
    switch (a) {
      case "gozluk": return '<g fill="none" stroke="#111" stroke-width="3"><circle cx="44" cy="54" r="17"/><circle cx="76" cy="54" r="17"/><path d="M61 52 h-2"/></g>';
      case "kulaklik": return '<path d="M22 50 q0 -40 38 -40 q38 0 38 40" fill="none" stroke="#111" stroke-width="5"/><rect x="14" y="44" width="12" height="22" rx="5" fill="#F43F5E"/><rect x="94" y="44" width="12" height="22" rx="5" fill="#F43F5E"/>';
      case "bere": return '<path d="M28 34 q32 -34 64 0 Z" fill="#E11D48"/><rect x="26" y="30" width="68" height="9" rx="4" fill="#FB7185"/><circle cx="60" cy="8" r="6" fill="#FDE68A"/>';
      case "kep": return '<path d="M60 6 L94 18 L60 30 L26 18 Z" fill="#111827"/><rect x="42" y="20" width="36" height="9" fill="#111827"/><path d="M90 19 L92 34" stroke="#F5B83D" stroke-width="2"/><circle cx="92" cy="36" r="3" fill="#F5B83D"/>';
      case "yildiz": return '<path d="M88 84 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="1.5"/>';
      default: return "";
    }
  }

  function extras(mood) {
    if (mood === "think") return '<g fill="#F5B83D" font-weight="900" font-family="system-ui"><text x="96" y="22" font-size="20">?</text><text x="108" y="10" font-size="12">?</text></g>';
    if (mood === "party") return '<g><rect x="4" y="16" width="6" height="10" rx="2" fill="#F43F5E" transform="rotate(-20 7 21)"/><rect x="106" y="12" width="6" height="10" rx="2" fill="#22C55E" transform="rotate(25 109 17)"/><circle cx="16" cy="4" r="3" fill="#F5B83D"/><circle cx="102" cy="30" r="3" fill="#3B82F6"/></g>';
    return "";
  }

  /** opts: {mood, color, acc, cls, label} */
  function owl(opts) {
    opts = opts || {};
    var mood = opts.mood || "happy";
    var c = COLORS[opts.color] || COLORS.gece;
    var label = opts.label || ({ happy: "Puhu gülümsüyor", think: "Puhu düşünüyor", cheer: "Puhu seni cesaretlendiriyor", party: "Puhu kutluyor" })[mood];
    var svg = '<svg viewBox="0 0 120 124" role="img" aria-label="' + label + '" style="--owl-a:' + c[0] + ';--owl-b:' + c[1] + '">' +
      extras(mood) +
      '<path d="M30 26 L38 6 L48 24 Z M90 26 L82 6 L72 24 Z" fill="var(--owl-a)"/>' +
      '<ellipse cx="60" cy="74" rx="40" ry="44" fill="var(--owl-b)"/>' +
      '<ellipse cx="60" cy="88" rx="25" ry="26" fill="#FDF3E1" opacity=".9"/>' +
      '<path d="M50 84 q5 4 10 0 q5 4 10 0 M46 96 q7 4 14 0 q7 4 14 0" fill="none" stroke="#E7CBA0" stroke-width="2.2" stroke-linecap="round"/>' +
      wings(mood) + eyes(mood) + beak(mood) +
      '<path d="M48 116 l-4 6 M52 117 v6 M68 117 v6 M72 116 l4 6" stroke="#F5B83D" stroke-width="3" stroke-linecap="round"/>' +
      acc(opts.acc) + "</svg>";
    return '<div class="owl ' + (opts.cls || "") + '">' + svg + "</div>";
  }

  window.Mascot = { owl: owl, COLORS: COLORS, ACCS: ACCS, ACC_NAMES: ACC_NAMES, COLOR_NAMES: COLOR_NAMES };
})();
