/* Takip: izlendi / çalışıldı / pekişti / tekrar zamanı işaretleri.
   - Video: oynatıcı en az 60 saniye açık kalınca "izlendi" sayılır; kartın altındaki düğmeyle elle de işaretlenir/kaldırılır.
   - Konu: anlatımın sonuna kadar okunması (en az 15 sn sayfada kalınarak), Puhu Anlatıyor dersinin sonuna gelinmesi
     ya da konunun bir videosunun izlenmesi "çalışıldı" sayar. Konu testinde güçlü olunca "pekişti" olur.
   - Son çalışmanın üzerinden 21 gün geçince konu "tekrar zamanı"na düşer (aralıklı tekrar).
   Veriler cihazda, öğrencinin ilerleme kaydında tutulur (readTopics, videosWatched, topicProgress). */
(function () {
  "use strict";
  var R = window.ROTA, A = window.App, h = A.h, ACT = A.act;
  var REVIEW_DAYS = 21, WATCH_SEC = 60;

  function topicVideoIds(t) {
    var ids = t.sections.filter(function (s) { return s.type === "video" && s.youtubeId; }).map(function (s) { return s.youtubeId; });
    R.videos.solutions.forEach(function (v) { if (v.topicId === t.id && v.v) ids.push(v.v); });
    return ids;
  }
  function maxDate(a, b) { return !a ? (b || "") : !b ? a : (a > b ? a : b); }
  /** Konunun en son çalışıldığı gün (okuma, Puhu dersi, video). */
  function studied(id) {
    var t = R.topicById(id), pr = A.prog(), d = pr.readTopics[id] || "";
    if (t) topicVideoIds(t).forEach(function (v) { d = maxDate(d, pr.videosWatched[v]); });
    return d;
  }
  var STATES = {
    yok: { icon: "○", label: "Başlanmadı" },
    calisildi: { icon: "📖", label: "Çalışıldı" },
    pekisti: { icon: "✅", label: "Pekişti" },
    tekrar: { icon: "🔁", label: "Tekrar zamanı" }
  };
  function state(id) {
    var s = studied(id), tp = A.prog().topicProgress[id], m = A.mastery(id).m;
    var last = maxDate(s, tp && tp.lastStudiedAt ? tp.lastStudiedAt.slice(0, 10) : "");
    var k = !last ? "yok" : A.daysBetween(last, A.today()) >= REVIEW_DAYS ? "tekrar" : m === 3 ? "pekisti" : "calisildi";
    return { k: k, icon: STATES[k].icon, label: STATES[k].label, date: last, days: last ? A.daysBetween(last, A.today()) : null };
  }
  function tag(id) {
    var s = state(id);
    return '<span class="tstate s-' + s.k + '" title="' + h(s.label + (s.date ? " · son çalışma " + s.date : "")) + '">' + s.icon + " " + s.label + "</span>";
  }
  /** Tekrar zamanı gelen konular: en eski önce. */
  function due(limit) {
    return R.topics.filter(function (t) { return t.status === "published" && state(t.id).k === "tekrar"; })
      .sort(function (a, b) { return state(a.id).date < state(b.id).date ? -1 : 1; }).slice(0, limit || 5);
  }
  function conquered(id) { var ch = A.prog().ch; return !!(ch && ch.conq && ch.conq[id]); }

  A.track = { state: state, tag: tag, due: due, studied: studied, conquered: conquered, STATES: STATES, REVIEW_DAYS: REVIEW_DAYS };

  // ---------- Konu: anlatımın sonu görülünce otomatik "çalışıldı" ----------
  var obs = null, openAt = 0, endSeen = false, readTimer = null;
  function autoRead(id) {
    var pr = A.prog(), c = A.cur();
    if (!c || c.name !== "topic" || c.id !== id || pr.readTopics[id]) return;
    A.markRead(id); A.markTask("learn"); A.checkBadges();
    A.toast("📖 Konu çalışıldı olarak işaretlendi · +5 XP");
    var b = document.querySelector('[data-act="markRead"]');
    if (b) { b.outerHTML = '<button class="btn ghost" disabled>✓ Okundu</button>'; }
  }
  var afterTopic = A.after.topic;
  A.after.topic = function (c) {
    if (afterTopic) afterTopic(c);
    if (obs) { obs.disconnect(); obs = null; } clearTimeout(readTimer);
    if (A.prog().readTopics[c.id] || !("IntersectionObserver" in window)) return;
    var end = document.querySelector(".card.lesson .src"); if (!end) return;
    openAt = Date.now(); endSeen = false;
    obs = new IntersectionObserver(function (es) {
      if (!es.some(function (e) { return e.isIntersecting; })) return;
      endSeen = true;
      var wait = 15000 - (Date.now() - openAt);
      if (wait <= 0) autoRead(c.id); else { clearTimeout(readTimer); readTimer = setTimeout(function () { autoRead(c.id); }, wait); }
    });
    obs.observe(end);
  };
  var leaveTopic = A.leave.topic;
  A.leave.topic = function (c) { if (obs) { obs.disconnect(); obs = null; } clearTimeout(readTimer); return leaveTopic ? leaveTopic(c) : undefined; };

  // ---------- Video: 60 sn açık kalınca "izlendi" ----------
  var play = ACT.playInline;
  ACT.playInline = function (d, el) {
    var wrap = el.parentNode, key = d.v || d.l;
    play(d, el);
    if (!key || A.prog().videosWatched[key]) return;
    setTimeout(function () {
      if (!wrap.isConnected || !wrap.classList.contains("playing")) return;
      A.prog().videosWatched[key] = A.today(); A.save();
      var t = R.topics.filter(function (x) { return topicVideoIds(x).indexOf(key) >= 0; })[0];
      A.toast("✓ Video izlendi olarak işaretlendi" + (t ? " · " + t.title + " çalışıldı" : ""));
    }, WATCH_SEC * 1000);
  };
  // Elle işaretleme / işareti kaldırma (video kartının altındaki küçük düğme)
  ACT.vidMark = function (d) {
    var pr = A.prog();
    if (pr.videosWatched[d.v]) { delete pr.videosWatched[d.v]; A.toast("İzlendi işareti kaldırıldı"); }
    else { pr.videosWatched[d.v] = A.today(); A.markTask("learn"); A.toast("✓ İzlendi olarak işaretlendi"); }
    A.save(); A.render();
  };
  /** Video kartına izlendi işareti: app.js'teki A.videoCard çıktısına eklenir. */
  var card = A.videoCard;
  A.videoCard = function (it, c) {
    var key = it.v || it.list, html = card(it, c);
    if (!key) return html;
    var w = A.prog().videosWatched[key];
    return html.replace(/<\/div>$/, '<button class="vmark' + (w ? " on" : "") + '" data-act="vidMark" data-v="' + h(key) + '" aria-pressed="' + !!w + '">' +
      (w ? "✓ İzlendi · " + h(w.split("-").reverse().slice(0, 2).join(".")) : "○ İzledim olarak işaretle") + "</button></div>");
  };
})();
