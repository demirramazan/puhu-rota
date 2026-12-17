/* Açılış: görünüm ayarlarını uygula, profil yoksa tanışma ekranını, varsa Bugün ekranını aç. */
(function () {
  "use strict";
  var A = window.App;
  A.applyDevice();
  try { if (window.Android && Android.setRate) Android.setRate(String(A.db().device.rate || 1)); } catch (e) { }
  if (A.P()) { A.ensureDay(); A.reset({ name: "home" }); }
  else if (A.db().order.length) { A.switchProfile(A.db().order[0]); A.reset({ name: "home" }); }
  else A.reset({ name: "onboard", step: 0 });
})();

/* Android köprüsünden gelen olaylar: sesli soru hatası ve Google Play güncellemesi. */
(function () {
  "use strict";
  var A = window.App;
  window.onSpeechError = function (why) { A.toast(why === "yok" ? "Bu cihazda sesle soru desteklenmiyor" : "Ses anlaşılamadı, tekrar dene"); };
  window.onUpdateReady = function () {
    var c = A.cur(); if (c && c.exam) return; // sınav sırasında rahatsız etme
    A.confirm("Puhu Rota'nın yeni sürümü indirildi. Şimdi yeniden başlatılsın mı? İlerlemen silinmez.", "Yeniden başlat", function () { try { Android.completeUpdate(); } catch (e) { } }, "Sonra");
  };
  try { if (window.Android && Android.checkUpdate) setTimeout(function () { Android.checkUpdate(); }, 4000); } catch (e) { }
})();
