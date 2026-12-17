/* Challenge: öğrencinin kendini zorladığı kısa modlar. Sorular her seferinde değişir ve kolaydan zora ilerler.
   - Günün Challenge'ı: her gün tarihe göre seçilen 10 soru (3 kolay → 4 orta → 3 zor), puan = doğruluk + zorluk + hız.
     Meydan okuma kodu (ör. 261217-1240-K) arkadaşa gönderilir; arkadaş aynı günün setini çözüp puanını karşılaştırır.
   - Zaman saldırısı: 90 sn; doğru +5 sn, yanlış −10 sn. Doğru sayısı arttıkça sorular zorlaşır.
   - 3 can: üç yanlışta biter. Doğru sayısı arttıkça sorular zorlaşır.
   - Hayalet yarışı: daha önceki bir Günün Challenge'ını yeniden çöz, geçmiş hâlinle yarış.
   - Boss: zayıf bir konudan kolaydan zora 10 soru; 8 ve üstü doğru konuyu "fetheder" (Rotam haritasında 🏆).
   Kaybetmek XP götürmez; seri bir günlük boşlukta haftada bir kez korunur (seri dondurma). */
(function () {
  "use strict";
  var R = window.ROTA, A = window.App, h = A.h, V = A.views, ACT = A.act;
  var timer = null;

  function ch() {
    var pr = A.prog();
    return pr.ch || (pr.ch = { days: {}, best: { time: 0, survival: 0 }, streak: 0, lastDay: "", freezeWeek: "", recent: [], conq: {}, boss: {} });
  }
  // ---------- tohumlu rastgelelik (aynı gün → aynı set) ----------
  function hash(s) { var x = 2166136261; for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); } return x >>> 0; }
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function seededShuffle(arr, rnd) { arr = arr.slice(); for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; } return arr; }
  function subj(q) { var t = R.topicById(q.topicId); return t ? t.subject : ""; }
  function len(q) { return (q.stem + (q.passage || "")).length; }
  function bank(maxLen) { return R.bankQuestions().filter(function (q) { return len(q) <= maxLen; }).sort(function (a, b) { return a.id < b.id ? -1 : 1; }); }

  /** Günün seti: 3 kolay, 4 orta, 3 zor; her dersten en çok 3 soru; kolaydan zora sıralı. */
  var DAILY_PLAN = [1, 1, 1, 2, 2, 2, 2, 3, 3, 3];
  function dailySet(date) {
    var rnd = rng(hash("puhu-rota-challenge-" + date)), all = bank(700), per = {}, out = [];
    [1, 2, 3].forEach(function (d) {
      var need = DAILY_PLAN.filter(function (x) { return x === d; }).length;
      seededShuffle(all.filter(function (q) { return q.difficulty === d; }), rnd).forEach(function (q) {
        if (need <= 0 || (per[subj(q)] || 0) >= 3) return;
        per[subj(q)] = (per[subj(q)] || 0) + 1; out.push(q.id); need--;
      });
    });
    return out;
  }
  // ---------- meydan okuma kodu: YYAAGG-PUAN-AD-K (ör. 261217-1790-AYŞE-K) ----------
  // AD: öğrencinin uygulamadaki adı (boşluksuz, en çok 12 harf). K: kontrol harfi, yanlış yazılmış kodu yakalar.
  // Eski biçim YYAAGG-PUAN-K de okunur (ad "Arkadaş" olur). Sunucu yok: kodlar WhatsApp vb. ile elden ele dolaşır.
  var CK = "ABCDEFGHJKLMNPRSTUVYZ", NM = "A-Za-z0-9ÇĞİÖŞÜçğıöşü";
  function upTr(x) { return String(x || "").toLocaleUpperCase("tr-TR"); }
  function codeName(n) { return upTr(n).replace(new RegExp("[^" + NM + "]", "g"), "").slice(0, 12); }
  function myName() { var P = A.P(); return codeName(P && P.name) || "BEN"; }
  function makeCode(date, score, name) {
    var b = date.replace(/-/g, "").slice(2) + "-" + score + (name ? "-" + codeName(name) : "");
    return b + "-" + CK[hash(b) % CK.length];
  }
  var CODE_RE = new RegExp("(\\d{6})-(\\d{1,5})-(?:([" + NM + "]{1,12})-)?([A-Za-z])(?![" + NM + "])", "g");
  function toCode(m) {
    var name = m[3] ? upTr(m[3]) : "", b = m[1] + "-" + m[2] + (name ? "-" + name : "");
    if (CK[hash(b) % CK.length] !== m[4].toUpperCase()) return null;
    var date = "20" + m[1].slice(0, 2) + "-" + m[1].slice(2, 4) + "-" + m[1].slice(4, 6);
    if (date > A.today() || +m[1].slice(2, 4) > 12) return null;
    return { date: date, score: +m[2], name: name || "ARKADAŞ", code: b + "-" + m[4].toUpperCase() };
  }
  /** Tek kod okur (geçersizse null). */
  function readCode(s) { CODE_RE.lastIndex = 0; var m = CODE_RE.exec(String(s || "")); return m ? toCode(m) : null; }
  /** Yapıştırılan metindeki (ör. WhatsApp grubundan kopyalanan) bütün geçerli kodlar. */
  function readCodes(s) {
    var out = [], m; CODE_RE.lastIndex = 0;
    while ((m = CODE_RE.exec(String(s || "")))) { var x = toCode(m); if (x) out.push(x); }
    return out;
  }
  function nameTitle(n) { return n ? n.charAt(0) + n.slice(1).toLocaleLowerCase("tr-TR") : ""; }

  // ---------- sıralama (cihazda): board[tarih][AD] = {score, at} ----------
  function board() { var c = ch(); return c.board || (c.board = {}); }
  function addToBoard(x) {
    if (x.name === myName()) return "self";
    var b = board(), d = b[x.date] || (b[x.date] = {}), old = d[x.name];
    if (old && old.score >= x.score) return "same";
    d[x.name] = { score: x.score, at: A.today() };
    // 35 günden eski sıralamaları temizle
    var lim = A.addDays(A.today(), -35); Object.keys(b).forEach(function (k) { if (k < lim) delete b[k]; });
    return old ? "up" : "new";
  }
  /** rows: [{name, score, me, days}] büyükten küçüğe. period: "day" (bugün) | "week" (bu hafta toplam) */
  function ranking(period) {
    var c = ch(), b = board(), t = A.today(), me = myName(), rows = {};
    var dates = period === "week" ? (function () { var out = [], d = A.weekStart(t); while (d <= t) { out.push(d); d = A.addDays(d, 1); } return out; })() : [t];
    dates.forEach(function (d) {
      Object.keys(b[d] || {}).forEach(function (n) { var x = rows[n] || (rows[n] = { name: n, score: 0, days: 0 }); x.score += b[d][n].score; x.days++; });
      var mine = c.days[d]; if (mine) { var y = rows[me] || (rows[me] = { name: me, score: 0, days: 0, me: true }); y.me = true; y.score += mine.score; y.days++; }
    });
    return Object.keys(rows).map(function (k) { return rows[k]; }).sort(function (a, b) { return b.score - a.score || (a.me ? -1 : 1); });
  }
  function shareText(date, d) {
    var code = makeCode(date, d.score, myName());
    return "🦉 Puhu Rota · Günün Challenge'ı (" + fmtD(date) + ")\n" + nameTitle(myName()) + ": " + d.score + " puan · " + d.correct + "/10 doğru · " + A.mmss(d.sec) +
      "\nBenimle yarış! Kodum: " + code + "\n(Puhu Rota › Challenge › Arkadaşlarının kodları alanına yapıştır)";
  }
  function share(text) {
    try { if (window.Android && Android.shareText) { Android.shareText(text); return; } } catch (e) { }
    if (navigator.share) { navigator.share({ text: text }).catch(function () { }); return; }
    try { navigator.clipboard.writeText(text).then(function () { A.toast("Mesaj kopyalandı; istediğin uygulamaya yapıştır"); }); } catch (e) { A.toast(text); }
  }
  // ---------- puan ----------
  var BASE = [0, 100, 150, 200];
  function pointsFor(q, ok, sec) { return ok ? BASE[q.difficulty || 2] + Math.max(0, 40 - Math.round(sec)) * 2 : 0; }
  /** Hız ve hayatta kalma modlarında sıradaki soru: doğru sayısına göre zorluk artar, aynı oyunda ve son oyunlarda çıkan sorular gelmez. */
  function nextFor(c) {
    var lvl = Math.min(3, 1 + Math.floor(c.correct / (c.mode === "time" ? 4 : 5))), recent = {}, used = {};
    ch().recent.forEach(function (id) { recent[id] = 1; }); c.ids.forEach(function (id) { used[id] = 1; });
    var pool = bank(360).filter(function (q) { return q.difficulty === lvl && !used[q.id]; });
    var fresh = pool.filter(function (q) { return !recent[q.id]; });
    var pick = A.rnd(fresh.length ? fresh : pool.length ? pool : bank(360).filter(function (q) { return !used[q.id]; }));
    return pick ? pick.id : null;
  }
  function remember(ids) { var r = ch().recent; ids.forEach(function (id) { if (r.indexOf(id) < 0) r.push(id); }); while (r.length > 250) r.shift(); }

  // ---------- Challenge merkezi ----------
  function fmtD(d) { return d ? d.split("-").reverse().slice(0, 2).join(".") : ""; }
  function bossCandidates() {
    var c = ch(), out = [];
    A.weakTopics(6).forEach(function (w) { if (!c.conq[w.t.id] && R.questionsOf(w.t.id).length >= 8) out.push(w.t); });
    if (out.length < 3) R.topics.filter(function (t) { return t.status === "published" && !c.conq[t.id] && out.indexOf(t) < 0 && R.questionsOf(t.id).length >= 8; })
      .sort(function (a, b) { return A.mastery(a.id).rate - A.mastery(b.id).rate; }).forEach(function (t) { if (out.length < 3) out.push(t); });
    return out.slice(0, 3);
  }
  V.challenge = function () {
    var c = ch(), today = A.today(), d = c.days[today], past = Object.keys(c.days).filter(function (k) { return k !== today && c.days[k].ids; }).sort().reverse().slice(0, 5);
    var streakTxt = c.streak && (c.lastDay === today || c.lastDay === A.addDays(today, -1)) ? c.streak : 0;
    var html = "<main>" + A.header("Challenge") + '<div class="wrap">' +
      '<div class="note info"><div><b>Kendinle yarış!</b> Sorular her seferinde değişir ve kolaydan zora ilerler. Kaybetmek XP götürmez; her denemede biraz daha ileri git.</div></div>' +
      A.sec("⚡ Günün Challenge'ı", '<span class="muted small">🔥 ' + streakTxt + " gün seri</span>") + '<div class="card ch-day">';
    if (d) {
      var myCode = makeCode(today, d.score, myName());
      html += '<div class="row"><div class="grow"><b>✓ Bugün çözüldü</b><small class="muted" style="display:block">' + d.correct + "/10 doğru · " + A.mmss(d.sec) + "</small></div><b class=\"ch-score\">" + d.score + "</b></div>" +
        '<p class="muted small" style="margin-top:10px">Senin kodun. Arkadaşlarına gönder; kodu yapıştırınca sıralamada puanını görürler, aynı soruları çözüp seninle yarışırlar.</p>' +
        '<div class="ch-code"><b>' + h(myCode) + '</b><button class="btn ghost sm" data-act="chCopy" data-c="' + h(myCode) + '">Kopyala</button></div>' +
        '<button class="btn block" style="margin-top:10px" data-act="chShare">📤 Sonucumu paylaş (WhatsApp vb.)</button>' +
        '<p class="muted small" style="margin-top:8px">Yarın yeni sorular gelecek.</p>';
    } else {
      html += '<p><b>10 soru · kolaydan zora</b></p><p class="muted small">3 kolay, 4 orta, 3 zor soru. Doğru cevap, zorluk ve hız puan getirir. Günde bir resmî deneme hakkın var.</p>' +
        '<button class="btn block" style="margin-top:12px" data-act="chStart" data-m="daily">Başla</button>';
    }
    html += "</div>" + boardHtml(c);
    html += A.sec("🏃 Hızlı modlar") + '<div class="list">' +
      '<button class="list-btn" data-act="chStart" data-m="time"><span class="qi" aria-hidden="true">⏱</span><span class="grow"><b>Zaman saldırısı</b><small>90 sn · doğru +5 sn, yanlış −10 sn · rekor: ' + c.best.time + ' doğru</small></span><span class="chev">›</span></button>' +
      '<button class="list-btn" data-act="chStart" data-m="survival"><span class="qi" aria-hidden="true">❤️</span><span class="grow"><b>3 can</b><small>Üç yanlışta biter · rekor: ' + c.best.survival + ' doğru</small></span><span class="chev">›</span></button>' +
      (past.length ? past.map(function (k) {
        var x = c.days[k]; return '<button class="list-btn" data-act="chStart" data-m="ghost" data-d="' + k + '"><span class="qi" aria-hidden="true">👻</span><span class="grow"><b>Hayalet yarışı · ' + fmtD(k) + "</b><small>O günkü hâlin: " + x.score + " puan · " + x.correct + "/10 · " + A.mmss(x.sec) + '</small></span><span class="chev">›</span></button>';
      }).join("") : '<div class="list-btn" aria-disabled="true"><span class="qi" aria-hidden="true">👻</span><span class="grow"><b>Hayalet yarışı</b><small>Bir Günün Challenge\'ı çözünce o günkü hâlinle yarışabilirsin</small></span></div>') + "</div>";
    var cand = bossCandidates(), conq = Object.keys(c.conq);
    html += A.sec("👾 Zayıf konu boss'u", '<span class="muted small">🏆 ' + conq.length + "/" + R.topics.length + "</span>") +
      '<p class="muted small" style="margin:-4px 4px 10px">Konudan kolaydan zora 10 soru. 8 ve üstü doğru yaparsan konuyu fethedersin; Rotam haritasında 🏆 olarak görünür.</p><div class="list">' +
      cand.map(function (t) {
        var b = c.boss[t.id]; return '<button class="topic" style="--c:' + R.color(t.subject) + '" data-act="chStart" data-m="boss" data-id="' + t.id + '">' + A.subjIco(t.subject) + '<span class="grow"><b>' + h(t.title) + "</b><small>" + h(R.subject(t.subject).short) + (b ? " · en iyi " + b + "/10" : "") + "</small></span>" + A.masteryTag(t.id) + "</button>";
      }).join("") + "</div>";
    if (conq.length) html += '<div class="ch-conq">' + conq.map(function (id) { var t = R.topicById(id); return t ? '<button class="tag" data-act="topic" data-id="' + id + '">🏆 ' + h(t.title) + "</button>" : ""; }).join("") + "</div>";
    return html + "</div></main>";
  };
  ACT.chCopy = function (d) {
    var done = function () { A.toast("Kod kopyalandı: " + d.c); };
    try { navigator.clipboard.writeText(d.c).then(done, function () { A.toast("Kod: " + d.c); }); } catch (e) { A.toast("Kod: " + d.c); }
  };
  function boardHtml(c) {
    var tab = (A.cur() && A.cur().bt) || "day", rows = ranking(tab), medal = ["🥇", "🥈", "🥉"], today = A.today();
    var html = A.sec("🏆 Sıralama", '<span class="seg sm"><button class="' + (tab === "day" ? "on" : "") + '" data-act="chTab" data-t="day">Bugün</button><button class="' + (tab === "week" ? "on" : "") + '" data-act="chTab" data-t="week">Bu hafta</button></span>') + '<div class="card ch-board">';
    if (!rows.length || (rows.length === 1 && rows[0].me)) {
      html += '<p class="muted small">' + (rows.length ? "Sıralamada şimdilik yalnızca sen varsın. " : "") + "Arkadaşların sonuçlarını WhatsApp ya da başka bir uygulamadan gönderince kodlarını aşağıya yapıştır; sıralama burada oluşur.</p>";
      if (rows.length) html += rowHtml(rows[0], 0, medal, tab);
    } else html += rows.map(function (x, i) { return rowHtml(x, i, medal, tab); }).join("");
    if (tab === "day" && !c.days[today] && rows.length) html += '<button class="btn block" style="margin-top:10px" data-act="chStart" data-m="daily">Sen de çöz, sıralamaya gir</button>';
    html += '</div><div class="card ch-friend"><b>Arkadaşlarının kodları</b><p class="muted small">Kod, arkadaşının adını, puanını ve hangi günün sorularını çözdüğünü taşır (ör. <b>261217-1790-AYŞE-K</b>). WhatsApp grubundaki mesajları olduğu gibi kopyalayıp yapıştırabilirsin; içindeki bütün kodlar bulunur.</p>' +
      '<textarea id="chCode" rows="3" placeholder="Kodları ya da mesajları buraya yapıştır" autocomplete="off" aria-label="Arkadaşlarının kodları"></textarea><button class="btn block" style="margin-top:8px" data-act="chFriend">Sıralamaya ekle</button></div>';
    return html;
  }
  function rowHtml(x, i, medal, tab) {
    return '<div class="ch-row' + (x.me ? " me" : "") + '"><span class="ch-rank">' + (medal[i] || (i + 1) + ".") + '</span><span class="grow"><b>' + h(nameTitle(x.name)) + (x.me ? " (sen)" : "") + "</b>" +
      (tab === "week" ? '<small class="muted"> · ' + x.days + " gün</small>" : "") + '</span><b class="ch-pts">' + x.score + "</b>" +
      (x.me || tab !== "day" ? "" : '<button class="ch-x" data-act="chDel" data-n="' + h(x.name) + '" aria-label="' + h(nameTitle(x.name)) + ' sıralamadan çıkarılsın">✕</button>') + "</div>";
  }
  ACT.chTab = function (d) { A.cur().bt = d.t; A.render(); };
  ACT.chDel = function (d) { var b = board()[A.today()]; if (b) delete b[d.n]; A.save(); A.render(); };
  ACT.chShare = function () { var t = A.today(), d = ch().days[t]; if (d) share(shareText(t, d)); };
  ACT.chFriend = function () {
    var v = (document.getElementById("chCode") || {}).value || "", xs = readCodes(v), today = A.today();
    if (!xs.length) { A.toast(v.trim() ? "Geçerli kod bulunamadı. Örnek: 261217-1790-AYŞE-K" : "Önce bir kod yapıştır"); return; }
    var added = 0, self = 0;
    xs.forEach(function (x) { var st = addToBoard(x); if (st === "new" || st === "up") added++; if (st === "self") self++; });
    A.save();
    var todays = xs.filter(function (x) { return x.date === today && x.name !== myName(); });
    var msg = added ? added + " arkadaş sıralamaya eklendi" : self === xs.length ? "Bu senin kendi kodun" : "Bu kodlar zaten sıralamada";
    if (xs.some(function (x) { return x.date !== today; })) msg += " (eski günlerin kodları haftalık sıralamaya sayıldı)";
    // tek arkadaş kodu geldiyse ve sen bugünü çözmediysen: onunla yarışmayı öner
    if (todays.length === 1 && !ch().days[today]) {
      var x = todays[0];
      A.confirm(h(msg) + ".<br><br><b>" + h(nameTitle(x.name)) + "</b> bugün <b>" + x.score + " puan</b> aldı. Aynı sorularla şimdi onunla yarışmak ister misin?", "Yarış", function () { start({ mode: "daily", rival: x.score, rivalName: x.name }); }, "Sonra");
    } else if (xs.length === 1 && xs[0].date !== today && !ch().days[xs[0].date]) {
      var y = xs[0];
      A.confirm(h(msg) + ".<br><br><b>" + h(nameTitle(y.name)) + "</b> " + fmtD(y.date) + " günü <b>" + y.score + " puan</b> aldı. O günün sorularıyla onunla yarışmak ister misin? (Serine ve sıralamaya sayılmaz.)", "Yarış", function () { start({ mode: "friend", date: y.date, rival: y.score, rivalName: y.name }); }, "Sonra");
    } else A.toast(msg);
    A.render();
  };
  ACT.chStart = function (d) { start({ mode: d.m, date: d.d, topicId: d.id }); };

  // ---------- Oyun ----------
  var TITLES = { daily: "Günün Challenge'ı", friend: "Arkadaş meydan okuması", ghost: "Hayalet yarışı", time: "Zaman saldırısı", survival: "3 can", boss: "Boss" };
  function start(o) {
    var c = { name: "chq", mode: o.mode, title: TITLES[o.mode], ids: [], i: 0, sel: null, checked: false, correct: 0, score: 0, times: [], res: [], lives: 3, t0: Date.now(), qStart: Date.now() };
    if (o.mode === "daily") { if (ch().days[A.today()]) { A.toast("Bugünün challenge'ını çözdün. Yarın yenisi gelecek!"); return; } c.date = A.today(); c.ids = dailySet(c.date); if (o.rival != null) { c.rival = o.rival; c.rivalName = o.rivalName; } }
    else if (o.mode === "friend") { c.date = o.date; c.rival = o.rival; c.rivalName = o.rivalName; c.ids = dailySet(o.date); c.title += " · " + fmtD(o.date); }
    else if (o.mode === "ghost") { var g = ch().days[o.date]; if (!g || !g.ids) return; c.date = o.date; c.ids = g.ids.slice(); c.ghost = g; c.title += " · " + fmtD(o.date); }
    else if (o.mode === "boss") {
      var t = R.topicById(o.topicId); if (!t) return;
      var qs = A.shuffle(R.questionsOf(t.id)), byD = [1, 2, 3].map(function (dd) { return qs.filter(function (q) { return q.difficulty === dd; }); });
      // kolaydan zora: en fazla 3 kolay, sonra orta, en sonda zor; eksik kalırsa kalan sorularla tamamlanır
      var pick = byD[0].slice(0, 3).concat(byD[1].slice(0, 4), byD[2].slice(0, 3)), rest = qs.filter(function (q) { return pick.indexOf(q) < 0; });
      while (pick.length < 10 && rest.length) pick.push(rest.shift());
      pick.sort(function (a, b) { return a.difficulty - b.difficulty; });
      c.ids = pick.slice(0, 10).map(function (q) { return q.id; }); c.topicId = t.id; c.title = "Boss · " + t.title;
    } else { c.ids = []; var first = nextFor(c); if (first) c.ids.push(first); if (o.mode === "time") c.end = Date.now() + 90000; }
    if (!c.ids.length) { A.toast("Yeterli soru bulunamadı"); return; }
    if (A.cur() && A.cur().name === "chres") A.stack().pop();
    A.go(c);
  }
  function q0(c) { return R.questionById(c.ids[c.i]); }
  function fixed(c) { return c.mode !== "time" && c.mode !== "survival"; }
  function hud(c) {
    var el = (Date.now() - c.t0) / 1000;
    if (c.mode === "time") return '<span class="pill timer" id="chTimer">' + A.mmss(Math.max(0, (c.end - Date.now()) / 1000)) + "</span>";
    if (c.mode === "survival") return '<span class="pill ch-lives" aria-label="' + c.lives + ' can">' + "❤️❤️❤️".slice(0, c.lives * 2) + "🤍🤍🤍".slice(0, (3 - c.lives) * 2) + "</span>";
    return '<span class="pill timer" id="chTimer">' + A.mmss(el) + "</span>";
  }
  V.chq = function (c) {
    var q = q0(c), n = fixed(c) ? c.ids.length : null, lvl = ["", "Kolay", "Orta", "Zor"][q.difficulty] || "";
    var meta = '<div class="exam-meta"><span>' + (n ? (c.i + 1) + " / " + n : (c.i + 1) + ". soru") + " · " + lvl + "</span><span>" +
      (c.mode === "time" || c.mode === "survival" ? c.correct + " doğru" : c.mode === "boss" ? c.correct + " doğru" : c.score + " puan") + "</span></div>";
    if (c.ghost) {
      var gT = c.ghost.times.slice(0, c.i).reduce(function (a, b) { return a + b; }, 0), meT = c.times.reduce(function (a, b) { return a + b; }, 0);
      meta += '<div class="ch-ghost"><span>Sen: ' + A.mmss(meT) + "</span><span>👻 Hayalet: " + A.mmss(gT) + "</span></div>";
    }
    if (c.rival != null) meta += '<div class="ch-ghost"><span>Sen: ' + c.score + " puan</span><span>🤝 " + h(c.rivalName ? nameTitle(c.rivalName) : "Arkadaşın") + ": " + c.rival + " puan</span></div>";
    var fb = "";
    if (c.checked) {
      var ok = c.sel === q.correctKey, last = c.res[c.res.length - 1];
      fb = '<div class="fb ' + (ok ? "ok" : "bad") + '"><div class="grow"><b>' + (ok ? "Doğru! " + (last && last.pts ? "+" + last.pts + " puan" : "") : c.sel ? "Yanlış" : "Süre doldu") + "</b>" + A.fmt(q.explanation || "") + "</div></div>" +
        '<div class="btns sticky-foot"><button class="btn block" data-act="chNext">' + (isOver(c) ? "Sonucu gör ›" : "Devam ›") + "</button></div>";
    }
    return { noNav: true, html: '<main class="exam">' + A.header(c.title, { right: hud(c) }) + '<div class="wrap">' + meta +
      '<div style="margin-top:10px">' + A.qHtml(q, c.sel, c.checked).replace(/data-act="qPick"/g, 'data-act="chPick"') + "</div>" + fb + "</div></main>" };
  };
  function isOver(c) {
    if (c.mode === "time") return Date.now() >= c.end;
    if (c.mode === "survival") return c.lives <= 0;
    return c.i + 1 >= c.ids.length;
  }
  A.after.chq = function (c) {
    clearInterval(timer);
    timer = setInterval(function () {
      if (A.cur() !== c) { clearInterval(timer); return; }
      var el = document.getElementById("chTimer");
      if (c.mode === "time") {
        var left = (c.end - Date.now()) / 1000;
        if (el) { el.textContent = A.mmss(Math.max(0, left)); el.classList.toggle("warn", left < 15); }
        if (left <= 0 && !c.checked) { clearInterval(timer); finish(c); }
      } else if (el) el.textContent = A.mmss((Date.now() - c.t0) / 1000);
    }, 250);
  };
  ACT.chPick = function (d) {
    var c = A.cur(); if (c.checked) return;
    var q = q0(c), sec = (Date.now() - c.qStart) / 1000, ok = d.k === q.correctKey, pts = fixed(c) ? pointsFor(q, ok, sec) : 0;
    c.sel = d.k; c.checked = true; c.times.push(Math.round(sec)); c.score += pts;
    if (ok) c.correct++;
    c.res.push({ id: q.id, ok: ok, sel: d.k, pts: pts });
    if (c.mode === "time") c.end += ok ? 5000 : -10000;
    if (c.mode === "survival" && !ok) c.lives--;
    A.recordAnswer(q, ok, { mode: "game" });
    if (ok) A.sfx.ok(); else A.sfx.bad();
    A.render();
  };
  ACT.chNext = function () {
    var c = A.cur(); if (!c.checked) return;
    if (isOver(c)) { finish(c); return; }
    if (!fixed(c)) { var nx = nextFor(c); if (!nx) { finish(c); return; } c.ids.push(nx); }
    c.i++; c.sel = null; c.checked = false; c.qStart = Date.now();
    A.render(true);
  };
  A.leave.chq = function (c) {
    if (c.done) return true;
    A.confirm("Challenge'dan çıkılsın mı? Bu deneme kaydedilmez.", "Çık", function () { c.done = true; clearInterval(timer); A.stack().pop(); A.render(true); }, "Devam et");
    return false;
  };
  function finish(c) {
    clearInterval(timer); c.done = true;
    var K = ch(), today = A.today(), sec = c.times.reduce(function (a, b) { return a + b; }, 0), r = { mode: c.mode, title: c.title, correct: c.correct, total: c.res.length, score: c.score, sec: sec, res: c.res };
    remember(c.ids);
    if (c.mode === "daily") {
      var code = makeCode(today, c.score, myName());
      K.days[today] = { score: c.score, correct: c.correct, sec: sec, ids: c.ids.slice(), times: c.times.slice(), code: code };
      // seri: dün de çözüldüyse artar; tek günlük boşluk haftada bir kez dondurulur
      var y = A.addDays(today, -1), yy = A.addDays(today, -2), wk = A.weekStart(today);
      if (K.lastDay === y) K.streak++;
      else if (K.lastDay === yy && K.freezeWeek !== wk) { K.streak++; K.freezeWeek = wk; r.froze = true; }
      else K.streak = 1;
      K.lastDay = today; r.code = code; r.streak = K.streak;
      A.addXp(20); A.markTask("quiz");
      if (c.rival != null) { r.rival = c.rival; r.rivalName = c.rivalName; }
    } else if (c.mode === "time" || c.mode === "survival") {
      if (c.correct > (K.best[c.mode] || 0)) { K.best[c.mode] = c.correct; r.record = true; }
    } else if (c.mode === "boss") {
      K.boss[c.topicId] = Math.max(K.boss[c.topicId] || 0, c.correct);
      if (c.correct >= 8 && !K.conq[c.topicId]) { K.conq[c.topicId] = today; r.conquer = true; A.addXp(50); }
      r.topicId = c.topicId;
    } else if (c.mode === "ghost") { r.ghost = c.ghost; }
    else if (c.mode === "friend") { r.rival = c.rival; r.rivalName = c.rivalName; }
    A.checkBadges(); A.save();
    A.stack().pop();
    A.go({ name: "chres", r: r });
    if (r.record || r.conquer || (r.ghost && r.score > r.ghost.score) || (r.rival != null && r.score > r.rival)) { A.sfx.win(); if (A.confetti && !A.reduced()) A.confetti(70); }
  }
  V.chres = function (c) {
    var r = c.r, big, line = "";
    if (r.mode === "time" || r.mode === "survival") { big = r.correct + " doğru"; line = r.record ? "🏆 Yeni rekor!" : "Rekorun: " + ch().best[r.mode] + " doğru"; }
    else if (r.mode === "boss") { big = r.correct + " / 10"; line = r.conquer ? "🏆 Konuyu fethettin! +50 XP" : r.correct >= 8 ? "Bu konu zaten fethedilmişti, harika!" : "Fethetmek için 8 doğru gerekiyor. " + (8 - r.correct) + " doğru kaldı!"; }
    else {
      big = r.score + " puan";
      if (r.ghost) line = r.score > r.ghost.score ? "👻 Hayaletini geçtin! (" + r.ghost.score + " → " + r.score + ")" : r.score === r.ghost.score ? "Hayaletinle berabere!" : "Hayaletin " + (r.ghost.score - r.score) + " puan önde. Bir daha dene!";
      var rn = r.rivalName ? nameTitle(r.rivalName) : "Arkadaşın";
      if (r.rival != null) line = r.score > r.rival ? "🤝 Geçtin! " + rn + ": " + r.rival + " puan" : r.score === r.rival ? "Berabere! " + rn + ": " + r.rival + " puan" : rn + " " + (r.rival - r.score) + " puan önde.";
      if (r.streak) line = (line ? line + " · " : "") + "🔥 " + r.streak + " gün seri" + (r.froze ? " (dün kaçırdın, seri dondurma kullanıldı)" : "");
    }
    var wrong = r.res.filter(function (x) { return !x.ok; });
    var html = '<main class="exam">' + A.header(r.title, { noBack: true }) + '<div class="wrap"><div class="card center">' +
      '<p style="font-size:2.4rem;font-weight:900;font-variant-numeric:tabular-nums;line-height:1.15">' + h(big) + '</p><p class="muted">' + r.correct + " / " + r.total + " doğru · " + A.mmss(r.sec) + "</p>" +
      '<p style="margin-top:8px;font-weight:800">' + h(line) + "</p></div>";
    if (r.code) html += '<div class="card" style="margin-top:12px"><b>Senin kodun</b><p class="muted small">Arkadaşlarına gönder: kodu Challenge › Arkadaşlarının kodları alanına yapıştırınca sıralamada adını ve puanını görürler.</p><div class="ch-code"><b>' + h(r.code) + '</b><button class="btn ghost sm" data-act="chCopy" data-c="' + h(r.code) + '">Kopyala</button></div>' +
      '<button class="btn block" style="margin-top:10px" data-act="chShare">📤 Sonucumu paylaş (WhatsApp vb.)</button></div>';
    html += '<div class="btns" style="margin-top:14px;flex-direction:column">' +
      (wrong.length ? '<button class="btn ghost block" data-act="chSolve">🎬 Puhu yanlışlarımı çözsün (' + wrong.length + ")</button>" : "") +
      (r.mode === "time" || r.mode === "survival" ? '<button class="btn block" data-act="chStart" data-m="' + r.mode + '">Tekrar dene</button>' : "") +
      (r.mode === "boss" && !r.conquer ? '<button class="btn block" data-act="chStart" data-m="boss" data-id="' + r.topicId + '">Boss\'a tekrar saldır</button>' : "") +
      (r.mode === "boss" && !r.conquer ? '<button class="btn ghost block" data-act="topic" data-id="' + r.topicId + '">Önce konuyu çalış</button>' : "") +
      '<button class="btn ghost block" data-act="chHub">Challenge\'a dön</button></div></div></main>';
    return { noNav: true, html: html };
  };
  ACT.chSolve = function () {
    var r = A.cur().r, sel = {}, ids = r.res.filter(function (x) { return !x.ok; }).map(function (x) { if (x.sel) sel[x.id] = x.sel; return x.id; });
    if (A.lesson && A.lesson.solve) A.lesson.solve(ids, r.title + " · yanlışların", sel);
  };
  ACT.chHub = function () { A.stack().pop(); var c = A.cur(); if (!c || c.name !== "challenge") A.go({ name: "challenge" }); else A.render(true); };
  A.leave.chres = function () { ACT.chHub(); return false; };

  /** Ana sayfadaki Challenge kartı */
  function homeCard() {
    var c = ch(), d = c.days[A.today()], cand = bossCandidates()[0];
    return A.sec("⚡ Challenge") + '<button class="card ch-home" data-act="go" data-n="challenge"><span class="ch-ico" aria-hidden="true">' + (d ? "✓" : "⚡") + '</span><span class="grow"><b>' +
      (d ? "Günün Challenge'ı tamam · " + d.score + " puan" : "Günün Challenge'ı seni bekliyor") + "</b><small>" +
      (d ? "Zaman saldırısı, 3 can" + (cand ? " ya da " + h(cand.title) + " boss'u" : "") + " ile devam et" : "10 soru · kolaydan zora · arkadaşına meydan oku") + '</small></span><span class="chev">›</span></button>';
  }
  A.challenge = { dailySet: dailySet, makeCode: makeCode, readCode: readCode, readCodes: readCodes, ranking: ranking, shareText: shareText, homeCard: homeCard };
})();
