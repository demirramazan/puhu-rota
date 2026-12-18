/* Ekranlar: tanışma (onboarding), Bugün, Dersler, konu anlatımı, Rotam, Profil ve ayarlar, veli ekranı,
   yanlış defteri, video kütüphanesi, odak oturumu, kaynaklar. Test/deneme/etkinlik/sohbet ayrı dosyalardadır. */
(function () {
  "use strict";
  var R = window.ROTA, A = window.App, h = A.h, fmt = A.fmt;
  var V = A.views, ACT = A.act;

  // ---------- Ortak parçalar ----------
  function av() { var P = A.P(); return P ? P.avatar : { color: "gece", acc: "yok" }; }
  function owl(mood, cls, style) { var a = av(); var o = Mascot.owl({ mood: mood, color: a.color, acc: a.acc, cls: cls }); return style ? o.replace('class="owl', 'style="' + style + '" class="owl') : o; }
  A.owl = owl;
  function masteryTag(id) { var m = A.mastery(id), M = A.MASTERY[m.m]; return '<span class="mastery m' + m.m + '" title="Konu durumu: ' + M.label + '">' + M.icon + " " + M.label + "</span>"; }
  A.masteryTag = masteryTag;
  function subjIco(k, size) { var S = R.subject(k); return '<span class="sico" style="--c:' + R.color(k) + (size ? ";width:" + size + "px;height:" + size + "px" : "") + '" aria-hidden="true">' + h(S ? S.ico : "?") + "</span>"; }
  A.subjIco = subjIco;
  A.openUrl = function (u) {
    try { if (window.Android && Android.openUrl) { Android.openUrl(u); return; } } catch (e) { }
    window.open(u, "_blank", "noopener");
  };
  ACT.open = function (d) { A.openUrl(d.u); };
  A.embedUrl = function (it) {
    var p = "rel=0&playsinline=1&modestbranding=1&iv_load_policy=3&hl=tr";
    return it.list ? "https://www.youtube-nocookie.com/embed/videoseries?list=" + encodeURIComponent(it.list) + "&" + p
      : "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(it.v) + "?" + p + "&autoplay=1";
  };
  A.iframe = function (it) {
    return '<div class="video"><iframe src="' + h(A.embedUrl(it)) + '" title="' + h(it.t || "Video") + '" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></div>';
  };
  /** Video kartı: dokununca yerinde oynar (sayfa açılırken onlarca iframe yüklenmez). */
  A.videoCard = function (it, c) {
    return '<div class="vwrap"><button class="vcard" style="--c:' + (c || "var(--brand)") + '" data-act="playInline" data-v="' + h(it.v || "") + '" data-l="' + h(it.list || "") + '" data-t="' + h(it.t) + '">' +
      (it.v ? '<span class="vthumb" aria-hidden="true"><img src="https://i.ytimg.com/vi/' + encodeURIComponent(it.v) + '/mqdefault.jpg" alt="" loading="lazy" decoding="async"><i>▶</i></span>' : '<span class="vplay" aria-hidden="true">▶</span>') + '<span class="grow"><b>' + h(it.t) + "</b><small>" + h(it.a || "") + (it.views ? " · " + h(it.views) + " izlenme" : "") + (it.list ? " · oynatma listesi" : "") + "</small>" + (it.k === "soru" ? '<span class="tag vk">Soru çözümü</span>' : "") + "</span></button></div>";
  };
  /** Aynı anda tek video: yenisi açılınca oynayan diğer videolar kapanır ve kartına döner. */
  A.stopVideos = function (except) {
    [].forEach.call(document.querySelectorAll(".vwrap.playing"), function (w) {
      if (w === except || w.__card == null) return;
      w.innerHTML = w.__card; w.classList.remove("playing");
    });
  };
  ACT.playInline = function (d, el) {
    var it = d.l ? { list: d.l, t: d.t } : { v: d.v, t: d.t }, wrap = el.parentNode;
    A.stopVideos(wrap);
    wrap.__card = wrap.innerHTML; wrap.classList.add("playing");
    wrap.innerHTML = A.iframe(it) + '<p class="src">' + h(d.t) + "</p>";
    var pr = A.prog(); pr.videosWatched[d.v || d.l] = A.today(); A.markTask("learn");
  };
  function sec(title, right) { return '<div class="sec"><h2>' + title + "</h2>" + (right || "") + "</div>"; }
  A.sec = sec;
  function examDateLabel() {
    var P = A.P(), d = (P && P.examDate) || A.DEFAULT_EXAM_DATE, p = d.split("-");
    var ay = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"][+p[1] - 1];
    return +p[2] + " " + ay + " " + p[0] + (d === A.DEFAULT_EXAM_DATE && !A.EXAM_DATE_OFFICIAL ? " (tahmini)" : "");
  }
  A.examDateLabel = examDateLabel;
  function dailyReading() {
    var list = R.games.filter(function (g) { return g.type === "reading"; });
    var n = A.daysBetween("2026-01-01", A.today());
    return list[((n % list.length) + list.length) % list.length];
  }
  A.dailyReading = dailyReading;

  // ---------- Tanışma (onboarding) ----------
  var OB_STEPS = 6;
  V.onboard = function (c) {
    var d = c.d = c.d || { name: "", avatar: { color: "gece", acc: "yok" }, school: "", targetNet: 60, dailyQuestions: 20, studyDays: 6, weeklyTarget: 120, weakSubjects: [], examDate: A.DEFAULT_EXAM_DATE };
    var s = c.step || 0, steps = "";
    for (var i = 0; i < OB_STEPS; i++) steps += '<i class="' + (i <= s ? "on" : "") + '"></i>';
    var body = "", title = "", lead = "", next = "Devam";
    if (s === 0) {
      return { noNav: true, html: '<main class="ob ob-hero">' + Mascot.owl({ mood: "happy", cls: "bob" }).replace('class="owl', 'style="width:150px;margin:30px auto 10px" class="owl') +
        '<h1 class="center">Puhu Rota</h1><p class="lead center">LGS yolculuğunda sana özel bir rota. Konu anlatımları, LGS formatında denemeler, MEB\'in geçmiş sınavları ve her gün biraz daha ileri götüren küçük hedefler.</p>' +
        '<ul class="ob-feat"><li><b>Kişisel rota</b> Eksik konularını bulur, her gün ne çalışacağını önerir.</li><li><b>Gerçek LGS deneyimi</b> 75 + 80 dakikalık oturumlar, net hesabı, geçmiş yılların kitapçıkları.</li><li><b>İlerlemeni gör</b> Seri, seviye, rozetler ve hedef netine kalan mesafe.</li></ul>' +
        '<div class="grow"></div>' + (A.db().order.length ? '<button class="btn ghost block" data-act="obCancel" style="margin-bottom:10px">Vazgeç</button>' : "") +
        '<button class="btn block" data-act="obNext">Rotamı oluştur</button></main>' };
    }
    if (s === 1) {
      title = "Seni tanıyalım"; lead = "Adın ve baykuşun yalnızca bu cihazda saklanır.";
      var cols = Object.keys(Mascot.COLORS).map(function (k) { return '<button class="av ' + (d.avatar.color === k ? "on" : "") + '" data-act="obColor" data-k="' + k + '" aria-label="' + Mascot.COLOR_NAMES[k] + ' renk" aria-pressed="' + (d.avatar.color === k) + '">' + Mascot.owl({ mood: "happy", color: k, acc: d.avatar.acc }) + "</button>"; }).join("");
      var accs = Mascot.ACCS.map(function (k) { return '<button class="chip ' + (d.avatar.acc === k ? "on" : "") + '" data-act="obAcc" data-k="' + k + '" aria-pressed="' + (d.avatar.acc === k) + '">' + Mascot.ACC_NAMES[k] + "</button>"; }).join("");
      body = '<div class="field"><label for="ob-name">Adın ya da takma adın</label><input id="ob-name" maxlength="20" autocomplete="off" value="' + h(d.name) + '" placeholder="Örn. Deniz" data-enter="obNext"></div>' +
        '<div class="field"><label>Baykuşunun rengi</label><div class="avatars">' + cols + "</div></div>" +
        '<div class="field"><label>Aksesuar</label><div class="chips">' + accs + "</div></div>";
    } else if (s === 2) {
      title = "Hedefin ne?"; lead = "Hedef koymak motivasyonu artırır; istediğin zaman değiştirebilirsin.";
      body = '<div class="field"><label for="ob-school">Hedef lisen (isteğe bağlı)</label><input id="ob-school" maxlength="40" value="' + h(d.school) + '" placeholder="Örn. Fen Lisesi"></div>' +
        '<div class="field"><label for="ob-net">Hedef net: <b id="ob-net-v">' + d.targetNet + "</b> / 90</label>" +
        '<input id="ob-net" class="range" type="range" min="20" max="90" step="1" value="' + d.targetNet + '" data-input="netLive"></div>' +
        '<p class="muted small">LGS\'de 90 soru vardır. Her 3 yanlış 1 doğruyu götürür: Net = Doğru − Yanlış ÷ 3.</p>';
    } else if (s === 3) {
      title = "Günlük tempon"; lead = "Az ama her gün çalışmak, bir günde çok çalışmaktan daha etkilidir.";
      body = goalFields(d, "ob");
    } else if (s === 4) {
      title = "Hangi derslerde zorlanıyorsun?"; lead = "Rotan önce bu derslerdeki konuları önerecek. Birden fazla seçebilirsin.";
      body = '<div class="chips">' + R.subjects.map(function (S) { var on = d.weakSubjects.indexOf(S.key) >= 0; return '<button class="chip ' + (on ? "on" : "") + '" style="--c:' + R.color(S.key) + '" data-act="obWeak" data-k="' + S.key + '" aria-pressed="' + on + '">' + subjIco(S.key, 22) + h(S.short) + "</button>"; }).join("") + "</div>";
    } else if (s === 5) {
      title = "Sınav tarihi"; lead = A.EXAM_DATE_OFFICIAL ? "MEB, LGS'nin tarihini açıkladı. Tarih değişirse Profil'den güncelleyebilirsin." : "LGS tarihi her yıl MEB tarafından açıklanır. Açıklanınca buradan ya da Profil'den güncelleyebilirsin.";
      next = "Rotamı başlat";
      body = '<div class="field"><label for="ob-date">LGS tarihi</label><input id="ob-date" type="date" value="' + h(d.examDate) + '"></div>' +
        '<div class="card">' + '<div class="row">' + Mascot.owl({ mood: "cheer", color: d.avatar.color, acc: d.avatar.acc }).replace('class="owl', 'style="width:70px" class="owl') +
        '<div class="grow"><b>' + h(d.name || "Öğrenci") + '</b><p class="muted small">Hedef: ' + h(d.school || "LGS") + " · " + d.targetNet + " net<br>Günde " + d.dailyQuestions + " soru · haftada " + d.dailyQuestions * d.studyDays + " soru</p></div></div></div>";
    }
    return { noNav: true, html: '<main class="ob"><div class="row"><button class="icon-btn" data-act="obBack" aria-label="Geri">' + A.icon("back") + '</button><div class="steps grow" style="margin:0" aria-label="Adım ' + s + " / " + (OB_STEPS - 1) + '">' + steps + "</div></div>" +
      '<h1 style="margin-top:18px">' + title + '</h1><p class="lead">' + lead + '</p><div class="body">' + body + '</div><button class="btn block" data-act="obNext">' + next + "</button></main>" };
  };
  // ---------- Günlük / haftalık hedef seçimi (tanışma ve profil düzenleme ortak) ----------
  var DAILY = [10, 20, 40, 60, 100, 150, 200, 300];
  function goalHint(n) {
    var m = Math.round(n * 1.5), t = m >= 60 ? Math.floor(m / 60) + " saat" + (m % 60 ? " " + (m % 60) + " dk" : "") : m + " dk";
    var s = n <= 20 ? "Alışkanlık kurmak için iyi bir başlangıç." : n <= 60 ? "Düzenli bir LGS temposu." : n <= 150 ? "Yoğun tempo. Yanlışlarını incelemeye de zaman ayır." : "Çok yoğun tempo. Sayıdan çok yanlışlarını anlamak net kazandırır; mola vermeyi unutma.";
    return "Günde yaklaşık " + t + " soru çözümü. " + s;
  }
  function goalFields(d, pre) {
    var custom = d.customDaily || DAILY.indexOf(d.dailyQuestions) < 0;
    return '<div class="field"><label>Günde kaç soru?</label><div class="chips">' + DAILY.map(function (n) {
      return '<button class="chip ' + (!custom && d.dailyQuestions === n ? "on" : "") + '" data-act="' + pre + 'Daily" data-n="' + n + '" aria-pressed="' + (!custom && d.dailyQuestions === n) + '">' + n + "</button>";
    }).join("") + '<button class="chip ' + (custom ? "on" : "") + '" data-act="' + pre + 'Custom" aria-pressed="' + custom + '">Başka</button></div>' +
      (custom ? '<input id="ob-daily" type="number" min="5" max="500" step="5" inputmode="numeric" value="' + d.dailyQuestions + '" aria-label="Günlük soru sayısı (5-500)" data-input="dailyLive" style="margin-top:4px">' : "") +
      '<small class="muted" id="ob-hint">' + goalHint(d.dailyQuestions) + "</small></div>" +
      '<div class="field"><label>Haftada kaç gün çalışacaksın?</label><div class="chips">' + [5, 6, 7].map(function (n) {
        return '<button class="chip ' + (d.studyDays === n ? "on" : "") + '" data-act="' + pre + 'Days" data-n="' + n + '" aria-pressed="' + (d.studyDays === n) + '">' + (n === 7 ? "Her gün" : n + " gün") + "</button>";
      }).join("") + '</div><small class="muted">Haftalık hedef: <b id="ob-week">' + d.dailyQuestions * d.studyDays + " soru</b></small></div>";
  }
  function clampDaily(v) { v = Math.round(+v || 0); return Math.max(5, Math.min(500, v)); }
  ACT.netLive = function (d, el) { var v = document.getElementById("ob-net-v"); if (v) v.textContent = el.value; };
  ACT.dailyLive = function (d, el) {
    var c = A.cur(); if (!c.d) return; var n = clampDaily(el.value);
    var hint = document.getElementById("ob-hint"), wk = document.getElementById("ob-week");
    if (hint) hint.textContent = goalHint(n); if (wk) wk.textContent = n * c.d.studyDays + " soru";
  };
  function obRead(c) {
    var d = c.d, e;
    if ((e = document.getElementById("ob-daily"))) d.dailyQuestions = clampDaily(e.value);
    d.studyDays = d.studyDays || 6; d.weeklyTarget = d.dailyQuestions * d.studyDays;
    if ((e = document.getElementById("ob-name"))) d.name = e.value.trim().slice(0, 20);
    if ((e = document.getElementById("ob-school"))) d.school = e.value.trim().slice(0, 40);
    if ((e = document.getElementById("ob-net"))) d.targetNet = +e.value;
    if ((e = document.getElementById("ob-date")) && /^\d{4}-\d{2}-\d{2}$/.test(e.value)) d.examDate = e.value;
  }
  ACT.obNext = function () {
    var c = A.cur(); obRead(c); var s = c.step || 0;
    if (s === 1 && !c.d.name) { A.toast("Sana nasıl seslenelim? Bir ad yaz."); var i = document.getElementById("ob-name"); if (i) i.focus(); return; }
    if (s >= OB_STEPS - 1) {
      A.createProfile(c.d); A.ensureDay(); A.save(); A.sfx.win();
      A.reset({ name: "home" });
      A.modal(owl("party", "jump") + "<h2>Rotan hazır, " + h(c.d.name) + "!</h2><p>Her gün küçük bir görev seni bekleyecek. İlk adım: Bugün ekranındaki günün testi.</p><div class=\"btns\"><button class=\"btn\" data-act=\"modalOk\">Başlayalım</button></div>");
      return;
    }
    c.step = s + 1; A.render(true);
  };
  ACT.obBack = function () { var c = A.cur(); obRead(c); if (c.step > 0) { c.step--; A.render(true); } };
  ACT.obCancel = function () { A.reset({ name: "profile" }); };
  function obSet(fn) { var c = A.cur(); obRead(c); fn(c.d); A.render(); }
  ACT.obColor = function (d) { obSet(function (x) { x.avatar.color = d.k; }); };
  ACT.obAcc = function (d) { obSet(function (x) { x.avatar.acc = d.k; }); };
  ACT.obDaily = function (d) { obSet(function (x) { x.dailyQuestions = +d.n; x.customDaily = false; x.weeklyTarget = x.dailyQuestions * x.studyDays; }); };
  ACT.obCustom = function () { obSet(function (x) { x.customDaily = true; }); var i = document.getElementById("ob-daily"); if (i) { i.focus(); i.select(); } };
  ACT.obDays = function (d) { obSet(function (x) { x.studyDays = +d.n; x.weeklyTarget = x.dailyQuestions * x.studyDays; }); };
  ACT.obWeak = function (d) { obSet(function (x) { var i = x.weakSubjects.indexOf(d.k); if (i >= 0) x.weakSubjects.splice(i, 1); else x.weakSubjects.push(d.k); }); };
  A.leave.onboard = function (c) { if (c.step > 0) { ACT.obBack(); return false; } };

  function toOnboard() { setTimeout(function () { A.reset({ name: "onboard", step: 0 }); }, 0); return { noNav: true, html: "<main></main>" }; }
  // ---------- Bugün (ana ekran) ----------
  function greeting() { var hr = new Date().getHours(); return hr < 5 ? "İyi geceler" : hr < 12 ? "Günaydın" : hr < 18 ? "Merhaba" : "İyi akşamlar"; }
  function lastFullExam() { var ex = A.prog().exams.filter(function (e) { return e.full; }); return ex[ex.length - 1]; }
  function puhuSays() {
    var P = A.P(), pr = A.prog(), g = A.dailyGoal();
    var done = ["quiz", "learn", "act"].filter(A.taskDone).length, days = A.daysToExam(), weak = A.weakTopics(1)[0];
    if (g.answered > 0 && !g.done && g.answered * 2 >= g.goal) return "Günlük hedefinin yarısını geçtin: " + g.left + " soru kaldı. Kısa bir mola verip devam edebilirsin.";
    if (done === 3) return "Bugünün rotasını tamamladın. Dinlenmek de çalışmanın bir parçası; yarın görüşürüz.";
    if (days > 0 && days <= 30) return "Son düzlüktesin. Deneme çöz, yanlışlarını tekrar et: bu ikili en çok net kazandırır.";
    if (pr.streakDays >= 3 && done === 0) return pr.streakDays + " gündür buradasın. Seriyi bugün de sürdürmek için tek bir test yeter.";
    if (weak) return "Bugün <b>" + h(weak.t.title) + "</b> konusuna 15 dakika ayırmaya ne dersin? En hızlı net artışı eksik konulardan gelir.";
    if (!pr.answered) return "İlk günün! Günün testiyle başla; ben de seviyeni öğreneyim.";
    var tips = ["Paragraf sorularında önce soru kökünü oku, sonra metne dön.", "Yanlış defterindeki her soru, sınavda kazanılacak bir net demek.", "25 dakika odak, 5 dakika mola: Odak Oturumu'nu dene.", "Bir konuyu bitirince hemen test çözmek öğrendiğini kalıcı yapar."];
    return tips[new Date().getDate() % tips.length];
  }
  function weekBars() {
    var pr = A.prog(), ws = A.weekStart(A.today()), names = ["Pt", "Sa", "Ça", "Pe", "Cu", "Ct", "Pz"], vals = [], max = 1;
    for (var i = 0; i < 7; i++) { var d = A.addDays(ws, i), v = (pr.history[d] || {}).q || 0; vals.push({ d: d, v: v, n: names[i] }); max = Math.max(max, v); }
    return '<div class="week" role="img" aria-label="Bu hafta günlere göre çözülen soru sayısı: ' + vals.map(function (x) { return x.n + " " + x.v; }).join(", ") + '">' + vals.map(function (x) {
      return '<div class="' + (x.d === A.today() ? "today" : "") + '"><em>' + (x.v || "") + '</em><i style="height:' + Math.max(4, Math.round(x.v / max * 56)) + 'px"></i><small>' + x.n + "</small></div>";
    }).join("") + "</div>";
  }
  V.home = function () {
    var P = A.P(); if (!P) return toOnboard();
    A.ensureDay();
    var pr = A.prog(), L = A.levelInfo(pr.xp), days = A.daysToExam(), tasks = {}, g = A.dailyGoal();
    ["quiz", "learn", "act"].forEach(function (k) { tasks[k] = A.taskDone(k); });
    var reading = dailyReading(), weak = A.weakTopics(3);
    var learnT = (weak[0] && weak[0].t) || R.topicById(pr.lastTopic) || R.topics[0];
    var T = [
      { k: "quiz", t: "Günlük hedef: " + Math.min(g.answered, g.goal) + " / " + g.goal + " soru", s: g.done ? (g.answered > g.goal ? "Hedefi " + (g.answered - g.goal) + " soru aştın. Fazlası serbest çalışma." : "Hedef tamam. İstersen yeni bir set çöz.") : "Sıradaki set: " + A.dailySetSize() + " soru · eksiklerine göre karışık", act: "dailyQuiz", bar: g.pct },
      { k: "learn", t: "Konu çalış: " + learnT.title, s: "Anlatımı oku ya da videoyu izle", act: "topic", id: learnT.id },
      { k: "act", t: "Günün paragrafı: " + reading.title, s: "Okuma hızı + 3 anlama sorusu", act: "startAct", id: reading.id }
    ];
    var done = T.filter(function (t) { return tasks[t.k]; }).length;
    var wk = pr.weekly.done, wpct = Math.round(wk / P.weeklyTarget * 100), last = lastFullExam();
    var html = '<main><section class="hero"><div class="row">' + owl(done === 3 ? "party" : "happy", "bob", "width:66px;flex:none") +
      '<div class="grow"><p class="hello">' + greeting() + ", " + h(P.name) + '</p><p class="sub">' + (P.school ? "Hedef: " + h(P.school) + " · " : "") + "hedef net " + P.targetNet + "</p></div></div>" +
      '<div class="pills"><span class="pill ghost" title="Üst üste çalışılan gün">🔥 ' + pr.streakDays + ' gün seri</span><span class="pill ghost">⭐ Seviye ' + L.level + " · " + h(A.levelName(L.level)) + '</span><span class="pill ghost">' + pr.xp + " XP</span></div>" +
      '<div class="count"><div><b>' + days + '</b></div><div class="grow"><small>gün kaldı · LGS ' + h(examDateLabel()) + "</small>" +
      '<div class="lvl"><div class="lvl-bar"><i style="width:' + L.pct + '%"></i></div><small><span>Seviye ' + (L.level + 1) + "'e</span><span>" + L.cur + " / " + L.need + " XP</span></small></div></div></div>" +
      '<p class="say" style="margin-top:14px">' + puhuSays() + "</p></section>" +
      '<div class="wrap">' + sec("Bugünün rotası", '<span class="muted small">' + done + "/3</span>") +
      '<div class="card mission"><div class="mhead">' + A.ring(done / 3 * 100, 58, 7, "var(--accent)", "<b>" + done + "/3</b>", "Bugünün görevleri: " + done + " / 3 tamamlandı") +
      '<div class="grow"><b>' + (done === 3 ? "Bugünün rotası tamam! 🎉" : done ? "Harika gidiyorsun: " + (3 - done) + " görev kaldı" : "Bugün 3 küçük görev seni bekliyor") + '</b><small class="muted">Görevleri tamamladıkça halka dolar</small></div></div>' +
      '<ul class="tasks">' + T.map(function (t) {
        return '<li><button class="task ' + (tasks[t.k] ? "done" : "") + '" data-act="' + t.act + '"' + (t.id ? ' data-id="' + t.id + '"' : "") + '><span class="tick" aria-hidden="true">' + (tasks[t.k] ? "✓" : "") + '</span><span class="grow">' + h(t.t) + '<small class="muted" style="display:block;font-weight:600;text-decoration:none">' + h(t.s) + "</small>" + (t.bar != null ? '<span class="tbar" aria-hidden="true"><i style="width:' + t.bar + '%"></i></span>' : "") + '</span><span class="sr">' + (tasks[t.k] ? "tamamlandı" : "yapılmadı") + "</span></button></li>";
      }).join("") + "</ul></div>" +
      sec("Bu hafta") + '<div class="card"><div class="row">' + A.ring(wpct, 72, 8, "var(--brand)", "<b>%" + Math.min(999, wpct) + "</b>", "Haftalık hedef yüzde " + wpct) +
      '<div class="grow"><b>' + wk + " / " + P.weeklyTarget + ' soru</b><p class="muted small">' + (wk >= P.weeklyTarget ? "Haftalık hedefini tamamladın!" : "Hedefe " + (P.weeklyTarget - wk) + " soru kaldı.") + "</p></div></div>" + weekBars() + "</div>";
    if (last) {
      var diff = Math.round((P.targetNet - last.net) * 100) / 100;
      html += '<button class="card list-btn" data-act="go" data-n="rota" style="margin-top:12px"><span class="grow"><b>Son deneme: ' + last.net.toFixed(2) + ' net</b><small>' + h(last.title) + " · " + (diff > 0 ? "hedefine " + diff.toFixed(2) + " net kaldı" : "hedef netini geçtin!") + '</small></span><span class="chev">›</span></button>';
    }
    if (weak.length) {
      html += sec("Güçlendirmen gereken konular", '<button data-act="tab" data-t="rota">Harita</button>') + '<div class="list">' + weak.map(function (w) {
        return '<button class="topic" style="--c:' + R.color(w.t.subject) + '" data-act="topic" data-id="' + w.t.id + '">' + subjIco(w.t.subject) + '<span class="grow"><b>' + h(w.t.title) + "</b><small>" + h(R.subject(w.t.subject).short) + (w.m.n ? " · %" + Math.round(w.m.rate * 100) + " başarı" : " · henüz çalışılmadı") + "</small></span>" + masteryTag(w.t.id) + "</button>";
      }).join("") + "</div>";
    }
    var lvT = (weak[0] && weak[0].t) || (pr.lastTopic && R.topicById(pr.lastTopic)) || R.topics[0];
    if (lvT) html += sec("Puhu Anlatıyor") + '<button class="lv-cta" data-act="lesson" data-id="' + lvT.id + '">' + owl("happy", "", "") + '<span><b>🎬 ' + h(lvT.title) + '</b><small>Puhu kara tahtada konuşarak anlatsın, sonunda LGS tarzı soru sorsun</small></span><i>▶</i></button>';
    if (A.challenge) html += A.challenge.homeCard();
    var due = A.track ? A.track.due(3) : [];
    if (due.length) html += sec("🔁 Tekrar zamanı", '<span class="muted small">' + A.track.REVIEW_DAYS + " günü geçti</span>") + '<div class="list">' + due.map(function (t) { var s = A.track.state(t.id); return '<button class="topic" style="--c:' + R.color(t.subject) + '" data-act="topic" data-id="' + t.id + '">' + subjIco(t.subject) + '<span class="grow"><b>' + h(t.title) + "</b><small>" + h(R.subject(t.subject).short) + " · " + s.days + " gün önce çalışıldı" + '</small></span><span class="chev">›</span></button>'; }).join("") + "</div>";
    var wn = pr.wrongNotebook.length;
    html += sec("Çalışma alanı") + '<div class="qact">' +
      qa("exams", "📝", "Deneme Merkezi", "LGS formatı + MEB geçmiş sınavları", "var(--night2)") +
      qa("acts", "🧩", "Etkinlikler", "Paragraf, kavram kartları, hız turu", "var(--tr)") +
      qa("wrong", "📕", "Yanlış Defteri", wn ? wn + " soru tekrar bekliyor" : "Şu an boş", "var(--bad)") +
      qa("videos", "▶", "Video Kütüphanesi", "Konu anlatımı ve soru çözümü", "var(--eng)") +
      qa("focus", "⏱", "Odak Oturumu", "25 dk odak, 5 dk mola", "var(--sci)") +
      '<button class="qa" style="--c:var(--hist)" data-act="examStart" data-k="zor"><span class="qi" aria-hidden="true">🔥</span><b>Zorlu Deneme</b><small>LGS ayarında zor sorular</small></button></div>';
    if (pr.lastTopic && R.topicById(pr.lastTopic)) {
      var lt = R.topicById(pr.lastTopic);
      html += sec("Kaldığın yerden") + '<button class="topic" style="--c:' + R.color(lt.subject) + '" data-act="topic" data-id="' + lt.id + '">' + subjIco(lt.subject) + '<span class="grow"><b>' + h(lt.title) + "</b><small>" + h(lt.unit) + "</small></span>" + masteryTag(lt.id) + "</button>";
    }
    return html + "</div></main>";
  };
  function qa(n, ico, t, s, c) { return '<button class="qa" style="--c:' + c + '" data-act="go" data-n="' + n + '"><span class="qi" aria-hidden="true">' + ico + "</span><b>" + t + "</b><small>" + h(s) + "</small></button>"; }
  ACT.go = function (d) { A.go({ name: d.n }); };
  ACT.dailyQuiz = function () { A.startQuiz({ mode: "daily" }); };
  ACT.topic = function (d) { A.go({ name: "topic", id: d.id }); };

  // ---------- Dersler ----------
  V.subjects = function () {
    function card(S) {
      var st = A.subjectStats(S.key);
      return '<button class="subj" style="--c:' + R.color(S.key) + '" data-act="subject" data-k="' + S.key + '"><span class="ico" aria-hidden="true">' + h(S.ico) + "</span><b>" + h(S.short) + "</b><small>" + st.topics + " konu · LGS'de " + S.lgsCount + " soru</small>" +
        '<div class="bar" role="img" aria-label="' + st.strong + " / " + st.topics + ' konu güçlü"><i style="width:' + st.pct + '%"></i></div><small>' + (st.correct + st.wrong ? "%" + Math.round(st.rate * 100) + " doğru · " + st.strong + " güçlü konu" : "Henüz başlanmadı") + "</small></button>";
    }
    return '<main>' + A.header("Dersler", { noBack: true }) + '<div class="wrap">' +
      R.sessions.map(function (ss) { return sec(ss.title + ' <span class="muted small">· ' + ss.durationMinutes + " dk</span>") + '<div class="grid">' + ss.subjects.map(function (k) { return card(R.subject(k)); }).join("") + "</div>"; }).join("") +
      sec("Hızlı çalış") + '<div class="list"><button class="list-btn" data-act="mixQuiz"><span class="qi" aria-hidden="true">🔀</span><span class="grow"><b>Tüm derslerden karışık test</b><small>10 soru · anında geri bildirim</small></span><span class="chev">›</span></button>' +
      '<button class="list-btn" data-act="go" data-n="exams"><span class="qi" aria-hidden="true">📝</span><span class="grow"><b>Deneme Merkezi</b><small>LGS formatında deneme ve MEB\'in geçmiş sınavları</small></span><span class="chev">›</span></button></div></div></main>';
  };
  ACT.subject = function (d) { A.go({ name: "subject", k: d.k }); };
  ACT.mixQuiz = function () { A.startQuiz({ mode: "practice", mix: true, count: 10, title: "Karışık test" }); };

  V.subject = function (c) {
    var S = R.subject(c.k), col = R.color(c.k), st = A.subjectStats(c.k), units = {}, order = [];
    R.topicsOf(c.k).forEach(function (t) { if (!units[t.unit]) { units[t.unit] = []; order.push(t.unit); } units[t.unit].push(t); });
    var n = 0, acts = R.games.filter(function (g) { var t = g.topicId && R.topicById(g.topicId); return (t && t.subject === c.k) || g.subject === c.k; });
    var lists = R.videos.lists.filter(function (l) { return l.s === c.k; }).concat(R.videos.solutions.filter(function (l) { return l.s === c.k && l.list && !l.topicId; }));
    return "<main>" + A.header(S.name, { tint: true, c: col }) + '<div class="wrap" style="--c:' + col + '">' +
      '<div class="bigstat"><div><b>' + st.topics + '</b><small>konu</small></div><div><b>' + st.strong + '</b><small>güçlü konu</small></div><div><b>' + (st.correct + st.wrong ? "%" + Math.round(st.rate * 100) : "–") + '</b><small>doğruluk</small></div></div>' +
      order.map(function (u) {
        return sec(h(u)) + '<div class="list">' + units[u].map(function (t) {
          n++; return '<button class="topic" data-act="topic" data-id="' + t.id + '"><span class="num">' + n + '</span><span class="grow"><b>' + h(t.title) + "</b><small>" + h(t.summary) + "</small>" + (A.track ? A.track.tag(t.id) : "") + "</span>" + masteryTag(t.id) + "</button>";
        }).join("") + "</div>";
      }).join("") +
      sec("Bu derste çalış") + '<div class="btns" style="margin-top:0"><button class="btn tint" data-act="subjQuiz" data-k="' + c.k + '">Karışık test</button>' + (acts.length ? '<button class="btn ghost" data-act="go" data-n="acts">Etkinlikler (' + acts.length + ")</button>" : "") + "</div>" +
      (lists.length ? sec("Video listeleri") + lists.map(function (l) { return A.videoCard(l, col); }).join("") : "") + "</div></main>";
  };
  ACT.subjQuiz = function (d) { A.startQuiz({ mode: "practice", subject: d.k, count: 10, title: R.subject(d.k).short + " karışık" }); };

  // ---------- Konu anlatımı ----------
  V.topic = function (c) {
    var t = R.topicById(c.id); if (!t) return "<main>" + A.header("Konu") + '<div class="wrap"><p>Bu konu bulunamadı.</p></div></main>';
    var col = R.color(t.subject), qn = R.questionsOf(t.id).length, pr = A.prog(), read = !!pr.readTopics[t.id];
    var acts = R.games.filter(function (g) { return g.topicId === t.id; });
    var sol = R.videos.solutions.filter(function (s) { return s.topicId === t.id; });
    var body = t.sections.map(function (s) {
      switch (s.type) {
        case "text": return '<p class="ls-text">' + fmt(s.body) + "</p>";
        case "example": return '<div class="ls-ex">' + fmt(s.body) + "</div>";
        case "tip": return '<div class="ls-tip">' + fmt(s.body) + "</div>";
        case "list": return '<ul class="ls-list">' + s.items.map(function (x) { return "<li>" + fmt(x) + "</li>"; }).join("") + "</ul>";
        default: return "";
      }
    }).join("");
    var vids = t.sections.filter(function (s) { return s.type === "video" && s.approved; });
    var hardN = R.questionsOf(t.id).filter(function (x) { return x.difficulty >= 2; }).length;
    var vAnl = vids.filter(function (v) { return v.kind !== "soru"; }), vSoru = vids.filter(function (v) { return v.kind === "soru"; });
    function vc(v) { return A.videoCard({ v: v.youtubeId, t: v.title, a: v.channel, views: v.views }, col); }
    return "<main>" + A.header(t.title, { tint: true, c: col, right: '<button class="icon-btn" data-act="speakTopic" aria-label="Konuyu sesli oku">' + A.icon("speaker") + "</button>" }) +
      '<div class="wrap" style="--c:' + col + '"><div class="row wrap" style="margin-bottom:12px"><span class="tag c">' + h(R.subject(t.subject).short) + '</span><span class="tag">' + h(t.unit) + "</span>" + masteryTag(t.id) + (A.track ? A.track.tag(t.id) : "") + "</div>" +
      '<button class="lv-cta" data-act="lesson" data-id="' + t.id + '">' + owl("happy", "", "") + '<span><b>🎬 Puhu anlatsın · videolu ders</b><small>Kara tahtada konuşarak anlatım, altyazı, bölümler ve sonunda LGS sorusu</small></span><i>▶</i></button>' +
      '<div class="card lesson">' + body + '<p class="src">Kazanımlar: ' + h(t.outcomeCodes.join(", ")) + " · Kaynak: Puhu Rota özgün anlatım</p></div>" +
      '<div class="btns"><button class="btn tint" data-act="topicQuiz" data-id="' + t.id + '">Test çöz' + (qn ? " (" + Math.min(qn, 10) + " soru)" : "") + "</button>" +
      (read ? '<button class="btn ghost" disabled>✓ Okundu</button>' : '<button class="btn ghost" data-act="markRead" data-id="' + t.id + '">Konuyu bitirdim</button>') + "</div>" +
      (hardN >= 3 ? '<button class="btn ghost block" style="margin-top:10px" data-act="hardQuiz" data-id="' + t.id + '">🔥 LGS ayarında zor test (' + Math.min(hardN, 10) + " soru)</button>" : "") +
      (R.canGenerate(t.id) ? '<button class="btn ghost block" style="margin-top:10px" data-act="genQuiz" data-id="' + t.id + '">♾ Yeni sayılarla 10 soru üret</button>' : "") +
      (vAnl.length ? sec("Konu anlatım videoları") + vAnl.map(vc).join("") : "") +
      (vSoru.length ? sec("Soru çözümü videoları") + vSoru.map(vc).join("") : "") +
      (vids.length ? '<p class="src">YouTube\'da bu konuda en çok izlenen anlatım ve soru çözümü videolarından seçildi. Videolar YouTube\'un resmî oynatıcısıyla açılır.</p>' : "") +
      (sol.length ? sec("Çıkmış soru çözümleri") + sol.map(function (v) { return A.videoCard(v, col); }).join("") : "") +
      (acts.length ? sec("Bu konuyla ilgili etkinlikler") + '<div class="list">' + acts.map(function (g) { return A.actRow(g); }).join("") + "</div>" : "") +
      '<button class="list-btn" style="margin-top:16px" data-act="askAbout" data-id="' + t.id + '">' + owl("think", "", "width:40px;flex:none") + '<span class="grow"><b>Anlamadığın bir yer mi var?</b><small>Puhu\'ya bu konuyu sor</small></span><span class="chev">›</span></button></div></main>';
  };
  A.after.topic = function (c) { var t = R.topicById(c.id); if (t) { A.prog().lastTopic = t.id; A.save(); } };
  ACT.topicQuiz = function (d) { A.startQuiz({ mode: "practice", topicId: d.id, count: 10 }); };
  ACT.hardQuiz = function (d) { A.startQuiz({ mode: "practice", topicId: d.id, hard: true, count: 10 }); };
  ACT.genQuiz = function (d) { A.startQuiz({ mode: "practice", topicId: d.id, generated: true, count: 10 }); };
  ACT.markRead = function (d) { A.markRead(d.id); A.markTask("learn"); A.checkBadges(); A.sfx.ok(); A.toast("Harika! +5 XP"); A.render(); };
  ACT.speakTopic = function () {
    var t = R.topicById(A.cur().id); if (!t) return;
    A.speak(t.title + ". " + t.sections.map(function (s) { return s.body || (s.items || []).join(". ") || ""; }).join(" "));
  };
  ACT.askAbout = function (d) { var t = R.topicById(d.id); A.tab("ask"); if (A.askPrefill) A.askPrefill(t.title + " nedir?"); };

  // ---------- Rotam (harita + istatistik + rozetler) ----------
  V.rota = function () {
    var pr = A.prog(), P = A.P(), acc = pr.answered ? Math.round(pr.correct / pr.answered * 100) : 0;
    var strong = R.topics.filter(function (t) { return A.mastery(t.id).m === 3; }).length;
    var html = "<main>" + A.header("Rotam", { noBack: true }) + '<div class="wrap"><div class="bigstat"><div><b>' + pr.answered + '</b><small>soru çözüldü</small></div><div><b>%' + acc + '</b><small>doğruluk</small></div><div><b>' + strong + "/" + R.topics.length + '</b><small>güçlü konu</small></div></div>';
    html += sec("Derslere göre başarı") + '<div class="card">' + R.subjects.map(function (S) {
      var st = A.subjectStats(S.key), has = st.correct + st.wrong;
      return '<div class="hbar" style="--c:' + R.color(S.key) + '"><span>' + subjIco(S.key, 20) + " " + h(S.short) + '</span><div class="bar"><i style="width:' + Math.round(st.rate * 100) + '%"></i></div><em>' + (has ? "%" + Math.round(st.rate * 100) : "–") + "</em></div>";
    }).join("") + '<p class="src">Doğru cevapların yüzdesi. Çizgi yoksa o derste henüz soru çözülmedi.</p></div>';
    var ex = pr.exams.slice(-8);
    html += sec("Deneme geçmişi", '<button data-act="go" data-n="exams">Yeni deneme</button>');
    if (!ex.length) html += '<div class="note info">' + owl("cheer", "", "width:52px;flex:none") + '<div><b>Henüz deneme yok.</b> İlk denemeni çözünce netlerin burada hedef netinle (' + P.targetNet + ') birlikte görünecek.</div></div>';
    else html += '<div class="card">' + ex.map(function (e) {
      var max = e.maxNet || 90, pct = Math.max(0, e.net) / max * 100, tpct = e.full ? Math.min(100, P.targetNet / 90 * 100) : null;
      return '<div class="exrow"><div class="row"><b class="grow">' + h(e.title) + '</b><b>' + e.net.toFixed(2) + ' <small class="muted">/ ' + max + '</small></b></div><div class="bar exbar"><i style="width:' + pct + '%"></i>' + (tpct ? '<s style="left:' + tpct + '%" title="Hedef net"></s>' : "") + '</div><small class="muted">' + h(e.date) + (e.full ? " · hedef " + P.targetNet + " net" : "") + "</small></div>";
    }).join("") + '<p class="legend" style="margin-top:8px"><span><i style="background:var(--brand)"></i>Netin</span><span><i style="background:var(--accent)"></i>Hedef net (tam denemelerde)</span></p></div>';
    html += sec("Konu haritası") + '<p class="legend">' + A.MASTERY.map(function (m, i) { return '<span><i style="background:' + ["var(--muted)", "var(--bad)", "var(--warn)", "var(--ok)"][i] + '"></i>' + m.icon + " " + m.label + "</span>"; }).join("") + "<span>🏆 Fethedildi</span><span>📖 Çalışıldı</span><span>🔁 Tekrar zamanı</span></p>";
    R.subjects.forEach(function (S) {
      html += '<div class="map-unit" style="--c:' + R.color(S.key) + '">' + h(S.short) + '</div><div class="nodes">' + R.topicsOf(S.key).map(function (t) {
        var m = A.mastery(t.id).m, cq = A.track && A.track.conquered(t.id), ts = A.track ? A.track.state(t.id) : null; return '<button class="node m' + m + (cq ? " conq" : "") + '" data-act="topic" data-id="' + t.id + '"><span class="st" aria-hidden="true">' + (cq ? "🏆" : A.MASTERY[m].icon) + '</span><span class="grow">' + h(t.title) + (ts && ts.k !== "yok" ? ' <small class="nstate">' + ts.icon + "</small>" : "") + '<span class="sr">, ' + A.MASTERY[m].label + (cq ? ", fethedildi" : "") + (ts ? ", " + ts.label : "") + "</span></span></button>";
      }).join("") + "</div>";
    });
    html += sec("Rozetler", '<span class="muted small">' + pr.badges.length + "/" + R.badges.length + "</span>") + '<div class="badges">' + R.badges.map(function (b) {
      var on = pr.badges.indexOf(b.id) >= 0;
      return '<div class="badge ' + (on ? "" : "off") + '" title="' + h(b.description) + '"><div class="md" aria-hidden="true">' + b.icon + "</div>" + h(b.title) + '<small class="muted">' + (on ? h(pr.badgeDates[b.id] || "") : h(b.description)) + "</small></div>";
    }).join("") + "</div>";
    html += '<div class="list" style="margin-top:16px"><button class="list-btn" data-act="go" data-n="wrong"><span class="qi" aria-hidden="true">📕</span><span class="grow"><b>Yanlış defteri</b><small>' + pr.wrongNotebook.length + " soru · " + pr.fixedWrong + ' düzeltildi</small></span><span class="chev">›</span></button></div>';
    return html + "</div></main>";
  };

  // ---------- Yanlış defteri ----------
  V.wrong = function () {
    var pr = A.prog(), qs = pr.wrongNotebook.map(R.questionById).filter(Boolean);
    var html = "<main>" + A.header("Yanlış Defteri") + '<div class="wrap">';
    if (!qs.length) return html + '<div class="card center">' + owl("party", "", "width:110px;margin:0 auto") + "<h3>Defterin tertemiz</h3><p class=\"muted\">Yanlış yaptığın sorular buraya gelir. Doğru çözünce defterden çıkar.</p>" + (pr.fixedWrong ? '<p class="small" style="margin-top:8px">Şimdiye kadar <b>' + pr.fixedWrong + "</b> yanlışı düzelttin.</p>" : "") + "</div></div></main>";
    html += '<div class="note info">' + owl("cheer", "", "width:48px;flex:none") + "<div><b>" + qs.length + " soru seni bekliyor.</b> Doğru çözdüğün soru defterden silinir. Sınavdan önce en çok net kazandıran çalışma budur.</div></div>" +
      '<button class="btn block" style="margin-top:12px" data-act="wrongQuiz">Hepsini tekrar çöz</button>';
    R.subjects.forEach(function (S) {
      var list = qs.filter(function (q) { var t = R.topicById(q.topicId); return t && t.subject === S.key; });
      if (!list.length) return;
      html += sec(h(S.short) + ' <span class="muted small">· ' + list.length + "</span>", '<button data-act="wrongQuiz" data-k="' + S.key + '">Bunları çöz</button>') + '<div class="list">' + list.map(function (q) {
        var t = R.topicById(q.topicId), m = pr.wrongMeta[q.id] || {};
        return '<button class="topic" style="--c:' + R.color(S.key) + '" data-act="wrongOne" data-id="' + q.id + '">' + subjIco(S.key) + '<span class="grow"><b>' + h(q.stem.replace(/\n/g, " ").slice(0, 90)) + (q.stem.length > 90 ? "…" : "") + "</b><small>" + h(t.title) + (m.addedAt ? " · " + m.addedAt : "") + (m.tries ? " · " + m.tries + " deneme" : "") + '</small></span><span class="chev">›</span></button>';
      }).join("") + "</div>";
    });
    return html + "</div></main>";
  };
  ACT.wrongQuiz = function (d) { A.startQuiz({ mode: "wrong", subject: d.k || null }); };
  ACT.wrongOne = function (d) { A.startQuiz({ mode: "wrong", ids: [d.id] }); };

  // ---------- Video kütüphanesi ----------
  V.videos = function (c) {
    var tab = c.tab || "konu", k = c.k || "matematik", Vd = R.videos, html = "<main>" + A.header("Video Kütüphanesi") + '<div class="wrap">';
    html += '<div class="seg" role="tablist" style="margin-bottom:14px">' + [["konu", "Konu anlatımı"], ["liste", "Ders listeleri"], ["cozum", "Soru çözümü"], ["meb", "MEB resmî"]].map(function (x) {
      return '<button role="tab" aria-selected="' + (tab === x[0]) + '" class="' + (tab === x[0] ? "on" : "") + '" data-act="vtab" data-t="' + x[0] + '">' + x[1] + "</button>";
    }).join("") + "</div>";
    if (tab === "konu") {
      html += '<div class="chips">' + R.subjects.map(function (S) { return '<button class="chip ' + (k === S.key ? "on" : "") + '" style="--c:' + R.color(S.key) + '" data-act="vsub" data-k="' + S.key + '">' + h(S.short) + "</button>"; }).join("") + "</div>";
      R.topicsOf(k).forEach(function (t) {
        var vs = Vd.byTopic[t.id] || []; if (!vs.length) return;
        html += sec(h(t.title), '<button data-act="topic" data-id="' + t.id + '">Konuya git</button>') + vs.map(function (v) { return A.videoCard(v, R.color(k)); }).join("");
      });
    } else if (tab === "liste") {
      R.subjects.forEach(function (S) {
        var ls = Vd.lists.filter(function (l) { return l.s === S.key; }); if (!ls.length) return;
        html += sec(h(S.short)) + ls.map(function (l) { return A.videoCard(l, R.color(S.key)); }).join("");
      });
    } else if (tab === "cozum") {
      html += '<div class="chips">' + R.subjects.map(function (S) { return '<button class="chip ' + (k === S.key ? "on" : "") + '" style="--c:' + R.color(S.key) + '" data-act="vsub" data-k="' + S.key + '">' + h(S.short) + "</button>"; }).join("") + "</div>";
      R.topicsOf(k).forEach(function (t) {
        var vs = (Vd.byTopic[t.id] || []).filter(function (v) { return v.k === "soru"; }); if (!vs.length) return;
        html += sec(h(t.title), '<button data-act="topic" data-id="' + t.id + '">Konuya git</button>') + vs.map(function (v) { return A.videoCard(v, R.color(k)); }).join("");
      });
      html += sec("Çıkmış sorular ve denemeler") + '<p class="muted small">Çıkmış LGS sorularının ve deneme sınavlarının çözüm videoları.</p>' + Vd.solutions.map(function (l) { return A.videoCard(l, l.s === "gen" ? "var(--night2)" : R.color(l.s)); }).join("");
    } else {
      html += '<div class="note info"><div><b>MEB Ölçme, Değerlendirme ve Sınav Hizmetleri Genel Müdürlüğü</b> örnek soru kitapçıklarını kendi YouTube kanalında çözüyor. Kitapçıkları Deneme Merkezi\'nden açıp optik formla çözebilirsin.</div></div>' +
        Vd.meb.map(function (m) { return A.videoCard({ v: m.v, t: m.t, a: "MEB ÖDSGM" }, "var(--night2)"); }).join("");
    }
    return html + '<p class="src" style="margin-top:16px">Videolar YouTube\'un resmî gömülü oynatıcısıyla açılır; tüm haklar ilgili kanallara aittir. Liste, YouTube\'da en çok izlenen 8. sınıf/LGS içeriklerinden seçilmiştir.</p></div></main>';
  };
  ACT.vtab = function (d) { A.cur().tab = d.t; A.render(); };
  ACT.vsub = function (d) { A.cur().k = d.k; A.render(); };

  // ---------- Profil ve ayarlar ----------
  function sw(on, act, label) { return '<button class="sw ' + (on ? "on" : "") + '" role="switch" aria-checked="' + !!on + '" aria-label="' + h(label) + '" data-act="' + act + '"></button>'; }
  function seg(cur, act, items, label) { return '<div class="seg" role="radiogroup" aria-label="' + h(label) + '">' + items.map(function (x) { return '<button role="radio" aria-checked="' + (String(cur) === String(x[0])) + '" class="' + (String(cur) === String(x[0]) ? "on" : "") + '" data-act="' + act + '" data-v="' + x[0] + '">' + x[1] + "</button>"; }).join("") + "</div>"; }
  V.profile = function () {
    var P = A.P(), db = A.db(), d = db.device, pr = A.prog(), L = A.levelInfo(pr.xp);
    if (!P) return toOnboard();
    var html = "<main>" + A.header("Profil", { noBack: true }) + '<div class="wrap"><div class="card"><div class="row">' + owl("happy", "", "width:76px;flex:none") +
      '<div class="grow"><h3 style="font-size:1.2rem">' + h(P.name) + '</h3><p class="muted small">Seviye ' + L.level + " · " + h(A.levelName(L.level)) + " · " + pr.xp + " XP</p><p class=\"muted small\">Hedef: " + h(P.school || "LGS") + " · " + P.targetNet + " net</p></div></div>" +
      '<div class="btns"><button class="btn ghost sm" data-act="go" data-n="editProfile">Profili düzenle</button><button class="btn ghost sm" data-act="go" data-n="parent">Veli ekranı</button></div></div>';
    html += sec("Profiller", '<button data-act="newProfile">+ Yeni profil</button>') + '<div class="profiles">' + db.order.map(function (id) {
      var p = db.profiles[id];
      return '<button class="prof ' + (id === db.active ? "on" : "") + '" data-act="switchProfile" data-id="' + id + '"><span class="owlbox">' + Mascot.owl({ mood: "happy", color: p.avatar.color, acc: p.avatar.acc }) + '</span><span class="grow"><b>' + h(p.name) + "</b><small class=\"muted\" style=\"display:block\">Seviye " + A.levelInfo(p.progress.xp).level + " · " + p.progress.answered + " soru</small></span>" + (id === db.active ? '<span class="tag">Aktif</span>' : "") + "</button>";
    }).join("") + '</div><p class="src">Kardeşler aynı cihazı kullanabilir; her profilin ilerlemesi ayrı tutulur.</p>';
    html += sec("Görünüm ve erişilebilirlik") + '<div class="card">' +
      '<div class="set"><div class="grow"><b>Tema</b></div>' + seg(d.theme, "setTheme", [["auto", "Oto"], ["light", "Açık"], ["sepia", "Kâğıt"], ["dark", "Koyu"]], "Tema") + "</div>" +
      '<p class="muted small" style="margin:-4px 0 8px">Uzun çalışmada <b>Kâğıt</b> teması (sıcak, düşük parlaklık) ya da akşam <b>Koyu</b> tema gözü daha az yorar.</p>' +
      '<div class="set"><div class="grow"><b>Yazı boyutu</b></div>' + seg(d.textSize, "setText", [["m", "A"], ["l", "A+"], ["xl", "A++"]], "Yazı boyutu") + "</div>" +
      '<div class="set"><div class="grow"><b>Hareketi azalt</b><small>Animasyonları ve konfetiyi kapatır</small></div>' + sw(d.reduceMotion, "togRm", "Hareketi azalt") + "</div>" +
      '<div class="set"><div class="grow"><b>Ses efektleri</b></div>' + sw(d.sound, "togSound", "Ses efektleri") + "</div>" +
      '<div class="set"><div class="grow"><b>Titreşim</b></div>' + sw(d.haptics, "togHaptics", "Titreşim") + "</div>" +
      '<div class="set"><div class="grow"><b>Sesli okuma hızı</b></div>' + seg(d.rate, "setRate", [["0.8", "Yavaş"], ["1", "Normal"], ["1.2", "Hızlı"]], "Sesli okuma hızı") + "</div>" +
      '<div class="set"><div class="grow"><b>Tahta yazı tipi</b><small>Puhu Anlatıyor ekranındaki yazı</small></div>' + seg(d.boardFont || "el", "setBoardFont", [["el", "El yazısı"], ["duz", "Düz"], ["kitap", "Kitap"]], "Tahta yazı tipi") + "</div>" +
      '<div class="lv-sample" data-font="' + h(d.boardFont || "el") + '">Güneş ışınları dik gelince <b>sıcaklık artar</b>. Çağ, öğün, ışık, İğdır</div></div>';
    if (A.plus && A.plus.enabled) html += sec("Puhu Rota Plus") + '<div class="list"><button class="list-btn" data-act="plus"><span class="qi" aria-hidden="true">✨</span><span class="grow"><b>' + (A.plus && A.plus.has() ? "Plus açık ✓" : "Puhu Rota Plus") + "</b><small>" + (A.plus && A.plus.has() ? "Özgün denemeler, video çözümler, ayrıntılı veli raporu" : "Tek seferlik · özgün denemeler, video çözümler, veli raporu") + '</small></span><span class="chev">›</span></button></div>';
    html += sec("Diğer") + '<div class="list"><button class="list-btn" data-act="go" data-n="about"><span class="qi" aria-hidden="true">ⓘ</span><span class="grow"><b>Kaynaklar ve telif</b><small>MEB kitapçıkları, videolar, içerik durumu</small></span><span class="chev">›</span></button>' +
      '<button class="list-btn" data-act="delProfile"><span class="qi" aria-hidden="true">🗑</span><span class="grow"><b>Bu profili sil</b><small>İlerleme bu cihazdan kalıcı olarak silinir</small></span></button></div>';
    return html + '<p class="src center" style="margin-top:18px">Puhu Rota · LGS hazırlık · sürüm 1.0</p></div></main>';
  };
  function dev(k, v) { A.db().device[k] = v; A.save(); A.applyDevice(); A.render(); }
  ACT.setTheme = function (d) { dev("theme", d.v); };
  ACT.setText = function (d) { dev("textSize", d.v); };
  ACT.setBoardFont = function (d) { dev("boardFont", d.v); };
  ACT.setRate = function (d) { dev("rate", +d.v); try { if (window.Android && Android.setRate) Android.setRate(String(d.v)); } catch (e) { } };
  ACT.togRm = function () { dev("reduceMotion", !A.db().device.reduceMotion); };
  ACT.togSound = function () { dev("sound", !A.db().device.sound); };
  ACT.togHaptics = function () { dev("haptics", !A.db().device.haptics); };
  ACT.newProfile = function () { A.go({ name: "onboard", step: 0 }); };
  ACT.switchProfile = function (d) { if (d.id === A.db().active) return; A.switchProfile(d.id); A.applyDevice(); A.toast("Merhaba " + A.P().name + "!"); A.reset({ name: "home" }); };
  ACT.delProfile = function () {
    var P = A.P();
    A.confirm("<b>" + h(P.name) + "</b> profilini ve tüm ilerlemesini silmek istiyor musun? Bu işlem geri alınamaz.", "Sil", function () {
      A.deleteProfile(P.id); A.reset(A.P() ? { name: "home" } : { name: "onboard", step: 0 });
    });
  };

  V.editProfile = function (c) {
    var P = A.P(), d = c.d = c.d || JSON.parse(JSON.stringify({ name: P.name, avatar: P.avatar, school: P.school, targetNet: P.targetNet, dailyQuestions: P.dailyQuestions, studyDays: P.studyDays || Math.max(5, Math.min(7, Math.round(P.weeklyTarget / P.dailyQuestions) || 6)), weakSubjects: P.weakSubjects, examDate: P.examDate }));
    return { noNav: true, html: "<main>" + A.header("Profili düzenle") + '<div class="wrap"><div class="card" style="display:flex;flex-direction:column;gap:14px">' +
      '<div class="field"><label for="ob-name">Ad</label><input id="ob-name" maxlength="20" value="' + h(d.name) + '"></div>' +
      '<div class="field"><label>Baykuş</label><div class="avatars">' + Object.keys(Mascot.COLORS).map(function (k) { return '<button class="av ' + (d.avatar.color === k ? "on" : "") + '" data-act="epColor" data-k="' + k + '" aria-label="' + Mascot.COLOR_NAMES[k] + '">' + Mascot.owl({ color: k, acc: d.avatar.acc }) + "</button>"; }).join("") + "</div></div>" +
      '<div class="chips">' + Mascot.ACCS.map(function (k) { return '<button class="chip ' + (d.avatar.acc === k ? "on" : "") + '" data-act="epAcc" data-k="' + k + '">' + Mascot.ACC_NAMES[k] + "</button>"; }).join("") + "</div>" +
      '<div class="field"><label for="ob-school">Hedef lise</label><input id="ob-school" maxlength="40" value="' + h(d.school) + '"></div>' +
      '<div class="field"><label for="ob-net">Hedef net: <b id="ob-net-v">' + d.targetNet + '</b></label><input id="ob-net" class="range" type="range" min="20" max="90" value="' + d.targetNet + '" data-input="netLive"></div>' + goalFields(d, "ep") +
      '<div class="field"><label>Zorlandığın dersler</label><div class="chips">' + R.subjects.map(function (S) { var on = d.weakSubjects.indexOf(S.key) >= 0; return '<button class="chip ' + (on ? "on" : "") + '" style="--c:' + R.color(S.key) + '" data-act="epWeak" data-k="' + S.key + '" aria-pressed="' + on + '">' + h(S.short) + "</button>"; }).join("") + "</div></div>" +
      '<div class="field"><label for="ob-date">LGS tarihi</label><input id="ob-date" type="date" value="' + h(d.examDate) + '"><small class="muted">' + (A.EXAM_DATE_OFFICIAL ? "Varsayılan tarih MEB'in açıkladığı LGS tarihidir." : "MEB takvimi açıklanınca güncelle. Varsayılan tarih tahminidir.") + '</small></div>' +
      '</div><button class="btn block" style="margin-top:14px" data-act="epSave">Kaydet</button></div></main>' };
  };
  function epSet(fn) { var c = A.cur(); obRead(c); fn(c.d); A.render(); }
  ACT.epColor = function (d) { epSet(function (x) { x.avatar.color = d.k; }); };
  ACT.epAcc = function (d) { epSet(function (x) { x.avatar.acc = d.k; }); };
  ACT.epDaily = function (d) { epSet(function (x) { x.dailyQuestions = +d.n; x.customDaily = false; }); };
  ACT.epCustom = function () { epSet(function (x) { x.customDaily = true; }); var i = document.getElementById("ob-daily"); if (i) { i.focus(); i.select(); } };
  ACT.epDays = function (d) { epSet(function (x) { x.studyDays = +d.n; }); };
  ACT.epWeak = function (d) { epSet(function (x) { var i = x.weakSubjects.indexOf(d.k); if (i >= 0) x.weakSubjects.splice(i, 1); else x.weakSubjects.push(d.k); }); };
  ACT.epSave = function () {
    var c = A.cur(); obRead(c); if (!c.d.name) { A.toast("Ad boş olamaz"); return; }
    var P = A.P(); ["name", "avatar", "school", "targetNet", "dailyQuestions", "studyDays", "weeklyTarget", "weakSubjects", "examDate"].forEach(function (k) { P[k] = c.d[k]; });
    A.save(); A.toast("Kaydedildi"); A.back();
  };

  // ---------- Veli ekranı (PIN ile, yalnızca özet) ----------
  function pinHash(s) { var x = 5381; for (var i = 0; i < s.length; i++) x = ((x << 5) + x + s.charCodeAt(i)) >>> 0; return "p" + x.toString(36); }
  A.pinHash = pinHash; // Plus satın alma onayı da veli PIN'ini kullanır
  // Plus örneği: ders ders doğruluk ve son 4 haftanın gidişatı
  function detailReport(pr) {
    var per = {};
    Object.keys(pr.topicProgress || {}).forEach(function (id) {
      var t = R.topicById(id); if (!t) return;
      var p = per[t.subject] || (per[t.subject] = { c: 0, w: 0 }), tp = pr.topicProgress[id];
      p.c += tp.correct || 0; p.w += tp.wrong || 0;
    });
    var rows = R.subjects.filter(function (s) { return per[s.key] && per[s.key].c + per[s.key].w; }).map(function (s) {
      var p = per[s.key], n = p.c + p.w, r = Math.round(p.c / n * 100);
      return '<div class="hbar" style="--c:' + R.color(s.key) + '"><span>' + h(s.short) + '</span><div class="bar"><i style="width:' + r + '%"></i></div><em>%' + r + " · " + n + "</em></div>";
    }).join("");
    var ws = A.weekStart(A.today()), weeks = "";
    for (var w = 3; w >= 0; w--) {
      var q = 0, c = 0; for (var i = 0; i < 7; i++) { var hd = pr.history[A.addDays(ws, i - w * 7)] || {}; q += hd.q || 0; c += hd.c || 0; }
      weeks += "<tr><td>" + (w ? w + " hafta önce" : "Bu hafta") + "</td><td>" + q + "</td><td>" + (q ? "%" + Math.round(c / q * 100) : "–") + "</td></tr>";
    }
    return '<div class="card">' + (rows || '<p class="muted small">Henüz yeterli çözüm yok.</p>') + '<p class="src">Ders başına doğruluk · çözülen soru sayısı</p></div>' +
      '<div class="card" style="margin-top:10px"><table class="tbl"><tr><th>Hafta</th><th>Soru</th><th>Doğruluk</th></tr>' + weeks + "</table></div>";
  }
  V.parent = function (c) {
    var P = A.P();
    if (!c.ok) {
      var setting = !P.parentPin;
      return "<main>" + A.header("Veli ekranı") + '<div class="wrap"><div class="card center">' + owl("happy", "", "width:90px;margin:0 auto") +
        "<h3>" + (setting ? "Veli PIN'i oluştur" : "Veli PIN'ini gir") + '</h3><p class="muted small" style="margin:6px 0 12px">' + (setting ? "Veli ekranı öğrencinin çalışma özetini gösterir. 4 haneli bir PIN belirleyin." : "Bu ekran yalnızca çalışma özetini gösterir.") + "</p>" +
        '<div class="field"><input id="pin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="4 haneli PIN" style="text-align:center;letter-spacing:.6em;font-size:1.4rem" data-enter="pinOk"></div>' +
        '<button class="btn block" style="margin-top:12px" data-act="pinOk">' + (setting ? "PIN'i kaydet" : "Aç") + "</button></div></div></main>";
    }
    var pr = A.prog(), days = Object.keys(pr.history).filter(function (k) { return pr.history[k].q > 0; }).length;
    var ws = A.weekStart(A.today()), wq = 0, wc = 0;
    for (var i = 0; i < 7; i++) { var hd = pr.history[A.addDays(ws, i)] || {}; wq += hd.q || 0; wc += hd.c || 0; }
    var weak = A.weakTopics(5), ex = pr.exams.slice(-5).reverse();
    return "<main>" + A.header("Veli ekranı · " + P.name) + '<div class="wrap"><div class="bigstat"><div><b>' + wq + '</b><small>bu hafta soru</small></div><div><b>' + (wq ? "%" + Math.round(wc / wq * 100) : "–") + '</b><small>bu hafta doğruluk</small></div><div><b>' + pr.streakDays + '</b><small>gün seri</small></div></div>' +
      '<div class="bigstat" style="margin-top:10px"><div><b>' + days + '</b><small>çalışılan gün</small></div><div><b>' + pr.focusMinutes + '</b><small>dk odak</small></div><div><b>' + A.daysToExam() + '</b><small>gün LGS\'ye</small></div></div>' +
      sec("Son denemeler") + (ex.length ? '<div class="card"><table class="tbl"><tr><th>Deneme</th><th>Tarih</th><th>Net</th></tr>' + ex.map(function (e) { return "<tr><td>" + h(e.title) + "</td><td>" + h(e.date) + "</td><td><b>" + e.net.toFixed(2) + "</b></td></tr>"; }).join("") + "</table></div>" : '<p class="muted">Henüz deneme çözülmedi.</p>') +
      sec("Desteklenmesi gereken konular") + (weak.length ? '<div class="card">' + weak.map(function (w) { return '<div class="set"><div class="grow"><b>' + h(w.t.title) + "</b><small>" + h(R.subject(w.t.subject).short) + "</small></div>" + masteryTag(w.t.id) + "</div>"; }).join("") + "</div>" : '<p class="muted">Şu an belirgin bir eksik konu yok.</p>') +
      sec("Ayrıntılı rapor" + (A.plus && A.plus.has() ? "" : " · Plus")) + (A.plus && A.plus.has() ? detailReport(pr) :
        '<button class="card list-btn plus-lock" data-act="plus" data-f="rapor"><span class="qi" aria-hidden="true">🔒</span><span class="grow"><b>Ders ders doğruluk ve 4 haftalık gidişat</b><small>Puhu Rota Plus ile açılır</small></span><span class="chev">›</span></button>') +
      '<p class="src">Son çalışma: ' + h(pr.lastActiveDate || "—") + '. Bu ekran yalnızca özet gösterir; ayar değiştirmez.</p><button class="btn ghost block" style="margin-top:12px" data-act="pinReset">PIN\'i sıfırla</button></div></main>';
  };
  ACT.pinOk = function () {
    var c = A.cur(), P = A.P(), v = (document.getElementById("pin") || {}).value || "";
    if (!/^\d{4}$/.test(v)) { A.toast("4 haneli bir PIN girin"); return; }
    if (!P.parentPin) { P.parentPin = pinHash(v); A.save(); c.ok = true; A.render(true); return; }
    if (pinHash(v) === P.parentPin) { c.ok = true; A.render(true); } else { A.sfx.bad(); A.toast("PIN yanlış"); }
  };
  ACT.pinReset = function () { A.confirm("Veli PIN'i silinsin mi? Bir sonraki girişte yeni PIN belirlenir.", "Sil", function () { A.P().parentPin = ""; A.save(); A.back(); }); };

  // ---------- Odak oturumu ----------
  var focusT = null;
  V.focus = function (c) {
    c.min = c.min || 25;
    if (!c.run) {
      return "<main>" + A.header("Odak Oturumu") + '<div class="wrap"><div class="card center">' + owl("think", "", "width:96px;margin:0 auto") +
        '<h3>Telefonu kenara koyma zamanı</h3><p class="muted small" style="margin:6px 0 14px">Belirli bir süre tek bir işe odaklan, sonra kısa mola ver. Süre bitince sana haber veririm.</p>' +
        '<div class="field"><label>Süre</label><div class="chips" style="justify-content:center">' + [15, 25, 40, 50].map(function (m) { return '<button class="chip ' + (c.min === m ? "on" : "") + '" data-act="focusMin" data-m="' + m + '">' + m + " dk</button>"; }).join("") + "</div></div>" +
        '<div class="field" style="margin-top:12px"><label>Ne çalışacaksın?</label><div class="chips" style="justify-content:center">' + R.subjects.map(function (S) { return '<button class="chip ' + (c.k === S.key ? "on" : "") + '" style="--c:' + R.color(S.key) + '" data-act="focusSub" data-k="' + S.key + '">' + h(S.short) + "</button>"; }).join("") + "</div></div>" +
        '<button class="btn block" style="margin-top:18px" data-act="focusStart">Başlat</button></div><p class="src center">Bugüne kadar toplam odak: <b>' + A.prog().focusMinutes + " dk</b></p></div></main>";
    }
    var left = Math.max(0, c.end - Date.now()), total = c.min * 60000;
    return { noNav: true, html: "<main>" + A.header("Odak · " + (c.k ? R.subject(c.k).short : "Serbest")) + '<div class="wrap center" style="padding-top:30px">' +
      '<div style="display:grid;place-items:center">' + A.ring((total - left) / total * 100, 220, 14, c.k ? R.color(c.k) : "var(--brand)", '<b id="focus-t" style="font-size:2.6rem;font-variant-numeric:tabular-nums">' + A.mmss(left / 1000) + "</b><small>odak</small>", "Odak süresi") + "</div>" +
      '<p class="muted" style="margin:18px 0">Bildirimleri kapat, yalnızca önündeki işe bak. Bitince ' + (c.min >= 40 ? 10 : 5) + " dakika mola.</p>" +
      '<button class="btn ghost block" data-act="focusStop">Oturumu bitir</button></div></main>' };
  };
  A.after.focus = function (c) {
    clearInterval(focusT); if (!c.run) return;
    focusT = setInterval(function () {
      if (A.cur() !== c) { clearInterval(focusT); return; }
      var left = c.end - Date.now(), el = document.getElementById("focus-t");
      if (left <= 0) { clearInterval(focusT); focusDone(c, c.min); return; }
      if (el) el.textContent = A.mmss(left / 1000);
      var fg = document.querySelector(".ring-fg"); if (fg) { var C = +fg.getAttribute("stroke-dasharray"); fg.setAttribute("stroke-dashoffset", (C * left / (c.min * 60000)).toFixed(1)); }
    }, 1000);
  };
  function focusDone(c, mins) {
    var pr = A.prog(); pr.focusMinutes += mins; A.addXp(Math.round(mins / 25 * 15)); A.checkBadges(); A.save();
    c.run = false; A.sfx.win(); A.confetti(40); A.render();
    A.modal(owl("party", "jump") + "<h2>" + mins + " dakika odaklandın!</h2><p>Şimdi " + (mins >= 40 ? 10 : 5) + " dakika mola ver: su iç, gözlerini dinlendir.</p><div class=\"btns\"><button class=\"btn\" data-act=\"modalOk\">Tamam</button></div>");
  }
  ACT.focusMin = function (d) { A.cur().min = +d.m; A.render(); };
  ACT.focusSub = function (d) { var c = A.cur(); c.k = c.k === d.k ? null : d.k; A.render(); };
  ACT.focusStart = function () { var c = A.cur(); c.run = true; c.start = Date.now(); c.end = Date.now() + c.min * 60000; A.sfx.tap(); A.render(true); };
  ACT.focusStop = function () {
    var c = A.cur(), mins = Math.floor((Date.now() - c.start) / 60000);
    A.confirm("Oturumu şimdi bitirmek istiyor musun?" + (mins >= 5 ? " Çalıştığın " + mins + " dakika kaydedilir." : ""), "Bitir", function () {
      clearInterval(focusT); if (mins >= 5) focusDone(c, mins); else { c.run = false; A.render(); }
    }, "Devam et");
  };
  A.leave.focus = function (c) { if (c.run) { ACT.focusStop(); return false; } };

  // ---------- Kaynaklar ve telif ----------
  V.about = function () {
    var nq = R.questions.length;
    return "<main>" + A.header("Kaynaklar ve telif") + '<div class="wrap"><div class="card lesson">' +
      '<h3>İçerik</h3><p class="ls-text">' + R.topics.length + " konu anlatımı, " + nq + " soru ve " + R.games.length + " etkinlik Puhu Rota için özgün olarak yazıldı. Matematik konularında ayrıca sınırsız soru üreteci vardır. İçerik, MEB 8. sınıf öğretim programı kazanımlarına göre düzenlenmiştir ve yayın öncesi öğretmen kontrolünden geçmelidir.</p>" +
      '<h3>MEB geçmiş sınavları</h3><p class="ls-text">2020-2026 LGS kitapçıkları ve MEB örnek soru paketleri <b>MEB\'in resmî adresinden</b> açılır; uygulama soruları kopyalamaz. Kitapçıkların telif hakkı MEB Ölçme, Değerlendirme ve Sınav Hizmetleri Genel Müdürlüğü\'ne aittir. Uygulamada yalnızca MEB\'in kamuya açıkladığı cevap anahtarları bulunur ve optik formu puanlamak için kullanılır.</p>' +
      '<div class="row wrap"><button class="btn ghost sm" data-act="open" data-u="https://www.meb.gov.tr/">meb.gov.tr</button><button class="btn ghost sm" data-act="open" data-u="https://odsgm.meb.gov.tr/">odsgm.meb.gov.tr</button></div>' +
      '<h3>Videolar</h3><p class="ls-text">Videolar YouTube\'un resmî gömülü oynatıcısıyla (youtube-nocookie.com) oynatılır; indirme veya reklam atlama yapılmaz. Tüm haklar video sahiplerine aittir. Konu başına YouTube\'da en çok izlenen 8. sınıf anlatımları seçilmiştir.</p>' +
      '<h3>Gizlilik</h3><p class="ls-text">Profil ve ilerleme bilgileri yalnızca bu cihazda saklanır; hiçbir yere gönderilmez. Uygulamada reklam, hesap ve izleme aracı yoktur. Challenge sonucunu paylaşmak isteğe bağlıdır; mesajı hangi uygulamayla kime göndereceğini sen seçersin. Ayrıntılı gizlilik politikası: <b>demirramazan.github.io/puhu-rota/gizlilik.html</b></p>' +
      '<h3>Bağımsız uygulama</h3><p class="ls-text">Puhu Rota bağımsız bir eğitim uygulamasıdır; Millî Eğitim Bakanlığıyla resmî bir bağlantısı yoktur.</p>' +
      '<h3>Net hesabı</h3><p class="ls-text">LGS\'de 3 yanlış 1 doğruyu götürür: <b>Net = Doğru − Yanlış ÷ 3</b>. Sözel oturum 75 dakika (Türkçe 20, İnkılap 10, Din Kültürü 10, İngilizce 10), sayısal oturum 80 dakikadır (Matematik 20, Fen 20).</p></div></div></main>';
  };
})();
