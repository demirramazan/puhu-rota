/* Alıştırma testleri: konu testi, ders karışık, günün testi (kişiye özel), yanlış defteri.
   Akış: şıkkı seç → "Kontrol et" → anında geri bildirim + açıklama → sonraki. Sonda özet ve kazanılan XP. */
(function () {
  "use strict";
  var R = window.ROTA, A = window.App, h = A.h, fmt = A.fmt, V = A.views, ACT = A.act;

  /** Ağırlıklı, tekrarsız seçim: eksik konular ve öğrencinin zorlandığı dersler öne çıkar. */
  function weightedPick(pool, n, weight) {
    var items = pool.map(function (q) { return { q: q, k: Math.pow(Math.random(), 1 / Math.max(0.01, weight(q))) }; });
    items.sort(function (a, b) { return b.k - a.k; });
    return items.slice(0, n).map(function (x) { return x.q; });
  }
  function subjOf(q) { var t = R.topicById(q.topicId); return t ? t.subject : ""; }

  /** Günlük hedef 100-300 soru olabilir; tek seferde en fazla 20 soruluk setler hâlinde çözülür. */
  var SET_MAX = 20;
  A.dailySetSize = function () { var g = A.dailyGoal(); return g.done ? SET_MAX : Math.min(SET_MAX, Math.max(5, g.left)); };
  A.startQuiz = function (o) {
    var P = A.P(), pr = A.prog(), ids = [], title = o.title || "Test", col = "var(--brand)";
    if (o.mode === "daily") {
      var weakSet = {}; A.weakTopics(4).forEach(function (w) { weakSet[w.t.id] = 1; });
      var seen = pr.topicProgress, today = {}, n = A.dailySetSize();
      (pr.daily.seen || []).forEach(function (id) { today[id] = 1; });
      // Bugün çözülmemiş sorular öne; matematikte üreteç havuzu genişletir
      var pool = R.bankQuestions();
      R.generatorTopics.forEach(function (tid) { pool = pool.concat(R.generate(tid, 3)); });
      ids = weightedPick(pool, n, function (q) {
        var m = A.mastery(q.topicId).m, w = [1.4, 3, 1.6, 0.5][m];
        if (weakSet[q.topicId]) w += 2;
        if (P.weakSubjects.indexOf(subjOf(q)) >= 0) w += 1;
        if (pr.wrongNotebook.indexOf(q.id) >= 0) w += 1;
        if (!seen[q.topicId]) w += 0.5;
        if (today[q.id]) w *= 0.03;
        if (/^gen-/.test(q.id)) w *= 0.6;
        return w;
      }).map(function (q) { return q.id; });
      var g = A.dailyGoal();
      title = g.done ? "Ek set" : "Günün testi · " + (g.answered + 1) + "–" + Math.min(g.goal, g.answered + ids.length) + ". soru";
    } else if (o.mode === "wrong") {
      ids = o.ids || pr.wrongNotebook.filter(function (id) { var q = R.questionById(id); return q && (!o.subject || subjOf(q) === o.subject); });
      ids = A.shuffle(ids).slice(0, 20); title = "Yanlışları tekrar";
    } else if (o.topicId) {
      var t = R.topicById(o.topicId); title = t.title; col = R.color(t.subject);
      var qs = o.generated ? [] : A.shuffle(R.questionsOf(o.topicId).filter(function (q) { return !o.hard || q.difficulty >= 2; }));
      if (o.hard) qs.sort(function (a, b) { return b.difficulty - a.difficulty; });
      qs = qs.slice(0, o.count || 10);
      if (qs.length < (o.count || 10) && R.canGenerate(o.topicId)) qs = qs.concat(R.generate(o.topicId, (o.count || 10) - qs.length));
      ids = qs.map(function (q) { return q.id; });
      if (o.generated) title += " · üretilmiş";
      if (o.hard) title += " · zor sorular";
    } else if (o.subject) {
      col = R.color(o.subject);
      ids = A.shuffle(R.questionsOfSubject(o.subject)).slice(0, o.count || 10).map(function (q) { return q.id; });
    } else {
      ids = A.shuffle(R.bankQuestions()).slice(0, o.count || 10).map(function (q) { return q.id; });
    }
    if (!ids.length) { A.toast(o.mode === "wrong" ? "Yanlış defterin boş" : "Bu bölümde henüz soru yok"); return; }
    A.go({ name: "quiz", mode: o.mode || "practice", title: title, ids: ids, i: 0, sel: null, checked: false, res: [], col: col, xp0: pr.xp, t0: Date.now() });
  };

  function qHtml(q, sel, checked, c) {
    var passage = q.passage ? '<span class="para">' + fmt(q.passage) + "</span>" : "";
    return '<div class="stem">' + passage + fmt(q.stem) + '</div><div class="opts" role="radiogroup" aria-label="Seçenekler">' + q.options.map(function (o) {
      var cls = "", mk = "";
      if (checked) {
        if (o.key === q.correctKey) { cls = "ok"; mk = "✓"; }
        else if (o.key === sel) { cls = "bad"; mk = "✗"; }
        else cls = "dim";
      } else if (o.key === sel) cls = "sel";
      return '<button class="opt ' + cls + '" role="radio" aria-checked="' + (o.key === sel) + '" data-act="qPick" data-k="' + o.key + '"' + (checked ? " disabled" : "") + '><span class="k">' + o.key + '</span><span class="t">' + fmt(o.text) + '</span><span class="mk" aria-hidden="true">' + mk + "</span>" +
        (checked && cls === "ok" ? '<span class="sr">doğru cevap</span>' : "") + (checked && cls === "bad" ? '<span class="sr">senin cevabın, yanlış</span>' : "") + "</button>";
    }).join("") + "</div>";
  }
  A.qHtml = qHtml;

  var PRAISE = ["Harika!", "Doğru!", "Çok iyi!", "Tam isabet!", "Süpersin!"];
  var COMFORT = ["Olsun, şimdi öğrendin.", "Yanlış defterine ekledim; sonra birlikte tekrar ederiz.", "Bu soru tuzaklıydı, açıklamaya bir bak.", "Hata yapmak öğrenmenin parçası."];

  V.quiz = function (c) {
    if (c.done) return summary(c);
    var q = R.questionById(c.ids[c.i]);
    if (!q) { c.i++; if (c.i >= c.ids.length) { c.done = true; return summary(c); } return V.quiz(c); }
    var t = R.topicById(q.topicId), S = t && R.subject(t.subject), col = t ? R.color(t.subject) : c.col;
    var last = c.res[c.res.length - 1], ok = c.checked && last && last.ok;
    var fb = "";
    if (c.checked) {
      var P = A.P();
      fb = '<div class="fb ' + (ok ? "ok" : "bad") + ' rise" role="status">' + Mascot.owl({ mood: ok ? "happy" : "cheer", color: P.avatar.color, acc: P.avatar.acc, cls: ok ? "jump" : "" }) +
        '<div class="grow"><b class="ttl ' + (ok ? "ok" : "bad") + '">' + (ok ? A.rnd(PRAISE) + " +10 XP" : (c.sel ? "Doğru cevap " + q.correctKey + ". " : "") + A.rnd(COMFORT)) + "</b>" + fmt(q.explanation || "") +
        (q.source && q.source.type === "uretec" ? '<p class="src">Bu soru otomatik üretildi.</p>' : "") + "</div></div>";
      // Konunun 8. sınıf anlatım videosu (yanlışta ayrıca soru çözümü videosu)
      var vl = (t && R.videos && R.videos.byTopic[t.id]) || [];
      var vA = vl.filter(function (v) { return v.k !== "soru"; })[0], vS = vl.filter(function (v) { return v.k === "soru"; })[0];
      if (vA) fb += '<div class="qvid rise"><p class="qvid-h">▶ Videolu anlatım · 8. sınıf</p>' + A.videoCard(vA, col) + (!ok && vS ? A.videoCard(vS, col) : "") + "</div>";
      if (!ok && t && A.lesson) fb += '<button class="lv-cta rise" style="margin-top:10px" data-act="lesson" data-id="' + t.id + '">' + Mascot.owl({ mood: "cheer", color: A.P().avatar.color }) + '<span><b>🎬 Puhu bu konuyu anlatsın</b><small>Kara tahtada adım adım anlatım ve benzer bir soru</small></span><i>▶</i></button>';
    }
    var pct = Math.round((c.i + (c.checked ? 1 : 0)) / c.ids.length * 100);
    return { noNav: true, html: '<main class="qz" style="--c:' + col + '">' + A.header(c.title, { right: '<button class="icon-btn" data-act="qSpeak" aria-label="Soruyu sesli oku">' + A.icon("speaker") + "</button>" }) +
      '<div class="pbar" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Test ilerlemesi"><i style="width:' + pct + '%"></i></div>' +
      '<div class="wrap"><div class="qhead"><span class="row" style="gap:6px">' + (S ? '<span class="tag c">' + h(S.short) + "</span>" : "") + '<span class="diff">' + ["", "Kolay", "Orta", "Zor"][q.difficulty || 2] + '</span></span><b class="muted">' + (c.i + 1) + " / " + c.ids.length + "</b></div>" +
      qHtml(q, c.sel, c.checked, c) + fb +
      '<div class="sticky-foot">' + (c.checked ? '<button class="btn block" data-act="qNext">' + (c.i + 1 < c.ids.length ? "Sonraki soru" : "Sonucu gör") + "</button>"
        : '<button class="btn block" data-act="qCheck"' + (c.sel ? "" : " disabled") + ">Kontrol et</button>" + '<button class="link block center" style="width:100%;margin-top:4px" data-act="qSkip">Boş bırak</button>') + "</div></div></main>" };
  };
  A.after.quiz = function (c) { c.qStart = c.qStart || Date.now(); };

  ACT.qPick = function (d) { var c = A.cur(); if (c.checked) return; c.sel = d.k; A.sfx.tap(); A.render(); };
  function check(c, skipped) {
    var q = R.questionById(c.ids[c.i]), ok = !skipped && c.sel === q.correctKey;
    c.checked = true; if (skipped) c.sel = null;
    c.res.push({ id: q.id, ok: ok, sel: c.sel, sec: Math.round((Date.now() - (c.qStart || Date.now())) / 1000) });
    A.recordAnswer(q, ok, { mode: c.mode });
    if (ok) A.sfx.ok(); else A.sfx.bad();
    A.render();
    var fb = document.querySelector(".fb"); if (fb && fb.scrollIntoView) fb.scrollIntoView({ behavior: A.reduced() ? "auto" : "smooth", block: "nearest" });
  }
  ACT.qCheck = function () { var c = A.cur(); if (!c.sel || c.checked) return; check(c, false); };
  ACT.qSkip = function () { var c = A.cur(); if (c.checked) return; check(c, true); };
  ACT.qNext = function () {
    var c = A.cur(); c.i++; c.sel = null; c.checked = false; c.qStart = Date.now();
    if (c.i >= c.ids.length) finish(c);
    A.render(true);
  };
  ACT.qSpeak = function () {
    var c = A.cur(), q = R.questionById(c.ids[c.i]); if (!q) return;
    var txt = (q.passage ? q.passage + ". " : "") + q.stem + ". " + q.options.map(function (o) { return o.key + ") " + o.text; }).join(". ");
    if (subjOf(q) === "ingilizce") A.speakEn(txt); else A.speak(txt);
  };
  function finish(c) {
    c.done = true;
    var P = A.P(), n = c.res.filter(function (r) { return r.ok; }).length;
    if (n === c.res.length && c.res.length >= 5) A.addXp(20); // kusursuz test bonusu
    A.checkBadges(); A.save();
    if (n / c.res.length >= 0.8) { A.sfx.win(); A.confetti(50); }
  }
  A.leave.quiz = function (c) {
    if (c.done || (c.i === 0 && !c.checked)) return;
    A.confirm("Testten çıkmak istiyor musun? Şimdiye kadar cevapladıkların kaydedildi.", "Çık", function () { c.done = true; A.back(); }, "Devam et");
    return false;
  };

  function summary(c) {
    var P = A.P(), n = c.res.length, ok = c.res.filter(function (r) { return r.ok; }).length, pct = n ? Math.round(ok / n * 100) : 0;
    var xp = A.prog().xp - c.xp0, mood = pct >= 80 ? "party" : pct >= 50 ? "happy" : "cheer";
    var msg = pct === 100 ? "Kusursuz! Bu konuda gerçekten güçlüsün." : pct >= 80 ? "Çok iyi gidiyorsun. Böyle devam!" : pct >= 50 ? "Fena değil. Yanlışlarının açıklamalarına göz at, bir sonrakinde daha iyi olacak." : "Bu konu biraz daha çalışma istiyor. Konu anlatımına dönüp sonra tekrar dene.";
    var wrong = c.res.filter(function (r) { return !r.ok; });
    var topics = {}; wrong.forEach(function (r) { var q = R.questionById(r.id); if (q) topics[q.topicId] = (topics[q.topicId] || 0) + 1; });
    var redo = wrong.filter(function (r) { return !/^gen-/.test(r.id); }).length;
    return { noNav: true, html: "<main>" + A.header(c.title, { noBack: true }) + '<div class="wrap center">' +
      Mascot.owl({ mood: mood, color: P.avatar.color, acc: P.avatar.acc, cls: "jump" }).replace('class="owl', 'style="width:120px;margin:4px auto 0" class="owl') +
      '<div style="display:grid;place-items:center;margin:6px 0">' + A.ring(pct, 130, 12, pct >= 80 ? "var(--ok)" : pct >= 50 ? "var(--accent)" : "var(--bad)", "<b>" + ok + "/" + n + "</b><small>doğru</small>", n + " sorudan " + ok + " doğru") + "</div>" +
      '<p style="font-weight:700">' + msg + '</p><div class="pills" style="justify-content:center;display:flex;gap:6px;margin-top:10px"><span class="pill">+' + xp + ' XP</span><span class="pill">🔥 ' + A.prog().streakDays + " gün seri</span></div>" +
      (Object.keys(topics).length ? A.sec("Tekrar etmen gereken konular") + '<div class="list" style="text-align:left">' + Object.keys(topics).map(function (id) { var t = R.topicById(id); return '<button class="topic" style="--c:' + R.color(t.subject) + '" data-act="topic" data-id="' + id + '">' + A.subjIco(t.subject) + '<span class="grow"><b>' + h(t.title) + "</b><small>" + topics[id] + ' yanlış/boş</small></span><span class="chev">›</span></button>'; }).join("") + "</div>" : "") +
      '<div class="btns">' + (n ? '<button class="btn ghost" data-act="qReview">Cevapları incele</button>' : "") + (redo ? '<button class="btn ghost" data-act="qRedo">Yanlışları tekrar çöz</button>' : "") + "</div>" +
      (c.mode === "daily" ? dailyNext() : "") + '<button class="btn block' + (c.mode === "daily" ? " ghost" : "") + '" style="margin-top:10px" data-act="qDone">Bitir</button></div></main>' };
  }
  function dailyNext() {
    var g = A.dailyGoal();
    return '<div class="card" style="margin-top:14px;text-align:left"><b>Günlük hedef: ' + Math.min(g.answered, g.goal) + " / " + g.goal + ' soru</b><span class="tbar"><i style="width:' + g.pct + '%"></i></span>' +
      '<p class="muted small" style="margin:6px 0 10px">' + (g.done ? "Bugünün hedefini tamamladın. Devam etmek istersen ek set çözebilirsin." : g.left + " soru kaldı. Kısa bir mola iyi gelir.") + "</p>" +
      '<button class="btn block" data-act="qNextSet">' + (g.done ? "Ek set çöz" : "Sıradaki set (" + A.dailySetSize() + " soru)") + "</button></div>";
  }
  ACT.qNextSet = function () { A.stack().pop(); A.startQuiz({ mode: "daily" }); };
  ACT.qDone = function () { A.back(); };
  ACT.qRedo = function () {
    var c = A.cur(), ids = c.res.filter(function (r) { return !r.ok && !/^gen-/.test(r.id); }).map(function (r) { return r.id; });
    A.stack().pop(); A.startQuiz({ mode: "wrong", ids: ids });
  };
  ACT.qReview = function () { var c = A.cur(); A.go({ name: "review", title: c.title, res: c.res }); };

  /** Cevap inceleme: her soru, öğrencinin cevabı, doğru cevap ve açıklama. Deneme sonucunda da kullanılır. */
  V.review = function (c) {
    var f = c.filter || "all";
    var list = c.res.filter(function (r) { return f === "all" || (f === "wrong" && !r.ok); });
    return { noNav: !!c.exam, html: "<main>" + A.header("İnceleme · " + c.title) + '<div class="wrap"><div class="seg" style="margin-bottom:12px"><button class="' + (f === "all" ? "on" : "") + '" data-act="rvF" data-f="all">Tümü (' + c.res.length + ')</button><button class="' + (f === "wrong" ? "on" : "") + '" data-act="rvF" data-f="wrong">Yanlış ve boş (' + c.res.filter(function (r) { return !r.ok; }).length + ")</button></div>" +
      list.map(function (r, i) {
        var q = R.questionById(r.id); if (!q) return "";
        var t = R.topicById(q.topicId);
        return '<div class="card rv" style="--c:' + R.color(t.subject) + '"><div class="qhead"><span class="tag c">' + h(R.subject(t.subject).short) + " · " + h(t.title) + "</span><b class=\"" + (r.ok ? "okc" : "badc") + "\">" + (r.ok ? "✓ Doğru" : r.sel ? "✗ Yanlış" : "○ Boş") + "</b></div>" +
          A.qHtml(q, r.sel, true) + '<div class="fb ' + (r.ok ? "ok" : "bad") + '"><div class="grow"><b>Açıklama</b>' + fmt(q.explanation || "") + "</div></div>" +
          '<div class="btns rv-vid"><button class="btn ghost sm" data-act="solveQ" data-id="' + h(q.id) + '" data-sel="' + h(r.sel || "") + '">' + (q.mock && A.plus && !A.plus.has() ? "🔒" : "🎬") + " Video çözüm</button></div></div>";
      }).join("") + "</div></main>" };
  };
  ACT.rvF = function (d) { A.cur().filter = d.f; A.render(true); };
})();
