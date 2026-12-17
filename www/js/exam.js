/* Deneme Merkezi.
   1) LGS formatında deneme: sözel 75 dk (Türkçe 20, İnkılap 10, Din 10, İngilizce 10) + sayısal 80 dk (Mat 20, Fen 20).
      Sade sınav ekranı: maskot, animasyon, konfeti yok. Süre, soru haritası, işaretleme, oturum arası.
   2) MEB geçmiş sınavları: kitapçık MEB'in resmî adresinden açılır (kopyalanmaz), öğrenci optik formu doldurur,
      MEB'in cevap anahtarıyla puanlanır. Net = D − Y/3. */
(function () {
  "use strict";
  var R = window.ROTA, A = window.App, h = A.h, fmt = A.fmt, V = A.views, ACT = A.act;
  var timer = null;
  function net(d, y) { return Math.round((d - y / R.wrongPenaltyRatio) * 100) / 100; }
  A.net = net;

  var KINDS = {
    full: { title: "Tam LGS denemesi", desc: "90 soru · 75 + 80 dakika · iki oturum", sessions: ["sozel", "sayisal"], scale: 1 },
    zor: { title: "Zorlu LGS denemesi", desc: "90 soru · LGS ayarında zor yeni nesil sorular ağırlıklı", sessions: ["sozel", "sayisal"], scale: 1, hard: true },
    sozel: { title: "Sözel oturum", desc: "50 soru · 75 dakika", sessions: ["sozel"], scale: 1 },
    sayisal: { title: "Sayısal oturum", desc: "40 soru · 80 dakika", sessions: ["sayisal"], scale: 1 },
    mini: { title: "Mini deneme", desc: "18 soru · 30 dakika · iki oturumun özeti", sessions: ["mini"], scale: 0 }
  };
  var MINI = { turkce: 4, inkilap: 2, din: 2, ingilizce: 2, matematik: 4, fen: 4 };

  // ---------- Deneme Merkezi ----------
  V.exams = function () {
    var pr = A.prog();
    function best(sid) { var e = pr.exams.filter(function (x) { return x.id === sid; }); return e.length ? e[e.length - 1] : null; }
    var html = "<main>" + A.header("Deneme Merkezi") + '<div class="wrap">' +
      '<div class="note info"><div><b>LGS kuralı:</b> 3 yanlış 1 doğruyu götürür. Emin olmadığın soruyu boş bırakmak bazen daha iyidir. Deneme ekranı sınav gibi sadedir; süre bitince oturum kendiliğinden kapanır.</div></div>' +
      mockList(pr) +
      A.sec("LGS formatında deneme") + '<div class="list">' + Object.keys(KINDS).map(function (k) {
        var K = KINDS[k]; return '<button class="list-btn" data-act="examStart" data-k="' + k + '"><span class="qi" aria-hidden="true">' + (k === "full" ? "🏁" : k === "zor" ? "🔥" : k === "mini" ? "⏱" : "📝") + '</span><span class="grow"><b>' + K.title + "</b><small>" + K.desc + '</small></span><span class="chev">›</span></button>';
      }).join("") + '</div><p class="src">Sorular Puhu Rota\'nın özgün soru bankasından LGS dağılımına göre seçilir.</p>';
    html += A.sec("MEB geçmiş LGS sınavları") + '<p class="muted small" style="margin:-4px 4px 10px">Gerçek LGS kitapçığı MEB\'in sitesinden açılır; cevaplarını optik forma işle, MEB\'in cevap anahtarıyla puanlansın. ✓ işaretli oturumları çözdün; dokunarak tekrar çözebilirsin.</p><div class="list">' +
      R.pastExams.map(function (e) {
        return '<div class="card past"><div class="row"><b class="grow">' + e.year + ' LGS</b><small class="muted">' + h(e.date.split("-").reverse().join(".")) + "</small></div>" +
          '<div class="btns" style="margin-top:10px">' + e.sessions.map(function (s) {
            var b = best(s.id); return '<button class="btn ghost sm' + (b ? " solved" : "") + '" data-act="mebOpen" data-id="' + s.id + '"' + (b ? ' title="Çözüldü · ' + h(b.date) + ' · dokun, tekrar çöz"' : "") + ">" + (b ? "✓ " : "") + (s.session === "sozel" ? "Sözel" : "Sayısal") + (b ? ' <span class="tag">' + b.net.toFixed(2) + " net · " + h(b.date.split("-").reverse().slice(0, 2).join(".")) + "</span>" : "") + "</button>";
          }).join("") + "</div></div>";
      }).join("") + "</div>";
    html += A.sec("MEB örnek soru paketleri") + '<div class="list">' + R.mebSamples.map(function (e) {
      return '<div class="card past"><b>' + h(e.title) + '</b><div class="btns" style="margin-top:10px">' + e.sessions.map(function (s) {
        var b = best(s.id), n = s.parts.reduce(function (a, p) { return a + p.key.length; }, 0);
        return '<button class="btn ghost sm' + (b ? " solved" : "") + '" data-act="mebOpen" data-id="' + s.id + '">' + (b ? "✓ " : "") + (s.session === "sozel" ? "Sözel" : "Sayısal") + " · " + n + " soru" + (b ? ' <span class="tag">' + b.net.toFixed(2) + " net</span>" : "") + "</button>";
      }).join("") + "</div></div>";
    }).join("") + "</div>";
    html += A.sec("Çözüm videoları") + '<div class="list"><button class="list-btn" data-act="vidTab" data-t="cozum"><span class="qi" aria-hidden="true">▶</span><span class="grow"><b>Çıkmış soru ve deneme çözümleri</b><small>Yıllara göre LGS soruları, deneme çözümleri</small></span><span class="chev">›</span></button>' +
      '<button class="list-btn" data-act="vidTab" data-t="meb"><span class="qi" aria-hidden="true">🏛</span><span class="grow"><b>MEB\'in resmî çözüm videoları</b><small>Örnek soru kitapçıklarının çözümleri</small></span><span class="chev">›</span></button></div>';
    return html + "</div></main>";
  };
  ACT.vidTab = function (d) { A.go({ name: "videos", tab: d.t }); };

  // ---------- Puhu özgün denemeleri: sabit 90 soru + her sorunun video çözümü ----------
  // Puhu Rota Plus: özgün denemeler "denemeler", video çözümleri "cozumler" özelliğiyle açılır.
  // Sonuçlar ve yazılı açıklamalar her zaman ücretsizdir; kilitliyken bölüm gizlenmez, düğmelerde 🔒 görünür.
  function plusHas() { return !A.plus || A.plus.has(); }
  function plusReq(f, cb) { if (A.plus && A.plus.require) A.plus.require(f, cb); else cb(); }
  var LOCK = '<span aria-label="Plus ile açılır">🔒</span> ';
  function lastMock(pr, id) { var e = pr.exams.filter(function (x) { return x.mock === id; }); return e.length ? e[e.length - 1] : null; }
  // ANA ANAHTAR: false iken "Puhu özgün denemeleri" bölümü Deneme Merkezi'nde görünmez (sorular yüklenir ama
  // hiçbir yerde kullanılmaz; konu testlerine ve rastgele denemelere zaten karışmaz). Yayına almak için true yapın.
  var MOCKS_VISIBLE = false;
  function mockList(pr) {
    if (!MOCKS_VISIBLE || !R.mocks || !R.mocks.length) return "";
    return A.sec("Puhu özgün denemeleri") + '<div class="list">' + R.mocks.map(function (m) {
      var b = lastMock(pr, m.id), open = plusHas();
      return '<div class="card past mock"><div class="row"><b class="grow">🦉 ' + h(m.title) + "</b>" + (!open ? '<span class="tag">🔒 Plus ile açılır</span>' : "") + (b ? '<span class="tag">Son: ' + b.net.toFixed(2) + " net</span>" : "") + "</div>" +
        '<small class="muted">' + h(m.desc || m.ids.length + " soru") + "</small>" +
        '<div class="btns" style="margin-top:10px"><button class="btn sm" data-act="mockStart" data-id="' + m.id + '">' + (open ? "" : LOCK) + (b ? "Yeniden çöz" : "Başla") + '</button><button class="btn ghost sm" data-act="mockSols" data-id="' + m.id + '">' + (open ? "🎬" : LOCK) + ' Çözüm videoları</button></div></div>';
    }).join("") + '</div><p class="src">Bu denemeler Puhu Rota için yazılmış özgün sorulardan oluşur; her sorunun çözümünü Puhu tahtada adım adım anlatır.</p>';
  }
  function mockSessions(m) {
    var bySubj = {};
    m.ids.forEach(function (id) { var q = R.questionById(id), k = q && subjOfQ(q); if (k) (bySubj[k] = bySubj[k] || []).push(id); });
    return R.sessions.map(function (S) {
      var ids = []; S.subjects.forEach(function (k) { ids = ids.concat(bySubj[k] || []); });
      return { name: S.name, title: S.title, dur: S.durationMinutes * 60, ids: ids };
    }).filter(function (s) { return s.ids.length; });
  }
  ACT.mockStart = function (d) {
    var m = R.mockById(d.id); if (!m) return;
    plusReq("denemeler", function () { mockConfirm(m); });
  };
  function mockConfirm(m) {
    var sessions = mockSessions(m), total = sessions.reduce(function (a, s) { return a + s.ids.length; }, 0);
    A.confirm("<b>" + h(m.title) + "</b><br>" + total + " soru · " + sessions.map(function (s) { return s.dur / 60 + " dk"; }).join(" + ") + "<br><br>Süre başladıktan sonra durdurulamaz. Bitirince her sorunun video çözümünü izleyebilirsin. Hazır mısın?", "Başla", function () {
      A.go({ name: "exam", exam: true, kind: "mock", mock: m.id, title: m.title, sessions: sessions, si: 0, i: 0, ans: {}, flags: {}, spent: {}, end: Date.now() + sessions[0].dur * 1000, view: "q", t0: Date.now(), qStart: Date.now() });
    }, "Vazgeç");
  }
  ACT.mockSols = function (d) { plusReq("cozumler", function () { A.go({ name: "mockSols", mock: d.id }); }); };
  V.mockSols = function (c) {
    var m = R.mockById(c.mock), pr = A.prog(), last = lastMock(pr, c.mock), miss = {};
    if (!m) return "<main>" + A.header("Video çözümler") + '<div class="wrap"><p class="muted">Deneme bulunamadı.</p></div></main>';
    ((last && last.miss) || []).forEach(function (id) { miss[id] = 1; });
    var html = "<main>" + A.header(m.title + " · Çözümler") + '<div class="wrap">' +
      '<div class="note info"><div>Bir soru numarasına dokun, Puhu o soruyu tahtada adım adım çözsün. <b>Sırayla izle</b> o dersin bütün sorularını art arda anlatır.' + (last ? " Kırmızı numaralar son denemende yanlış ya da boş bıraktığın sorular." : "") + "</div></div>";
    if (last && last.miss && last.miss.length) html += '<button class="btn block" style="margin:4px 0 6px" data-act="mockSolveMiss" data-id="' + m.id + '">🎬 Yanlış ve boşlarımı çöz (' + last.miss.length + " soru)</button>";
    mockSessions(m).forEach(function (s) {
      var groups = {}, order = [];
      s.ids.forEach(function (id) { var k = subjOfQ(R.questionById(id)); if (!groups[k]) { groups[k] = []; order.push(k); } groups[k].push(id); });
      order.forEach(function (k) {
        html += '<div class="row" style="margin-top:14px"><b class="grow">' + h(R.subject(k).short) + '</b><button class="btn ghost sm" data-act="mockSolveAll" data-id="' + m.id + '" data-s="' + k + '">▶ Sırayla izle</button></div>' +
          '<div class="qmap">' + groups[k].map(function (id, i) {
            return '<button class="' + (miss[id] ? "flag" : "") + '" data-act="solveQ" data-id="' + id + '" aria-label="' + h(R.subject(k).short) + " " + (i + 1) + ". soru video çözümü" + (miss[id] ? ", son denemende yanlış ya da boş" : "") + '">' + (i + 1) + "</button>";
          }).join("") + "</div>";
      });
    });
    return html + "</div></main>";
  };
  function mockSubjIds(m, k) { return m.ids.filter(function (id) { var q = R.questionById(id); return q && subjOfQ(q) === k; }); }
  ACT.mockSolveAll = function (d) { var m = R.mockById(d.id); if (m) plusReq("cozumler", function () { A.lesson.solve(mockSubjIds(m, d.s), m.title + " · " + R.subject(d.s).short); }); };
  ACT.mockSolveMiss = function (d) { var m = R.mockById(d.id), l = lastMock(A.prog(), d.id); if (m && l && l.miss) plusReq("cozumler", function () { A.lesson.solve(l.miss, m.title + " · yanlış ve boşların", l.sel || null); }); };

  // ---------- LGS formatında deneme ----------
  function pickFor(subject, n, hard) {
    var qs = A.shuffle(R.questionsOfSubject(subject));
    // Daha önce denemede görülmemiş soruları öne al; zorlu denemede önce zor (3), sonra orta (2) sorular gelir
    var seen = A.prog().examSeen || {};
    if (hard) { var hq = qs.filter(function (q) { return q.difficulty >= 2; }); if (hq.length >= n) qs = hq; }
    qs.sort(function (a, b) { return (seen[a.id] ? 1 : 0) - (seen[b.id] ? 1 : 0) || (hard ? b.difficulty - a.difficulty : 0); });
    var out = qs.slice(0, n);
    if (out.length < n && subject === "matematik") {
      var gt = A.shuffle(R.generatorTopics);
      for (var i = 0; out.length < n; i++) out = out.concat(R.generate(gt[i % gt.length], 1));
    }
    // Soruları konu sırasına diz (gerçek sınavda olduğu gibi)
    var order = {}; R.topics.forEach(function (t, i) { order[t.id] = i; });
    return out.sort(function (a, b) { return order[a.topicId] - order[b.topicId]; }).map(function (q) { return q.id; });
  }
  ACT.examStart = function (d) {
    var K = KINDS[d.k], sessions = K.sessions.map(function (sn) {
      if (sn === "mini") {
        var ids = []; Object.keys(MINI).forEach(function (s) { ids = ids.concat(pickFor(s, MINI[s])); });
        return { name: "mini", title: "Mini deneme", dur: 30 * 60, ids: ids };
      }
      var S = R.sessions.filter(function (x) { return x.name === sn; })[0], ids2 = [];
      S.subjects.forEach(function (s) { ids2 = ids2.concat(pickFor(s, R.subject(s).lgsCount, K.hard)); });
      return { name: sn, title: S.title, dur: S.durationMinutes * 60, ids: ids2 };
    });
    var total = sessions.reduce(function (a, s) { return a + s.ids.length; }, 0);
    A.confirm("<b>" + K.title + "</b><br>" + total + " soru · " + sessions.map(function (s) { return s.dur / 60 + " dk"; }).join(" + ") + "<br><br>Süre başladıktan sonra durdurulamaz. Hazır mısın?", "Başla", function () {
      A.go({ name: "exam", exam: true, kind: d.k, title: K.title, sessions: sessions, si: 0, i: 0, ans: {}, flags: {}, spent: {}, end: Date.now() + sessions[0].dur * 1000, view: "q", t0: Date.now(), qStart: Date.now() });
    }, "Vazgeç");
  };
  function S0(c) { return c.sessions[c.si]; }
  function subjOfQ(q) { var t = R.topicById(q.topicId); return t ? t.subject : ""; }
  function trackTime(c) { var id = S0(c).ids[c.i]; if (id) c.spent[id] = (c.spent[id] || 0) + (Date.now() - c.qStart) / 1000; c.qStart = Date.now(); }

  V.exam = function (c) {
    var s = S0(c), left = Math.max(0, c.end - Date.now()) / 1000;
    var timerPill = '<span class="pill timer' + (left < 300 ? " warn" : "") + '" id="ex-timer" role="timer" aria-label="Kalan süre">' + A.mmss(left) + "</span>";
    if (c.view === "break") {
      var nx = c.sessions[c.si];
      return { noNav: true, html: '<main class="exam">' + A.header("Oturum arası", { noBack: true }) + '<div class="wrap"><div class="card center"><h3>' + h(c.sessions[c.si - 1].title) + ' tamamlandı</h3><p class="muted" style="margin:8px 0 16px">Gerçek sınavda oturumlar arasında ara verilir. Su iç, biraz dinlen. Hazır olduğunda ' + h(nx.title) + " başlayacak (" + nx.dur / 60 + " dakika, " + nx.ids.length + " soru).</p>" +
        '<button class="btn block" data-act="exNextSession">' + h(nx.title) + "'a başla</button></div></div></main>" };
    }
    if (c.view === "map") {
      var groups = {}, order = [];
      s.ids.forEach(function (id, i) { var q = R.questionById(id), k = subjOfQ(q); if (!groups[k]) { groups[k] = []; order.push(k); } groups[k].push(i); });
      var answered = s.ids.filter(function (id) { return c.ans[id]; }).length;
      return { noNav: true, html: '<main class="exam">' + A.header(s.title + " · Soru haritası", { right: timerPill }) + '<div class="wrap"><p class="exam-meta"><span>' + answered + " / " + s.ids.length + " cevaplandı</span><span>⚑ " + s.ids.filter(function (id) { return c.flags[id]; }).length + " işaretli</span></p>" +
        order.map(function (k) {
          return '<div class="qmap-sec">' + h(R.subject(k).short) + '</div><div class="qmap">' + groups[k].map(function (i) {
            var id = s.ids[i]; return '<button class="' + (c.ans[id] ? "ans " : "") + (c.flags[id] ? "flag " : "") + (i === c.i ? "cur" : "") + '" data-act="exJump" data-i="' + i + '" aria-label="Soru ' + (i + 1) + (c.ans[id] ? ", cevap " + c.ans[id] : ", boş") + (c.flags[id] ? ", işaretli" : "") + '">' + (i + 1) + "</button>";
          }).join("") + "</div>";
        }).join("") +
        '<div class="btns"><button class="btn ghost" data-act="exMapClose">Sorulara dön</button><button class="btn" data-act="exEndSession">Oturumu bitir</button></div></div></main>' };
    }
    var q = R.questionById(s.ids[c.i]), id = q.id, sel = c.ans[id], subj = R.subject(subjOfQ(q));
    var subjNo = 0; for (var j = 0; j <= c.i; j++) if (subjOfQ(R.questionById(s.ids[j])) === subj.key) subjNo++;
    return { noNav: true, html: '<main class="exam">' + A.header(s.title, { right: timerPill }) +
      '<div class="wrap"><div class="exam-meta"><span>' + h(subj.short) + " · " + subjNo + ". soru</span><span>" + (c.i + 1) + " / " + s.ids.length + "</span></div>" +
      '<div class="stem" style="margin-top:12px">' + (q.passage ? '<span class="para">' + fmt(q.passage) + "</span>" : "") + fmt(q.stem) + "</div>" +
      '<div class="opts" role="radiogroup" aria-label="Seçenekler">' + q.options.map(function (o) {
        return '<button class="opt ' + (sel === o.key ? "sel" : "") + '" role="radio" aria-checked="' + (sel === o.key) + '" data-act="exPick" data-k="' + o.key + '"><span class="k">' + o.key + '</span><span class="t">' + fmt(o.text) + "</span></button>";
      }).join("") + "</div>" +
      '<div class="exam-tools"><button class="btn ghost sm" data-act="exFlag" aria-pressed="' + !!c.flags[id] + '">' + (c.flags[id] ? "⚑ İşaretli" : "⚐ İşaretle") + '</button>' + (sel ? '<button class="btn ghost sm" data-act="exClear">Cevabı sil</button>' : "") + '<button class="btn ghost sm" data-act="exMap">' + A.icon("grid", "") + " Harita</button></div>" +
      '<div class="btns sticky-foot"><button class="btn ghost" data-act="exPrev"' + (c.i ? "" : " disabled") + '>‹ Önceki</button>' +
      (c.i + 1 < s.ids.length ? '<button class="btn" data-act="exNext">Sonraki ›</button>' : '<button class="btn" data-act="exMap">Bitir ›</button>') + "</div></div></main>" };
  };
  A.after.exam = function (c) {
    clearInterval(timer);
    timer = setInterval(function () {
      if (A.cur() !== c) { clearInterval(timer); return; }
      if (c.view === "break") return;
      var left = (c.end - Date.now()) / 1000, el = document.getElementById("ex-timer");
      if (left <= 0) { clearInterval(timer); A.closeModal(); A.toast("Süre doldu"); endSession(c); return; }
      if (el) { el.textContent = A.mmss(left); el.classList.toggle("warn", left < 300); }
    }, 1000);
  };
  ACT.exPick = function (d) { var c = A.cur(), id = S0(c).ids[c.i]; c.ans[id] = c.ans[id] === d.k ? null : d.k; A.render(); };
  ACT.exClear = function () { var c = A.cur(); c.ans[S0(c).ids[c.i]] = null; A.render(); };
  ACT.exFlag = function () { var c = A.cur(), id = S0(c).ids[c.i]; c.flags[id] = !c.flags[id]; A.render(); };
  ACT.exNext = function () { var c = A.cur(); trackTime(c); c.i = Math.min(S0(c).ids.length - 1, c.i + 1); A.render(true); };
  ACT.exPrev = function () { var c = A.cur(); trackTime(c); c.i = Math.max(0, c.i - 1); A.render(true); };
  ACT.exMap = function () { var c = A.cur(); trackTime(c); c.view = "map"; A.render(true); };
  ACT.exMapClose = function () { var c = A.cur(); c.view = "q"; c.qStart = Date.now(); A.render(true); };
  ACT.exJump = function (d) { var c = A.cur(); c.i = +d.i; c.view = "q"; c.qStart = Date.now(); A.render(true); };
  ACT.exEndSession = function () {
    var c = A.cur(), s = S0(c), empty = s.ids.filter(function (id) { return !c.ans[id]; }).length;
    A.confirm((empty ? empty + " soru boş. " : "") + h(s.title) + " bitirilsin mi? Bitirince bu oturuma dönemezsin.", "Bitir", function () { endSession(c); }, "Devam et");
  };
  function endSession(c) {
    if (c.view === "q") trackTime(c);
    if (c.si + 1 < c.sessions.length) { c.si++; c.i = 0; c.view = "break"; A.render(true); return; }
    finishExam(c);
  }
  ACT.exNextSession = function () { var c = A.cur(); c.view = "q"; c.end = Date.now() + S0(c).dur * 1000; c.qStart = Date.now(); A.render(true); };
  A.leave.exam = function (c) {
    A.confirm("Denemeden çıkarsan cevapların kaydedilmez. Çıkmak istiyor musun?", "Çık", function () { clearInterval(timer); A.stack().pop(); A.render(true); }, "Devam et");
    return false;
  };

  function finishExam(c) {
    clearInterval(timer);
    var pr = A.prog(), per = {}, topics = {}, res = [], tot = { d: 0, y: 0, b: 0 }, P = A.P();
    pr.examSeen = pr.examSeen || {};
    c.sessions.forEach(function (s) {
      s.ids.forEach(function (id) {
        var q = R.questionById(id); if (!q) return;
        var k = subjOfQ(q), a = c.ans[id], ok = a === q.correctKey;
        var p = per[k] || (per[k] = { d: 0, y: 0, b: 0, n: 0, sec: 0 });
        p.n++; p.sec += c.spent[id] || 0;
        if (!a) { p.b++; tot.b++; } else if (ok) { p.d++; tot.d++; } else { p.y++; tot.y++; }
        if (!ok) topics[q.topicId] = (topics[q.topicId] || 0) + 1;
        if (a) A.recordAnswer(q, ok, { mode: "exam" });
        if (!/^gen-/.test(id)) pr.examSeen[id] = 1;
        res.push({ id: id, ok: ok, sel: a || null });
      });
    });
    Object.keys(per).forEach(function (k) { per[k].net = net(per[k].d, per[k].y); });
    var N = net(tot.d, tot.y), full = c.kind === "full" || c.kind === "mock", maxNet = res.length;
    var rec = { id: "deneme-" + Date.now().toString(36), kind: "gen", sub: c.kind, title: c.title, date: A.today(), full: full, net: N, maxNet: maxNet, d: tot.d, y: tot.y, b: tot.b, perSubject: per, minutes: Math.round((Date.now() - c.t0) / 60000) };
    // Tahmini LGS puanı: yalnızca altı test tam soru sayısıyla çözüldüyse (tam deneme)
    var puan = R.lgsPuan ? R.lgsPuan.estimate(per) : null;
    if (puan != null) rec.puan = puan;
    if (c.mock) {
      // Özgün denemede yanlış/boş sorular ve verilen cevaplar saklanır: "Çözüm videoları" ekranı bunları işaretler
      rec.mock = c.mock;
      rec.miss = res.filter(function (r) { return !r.ok; }).map(function (r) { return r.id; });
      rec.sel = {}; res.forEach(function (r) { if (r.sel && !r.ok) rec.sel[r.id] = r.sel; });
    }
    pr.exams.push(rec);
    A.addXp(full ? 60 : c.kind === "mini" ? 20 : 35);
    A.markTask("quiz"); A.checkBadges(); A.save();
    A.stack().pop();
    A.go({ name: "examResult", exam: true, rec: rec, res: res, topics: topics, target: P.targetNet });
  }

  // ---------- Sonuç ----------
  var PACE = { sozel: 90, sayisal: 120 }; // LGS'de soru başına ortalama saniye (75 dk/50, 80 dk/40)
  V.examResult = function (c) {
    var e = c.rec, keys = R.subjects.map(function (s) { return s.key; }).filter(function (k) { return e.perSubject[k]; });
    var gap = Math.round((c.target - e.net) * 100) / 100;
    var puan = e.puan != null ? e.puan : (R.lgsPuan ? R.lgsPuan.estimate(e.perSubject) : null);
    var html = '<main class="exam">' + A.header("Deneme sonucu", { noBack: true }) + '<div class="wrap">' +
      '<div class="card center"><p class="muted small">' + h(e.title) + " · " + h(e.date) + '</p><p style="font-size:2.6rem;font-weight:900;font-variant-numeric:tabular-nums;line-height:1.1">' + e.net.toFixed(2) + '</p><p class="muted">net / ' + e.maxNet + " soru</p>" +
      (puan != null ? '<div class="lgs-puan"><small>Tahmini LGS puanı</small><b>≈ ' + puan.toFixed(2).replace(".", ",") + '</b><span class="muted small">MEB formülüyle, 2022 sınav istatistiklerine göre tahmin. Gerçek puan o yıl sınava girenlerin sonuçlarına göre değişir.</span></div>' : "") +
      (e.full ? '<p style="margin-top:8px;font-weight:700">' + (gap > 0 ? "Hedef netin " + c.target + ". Hedefe <b>" + gap.toFixed(2) + " net</b> kaldı." : "Hedef netini (" + c.target + ") geçtin!") + "</p>" : "") + "</div>" +
      '<div class="bigstat" style="margin-top:12px"><div><b class="okc">' + e.d + '</b><small>doğru</small></div><div><b class="badc">' + e.y + '</b><small>yanlış</small></div><div><b>' + e.b + "</b><small>boş</small></div></div>" +
      A.sec("Derslere göre") + '<div class="card"><table class="tbl"><tr><th>Ders</th><th>D</th><th>Y</th><th>B</th><th>Net</th></tr>' + keys.map(function (k) {
        var p = e.perSubject[k]; return '<tr style="--c:' + R.color(k) + '"><td><span class="dot"></span>' + h(R.subject(k).short) + "</td><td>" + p.d + "</td><td>" + p.y + "</td><td>" + p.b + "</td><td><b>" + p.net.toFixed(2) + "</b></td></tr>";
      }).join("") + "</table></div>" +
      A.sec("Süre analizi") + '<div class="card">' + keys.map(function (k) {
        var p = e.perSubject[k], avg = p.n ? Math.round(p.sec / p.n) : 0, pace = PACE[R.subject(k).session], slow = avg > pace;
        return '<div class="hbar" style="--c:' + (slow ? "var(--warn)" : R.color(k)) + '"><span>' + h(R.subject(k).short) + '</span><div class="bar"><i style="width:' + Math.min(100, avg / (pace * 1.5) * 100) + '%"></i></div><em>' + avg + " sn</em></div>";
      }).join("") + '<p class="src">Soru başına ortalama süre. LGS temposu: sözelde ~' + PACE.sozel + " sn, sayısalda ~" + PACE.sayisal + " sn. Turuncu çubuklar tempodan yavaş.</p></div>";
    var tids = Object.keys(c.topics).sort(function (a, b) { return c.topics[b] - c.topics[a]; }).slice(0, 6);
    if (tids.length) html += A.sec("Önce bu konulara çalış") + '<div class="list">' + tids.map(function (id) {
      var t = R.topicById(id); return '<button class="topic" style="--c:' + R.color(t.subject) + '" data-act="topic" data-id="' + id + '">' + A.subjIco(t.subject) + '<span class="grow"><b>' + h(t.title) + "</b><small>" + c.topics[id] + ' yanlış/boş</small></span><span class="chev">›</span></button>';
    }).join("") + "</div>";
    return { noNav: true, html: html + (e.d < e.maxNet ? '<button class="btn block" style="margin-top:14px" data-act="exSolveMiss">' + (e.mock && !plusHas() ? LOCK : "🎬 ") + 'Puhu yanlış ve boşlarımı çözsün (' + (e.maxNet - e.d) + ")</button>" : "") +
      '<div class="btns"><button class="btn ghost" data-act="exReview">Cevapları incele</button><button class="btn" data-act="exDone">Bitir</button></div></div></main>' };
  };
  ACT.exReview = function () { var c = A.cur(); A.go({ name: "review", exam: true, title: c.rec.title, res: c.res }); };
  ACT.exDone = function () { A.reset({ name: "home" }); };
  ACT.exSolveMiss = function () {
    var c = A.cur(), miss = c.res.filter(function (r) { return !r.ok; }), sel = {};
    if (!miss.length) { A.toast("Hepsi doğru, çözülecek soru yok!"); return; }
    miss.forEach(function (r) { if (r.sel) sel[r.id] = r.sel; });
    var go = function () { A.lesson.solve(miss.map(function (r) { return r.id; }), c.rec.title + " · yanlış ve boşların", sel); };
    // Özgün deneme sorularının video çözümü Plus'a dahildir; rastgele denemelerde ücretsizdir
    if (miss.some(function (r) { var q = R.questionById(r.id); return q && q.mock; })) plusReq("cozumler", go); else go();
  };
  A.leave.examResult = function () { A.reset({ name: "home" }); return false; };

  // ---------- MEB geçmiş sınavı: kitapçık + optik form ----------
  // MEB'in yayımladığı PDF'lerin SON sayfası cevap anahtarıdır (2026 sözel kitapçığında doğrulandı).
  // Sınav sürerken bu sayfa gösterilmez; öğrenci anahtarı ancak puanlamadan sonra görür.
  var pdfStatus = {};
  window.onPdfProgress = function (id, phase, pct) {
    pdfStatus[id] = { state: "loading", phase: phase, pct: pct };
    var el = document.getElementById("pdfmsg-" + id);
    if (el) el.textContent = (phase === "indir" ? "Kitapçık indiriliyor" : "Sayfalar hazırlanıyor") + (pct >= 0 ? " %" + pct : "") + "…";
  };
  window.onPdfReady = function (id, n, ratio) {
    pdfStatus[id] = { state: "ready", n: n, ratio: ratio || 1414 };
    var c = A.cur(); if (c && c.sid === id && (c.name === "mebExam" || c.name === "mebBook")) A.render();
  };
  window.onPdfError = function (id) { pdfStatus[id] = { state: "error" }; var c = A.cur(); if (c && c.sid === id) A.render(); };
  function canRender() { try { return !!(window.Android && Android.preparePdf && (!Android.canRenderPdf || Android.canRenderPdf())); } catch (e) { return false; } }
  /** İndirmeyi başlatır (gerekirse) ve durumu döndürür. */
  function ensurePdf(id, url) {
    var s = pdfStatus[id];
    if (canRender() && (!s || s.state === "error" && s.retry)) {
      pdfStatus[id] = s = { state: "loading", phase: "indir", pct: 0 };
      try { Android.preparePdf(id, url); } catch (e) { pdfStatus[id] = s = { state: "error" }; }
    }
    return s;
  }
  function keyHidden(sess, n) { return n > 1 ? (sess.keyPages || 1) : 0; }
  /** Kitapçık sayfaları. withKey: false iken sondaki cevap anahtarı sayfası çıkarılır. */
  function pagesHtml(id, url, sess, withKey) {
    if (!canRender()) return '<div class="card center"><p>Kitapçık MEB\'in sitesinde açılacak. Soruları orada oku, cevaplarını <b>Optik form</b>a işle.</p>' +
      (withKey ? "" : '<p class="muted small" style="margin-top:8px">Not: MEB kitapçığının son sayfası cevap anahtarıdır. Sınav bitene kadar o sayfaya bakma.</p>') +
      '<button class="btn block" style="margin-top:12px" data-act="open" data-u="' + h(url) + '">Kitapçığı aç (meb/eba)</button><p class="src">' + h(url) + "</p></div>";
    var s = ensurePdf(id, url);
    if (s.state === "ready") {
      var last = s.n - (withKey ? 0 : keyHidden(sess, s.n)), o = "";
      for (var i = 1; i <= last; i++) o += '<img class="pg" loading="lazy" style="aspect-ratio:1000/' + (s.ratio || 1414) + '" src="/pdfcache/' + id + "/" + i + '.jpg" alt="Kitapçık sayfa ' + i + '">';
      return '<p class="pz-tip">Yazılar küçükse sayfaya dokun: büyütüp küçültebilirsin.</p><div class="pages">' + o + "</div>" +
        (withKey ? "" : '<p class="src center" style="margin-top:10px">🔒 Cevap anahtarı sayfası sınav bitince açılır.</p>');
    }
    if (s.state === "error") return '<div class="card center"><p>Kitapçık indirilemedi. İnternet bağlantını kontrol edip tekrar dene.</p><div class="btns"><button class="btn ghost" data-act="pdfRetry">Tekrar dene</button></div></div>';
    return '<div class="card center"><p id="pdfmsg-' + id + '">' + (s.phase === "sayfa" ? "Sayfalar hazırlanıyor" : "Kitapçık indiriliyor") + " %" + (s.pct > 0 ? s.pct : 0) + '…</p><small class="muted">İlk açılışta MEB\'in sunucusundan bir kez indirilir.</small></div>';
  }
  ACT.pdfRetry = function () { var c = A.cur(); pdfStatus[c.sid] = { state: "error", retry: true }; A.render(); };

  function partsOf(s) { var out = [], no = 0; s.parts.forEach(function (p) { for (var i = 0; i < p.key.length; i++) out.push({ subject: p.subject, n: i + 1, gid: p.subject + "-" + (i + 1), idx: no++ }); }); return out; }
  function keyOf(s, gid) { var m = gid.split("-"), p = s.parts.filter(function (x) { return x.subject === m[0]; })[0]; return p ? p.key[+m[1] - 1] : null; }
  ACT.mebOpen = function (d) {
    var x = R.sessionById(d.id); if (!x) return;
    var draft = A.prog().mebDrafts[d.id];
    var live = !!(draft && (draft.timed ? draft.end > Date.now() : draft.started));
    A.go({ name: "mebExam", exam: true, sid: d.id, tab: "kitap", ans: draft ? draft.ans : {}, end: live && draft.timed ? draft.end : 0, started: live, timed: draft ? draft.timed !== false : true });
  };
  function examTitle(x) { return (x.exam.year ? x.exam.year + " LGS" : x.exam.title) + " · " + (x.session.session === "sozel" ? "Sözel" : "Sayısal"); }
  function sessInfo(s) {
    return s.parts.map(function (p) { return h(R.subject(p.subject).short) + " " + p.key.length; }).join(" · ");
  }
  function opticHtml(c, items) {
    var cur = "", rows = "";
    items.forEach(function (it) {
      if (it.subject !== cur) { if (cur) rows += "</div>"; rows += '<div class="op-sec" style="--c:' + R.color(it.subject) + '"><div class="op-h">' + h(R.subject(it.subject).name || R.subject(it.subject).short) + "</div>"; cur = it.subject; }
      rows += '<div class="op-row" role="radiogroup" aria-label="' + h(R.subject(it.subject).short) + " " + it.n + '. soru"><b>' + it.n + "</b>" + ["A", "B", "C", "D"].map(function (k) {
        var on = c.ans[it.gid] === k; return '<button class="bub ' + (on ? "on" : "") + '" role="radio" aria-checked="' + on + '" data-act="mebPick" data-g="' + it.gid + '" data-k="' + k + '">' + k + "</button>";
      }).join("") + "</div>";
    });
    return '<div class="optic"><div class="op-title"><b>CEVAP KÂĞIDI</b><span>Kitapçık A · <em class="op-count">' + items.filter(function (it) { return c.ans[it.gid]; }).length + "</em> / " + items.length + "</span></div>" + rows + "</div></div>";
  }
  V.mebExam = function (c) {
    var x = R.sessionById(c.sid), s = x.session, items = partsOf(s), title = examTitle(x);
    if (!c.started) {
      var st = ensurePdf(c.sid, s.pdf), ready = !canRender() || (st && st.state === "ready");
      var wait = !ready ? (st && st.state === "error" ? '<button class="btn ghost block" style="margin-top:10px" data-act="pdfRetry">Kitapçık indirilemedi · Tekrar dene</button>' :
        '<button class="btn block" style="margin-top:10px" disabled><span id="pdfmsg-' + c.sid + '">Kitapçık indiriliyor…</span></button><p class="muted small center" style="margin-top:6px">Süre, kitapçık indikten sonra <b>Başla</b>\'ya bastığında başlar.</p>') :
        '<button class="btn block" style="margin-top:10px" data-act="mebStart">Başla' + (c.timed ? " · süre başlar" : "") + "</button>";
      return { noNav: true, html: '<main class="exam">' + A.header(title) + '<div class="wrap"><div class="card"><h3>' + h(title) + '</h3><p class="muted" style="margin:6px 0 4px">' + items.length + " soru · " + s.durationMinutes + " dakika · Kitapçık A</p>" +
        '<p class="small" style="margin-bottom:12px"><b>' + (s.session === "sozel" ? "Sözel bölüm" : "Sayısal bölüm") + ":</b> " + sessInfo(s) + "</p>" +
        '<ul class="ls-list"><li><b>Kitapçık</b> sekmesinde yalnızca bu bölümün MEB kitapçığı açılır.</li><li>Cevaplarını <b>Optik form</b>a işle; kitapçığı okurken alttaki düğmeyle de açabilirsin.</li><li>Cevap anahtarı sınav bitene kadar gizlidir. Bitirince MEB anahtarıyla puanlanır: Net = D − Y ÷ 3.</li></ul>' +
        '<div class="set"><div class="grow"><b>Süre tut</b><small>Gerçek sınav gibi ' + s.durationMinutes + " dakika</small></div>" + '<button class="sw ' + (c.timed ? "on" : "") + '" role="switch" aria-checked="' + !!c.timed + '" aria-label="Süre tut" data-act="mebTimed"></button></div>' +
        wait + '</div><p class="src">Kaynak: ' + h(x.exam.source.title) + " · MEB ÖDSGM. Kitapçık MEB'in resmî adresinden açılır; uygulama soruları kopyalamaz.</p></div></main>" };
    }
    var left = c.timed ? Math.max(0, c.end - Date.now()) / 1000 : 0, done = items.filter(function (it) { return c.ans[it.gid]; }).length;
    var right = c.timed ? '<span class="pill timer' + (left < 300 ? " warn" : "") + '" id="ex-timer" role="timer">' + A.mmss(left) + "</span>" : "";
    var body = c.tab === "kitap" ? pagesHtml(c.sid, s.pdf, s, false) +
        '<div class="osheet' + (c.sheet ? " open" : "") + '" id="osheet" aria-hidden="' + !c.sheet + '"><div class="osheet-in">' + opticHtml(c, items) + '<button class="btn block" style="margin-top:12px" data-act="mebFinish">Bitir ve puanla</button></div></div>' +
        '<button class="ofab" data-act="mebSheet" aria-expanded="' + !!c.sheet + '">' + (c.sheet ? "Kitapçığa dön" : "Optik form") + ' · <span class="op-count">' + done + "</span>/" + items.length + "</button>"
      : opticHtml(c, items) + '<div class="sticky-foot"><button class="btn block" data-act="mebFinish">Bitir ve puanla</button></div>';
    return { noNav: true, html: '<main class="exam">' + A.header(title, { right: right }) + '<div class="wrap"><div class="seg" role="tablist" style="margin-bottom:12px"><button role="tab" aria-selected="' + (c.tab === "kitap") + '" class="' + (c.tab === "kitap" ? "on" : "") + '" data-act="mebTab" data-t="kitap">Kitapçık</button><button role="tab" aria-selected="' + (c.tab === "form") + '" class="' + (c.tab === "form" ? "on" : "") + '" data-act="mebTab" data-t="form">Optik form · <span class="op-count">' + done + "</span>/" + items.length + "</button></div>" +
      body + "</div></main>" };
  };
  function saveDraft(c) { var pr = A.prog(); pr.mebDrafts[c.sid] = { ans: c.ans, end: c.end, timed: c.timed, started: c.started }; A.save(); }
  A.after.mebExam = function (c) {
    clearInterval(timer); if (!c.started || !c.timed) return;
    timer = setInterval(function () {
      if (A.cur() !== c) { clearInterval(timer); return; }
      var left = (c.end - Date.now()) / 1000, el = document.getElementById("ex-timer");
      if (left <= 0) { clearInterval(timer); A.closeModal(); A.toast("Süre doldu"); mebScore(c); return; }
      if (el) { el.textContent = A.mmss(left); el.classList.toggle("warn", left < 300); }
    }, 1000);
  };
  ACT.mebTimed = function () { var c = A.cur(); c.timed = !c.timed; A.render(); };
  ACT.mebStart = function () {
    var c = A.cur(), s = R.sessionById(c.sid).session, st = pdfStatus[c.sid];
    if (canRender() && !(st && st.state === "ready")) { A.toast("Kitapçık henüz inmedi"); return; }
    c.started = true; c.end = c.timed ? Date.now() + s.durationMinutes * 60000 : 0; saveDraft(c); A.render(true);
  };
  ACT.mebTab = function (d) { var c = A.cur(); c.tab = d.t; c.sheet = false; A.render(true); };
  ACT.mebSheet = function () { var c = A.cur(); c.sheet = !c.sheet; A.render(); };
  // Seçim yerinde güncellenir: kitapçığın kaydırma konumu kaybolmaz
  ACT.mebPick = function (d, el) {
    var c = A.cur(); c.ans[d.g] = c.ans[d.g] === d.k ? null : d.k; saveDraft(c); A.sfx.tap();
    var row = el && el.parentNode;
    if (row) [].forEach.call(row.querySelectorAll(".bub"), function (b) { var on = c.ans[d.g] === b.getAttribute("data-k"); b.classList.toggle("on", on); b.setAttribute("aria-checked", on); });
    var n = partsOf(R.sessionById(c.sid).session).filter(function (it) { return c.ans[it.gid]; }).length;
    [].forEach.call(document.querySelectorAll(".op-count"), function (e) { e.textContent = n; });
  };
  ACT.mebFinish = function () {
    var c = A.cur(), items = partsOf(R.sessionById(c.sid).session), empty = items.filter(function (it) { return !c.ans[it.gid]; }).length;
    A.confirm((empty ? empty + " soru boş. " : "") + "Sınavı bitirip optik formu MEB'in cevap anahtarıyla puanlayalım mı? Bitirdikten sonra cevaplar değiştirilemez.", "Bitir ve puanla", function () { mebScore(c); }, "Devam et");
  };
  A.leave.mebExam = function (c) {
    if (!c.started) return;
    A.confirm("Çıkarsan optik formun kaydedilir, sonra kaldığın yerden devam edebilirsin." + (c.timed ? " Süre işlemeye devam eder." : ""), "Çık", function () { clearInterval(timer); saveDraft(c); A.stack().pop(); A.render(true); }, "Devam et");
    return false;
  };
  // Sınav bittikten sonra: kitapçığın tamamı (cevap anahtarı sayfası dahil)
  V.mebBook = function (c) {
    var x = R.sessionById(c.sid);
    return { noNav: true, html: '<main class="exam">' + A.header("Kitapçık · " + examTitle(x)) + '<div class="wrap">' + pagesHtml(c.sid, x.session.pdf, x.session, true) + "</div></main>" };
  };
  ACT.mebBook = function (d) { A.go({ name: "mebBook", sid: d.id }); };
  function mebScore(c) {
    clearInterval(timer);
    var x = R.sessionById(c.sid), items = partsOf(x.session), per = {}, tot = { d: 0, y: 0, b: 0 }, rows = [];
    items.forEach(function (it) {
      var a = c.ans[it.gid], p = per[it.subject] || (per[it.subject] = { d: 0, y: 0, b: 0, n: 0 });
      var key = keyOf(x.session, it.gid); p.n++; var st = !a ? "b" : a === key ? "d" : "y"; p[st]++; tot[st]++;
      rows.push({ subject: it.subject, n: it.n, key: key, a: a || null, st: st });
    });
    Object.keys(per).forEach(function (k) { per[k].net = net(per[k].d, per[k].y); });
    var pr = A.prog(), N = net(tot.d, tot.y);
    var rec = { id: c.sid, kind: "meb", title: examTitle(x), date: A.today(), full: false, net: N, maxNet: items.length, d: tot.d, y: tot.y, b: tot.b, perSubject: per };
    pr.exams.push(rec); delete pr.mebDrafts[c.sid];
    // Hafta/gün hedefine say (soru nesnesi olmadığı için yalnızca sayaçlar)
    A.ensureDay(); pr.daily.answered += tot.d + tot.y; pr.weekly.done += tot.d + tot.y;
    var t = A.today(); pr.history[t] = pr.history[t] || { q: 0, c: 0, xp: 0 }; pr.history[t].q += tot.d + tot.y; pr.history[t].c += tot.d;
    A.addXp(items.length >= 40 ? 50 : 25); A.markTask("quiz"); A.checkBadges(); A.save();
    A.stack().pop();
    A.go({ name: "mebResult", exam: true, rec: rec, rows: rows, sid: c.sid });
  }
  V.mebResult = function (c) {
    var e = c.rec, x = R.sessionById(c.sid), keys = R.subjects.map(function (s) { return s.key; }).filter(function (k) { return e.perSubject[k]; });
    var vids = R.videos.solutions.filter(function (v) { return v.exam === c.sid; }).concat(R.videos.meb.filter(function (v) { return v.exam === c.sid; }).map(function (v) { return { v: v.v, t: v.t, a: "MEB ÖDSGM" }; }));
    if (x.session.video && !vids.some(function (v) { return v.v === x.session.video; })) vids.push({ v: x.session.video, t: "Resmî çözüm videosu", a: "MEB ÖDSGM" });
    var html = '<main class="exam">' + A.header("Sonuç · " + e.title, { noBack: true }) + '<div class="wrap"><div class="card center"><p style="font-size:2.6rem;font-weight:900;line-height:1.1;font-variant-numeric:tabular-nums">' + e.net.toFixed(2) + '</p><p class="muted">net / ' + e.maxNet + " soru</p></div>" +
      '<div class="bigstat" style="margin-top:12px"><div><b class="okc">' + e.d + '</b><small>doğru</small></div><div><b class="badc">' + e.y + '</b><small>yanlış</small></div><div><b>' + e.b + "</b><small>boş</small></div></div>" +
      A.sec("Derslere göre") + '<div class="card"><table class="tbl"><tr><th>Ders</th><th>D</th><th>Y</th><th>B</th><th>Net</th></tr>' + keys.map(function (k) { var p = e.perSubject[k]; return '<tr style="--c:' + R.color(k) + '"><td><span class="dot"></span>' + h(R.subject(k).short) + "</td><td>" + p.d + "</td><td>" + p.y + "</td><td>" + p.b + "</td><td><b>" + p.net.toFixed(2) + "</b></td></tr>"; }).join("") + "</table></div>" +
      A.sec("Cevap anahtarı karşılaştırması") + '<div class="card">' + keys.map(function (k) {
        return '<div class="op-h" style="--c:' + R.color(k) + '">' + h(R.subject(k).short) + '</div><div class="keygrid">' + c.rows.filter(function (r) { return r.subject === k; }).map(function (r) {
          return '<span class="kc ' + r.st + '" title="' + r.n + ". soru: senin cevabın " + (r.a || "boş") + ", doğru " + r.key + '"><b>' + r.n + "</b>" + (r.a || "–") + (r.st === "d" ? "" : "<i>" + r.key + "</i>") + "</span>";
        }).join("") + "</div>";
      }).join("") + '<p class="legend" style="margin-top:8px"><span><i style="background:var(--ok)"></i>Doğru</span><span><i style="background:var(--bad)"></i>Yanlış (altta doğru şık)</span><span><i style="background:var(--muted)"></i>Boş</span></p></div>' +
      (vids.length ? A.sec("Çözüm videoları") + vids.map(function (v) { return A.videoCard(v, "var(--night2)"); }).join("") : "") +
      '<button class="btn ghost block" style="margin-top:14px" data-act="mebBook" data-id="' + c.sid + '">Kitapçığı ve cevap anahtarını incele</button>' +
      '<div class="btns"><button class="btn ghost" data-act="mebAgain" data-id="' + c.sid + '">Yeniden çöz</button><button class="btn" data-act="exDone">Bitir</button></div></div></main>';
    return { noNav: true, html: html };
  };
  ACT.mebAgain = function (d) { A.stack().pop(); ACT.mebOpen(d); };
  A.leave.mebResult = function () { A.reset({ name: "home" }); return false; };
})();
