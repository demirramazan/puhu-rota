/* Matematik soru üreteçleri: sınırsız alıştırma için her seferinde yeni sayılarla soru üretir.
   Üretilen sorular ortak soru şemasındadır (id "gen-..."), R.genCache'te tutulur, yanlış defterine eklenmez.
   source.type = "uretec". */
(function (R) {
  "use strict";
  R.genCache = {};
  var n = 0, KEYS = ["A", "B", "C", "D"];
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function gcd(a, b) { while (b) { var t = b; b = a % b; a = t; } return a; }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function sup(e) { return "^" + (e < 0 ? "(" + e + ")" : e); }

  /** Doğru cevap + çeldiriciler → karışık 4 şık. Çeldiriciler aynıysa yenisi üretilir. */
  function make(topicId, kind, difficulty, stem, correct, distractors, explanation, extraFn) {
    var seen = {}, opts = [String(correct)]; seen[String(correct)] = 1;
    distractors.forEach(function (d) { d = String(d); if (!seen[d] && opts.length < 4) { seen[d] = 1; opts.push(d); } });
    var guard = 0;
    while (opts.length < 4 && guard++ < 40) { var x = String(extraFn ? extraFn() : (+correct + ri(-9, 9))); if (!seen[x]) { seen[x] = 1; opts.push(x); } }
    opts = shuffle(opts);
    n++;
    var q = {
      id: "gen-" + kind + "-" + Date.now().toString(36) + n, topicId: topicId, outcomeCodes: (R.topicById(topicId) || {}).outcomeCodes || [],
      difficulty: difficulty, stem: stem, passage: null,
      options: opts.map(function (t, i) { return { key: KEYS[i], text: t }; }),
      correctKey: KEYS[opts.indexOf(String(correct))], explanation: explanation, imageUrl: null,
      source: { type: "uretec", detail: kind }, estimatedSeconds: [0, 45, 70, 95][difficulty]
    };
    R.genCache[q.id] = q;
    return q;
  }

  var G = {
    "mat-8-carpanlar-katlar": [
      function () {
        var g = pick([2, 3, 4, 5, 6, 8, 9, 12]), a = g * ri(2, 9), b = g * ri(2, 9);
        while (a === b) b = g * ri(2, 9);
        var e = gcd(a, b);
        return make("mat-8-carpanlar-katlar", "ebob", 1, "EBOB(" + a + ", " + b + ") kaçtır?", e, [lcm(a, b), e * 2, Math.min(a, b)],
          a + " ve " + b + " sayılarının ortak bölenlerinin en büyüğü: " + e + ". " + a + " = " + e + " · " + a / e + ", " + b + " = " + e + " · " + b / e + ".",
          function () { return pick([1, 2, 3, 4, 6]) * ri(1, 6); });
      },
      function () {
        var a = ri(4, 18), b = ri(4, 18); while (a === b) b = ri(4, 18);
        var k = lcm(a, b);
        return make("mat-8-carpanlar-katlar", "ekok", 2, "Bir otobüs " + a + " dakikada, diğeri " + b + " dakikada bir duraktan kalkıyor. İkisi birlikte kalktıktan en az kaç dakika sonra yeniden birlikte kalkarlar?",
          k, [a * b === k ? k * 2 : a * b, gcd(a, b), a + b], "Birlikte kalkış için EKOK(" + a + ", " + b + ") bulunur: " + k + " dakika.",
          function () { return k + pick([-1, 1]) * ri(1, 6) * Math.min(a, b); });
      },
      function () {
        var w = ri(2, 6) * 6, h = ri(2, 6) * 6; while (w === h) h = ri(2, 6) * 6;
        var g = gcd(w, h), cnt = (w / g) * (h / g);
        return make("mat-8-carpanlar-katlar", "fayans", 3, "Kısa kenarı " + Math.min(w, h) + " m, uzun kenarı " + Math.max(w, h) + " m olan dikdörtgen bir alan, hiç boşluk kalmadan eş ve en büyük kare parsellere ayrılacaktır. Kaç parsel oluşur?",
          cnt, [g, cnt * 2, (w / g) + (h / g)], "Karenin kenarı EBOB(" + w + ", " + h + ") = " + g + " m olmalı. Parsel sayısı (" + w + " ÷ " + g + ") · (" + h + " ÷ " + g + ") = " + cnt + ".",
          function () { return cnt + ri(1, 8); });
      }
    ],
    "mat-8-ustlu-ifadeler": [
      function () {
        var a = pick([2, 3, 5, 7]), m = ri(-4, 6), k = ri(-3, 5), s = m + k;
        return make("mat-8-ustlu-ifadeler", "carpim", 1, a + sup(m) + " · " + a + sup(k) + " işleminin sonucu hangisidir?",
          a + sup(s), [a + sup(m * k), (a * a) + sup(s), a + sup(m - k)], "Tabanlar aynıyken çarpmada üsler toplanır: " + m + " + (" + k + ") = " + s + ".",
          function () { return a + sup(s + pick([-2, -1, 1, 2])); });
      },
      function () {
        var a = pick([2, 3, 4, 5, 10]), e = ri(1, 3), v = Math.pow(a, e);
        return make("mat-8-ustlu-ifadeler", "negatif", 2, a + sup(-e) + " ifadesinin değeri kaçtır?",
          "1/" + v, ["-" + v, String(-a * e), "1/" + (a * e === v ? v * a : a * e)], "Negatif üs, tabanın çarpmaya göre tersini alır: " + a + sup(-e) + " = 1/" + a + sup(e) + " = 1/" + v + ".",
          function () { return "-1/" + v; });
      },
      function () {
        var m = ri(11, 99) / 10, e = ri(3, 8), num = Math.round(m * Math.pow(10, e));
        var str = String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        var ok = String(m).replace(".", ",") + " · 10" + sup(e);
        return make("mat-8-ustlu-ifadeler", "bilimsel", 2, str + " sayısının bilimsel gösterimi hangisidir?",
          ok, [String(m * 10).replace(".", ",") + " · 10" + sup(e - 1), String(m).replace(".", ",") + " · 10" + sup(e + 1), String(m).replace(".", ",") + " · 10" + sup(e - 1)],
          "Bilimsel gösterimde katsayı 1 ile 10 arasında olmalıdır (1 ≤ a < 10). Virgül " + e + " basamak sola kayar: " + ok + ".");
      }
    ],
    "mat-8-karekoklu": [
      function () {
        var a = ri(2, 7), b = pick([2, 3, 5, 6, 7]), v = a * a * b;
        return make("mat-8-karekoklu", "sadelestir", 1, "√" + v + " ifadesinin a√b biçimindeki en sade hâli hangisidir?",
          a + "√" + b, [b + "√" + a, (a * a) + "√" + b, (a + 1) + "√" + b], v + " = " + (a * a) + " · " + b + " olduğundan √" + v + " = √" + (a * a) + " · √" + b + " = " + a + "√" + b + ".",
          function () { return (a - 1 || a + 2) + "√" + b; });
      },
      function () {
        var k = ri(3, 12), v = k * k + ri(1, 2 * k);
        return make("mat-8-karekoklu", "arasinda", 1, "√" + v + " hangi iki ardışık doğal sayı arasındadır?",
          k + " ile " + (k + 1), [(k - 1) + " ile " + k, (k + 1) + " ile " + (k + 2), (k - 2) + " ile " + (k - 1)],
          k + "² = " + k * k + " < " + v + " < " + (k + 1) * (k + 1) + " = " + (k + 1) + "² olduğundan √" + v + ", " + k + " ile " + (k + 1) + " arasındadır.");
      },
      function () {
        var b = pick([2, 3, 5]), x = ri(2, 4), y = ri(2, 4), z = ri(1, 3);
        var res = x + y - z;
        return make("mat-8-karekoklu", "toplama", 2, "√" + (x * x * b) + " + √" + (y * y * b) + " − √" + (z * z * b) + " işleminin sonucu hangisidir?",
          res + "√" + b, [(x + y + z) + "√" + b, "√" + ((x * x + y * y + z * z) * b), (res + 1) + "√" + b],
          "Her terimi sadeleştir: " + x + "√" + b + " + " + y + "√" + b + " − " + z + "√" + b + ". Kök içleri aynı olunca katsayılar toplanır: " + res + "√" + b + ".");
      }
    ],
    "mat-8-olasilik": [
      function () {
        var r = ri(2, 9), b = ri(2, 9), y = ri(1, 6), t = r + b + y, g = gcd(r, t);
        var ok = (r / g) + "/" + (t / g);
        return make("mat-8-olasilik", "torba", 1, "Bir torbada " + r + " kırmızı, " + b + " mavi ve " + y + " yeşil bilye vardır. Rastgele çekilen bir bilyenin kırmızı olma olasılığı kaçtır?",
          ok, [r + "/" + (b + y), "1/3", b + "/" + t], "Olasılık = istenen durum / tüm durumlar = " + r + "/" + t + (g > 1 ? " = " + ok : "") + ".",
          function () { return ri(1, 5) + "/" + t; });
      },
      function () {
        var t = ri(10, 30), k = ri(2, Math.floor(t / 2)), add = ri(1, 6);
        return make("mat-8-olasilik", "ekleme", 3, "İçinde " + t + " top bulunan bir kutudan çekilen topun beyaz olma olasılığı " + k + "/" + t + "'dir. Kutuya " + add + " beyaz top eklenirse beyaz top çekme olasılığı ne olur?",
          (k + add) + "/" + (t + add), [(k + add) + "/" + t, k + "/" + (t + add), (k + 1) + "/" + (t + add)],
          "Başta " + k + " beyaz top vardır. " + add + " eklenince beyaz " + (k + add) + ", toplam " + (t + add) + " olur: " + (k + add) + "/" + (t + add) + ".",
          function () { return (k + add + ri(1, 4)) + "/" + (t + add); });
      }
    ],
    "mat-8-cebirsel": [
      function () {
        var a = ri(2, 9);
        return make("mat-8-cebirsel", "tamkare", 1, "(x + " + a + ")² ifadesinin eşiti hangisidir?",
          "x² + " + 2 * a + "x + " + a * a, ["x² + " + a * a, "x² + " + a + "x + " + a * a, "x² + " + 2 * a + "x + " + 2 * a],
          "(a + b)² = a² + 2ab + b² özdeşliğinden: x² + 2·" + a + "·x + " + a + "² = x² + " + 2 * a + "x + " + a * a + ".",
          function () { return "x² + " + (2 * a + ri(1, 4)) + "x + " + a * a; });
      },
      function () {
        var a = ri(2, 9);
        return make("mat-8-cebirsel", "ikikare", 2, "x² − " + a * a + " ifadesinin çarpanlarına ayrılmış hâli hangisidir?",
          "(x − " + a + ")(x + " + a + ")", ["(x − " + a + ")²", "(x + " + a + ")²", "(x − " + a * a + ")(x + 1)"],
          "İki kare farkı: a² − b² = (a − b)(a + b). Burada " + a * a + " = " + a + "² olduğundan (x − " + a + ")(x + " + a + ").");
      },
      function () {
        var a = ri(2, 6), b = ri(1, 9), c = ri(2, 5), x = ri(2, 5);
        var v = a * x + b - c;
        return make("mat-8-cebirsel", "deger", 1, "x = " + x + " için " + a + "x + " + b + " − " + c + " ifadesinin değeri kaçtır?",
          v, [a + x + b - c, a * x + b + c, a * (x + b) - c], "x yerine " + x + " yazılır: " + a + " · " + x + " + " + b + " − " + c + " = " + v + ".");
      }
    ],
    "mat-8-veri-analizi": [
      function () {
        var ang = pick([30, 40, 45, 60, 72, 90, 120, 150]), unit = 360 / gcd(360, ang), T = unit * ri(1, Math.max(1, Math.floor(120 / unit)));
        if (T < 12) T = unit * Math.ceil(12 / unit);
        var c = T * ang / 360, what = pick(["futbolu", "basketbolu", "voleybolu", "yüzmeyi", "satrancı"]);
        return make("mat-8-veri-analizi", "daire", 2, "Bir okulda " + T + " öğrencinin en sevdiği spor daire grafiğiyle gösterilmiştir. " + what.charAt(0).toUpperCase() + what.slice(1) + " seçenleri gösteren daire diliminin merkez açısı " + ang + "° ise kaç öğrenci " + what + " seçmiştir?",
          c, [ang, Math.round(T * ang / 180), c + pick([2, 3, 4])], "Tüm daire 360° ve " + T + " öğrenciyi gösterir. " + ang + "° için " + T + " · " + ang + " ÷ 360 = " + c + " öğrenci.",
          function () { return c + pick([-1, 1]) * ri(1, 5); });
      },
      function () {
        var ang = pick([20, 30, 36, 40, 45, 60, 72, 90]), c = ri(2, 12), T = c * 360 / ang;
        return make("mat-8-veri-analizi", "toplam", 2, "Bir daire grafiğinde " + c + " kişi " + ang + "°'lik dilimle gösterilmiştir. Grafikte toplam kaç kişinin verisi vardır?",
          T, [c * ang, T / 2, T + c], "Her kişi " + ang + " ÷ " + c + " derece eder. 360° = " + c + " · (360 ÷ " + ang + ") = " + T + " kişi.",
          function () { return T + pick([-1, 1]) * c; });
      },
      function () {
        var k = ri(4, 5), ints = [], sum = 0;
        for (var i = 0; i < k; i++) { var v = ri(6, 40); ints.push(v); sum += v; }
        if (sum % k) { ints[k - 1] += k - sum % k; sum += k - sum % k; }
        var vals = ints.map(function (x) { return x * 5; }), tot = sum * 5, m = tot / k;
        return make("mat-8-veri-analizi", "ortalama", 1, "Bir kırtasiyenin son " + k + " gündeki defter satışları sırasıyla " + vals.join(", ") + " adettir. Günlük ortalama satış kaç adettir?",
          m, [Math.max.apply(null, vals), tot, m + 5], "Ortalama = toplam ÷ gün sayısı = " + tot + " ÷ " + k + " = " + m + ".",
          function () { return m + pick([-1, 1]) * ri(2, 10); });
      }
    ],
    "fen-8-basinc": [
      function () {
        var S = pick([0.2, 0.25, 0.5, 2, 4, 5]), P = ri(2, 15) * 20, F = Math.round(P * S);
        var s = String(S).replace(".", ",");
        return make("fen-8-basinc", "kati", 1, "Ağırlığı " + F + " N olan bir cisim, yere " + s + " m²'lik yüzeyle temas ediyor. Cismin zemine uyguladığı basınç kaç Pa'dır?",
          P, [Math.round(F * S), F, P * 2], "Katı basıncı = ağırlık ÷ yüzey alanı = " + F + " ÷ " + s + " = " + P + " Pa (N/m²).",
          function () { return P + pick([-1, 1]) * ri(1, 6) * 20; });
      },
      function () {
        var a = ri(1, 3), b = a + ri(1, 3), c = b + ri(1, 3);
        var faces = [a + " cm × " + b + " cm", a + " cm × " + c + " cm", b + " cm × " + c + " cm"];
        var max = pick([true, false]);
        return make("fen-8-basinc", "yuzey", 2, "Boyutları " + a + " cm, " + b + " cm ve " + c + " cm olan bir tuğla, yüzlerinden biri yere gelecek şekilde konuluyor. Tuğlanın yere uyguladığı basınç hangi yüzeyi üzerine konulduğunda " + (max ? "en büyük" : "en küçük") + " olur?",
          max ? faces[0] : faces[2], [max ? faces[2] : faces[0], faces[1], "Hepsinde eşit olur"], "Ağırlık değişmez; basınç yüzey alanıyla ters orantılıdır. " + (max ? "En küçük yüzey (" + faces[0] + ") en büyük basıncı" : "En büyük yüzey (" + faces[2] + ") en küçük basıncı") + " oluşturur.");
      }
    ],
    "fen-8-kalitim": [
      function () {
        var P = ["SS", "Ss", "ss"], p1 = pick(P), p2 = pick(P);
        var kids = []; p1.split("").forEach(function (x) { p2.split("").forEach(function (y) { kids.push(x + y); }); });
        var want = pick(["yesil", "sari", "heterozigot"]), cnt = kids.filter(function (k) {
          return want === "yesil" ? k === "ss" : want === "sari" ? k.indexOf("S") >= 0 : k.indexOf("S") >= 0 && k.indexOf("s") >= 0;
        }).length;
        var frac = function (n) { return n === 0 ? "0" : n === 4 ? "1" : n === 2 ? "1/2" : n + "/4"; };
        var label = want === "yesil" ? "yeşil tohumlu" : want === "sari" ? "sarı tohumlu" : "heterozigot (Ss) genotipli";
        return make("fen-8-kalitim", "caprazlama", 2, "Bezelyelerde sarı tohum rengi (S) yeşil tohum rengine (s) baskındır. " + p1 + " ve " + p2 + " genotipli iki bezelye çaprazlanırsa oluşacak bir bezelyenin " + label + " olma olasılığı kaçtır?",
          frac(cnt), ["0", "1/4", "1/2", "3/4", "1"].filter(function (x) { return x !== frac(cnt); }).slice(0, 3),
          "Çaprazlama tablosu: " + kids.join(", ") + ". Dört olasılıktan " + cnt + " tanesi " + label + ": " + frac(cnt) + ".");
      }
    ]
  };
  // Olasılık: zar soruları (Türkçe ayrılma eki: 1'den, 3'ten ...)
  var EK = { 1: "den", 2: "den", 3: "ten", 4: "ten", 5: "ten" };
  G["mat-8-olasilik"].push(function () {
    var k = ri(1, 5), big = pick([true, false]), n = big ? 6 - k : k - 1;
    if (n === 0) { k = 3; n = big ? 3 : 2; }
    var g = gcd(n, 6), ok = n / g + "/" + 6 / g;
    return make("mat-8-olasilik", "zar", 1, "Hilesiz bir zar atılıyor. Üst yüze " + k + "'" + EK[k] + " " + (big ? "büyük" : "küçük") + " bir sayı gelme olasılığı kaçtır?",
      ok, [(n + 1) + "/6", n + "/5", (6 - n) + "/6"], k + "'" + EK[k] + (big ? " büyük" : " küçük") + " sayılar: " + n + " tane. Olasılık = " + n + "/6" + (g > 1 ? " = " + ok : "") + ".",
      function () { return ri(1, 5) + "/6"; });
  });

  R.canGenerate = function (topicId) { return !!G[topicId]; };
  /** Bir konudan n adet yeni soru üretir (üreteç yoksa boş dizi). */
  R.generate = function (topicId, count) {
    var fs = G[topicId]; if (!fs) return [];
    var out = []; for (var i = 0; i < count; i++) out.push(fs[i % fs.length]());
    return shuffle(out);
  };
  R.generatorTopics = Object.keys(G);
})(window.ROTA);
