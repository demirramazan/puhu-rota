/* Puhu'ya Sor: çevrimdışı çalışan, YALNIZCA uygulamadaki içerikten cevap veren yardımcı.
   - Sorunun ne istediğini anlar: tanım (nedir), fark (X ile Y farkı), neden, örnek, LGS taktiği, soru isteme, konu anlatma.
   - Konu anlatımlarında eş anlamlı ifadeler ve Türkçe ek ayıklamayla arar; konunun en uygun CÜMLELERİNİ seçip doğrudan cevap verir.
   - Önceki soruyu hatırlar: "örnek ver", "neden?", "anlamadım" gibi devam soruları son konuyla cevaplanır.
   - Bulamazsa uydurmaz: "Bu konuyu uygulamada bulamadım" der ve en yakın konuları önerir.
   - Matematik: işlem önceliğiyle hesap, birinci dereceden denklem, yüzde, EBOB/EKOK, karekök, üslü sayı, asal çarpanlar (adım adım).
   - İngilizce kelime/kalıp anlamları uygulamadaki ünite listelerinden bulunur.
   - Ders dışı sorularda nazikçe derslere yönlendirir. Deneme sırasında kullanılamaz (sınav ekranlarında menü yoktur). */
(function () {
  "use strict";
  var R = window.ROTA, A = window.App, h = A.h, fmt = A.fmt, V = A.views, ACT = A.act;
  var msgs = [], prefill = "", lastTopic = null;
  var STOP = ("bir bu şu o ve ile de da mi mı mu mü ne nedir nasıl neden niçin niye hangi hangisi hangileri kaç için gibi daha en çok az ama fakat veya ya ki ise olan olur oluyor " +
    "yapılır nelerdir anlat anlatır anlatırmısın anlatır mısın açıkla açıklar söyle söyler bana bize biraz lütfen acaba konusu konusunu konu hakkında ders dersi var yok ben sen " +
    "demek denir ne demek nedemek kime neye örnek örneği örnekle ver verir misin misin musun lgs sınav sınavda soru sorusu soruları cevap peki şimdi tamam puhu " +
    "the a an is are what how why does do mean").split(" ");
  var OFF = ["futbol", "maç skoru", "dizi", "şarkı", "instagram", "tiktok", "youtuber", "sevgili", "kumar", "bahis", "hack", "oyun hilesi"];

  // ---------- Türkçe metin işleme ----------
  var SUF = ["larinin", "lerinin", "larini", "lerini", "larin", "lerin", "lari", "leri", "lar", "ler", "nin", "nun", "dan", "den", "tan", "ten", "inin", "unun",
    "ini", "unu", "si", "su", "in", "un", "da", "de", "ta", "te", "yi", "yu", "ya", "ye", "dir", "dur", "tir", "tur", "i", "u", "a", "e"];
  function root(w) {
    for (var k = 0; k < 2; k++) {
      for (var i = 0; i < SUF.length; i++) { var s = SUF[i]; if (w.length - s.length >= 4 && w.slice(-s.length) === s) { w = w.slice(0, -s.length); break; } }
    }
    return w;
  }
  function tokens(s) {
    return A.trFold(s).replace(/['’][a-z]+/g, "").replace(/[^a-z0-9√^ ]+/g, " ").split(/\s+/).filter(function (w) { return w.length > 1 && STOP.indexOf(w) < 0; });
  }
  var STOPF = null;
  function stopF() { if (!STOPF) { STOPF = {}; STOP.forEach(function (w) { STOPF[A.trFold(w)] = 1; }); } return STOPF; }
  function qTokens(s) { var sf = stopF(); return tokens(s).filter(function (w) { return !sf[w]; }); }
  function sm(a, b) {
    if (a === b) return true;
    var ra = root(a), rb = root(b); if (ra === rb && ra.length >= 3) return true;
    var n = Math.min(a.length, b.length); return n >= 5 && a.slice(0, Math.max(5, n - 2)) === b.slice(0, Math.max(5, n - 2));
  }
  // Öğrencilerin kullandığı farklı ifadeler → uygulamadaki terimler
  var SYN = {
    "ihtimal": "olasilik", "sans": "olasilik", "kuvvet": "us uslu", "uzeri": "us uslu", "kare kok": "karekok", "kok": "karekok", "obeb": "ebob", "okek": "ekok",
    "ortak bolen": "ebob", "ortak kat": "ekok", "bilimsel gosterim": "bilimsel gosterim uslu", "irrasyonel": "karekok irrasyonel", "ozdeslik": "ozdeslik cebirsel",
    "grafik": "grafik veri", "histogram": "grafik veri", "genetik": "dna gen", "gen": "dna gen", "kalitsal": "kalitim", "bezelye": "mendel kalitim", "carprazla": "caprazlama kalitim",
    "evrim": "adaptasyon dogal secilim", "uyum": "adaptasyon", "yaz kis": "mevsim", "eksen": "eksen egikligi mevsim", "gunes isinlari": "mevsim", "meltem": "ruzgar",
    "hava olay": "hava durumu iklim", "kar ayakkabi": "kati basinci yuzey alani", "kayak": "kati basinci yuzey alani", "baraj": "sivi basinci derinlik", "pipet": "acik hava basinci",
    "vantuz": "acik hava basinci", "element": "periyodik", "erime": "fiziksel degisim", "yanma": "kimyasal degisim", "paslanma": "kimyasal degisim",
    "mecaz": "mecaz anlam", "es anlamli": "es anlam", "zit anlamli": "zit anlam", "ana fikir": "ana dusunce paragraf", "eylemsi": "fiilimsi", "isim-fiil": "isim fiil",
    "sifat-fiil": "sifat fiil", "zarf-fiil": "zarf fiil", "tumlec": "dolayli tumlec", "teshis": "kisilestirme", "tesbih": "benzetme", "mubalaga": "abartma",
    "ataturk": "mustafa kemal", "kurtulus savasi": "cephe sakarya buyuk taarruz", "milli mucadele": "kongre cephe kuvayi milliye", "meclis": "tbmm", "misakimilli": "misak milli",
    "lozan antlasmasi": "lozan", "sevr antlasmasi": "sevr", "mondros ateskes": "mondros", "fitre": "sadaka fitr", "davet": "invitation", "tarif": "recipe",
    "telefonda": "phone", "sifre": "password internet", "mutfak": "kitchen recipe", "arkadaslik": "friendship", "hobi": "teen life like",
    "yazin": "mevsim gunes isinlari", "kisin": "mevsim gunes isinlari", "yaz mevsimi": "mevsim", "kis mevsimi": "mevsim", "gece gunduz": "mevsim ekinoks",
    "accept": "kabul davet", "refuse": "ret reddetme davet", "invite": "davet invitation", "invitation": "davet", "apologize": "ozur", "recipe": "tarif"
  };
  // Kısa anahtarlar (gen, kök…) tam kelime olarak, uzunlar ekli hâlleriyle de eşleşir
  function expand(q) {
    var f = " " + A.trFold(q).replace(/[^a-z0-9 -]+/g, " ").replace(/\s+/g, " ") + " ", add = [];
    Object.keys(SYN).forEach(function (k) { if (f.indexOf(" " + k + (k.length <= 4 ? " " : "")) >= 0) add.push(SYN[k]); });
    return add.length ? q + " " + add.join(" ") : q;
  }
  // Niyet kelimeleri çıkarıldıktan sonra soruda konu kelimesi kalmıyorsa devam sorusudur ("örnek ver", "anlamadım")
  var INTENT_W = /^(anlamadim|anlayamadim|anlamadi|basit|basitce|kolay|tekrar|ornek|ornekle|ver|soru|sor|dene|test|taktik|ipucu|ipuclari|cikar|sorulur|coz|cozelim|nasil|neden|nicin|niye|peki|biraz|daha|bunu|onu|bir|anlat|lgsde|sinavda|beni|bana|yeni|baska|devam|tamam|evet|hayir)$/;
  function contentTokens(q) { return qTokens(q).filter(function (w) { return !INTENT_W.test(w); }); }
  function sentences(s) { return A.lessonSentences ? A.lessonSentences(s) : String(s).split(/(?<=[.!?])\s+/); }

  // ---------- Konu dizini ----------
  var INDEX = null;
  function index() {
    if (INDEX) return INDEX;
    INDEX = R.topics.filter(function (t) { return t.status === "published"; }).map(function (t) {
      var secs = t.sections.filter(function (s) { return s.body || s.items; }).map(function (s) { return s.body || s.items.join(" • "); });
      var sent = [];
      t.sections.forEach(function (s, si) {
        if (s.type === "text" || s.type === "tip") sentences(s.body).forEach(function (x) { sent.push({ x: x, k: s.type, si: si }); });
        else if (s.type === "list") s.items.forEach(function (x) { sent.push({ x: x, k: "li", si: si }); });
        else if (s.type === "example") sent.push({ x: s.body, k: "ex", si: si });
      });
      sent.forEach(function (o) { o.tok = tokens(o.x); });
      return { t: t, title: tokens(t.title), kw: t.keywords.map(function (k) { return A.trFold(k); }), sum: tokens(t.summary), secs: secs, secTok: secs.map(tokens), sent: sent };
    });
    return INDEX;
  }
  function score(q) {
    var qt = qTokens(expand(q)), fq = " " + A.trFold(expand(q)) + " ";
    return index().map(function (e) {
      var s = 0;
      e.kw.forEach(function (k) { if (k.indexOf(" ") > 0 ? fq.indexOf(" " + k) >= 0 : qt.some(function (w) { return sm(w, k); })) s += 6; });
      qt.forEach(function (w) {
        if (e.title.some(function (x) { return sm(w, x); })) s += 5;
        if (e.sum.some(function (x) { return sm(w, x); })) s += 2;
        if (e.secTok.some(function (st) { return st.some(function (x) { return sm(w, x); }); })) s += 1;
      });
      return { e: e, s: s };
    }).sort(function (a, b) { return b.s - a.s; });
  }
  // Konunun içinden soruya en uygun cümleleri seçer (tanım, neden, örnek niyetine göre ek puan)
  var DEF = /(denir|demektir|ad(i)? verilir|olarak adlandirilir|tanimlanir|\bdir\b|\bdir\.|dır\.|dir\.|dur\.|tir\.|tır\.)/;
  var WHY = /(cunku|nedeniyle|sonucunda|bu yuzden|bu nedenle|sebebi|yol acar|neden olur|icin)/;
  function bestSentences(e, q, intent, n) {
    var qt = qTokens(expand(q));
    var sc = e.sent.map(function (o, i) {
      var f = A.trFold(o.x), v = 0;
      qt.forEach(function (w) { if (o.tok.some(function (x) { return sm(w, x); })) v += 3; });
      if (intent === "def" && DEF.test(f)) v += 2.5;
      if (intent === "why" && WHY.test(f)) v += 3;
      if (o.k === "tip") v -= intent === "tip" ? -2 : 1.5;
      if (o.k === "ex") v -= intent === "ex" ? -2 : 2;
      if (o.k === "text" && /\*\*/.test(o.x)) v += 0.6;
      return { o: o, v: v - i * 0.02, i: i };
    }).sort(function (a, b) { return b.v - a.v; });
    var rest = sc.slice(1, n || 2).filter(function (x) { return x.v >= 3 && x.v >= sc[0].v * 0.7; }).sort(function (a, b) { return a.i - b.i; });
    return sc.length ? [sc[0].o].concat(rest.map(function (x) { return x.o; })) : [];
  }

  // ---------- Niyet ----------
  function intentOf(f) {
    if (/(soru sor|beni dene|test et|soru coz|bana soru|sinav yap|beni sina)/.test(f)) return "quiz";
    if (/(anlamadim|anlayamadim|daha basit|daha kolay|tekrar anlat|bir daha anlat)/.test(f)) return "simple";
    if (/(lgs|sinavda|taktik|ipucu|nasil cikar|nasil sorulur|nasil coz)/.test(f)) return "tip";
    if (/(ornek)/.test(f) || /^how (to|do|can)\b/.test(f)) return "ex";
    if (/(fark|arasindaki)/.test(f)) return "diff";
    if (/(neden|nicin|niye|sebeb|sebep|nasil olusur|nasil meydana)/.test(f)) return "why";
    if (/(konusunu anlat|konuyu anlat|ders anlat|anlatir misin|anlat$|ogret)/.test(f)) return "lesson";
    return "def";
  }

  // ---------- Matematik yardımcıları (adım adım) ----------
  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = b; b = a % b; a = t; } return a; }
  function factor(n) { var f = [], d = 2; while (n > 1 && d * d <= n) { while (n % d === 0) { f.push(d); n /= d; } d++; } if (n > 1) f.push(n); return f; }
  function powStr(f) { var m = {}; f.forEach(function (p) { m[p] = (m[p] || 0) + 1; }); return Object.keys(m).map(function (p) { return p + (m[p] > 1 ? "^" + m[p] : ""); }).join(" · "); }
  function nums(q) { return (q.match(/\d+/g) || []).map(Number).filter(function (n) { return n > 0 && n < 1e7; }); }
  function N(x) { var r = Math.round(x * 10000) / 10000; return String(r).replace("-", "−").replace(".", ","); }
  function frac(p, q) { if (q < 0) { p = -p; q = -q; } var g = gcd(p, q) || 1; p /= g; q /= g; return q === 1 ? N(p) : N(p) + "/" + q; }
  // İşlem önceliğiyle hesaplar ve her işlemi sırasıyla kaydeder
  function evalExpr(src) {
    var s = src.replace(/\s+/g, "").replace(/[×x·]/g, "*").replace(/÷|:/g, "/").replace(/,/g, "."), i = 0, steps = [];
    function num() { var m = /^\d+(\.\d+)?/.exec(s.slice(i)); if (!m) throw 0; i += m[0].length; return +m[0]; }
    function atom() { if (s[i] === "(") { i++; var v = add(); if (s[i] !== ")") throw 0; i++; return v; } if (s[i] === "-") { i++; return -atom(); } return num(); }
    function pow() { var b = atom(); if (s[i] === "^") { i++; var e = atom(); var r = Math.pow(b, e); steps.push(N(b) + "^" + N(e) + " = " + N(r)); return r; } return b; }
    function mul() { var v = pow(); while (s[i] === "*" || s[i] === "/") { var op = s[i++], r = pow(), o = v; if (op === "*") v *= r; else { if (r === 0) throw "zero"; v /= r; } steps.push(N(o) + (op === "*" ? " × " : " ÷ ") + N(r) + " = " + N(v)); } return v; }
    function add() { var v = mul(); while (s[i] === "+" || s[i] === "-") { var op = s[i++], r = mul(), o = v; v = op === "+" ? v + r : v - r; steps.push(N(o) + (op === "+" ? " + " : " − ") + N(r) + " = " + N(v)); } return v; }
    var v = add(); if (i !== s.length) throw 0;
    return { v: v, steps: steps };
  }
  function linear(side) {
    var a = 0, b = 0;
    side.replace(/-/g, "+-").split("+").filter(Boolean).forEach(function (t) {
      if (/x$/.test(t)) { var c = t.slice(0, -1).replace(/\*$/, ""); a += c === "" ? 1 : c === "-" ? -1 : +c; } else b += +t;
    });
    if (isNaN(a) || isNaN(b)) throw 0;
    return { a: a, b: b };
  }
  function calc(q) {
    var f = A.trFold(q), n = nums(q), low = q.toLocaleLowerCase("tr").replace(/[−–]/g, "-");
    if (/(ebob|obeb|en buyuk ortak bolen)/.test(f) && n.length >= 2) {
      var g = n.reduce(gcd);
      return { title: "EBOB(" + n.join(", ") + ") = " + g, steps: n.map(function (x) { return x + " = " + powStr(factor(x)); }).concat(["Ortak asal çarpanların en küçük üslüleri çarpılır.", "EBOB = " + g]), topic: "mat-8-carpanlar-katlar" };
    }
    if (/(ekok|okek|en kucuk ortak kat)/.test(f) && n.length >= 2) {
      var l = n.reduce(function (a, b) { return a / gcd(a, b) * b; });
      return { title: "EKOK(" + n.join(", ") + ") = " + l, steps: n.map(function (x) { return x + " = " + powStr(factor(x)); }).concat(["Bütün asal çarpanların en büyük üslüleri çarpılır.", "EKOK = " + l]), topic: "mat-8-carpanlar-katlar" };
    }
    // Birinci dereceden denklem: 3x + 5 = 20, 2x - 1 = x + 4
    var eq = low.replace(/\s+/g, "").replace(/[×·]/g, "*").replace(/(kaçtır|kaç|nedir|\?|çöz|bul|ise|x'i|x=\?)/g, "");
    if (/x/.test(eq) && /=/.test(eq) && /^[0-9x+\-*=.]+$/.test(eq) && eq.split("=").length === 2) {
      try {
        var L = linear(eq.split("=")[0]), Rr = linear(eq.split("=")[1]), a = L.a - Rr.a, b = Rr.b - L.b;
        if (a !== 0) {
          var st = [eq.replace(/=/, " = ").replace(/\+/g, " + ").replace(/(\d)-/g, "$1 − "),
            "Bilinmeyenli terimler bir tarafa, sayılar diğer tarafa: " + (a === 1 ? "" : a === -1 ? "−" : N(a)) + "x = " + N(b)];
          if (a !== 1) st.push("İki taraf " + N(a) + " ile bölünür: x = " + N(b) + " ÷ " + N(a));
          st.push("x = " + frac(b, a));
          return { title: "x = " + frac(b, a), steps: st };
        }
      } catch (e) { }
    }
    // Yüzde: 240'ın %15'i
    var pc = /(\d+(?:[.,]\d+)?)\s*['’]?\s*(?:[a-zçğıöşü]{1,4})?\s*%\s*(\d+(?:[.,]\d+)?)/.exec(low) || /%\s*(\d+(?:[.,]\d+)?)\s*['’]?\s*(?:[a-zçğıöşü]{1,3})?\s+(?:of\s+)?(\d+(?:[.,]\d+)?)/.exec(low);
    if (pc && /(kac|yuzde|%)/.test(f)) {
      var A1 = +pc[1].replace(",", "."), B1 = +pc[2].replace(",", "."), base = /^%/.test(pc[0]) ? B1 : A1, p = /^%/.test(pc[0]) ? A1 : B1, res = base * p / 100;
      return { title: N(base) + " sayısının %" + N(p) + "'i = " + N(res), steps: ["%" + N(p) + " demek, 100 parçanın " + N(p) + " parçası demektir.", N(base) + " × " + N(p) + " ÷ 100 = " + N(res)] };
    }
    var m = q.match(/√\s*\(?(\d+)\)?/) || (/\b(karekok\w*|kok)\b/.test(f) && n.length ? [0, n[0]] : null);
    if (m) {
      var v = +m[1], ka = 1, kb = v;
      for (var k = Math.floor(Math.sqrt(v)); k > 1; k--) if (v % (k * k) === 0) { ka = k; kb = v / (k * k); break; }
      var steps = [v + " = " + (ka > 1 ? (ka * ka) + " · " + kb : v)];
      if (kb === 1) steps.push(v + " bir tam kare sayıdır: " + ka + " · " + ka + " = " + v);
      else if (ka > 1) steps.push("√" + v + " = √" + (ka * ka) + " · √" + kb + " = " + ka + "√" + kb);
      else { var r0 = Math.floor(Math.sqrt(v)); steps.push(v + " içinde tam kare çarpan yok, sadeleşmez."); steps.push(r0 + "² = " + r0 * r0 + " < " + v + " < " + (r0 + 1) * (r0 + 1) + " = " + (r0 + 1) + "² olduğundan √" + v + ", " + r0 + " ile " + (r0 + 1) + " arasındadır."); }
      return { title: "√" + v + " = " + (kb === 1 ? ka : (ka > 1 ? ka : "") + "√" + kb), steps: steps, topic: "mat-8-karekoklu" };
    }
    // İşlem: (12 + 8) × 3 − 4², 2^5 ÷ 4 …
    var ex = q.replace(/[−–]/g, "-").replace(/[²]/g, "^2").replace(/[³]/g, "^3").replace(/(kaç eder|kaçtır|kaç|sonucu|işleminin|nedir|hesapla|=|\?)/gi, " ").trim();
    if (/^[\d\s+\-*/×÷x·:().,^]+$/.test(ex) && /\d\s*[+\-*/×÷x·:^]\s*[\d(-]/.test(ex)) {
      try {
        var E = evalExpr(ex);
        if (isFinite(E.v)) return { title: ex.replace(/\*/g, " × ").replace(/\s+/g, " ") + " = " + N(E.v), steps: (E.steps.length > 1 ? ["İşlem önceliği: parantez → üs → çarpma/bölme → toplama/çıkarma"] : []).concat(E.steps) };
      } catch (e) { if (e === "zero") return { title: "Sıfıra bölme tanımsızdır", steps: ["Bir sayı 0'a bölünemez; sonuç tanımsızdır."] }; }
    }
    var pw = q.match(/(-?\d+)\s*\^\s*\(?(-?\d+)\)?/) || (/\b(us|ussu|uslu|uzeri)\b/.test(f) && n.length >= 2 ? [0, n[0], n[1]] : null);
    if (pw) {
      var bs = +pw[1], e2 = +pw[2];
      if (Math.abs(e2) <= 12 && Math.abs(bs) <= 100) {
        var val = Math.pow(bs, Math.abs(e2)), st2 = [bs + "^" + Math.abs(e2) + " = " + Array(Math.abs(e2) + 1).join(bs + " · ").slice(0, -3) + " = " + val];
        if (e2 < 0) st2.push("Negatif üs tersini alır: " + bs + "^(" + e2 + ") = 1/" + val);
        if (e2 === 0) st2 = ["Sıfırdan farklı her sayının 0. kuvveti 1'dir."];
        return { title: bs + "^" + (e2 < 0 ? "(" + e2 + ")" : e2) + " = " + (e2 === 0 ? 1 : e2 < 0 ? "1/" + val : val), steps: st2, topic: "mat-8-ustlu-ifadeler" };
      }
    }
    if (/(asal carpan|carpanlarina ayir)/.test(f) && n.length) {
      return { title: n[0] + " = " + powStr(factor(n[0])), steps: ["Sayı en küçük asaldan başlayarak bölünür.", factor(n[0]).join(" · ") + " = " + n[0]], topic: "mat-8-carpanlar-katlar" };
    }
    return null;
  }

  // ---------- İngilizce sözlük (ünite listelerinden) ----------
  var GL = null;
  function glossary() {
    if (GL) return GL; GL = [];
    R.topics.filter(function (t) { return t.subject === "ingilizce"; }).forEach(function (t) {
      t.sections.forEach(function (s) {
        (s.items || []).forEach(function (x) {
          var m = /^([^:]+):\s*(.+)$/.exec(x); if (!m) return;
          var tr = /[çğıöşüÇĞİÖŞÜ]/.test(m[1]) || /^(Çok|Sev|Umur|Hiç)/.test(m[1]);
          GL.push({ en: tr ? m[2] : m[1], tr: tr ? m[1] : m[2], t: t });
        });
      });
    });
    return GL;
  }
  function dict(q) {
    var f = A.trFold(q);
    if (!/(ingilizce|ne demek|anlami|mean|turkcesi|in english)/.test(f)) return null;
    var w = f.replace(/(ingilizcesi|ingilizce|ne demek(tir)?|anlami( nedir)?|what does|mean|turkcesi( nedir)?|in english|nedir|kelimesinin|kelimesi|\?|"|')/g, " ").replace(/\s+/g, " ").trim();
    if (w.length < 2) return null;
    var hit = glossary().filter(function (g) { return A.trFold(g.en).indexOf(w) >= 0 || A.trFold(g.tr).indexOf(w) >= 0; })[0];
    if (!hit) return null;
    return { title: hit.en, lead: "**" + hit.en + "** → " + hit.tr, topic: hit.t.id, src: "Kaynak: Puhu Rota · İngilizce · " + h(hit.t.title), en: true };
  }

  // ---------- Cevap üretimi ----------
  function compose(a) {
    var t = a.topic ? R.topicById(a.topic) : null;
    a.text = (a.title ? "<b>" + fmt(a.title) + "</b>" + (t && !a.calc ? " <small class='muted'>(" + h(R.subject(t.subject).short) + ")</small>" : "") : "") +
      (a.lead ? '<p class="ans-lead">' + fmt(a.lead) + "</p>" : "") +
      (a.body || []).map(function (x) { return '<p class="ans-p">' + fmt(x) + "</p>"; }).join("") +
      (a.example ? '<div class="ls-ex" style="margin-top:8px">' + fmt(a.example) + "</div>" : "") +
      (a.tip ? '<div class="ls-tip" style="margin-top:8px">' + fmt(a.tip) + "</div>" : "") + (a.extra || "");
    return a;
  }
  function topicAnswer(e, q, intent) {
    var t = e.t, src = "Kaynak: Puhu Rota · " + h(R.subject(t.subject).short) + " · " + h(t.title), a = { title: t.title, topic: t.id, src: src, intent: intent };
    var exS = t.sections.filter(function (s) { return s.type === "example"; })[0], tipS = t.sections.filter(function (s) { return s.type === "tip"; })[0];
    if (intent === "ex") {
      if (exS) { a.lead = "İşte bir örnek:"; a.example = exS.body; return a; }
      var sq = R.questionsOf(t.id).filter(function (x) { return x.difficulty <= 2 && !x.passage && x.stem.length < 260; });
      var qq = sq[Math.floor(Math.random() * sq.length)];
      if (qq) { var rk = qq.options.filter(function (o) { return o.key === qq.correctKey; })[0]; a.lead = "Çözümlü bir örnek soruyla bakalım:"; a.example = qq.stem + "\n**Cevap:** " + rk.key + ") " + rk.text + "\n**Neden?** " + qq.explanation; return a; }
      a.lead = "Şu açıklama yardımcı olur:"; a.body = bestSentences(e, q, "def", 2).map(function (o) { return o.x; }); return a;
    }
    if (intent === "tip") { a.lead = "LGS'de bu konu genellikle şöyle sorulur:"; a.tip = tipS ? tipS.body : null; a.body = tipS ? [] : [t.summary]; a.tipsTopic = t.id; return a; }
    if (intent === "simple") { a.lead = "Daha sade anlatayım:"; a.body = t.sections.filter(function (s) { return s.type === "text"; }).slice(0, 3).map(function (s) { return sentences(s.body)[0]; }); a.example = exS ? String(exS.body).split(/\n/)[0] : null; a.simpleTopic = t.id; return a; }
    if (intent === "quiz") { a.lead = "Hadi bakalım! Bu konudan LGS tarzı sorular seni bekliyor."; a.quizTopic = t.id; return a; }
    if (intent === "lesson") { a.lead = t.summary; a.body = bestSentences(e, q, "def", 1).map(function (o) { return o.x; }); a.lesson = t.id; a.extra = '<p class="ans-p">🎬 Bu konuyu kara tahtada baştan sona anlatabilirim: aşağıdaki <b>Puhu tahtada anlatsın</b> düğmesine dokun.</p>'; return a; }
    var bs = bestSentences(e, q, intent, intent === "why" ? 2 : 2);
    a.lead = bs[0] ? bs[0].x : t.summary;
    a.body = bs.slice(1).map(function (o) { return o.x; });
    var lead = bs[0];
    if (lead && (lead.k === "li" || lead.k === "ex") && bs.length < 2) a.body.unshift(t.summary);
    return a;
  }
  function answer(q, ctxTopic) {
    var f = A.trFold(q).trim();
    if (!f) return null;
    var ctx = ctxTopic || lastTopic;
    if (/^(merhaba|selam|hey|gunaydin|iyi aksamlar|naber)\b/.test(f) && f.length < 25) return compose({ lead: "Merhaba " + h(A.P().name) + "! LGS derslerinden ne sormak istersin? Bir kavram, iki kavramın farkı, bir konu anlatımı ya da bir hesap olabilir." });
    if (/(tesekkur|sagol|eyvallah)/.test(f) && f.length < 30) return compose({ lead: "Rica ederim! Takıldığın her yerde buradayım." });
    var c = calc(q);
    if (c) return compose({ title: c.title, steps: c.steps, topic: c.topic, calc: true, src: "Puhu Rota hesaplayıcı · adım adım çözüm" });
    var d = dict(q); if (d) return compose(d);
    var intent = intentOf(f), sc = score(q), top = sc[0];
    // "Fark" soruları: iki kavramın tanımı yan yana
    if (intent === "diff" && top && top.s >= 6) {
      var parts = f.replace(/(arasindaki|farki|farklari|fark|nedir|nelerdir|\?)/g, " ").split(/\s(?:ile|ve|-)\s/).map(function (x) { return x.trim(); }).filter(Boolean);
      if (parts.length >= 2) {
        var defs = parts.slice(0, 2).map(function (p) { var s2 = score(p)[0]; return s2 && s2.s >= 6 ? bestSentences(s2.e, p, "def", 1)[0] : null; });
        if (defs[0] && defs[1] && defs[0].x !== defs[1].x) return compose({ title: top.e.t.title, lead: "İki kavramı karşılaştıralım:", body: defs.map(function (o) { return o.x; }), topic: top.e.t.id, src: "Kaynak: Puhu Rota · " + h(R.subject(top.e.t.subject).short) + " · " + h(top.e.t.title) });
      }
    }
    // Devam soruları ("örnek ver", "anlamadım", "soru sor") son konuyla cevaplanır
    var weak = !top || top.s < 6, follow = ["ex", "tip", "simple", "quiz", "why", "lesson"].indexOf(intent) >= 0 || !contentTokens(q).length;
    if (ctx && ((weak && follow) || (follow && !contentTokens(q).length))) {
      var ce = index().filter(function (x) { return x.t.id === ctx; })[0];
      if (ce) { var ca = topicAnswer(ce, q, intent === "def" ? "simple" : intent); lastTopic = ce.t.id; return compose(ca); }
    }
    if (weak && OFF.some(function (w) { return f.indexOf(A.trFold(w)) >= 0; })) return compose({ lead: "Ben LGS derslerinde yardım eden bir baykuşum; bu konuda bilgim yok. Matematik, Fen, Türkçe, İnkılap, Din Kültürü ya da İngilizce'den bir şey sormaya ne dersin?" });
    if (weak) {
      var near = sc.filter(function (x) { return x.s > 0; }).slice(0, 3);
      return compose({ lead: "Bu konuyu uygulamada bulamadım. Uydurmak istemem; yanlış bilgi LGS'de net kaybettirir." + (near.length ? " Belki şu konulardan biri işine yarar:" : " Sorunu farklı kelimelerle yazmayı dene (ör. \"basınç neye bağlıdır?\") ya da öğretmenine danış."), near: near.map(function (x) { return x.e.t; }) });
    }
    var a = topicAnswer(top.e, q, intent);
    a.near = sc.slice(1, 3).filter(function (x) { return x.s >= Math.max(6, top.s * 0.7) && x.e.t.subject === top.e.t.subject; }).map(function (x) { return x.e.t; });
    lastTopic = top.e.t.id;
    return compose(a);
  }

  // ---------- görünüm ----------
  function bubble(m, i) {
    if (m.me) return '<div class="msg me">' + h(m.text) + "</div>";
    var P = A.P(), a = m.a, t = a.topic && R.topicById(a.topic);
    var acts = [];
    if (t || a.steps) acts.push('<button class="chip lvchip" data-act="askLesson" data-i="' + i + '">🎬 Puhu tahtada anlatsın</button>');
    if (t) acts.push('<button class="chip" data-act="topic" data-id="' + t.id + '">Konuya git</button><button class="chip" data-act="topicQuiz" data-id="' + t.id + '">Test çöz</button>');
    if (t && !a.calc && a.intent !== "ex") acts.push('<button class="chip" data-act="askSugg" data-q="Örnek ver">✏️ Örnek ver</button>');
    if (t && !a.calc && a.intent !== "tip") acts.push('<button class="chip" data-act="askSugg" data-q="LGS\'de nasıl çıkar?">🎯 LGS\'de nasıl çıkar?</button>');
    (a.near || []).forEach(function (x) { acts.push('<button class="chip" style="--c:' + R.color(x.subject) + '" data-act="topic" data-id="' + x.id + '">' + h(x.title) + "</button>"); });
    return '<div class="msg puhu"><div class="who"><span class="o">' + Mascot.owl({ mood: a.near && !a.topic ? "think" : "happy", color: P.avatar.color, acc: "yok" }) + "</span>Puhu" +
      '<button class="icon-btn" style="width:32px;height:32px;margin-left:auto;border-radius:10px" data-act="askSpeak" data-i="' + i + '" aria-label="Sesli oku">' + A.icon("speaker") + "</button></div>" + a.text +
      (a.steps ? '<ol class="steps">' + a.steps.map(function (s) { return "<li>" + fmt(s) + "</li>"; }).join("") + "</ol>" : "") +
      (acts.length ? '<div class="acts">' + acts.join("") + "</div>" : "") +
      (a.src ? '<p class="src">' + a.src + "</p>" : "") + "</div>";
  }
  var SUGG = ["Mevsimler nasıl oluşur?", "EBOB 24 36", "√72", "Fiilimsi nedir?", "Kader ile kaza farkı", "Amasya Genelgesi neden önemli?", "Basınç neye bağlıdır?", "2x + 5 = 17", "240'ın %15'i kaç?", "(12 + 8) × 3 − 4^2", "How to accept an invitation?", "Bana kalıtımdan soru sor"];
  V.ask = function () {
    var P = A.P();
    var intro = '<div class="msg puhu"><div class="who"><span class="o">' + Mascot.owl({ mood: "happy", color: P.avatar.color }) + "</span>Puhu</div>Merhaba " + h(P.name) + "! Uygulamadaki konu anlatımlarından cevap veririm. Bir kavram, iki kavramın farkı, \"neden\" sorusu ya da bir hesap sorabilirsin; işlemleri adım adım çözerim.</div>";
    var cta = msgs.length ? "" : '<button class="lv-cta" data-act="lesson">' + Mascot.owl({ mood: "happy", color: P.avatar.color }) + '<span><b>🎬 Puhu tahtada anlatsın</b><small>Sorunu sesli ya da yazarak sor; Puhu kara tahtada konuşarak anlatsın</small></span><i>▶</i></button>';
    return "<main>" + A.header("Puhu'ya Sor", { noBack: true, right: msgs.length ? '<button class="icon-btn" data-act="askClear" aria-label="Sohbeti temizle">' + A.icon("close") + "</button>" : "" }) +
      '<div class="chat" id="chat" aria-live="polite">' + cta + intro + msgs.map(bubble).join("") + "</div>" +
      '<div class="composer">' + (msgs.length ? "" : '<div class="sugg" style="padding:0 0 8px">' + A.shuffle(SUGG).slice(0, 8).map(function (s) { return '<button class="chip" data-act="askSugg" data-q="' + h(s) + '">' + h(s) + "</button>"; }).join("") + "</div>") +
      '<div class="in"><input id="ask-in" maxlength="200" placeholder="Bir soru yaz…" aria-label="Sorun" autocomplete="off" data-enter="askSend" value="' + h(prefill) + '">' +
      '<button class="icon-btn" data-act="askMic" aria-label="Sesle sor">' + A.icon("mic") + '</button><button class="btn" style="min-height:50px;padding:0 16px" data-act="askSend" aria-label="Gönder">' + A.icon("send", "") + "</button></div></div></main>";
  };
  A.after.ask = function () {
    prefill = "";
    var ch = document.getElementById("chat"); if (ch && msgs.length) window.scrollTo(0, document.body.scrollHeight);
  };
  A.askPrefill = function (s) { prefill = s; A.render(); var i = document.getElementById("ask-in"); if (i) i.focus(); };
  function send(q) {
    q = String(q || "").trim(); if (!q) return;
    var c = A.cur(); if (c && c.exam) return; // sınav sırasında kapalı
    msgs.push({ me: true, text: q });
    var a = answer(q) || compose({ lead: "Bir soru yazar mısın?" });
    msgs.push({ a: a, q: q });
    if (msgs.length > 40) msgs.splice(0, msgs.length - 40);
    A.sfx.tap(); A.render();
  }
  function sayText(a) { return [a.title, a.lead].concat(a.body || [], a.example ? ["Örnek: " + a.example] : [], a.tip ? [a.tip] : [], a.steps || []).filter(Boolean).join(". "); }
  ACT.askSend = function () { var i = document.getElementById("ask-in"); if (i) send(i.value); };
  ACT.askSugg = function (d) { send(d.q); };
  ACT.askClear = function () { msgs = []; lastTopic = null; A.render(true); };
  ACT.askSpeak = function (d) { var m = msgs[+d.i]; if (!m || !m.a) return; if (m.a.en) A.speakEn(m.a.title); else A.speak(sayText(m.a)); };
  ACT.askLesson = function (d) {
    var m = msgs[+d.i]; if (!m || !m.a || !A.lesson) return;
    if (m.a.lesson) { A.lesson.start(m.a.lesson); return; }
    A.lesson.fromAnswer(m.q, m.a);
  };
  // Sesle soru: Android köprüsü (Android.listen → window.onSpeech) ya da tarayıcının konuşma tanıma özelliği
  window.onSpeech = function (text) { var c = A.cur(); if (c && c.name === "ask" && text) send(text); };
  ACT.askMic = function () {
    try { if (window.Android && Android.listen && (!Android.canListen || Android.canListen())) { Android.listen(); A.toast("Dinliyorum…"); return; } } catch (e) { }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { A.toast("Bu cihazda sesle soru desteklenmiyor"); return; }
    var r = new SR(); r.lang = "tr-TR"; r.interimResults = false;
    r.onresult = function (e) { window.onSpeech(e.results[0][0].transcript); };
    r.onerror = function () { A.toast("Ses anlaşılamadı, tekrar dene"); };
    r.start(); A.toast("Dinliyorum…");
  };
  A.askAnswer = function (q, ctx) { return answer(q, ctx); }; // Puhu Anlatıyor ve testler kullanır
})();
