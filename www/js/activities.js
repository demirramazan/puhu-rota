/* Etkinlikler: 8. sınıf öğrencisine uygun, çalışmayı destekleyen kısa görevler.
   reading (Günün Paragrafı: okuma hızı + anlama), flashcards (Kavram Kartları, Leitner aralıklı tekrar),
   matching (Kavram Eşleştirme), trueFalse (Doğru mu, Yanlış mı?), ordering (Zaman Çizelgesi),
   fillBlank (Cümle Tamamlama), speedRace (Hız Turu: LGS temposunda soru). */
(function () {
  "use strict";
  var R = window.ROTA, A = window.App, h = A.h, fmt = A.fmt, V = A.views, ACT = A.act;
  var TYPES = {
    reading: { name: "Günün Paragrafı", ico: "📖", desc: "Oku, hızını ölç, anladığını test et" },
    flashcards: { name: "Kavram Kartları", ico: "🗂", desc: "Bilmediğin kartlar daha sık gelir" },
    matching: { name: "Kavram Eşleştirme", ico: "🔗", desc: "Kavramı açıklamasıyla eşleştir" },
    trueFalse: { name: "Doğru mu, Yanlış mı?", ico: "⚖", desc: "Hızlı bilgi kontrolü" },
    ordering: { name: "Zaman Çizelgesi", ico: "🧭", desc: "Olayları doğru sıraya diz" },
    fillBlank: { name: "Cümle Tamamlama", ico: "✍", desc: "Boşluğa doğru ifadeyi yerleştir" },
    speedRace: { name: "Hız Turu", ico: "⚡", desc: "LGS temposunda 8 soru" }
  };
  A.ACT_TYPES = TYPES;
  function colOf(g) { var t = g.topicId && R.topicById(g.topicId); return R.color(t ? t.subject : g.subject); }
  function best(g) { return A.prog().acts[g.id]; }
  A.actRow = function (g) {
    var T = TYPES[g.type], b = best(g);
    return '<button class="game-card" style="--c:' + colOf(g) + '" data-act="startAct" data-id="' + g.id + '"><span class="gi" aria-hidden="true">' + T.ico + '</span><span class="grow"><b>' + h(g.title) + "</b><small class=\"muted\" style=\"display:block\">" + T.name + (b ? " · en iyi %" + b.best : "") + (g.type === "flashcards" ? " · " + dueCount(g) + " kart tekrar bekliyor" : "") + '</small></span><span class="chev">›</span></button>';
  };

  V.acts = function () {
    var r = A.dailyReading(), html = "<main>" + A.header("Etkinlikler") + '<div class="wrap">' +
      '<button class="card list-btn" style="--c:var(--tr)" data-act="startAct" data-id="' + r.id + '"><span class="gi qi" aria-hidden="true">📖</span><span class="grow"><b>Günün paragrafı: ' + h(r.title) + '</b><small>Okuma hızını ölç, 3 soruyla anladığını kontrol et</small></span><span class="chev">›</span></button>';
    Object.keys(TYPES).forEach(function (k) {
      var gs = R.games.filter(function (g) { return g.type === k; }); if (!gs.length) return;
      html += A.sec(TYPES[k].ico + " " + TYPES[k].name + ' <span class="muted small">· ' + h(TYPES[k].desc) + "</span>") + '<div class="list">' + gs.map(A.actRow).join("") + "</div>";
    });
    return html + "</div></main>";
  };

  ACT.startAct = function (d) {
    var g = R.games.filter(function (x) { return x.id === d.id; })[0]; if (!g) return;
    var c = { name: "act", id: g.id, step: 0, score: 0, total: 0, t0: Date.now(), xp0: A.prog().xp };
    var p = g.payload;
    if (g.type === "reading") { c.phase = "intro"; c.qi = 0; c.answers = []; }
    if (g.type === "flashcards") { c.queue = dueCards(g); c.flip = false; c.known = 0; if (!c.queue.length) c.queue = p.cards.map(function (x, i) { return i; }); }
    if (g.type === "matching") { c.left = A.shuffle(p.pairs.map(function (x, i) { return i; })); c.right = A.shuffle(p.pairs.map(function (x, i) { return i; })); c.done = {}; c.sel = null; c.miss = 0; }
    if (g.type === "trueFalse") { c.order = A.shuffle(p.statements.map(function (x, i) { return i; })); c.ans = null; }
    if (g.type === "ordering") { c.cur = A.shuffle(p.items.map(function (x, i) { return i; })); c.checked = false; c.tries = 0; }
    if (g.type === "fillBlank") { c.ans = null; }
    if (g.type === "speedRace") {
      var qs = A.shuffle(R.questionsOfSubject(g.subject)).slice(0, p.count);
      c.ids = qs.map(function (q) { return q.id; }); c.sel = null; c.limit = p.count * p.secondsPerQuestion; c.end = Date.now() + c.limit * 1000; c.res = [];
    }
    A.go(c);
  };

  // ---------- Leitner kutuları: 1 → her gün, 2 → 3 günde bir, 3 → haftada bir ----------
  var BOX_DAYS = [0, 1, 3, 7];
  function cardState(g) { var pr = A.prog(); return pr.cards[g.id] || (pr.cards[g.id] = {}); }
  function dueCards(g) {
    var st = cardState(g), t = A.today();
    return g.payload.cards.map(function (x, i) { return i; }).filter(function (i) { var s = st[i]; return !s || s.due <= t; });
  }
  function dueCount(g) { return dueCards(g).length; }

  function finish(c, g, pct) {
    var pr = A.prog(), b = pr.acts[g.id] || { best: 0, plays: 0 };
    b.plays++; b.best = Math.max(b.best, pct); b.last = A.today(); pr.acts[g.id] = b;
    pr.gamesPlayed++;
    A.addXp(Math.round(g.xpReward * (0.4 + 0.6 * pct / 100)));
    A.markTask("act"); A.checkBadges(); A.save();
    c.fin = { pct: pct, xp: A.prog().xp - c.xp0 };
    if (pct >= 80) { A.sfx.win(); A.confetti(40); }
    A.render(true);
  }
  function finHtml(c, g, extra) {
    var P = A.P(), pct = c.fin.pct, mood = pct >= 80 ? "party" : pct >= 50 ? "happy" : "cheer";
    return '<div class="wrap center">' + Mascot.owl({ mood: mood, color: P.avatar.color, acc: P.avatar.acc, cls: "jump" }).replace('class="owl', 'style="width:110px;margin:6px auto" class="owl') +
      "<h2>" + (pct >= 80 ? "Harika iş!" : pct >= 50 ? "İyi gidiyorsun" : "Tekrar etmeye değer") + '</h2><div style="display:grid;place-items:center;margin:10px 0">' + A.ring(pct, 110, 11, pct >= 80 ? "var(--ok)" : "var(--accent)", "<b>%" + pct + "</b>", "Başarı yüzde " + pct) + "</div>" +
      (extra || "") + '<p class="pill" style="margin:8px auto">+' + c.fin.xp + " XP</p>" +
      '<div class="btns"><button class="btn ghost" data-act="startAct" data-id="' + g.id + '">Tekrar</button>' + (g.topicId ? '<button class="btn ghost" data-act="topic" data-id="' + g.topicId + '">Konuya git</button>' : "") + '</div><button class="btn block" style="margin-top:10px" data-act="back">Bitir</button></div>';
  }

  V.act = function (c) {
    var g = R.games.filter(function (x) { return x.id === c.id; })[0], T = TYPES[g.type], p = g.payload, col = colOf(g), body = "";
    var head = A.header(g.title, { tint: true, c: col });
    if (c.fin) return { noNav: true, html: '<main style="--c:' + col + '">' + head + finHtml(c, g, c.finExtra) + "</main>" };
    switch (g.type) {
      case "reading": body = reading(c, g); break;
      case "flashcards": body = flash(c, g); break;
      case "matching": body = matching(c, g); break;
      case "trueFalse": body = tf(c, g); break;
      case "ordering": body = ordering(c, g); break;
      case "fillBlank": body = fill(c, g); break;
      case "speedRace": body = speed(c, g); break;
    }
    return { noNav: true, html: '<main style="--c:' + col + '">' + head + '<div class="wrap"><p class="muted small" style="margin-bottom:10px">' + T.ico + " " + T.name + " · " + h(T.desc) + "</p>" + body + "</div></main>" };
  };
  A.leave.act = function (c) {
    if (c.fin || c.step === 0 && c.phase !== "read" && !(c.res && c.res.length)) return;
    A.confirm("Etkinlikten çıkmak istiyor musun?", "Çık", function () { c.fin = { pct: 0, xp: 0 }; A.back(); }, "Devam et");
    return false;
  };

  // ---------- Günün paragrafı ----------
  function words(s) { return s.trim().split(/\s+/).length; }
  function reading(c, g) {
    var p = g.payload;
    if (c.phase === "intro") return '<div class="card center"><h3>' + h(g.title) + '</h3><p class="muted" style="margin:8px 0 14px">' + words(p.text) + " kelimelik metni dikkatlice oku. \"Okudum\" dediğinde okuma hızını hesaplarım, sonra 3 soru gelecek. Metne geri dönemezsin; bu yüzden acele etme.</p>" +
      '<button class="btn block" data-act="rdStart">Okumaya başla</button></div>';
    if (c.phase === "read") return '<div class="card"><p class="reading" style="font-size:1.05rem;line-height:1.8">' + fmt(p.text) + '</p></div><div class="sticky-foot"><button class="btn block" data-act="rdDone">Okudum</button></div>';
    var q = p.questions[c.qi], a = c.answers[c.qi];
    return '<p class="pill" style="margin-bottom:10px">Okuma hızın: <b>' + c.wpm + "</b> kelime/dk</p>" +
      '<div class="qhead"><b>Soru ' + (c.qi + 1) + " / " + p.questions.length + "</b></div>" + A.qHtml({ stem: q.stem, options: q.options.map(function (t, i) { return { key: "ABCD"[i], text: t }; }), correctKey: q.correctKey }, a, a != null) +
      (a != null ? '<div class="fb ' + (a === q.correctKey ? "ok" : "bad") + '"><div class="grow"><b class="ttl ' + (a === q.correctKey ? "ok" : "bad") + '">' + (a === q.correctKey ? "Doğru!" : "Doğru cevap " + q.correctKey) + "</b>" + fmt(q.explanation) + '</div></div><div class="sticky-foot"><button class="btn block" data-act="rdNext">' + (c.qi + 1 < p.questions.length ? "Sonraki" : "Sonucu gör") + "</button></div>" : "");
  }
  ACT.rdStart = function () { var c = A.cur(); c.phase = "read"; c.rt0 = Date.now(); c.step = 1; A.render(true); };
  ACT.rdDone = function () {
    var c = A.cur(), g = R.games.filter(function (x) { return x.id === c.id; })[0], mins = Math.max(0.2, (Date.now() - c.rt0) / 60000);
    c.wpm = Math.round(words(g.payload.text) / mins); c.phase = "q"; A.render(true);
  };
  ACT.qPick = (function (orig) {
    return function (d) {
      var c = A.cur();
      if (c.name !== "act") return orig(d);
      var g = R.games.filter(function (x) { return x.id === c.id; })[0];
      if (g.type === "reading") { if (c.answers[c.qi] != null) return; c.answers[c.qi] = d.k; var ok = d.k === g.payload.questions[c.qi].correctKey; if (ok) { c.score++; A.sfx.ok(); } else A.sfx.bad(); A.render(); }
      else if (g.type === "speedRace") { c.sel = d.k; A.sfx.tap(); speedAnswer(c); }
    };
  })(ACT.qPick);
  ACT.rdNext = function () {
    var c = A.cur(), g = R.games.filter(function (x) { return x.id === c.id; })[0], n = g.payload.questions.length;
    if (c.qi + 1 < n) { c.qi++; A.render(true); return; }
    var pr = A.prog(); pr.reading.push({ date: A.today(), wpm: c.wpm, score: c.score, of: n }); if (pr.reading.length > 60) pr.reading.shift();
    var prev = pr.reading.slice(0, -1).map(function (r) { return r.wpm; }), avg = prev.length ? Math.round(prev.reduce(function (a, b) { return a + b; }, 0) / prev.length) : 0;
    c.finExtra = '<p><b>' + c.wpm + ' kelime/dk</b> okudun, ' + c.score + "/" + n + " soruyu doğru cevapladın.</p>" +
      '<p class="muted small" style="margin-top:4px">' + (avg ? "Önceki ortalaman " + avg + " kelime/dk. " : "") + "8. sınıf için hedef: anlayarak dakikada 150-200 kelime. Hızlı ama yanlış okumak yerine, anlayarak okumak her zaman daha değerli.</p>";
    finish(c, g, Math.round(c.score / n * 100));
  };

  // ---------- Kavram kartları ----------
  function flash(c, g) {
    var cards = g.payload.cards;
    if (c.step >= c.queue.length) {
      setTimeout(function () { if (A.cur() === c && !c.fin) finish(c, g, Math.round(c.known / Math.max(1, c.queue.length) * 100)); }, 0);
      return "";
    }
    var k = c.queue[c.step], cd = cards[k], st = cardState(g)[k];
    return '<div class="qhead"><span class="muted">Kart ' + (c.step + 1) + " / " + c.queue.length + '</span><span class="tag">Kutu ' + (st ? st.box : 1) + "</span></div>" +
      '<button class="flash ' + (c.flip ? "flip" : "") + '" data-act="fcFlip" aria-label="Kartı çevir"><span class="fc-front">' + fmt(cd.front) + '<small>Tanımını düşün, sonra kartı çevir</small></span>' + (c.flip ? '<span class="fc-back">' + fmt(cd.back) + "</span>" : "") + "</button>" +
      (c.flip ? '<div class="btns"><button class="btn ghost" data-act="fcAns" data-ok="0">Tekrar et</button><button class="btn" data-act="fcAns" data-ok="1">Biliyorum</button></div>' : '<button class="btn block" style="margin-top:16px" data-act="fcFlip">Kartı çevir</button>') +
      '<p class="src center">Bildiğin kartlar daha seyrek, bilmediklerin her gün karşına çıkar.</p>';
  }
  ACT.fcFlip = function () { var c = A.cur(); c.flip = !c.flip; A.sfx.tap(); A.render(); };
  ACT.fcAns = function (d) {
    var c = A.cur(), g = R.games.filter(function (x) { return x.id === c.id; })[0], st = cardState(g), k = c.queue[c.step], s = st[k] || { box: 1 };
    if (d.ok === "1") { s.box = Math.min(3, s.box + 1); c.known++; A.sfx.ok(); } else { s.box = 1; A.sfx.bad(); }
    s.due = A.addDays(A.today(), BOX_DAYS[s.box]); st[k] = s; A.save();
    c.step++; c.flip = false; A.render();
  };

  // ---------- Eşleştirme ----------
  function matching(c, g) {
    var P = g.payload.pairs;
    return '<p class="muted small" style="margin-bottom:10px">Soldan bir kart, sonra sağdan eşini seç.</p><div class="match">' +
      '<div class="list">' + c.left.map(function (i) { return '<button class="' + (c.done[i] ? "done" : c.sel === i ? "sel" : "") + '" data-act="mtL" data-i="' + i + '"' + (c.done[i] ? " disabled" : "") + ">" + h(P[i].left) + "</button>"; }).join("") + "</div>" +
      '<div class="list">' + c.right.map(function (i) { return '<button class="' + (c.done[i] ? "done" : c.bad === i ? "no shake" : "") + '" data-act="mtR" data-i="' + i + '"' + (c.done[i] ? " disabled" : "") + ">" + h(P[i].right) + "</button>"; }).join("") + "</div></div>" +
      '<p class="src center">Hata: ' + c.miss + "</p>";
  }
  ACT.mtL = function (d) { var c = A.cur(); c.sel = +d.i; c.bad = null; A.sfx.tap(); A.render(); };
  ACT.mtR = function (d) {
    var c = A.cur(), g = R.games.filter(function (x) { return x.id === c.id; })[0], i = +d.i;
    if (c.sel == null) { A.toast("Önce soldan bir kart seç"); return; }
    if (i === c.sel) { c.done[i] = true; c.sel = null; c.bad = null; A.sfx.ok(); c.step++; }
    else { c.miss++; c.bad = i; A.sfx.bad(); }
    A.render();
    var n = g.payload.pairs.length;
    if (Object.keys(c.done).length === n) finish(c, g, Math.round(n / (n + c.miss) * 100));
  };

  // ---------- Doğru mu, yanlış mı ----------
  function tf(c, g) {
    var S = g.payload.statements, i = c.order[c.step], s = S[i], answered = c.ans != null;
    var ok = answered && c.ans === s.isTrue;
    return '<div class="qhead"><span class="muted">' + (c.step + 1) + " / " + S.length + '</span><span class="muted">Doğru: ' + c.score + "</span></div>" +
      '<div class="card"><p class="stem">' + fmt(s.text) + "</p></div>" +
      '<div class="btns tf"><button class="btn ' + (answered ? (s.isTrue ? "okb" : c.ans === true ? "badb" : "ghost") : "ghost") + '" data-act="tfAns" data-v="1"' + (answered ? " disabled" : "") + '>✓ Doğru</button><button class="btn ' + (answered ? (!s.isTrue ? "okb" : c.ans === false ? "badb" : "ghost") : "ghost") + '" data-act="tfAns" data-v="0"' + (answered ? " disabled" : "") + ">✗ Yanlış</button></div>" +
      (answered ? '<div class="fb ' + (ok ? "ok" : "bad") + '"><div class="grow"><b class="ttl ' + (ok ? "ok" : "bad") + '">' + (ok ? "Doğru bildin!" : "Bu ifade " + (s.isTrue ? "doğru." : "yanlış.")) + "</b>" + fmt(s.explanation || "") + '</div></div><button class="btn block" style="margin-top:12px" data-act="tfNext">' + (c.step + 1 < S.length ? "Sonraki" : "Sonucu gör") + "</button>" : "");
  }
  ACT.tfAns = function (d) {
    var c = A.cur(), g = R.games.filter(function (x) { return x.id === c.id; })[0], s = g.payload.statements[c.order[c.step]];
    c.ans = d.v === "1"; if (c.ans === s.isTrue) { c.score++; A.sfx.ok(); } else A.sfx.bad(); A.render();
  };
  ACT.tfNext = function () {
    var c = A.cur(), g = R.games.filter(function (x) { return x.id === c.id; })[0], n = g.payload.statements.length;
    c.step++; c.ans = null;
    if (c.step >= n) finish(c, g, Math.round(c.score / n * 100)); else A.render(true);
  };

  // ---------- Zaman çizelgesi ----------
  function ordering(c, g) {
    var it = g.payload.items;
    return '<p class="muted small" style="margin-bottom:10px">Olayları en eskiden en yeniye doğru sırala. Okları kullanarak taşı.</p><ol class="order" aria-label="Sıralama listesi">' + c.cur.map(function (i, pos) {
      var st = c.checked ? (i === pos ? "ok" : "bad") : "";
      return '<li class="it ' + st + '"><span class="n">' + (pos + 1) + '</span><span class="grow">' + h(it[i]) + "</span>" +
        '<button class="mv" data-act="ordMv" data-p="' + pos + '" data-d="-1" aria-label="Yukarı taşı"' + (pos === 0 ? " disabled" : "") + '>↑</button><button class="mv" data-act="ordMv" data-p="' + pos + '" data-d="1" aria-label="Aşağı taşı"' + (pos === c.cur.length - 1 ? " disabled" : "") + ">↓</button></li>";
    }).join("") + "</ol>" + (c.checked ? '<p class="note" style="margin-top:12px">Kırmızı olanlar yanlış yerde. Düzeltip yeniden kontrol et.</p>' : "") +
      '<div class="sticky-foot"><button class="btn block" data-act="ordCheck">Kontrol et</button></div>';
  }
  ACT.ordMv = function (d) { var c = A.cur(), p = +d.p, q = p + +d.d, t = c.cur[p]; c.cur[p] = c.cur[q]; c.cur[q] = t; c.checked = false; c.step = 1; A.sfx.tap(); A.render(); };
  ACT.ordCheck = function () {
    var c = A.cur(), g = R.games.filter(function (x) { return x.id === c.id; })[0], right = c.cur.filter(function (i, p) { return i === p; }).length, n = c.cur.length;
    c.tries++; c.step = 1;
    if (right === n) { A.sfx.ok(); finish(c, g, Math.max(40, 100 - (c.tries - 1) * 20)); return; }
    c.checked = true; A.sfx.bad(); A.render();
  };

  // ---------- Cümle tamamlama ----------
  function fill(c, g) {
    var S = g.payload.sentences, s = S[c.step], b = s.blanks[0], answered = c.ans != null, ok = c.ans === b.answer;
    var txt = h(s.text).replace("___", '<span class="blank">' + (answered ? h(c.ans) : "&nbsp;") + "</span>");
    return '<div class="qhead"><span class="muted">' + (c.step + 1) + " / " + S.length + '</span><span class="muted">Doğru: ' + c.score + '</span></div><div class="card"><p class="stem">' + txt + '</p></div><div class="chips" style="margin-top:14px;justify-content:center">' +
      A.shuffle(b.options).map(function (o) { return '<button class="chip ' + (answered && o === b.answer ? "on" : "") + '" style="--c:var(--ok);font-size:1rem;padding:10px 18px" data-act="fbAns" data-v="' + h(o) + '"' + (answered ? " disabled" : "") + ">" + h(o) + "</button>"; }).join("") + "</div>" +
      (answered ? '<div class="fb ' + (ok ? "ok" : "bad") + '"><div class="grow"><b class="ttl ' + (ok ? "ok" : "bad") + '">' + (ok ? "Doğru!" : "Doğrusu: " + h(b.answer)) + '</b></div></div><button class="btn block" style="margin-top:12px" data-act="fbNext">' + (c.step + 1 < S.length ? "Sonraki" : "Sonucu gör") + "</button>" : "");
  }
  ACT.fbAns = function (d) { var c = A.cur(), g = R.games.filter(function (x) { return x.id === c.id; })[0]; c.ans = d.v; if (d.v === g.payload.sentences[c.step].blanks[0].answer) { c.score++; A.sfx.ok(); } else A.sfx.bad(); A.render(); };
  ACT.fbNext = function () {
    var c = A.cur(), g = R.games.filter(function (x) { return x.id === c.id; })[0], n = g.payload.sentences.length;
    c.step++; c.ans = null; if (c.step >= n) finish(c, g, Math.round(c.score / n * 100)); else A.render(true);
  };

  // ---------- Hız turu ----------
  var st = null;
  function speed(c, g) {
    var q = R.questionById(c.ids[c.step]), left = Math.max(0, (c.end - Date.now()) / 1000);
    return '<div class="qhead"><span class="muted">' + (c.step + 1) + " / " + c.ids.length + '</span><span class="pill timer" id="sp-t">' + A.mmss(left) + '</span></div><div class="timebar" aria-hidden="true"><i id="sp-bar" style="width:' + (left / c.limit * 100) + '%"></i></div>' +
      '<div style="margin-top:14px">' + A.qHtml(q, null, false) + "</div>" + '<button class="link block center" style="width:100%;margin-top:8px" data-act="spSkip">Boş bırak, geç</button>';
  }
  A.after.act = function (c) {
    clearInterval(st);
    if (c.name !== "act" || c.fin || !c.ids) return;
    st = setInterval(function () {
      if (A.cur() !== c || c.fin) { clearInterval(st); return; }
      var left = (c.end - Date.now()) / 1000, el = document.getElementById("sp-t"), bar = document.getElementById("sp-bar");
      if (left <= 0) { clearInterval(st); speedEnd(c); return; }
      if (el) el.textContent = A.mmss(left); if (bar) bar.style.width = (left / c.limit * 100) + "%";
    }, 1000);
  };
  function speedAnswer(c, skip) {
    var q = R.questionById(c.ids[c.step]), ok = !skip && c.sel === q.correctKey;
    c.res.push({ id: q.id, ok: ok, sel: skip ? null : c.sel });
    if (!skip) A.recordAnswer(q, ok, { mode: "game" });
    if (ok) A.sfx.ok(); else A.sfx.bad();
    c.step++; c.sel = null;
    if (c.step >= c.ids.length) speedEnd(c); else A.render(true);
  }
  ACT.spSkip = function () { speedAnswer(A.cur(), true); };
  function speedEnd(c) {
    clearInterval(st);
    var g = R.games.filter(function (x) { return x.id === c.id; })[0], ok = c.res.filter(function (r) { return r.ok; }).length, used = Math.round((Date.now() - c.t0) / 1000);
    var per = c.res.length ? Math.round(used / c.res.length) : 0, pace = g.payload.secondsPerQuestion;
    c.finExtra = "<p><b>" + ok + "/" + c.ids.length + "</b> doğru · soru başına <b>" + per + " sn</b></p><p class=\"muted small\">LGS temposu bu derste soru başına yaklaşık " + pace + " saniye. " + (per <= pace ? "Tempon iyi!" : "Biraz daha hızlanmak için Hız Turu'nu düzenli tekrarla.") + "</p>" +
      (c.res.length ? '<button class="btn ghost block" style="margin-top:8px" data-act="spReview">Cevapları incele</button>' : "");
    finish(c, g, Math.round(ok / c.ids.length * 100));
  }
  ACT.spReview = function () { var c = A.cur(), g = R.games.filter(function (x) { return x.id === c.id; })[0]; A.go({ name: "review", title: g.title, res: c.res }); };
})();
