/* Puhu Anlatıyor · 8. sınıf video ders ekranı.
   Puhu kara tahtanın önünde konuyu cümle cümle konuşarak anlatır ve tahtaya yazar; altta altyazı, üstte süre,
   altında bölüm (chapter) çizelgesi olan bir ders videosu gibi ilerler. Sonunda LGS tarzı bir soru sorar ve
   öğrenciyle sohbet eder ("Anladım", "Tam anlamadım", "LGS'de nasıl çıkar?", yeni soru…).
   İnternetsiz çalışır; içerik uygulamanın kendi konu anlatımları ve sorularından gelir.
   İngilizce konularda İngilizce ifadeler İngiliz aksanıyla (en-GB), Türkçe açıklamalar Türkçe sesle okunur. */
(function () {
  "use strict";
  var R = window.ROTA, A = window.App, h = A.h, fmt = A.fmt, V = A.views, ACT = A.act;
  var T = null, timer = null, tick = null, warned = false;

  // ---------- metin araçları ----------
  function plain(s) { return String(s == null ? "" : s).replace(/\*\*/g, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim(); }
  function nm() { var P = A.P(); return P && P.name ? P.name : ""; }
  function rate() { return A.db().device.rate || 1; }
  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  var ABBR = /(^|[\s(])(\d+|[IVX]+|Hz|vb|vs|örn|Örn|Dr|Prof|Av|St|bkz|yy|M\.Ö|M\.S|T\.C|Mr|Mrs|Ms|No|Sn)\.$/;
  // Metni tahtaya yazılacak cümlelere böler; kısaltma ve sıra sayılarında (1. Dünya Savaşı, Hz. Muhammed) bölmez
  function sentences(raw) {
    var out = [];
    String(raw || "").split(/\n+/).forEach(function (part) {
      part = part.trim(); if (!plain(part)) return;
      var ps = part.replace(/([.!?…])\s+(?=[A-ZÇĞİÖŞÜ0-9"“'(*])/g, "$1\u0001").split("\u0001"), buf = "";
      ps.forEach(function (p) { buf = buf ? buf + " " + p : p; if (plain(buf).length >= 28 && !ABBR.test(plain(buf))) { out.push(buf); buf = ""; } });
      if (buf) { if (out.length && plain(buf).length < 18 && out[out.length - 1].indexOf("\n") < 0 && ps.length > 1) out[out.length - 1] += " " + buf; else out.push(buf); }
    });
    return out;
  }
  function boldTerms(t) {
    var seen = {}, out = [];
    t.sections.forEach(function (s) {
      String(s.body || (s.items || []).join(" ")).replace(/\*\*(.+?)\*\*/g, function (m, x) {
        var k = A.trFold(x); if (x.length <= 42 && !seen[k]) { seen[k] = 1; out.push(x); } return m;
      });
    });
    return out.slice(0, 8);
  }

  // ---------- İngilizce algılama (İngiliz aksanıyla okunacak parçalar) ----------
  var EN_W = /\b(the|a|an|to|i|you|he|she|it|we|they|is|are|am|was|were|be|been|do|does|did|can|can't|could|would|will|won't|shall|should|must|have|has|had|of|in|on|at|for|and|but|or|my|your|his|her|our|their|what|how|why|where|when|who|which|like|love|sorry|sure|i'm|i'd|i'll|let's|please|yes|no|not|don't|doesn't|didn't|enjoy|prefer|hate|mind|stand|someone|something|get|keep|share|make|take|go|come|with|up|out|off|this|that|these|those|very|much|so|too|first|then|after|before|while|if|because|cook|boil|chop|download|phone|call|message|science|tourism|weather|friend|party|cinema|need|want|think|believe)\b/i;
  var TR_CH = /[çğıöşüÇĞİÖŞÜ]/;
  function isEn(s) { var p = plain(s); return p.length > 1 && !TR_CH.test(p) && /[a-z]/i.test(p) && EN_W.test(p); }
  // Bir metni [{t, en}] parçalarına ayırır: tırnak içindeki ve satır/iki nokta sonrası İngilizce bölümler en-GB okunur
  function parts(text, english) {
    text = String(text || "");
    if (!english) return [{ t: text, en: false }];
    var out = [];
    function push(t, en) { t = t.replace(/^[\s:,.–—-]+|[\s:,–—-]+$/g, ""); if (!plain(t)) return; var l = out[out.length - 1]; if (l && l.en === en) l.t += (en ? " " : ", ") + t; else out.push({ t: t, en: en }); }
    String(text).split(/\n+/).forEach(function (line) {
      // "Kabul: Sure, I'd love to." ya da "a true friend: gerçek bir dost"
      var m = /^([^:→]{1,60}?)\s*[:→]\s+(.+)$/.exec(line);
      if (m && isEn(m[1]) !== isEn(m[2])) { push(m[1], isEn(m[1])); push(m[2], isEn(m[2])); return; }
      if (m && !TR_CH.test(m[1]) && isEn(m[2]) && !isEn(m[1])) { push(m[1], false); push(m[2], true); return; }
      if (isEn(line)) { push(line, true); return; }
      var re = /(^|[\s(:])['"“‘](.{2,}?)['"”’](?=[\s.,;:!?)]|$)/g, last = 0, k;
      while ((k = re.exec(line))) {
        if (!isEn(k[2])) continue;
        push(line.slice(last, k.index + k[1].length), false); push(k[2], true); last = k.index + k[0].length;
      }
      push(line.slice(last), false);
    });
    return out.length ? out : [{ t: text, en: false }];
  }

  // ---------- ders içeriği → sahneler ----------
  var TIP_INTRO = ["LGS için önemli bir not:", "Sınavda buna çok dikkat et:", "Bu kısım LGS'de sık soruluyor:"];
  var EX_INTRO = ["Bir örnekle pekiştirelim.", "Şimdi bir örnek üzerinden gidelim.", "Gel, bunu bir örnekle görelim."];
  var LIST_INTRO = ["Şimdi önemli noktaları maddeler hâlinde yazalım.", "Bunları tahtaya sıralayalım.", "Akılda kalması için maddeleyelim."];
  function subjOf(t) { return t ? R.subject(t.subject) : null; }
  function lessonPlan(t, from) {
    var S = subjOf(t), chs = [], scenes = [], en = t.subject === "ingilizce";
    function ch(n, ico) {
      var l = chs[chs.length - 1]; if (l && l.base === n) return chs.length - 1;
      var k = chs.filter(function (x) { return x.base === n; }).length;
      chs.push({ n: k ? n + " " + (k + 1) : n, base: n, ico: ico }); return chs.length - 1;
    }
    var c = ch("Giriş", "🎬");
    scenes.push({ ch: c, segs: [
      { k: "h", raw: t.title, kick: S.short + " · " + t.unit, say: (nm() ? nm() + ", hoş geldin! " : "Hoş geldin! ") + "Bugünkü dersimiz: " + t.title + "." },
      { k: "line", raw: t.summary, say: "Bu derste şunları konuşacağız: " + t.summary },
      { k: "goal", raw: "Ders sonunda LGS tarzı bir soru çözeceğiz. Hazırsan başlayalım!", say: "Ders sonunda LGS tarzı bir soru çözeceğiz. Hazırsan başlayalım!" }
    ] });
    var secs = t.sections.filter(function (s) { return s.type !== "video"; }).slice(+from || 0);
    secs.forEach(function (s) {
      var segs = [];
      if (s.type === "text") { c = ch("Konu anlatımı", "📖"); sentences(s.body).forEach(function (x) { segs.push({ k: "line", raw: x }); }); }
      else if (s.type === "list") {
        c = ch("Konu anlatımı", "📖");
        segs.push({ k: "say", say: rnd(LIST_INTRO) });
        s.items.forEach(function (x) { segs.push({ k: "li", raw: x }); });
      } else if (s.type === "example") {
        c = ch("Örnek", "✏️");
        var ls = String(s.body).split(/\n+/).filter(function (x) { return plain(x); });
        segs.push({ k: "exh", raw: "Örnek", say: rnd(EX_INTRO) });
        ls.forEach(function (x) { segs.push({ k: "ex", raw: x }); });
      } else if (s.type === "tip") {
        c = ch("LGS ipucu", "🎯");
        segs.push({ k: "tip", raw: s.body, say: rnd(TIP_INTRO) + " " + s.body });
      }
      if (segs.length) scenes.push({ ch: c, segs: segs });
    });
    var keys = boldTerms(t);
    if (keys.length >= 2 && !from) scenes.push({ ch: ch("Özet", "🧠"), segs: [
      { k: "h", raw: "Özetleyelim", say: "Kısaca özetleyelim." },
      { k: "keys", raw: keys, say: "Bu konunun anahtar kavramları: " + keys.map(plain).join(", ") + "." },
      { k: "line", raw: t.summary, say: "Yani: " + t.summary }
    ] });
    var q = pickQ(t, true);
    if (q) scenes.push({ ch: ch("Sıra sende", "📝"), segs: [quizSeg(q, "Şimdi sıra sende! LGS tarzı bir soru çözelim.")] });
    scenes.push({ ch: ch("Sohbet", "💬"), segs: [convSeg(endText(true))] });
    return { chs: chs, scenes: scenes, en: en, topic: t.id };
  }
  function endText(lesson) {
    var n = nm() ? " " + nm() : "";
    return lesson ? rnd(["Bu konu bu kadar" + (n ? "," + n : "") + ". Nasıldı, anlaşıldı mı?", "Dersimizi bitirdik! Anlamadığın bir yer kaldı mı" + n + "?"]) : rnd(["Nasıl, anlaşıldı mı" + n + "?", "Anlatabildim mi" + n + "?"]);
  }
  // Konudan soru seçer: zor (2-3) ve kısa sorular önce, daha önce sorulanlar sona
  function pickQ(t, hard, used) {
    var qs = R.questionsOf(t.id).filter(function (q) { return (q.stem + (q.passage || "")).length < 420 && !(used && used[q.id]); });
    if (!qs.length) return null;
    var pool = qs.filter(function (q) { return hard ? q.difficulty >= 2 : q.difficulty <= 2; });
    return rnd(pool.length ? pool : qs);
  }
  function quizSeg(q, intro) {
    var opts = q.options.map(function (o) { return o.key + ") " + o.text; }).join("\n");
    return { k: "quiz", q: q, ans: null, intro: intro, say: (intro ? intro + "\n" : "") + (q.passage ? q.passage + "\n" : "") + q.stem + "\n" + opts };
  }
  function convSeg(text, opts) { return { k: "conv", raw: text, say: text, log: [{ p: 1, t: text }], opts: opts || null }; }

  // ---------- "Tam anlamadım": daha sade anlatım + çözümlü örnekler ----------
  function simplerPlan(t) {
    var chs = [{ n: "Daha sade", ico: "🧩" }, { n: "Çözümlü örnekler", ico: "✏️" }, { n: "Sohbet", ico: "💬" }], a = [];
    a.push({ k: "h", raw: "Daha sade anlatayım", say: "Hiç sorun değil. Şimdi daha kısa cümlelerle, adım adım anlatacağım." });
    var n = 0;
    t.sections.forEach(function (s) {
      if (n >= 5) return;
      if (s.type === "text") { var x = sentences(s.body)[0]; if (x) { a.push({ k: "step", raw: x, num: ++n, say: (n === 1 ? "Birinci" : n === 2 ? "İkinci" : n === 3 ? "Üçüncü" : n === 4 ? "Dördüncü" : "Beşinci") + " nokta: " + x }); } }
      if (s.type === "list" && n < 5) { a.push({ k: "step", raw: s.items[0], num: ++n }); }
    });
    var ex = t.sections.filter(function (s) { return s.type === "example"; })[0];
    if (ex) a.push({ k: "ex", raw: String(ex.body).split(/\n+/)[0], say: "Şöyle düşün: " + String(ex.body).split(/\n+/)[0] });
    var b = [{ k: "h", raw: "Birlikte çözelim", say: "Şimdi birlikte örnek sorular çözelim. Önce soruyu okuyalım, sonra cevabı bulalım." }];
    var used = {}, k;
    for (k = 0; k < 2; k++) {
      var q = pickQ(t, false, used); if (!q) break; used[q.id] = 1;
      b = b.concat(solvedSegs(q, k));
    }
    var scenes = [{ ch: 0, segs: a }];
    if (b.length > 1) scenes.push({ ch: 1, segs: b }); else chs.splice(1, 1);
    scenes.push({ ch: chs.length - 1, segs: [convSeg("Şimdi daha iyi anlaşıldı mı" + (nm() ? " " + nm() : "") + "?")] });
    return { chs: chs, scenes: scenes, en: t.subject === "ingilizce", topic: t.id };
  }
  function right(q) { return q.options.filter(function (o) { return o.key === q.correctKey; })[0]; }
  function solvedSegs(q, k) {
    var r = right(q);
    return [
      { k: "qline", raw: q.stem, say: (k ? "Bir örnek daha. " : "İlk örneğimiz. ") + q.stem },
      { k: "ans", raw: r.key + ") " + r.text, say: "Cevap " + r.key + " şıkkı: " + r.text + "." },
      { k: "why", raw: q.explanation, say: "Çünkü " + q.explanation }
    ];
  }

  // ---------- Video çözüm: Puhu soruları tahtada tek tek çözer (deneme çözümleri, inceleme) ----------
  var STEP_PRE = ["Önce,", "Sonra,", "Ardından,", "Sonra,", "Ardından,"];
  function solveSegs(q, n, total, sel, intro) {
    var t = R.topicById(q.topicId), S = subjOf(t), r = right(q), segs = [];
    var label = total > 1 ? n + ". soru" : "Soru çözümü";
    segs.push({ k: "h", raw: label, kick: (S ? S.short : "") + (t ? " · " + t.title : ""),
      say: (intro ? intro + " " : "") + (total > 1 ? n + ". soru. " : "") + (S ? S.short + ", " + (t ? t.title : "") + "." : "") });
    if (q.passage) segs.push({ k: "qline", raw: q.passage, say: "Önce metni okuyalım. " + q.passage });
    segs.push({ k: "qline", raw: q.stem, say: q.stem });
    segs.push({ k: "opts", raw: q.options.map(function (o) { return o.key + ") " + o.text; }), say: "Seçenekler: " + q.options.map(function (o) { return o.key + ") " + o.text; }).join(". ") });
    if (sel === "") segs.push({ k: "line", raw: "Bu soruyu boş bırakmıştın.", say: "Bu soruyu boş bırakmıştın. Birlikte çözelim." });
    else if (sel && sel !== q.correctKey) segs.push({ k: "line", raw: "Senin cevabın: " + sel + " şıkkı. Nerede yanıldığımıza bakalım.", say: "Sen " + sel + " şıkkını işaretlemiştin. Nerede yanıldığımıza birlikte bakalım." });
    var steps = q.steps && q.steps.length ? q.steps : sentences(q.explanation || "").slice(0, 4);
    steps.forEach(function (x, i) {
      var pre = steps.length > 1 && i === steps.length - 1 ? "Son olarak," : STEP_PRE[i] || "Sonra,";
      segs.push({ k: "step", raw: x, num: i + 1, say: pre + " " + x });
    });
    segs.push({ k: "ans", raw: r.key + ") " + r.text, say: "Doğru cevap " + r.key + " şıkkı: " + r.text + "." });
    if (q.tip) segs.push({ k: "tip", raw: q.tip, say: "Sınav taktiği: " + q.tip });
    return segs;
  }
  function solvePlan(ids, title, sels) {
    var qs = (ids || []).map(function (id) { return R.questionById(id); }).filter(Boolean);
    if (!qs.length) return null;
    var chs = [], scenes = [], en = false;
    qs.forEach(function (q, i) {
      var t = R.topicById(q.topicId), S = subjOf(t);
      if (t && t.subject === "ingilizce") en = true;
      chs.push({ n: qs.length > 1 ? "Soru " + (i + 1) : "Çözüm", ico: S ? S.ico : "📝" });
      var intro = i ? "" : (qs.length > 1 ? "Merhaba" + (nm() ? " " + nm() : "") + "! " + (title ? title + ": " : "") + qs.length + " soruyu birlikte çözeceğiz." : "Bu soruyu birlikte adım adım çözelim.");
      scenes.push({ ch: i, topic: q.topicId, segs: solveSegs(q, i + 1, qs.length, sels ? (sels[q.id] == null ? "" : sels[q.id]) : null, intro) });
    });
    chs.push({ n: "Sohbet", ico: "💬" });
    var last = qs[qs.length - 1];
    scenes.push({ ch: chs.length - 1, segs: [convSeg((qs.length > 1 ? "Çözümler bitti" : "Bu soru bu kadar") + (nm() ? ", " + nm() : "") + ". Anlaşılmayan bir yer kaldı mı?")] });
    return { chs: chs, scenes: scenes, en: en, topic: last.topicId };
  }

  // ---------- "LGS'de nasıl çıkar?": taktikler + adım adım çözülen zor soru ----------
  var SUBJ_TIPS = {
    turkce: ["Önce soru kökünü oku; metinde neyi arayacağını bilerek okursan zaman kazanırsın.", "Soru kökünde 'değildir, ulaşılamaz, yoktur' gibi olumsuz ifade varsa altını çiz.", "Şıklarda metinde geçmeyen, aşırı genelleme yapan yargıları (her zaman, asla) önce ele."],
    matematik: ["Verilenleri ve isteneni kâğıda yaz; yeni nesil sorularda gereksiz bilgi de verilir.", "Şıklardan geriye çalışmak bazen en hızlı yoldur: şıkkı soruda yerine koy.", "İşlem bitince birimi ve mantığı kontrol et: sonuç sorunun koşullarına uyuyor mu?"],
    fen: ["Deney sorularında bağımsız, bağımlı ve kontrol edilen değişkeni hemen belirle.", "Grafik ve tablolarda önce eksenleri ve birimleri oku, sonra değişimin yönüne bak.", "Kavram karışıklığına dikkat: kalıtım-mutasyon, basınç-kuvvet gibi çiftleri ayırt et."],
    inkilap: ["Olayları sebep-sonuç zinciriyle düşün: önce ne oldu, bu neye yol açtı?", "Kronolojiyi bil: kongreler, cepheler ve antlaşmaların sırası çok sorulur.", "Metin verilen sorularda metne dayalı cevap ver; bildiğin ama metinde olmayan bilgiyi seçme."],
    din: ["Ayet veya hadis verilen sorularda metindeki anahtar kavramı bul ve şıklarda ara.", "Kavramların anlamını iyi bil: tevekkül, kader, zekât, infak gibi.", "Metinden çıkarılamayacak yargıyı soran köklerde her şıkkı metinle karşılaştır."],
    ingilizce: ["Diyalog sorularında boşluktan önceki ve sonraki cümleye bak; cevap çoğunlukla ikisini bağlar.", "But, however, so gibi bağlaçlar anlamın yönünü değiştirir; ondan sonrasına dikkat et.", "Bilmediğin kelimeye takılma; cümlenin genel anlamından tahmin et."]
  };
  var NEG = /(değildir|yanlıştır|olamaz|ulaşılamaz|söylenemez|yoktur|çıkarılamaz|NOT|cannot)/;
  function tipsPlan(t) {
    var S = subjOf(t), chs = [{ n: "Taktikler", ico: "🎯" }, { n: "Adım adım çözüm", ico: "🧮" }, { n: "Sohbet", ico: "💬" }];
    var a = [{ k: "h", raw: "LGS'de bu konu nasıl sorulur?", say: "Sana LGS'de işine yarayacak taktikler vereyim." }];
    t.sections.filter(function (s) { return s.type === "tip"; }).forEach(function (s) { a.push({ k: "tip", raw: s.body, say: "Bu konuya özel: " + s.body }); });
    (SUBJ_TIPS[t.subject] || []).forEach(function (x, i) { a.push({ k: "step", raw: x, num: i + 1 }); });
    var q = pickQ(t, true), b = [];
    if (q) {
      var r = right(q), neg = NEG.test(q.stem);
      b.push({ k: "h", raw: "Bir LGS sorusunu adım adım çözelim", say: "Şimdi zor bir soruyu adım adım birlikte çözelim." });
      if (q.passage) b.push({ k: "qline", raw: q.passage, say: q.passage });
      b.push({ k: "qline", raw: q.stem, say: q.stem });
      b.push({ k: "step", num: 1, raw: neg ? "Soru kökü olumsuz! Yanlış olanı ya da ulaşılamayanı arıyoruz." : "Soru kökünü belirle: ne isteniyor?", say: neg ? "Birinci adım: dikkat, soru kökü olumsuz. Yanlış olanı arıyoruz." : "Birinci adım: soru kökünde ne istendiğini belirle." });
      b.push({ k: "opts", raw: q.options.map(function (o) { return o.key + ") " + o.text; }), say: "İkinci adım: şıkları tek tek değerlendir. " + q.options.map(function (o) { return o.key + ") " + o.text; }).join(". ") });
      b.push({ k: "ans", raw: r.key + ") " + r.text, say: "Üçüncü adım: doğru cevap " + r.key + " şıkkı." });
      b.push({ k: "why", raw: q.explanation, say: "Çünkü " + q.explanation });
    }
    var scenes = [{ ch: 0, segs: a }];
    if (b.length) scenes.push({ ch: 1, segs: b }); else chs.splice(1, 1);
    scenes.push({ ch: chs.length - 1, segs: [convSeg("Başka sorun var mı" + (nm() ? " " + nm() : "") + "? İstersen seni bir soruyla deneyeyim.")] });
    return { chs: chs, scenes: scenes, en: t.subject === "ingilizce", topic: t.id, S: S };
  }
  function quizPlan(t) {
    var q = pickQ(t, true, T && T.used);
    if (!q) return null;
    return { chs: [{ n: "Soru", ico: "📝" }, { n: "Sohbet", ico: "💬" }], scenes: [{ ch: 0, segs: [quizSeg(q, rnd(["Hazır mısın? İşte yeni soru!", "Sıradaki soru geliyor.", "Bu soruyu da çözelim."]))] }, { ch: 1, segs: [convSeg(rnd(["Bir soru daha ister misin?", "Devam edelim mi?"]), quizOpts())] }], en: t.subject === "ingilizce", topic: t.id };
  }
  function quizOpts() { return [{ l: "➡️ Bir soru daha", a: "lvQuiz" }, { l: "😊 Yeterli, teşekkürler", a: "lvReply", r: "thx" }, { l: "🙋 Başka şey soracağım", a: "lvReply", r: "other" }]; }

  // ---------- Puhu'ya Sor cevabından sahne ----------
  function answerPlan(q, a) {
    var t = a.topic ? R.topicById(a.topic) : null, segs = [];
    var box = document.createElement("div"); box.innerHTML = a.text || "";
    var title = box.querySelector("b"), lead = a.lead || "";
    if (a.title || title) segs.push({ k: "h", raw: a.title || title.textContent, kick: t ? subjOf(t).short + " · " + t.unit : "", say: a.title || title.textContent });
    if (lead) segs.push({ k: "line", raw: lead });
    (a.body || []).forEach(function (x) { sentences(x).forEach(function (y) { segs.push({ k: "line", raw: y }); }); });
    if (!a.body && !lead) { var txt = plain(box.innerText || box.textContent || "").replace(title ? title.textContent : "", ""); sentences(txt).forEach(function (y) { segs.push({ k: "line", raw: y }); }); }
    (a.steps || []).forEach(function (x, i) { segs.push({ k: "step", raw: x, num: i + 1, say: (i ? "" : "Adım adım çözelim. ") + x }); });
    if (a.example) segs.push({ k: "ex", raw: a.example, say: rnd(EX_INTRO) + " " + a.example });
    if (a.tip) segs.push({ k: "tip", raw: a.tip, say: rnd(TIP_INTRO) + " " + a.tip });
    if (!segs.length) segs.push({ k: "line", raw: plain(box.textContent) || "🤔" });
    var chs = [{ n: "Cevap", ico: "💡" }, { n: "Sohbet", ico: "💬" }], scenes = [{ ch: 0, q: q, segs: segs }];
    var near = (a.near || []).slice(0, 3).map(function (x) { return { l: "📖 " + x.title, a: "lvTopic", id: x.id }; });
    scenes.push({ ch: 1, segs: [convSeg(t ? endText() : (near.length ? "Şunlardan birini anlatayım mı?" : "Başka ne sormak istersin?"), t ? null : near.concat([{ l: "🙋 Başka şey soracağım", a: "lvReply", r: "other" }]))] });
    return { chs: chs, scenes: scenes, en: !!(t && t.subject === "ingilizce") || isEn(q), topic: t ? t.id : null };
  }

  // ---------- oturum ve oynatma ----------
  function session(plan) {
    var flat = [];
    plan.scenes.forEach(function (sc, a) { sc.segs.forEach(function (s, b) { flat.push({ sc: a, j: b, est: est(s) }); }); });
    return { plan: plan, flat: flat, i: 0, paused: false, wait: false, evt: true, topic: plan.topic, used: T ? T.used : {}, cc: T ? T.cc : true, g: "g-wave" };
  }
  function est(s) { var t = s.say || (typeof s.raw === "string" ? s.raw : (s.raw || []).join(" ")); return Math.max(1400, plain(t).length * 72 / rate()); }
  function pos() { return T.flat[T.i]; }
  function seg() { var p = pos(); return T.plan.scenes[p.sc].segs[p.j]; }
  function scene() { return T.plan.scenes[pos().sc]; }
  function onLesson() { var c = A.cur(); return !!(c && c.name === "lesson"); }
  function start(plan) {
    if (!plan) return;
    T = session(plan);
    if (onLesson()) { A.stopSpeak(); play(); } else { A.go({ name: "lesson" }); setTimeout(play, 420); }
  }
  function mood(m) {
    var el = document.querySelector(".lv"); if (!el) return;
    ["speaking", "think"].forEach(function (x) { el.classList.toggle(x, x === m); });
  }
  var GEST = ["g-point", "g-nod", "g-tilt", "g-point", "g-open"];
  function play() {
    clearTimeout(timer);
    if (!T || !onLesson()) return;
    T.paused = false; T.segDone = false; T.auto = false; awake(true);
    var s = seg();
    T.g = s.k === "conv" ? "g-wave" : s.k === "quiz" ? "g-point" : s.k === "h" ? "g-open" : s.k === "tip" ? "g-nod" : rnd(GEST.filter(function (x) { return x !== T.g; }));
    A.render(); scrollBoard();
    say(s.say || (typeof s.raw === "string" ? s.raw : ""), function () {
      if (s.k === "quiz" && s.ans == null) return; // öğrencinin cevabını bekle
      if (s.k === "conv") { awake(false); return; }
      next();
    }, s.k === "h" ? 500 : s.k === "tip" || s.k === "why" ? 650 : 260);
  }
  function next() { if (T.i < T.flat.length - 1) { T.i++; play(); } else { T.paused = true; awake(false); lessonDone(); A.render(); } }
  // Konu dersinin sonuna gelindi: konu "çalışıldı" sayılır (takip.js)
  function lessonDone() { var id = T && T.plan && T.plan.readId; if (id && !A.prog().readTopics[id]) { A.markRead(id); A.markTask("learn"); A.checkBadges(); A.toast("📖 Konu çalışıldı olarak işaretlendi · +5 XP"); } }
  // Duraklatılan yerden devam: cümle bitmeden durduysa o cümle baştan, bittikten sonra durduysa sıradaki cümle
  function resume() {
    if (!T) return;
    var s = seg();
    if (T.segDone && s.k === "quiz" && s.ans == null) { T.paused = false; awake(true); A.render(); scrollBoard(); return; } // soru cevap bekliyor
    if (T.segDone && s.k !== "conv" && s.k !== "quiz") next(); else play();
  }
  function awake(on) { try { if (window.Android && Android.keepAwake) Android.keepAwake(!!on); } catch (e) { } }
  // Ekran kapanınca / uygulamadan çıkınca duraklat, geri gelince kaldığı yerden devam et
  window.onAppState = function (st) {
    if (!T) return;
    if (st === "hide") {
      if (T.paused || !onLesson()) return;
      if (seg().k === "conv" && !T.wait) return; // ders bitti, sohbette bekliyor
      pause(); T.auto = true;
    } else if (st === "show" && T.auto) {
      setTimeout(function () {
        if (!T || !T.auto) return;
        T.auto = false;
        if (!onLesson()) return;
        A.toast("Kaldığın yerden devam ediyoruz");
        resume();
      }, 700);
    }
  };
  document.addEventListener("visibilitychange", function () { if (window.onAppState) window.onAppState(document.hidden ? "hide" : "show"); });
  function silent() { try { return !!(window.Android && Android.ttsOk && !Android.ttsOk()); } catch (e) { return false; } }
  // Bir metni parça parça (Türkçe / İngilizce) okur; hepsi bitince cb çağrılır
  function say(text, cb, gap) {
    clearTimeout(timer);
    var ps = parts(text, T.plan.en), k = 0;
    T.cb = cb; T.gap = gap || 300; T.wait = true; T.parts = ps; T.sub = text; T.t0 = Date.now(); T.dur = Math.max(1400, plain(text).length * 72 / rate());
    // Sözün neresinde olunduğu (0-1): ses motoru okunan kelimeyi bildirdikçe güncellenir, tahtadaki yazı bunu izler
    T.plens = ps.map(function (p) { return plain(p.t).length || 1; }); T.ptot = T.plens.reduce(function (a, b) { return a + b; }, 0); T.stext = ps.map(function (p) { return plain(p.t); }).join(""); T.pk = 0; T.spoken = 0; T.progEvt = false;
    mood("speaking"); subtitle(text); writeNow();
    var mute = silent() || T.muted;
    if (mute && !warned && silent()) { warned = true; A.toast("Telefonunda Türkçe ses yok; Puhu yazarak anlatacak"); }
    function one() {
      var p = ps[k]; T.pt0 = Date.now(); T.pk = k;
      clearTimeout(timer);
      // Okunacak harf/rakam yoksa (yalnız simge, emoji) ses motoru hiç bildirim göndermez: bekleme, geç
      if (!/[0-9A-Za-zÀ-ɏ]/.test(plain(p.t))) { timer = setTimeout(partDone, 120); return; }
      if (!mute) { if (p.en) A.speakEn(p.t); else A.speak(p.t); }
      var e = Math.max(900, plain(p.t).length * 72 / rate());
      timer = setTimeout(partDone, mute ? e + 300 : e * 1.8 + 2500); // ses motoru "bitti" demezse ders takılmasın
    }
    T.partDone = function () { if (!T || !T.wait) return; T.spoken = Math.max(T.spoken, before(k + 1) / T.ptot); if (++k < ps.length) one(); else finished(); };
    one();
  }
  function partDone() { if (T && T.partDone) T.partDone(); }
  function finished() {
    if (!T || !T.wait) return;
    T.wait = false; T.segDone = true; clearTimeout(timer); mood(""); subDone();
    var cb = T.cb; T.cb = null;
    if (cb && !T.paused) timer = setTimeout(function () { if (!T || T.paused) return; if (!onLesson()) { T.paused = true; return; } cb(); }, T.gap);
  }
  window.onTtsState = function (s) {
    if (!T || !T.wait) return;
    // Eski okumaya ait geç bildirimleri Android tarafı (okuma "nesli") ve tarayıcı (curUtt) zaten eler
    if (s === "done" && Date.now() - (T.pt0 || 0) > 40) partDone();
  };
  function before(k) { var s = 0; for (var i = 0; i < k && i < T.plens.length; i++) s += T.plens[i]; return s; }
  // Ses motorundan gelen "şu an okunan kelime" konumu (bu parçanın içindeki oran)
  window.onTtsProgress = function (f) {
    if (!T || !T.wait || !T.plens) return;
    T.progEvt = true;
    T.spoken = Math.max(T.spoken, Math.min(1, (before(T.pk) + f * T.plens[T.pk]) / T.ptot));
  };
  function pause() { if (!T) return; T.paused = true; T.wait = false; clearTimeout(timer); stopWrite(); A.stopSpeak(); mood(""); awake(false); A.render(); }

  // ---------- kalemle yazma: yazı harf harf belirir, kalemin ucu yazılan harfi takip eder ----------
  var WR = /\blv-(line|li|ex|exh|goal|q|h|step|ans|why|tip)\b/, wr = null;
  function stopWrite() { if (wr) { cancelAnimationFrame(wr.raf); wr = null; } var p = document.getElementById("lvPen"); if (p) p.classList.remove("on"); }
  function writeNow() {
    stopWrite();
    if (!T || A.reduced()) return;
    var els = [].filter.call(document.querySelectorAll("#lvScroll .now"), function (e) { return WR.test(e.className); });
    var el = els[els.length - 1], box = document.getElementById("lvScroll"), pen = document.getElementById("lvPen");
    if (!el || !box) return;
    var chars = [];
    (function walk(n) {
      [].slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var f = document.createDocumentFragment();
          Array.from(c.textContent).forEach(function (ch) { var s = document.createElement("span"); s.className = "ch"; s.textContent = ch; f.appendChild(s); chars.push(s); });
          n.replaceChild(f, c);
        } else if (c.nodeType === 1) walk(c);
      });
    })(el);
    if (!chars.length) return;
    el.classList.add("wr");
    // Yazı sözle aynı anda ilerler: Puhu hangi kelimeyi söylüyorsa kalem o kelimeyi yazar.
    // Söz yazılandan uzunsa (ör. "Bir örnek verelim. …") yazı, sözün tahtaya yazılan kısmına gelince başlar.
    // Ses motoru kelime bildirmiyorsa (ya da ses kapalıysa) tahmini konuşma süresine göre yazılır.
    var C = chars.length, txt = chars.map(function (s) { return s.textContent; }).join(""), shown = 0, last = performance.now(), n = 0;
    // Yazılan metin sözün neresinde geçiyor? (ör. "Bu derste şunları konuşacağız: <yazılan>")
    // Geçmiyorsa (başlık, "Örnek" gibi) konuşmayla birlikte hemen yazılır.
    var lead = (txt.match(/^[^0-9A-Za-zÀ-ɏ]*/) || [""])[0].length, key = txt.slice(lead, lead + 14).toLocaleLowerCase("tr");
    var at = key.length > 3 ? (T.stext || "").toLocaleLowerCase("tr").indexOf(key) : -1;
    var off = at >= 0 ? Math.max(0, at - lead) : 0, scale = at >= 0 ? 1 : Math.max(1, C / Math.max(1, T.ptot || C));
    var me = wr = { raf: 0 };
    function target() {
      if (!T || !T.wait) return C; // söz bitti: kalan kısım hızla tamamlanır
      var S = T.ptot || C;
      var sc = T.progEvt ? T.spoken * S : Math.min(1, (Date.now() - T.t0) / T.dur) * S * 0.95;
      var i = Math.max(0, Math.min(C, Math.round((sc - off) * scale)));
      if (T.progEvt) { var sp = txt.slice(i).search(/\s/); i = sp < 0 ? C : i + sp; } // okunan kelimenin sonuna kadar
      return i;
    }
    function step(now) {
      if (wr !== me) return;
      var dt = Math.min(0.1, (now - last) / 1000), tg = target(); last = now;
      // Kalem birden sıçramaz: hedefin gerisindeyse akıcı biçimde yetişir
      shown = Math.min(tg, shown + Math.max(20 * rate(), (tg - shown) * 6) * dt);
      var k = Math.min(C, Math.floor(shown));
      for (; n < k; n++) chars[n].classList.add("on");
      var c = chars[Math.max(0, n - 1)];
      if (pen && c && c.isConnected) {
        var r = c.getBoundingClientRect(), br = box.getBoundingClientRect();
        pen.style.transform = "translate(" + Math.round(r.right - br.left + box.scrollLeft) + "px," + Math.round(r.bottom - br.top + box.scrollTop - 4) + "px)";
        pen.classList.add("on");
        // Uzun yazıda yazılan satır görünür kalsın
        if (r.bottom > br.bottom - 140) box.scrollTop += r.bottom - (br.bottom - 140);
      }
      if (n < C) me.raf = requestAnimationFrame(step);
      else { el.classList.add("done"); setTimeout(function () { if (wr === me) { wr = null; if (pen) pen.classList.remove("on"); } }, 350); }
    }
    me.raf = requestAnimationFrame(step);
  }
  var PEN = '<svg viewBox="0 0 50 50" width="46" height="46" aria-hidden="true"><g transform="translate(3 47) rotate(-45)">' +
    '<rect x="12" y="-4.6" width="32" height="9.2" rx="1.2" fill="#F5B83D"/><rect x="12" y="-1.2" width="32" height="2.4" fill="#E2A12C"/>' +
    '<rect x="44" y="-4.6" width="5" height="9.2" fill="#B8BCC6"/><rect x="49" y="-4.6" width="6" height="9.2" rx="2.4" fill="#F28B9A"/>' +
    '<path d="M3.5 -1.5 L12 -4.6 L12 4.6 L3.5 1.5 Z" fill="#EBC9A0"/><path d="M0 0 L4.4 -1.7 L4.4 1.7 Z" fill="#F4F1E8"/></g></svg>';
  // Tahtayı en son yazılana kaydırır; sohbette Puhu'nun son mesajı, soruda soru kökü görünür kalır.
  // Bölüm çiplerinden o anki bölüm de görünür alana kaydırılır.
  function scrollBoard() {
    setTimeout(function () {
      var b = document.getElementById("lvScroll"); if (!b) return;
      var m = b.querySelector(".lv-msg.last"), q = b.querySelector(".lv-quiz"), s = T && seg();
      if (m) { var p = m.previousElementSibling, up = p && p.classList.contains("lv-msg") ? p.offsetHeight + 8 : 0; b.scrollTop = Math.max(0, m.offsetTop - 50 - up); }
      else if (q && s && s.k === "quiz" && s.ans == null) b.scrollTop = Math.max(0, q.offsetTop - 50);
      else b.scrollTop = b.scrollHeight;
      var c = document.querySelector(".lv-chs .on");
      if (c) c.parentNode.scrollLeft += c.getBoundingClientRect().left - c.parentNode.getBoundingClientRect().left - 16;
    }, 30);
  }

  // ---------- altyazı (konuşmayla ilerleyen kelime vurgusu) ----------
  function subtitle(text) {
    var el = document.getElementById("lvSub"); if (!el) return;
    var p = plain(String(text).replace(/\n+/g, " "));
    if (p.length > 190) p = p.slice(0, 187).replace(/\s+\S*$/, "") + "…";
    el.innerHTML = p.split(" ").map(function (w, i) { return '<span class="w" data-i="' + i + '">' + h(w) + "</span>"; }).join(" ");
    el.classList.toggle("off", !T.cc);
  }
  function subDone() { [].forEach.call(document.querySelectorAll("#lvSub .w"), function (w) { w.classList.add("on"); }); }
  function ticker() {
    if (!T || !onLesson()) return;
    var ws = document.querySelectorAll("#lvSub .w");
    if (T.wait && ws.length) {
      var f = Math.min(1, (Date.now() - T.t0) / T.dur), n = Math.ceil(f * ws.length);
      for (var i = 0; i < ws.length; i++) ws[i].classList.toggle("on", i < n);
    }
    var tm = document.getElementById("lvTime");
    if (tm) {
      var done = 0, all = 0;
      T.flat.forEach(function (x, i) { all += x.est; if (i < T.i) done += x.est; });
      if (T.wait) done += Math.min(T.flat[T.i].est, Date.now() - T.t0);
      tm.textContent = A.mmss(Math.round(done / 1000)) + " / " + A.mmss(Math.round(all / 1000));
      var fill = document.getElementById("lvFill"); if (fill) fill.style.width = (all ? done / all * 100 : 0).toFixed(1) + "%";
    }
  }

  // ---------- görünüm ----------
  function teacher() {
    var P = A.P(), C = (window.Mascot && Mascot.COLORS[P && P.avatar && P.avatar.color]) || ["#3730A3", "#4F46E5"];
    return '<div class="lv-owl" aria-hidden="true"><svg viewBox="0 0 120 150" style="--oa:' + C[0] + ";--ob:" + C[1] + '">' +
      '<g class="o-all">' +
      '<g class="o-wl"><path d="M24 92 q-14 14 -6 38 q12 -10 14 -30 Z" fill="var(--oa)"/></g>' +
      '<ellipse cx="60" cy="98" rx="38" ry="44" fill="var(--ob)"/>' +
      '<ellipse cx="60" cy="110" rx="24" ry="28" fill="#FDF3E1" opacity=".92"/>' +
      '<path d="M50 104 q5 4 10 0 q5 4 10 0 M46 116 q7 4 14 0 q7 4 14 0 M50 128 q5 3 10 0 q5 3 10 0" fill="none" stroke="#E7CBA0" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M50 70 L60 77 L70 70 L70 80 L60 75 L50 80 Z" fill="#E9B44C" stroke="#B4832A" stroke-width="1"/>' +
      '<g class="o-wr"><path d="M96 92 q14 14 6 38 q-12 -10 -14 -30 Z" fill="var(--oa)"/><g class="o-stick"><line x1="100" y1="104" x2="118" y2="40" stroke="#8A5A33" stroke-width="3.4" stroke-linecap="round"/><circle cx="118" cy="40" r="3" fill="#F4F1E8"/></g></g>' +
      '<g class="o-head">' +
      '<path d="M28 34 L36 10 L48 30 Z M92 34 L84 10 L72 30 Z" fill="var(--oa)"/>' +
      '<ellipse cx="60" cy="48" rx="36" ry="30" fill="var(--ob)"/>' +
      '<ellipse cx="44" cy="47" rx="15" ry="15" fill="#fff"/><ellipse cx="76" cy="47" rx="15" ry="15" fill="#fff"/>' +
      '<g class="o-pup"><circle cx="45" cy="48" r="6.5" fill="#1B1830"/><circle cx="75" cy="48" r="6.5" fill="#1B1830"/><circle cx="47" cy="45.5" r="2.2" fill="#fff"/><circle cx="77" cy="45.5" r="2.2" fill="#fff"/></g>' +
      '<g class="o-lid"><ellipse cx="44" cy="47" rx="15.5" ry="15.5" fill="var(--ob)"/><ellipse cx="76" cy="47" rx="15.5" ry="15.5" fill="var(--ob)"/></g>' +
      '<g class="o-joy"><path d="M34 50 q10 -10 20 0 M66 50 q10 -10 20 0" stroke="#1B1830" stroke-width="3.2" fill="none" stroke-linecap="round"/></g>' +
      '<g fill="none" stroke="#2A2840" stroke-width="2.4"><circle cx="44" cy="47" r="16.5"/><circle cx="76" cy="47" r="16.5"/><path d="M60.5 46 q0 -3 -0 0"/><path d="M57 45 q3 -3 6 0"/></g>' +
      '<path class="o-brow" d="M30 27 q12 -6 24 1 M66 28 q12 -7 24 -1" stroke="#1B1830" stroke-width="2.8" fill="none" stroke-linecap="round"/>' +
      '<path class="o-bkl" d="M55 63 L65 63 L60 70 Z" fill="#C98A1A"/><path class="o-bku" d="M53 58 L67 58 L60 67 Z" fill="#F5B83D"/>' +
      "</g>" +
      '<path d="M48 141 l-4 6 M53 142 v6 M67 142 v6 M72 141 l4 6" stroke="#F5B83D" stroke-width="3" stroke-linecap="round"/>' +
      '</g></svg><span class="lv-bub">💭</span><span class="lv-fx">⭐</span><span class="lv-fx f2">✨</span></div>';
  }
  function segHtml(s, now, sc) {
    var cls = now ? " now" : "", d = now ? ' style="--d:' + Math.min(2.4, 0.45 + plain(typeof s.raw === "string" ? s.raw : "").length * 0.022).toFixed(2) + 's"' : "";
    switch (s.k) {
      case "say": return "";
      case "h": return (s.kick ? '<p class="lv-kick' + cls + '">' + h(s.kick) + "</p>" : "") + '<h2 class="lv-h' + cls + '"' + d + ">" + fmt(s.raw) + "</h2>";
      case "goal": return '<p class="lv-goal' + cls + '"' + d + ">🎯 " + fmt(s.raw) + "</p>";
      case "li": return '<p class="lv-li' + cls + '"' + d + ">" + fmt(s.raw) + "</p>";
      case "exh": return '<p class="lv-exh' + cls + '">✏️ ' + h(s.raw) + "</p>";
      case "ex": return '<p class="lv-ex' + cls + '"' + d + ">" + fmt(s.raw) + "</p>";
      case "tip": return '<div class="lv-tip' + cls + '"' + d + "><b>LGS İPUCU</b>" + fmt(s.raw) + "</div>";
      case "step": return '<p class="lv-step' + cls + '"' + d + "><i>" + (s.num || "•") + "</i><span>" + fmt(s.raw) + "</span></p>";
      case "keys": return '<div class="lv-keys' + cls + '">' + s.raw.map(function (x, i) { return '<span style="--i:' + i + '">' + fmt(x) + "</span>"; }).join("") + "</div>";
      case "qline": return '<p class="lv-q' + cls + '"' + d + ">" + fmt(s.raw) + "</p>";
      case "opts": return '<div class="lv-opts' + cls + '">' + s.raw.map(function (x) { return "<p>" + fmt(x) + "</p>"; }).join("") + "</div>";
      case "ans": return '<p class="lv-ans' + cls + '"' + d + "><b>✓ Cevap</b> " + fmt(s.raw) + "</p>";
      case "why": return '<p class="lv-why' + cls + '"' + d + "><b>Neden?</b> " + fmt(s.raw) + "</p>";
      case "quiz": return quizHtml(s);
      case "conv": return convHtml(s);
      default: return '<p class="lv-line' + cls + '"' + d + ">" + fmt(s.raw) + "</p>";
    }
  }
  function quizHtml(s) {
    var q = s.q;
    return '<div class="lv-quiz">' + (q.passage ? '<div class="lv-pas">' + fmt(q.passage) + "</div>" : "") + '<p class="lv-q">' + fmt(q.stem) + "</p>" +
      '<div class="lv-qo">' + q.options.map(function (o) {
        var c = s.ans == null ? "" : o.key === q.correctKey ? " ok" : s.ans === o.key ? " bad" : " dim";
        return '<button class="' + c + '" data-act="lvAns" data-k="' + o.key + '"' + (s.ans != null ? " disabled" : "") + "><b>" + o.key + "</b><span>" + fmt(o.text) + "</span></button>";
      }).join("") + "</div>" +
      (s.ans != null ? '<div class="lv-fb ' + (s.ans === q.correctKey ? "ok" : "bad") + '"><b>' + (s.ans === q.correctKey ? "Doğru! +10 XP" : "Doğru cevap " + q.correctKey + " şıkkı") + "</b>" + (q.explanation ? "<p>" + fmt(q.explanation) + "</p>" : "") + "</div>" : "") + "</div>";
  }
  function replies() {
    var t = T.topic && R.topicById(T.topic), r = [{ l: "😊 Anladım", a: "lvReply", r: "ok" }];
    if (t) r.push({ l: "🤔 Tam anlamadım", a: "lvReply", r: "no" }, { l: "🎯 LGS'de nasıl çıkar?", a: "lvTips" });
    if (t && R.questionsOf(t.id).length) r.push({ l: "📝 Beni bir soruyla dene", a: "lvQuiz" });
    r.push({ l: "💜 Teşekkürler", a: "lvReply", r: "thx" });
    return r;
  }
  function chips(list) {
    return '<div class="lv-chips">' + list.map(function (c) {
      return '<button data-act="' + c.a + '"' + (c.r ? ' data-r="' + c.r + '"' : "") + (c.id ? ' data-id="' + h(c.id) + '"' : "") + (c.q ? ' data-q="' + h(c.q) + '"' : "") + ">" + h(c.l) + "</button>";
    }).join("") + "</div>";
  }
  var SUGG = ["Mevsimler nasıl oluşur?", "Fiilimsi nedir?", "EBOB 24 36", "Amasya Genelgesi neden önemli?", "Basınç neye bağlıdır?", "Kader ile kaza farkı", "Üslü ifadelerde çarpma", "How to refuse an invitation?"];
  function convHtml(s) {
    var log = s.log.map(function (m, k) { return '<div class="lv-msg ' + (m.p ? "p" : "me") + (k === s.log.length - 1 ? " last" : "") + '">' + h(m.t) + "</div>"; }).join("");
    var t = T.topic && R.topicById(T.topic), vids = t ? (R.videos.byTopic[t.id] || []).filter(function (v) { return v.k !== "soru"; }) : [];
    s.sugg = s.sugg || A.shuffle(SUGG).slice(0, 3).map(function (q) { return { l: q, a: "lvAsk", q: q }; });
    return '<div class="lv-conv">' + log + chips(s.opts || replies()) +
      (vids.length && !s.opts ? '<p class="lv-sub2">▶ Bu konunun videolu anlatımı (YouTube)</p>' + A.videoCard(vids[0], "var(--brand)") : "") +
      '<p class="lv-sub2">🎤 Ya da konuşarak / yazarak sor:</p>' + chips(s.sugg) + "</div>";
  }
  var ICO = {
    prev: '<svg viewBox="0 0 24 24" width="22" height="22"><rect x="5" y="5" width="2.6" height="14" rx="1" fill="currentColor"/><path d="M19 5.5v13L9 12z" fill="currentColor"/></svg>',
    next: '<svg viewBox="0 0 24 24" width="22" height="22"><rect x="16.4" y="5" width="2.6" height="14" rx="1" fill="currentColor"/><path d="M5 5.5v13L15 12z" fill="currentColor"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="30" height="30"><path d="M8 4.5v15L20 12z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24" width="30" height="30"><rect x="6" y="4.5" width="4.2" height="15" rx="1.4" fill="currentColor"/><rect x="13.8" y="4.5" width="4.2" height="15" rx="1.4" fill="currentColor"/></svg>',
    replay: '<svg viewBox="0 0 24 24" width="26" height="26"><path d="M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z" fill="currentColor"/></svg>'
  };
  function controls(s) {
    if (s.k === "conv" || T.thinking) {
      return '<div class="lv-bar ask"><button class="icon-btn" data-act="lvMic" aria-label="Sesle sor">' + A.icon("mic") + '</button><input id="lvIn" maxlength="200" placeholder="Puhu\'ya sor… (ör. basınç neye bağlıdır?)" autocomplete="off" enterkeyhint="send"><button class="lv-send" data-act="lvSend" aria-label="Gönder">' + A.icon("send", "") + "</button></div>";
    }
    var end = T.paused && T.i === T.flat.length - 1;
    return '<div class="lv-bar">' +
      '<button class="lv-sp" data-act="lvRate" aria-label="Okuma hızı">' + (rate() < 0.9 ? "0.8×" : rate() > 1.1 ? "1.2×" : "1×") + "</button>" +
      '<button data-act="lvPrev" aria-label="Önceki cümle"' + (T.i ? "" : " disabled") + ">" + ICO.prev + "</button>" +
      '<button class="big" data-act="lvPlay" aria-label="' + (T.paused ? "Devam et" : "Durdur") + '">' + (end ? ICO.replay : T.paused ? ICO.play : ICO.pause) + "</button>" +
      '<button data-act="lvNext" aria-label="Sonraki cümle">' + ICO.next + "</button>" +
      '<button class="lv-cc' + (T.cc ? " on" : "") + '" data-act="lvCc" aria-label="Altyazı">CC</button></div>';
  }
  function timeline() {
    var chs = T.plan.chs, cur = scene().ch, cnt = chs.map(function () { return 0; }), first = chs.map(function () { return -1; });
    T.flat.forEach(function (x, i) { var c = T.plan.scenes[x.sc].ch; cnt[c] += x.est; if (first[c] < 0) first[c] = i; });
    return '<div class="lv-tl"><div class="lv-track"><i id="lvFill"></i></div><div class="lv-chs">' + chs.map(function (c, i) {
      return '<button class="' + (i === cur ? "on" : i < cur ? "past" : "") + '" data-act="lvJump" data-i="' + first[i] + '"' + (first[i] < 0 ? " disabled" : "") + "><span>" + c.ico + "</span>" + h(c.n) + "</button>";
    }).join("") + "</div></div>";
  }
  V.lesson = function () {
    if (!T) T = session({ chs: [{ n: "Sohbet", ico: "💬" }], scenes: [{ ch: 0, segs: [convSeg("Merhaba" + (nm() ? " " + nm() : "") + "! Ben Puhu. Bir konu ya da soru söyle, sana tahtada anlatayım.", [])] }], en: false, topic: null });
    var p = pos(), sc = scene(), s = seg(), tid = sc.topic || T.topic, t = tid && R.topicById(tid), S = subjOf(t);
    var col = t ? R.color(t.subject) : "var(--brand)";
    var lines = T.thinking ? '<p class="lv-line think">Düşünüyorum…</p>' : sc.segs.slice(0, p.j + 1).map(function (x, k) { return segHtml(x, k === p.j, sc); }).join("");
    var ask = T.thinking || sc.q;
    return { noNav: true, html: '<main class="lv ' + (T.g || "g-wave") + (T.paused ? " paused" : "") + '" data-font="' + boardFont() + '" style="--c:' + col + '">' +
      A.header("Puhu Anlatıyor", { right: '<span class="lv-hbtns"><button class="icon-btn lv-aa" data-act="lvFont" aria-label="Tahta yazı tipi">Aa</button><button class="icon-btn" data-act="lvMute" aria-label="' + (T.muted ? "Sesi aç" : "Sesi kapat") + '">' + A.icon(T.muted ? "mute" : "speaker") + "</button></span>" }) +
      '<div class="lv-wrap"><div class="lv-board">' +
      '<div class="lv-top"><span class="lv-live"><i></i>DERS</span><span class="lv-ch">' + h(T.plan.chs[sc.ch].ico + " " + T.plan.chs[sc.ch].n) + "</span>" + (S ? '<span class="lv-subj">' + h(S.short) + "</span>" : "") + '<span class="lv-time" id="lvTime">00:00</span></div>' +
      '<div class="lv-scroll" id="lvScroll">' + (ask ? '<p class="lv-asked">🙋 ' + h(ask) + "</p>" : "") + lines + '<i class="lv-pen" id="lvPen">' + PEN + "</i></div>" +
      teacher() + '<div class="lv-sub' + (T.cc ? "" : " off") + '" id="lvSub"></div><div class="lv-tray"><i></i><i></i></div></div>' +
      timeline() + "</div>" + controls(s) + "</main>" };
  };
  A.after.lesson = function () {
    clearInterval(tick); tick = setInterval(ticker, 140); ticker();
    if (T && T.sub && T.wait) subtitle(T.sub); else if (T) { var s = seg(); subtitle(s.say || (typeof s.raw === "string" ? s.raw : "")); subDone(); }
    scrollBoard();
  };
  A.leave.lesson = function () { if (T) { T.paused = true; T.wait = false; T.thinking = null; T.auto = false; } clearTimeout(timer); clearInterval(tick); stopWrite(); awake(false); };

  // ---------- soru sorma ----------
  function ask(q) {
    q = String(q || "").trim(); if (!q) return;
    if (!T) V.lesson();
    pause(); T.thinking = q; A.render(); mood("think");
    setTimeout(function () {
      if (!onLesson()) return;
      var a = null; try { a = A.askAnswer ? A.askAnswer(q, T.topic) : null; } catch (e) { a = null; }
      T.thinking = null;
      if (a && a.lesson) { var t = R.topicById(a.lesson); if (t) { start(lessonPlan(t)); return; } }
      if (a && a.simpleTopic) { var ts = R.topicById(a.simpleTopic); if (ts) { start(simplerPlan(ts)); return; } }
      if (a && a.tipsTopic) { var tt = R.topicById(a.tipsTopic); if (tt) { start(tipsPlan(tt)); return; } }
      if (a && a.quizTopic) { var tq = R.topicById(a.quizTopic); T.topic = tq.id; var qp = quizPlan(tq); if (qp) { start(qp); return; } }
      start(answerPlan(q, a || { text: "Bunu tam anlayamadım. Sorunu biraz farklı sorar mısın?" }));
    }, 650);
  }
  function replay() { T.plan.scenes.forEach(function (sc) { sc.segs.forEach(function (s) { if (s.k === "quiz") s.ans = null; if (s.k === "conv") { s.log = s.log.slice(0, 1); } }); }); T.i = 0; play(); }
  function reply(code) {
    var n = nm() ? ", " + nm() : "", t = T.topic && R.topicById(T.topic);
    switch (code) {
      case "ok": return { me: "😊 Anladım", t: rnd(["Harika" + n + "! Bilgiyi kalıcı yapmanın en iyi yolu soru çözmek.", "Süper! O zaman bir de soruyla pekiştirelim mi?", "Aferin" + n + "! Şimdi sıra pratikte."]),
        opts: t ? [{ l: "📝 Beni bir soruyla dene", a: "lvQuiz" }, { l: "🎯 LGS'de nasıl çıkar?", a: "lvTips" }, { l: "🙋 Başka şey soracağım", a: "lvReply", r: "other" }] : [{ l: "🙋 Başka şey soracağım", a: "lvReply", r: "other" }] };
      case "no": return t ? { me: "🤔 Tam anlamadım", t: "Hiç sorun değil" + n + ". Bu sefer daha sade anlatıp birlikte örnek çözeceğiz.", then: "simple" } : { me: "🤔 Tam anlamadım", t: "Tamam, daha yavaş anlatayım.", then: "slow" };
      case "thx": return { me: "💜 Teşekkürler", t: rnd(["Rica ederim! LGS yolunda hep yanındayım.", "Ne demek! Takıldığın her yerde buradayım."]) + " Başka bir şey sormak ister misin?", opts: [{ l: "🙋 Başka şey soracağım", a: "lvReply", r: "other" }] };
      default: return { me: "🙋 Başka şey soracağım", t: "Tabii! Dinliyorum. Mikrofona dokun ya da aşağıya yaz.", then: "focus" };
    }
  }

  // ---------- eylemler ----------
  A.lesson = { start: function (id, from) { var t = R.topicById(id); if (t) { var p = lessonPlan(t, from); p.readId = t.id; start(p); } }, ask: ask, active: onLesson,
    fromAnswer: function (q, a) { start(answerPlan(q, a)); },
    // ids: soru kimlikleri; sels (isteğe bağlı): {soruId: verilen cevap} — yanlış/boş bilgisi anlatıma eklenir
    solve: function (ids, title, sels) { var p = solvePlan(ids, title, sels); if (p) start(p); else A.toast("Çözülecek soru bulunamadı"); } };
  ACT.solveQ = function (d) {
    var s = null; if (d.sel != null) { s = {}; if (d.sel) s[d.id] = d.sel; }
    var q = R.questionById(d.id), go = function () { A.lesson.solve([d.id], "", s); };
    // Özgün deneme sorularının video çözümü Puhu Rota Plus ile açılır; banka sorularında ücretsiz
    if (q && q.mock && A.plus && A.plus.require) A.plus.require("cozumler", go); else go();
  };
  ACT.lesson = function (d) { if (d.id) A.lesson.start(d.id, d.i); else { T = null; A.go({ name: "lesson" }); setTimeout(play, 420); } };
  ACT.lvTopic = function (d) { A.lesson.start(d.id); };
  ACT.lvPlay = function () { if (!T) return; if (T.paused && T.i === T.flat.length - 1 && seg().k !== "conv") { replay(); return; } if (T.paused) resume(); else pause(); };
  ACT.lvPrev = function () { if (T && T.i > 0) { T.i--; play(); } };
  ACT.lvNext = function () { if (!T) return; var s = seg(); if (s.k === "quiz" && s.ans == null) return; if (T.i < T.flat.length - 1) { T.i++; play(); } };
  ACT.lvJump = function (d) { var i = +d.i; if (!T || i < 0 || i >= T.flat.length) return; T.i = i; play(); };
  ACT.lvCc = function () { T.cc = !T.cc; var el = document.getElementById("lvSub"); if (el) el.classList.toggle("off", !T.cc); var b = document.querySelector(".lv-cc"); if (b) b.classList.toggle("on", T.cc); };
  // Tahta yazı tipi: El yazısı → Düz → Kitap (Profil › Görünüm'den de seçilir). Yazmayı bölmeden anında değişir.
  var FONTS = { el: "El yazısı", duz: "Düz (en okunaklı)", kitap: "Kitap" };
  function boardFont() { var f = A.db().device.boardFont; return FONTS[f] ? f : "el"; }
  ACT.lvFont = function () {
    var order = ["el", "duz", "kitap"], nf = order[(order.indexOf(boardFont()) + 1) % order.length];
    A.db().device.boardFont = nf; A.save();
    var el = document.querySelector(".lv"); if (el) el.setAttribute("data-font", nf);
    A.toast("Tahta yazısı: " + FONTS[nf]);
  };
  ACT.lvMute = function () { T.muted = !T.muted; A.stopSpeak(); A.toast(T.muted ? "Ses kapalı: Puhu yazarak anlatıyor" : "Ses açık"); if (!T.paused) play(); else A.render(); };
  ACT.lvRate = function () {
    var r = rate(), nr = r < 0.9 ? 1 : r < 1.1 ? 1.2 : 0.8;
    A.db().device.rate = nr; A.save();
    try { if (window.Android && Android.setRate) Android.setRate(String(nr)); } catch (e) { }
    A.toast(nr < 0.9 ? "Yavaş anlatıyorum" : nr > 1.1 ? "Hızlı anlatıyorum" : "Normal hızda anlatıyorum");
    T.flat.forEach(function (x) { var p = T.plan.scenes[x.sc].segs[x.j]; x.est = est(p); });
    play();
  };
  ACT.lvAns = function (d) {
    var s = seg(); if (!s || s.k !== "quiz" || s.ans != null) return;
    var q = s.q, ok = d.k === q.correctKey, r = right(q); s.ans = d.k; T.used[q.id] = 1;
    A.recordAnswer(q, ok, { mode: "practice" }); A.save();
    if (ok) A.sfx.ok(); else A.sfx.bad();
    A.render(); scrollBoard();
    var el = document.querySelector(".lv"), fx = ok ? "happy" : "sad";
    if (el) { el.classList.add(fx); setTimeout(function () { var e2 = document.querySelector(".lv"); if (e2) e2.classList.remove(fx); }, 2400); }
    say((ok ? rnd(["Harika, doğru cevap!", "Süper, bildin!", "Aferin, doğru!"]) : "Olmadı ama sorun değil, yanlışlar en iyi öğretmendir. Doğru cevap " + r.key + " şıkkı: " + r.text + ".") + (q.explanation ? "\n" + q.explanation : ""), next, 900);
  };
  ACT.lvReply = function (d) {
    var s = seg(); if (!s || s.k !== "conv") return;
    var Rp = reply(d.r); s.log.push({ p: 0, t: Rp.me }, { p: 1, t: Rp.t }); s.opts = Rp.opts || (Rp.then ? [] : null);
    T.g = Rp.then === "simple" ? "g-tilt" : "g-wave"; A.stopSpeak(); A.render(); scrollBoard();
    var el = document.querySelector(".lv"); if (el && d.r !== "no") { el.classList.add("happy"); setTimeout(function () { var e2 = document.querySelector(".lv"); if (e2) e2.classList.remove("happy"); }, 1600); }
    say(Rp.t, function () {
      var t = T.topic && R.topicById(T.topic);
      if (Rp.then === "simple" && t) start(simplerPlan(t));
      else if (Rp.then === "slow") { if (rate() >= 0.9) { A.db().device.rate = 0.8; A.save(); try { if (window.Android && Android.setRate) Android.setRate("0.8"); } catch (e) { } } replay(); }
      else if (Rp.then === "focus") { var i = document.getElementById("lvIn"); if (i) i.focus(); }
    }, 300);
  };
  ACT.lvTips = function () { var t = T && T.topic && R.topicById(T.topic); if (t) start(tipsPlan(t)); };
  ACT.lvQuiz = function () { var t = T && T.topic && R.topicById(T.topic); if (!t) return; var p = quizPlan(t); if (p) start(p); else A.toast("Bu konuda başka soru kalmadı"); };
  ACT.lvAsk = function (d) { ask(d.q); };
  ACT.lvSend = function () { var i = document.getElementById("lvIn"); if (!i) return; var v = i.value; i.value = ""; ask(v); };
  ACT.lvMic = function () {
    if (T) pause();
    try { if (window.Android && Android.listen && (!Android.canListen || Android.canListen())) { Android.listen(); A.toast("Dinliyorum…"); return; } } catch (e) { }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { A.toast("Bu cihazda sesle soru desteklenmiyor"); return; }
    var r = new SR(); r.lang = "tr-TR"; r.interimResults = false;
    r.onresult = function (e) { ask(e.results[0][0].transcript); };
    r.onerror = function () { A.toast("Ses anlaşılamadı, tekrar dene"); };
    r.start(); A.toast("Dinliyorum…");
  };
  // Sesli soru bu ekrandayken Puhu Anlatıyor'a gider (Puhu'ya Sor ekranındaki işleyiciyi bozmadan)
  var prevSpeech = window.onSpeech;
  window.onSpeech = function (text) { if (onLesson()) { ask(text); return; } if (prevSpeech) prevSpeech(text); };
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Enter" && ev.target && ev.target.id === "lvIn") { ev.preventDefault(); var v = ev.target.value; ev.target.value = ""; ask(v); }
  });
  A.lessonParts = parts; A.lessonSentences = sentences; // test için
})();
