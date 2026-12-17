/* İçerik kaydı. Veri dosyaları kısa yazım için yardımcıları (ROTA.topic, ROTA.q ...) kullanır; burada hepsi
   docs/data-formats.md'deki ortak JSON şemasına dönüştürülür. Sunucuya geçildiğinde aynı nesneler JSON'dan gelir. */
(function () {
  "use strict";
  var R = window.ROTA = {
    // LGS: Sözel oturum 75 dk (Türkçe 20, İnkılap 10, Din 10, Yabancı Dil 10), Sayısal oturum 80 dk (Mat 20, Fen 20)
    subjects: [
      { key: "turkce", name: "Türkçe", short: "Türkçe", colorKey: "tr", ico: "Aa", session: "sozel", lgsCount: 20, code: "trk" },
      { key: "inkilap", name: "T.C. İnkılap Tarihi ve Atatürkçülük", short: "İnkılap", colorKey: "hist", ico: "☾", session: "sozel", lgsCount: 10, code: "ink" },
      { key: "din", name: "Din Kültürü ve Ahlak Bilgisi", short: "Din Kültürü", colorKey: "rel", ico: "◈", session: "sozel", lgsCount: 10, code: "din" },
      { key: "ingilizce", name: "İngilizce", short: "İngilizce", colorKey: "eng", ico: "En", session: "sozel", lgsCount: 10, code: "ing" },
      { key: "matematik", name: "Matematik", short: "Matematik", colorKey: "math", ico: "π", session: "sayisal", lgsCount: 20, code: "mat" },
      { key: "fen", name: "Fen Bilimleri", short: "Fen", colorKey: "sci", ico: "⚛", session: "sayisal", lgsCount: 20, code: "fen" }
    ],
    sessions: [
      { name: "sozel", title: "Sözel Oturum", durationMinutes: 75, subjects: ["turkce", "inkilap", "din", "ingilizce"] },
      { name: "sayisal", title: "Sayısal Oturum", durationMinutes: 80, subjects: ["matematik", "fen"] }
    ],
    wrongPenaltyRatio: 3,
    topics: [], questions: [], games: [], badges: [], videos: []
  };
  var counters = {};
  var curUnit = {};

  R.subject = function (k) { for (var i = 0; i < R.subjects.length; i++) if (R.subjects[i].key === k) return R.subjects[i]; return null; };
  R.color = function (k) { var s = R.subject(k); return "var(--" + (s ? s.colorKey : "brand") + ")"; };

  // Bölüm kısaltmaları: ["t", metin] ["e", örnek] ["tip", ipucu] ["list", [maddeler]] ["video", youtubeId, başlık, onaylı]
  function section(s) {
    if (!Array.isArray(s)) return s;
    switch (s[0]) {
      case "t": return { type: "text", body: s[1] };
      case "e": return { type: "example", body: s[1] };
      case "tip": return { type: "tip", body: s[1] };
      case "list": return { type: "list", items: s[1] };
      case "video": return { type: "video", youtubeId: s[1], title: s[2] || "", approved: !!s[3] };
      default: return { type: "text", body: String(s[1] || "") };
    }
  }

  R.unit = function (subject, name) { curUnit[subject] = name; };

  R.topic = function (t) {
    var S = R.subject(t.subject);
    var o = {
      id: t.id, subject: t.subject, unit: t.unit || curUnit[t.subject] || "", title: t.title,
      outcomeCodes: t.outcomeCodes || [], colorKey: S ? S.colorKey : "brand", summary: t.summary || "",
      sections: (t.sections || []).map(section), source: t.source || "ozgun", status: t.status || "published",
      keywords: t.keywords || []
    };
    R.topics.push(o);
    return o;
  };

  R.topicById = function (id) { for (var i = 0; i < R.topics.length; i++) if (R.topics[i].id === id) return R.topics[i]; return null; };

  var KEYS = ["A", "B", "C", "D"];
  var BAL = [[2, 0, 3, 1], [1, 3, 0, 2], [3, 2, 1, 0], [0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2]];
  // ROTA.q(konuId, zorluk 1-3, soru kökü, [4 şık], doğru şık harfi, açıklama, {passage, source, estimatedSeconds})
  R.q = function (topicId, difficulty, stem, options, correctKey, explanation, extra) {
    extra = extra || {};
    var T = R.topicById(topicId);
    var S = T && R.subject(T.subject);
    var code = S ? S.code : "gen";
    // Deneme soruları kendi kimliğini ve sırasını taşır: banka sayaçlarını kaydırmaz, sonradan eklenen sorular eski kimlikleri bozmaz
    var idx = extra.balIdx != null ? extra.balIdx + 1 : (counters[code] = (counters[code] || 0) + 1);
    var n = String(idx); while (n.length < 6) n = "0" + n;
    // Doğru şık dağılımını dengele: doğru seçenek, sabit bir desene göre A-D arasında yer değiştirir.
    // Sıralı seçenekler (I-IV, "Hepsi", "Bilinemez" vb.) olduğu gibi bırakılır.
    var fixed = options.some(function (t) { return /^(I|II|III|IV|V)(\b|$)|Hepsi|Hiçbiri|Bütün|Bilinemez|eşittir|Tarafsız/.test(String(t)); });
    if (!fixed && options.length === 4 && !extra.keepOrder) {
      var seq = BAL[Math.floor((idx - 1) / 4) % BAL.length][(idx - 1) % 4];
      var ci = KEYS.indexOf(correctKey);
      if (ci >= 0 && ci !== seq) { options = options.slice(); var tmp = options[seq]; options[seq] = options[ci]; options[ci] = tmp; correctKey = KEYS[seq]; }
    }
    var q = {
      id: extra.id || "q-" + code + "-" + n, topicId: topicId, outcomeCodes: T ? T.outcomeCodes.slice() : [],
      difficulty: difficulty, stem: stem, passage: extra.passage || null,
      options: options.map(function (t, i) { return { key: KEYS[i], text: String(t) }; }),
      correctKey: correctKey, explanation: explanation, imageUrl: null,
      source: extra.source || { type: "ozgun", detail: null },
      estimatedSeconds: extra.estimatedSeconds || [0, 50, 75, 100][difficulty] || 75
    };
    // Adım adım çözüm (Puhu tahtada anlatır), sınav taktiği ve ait olduğu özgün deneme
    if (extra.steps) q.steps = extra.steps;
    if (extra.tip) q.tip = extra.tip;
    if (extra.mock) q.mock = extra.mock;
    if (!T) { if (window.console) console.warn("Konu bulunamadı:", topicId); return q; }
    R.questions.push(q);
    return q;
  };

  R.game = function (g) { R.games.push(g); return g; };
  R.badge = function (b) { R.badges.push(b); return b; };

  R.questionById = function (id) {
    if (!R._qIndex || R._qIndex.n !== R.questions.length) {
      R._qIndex = { n: R.questions.length, m: {} };
      R.questions.forEach(function (q) { R._qIndex.m[q.id] = q; });
    }
    return R._qIndex.m[id] || (R.genCache && R.genCache[id]) || null;
  };
  R.topicsOf = function (subject) { return R.topics.filter(function (t) { return t.subject === subject && t.status === "published"; }); };
  // Özgün deneme soruları sabit denemelere aittir: konu testlerinde ve rastgele denemelerde kullanılmaz
  R.bankQuestions = function () { return R.questions.filter(function (q) { return !q.mock; }); };
  R.questionsOf = function (topicId) { return R.questions.filter(function (q) { return q.topicId === topicId && !q.mock; }); };
  R.questionsOfSubject = function (subject) {
    var ids = {}; R.topicsOf(subject).forEach(function (t) { ids[t.id] = 1; });
    return R.questions.filter(function (q) { return ids[q.topicId] && !q.mock; });
  };

  // ---------- Puhu özgün denemeleri ----------
  // R.mock({id, title, desc}) bir deneme açar; dönen nesnenin q() yöntemi soruyu ekler:
  // q(konuId, zorluk, kök, [4 şık], doğruŞık, [çözüm adımları], taktik, {passage, keepOrder})
  // Adımlarda şık harfi geçmez (doğru şık dengelemek için yer değiştirir); açıklama adımlardan oluşur.
  R.mocks = [];
  R.mockById = function (id) { for (var i = 0; i < R.mocks.length; i++) if (R.mocks[i].id === id) return R.mocks[i]; return null; };
  R.mock = function (m) {
    m.ids = []; R.mocks.push(m);
    var per = {};
    return {
      q: function (topicId, difficulty, stem, options, correctKey, steps, tip, extra) {
        extra = extra || {};
        var T = R.topicById(topicId), code = T ? R.subject(T.subject).code : "gen";
        per[code] = (per[code] || 0) + 1;
        var no = String(per[code]); if (no.length < 2) no = "0" + no;
        var x = {}; Object.keys(extra).forEach(function (k) { x[k] = extra[k]; });
        x.id = m.id + "-" + code + "-" + no; x.balIdx = m.ids.length; x.mock = m.id; x.steps = steps; x.tip = tip;
        x.source = { type: "ozgun", detail: m.title };
        var q = R.q(topicId, difficulty, stem, options, correctKey, extra.explanation || steps.join(" "), x);
        if (T) m.ids.push(q.id);
        return q;
      }
    };
  };
})();
