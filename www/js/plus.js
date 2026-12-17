/* Puhu Rota Plus · tek seferlik uygulama içi satın alma (Google Play Billing).
   - Ücretsiz kalanlar hiçbir zaman kilitlenmez: konu anlatımları, Puhu Anlatıyor, Puhu'ya Sor, testler,
     MEB kitapçıkları ve geçmiş sınavlar, YouTube videoları (telif ve güven).
   - Plus yalnızca YENİ ve özgün özellikleri açar (A.plus.require ile korunur).
   - Satın alma düğmesi veli PIN'inin arkasındadır (çocuk kendi başına satın alamaz).
   - Ödeme Android tarafında (Plus.java) Play Billing ile yapılır; sonuç window.onBilling ile gelir.
   - Tarayıcıda ve debug derlemede "Geliştirici testi" kartı aynı onBilling yolunu sahte olaylarla dener. */
(function () {
  "use strict";
  var A = window.App, h = A.h, V = A.views, ACT = A.act;

  var FEATURES = [
    { id: "denemeler", ico: "🏁", t: "Puhu özgün deneme seti", d: "LGS formatında yeni tam denemeler" },
    { id: "cozumler", ico: "🎬", t: "Puhu'nun video çözümleri", d: "Deneme sorularını Puhu tahtada adım adım çözer" },
    { id: "rapor", ico: "📊", t: "Ayrıntılı veli raporu", d: "Ders ders doğruluk ve son 4 haftanın gidişatı" },
    { id: "plan", ico: "🗓", t: "Kişisel LGS çalışma planı", d: "Eksik konulara göre haftalık plan (yakında)" }
  ];
  var FREE = ["Tüm konu anlatımları ve Puhu Anlatıyor", "Puhu'ya Sor", "Konu testleri ve LGS formatında rastgele denemeler", "MEB geçmiş sınavları ve kitapçıkları", "Konu ve çözüm videoları"];

  function st() { var d = A.db().device; return d.plus || (d.plus = { owned: false }); }
  var info = { price: "", ready: false, msg: "", busy: false };
  function nat() { try { return !!(window.Android && Android.plusConnect); } catch (e) { return false; } }
  // Geliştirici testi: tarayıcıda ve debug derlemede açık, mağazadaki (release) sürümde kapalı
  function devTest() { try { return !nat() || !!(Android.isDebug && Android.isDebug()); } catch (e) { return true; } }

  // ANA ANAHTAR: false iken Plus uygulamada hiç görünmez (Profil girişi, kilitler, 🔒 yok), bütün özellikler
  // herkese açıktır ve Google Play'e bağlanılmaz. Ücretli sürüme geçerken true yapın.
  var ENABLED = false;

  A.plus = {
    enabled: ENABLED,
    has: function () { return !ENABLED || !!st().owned; },
    features: FEATURES,
    /** Plus özelliği: sahipse cb çalışır, değilse tanıtım ekranı açılır. */
    require: function (feature, cb) { if (A.plus.has()) cb(); else A.go({ name: "plus", feature: feature }); },
    devTest: devTest
  };

  // ---------- Play Billing'den gelen olaylar ----------
  window.onBilling = function (e) {
    if (typeof e === "string") { try { e = JSON.parse(e); } catch (x) { return; } }
    var s = st(); info.busy = false;
    switch (e.type) {
      case "ready": info.ready = true; info.msg = ""; break;
      case "product": info.price = e.price || ""; info.ready = true; break;
      case "noproduct": info.msg = "Ürün Google Play'de bulunamadı (Play Console'da \"rota_plus\" ürünü etkin mi?)"; break;
      case "owned":
        var was = s.owned;
        s.owned = true; s.test = !!e.test; s.order = e.order || ""; s.since = s.since || A.today(); s.pending = false;
        A.save(); if (!was) { A.toast("🎉 Puhu Rota Plus açıldı. Teşekkürler!"); A.sfx.ok(); }
        break;
      case "pending": s.pending = true; A.save(); A.toast("Ödeme bekleniyor; onaylanınca Plus kendiliğinden açılacak"); break;
      case "none":
        // Geri yüklemede satın alma yoksa (iade edilmiş ya da hiç alınmamış) gerçek Plus kapanır; test satın alımına dokunulmaz
        if (s.owned && !s.test) { s.owned = false; A.save(); }
        s.pending = false; break;
      case "cancel": A.toast("Satın alma iptal edildi"); break;
      case "error": info.msg = e.msg || "Google Play'e bağlanılamadı"; A.toast(info.msg); break;
    }
    var c = A.cur(); if (c && c.name === "plus") A.render();
  };
  if (ENABLED && nat()) setTimeout(function () { try { Android.plusConnect(); } catch (e) { } }, 1500); // açılışta: fiyatı al, satın alımları geri yükle

  // ---------- Tanıtım ekranı ----------
  V.plus = function (c) {
    var s = st(), own = s.owned, P = A.P();
    var feat = c.feature && FEATURES.filter(function (f) { return f.id === c.feature; })[0];
    var html = "<main>" + A.header("Puhu Rota Plus") + '<div class="wrap">' +
      '<div class="plus-hero"><span class="owlbox">' + Mascot.owl({ mood: own ? "cheer" : "happy", color: P && P.avatar.color, acc: P && P.avatar.acc }) + '</span>' +
      "<div><b>Puhu Rota Plus</b><small>" + (own ? "✓ Açık · teşekkürler!" : "Tek seferlik satın alma · abonelik yok") + "</small></div></div>" +
      (feat && !own ? '<div class="note info" style="margin-top:12px"><div><b>' + feat.ico + " " + h(feat.t) + "</b> Plus'a dahil bir özellik.</div></div>" : "") +
      A.sec("Plus'a dahil") + '<div class="card">' + FEATURES.map(function (f) {
        return '<div class="set"><span class="plus-ico" aria-hidden="true">' + f.ico + '</span><div class="grow"><b>' + h(f.t) + "</b><small>" + h(f.d) + "</small></div>" + (own ? '<span class="tag">✓</span>' : "🔒") + "</div>";
      }).join("") + "</div>" +
      A.sec("Her zaman ücretsiz") + '<div class="card"><ul class="ls-list">' + FREE.map(function (x) { return "<li>" + h(x) + "</li>"; }).join("") + "</ul></div>";

    if (own) {
      html += '<p class="src center" style="margin-top:12px">' + (s.test ? "🧪 Bu bir <b>test</b> satın alımıdır, ödeme alınmadı." : "Satın alma Google hesabına bağlıdır; telefon değişince <b>Satın alımları geri yükle</b> ile açılır.") + "</p>";
    } else if (c.gate) {
      // Veli onayı: satın alma veli PIN'i ile
      html += '<div class="card center" style="margin-top:12px"><h3>Veli onayı</h3><p class="muted small" style="margin:6px 0 12px">' +
        (P.parentPin ? "Satın almak için veli PIN'ini girin." : "Satın alma yalnızca veli onayıyla yapılır. Önce Profil › Veli ekranı'ndan bir veli PIN'i oluşturun.") + "</p>" +
        (P.parentPin ? '<div class="field"><input id="plusPin" type="password" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="Veli PIN\'i" style="text-align:center;letter-spacing:.6em;font-size:1.4rem" data-enter="plusPinOk"></div><button class="btn block" style="margin-top:12px" data-act="plusPinOk">Onayla ve satın al</button>'
          : '<button class="btn block" data-act="go" data-n="parent">Veli PIN\'i oluştur</button>') +
        '<button class="btn ghost block" style="margin-top:8px" data-act="plusGate" data-v="0">Vazgeç</button></div>';
    } else {
      var label = nat() ? (info.price ? "Satın al · " + h(info.price) : info.msg ? "Google Play'e bağlanılamadı" : "Fiyat alınıyor…") : "Satın al (bu cihazda Google Play yok)";
      html += '<button class="btn block plus-buy" style="margin-top:14px" data-act="plusGate" data-v="1"' + (nat() && !info.price ? " disabled" : !nat() ? " disabled" : "") + ">" + label + "</button>" +
        (s.pending ? '<p class="muted small center" style="margin-top:6px">⏳ Bekleyen bir ödeme var; onaylanınca Plus açılır.</p>' : "") +
        '<button class="btn ghost block" style="margin-top:8px" data-act="plusRestore">Satın alımları geri yükle</button>' +
        (info.msg ? '<p class="muted small center" style="margin-top:6px">' + h(info.msg) + "</p>" : "");
    }
    html += '<p class="src">Ödeme Google Play üzerinden yapılır; uygulama kart bilgisi görmez. İade ve faturalar Google Play hesabından yönetilir.</p>';

    if (devTest()) {
      html += A.sec("🧪 Geliştirici testi") + '<div class="card plus-dev"><p class="muted small" style="margin-bottom:10px">Yalnızca tarayıcıda ve debug derlemede görünür; mağaza sürümünde yoktur. Gerçek ödeme yapılmaz, Google Play\'den gelen sonuçlar taklit edilir.</p>' +
        '<div class="btns"><button class="btn sm" data-act="plusSim" data-t="owned">✓ Başarılı satın alma</button><button class="btn ghost sm" data-act="plusSim" data-t="pending">⏳ Ödeme beklemede</button>' +
        '<button class="btn ghost sm" data-act="plusSim" data-t="cancel">✗ Kullanıcı iptal etti</button><button class="btn ghost sm" data-act="plusSim" data-t="error">⚠ Bağlantı hatası</button>' +
        '<button class="btn ghost sm" data-act="plusSim" data-t="refund">↩ İade (geri yüklemede yok)</button><button class="btn ghost sm" data-act="plusSim" data-t="reset">Sıfırla</button></div>' +
        '<p class="src">Durum: ' + (s.owned ? "Plus açık" + (s.test ? " (test)" : "") : "Plus kapalı") + (s.pending ? " · bekleyen ödeme" : "") + "</p></div>";
    }
    return html + "</div></main>";
  };
  A.after.plus = function () { if (nat() && !info.price) { try { Android.plusConnect(); } catch (e) { } } };

  ACT.plus = function (d) { A.go({ name: "plus", feature: d && d.f }); };
  ACT.plusGate = function (d) { var c = A.cur(); c.gate = d.v === "1"; A.render(); if (c.gate) setTimeout(function () { var i = document.getElementById("plusPin"); if (i) i.focus(); }, 60); };
  ACT.plusPinOk = function () {
    var c = A.cur(), P = A.P(), v = (document.getElementById("plusPin") || {}).value || "";
    if (!/^\d{4}$/.test(v)) { A.toast("4 haneli bir PIN girin"); return; }
    if (A.pinHash(v) !== P.parentPin) { A.sfx.bad(); A.toast("PIN yanlış"); return; }
    c.gate = false; info.busy = true; A.render();
    try { Android.plusBuy(); } catch (e) { A.toast("Google Play açılamadı"); }
  };
  ACT.plusRestore = function () {
    if (!nat()) { A.toast("Geri yükleme Google Play'li telefonda çalışır"); return; }
    A.toast("Satın alımlar kontrol ediliyor…");
    try { Android.plusRestore(); } catch (e) { }
  };
  // Geliştirici testi: Play Billing olaylarını taklit eder (aynı onBilling kodundan geçer)
  ACT.plusSim = function (d) {
    if (!devTest()) return;
    var t = d.t;
    if (t === "owned") window.onBilling({ type: "owned", test: true, order: "TEST-" + Date.now().toString(36) });
    else if (t === "pending") window.onBilling({ type: "pending" });
    else if (t === "cancel") window.onBilling({ type: "cancel" });
    else if (t === "error") window.onBilling({ type: "error", msg: "Test: Google Play hizmetine ulaşılamadı" });
    else if (t === "refund") { var s = st(); s.test = false; window.onBilling({ type: "none" }); A.toast("İade edildi: Plus kapandı"); }
    else if (t === "reset") { A.db().device.plus = { owned: false }; A.save(); A.toast("Plus sıfırlandı"); A.render(); }
  };
})();
