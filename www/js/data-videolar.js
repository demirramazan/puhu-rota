/* Video kütüphanesi. Yalnızca YouTube'un resmî gömülü oynatıcısıyla (youtube-nocookie) uygulama içinde oynatılır;
   indirme, ses çıkarma veya reklam atlama yapılmaz. Seçim ölçütü: YouTube aramasında konu başına en çok izlenen
   konu anlatımları (Aralık 2026). Tüm kimlikler YouTube oEmbed ile doğrulanır: node tools/check-videos.js
   Yeni video eklemeden önce içerik ekibi onayı gerekir (approved: true). */
(function (R) {
  function v(id, t, a, views, k) { return { v: id, t: t, a: a, views: views || "", k: k || "anlatim", approved: true }; }
  function q(id, t, a, views) { return v(id, t, a, views, "soru"); }
  R.videos = {
    byTopic: {
      "mat-8-carpanlar-katlar": [v("bu8u-kiNH7s", "EBOB EKOK · Aralarında Asal Sayılar", "Partikül Matematik", "456 B"), v("JtnQ00Hqkgc", "EBOB - EKOK ve Aralarında Asal Sayılar", "tonguç 8. Sınıf", "444 B"), q("Sa8DryG1a2I", "Çarpanlar Katlar · EBOB EKOK Beceri Temelli Soru Çözümü", "Partikül Matematik", "179 B"), q("pze8ipJotfA", "EBOB - EKOK Soru Çözümü · LGS Ustası", "tonguç 8. Sınıf", "111 B")],
      "mat-8-ustlu-ifadeler": [v("DC2bryExC6Y", "Üslü İfadeler · Konu Özeti", "tonguç 8. Sınıf", "480 B"), v("h5EYcn2JxVY", "Üslü İfadeler", "Partikül Matematik", "353 B"), q("BpwIj0qBlMQ", "Üslü İfadeler · Tüm Soru Tipleri", "Partikül Matematik", "173 B"), q("9mY87jnMD4I", "Üslü İfadeler · Tüm Soru Tipleri (TST 2)", "Partikül Matematik", "121 B")],
      "mat-8-karekoklu": [v("Vt13PBZCBYg", "Kareköklü İfadeler · Tam Kare Sayılar ve Yaklaşık Değer", "Partikül Matematik", "213 B"), v("UKEVc8bvXgE", "Kareköklü İfadeler · Full Tekrar", "Derslike", "171 B"), q("msAxmct1f8g", "Kareköklü İfadeler · Tüm Soru Tipleri", "Partikül Matematik", "166 B"), q("GKaSmn_dlW0", "20 Soruda Kareköklü İfadeler", "Çopur Hoca", "17 B")],
      "mat-8-veri-analizi": [v("Y_8FJixuDrU", "Veri Analizi", "Partikül Matematik", "197 B"), v("KEzB33Zdcx0", "Veri Analizi · 5 Dakikada Tekrar", "tonguç 8. Sınıf", "215 B"), q("JmWBv82UJgQ", "Veri Analizi · Yeni Nesil Soru Çözümü", "Partikül Matematik", "80 B"), q("kQHkVVbN_t4", "Veri Analizi · LGS 2027", "Partikül Matematik", "56 B")],
      "mat-8-olasilik": [v("0JluS2tlHYA", "Olasılık", "Partikül Matematik", "198 B"), v("l8986sY3Tdg", "Olasılık", "tonguç 8. Sınıf", "159 B"), q("8oxqrYWi9Ug", "Olasılık · Tüm Soru Tipleri", "Partikül Matematik", "53 B"), q("no-kv05whvo", "Olasılık · Yeni Nesil Soru Çözümü", "Partikül Matematik", "32 B")],
      "mat-8-cebirsel": [v("eqgU5Ar2y_0", "Cebirsel İfadeler", "Partikül Matematik", "313 B"), v("ONEzWxabe_4", "Özdeşlikler", "Partikül Matematik", "173 B"), v("pJnkc_Rh-94", "Cebirsel İfadeler", "tonguç 8. Sınıf", "222 B"), q("1XjqQvN_VUk", "Cebirsel İfadeler ve Özdeşlikler · Tüm Soru Tipleri", "Partikül Matematik", "93 B"), q("QbuGpAdlxv4", "Cebirsel İfadeler ve Özdeşlikler · Yeni Nesil Soru Çözümü", "Partikül Matematik", "79 B")],
      "fen-8-mevsimler": [v("1lhtbG8l5Bc", "Mevsimlerin Oluşumu · Konu Özeti", "tonguç 8. Sınıf", "734 B"), v("alcKj5-UDoM", "Tekte Bitir: Mevsimler ve İklim", "Hız Yayınları Ortaokul", "574 B"), q("5qi0LGdLlow", "Mevsimler ve İklim · Full Tekrar Soru Çözümü", "Mehmet HOCA ile FEN", "14 B")],
      "fen-8-iklim": [v("bHxvwVoCgZo", "İklim ve Hava Hareketleri · Konu Özeti", "tonguç 8. Sınıf", "274 B"), v("VEreprhnp4A", "İklim ve Hava Hareketleri", "Derslike", "134 B"), q("sMihuLxC49Y", "Mevsimler ve İklim · Çıkması Muhtemel 20 Soru", "Mozaik Yayınları", "6 B")],
      "fen-8-dna": [v("z3NI6YdqTGE", "DNA ve Genetik Kod · Konu Özeti", "tonguç 8. Sınıf", "568 B"), v("HQ3jznMto4Y", "DNA ve Genetik Kod · 5 Dakikada Tekrar", "tonguç 8. Sınıf", "721 B"), q("M79a7Iq7xbQ", "DNA ve Genetik Kod · LGS Tarzı Yeni Nesil Soru Çözümü", "Derslike", "114 B"), q("bKgemvMhgxE", "DNA ve Genetik Kod · Yeni Nesil Soru Çözümü", "Derslike", "76 B")],
      "fen-8-kalitim": [v("bunxhLwjTjw", "Kalıtım · Detaylı Konu Anlatımı", "tonguç 8. Sınıf", "550 B"), v("Hy2EaB0l18M", "Kalıtım", "tonguç 8. Sınıf", "389 B"), q("c57SltWS0hk", "Kalıtım Soru Çözümü", "tonguç 8. Sınıf", "104 B"), q("gIDoLhQJ8-A", "Kalıtım · Yeni Nesil Sorular Nasıl Çözülür?", "Derslike", "68 B")],
      "fen-8-mutasyon": [v("uo7XTc_uDXY", "Mutasyon, Modifikasyon, Adaptasyon", "tonguç 8. Sınıf", "289 B"), v("2JiHldb0vRA", "Tekte Bitir: Mutasyon, Modifikasyon ve Biyoteknoloji", "Hız Yayınları Ortaokul", "31 B"), q("Wp4kdH_bSbg", "Mutasyon, Modifikasyon ve Adaptasyon · LGS Soru Çözümleri", "Hocalara Geldik 8.Sınıf", "16 B"), q("uwJciPXSIEU", "Mutasyon, Modifikasyon, Adaptasyon · Konu Konu Sorular", "Hız Yayınları Ortaokul", "15 B")],
      "fen-8-basinc": [v("r2FeQ1nezIs", "Katı - Sıvı Basıncı", "tonguç 8. Sınıf", "639 B"), v("ngE_L9p1a1A", "Tekte Bitir: Basınç", "Hız Yayınları Ortaokul", "197 B"), q("FIL_zJaZIO0", "Katı, Sıvı ve Gaz Basıncı · LGS Tarzı Soru Çözümü", "Derslike", "106 B"), q("K2eaIPnaJrs", "Sıvı Basıncı · Zor Sorular", "Hız Yayınları Ortaokul", "69 B")],
      "fen-8-periyodik": [v("EVHEsMnWX7g", "Periyodik Sistem", "tonguç 8. Sınıf", "289 B"), v("HrADL7Qj-_0", "Periyodik Sistem", "Derslike", "121 B"), v("8RFW5spP8sY", "Tekte Bitir: Periyodik Sistem ve Kimyasal Tepkimeler", "Hız Yayınları Ortaokul", "96 B"), q("thiWTZk8yfg", "Periyodik Sistem · Soru Çözümü", "Mozaik Yayınları", "3 B")],
      "trk-8-sozcukte-anlam": [v("5vTespso6nA", "Sözcükte Anlam", "tonguç 8. Sınıf", "220 B"), v("MeHh_AvxN8I", "Sözcükte Anlam", "tonguç 8. Sınıf", "195 B"), q("XAswwZDeApU", "8. Sınıf Sözcükte Anlam Soru Çözümü", "Eyüp Hoca'yla Türkçe ve Edebiyat", "7 B"), q("4RZqsvJvCrA", "Sözcükte Anlam · Soru Çözümü", "Mozaik Yayınları", "1 B")],
      "trk-8-cumlede-anlam": [v("WMs5-s0dX9M", "Cümlede Anlam · Detaylı Konu Anlatımı", "tonguç 8. Sınıf", "124 B"), v("VfB7AgVHB90", "Cümlede Anlam · Konu Özeti", "tonguç 8. Sınıf", "100 B"), q("EsIs1Wvp260", "Cümlede Anlam · LGS Tarzı Zor Sorular", "Hız Yayınları Ortaokul", "14 B"), q("wns-pCz8y3Q", "Tek Videoda Cümlede Anlam", "Osman Sarı", "5 B")],
      "trk-8-paragraf": [v("3FfnR5Cs75k", "LGS Paragraf Taktikleri", "Rüştü Hoca ile LGS Türkçe", "61 B"), v("inLuwmhO6BU", "LGS Paragraf Sorularında Etkili Çözüm Yolları", "tonguç 8. Sınıf", "57 B"), q("8twYWyvkwYg", "Paragrafta Anlam Soru Çözümü", "tonguç 8. Sınıf", "199 B"), q("CkJsj2PXeAo", "Paragraf Soru Çözümü · Zor Sorular", "Hız Yayınları Ortaokul", "23 B")],
      "trk-8-fiilimsiler": [v("3Fd6ftsbDEM", "Tekte Bitir: Fiilimsiler · Full Konu Anlatımı", "Hız Yayınları Ortaokul", "467 B"), v("yqBsNgtPnWs", "Fiilimsi · Konu Özeti", "tonguç 8. Sınıf", "628 B"), q("Sz1OfiCNVW4", "Fiilimsiler · Yeni Nesil Soru Çözümü", "tonguç 8. Sınıf", "137 B"), q("CLcHy074vvY", "Fiilimsi Soru Çözümü · Öğreten Sorular", "Neslihan Çopur", "58 B")],
      "trk-8-ogeler": [v("xeN077ZDnrQ", "Cümlenin Ögeleri · 8. Sınıf", "Derslike", "574 B"), v("VwXLUYC8Xag", "Cümlenin Ögeleri · 5 Dakikada Tekrar", "tonguç 8. Sınıf", "801 B"), q("GUTkZWzi2uc", "Cümlenin Ögeleri Nasıl Bulunur? · Soru Çözümü", "tonguç 8. Sınıf", "42 B"), q("Clz77dA7Jos", "Cümlenin Ögeleri · Test Çözümü", "Hız Yayınları Ortaokul", "39 B")],
      "trk-8-yazim-noktalama": [v("fTy1vtagJ2o", "Noktalama İşaretleri · 5 Dakikada Tekrar", "tonguç 8. Sınıf", "265 B"), v("UOWCB4Fl-vA", "Yazım Kuralları", "tonguç 8. Sınıf", "129 B"), q("W4wNXg2WMy0", "Yazım Kuralları · Soru Çözümü", "Rüştü Hoca ile LGS Türkçe", "12 B"), q("1hokBz4_RqQ", "Yazım Kuralları · Konu Anlatımı ve Soru Çözümü", "Hocam Anlatır LGS Hazırlık", "1 B")],
      "trk-8-soz-sanatlari": [v("oywQbXo1zqs", "Söz Sanatları", "tonguç 8. Sınıf", "66 B"), v("45cQKhfsOxU", "Tekte Bitir: Söz Sanatları", "Hız Yayınları Ortaokul", "7 B"), q("ljA4MgClNT4", "Söz Sanatları · Soru Çözümleri", "Hocalara Geldik 8.Sınıf", "10 B")],
      "ink-8-kahraman": [v("0LK_U4dld_A", "Bir Kahraman Doğuyor, Millî Uyanış · Full Tekrar", "tonguç 8. Sınıf", "221 B"), v("QlVIK4Zz3iA", "1. Ünite Full Tekrar · Bir Kahraman Doğuyor", "Sosyal Kale", "131 B"), q("4A8JPHZicFk", "Bir Kahraman Doğuyor · Yeni Nesil Soru Çözümü", "tonguç 8. Sınıf", "50 B"), v("ev2RrfZiBH0", "Bir Kahraman Doğuyor · Konu Tekrarı", "Hocalara Geldik 8.Sınıf", "53 B")],
      "ink-8-milli-uyanis": [v("3g8RdBuSunU", "Tekte Bitir: Millî Uyanış", "Hız Yayınları Ortaokul", "115 B"), v("A5_CA6DSebU", "2. Ünite Full Tekrar · Millî Uyanış", "Sosyal Kale", "80 B"), v("rLkalXajTMQ", "Tek Videoda Hallet: Millî Uyanış · Full Konu Tekrarı", "Hız Yayınları Ortaokul", "174 B"), q("quTXVoAbUgA", "Mondros Ateşkes Antlaşması · Konu Anlatımı ve Soru Çözümü", "Hocam Anlatır LGS Hazırlık", "1 B")],
      "ink-8-kongreler": [v("wijeIlABg3M", "Millî Mücadele Hazırlık Dönemi · Genelgeler ve Kongreler", "Sosyal Kale", "659 B"), v("yCWJJIQZM7U", "Genelge ve Kongreler", "Buğra Hoca", "49 B"), v("FIvjt_y2odY", "İstiklal Yolculuğu · Erzurum ve Sivas Kongresi", "tonguç 8. Sınıf", "23 B"), v("6Cz2lKn5kVc", "TBMM'nin Açılması ve İsyanlar", "tonguç 8. Sınıf", "15 B")],
      "ink-8-istiklal": [v("bYnOoZusJio", "3. Ünite Full Tekrar · Ya İstiklal Ya Ölüm", "Derslike", "246 B"), v("gOXZ9JsvxlE", "Tekte Bitir: Ya İstiklal Ya Ölüm", "Hız Yayınları Ortaokul", "76 B"), q("nETFxAjuOvQ", "3. Ünite Soru Çözümü · LGS Tarzı", "Hız Yayınları Ortaokul", "9 B"), v("BWL636zYAh0", "3. Ünite Full Tekrar · Ya İstiklal Ya Ölüm", "Sosyal Kale", "7 B")],
      "din-8-kader": [v("5lM7NZ48AFk", "Kader ve Kaza İnancı · Konu Özeti", "tonguç 8. Sınıf", "139 B"), v("NxBTNC1pAig", "Kader İnancı · 1. Ünite Özet", "Cebrail Hocam", "41 B"), q("qoXY-DCfYOQ", "Kader ve Kaza İnancı · Soru Çözümü", "Cebrail Hocam", "19 B"), q("Sh6FrKfJXJw", "1. Ünite Kader İnancı · Soru Çözümü", "Cebrail Hocam", "4 B")],
      "din-8-zekat": [v("MJtZSEIhl84", "Zekât: Kime Verilir, Nasıl Hesaplanır?", "Hız Yayınları Ortaokul", "48 B"), v("bkEdlR0nMWQ", "Zekât ve Sadaka İbadeti", "tonguç 8. Sınıf", "38 B"), q("GpM6S6Iae7I", "2. Ünite Soru Çözümü · Zekât ve Sadaka", "Hız Yayınları Ortaokul", "15 B"), q("ZXVg5Vyy_9s", "Zekât ve Sadaka İbadeti · Soru Çözümü", "Cebrail Hocam", "5 B")],
      "din-8-din-ve-hayat": [v("Sw6c8Uwirgc", "Din ve Hayat", "tonguç 8. Sınıf", "200 B"), v("ac0bqGDNjEo", "Din, Birey ve Toplum", "tonguç 8. Sınıf", "85 B"), v("4igA04ju7Hk", "Din ve Hayat · LGS Kampı", "Cebrail Hocam", "25 B"), q("QzVx8NFKZI0", "3. Ünite Din ve Hayat · Soru Çözümü", "Cebrail Hocam", "3 B")],
      "ing-8-friendship": [v("ehZriTybmd8", "Unit 1 · Friendship: Konu ve Kelimeler", "Ms. Jasmin ELT", "307 B"), v("mv_hIOaScSI", "Friendship", "tonguç 8. Sınıf", "262 B"), q("gmB-nKaQfZo", "Unit 1 · Friendship Soru Çözümü", "Ms. Jasmin ELT", "87 B"), q("q7EAy_6bfZA", "Unit 1 · Friendship Çıkmış Sorular", "Ms. Jasmin ELT", "6 B")],
      "ing-8-teen-life": [v("GqawgplEVP8", "Unit 2 · Teen Life Kelimeler", "ÜMİT CAN HOCAN", "223 B"), v("tW8ZaZzQdYY", "Teen Life", "tonguç 8. Sınıf", "73 B"), q("YMI2MKuycew", "Unit 2 · Teen Life Konu Anlatımı ve Soru Çözümü", "Sercanİgrek - English Teacher", "7 B"), q("eN1YveqKdfo", "Unit 2 · Teen Life Yeni Nesil Soru Çözümü", "Ms. Jasmin ELT", "6 B")],
      "ing-8-kitchen": [v("55fkrSwcndQ", "Unit 3 · In the Kitchen", "Ms. Jasmin ELT", "151 B"), v("e0jFlP-OUxY", "In the Kitchen", "tonguç 8. Sınıf", "41 B"), q("PdpDks1bD54", "Unit 3 · In the Kitchen Yeni Nesil Sorular", "Hız Yayınları Ortaokul", "26 B"), q("UOWHXyqMW7U", "Unit 3 · In the Kitchen Hızlı Sorular", "Hız Yayınları Ortaokul", "2 B")],
      "ing-8-phone": [v("ujwemL0FTo0", "Unit 4 · On the Phone: Kelimeler ve Konu", "Ms. Jasmin ELT", "195 B"), v("R6L2q0CWpVU", "On the Phone", "tonguç 8. Sınıf", "79 B"), q("aa-LMUMI2w0", "Unit 4 · On the Phone Yeni Nesil Sorular", "Hız Yayınları Ortaokul", "23 B"), q("0SVgogvOcWs", "Unit 4 · On the Phone Yeni Nesil Soru Çözümü", "Ms. Jasmin ELT", "9 B")],
      "ing-8-internet": [v("S4oSHtKd2tI", "Unit 5 · The Internet Kelimeler", "ÜMİT CAN HOCAN", "182 B"), v("vrkS-gupZSw", "Unit 5 · The Internet", "Ms. Jasmin ELT", "120 B"), q("FijpPc1M_rQ", "Unit 5 · The Internet Yeni Nesil Sorular", "Hız Yayınları Ortaokul", "8 B"), q("d9ug8dfIVxM", "Unit 5 · The Internet Soru Çözümü", "Sercanİgrek - English Teacher", "3 B")]
    },
    // Ders ders tam oynatma listeleri
    lists: [
      { s: "matematik", t: "8. Sınıf Matematik #LGS2026", a: "tonguç 8. Sınıf", list: "PLH202Am-t4LJgew9z-WZADnbiXJL_219Q" },
      { s: "fen", t: "8. Sınıf Fen #LGS2026", a: "tonguç 8. Sınıf", list: "PLH202Am-t4LJGshiZ1rOJfs1gd-0S9s4q" },
      { s: "fen", t: "LGS 2026 Fen Bilimleri · Tekte Bitir", a: "Hız Yayınları Ortaokul", list: "PLcN2UFEFKoi-LIQzfUgiziyRC_QtaKaHa" },
      { s: "turkce", t: "8. Sınıf Türkçe #LGS2026", a: "tonguç 8. Sınıf", list: "PLH202Am-t4LJng4c1yO9MJzs2CVHF_c2f" },
      { s: "turkce", t: "2026 Dil Bilgisi Kampı · LGS", a: "Rüştü Hoca ile LGS Türkçe", list: "PLB9mUqn0rtnyzbNTNfV2vgGfENhw6rIt2" },
      { s: "inkilap", t: "8. Sınıf İnkılap #LGS2026", a: "tonguç 8. Sınıf", list: "PLH202Am-t4LI8T1YUcWFLqZ4IcJTahfnP" },
      { s: "inkilap", t: "LGS 2026 İnkılap Tarihi · Tekte Bitir", a: "Hız Yayınları Ortaokul", list: "PLcN2UFEFKoi_OC1jrhhEvVRle0IouX7qV" },
      { s: "din", t: "8. Sınıf Din #LGS2026", a: "tonguç 8. Sınıf", list: "PLH202Am-t4LIu_Zfw8715KDZ4YmjbW_MX" },
      { s: "din", t: "8. Sınıf Din Kültürü Konu Anlatımları", a: "Cebrail Hocam", list: "PLbRoPq-Zu-SXdThwm-ES5agaEl5gch0QH" },
      { s: "ingilizce", t: "8. Sınıf İngilizce #LGS2026", a: "tonguç 8. Sınıf", list: "PLH202Am-t4LLTk13xyNuIRAz5FBR1BDj0" },
      { s: "ingilizce", t: "LGS Kampı: Konu Anlatımı ve Soru Çözümü", a: "Teacher Efe", list: "PL0E3mau96Db9iozWBb2r042bm7JSQ6K4P" }
    ],
    // Soru ve deneme çözümleri
    solutions: [
      { s: "gen", t: "2026 LGS Soru Çözümleri · Deneme · Prova", a: "tonguç 8. Sınıf", list: "PLH202Am-t4LJdYolHKCe8IknUbX4ZI3x2" },
      { s: "matematik", t: "LGS Matematik · Yıllara Göre Çıkmış Sorular", a: "KERİM HOCA LGS MATEMATİK", list: "PLnaC6J2Xg1dBstFo1g0LRY0jzp9Lf57g-" },
      { s: "matematik", t: "Çarpanlar ve Katlar · Çıkmış Sorular", a: "KERİM HOCA LGS MATEMATİK", list: "PLnaC6J2Xg1dAqf4jGmB6XL_hnXDGr5D4x", topicId: "mat-8-carpanlar-katlar" },
      { s: "matematik", t: "Üslü İfadeler · Çıkmış Sorular", a: "KERİM HOCA LGS MATEMATİK", list: "PLnaC6J2Xg1dCGXzHEb6gZvFhWYpUBvW4V", topicId: "mat-8-ustlu-ifadeler" },
      { s: "matematik", t: "Kareköklü İfadeler · Çıkmış Sorular", a: "KERİM HOCA LGS MATEMATİK", list: "PLnaC6J2Xg1dAEqrFbGnda93PdKX98bdNn", topicId: "mat-8-karekoklu" },
      { s: "matematik", t: "Veri Analizi · Çıkmış Sorular", a: "KERİM HOCA LGS MATEMATİK", list: "PLnaC6J2Xg1dBHsPN3_q2XWb1zIwXvUhUU", topicId: "mat-8-veri-analizi" },
      { s: "matematik", t: "Olasılık · Çıkmış Sorular", a: "KERİM HOCA LGS MATEMATİK", list: "PLnaC6J2Xg1dDrBB8NBdiTiKnR5-QqqJea", topicId: "mat-8-olasilik" },
      { s: "turkce", t: "8. Sınıf Deneme Çözümleri (Türkçe)", a: "Türkçenin Fatihi", list: "PL2QeKTWrc5ta-TTrciwSiz8BQCWpC3srH" },
      { s: "matematik", t: "2025 LGS Matematik Soruları · Çözüm", a: "Yeni Sistem Matematik", v: "dJ4F83ec01M", exam: "lgs-2025-sayisal" },
      { s: "turkce", t: "2025 LGS Türkçe Soruları · Çözüm", a: "Türkçenin Fatihi", v: "ZjHZXCJSShc", exam: "lgs-2025-sozel" },
      { s: "turkce", t: "2026 LGS Türkçe Soruları · Detaylı Çözüm", a: "TÜRKÇENİN ÖNCÜSÜ", v: "RX8Ddf7NRQo", exam: "lgs-2026-sozel" }
    ],
    // MEB Ölçme, Değerlendirme ve Sınav Hizmetleri Genel Müdürlüğü'nün resmî çözüm videoları
    meb: [
      { t: "Nisan 2025 Örnek Sorular · Sözel Bölüm Çözümü", v: "c6f0qY2ZZHA", exam: "meb-ornek-2025-04-sozel" },
      { t: "Şubat 2025 Örnek Sorular · Sözel Bölüm Çözümü", v: "Xpa6F4JNh1Y" },
      { t: "Şubat 2025 Örnek Sorular · Sayısal Bölüm Çözümü", v: "mdqaBRAv7CM" },
      { t: "2023-2024 2. Dönem Örnek Sorular · Sözel Bölüm Çözümü", v: "vxd_WSIbiMc" },
      { t: "2023-2024 2. Dönem Örnek Sorular · Sayısal Bölüm Çözümü", v: "iKEn-33LVaM" },
      { t: "Şubat 2023 Örnek Sorular · Sözel Bölüm Çözümü", v: "uU0i7p6z3vY" },
      { t: "Şubat 2023 Örnek Sorular · Sayısal Bölüm Çözümü", v: "K4AKgAGlVSs" },
      { t: "Ocak 2023 Örnek Sorular · Sözel Bölüm Çözümü", v: "cuXOZm71Pjk" },
      { t: "Ocak 2023 Örnek Sorular · Sayısal Bölüm Çözümü", v: "8H1NPDWS3V8" },
      { t: "Aralık 2022 Örnek Sorular · Sözel Bölüm Çözümü", v: "ib6kOixyfE8" },
      { t: "Aralık 2022 Örnek Sorular · Sayısal Bölüm Çözümü", v: "jE61He4z3Io" },
      { t: "Kasım 2022 Örnek Sorular · Sözel Bölüm Çözümü", v: "QiVCqfhqnGk" },
      { t: "Kasım 2022 Örnek Sorular · Sayısal Bölüm Çözümü", v: "J4I4WkYbwj0" }
    ]
  };
  // Konu anlatımlarına "video" bölümü olarak bağla (ortak formatla uyumlu)
  R.topics.forEach(function (t) {
    (R.videos.byTopic[t.id] || []).forEach(function (x) { t.sections.push({ type: "video", youtubeId: x.v, title: x.t, channel: x.a, views: x.views, kind: x.k, approved: x.approved }); });
  });
})(window.ROTA);
