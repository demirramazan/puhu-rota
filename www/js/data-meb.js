/* MEB'in geçmiş LGS (Merkezî Sınav) kitapçıkları ve örnek soru paketleri.
   Telif: Kitapçıklar MEB ÖDSGM'ye aittir; izinsiz çoğaltılamaz. Bu yüzden uygulama soruları KOPYALAMAZ, kitapçığı
   yalnızca MEB'in resmî adresinden açar (PDF görüntüleyici). Uygulamada saklanan tek veri, MEB'in kamuya açık cevap
   anahtarıdır; öğrenci optik formu doldurur, uygulama resmî anahtarla puanlar.
   Kaynak sayfalar: https://www.meb.gov.tr ve https://odsgm.meb.gov.tr (Merkezî Sınav soru kitapçıkları ve cevap anahtarları).
   Kitapçık: A. 2018 ve 2019 kitapçıklarının resmî bağlantısı bulunamadığı için eklenmedi. */
(function (R) {
  var EBA = "https://cdn.eba.gov.tr/";
  function exam(year, date, sozelUrl, sayisalUrl, keys, video) {
    return {
      id: "lgs-" + year, year: year, date: date, title: year + " LGS", booklet: "A", status: "published",
      source: { type: "meb_cikmis", title: year + " Merkezî Sınav (LGS) A kitapçığı", url: sozelUrl, year: year },
      sessions: [
        { id: "lgs-" + year + "-sozel", session: "sozel", durationMinutes: 75, pdf: sozelUrl,
          parts: [{ subject: "turkce", key: keys.turkce }, { subject: "inkilap", key: keys.inkilap }, { subject: "din", key: keys.din }, { subject: "ingilizce", key: keys.ingilizce }] },
        { id: "lgs-" + year + "-sayisal", session: "sayisal", durationMinutes: 80, pdf: sayisalUrl,
          parts: [{ subject: "matematik", key: keys.matematik }, { subject: "fen", key: keys.fen }] }
      ]
    };
  }
  R.pastExams = [
    exam(2026, "2026-06-13", EBA + "yardimcikaynaklar/2026/06/trlgs/a_2026_sozel.pdf", EBA + "yardimcikaynaklar/2026/06/trlgs/a_2026_sayisal.pdf",
      { matematik: "BBDCBCADDABDACACDBBC", fen: "CADBACBDBCBADCADBCAB", turkce: "ABDADCADABDCACDCBDCB", inkilap: "BDCACABDBC", din: "DCAACBDCAB", ingilizce: "DCADBBDACB" }),
    exam(2025, "2025-06-15", EBA + "yardimcikaynaklar/2025/06/lgs/2025sozel.pdf", EBA + "yardimcikaynaklar/2025/06/lgss/2025sayisal.pdf",
      { matematik: "DCCBADABDDBCCBBDACBA", fen: "ACDCBDADBCCBADACBCAD", turkce: "BACDCDBDCADCDABCCBAB", inkilap: "CADBADCBBD", din: "CDBBADBCAA", ingilizce: "ACDBCACDDB" }),
    exam(2024, "2024-06-02", EBA + "yardimcikaynaklar/2024/06/lgs/2024sozel.pdf", EBA + "yardimcikaynaklar/2024/06/lgs/2024sayisal.pdf",
      { matematik: "DBABBDAABBCDADCCDCBC", fen: "BDDABCDACDBACACDBABC", turkce: "ACDCADCBACBDAABCBDDC", inkilap: "ABADCDBCAB", din: "CDABCCBDBA", ingilizce: "BDADCBACCD" }),
    exam(2023, "2023-06-04", EBA + "yardimcikaynaklar/2023/06/2023_sozel.pdf", EBA + "yardimcikaynaklar/2023/06/2023_sayisal.pdf",
      { matematik: "CABDBCBABCBDCADBADCA", fen: "ADBCBCADABBCDBACADCD", turkce: "ACDCBCBADCBBDABBADDC", inkilap: "CDCBADCDAB", din: "BCDCADBADC", ingilizce: "ADCBADBCAC" }),
    exam(2022, "2022-06-05", EBA + "icerik/lgs/2022_sozel_bolum_a_kitapcigi_ve_cevap_anahtari.pdf", EBA + "icerik/lgs/2022_sayisal_bolum_a_kitapcigi_ve_cevap_anahtari.pdf",
      { matematik: "DABDCCABDACBDCBCDACB", fen: "DBCACBCDACDABBACBDAD", turkce: "BDCADBCBADACBBCCADCB", inkilap: "ACDBCBACDD", din: "ACBADCBDAC", ingilizce: "DCABADBCBA" }),
    exam(2021, "2021-06-06", EBA + "icerik/lgs/2021_SOZEL_BOLUM_A_.pdf", EBA + "icerik/lgs/2021_SAYISAL_BOLUM_A_.pdf",
      { matematik: "BBDCABADDCCABCADBBAC", fen: "DABCBACDBBADCADBACCD", turkce: "CDCABBDAADCABBDACADC", inkilap: "BDCADCBCAD", din: "BCBADCADBA", ingilizce: "CADBADADCB" }),
    exam(2020, "2020-06-20", "https://www.meb.gov.tr/meb_iys_dosyalar/2020_06/21195531_2020_sozel_bolum_a.pdf", "https://www.meb.gov.tr/meb_iys_dosyalar/2020_06/21195513_2020_sayisal_bolum_a.pdf",
      { matematik: "DACDABCACBCBDBDBCBAD", fen: "DCACCDDBCABADCCBBDAB", turkce: "BDCCAADBCDCACBABDACA", inkilap: "CDBAABDACC", din: "BDABCDACBD", ingilizce: "BCBDCABADC" })
  ];
  // MEB'in sınav öncesi yayımladığı örnek soru paketleri (daha kısa; süre soru sayısına göre orantılanır)
  R.mebSamples = [
    { id: "meb-ornek-2025-04", title: "Nisan 2025 Örnek Sorular", date: "2025-04", status: "published",
      source: { type: "meb_ornek", title: "MEB ÖDSGM Nisan 2025 örnek soruları", url: EBA + "yardimcikaynaklar/2025/04/ornek/sozel.pdf" },
      sessions: [
        { id: "meb-ornek-2025-04-sozel", session: "sozel", durationMinutes: 38, pdf: EBA + "yardimcikaynaklar/2025/04/ornek/sozel.pdf", video: "c6f0qY2ZZHA",
          parts: [{ subject: "turkce", key: "BCBBABCDBA" }, { subject: "inkilap", key: "CDDBA" }, { subject: "din", key: "ACBCD" }, { subject: "ingilizce", key: "BABCD" }] },
        { id: "meb-ornek-2025-04-sayisal", session: "sayisal", durationMinutes: 40, pdf: EBA + "yardimcikaynaklar/2025/04/ornek/sayisall.pdf",
          parts: [{ subject: "matematik", key: "CABCBCDCAB" }, { subject: "fen", key: "DABCBBACDC" }] }
      ] },
    { id: "meb-ornek-2024-02", title: "Şubat 2024 Örnek Sorular (Sayısal)", date: "2024-02", status: "published",
      source: { type: "meb_ornek", title: "MEB ÖDSGM Şubat 2024 örnek soruları", url: EBA + "yardimcikaynaklar/2024/02/ornek/sayisal_1.pdf" },
      sessions: [
        { id: "meb-ornek-2024-02-sayisal", session: "sayisal", durationMinutes: 40, pdf: EBA + "yardimcikaynaklar/2024/02/ornek/sayisal_1.pdf",
          parts: [{ subject: "matematik", key: "ACDBBCBCDA" }, { subject: "fen", key: "ACCABDBADC" }] }
      ] }
  ];
  R.sessionById = function (id) {
    var all = R.pastExams.concat(R.mebSamples), i, j;
    for (i = 0; i < all.length; i++) for (j = 0; j < all[i].sessions.length; j++) if (all[i].sessions[j].id === id) return { exam: all[i], session: all[i].sessions[j] };
    return null;
  };
})(window.ROTA);
