/* Çekirdek: profiller ve kayıt, ilerleme (XP, seviye, seri, haftalık hedef, rozetler), ses/titreşim,
   sesli okuma, gezinme, modal/bildirim, ortak çizim yardımcıları. Bütün ekranlar window.App üzerinden konuşur. */
(function () {
  "use strict";
  var R = window.ROTA;
  var A = window.App = { views: {}, after: {}, act: {}, leave: {} };

  // ---------- Yardımcılar ----------
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function dateStr(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function today() { return dateStr(new Date()); }
  function addDays(s, n) { var p = s.split("-"); var d = new Date(+p[0], +p[1] - 1, +p[2]); d.setDate(d.getDate() + n); return dateStr(d); }
  function daysBetween(a, b) { var pa = a.split("-"), pb = b.split("-"); return Math.round((new Date(+pb[0], +pb[1] - 1, +pb[2]) - new Date(+pa[0], +pa[1] - 1, +pa[2])) / 864e5); }
  function weekStart(s) { var p = s.split("-"); var d = new Date(+p[0], +p[1] - 1, +p[2]); var w = (d.getDay() + 6) % 7; d.setDate(d.getDate() - w); return dateStr(d); }
  function uid() { return "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function h(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  // İçerik metni: kaçış + **kalın** + üs gösterimi (2^5 → 2⁵ biçiminde üst simge)
  function fmt(s) {
    return h(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
      .replace(/([0-9a-zA-Z)\]])\^\(([^)]+)\)/g, "$1<sup>$2</sup>")
      .replace(/([0-9a-zA-Z)\]])\^(-?[0-9a-z]+)/g, "$1<sup>$2</sup>")
      .replace(/\n/g, "<br>");
  }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function rnd(a) { return a[Math.floor(Math.random() * a.length)]; }
  function mmss(s) { s = Math.max(0, Math.round(s)); var m = Math.floor(s / 60); return (m >= 60 ? Math.floor(m / 60) + ":" + pad(m % 60) : m) + ":" + pad(s % 60); }
  function lower(s) { return String(s || "").toLocaleLowerCase("tr-TR"); }
  function trFold(s) { return lower(s).replace(/[çğıöşüâîû]/g, function (c) { return { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" }[c]; }); }

  // ---------- Kayıt (cihazda; sunucuya geçince olaylar /api/progress/events'e gönderilir) ----------
  var KEY = "puhu-rota-v1";
  function defaultsDevice() { return { theme: "auto", reduceMotion: false, sound: true, haptics: true, textSize: "m", rate: 1 }; }
  function newProgress() {
    return { streakDays: 0, bestStreak: 0, lastActiveDate: "", xp: 0, weekly: { weekStart: "", done: 0 }, topicProgress: {},
      wrongNotebook: [], wrongMeta: {}, badges: [], badgeDates: {}, answered: 0, correct: 0, fixedWrong: 0, gamesPlayed: 0,
      exams: [], daily: { date: "", answered: 0, tasks: {} }, lastTopic: "", readTopics: {}, history: {},
      cards: {}, acts: {}, reading: [], focusMinutes: 0, videosWatched: {}, mebDrafts: {} };
  }
  function newProfile(p) {
    p = p || {};
    return { id: uid(), name: p.name || "", avatar: p.avatar || { color: "gece", acc: "yok" }, school: p.school || "", targetNet: p.targetNet || 60,
      dailyQuestions: p.dailyQuestions || 20, studyDays: p.studyDays || 6, weeklyTarget: p.weeklyTarget || (p.dailyQuestions || 20) * (p.studyDays || 6), weakSubjects: p.weakSubjects || [],
      examDate: p.examDate || A.DEFAULT_EXAM_DATE, createdAt: new Date().toISOString(), parentPin: "", progress: newProgress() };
  }
  // LGS tarihi her yıl MEB takviminde açıklanır; öğrenci profilinden değiştirebilir.
  // LGS 2027 merkezî sınavı: MEB 2027 Sınav Uygulama Takvimi'ne göre 13 Haziran 2027 Pazar (resmî).
  // Yeni yılın tarihi açıklanınca bu iki satır güncellenir; resmî değilse EXAM_DATE_OFFICIAL = false yapılır.
  A.DEFAULT_EXAM_DATE = "2027-06-13";
  A.EXAM_DATE_OFFICIAL = true;

  var db;
  function load() {
    try { db = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { db = null; }
    if (!db || typeof db !== "object") db = { profiles: {}, order: [], active: "", device: defaultsDevice() };
    var d = defaultsDevice(); for (var k in d) if (!(k in db.device)) db.device[k] = d[k];
    Object.keys(db.profiles).forEach(function (id) {
      var pr = db.profiles[id].progress, np = newProgress();
      for (var k2 in np) if (!(k2 in pr)) pr[k2] = np[k2];
    });
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { } }
  load();

  A.db = function () { return db; };
  A.save = save;
  A.P = function () { return db.profiles[db.active] || null; };
  A.prog = function () { var p = A.P(); return p ? p.progress : newProgress(); };
  A.createProfile = function (data) { var p = newProfile(data); db.profiles[p.id] = p; db.order.push(p.id); db.active = p.id; save(); return p; };
  A.switchProfile = function (id) { if (db.profiles[id]) { db.active = id; save(); } };
  A.deleteProfile = function (id) {
    delete db.profiles[id]; db.order = db.order.filter(function (x) { return x !== id; });
    if (db.active === id) db.active = db.order[0] || ""; save();
  };

  // ---------- İlerleme ----------
  // Seviye L için gereken toplam XP: 50·L·(L−1)  → 2: 100, 3: 300, 4: 600, 5: 1000 ...
  function levelInfo(xp) {
    var L = 1; while (50 * (L + 1) * L <= xp) L++;
    var base = 50 * L * (L - 1), next = 50 * (L + 1) * L;
    return { level: L, cur: xp - base, need: next - base, pct: Math.round((xp - base) / (next - base) * 100), next: next };
  }
  A.levelInfo = levelInfo;
  var LEVEL_NAMES = ["", "Yola Çıkan", "Kaşif", "Rota Bulan", "Azimli", "Odaklı", "Stratejist", "Usta", "Zirve Adayı", "Yıldız", "Efsane"];
  A.levelName = function (L) { return LEVEL_NAMES[Math.min(L, LEVEL_NAMES.length - 1)]; };

  function ensureDay() {
    var pr = A.prog(), t = today();
    if (pr.daily.date !== t) pr.daily = { date: t, answered: 0, tasks: {}, seen: [] };
    var ws = weekStart(t);
    if (pr.weekly.weekStart !== ws) pr.weekly = { weekStart: ws, done: 0 };
  }
  A.ensureDay = ensureDay;

  var pending = []; // kutlama kuyruğu: {type:'level'|'badge'|'streak', ...}
  A.pending = pending;

  /** Seri: bugün ilk kez çalışıldığında güncellenir. Kırılırsa utandırmadan yeniden başlatır. */
  function touchStreak() {
    var pr = A.prog(), t = today();
    if (pr.lastActiveDate === t) return;
    var gap = pr.lastActiveDate ? daysBetween(pr.lastActiveDate, t) : 99;
    if (gap === 1) pr.streakDays++;
    else {
      if (pr.streakDays >= 2) pending.push({ type: "restart", prev: pr.streakDays, best: Math.max(pr.bestStreak, pr.streakDays) });
      pr.streakDays = 1;
    }
    pr.bestStreak = Math.max(pr.bestStreak, pr.streakDays);
    pr.lastActiveDate = t;
    if (pr.streakDays > 1 && [3, 7, 14, 30, 50, 100].indexOf(pr.streakDays) >= 0) pending.push({ type: "streak", days: pr.streakDays });
  }

  function addXp(n) {
    var pr = A.prog(), before = levelInfo(pr.xp).level;
    pr.xp += n;
    var t = today(); pr.history[t] = pr.history[t] || { q: 0, c: 0, xp: 0 }; pr.history[t].xp += n;
    var after = levelInfo(pr.xp).level;
    if (after > before) pending.push({ type: "level", level: after });
  }
  A.addXp = addXp;

  /** Bir soru cevaplandı. ctx: {mode:'practice'|'wrong'|'daily'|'exam'|'game'} */
  A.recordAnswer = function (q, ok, ctx) {
    ctx = ctx || {};
    ensureDay(); touchStreak();
    var pr = A.prog(), t = today();
    pr.answered++; if (ok) pr.correct++;
    pr.daily.answered++; pr.weekly.done++;
    if (q.id) { pr.daily.seen = pr.daily.seen || []; if (pr.daily.seen.length < 2000) pr.daily.seen.push(q.id); }
    pr.history[t] = pr.history[t] || { q: 0, c: 0, xp: 0 }; pr.history[t].q++; if (ok) pr.history[t].c++;
    if (q.topicId) {
      var tp = pr.topicProgress[q.topicId] || (pr.topicProgress[q.topicId] = { correct: 0, wrong: 0, lastStudiedAt: "" });
      if (ok) tp.correct++; else tp.wrong++;
      tp.lastStudiedAt = new Date().toISOString();
      pr.lastTopic = q.topicId;
    }
    var i = pr.wrongNotebook.indexOf(q.id);
    if (!ok && i < 0 && q.id && !/^gen-/.test(q.id)) { pr.wrongNotebook.push(q.id); pr.wrongMeta[q.id] = { addedAt: t, tries: 0 }; }
    if (ctx.mode === "wrong" && i >= 0) {
      if (ok) { pr.wrongNotebook.splice(i, 1); delete pr.wrongMeta[q.id]; pr.fixedWrong++; }
      else if (pr.wrongMeta[q.id]) pr.wrongMeta[q.id].tries++;
    }
    if (ctx.mode !== "exam") addXp(ok ? 10 : 2); // yanlışta da emek puanı
    checkBadges();
    save();
  };

  /** Günlük soru hedefi: hedef sayıya ulaşınca "Günün testi" görevi tamamlanır. */
  A.dailyGoal = function () {
    ensureDay(); var P = A.P(), pr = A.prog(), goal = P.dailyQuestions || 20, n = pr.daily.answered || 0;
    return { goal: goal, answered: n, left: Math.max(0, goal - n), done: n >= goal, pct: Math.min(100, Math.round(n / goal * 100)) };
  };
  A.taskDone = function (k) { return k === "quiz" ? A.dailyGoal().done : !!A.prog().daily.tasks[k]; };
  A.markTask = function (k) { ensureDay(); A.prog().daily.tasks[k] = true; save(); };
  A.markRead = function (topicId) { var pr = A.prog(); if (!pr.readTopics[topicId]) { pr.readTopics[topicId] = today(); addXp(5); } pr.lastTopic = topicId; save(); };

  // Konu hâkimiyeti: 0 başlanmadı, 1 eksik, 2 gelişiyor, 3 güçlü
  A.mastery = function (topicId) {
    var tp = A.prog().topicProgress[topicId];
    if (!tp || tp.correct + tp.wrong === 0) return { m: 0, n: 0, rate: 0 };
    var n = tp.correct + tp.wrong, rate = tp.correct / n;
    var m = rate < 0.5 ? 1 : (rate >= 0.8 && n >= 5 ? 3 : 2);
    return { m: m, n: n, rate: rate };
  };
  A.MASTERY = [
    { label: "Başlanmadı", icon: "–" }, { label: "Eksik", icon: "!" }, { label: "Gelişiyor", icon: "~" }, { label: "Güçlü", icon: "✓" }
  ];
  A.subjectStats = function (subject) {
    var ts = R.topicsOf(subject), pr = A.prog(), c = 0, w = 0, strong = 0;
    ts.forEach(function (t) { var tp = pr.topicProgress[t.id]; if (tp) { c += tp.correct; w += tp.wrong; } if (A.mastery(t.id).m === 3) strong++; });
    return { topics: ts.length, strong: strong, correct: c, wrong: w, rate: c + w ? c / (c + w) : 0, pct: ts.length ? Math.round(strong / ts.length * 100) : 0 };
  };
  /** Eksik konular: önce düşük başarı, sonra öğrencinin zorlandığını söylediği derslerde hiç çalışılmamış konular. */
  A.weakTopics = function (limit) {
    var P = A.P(), out = [];
    R.topics.forEach(function (t) {
      if (t.status !== "published") return;
      var m = A.mastery(t.id);
      var score = m.m === 1 ? 100 - m.rate * 100 : (m.m === 2 && m.rate < 0.7 ? 40 - m.rate * 10 : -1);
      if (m.m === 0 && P && P.weakSubjects.indexOf(t.subject) >= 0) score = 20;
      if (score >= 0) out.push({ t: t, score: score, m: m });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out.slice(0, limit || 5);
  };
  A.daysToExam = function () { var P = A.P(); return P ? Math.max(0, daysBetween(today(), P.examDate || A.DEFAULT_EXAM_DATE)) : 0; };

  // ---------- Rozetler ----------
  function badgeValue(type) {
    var pr = A.prog();
    switch (type) {
      case "questions": return pr.answered;
      case "streak": return pr.bestStreak;
      case "exams": return pr.exams.filter(function (e) { return e.full; }).length;
      case "anyExam": return pr.exams.length;
      case "examNet": return pr.exams.reduce(function (m, e) { return e.full ? Math.max(m, e.net) : m; }, 0);
      case "wrongFixed": return pr.fixedWrong;
      case "games": return pr.gamesPlayed;
      case "topicsMastered": return R.topics.filter(function (t) { return A.mastery(t.id).m === 3; }).length;
      case "level": return levelInfo(pr.xp).level;
      case "read": return Object.keys(pr.readTopics).length;
      default: return 0;
    }
  }
  A.badgeValue = badgeValue;
  function checkBadges() {
    var pr = A.prog();
    R.badges.forEach(function (b) {
      if (pr.badges.indexOf(b.id) >= 0) return;
      if (badgeValue(b.condition.type) >= b.condition.value) {
        pr.badges.push(b.id); pr.badgeDates[b.id] = today();
        pending.push({ type: "badge", badge: b });
      }
    });
  }
  A.checkBadges = function () { checkBadges(); save(); };

  // ---------- Ses ve titreşim ----------
  var ac = null;
  function tone(freqs, dur, type, vol) {
    if (!db.device.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      var t0 = ac.currentTime;
      freqs.forEach(function (f, i) {
        var o = ac.createOscillator(), g = ac.createGain();
        o.type = type || "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0 + i * dur); g.gain.exponentialRampToValueAtTime(vol || 0.12, t0 + i * dur + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + (i + 1) * dur);
        o.connect(g); g.connect(ac.destination); o.start(t0 + i * dur); o.stop(t0 + (i + 1) * dur + 0.02);
      });
    } catch (e) { }
  }
  function vibrate(ms) {
    if (!db.device.haptics) return;
    try { if (window.Android && Android.vibrate) { Android.vibrate(String(ms)); return; } } catch (e) { }
    try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { }
  }
  A.sfx = {
    ok: function () { tone([660, 880], 0.09, "sine", 0.1); vibrate(18); },
    bad: function () { tone([300, 220], 0.12, "triangle", 0.09); vibrate([30, 40, 30]); },
    tap: function () { tone([520], 0.04, "sine", 0.05); },
    win: function () { tone([523, 659, 784, 1046], 0.1, "sine", 0.1); vibrate(40); }
  };

  // ---------- Sesli okuma ----------
  function speechText(t) {
    return String(t || "").replace(/<[^>]+>/g, " ")
      .replace(/\*\*/g, "").replace(/[→⇒]/g, ", ").replace(/\b(\d{4})\s*[-–]\s*(\d{4})\b/g, "$1, $2")
      .replace(/(\w)\^2\b/g, "$1 kare").replace(/(\w)\^3\b/g, "$1 küp")
      .replace(/(\w)\^\(?(-?\d+)\)?/g, "$1 üzeri $2")
      .replace(/√\(?(\d+)\)?/g, "karekök $1").replace(/√/g, "karekök ")
      .replace(/(\d)\s*[x×·]\s*(\d)/g, "$1 çarpı $2").replace(/(\d)\s*÷\s*(\d)/g, "$1 bölü $2")
      .replace(/(\d)\/(\d)/g, "$1 bölü $2").replace(/\s=\s/g, " eşittir ").replace(/≠/g, " eşit değildir ")
      .replace(/(\d)\s*-\s*(\d)/g, "$1 eksi $2").replace(/(\d)\s*\+\s*(\d)/g, "$1 artı $2")
      .replace(/\b([A-D])\)\s/g, "$1 şıkkı, ").replace(/\s+/g, " ").trim();
  }
  A.speechText = speechText;
  // Tarayıcıda da konuşmanın başlayıp bittiği bildirilir (Android'de MainActivity bildirir); "Puhu Anlatıyor" buna göre ilerler
  var curUtt = null;
  function webUtt(u) {
    curUtt = u;
    u.onstart = function () { if (curUtt === u && window.onTtsState) window.onTtsState("start"); };
    u.onend = u.onerror = function () { if (curUtt === u && window.onTtsState) window.onTtsState("done"); };
    u.onboundary = function (e) { if (curUtt === u && window.onTtsProgress && u.text.length) window.onTtsProgress(Math.min(1, e.charIndex / u.text.length)); };
  }
  A.speak = function (text) {
    var t = speechText(text); if (!t) return;
    try { if (window.Android && Android.speak) { Android.speak(t); return; } } catch (e) { }
    if ("speechSynthesis" in window) {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(t); u.lang = "tr-TR"; u.rate = db.device.rate || 1;
      var v = speechSynthesis.getVoices().filter(function (x) { return /^tr/i.test(x.lang); })[0]; if (v) u.voice = v;
      webUtt(u); speechSynthesis.speak(u);
    } else A.toast("Sesli okuma bu cihazda desteklenmiyor");
  };
  // İngilizce sorular İngiliz aksanıyla (en-GB) okunur; Türkçe sayı/sembol dönüşümleri uygulanmaz.
  A.speakEn = function (text) {
    var t = String(text || "").replace(/\*\*/g, "").replace(/_{2,}/g, " blank ").replace(/[—–]\s*/g, " ")
      .replace(/\n+/g, ". ").replace(/\b([A-D])\)\s/g, "Option $1: ").replace(/([.?!:])(\s*\.)+/g, "$1").replace(/\s+/g, " ").trim();
    if (!t) return;
    try { if (window.Android && Android.speakLang) { Android.speakLang(t, "en"); return; } } catch (e) { }
    if ("speechSynthesis" in window) {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(t); u.lang = "en-GB"; u.rate = (db.device.rate || 1) * 0.95;
      var vs = speechSynthesis.getVoices(), v = vs.filter(function (x) { return /^en[-_]GB/i.test(x.lang); })[0] || vs.filter(function (x) { return /^en/i.test(x.lang); })[0];
      if (v) u.voice = v;
      webUtt(u); speechSynthesis.speak(u);
    } else A.toast("Sesli okuma bu cihazda desteklenmiyor");
  };
  A.stopSpeak = function () { try { if (window.Android && Android.stop) Android.stop(); else if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) { } };

  // ---------- Görünüm ayarları ----------
  A.applyDevice = function () {
    var d = db.device, el = document.documentElement;
    var dark = d.theme === "dark" || (d.theme === "auto" && window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches);
    var theme = d.theme === "sepia" ? "sepia" : dark ? "dark" : "light";
    el.setAttribute("data-theme", theme);
    el.classList.toggle("rm", !!d.reduceMotion);
    el.classList.remove("ts-l", "ts-xl"); if (d.textSize === "l") el.classList.add("ts-l"); if (d.textSize === "xl") el.classList.add("ts-xl");
    var m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = { dark: "#121124", sepia: "#4A3F33", light: "#2B2950" }[theme];
    try { if (window.Android && Android.setTheme) Android.setTheme(theme); } catch (e) { }
  };
  A.reduced = function () { return db.device.reduceMotion || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches); };
  if (window.matchMedia) try { matchMedia("(prefers-color-scheme: dark)").addEventListener("change", A.applyDevice); } catch (e) { }

  // ---------- Gezinme ----------
  var $app = document.getElementById("app");
  var stack = [], lastKey = "";
  A.TABS = ["home", "subjects", "rota", "ask", "profile"];
  A.cur = function () { return stack[stack.length - 1]; };
  A.stack = function () { return stack; };
  A.go = function (screen, replace) { A.stopSpeak(); if (replace) stack.pop(); stack.push(screen); A.render(true); };
  A.tab = function (name) { A.stopSpeak(); stack = [{ name: name }]; A.render(true); };
  A.reset = function (screen) { stack = [screen]; A.render(true); };
  A.back = function () {
    if (closeModal()) return true;
    var c = A.cur();
    if (c && A.leave[c.name] && A.leave[c.name](c) === false) return true;
    if (stack.length <= 1) { if (c && c.name !== "home" && A.P()) { A.tab("home"); return true; } return false; }
    A.stopSpeak(); stack.pop(); A.render(true); return true;
  };
  window.appBack = A.back;

  A.render = function (scrollTop) {
    var c = A.cur(); if (!c) return;
    var v = A.views[c.name];
    var out = v ? v(c) : "<div class='wrap'>Ekran bulunamadı</div>";
    var html = typeof out === "string" ? out : out.html;
    var noNav = typeof out === "object" && out.noNav;
    var key = stack.length + ":" + c.name;
    $app.className = noNav ? "no-nav" : "";
    $app.innerHTML = html + (noNav ? "" : navHtml(c));
    if (key !== lastKey && !A.reduced()) { var f = $app.firstElementChild; if (f) f.classList.add("screen-in"); }
    lastKey = key;
    if (scrollTop) window.scrollTo(0, 0);
    if (A.after[c.name]) A.after[c.name](c);
    if (!c.exam) setTimeout(A.flushCelebrations, 80);
  };

  var ICON = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h7"/>',
    map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    speaker: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
    mute: '<path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>',
    send: '<path d="M4 12l16-8-6 16-2-6z"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    flag: '<path d="M5 21V4h11l-2 4 2 4H5"/>',
    grid: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>'
  };
  A.icon = function (n, cls) { return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON[n] || "") + "</svg>"; };

  function navHtml(c) {
    var root = stack[0] ? stack[0].name : "home";
    function b(name, icon, label) {
      return '<button data-act="tab" data-t="' + name + '" class="' + (root === name ? "on" : "") + '" aria-label="' + label + '"' + (root === name ? ' aria-current="page"' : "") + ">" + A.icon(icon) + "<span>" + label + "</span></button>";
    }
    var P = A.P();
    return '<nav class="nav" aria-label="Ana menü"><div class="nav-in">' + b("home", "home", "Bugün") + b("subjects", "book", "Dersler") +
      '<button data-act="tab" data-t="ask" class="ask ' + (root === "ask" ? "on" : "") + '" aria-label="Puhu\'ya Sor"><span class="askb">' + Mascot.owl({ mood: "happy", color: P && P.avatar.color, acc: "yok" }).replace('class="owl ', 'class="owl ') + "</span><span>Puhu'ya Sor</span></button>" +
      b("rota", "map", "Rotam") + b("profile", "user", "Profil") + "</div></nav>";
  }

  A.header = function (title, opts) {
    opts = opts || {};
    var back = opts.noBack ? '<span style="width:44px"></span>' : '<button class="icon-btn" data-act="back" aria-label="Geri">' + A.icon("back") + "</button>";
    return '<header class="top ' + (opts.tint ? "tinted" : "") + '"' + (opts.c ? ' style="--c:' + opts.c + '"' : "") + ">" + back + "<h1>" + h(title) + "</h1>" + (opts.right || "") + "</header>";
  };

  // ---------- Halka (ilerleme) ----------
  A.ring = function (pct, size, stroke, color, inner, label) {
    pct = Math.max(0, Math.min(100, pct || 0));
    var r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
    return '<div class="ring" style="width:' + size + "px;height:" + size + 'px" role="img" aria-label="' + h(label || ("%" + Math.round(pct))) + '"><svg width="' + size + '" height="' + size + '">' +
      '<circle class="ring-bg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke-width="' + stroke + '"/>' +
      '<circle class="ring-fg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/>' +
      '</svg><div class="ring-txt">' + (inner || "") + "</div></div>";
  };

  // ---------- Modal, bildirim, konfeti ----------
  var modalCb = null, modalNo = null;
  var $modal = document.getElementById("modal-root");
  function closeModal() { if (!$modal.innerHTML) return false; $modal.innerHTML = ""; var n = modalNo; modalCb = modalNo = null; if (n) n(); setTimeout(A.flushCelebrations, 200); return true; }
  A.closeModal = closeModal;
  A.modal = function (inner, onOk, onClose) {
    modalCb = onOk || null; modalNo = onClose || null;
    $modal.innerHTML = '<div class="modal-bg" data-act="modalBg"><div class="modal" role="dialog" aria-modal="true">' + inner + "</div></div>";
    var f = $modal.querySelector("button"); if (f) try { f.focus({ preventScroll: true }); } catch (e) { }
  };
  A.confirm = function (msg, okText, cb, noText, mood) {
    A.modal((mood ? Mascot.owl({ mood: mood }) : "") + '<p style="color:var(--ink);font-size:1rem">' + msg + '</p><div class="btns"><button class="btn ghost" data-act="modalNo">' + h(noText || "Vazgeç") + '</button><button class="btn" data-act="modalOk">' + h(okText || "Tamam") + "</button></div>", cb);
  };
  A.modalIsOpen = function () { return !!$modal.innerHTML; };
  A.act.modalOk = function () { var cb = modalCb; modalNo = null; closeModal(); if (cb) cb(); };
  A.act.modalNo = function () { closeModal(); };
  A.act.modalBg = function (d, el, ev) { if (ev.target === el) closeModal(); };

  var toastT = null;
  A.toast = function (msg) {
    var old = document.querySelector(".toast"); if (old) old.remove();
    var t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); t.textContent = msg;
    document.body.appendChild(t); clearTimeout(toastT); toastT = setTimeout(function () { t.remove(); }, 2600);
  };
  A.confetti = function (n) {
    if (A.reduced()) return;
    var root = document.getElementById("fx-root"), cols = ["#F5B83D", "#4F46E5", "#22C55E", "#F43F5E", "#06B6D4", "#A855F7"];
    for (var i = 0; i < (n || 60); i++) {
      var p = document.createElement("i"); p.className = "confetti";
      p.style.left = Math.random() * 100 + "vw"; p.style.background = cols[i % cols.length];
      p.style.animationDuration = (1.4 + Math.random() * 1.4) + "s"; p.style.animationDelay = Math.random() * 0.3 + "s";
      p.style.transform = "rotate(" + Math.random() * 360 + "deg)";
      root.appendChild(p);
    }
    setTimeout(function () { root.innerHTML = ""; }, 3400);
  };

  /** Seviye, rozet ve seri kutlamalarını uygun anda (modal yokken, sınav dışında) sırayla göster. */
  A.flushCelebrations = function () {
    var c = A.cur();
    if (!pending.length || A.modalIsOpen() || (c && (c.exam || c.name === "quiz" && !c.done))) return;
    var e = pending.shift(), P = A.P(), av = P ? P.avatar : {};
    if (e.type === "level") {
      A.sfx.win(); A.confetti(80);
      A.modal(Mascot.owl({ mood: "party", color: av.color, acc: av.acc, cls: "jump" }) + "<h2>Seviye " + e.level + "!</h2><p>Yeni unvanın: <b>" + h(A.levelName(e.level)) + "</b>. Rotanda bir basamak daha yukarıdasın.</p>" +
        '<div class="btns"><button class="btn" data-act="modalOk">Devam</button></div>');
    } else if (e.type === "badge") {
      A.sfx.win(); A.confetti(50);
      A.modal('<div class="badge" style="border:0;box-shadow:none"><div class="md popin" style="width:84px;height:84px;font-size:2.6rem">' + e.badge.icon + "</div></div><h2>Yeni rozet: " + h(e.badge.title) + "</h2><p>" + h(e.badge.description) + "</p>" +
        '<div class="btns"><button class="btn" data-act="modalOk">Harika</button></div>');
    } else if (e.type === "streak") {
      A.sfx.win();
      A.modal(Mascot.owl({ mood: "party", color: av.color, acc: av.acc }) + "<h2>" + e.days + " gündür buradasın</h2><p>Düzenli çalışmak LGS'de en büyük avantaj. Böyle devam.</p>" +
        '<div class="btns"><button class="btn" data-act="modalOk">Devam</button></div>');
    } else if (e.type === "restart") {
      A.modal(Mascot.owl({ mood: "cheer", color: av.color, acc: av.acc }) + "<h2>Yeni seri başladı</h2><p>Arada boşluk olması normal. Önemli olan geri dönmek ve bugün buradasın. En uzun serin: <b>" + e.best + " gün</b>.</p>" +
        '<div class="btns"><button class="btn" data-act="modalOk">Hadi başlayalım</button></div>');
    }
  };

  // ---------- Olaylar ----------
  document.addEventListener("click", function (ev) {
    var el = ev.target.closest("[data-act]");
    if (!el || el.disabled) return;
    var fn = A.act[el.getAttribute("data-act")];
    if (fn) { ev.preventDefault(); fn(el.dataset, el, ev); }
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape") A.back();
    if (ev.key === "Enter" && ev.target && ev.target.getAttribute && ev.target.getAttribute("data-enter")) {
      var fn = A.act[ev.target.getAttribute("data-enter")]; if (fn) { ev.preventDefault(); fn(ev.target.dataset, ev.target, ev); }
    }
  });
  // Canlı alanlar (kaydırıcı, sayı kutusu): CSP satır içi oninput'a izin vermediği için data-input ile bağlanır
  document.addEventListener("input", function (ev) {
    var a = ev.target && ev.target.getAttribute && ev.target.getAttribute("data-input");
    if (a && A.act[a]) A.act[a](ev.target.dataset, ev.target, ev);
  });
  A.act.back = function () { A.back(); };
  A.act.tab = function (d) { A.tab(d.t); };

  // Dışa açık yardımcılar
  A.h = h; A.fmt = fmt; A.shuffle = shuffle; A.rnd = rnd; A.mmss = mmss; A.today = today; A.addDays = addDays;
  A.daysBetween = daysBetween; A.weekStart = weekStart; A.lower = lower; A.trFold = trFold; A.uid = uid;

  /** Sunucu senkronizasyonu için ilerlemeyi ortak formata (docs/data-formats.md §5) çevirir. */
  A.progressJSON = function () {
    var P = A.P(), pr = A.prog(), L = levelInfo(pr.xp).level;
    return { userId: P.id, streakDays: pr.streakDays, lastActiveDate: pr.lastActiveDate, xp: pr.xp, level: L,
      weeklyGoal: { targetQuestions: P.weeklyTarget, done: pr.weekly.done },
      topicProgress: Object.keys(pr.topicProgress).map(function (k) { var t = pr.topicProgress[k]; return { topicId: k, correct: t.correct, wrong: t.wrong, lastStudiedAt: t.lastStudiedAt }; }),
      wrongNotebook: pr.wrongNotebook.slice(), badges: pr.badges.slice() };
  };
})();
