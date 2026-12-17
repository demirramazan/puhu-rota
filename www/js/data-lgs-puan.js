/* Tahmini LGS puanı (Merkezî Sınav Puanı, MSP).
   MEB'in formülü (2026 LGS Başvuru ve Uygulama Kılavuzu, 11. bölüm):
     Ham puan HP = doğru − yanlış / 3
     Standart puan SP = 10 × (HP − test ortalaması) / test standart sapması + 50
     Ağırlıklı standart puan ASP = SP × katsayı (Türkçe, Matematik, Fen 4; İnkılap, Din, Yabancı dil 1)
     TASP = ASP'lerin toplamı
     MSP = 100 + 400 × (TASP − En küçük TASP) / (En büyük TASP − En küçük TASP)
   Ortalama, standart sapma ve en küçük/en büyük TASP o yıl sınava giren herkesin sonucundan çıkar; sınavdan önce
   bilinemez. Bu yüzden puan TAHMİNDİR. Tahmin iki kesin noktaya dayanır:
     • Bütün testleri tam yapan öğrenci en büyük TASP'yi alır → 500 (her yıl yüzlerce öğrenci tam puan alıyor).
     • MSP, TASP'nin doğrusal dönüşümü olduğundan ortalama öğrenci (bütün SP'leri 50) yayımlanan ortalama MSP'yi alır.
   Bu iki nokta en küçük TASP'ye gerek bırakmaz. İstatistikler MEB'in alt test ortalamalarını ve standart sapmalarını
   yayımladığı en güncel rapordan alınmıştır (2023–2026 raporlarında bu tablo yok):
     MEB ÖDSGM, "Ortaöğretim Kurumlarına İlişkin Merkezi Sınav 2022" raporu, Tablo 4 ve Grafik 8 (sınava katılan tüm öğrenciler).
   Raporda değerler doğru cevap sayısı içindir; MEB ham puanı kullanır. Bu fark puanı birkaç puan aşağı çekebilir.
   Yeni istatistik yayımlanınca yalnızca aşağıdaki değerleri güncelleyin. */
(function (R) {
  R.lgsPuan = {
    source: "MEB 2022 Merkezi Sınav raporu istatistikleri",
    meanMsp: 285.88,
    // ders: [soru sayısı, ortalama, standart sapma, ağırlık katsayısı]
    tests: {
      turkce: [20, 9.22, 4.61, 4],
      inkilap: [10, 5.54, 2.59, 1],
      din: [10, 6.45, 2.68, 1],
      ingilizce: [10, 4.59, 3.34, 1],
      matematik: [20, 4.74, 4.26, 4],
      fen: [20, 9.50, 5.02, 4]
    },
    /** perSubject: {ders: {d, y, n}} — altı testin hepsi tam soru sayısıyla çözülmüşse tahmini puanı, değilse null döner. */
    estimate: function (perSubject) {
      var T = this.tests, keys = Object.keys(T), sum = 0, top = 0;
      for (var i = 0; i < keys.length; i++) {
        var k = keys[i], t = T[k], p = perSubject && perSubject[k];
        if (!p || p.n !== t[0]) return null;
        sum += t[3] * ((p.d - p.y / 3) - t[1]) / t[2];
        top += t[3] * (t[0] - t[1]) / t[2];
      }
      var msp = this.meanMsp + (500 - this.meanMsp) * sum / top;
      return Math.round(Math.max(100, Math.min(500, msp)) * 100) / 100;
    }
  };
})(window.ROTA);
