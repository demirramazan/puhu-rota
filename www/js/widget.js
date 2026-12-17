/* Android ana ekran widget'ı: özet veriyi köprüye gönderir, widget'a dokunulunca ilgili ekranı açar.
   Veri: ad, seri, son aktif gün, sınav tarihi, bugünün görev sayısı, Günün Challenge'ı durumu, tekrar zamanı gelen konu.
   Widget gün değişimini kendisi hesaplar (RotaWidget.java). Tarayıcıda Android köprüsü olmadığından hiçbir şey yapmaz. */
(function () {
  "use strict";
  var A = window.App;
  function bridge(fn) { try { return window.Android && typeof Android[fn] === "function"; } catch (e) { return false; } }
  function payload() {
    var P = A.P(); if (!P) return null;
    var pr = A.prog(), ch = pr.ch || {}, t = A.today(), day = ch.days && ch.days[ch.lastDay];
    var tasks = ["quiz", "learn", "act"].filter(function (k) { return A.taskDone(k); }).length;
    var due = A.track ? A.track.due(1)[0] : null;
    return {
      name: String(P.name || "").slice(0, 30), streak: pr.streakDays || 0, lastActive: pr.lastActiveDate || "",
      exam: P.examDate || A.DEFAULT_EXAM_DATE, d: t, tasks: tasks,
      chDay: ch.lastDay || "", chScore: day ? day.score : 0, chStreak: ch.streak || 0,
      due: due ? due.title : ""
    };
  }
  var last = "", tm = null;
  function sync() {
    tm = null; if (!bridge("widgetUpdate")) return;
    var p = payload(); if (!p) return;
    var s = JSON.stringify(p); if (s === last) return;
    last = s; try { Android.widgetUpdate(s); } catch (e) { }
  }
  A.widgetSync = sync;
  var save = A.save;
  A.save = function () { save.apply(this, arguments); if (!tm) tm = setTimeout(sync, 1200); };
  // uygulamadan çıkarken son durumu hemen gönder
  var st = window.onAppState;
  window.onAppState = function (s) { if (st) st(s); if (s === "hide") sync(); };

  function openTarget(t) {
    if (!A.P()) return;
    if (t === "challenge") { A.reset({ name: "home" }); A.go({ name: "challenge" }); }
    else if (t === "home") A.reset({ name: "home" });
  }
  window.onOpenTarget = function (t) {
    var c = A.cur(); if (c && (c.exam || c.name === "chq")) return; // sınav ya da challenge sürerken bölme
    openTarget(t);
  };
  try { if (bridge("takeOpen")) { var t0 = Android.takeOpen(); if (t0) openTarget(t0); } } catch (e) { }
  setTimeout(sync, 800);
})();
