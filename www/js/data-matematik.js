/* Matematik · 8. sınıf (LGS kapsamı: 1. dönem üniteleri). Tüm sorular özgündür (source.type = ozgun).
   Kazanım kodları yayın öncesi güncel MEB öğretim programıyla öğretmen tarafından doğrulanmalıdır. */
(function (R) {
  R.unit("matematik", "Çarpanlar ve Katlar");
  R.topic({
    id: "mat-8-carpanlar-katlar", subject: "matematik", title: "Çarpanlar, EBOB ve EKOK", outcomeCodes: ["M.8.1.1.1", "M.8.1.1.2", "M.8.1.1.3"],
    summary: "Asal çarpanlara ayırma, EBOB-EKOK ve aralarında asal sayılar.", keywords: ["ebob", "ekok", "asal", "çarpan", "bölen", "kat"],
    sections: [
      ["t", "Bir doğal sayıyı kalansız bölen doğal sayılara o sayının **çarpanları (bölenleri)** denir. 12'nin çarpanları: 1, 2, 3, 4, 6 ve 12."],
      ["t", "1'den ve kendisinden başka çarpanı olmayan, 1'den büyük doğal sayılara **asal sayı** denir: 2, 3, 5, 7, 11, 13... 2, tek çift asal sayıdır. 1 asal değildir."],
      ["e", "Asal çarpanlara ayırma:\n72 = 2 · 36 = 2 · 2 · 18 = 2 · 2 · 2 · 9\n72 = 2^3 · 3^2"],
      ["t", "**EBOB** (en büyük ortak bölen): iki sayıyı birlikte bölen en büyük sayıdır. **EKOK** (en küçük ortak kat): iki sayının ortak katlarının en küçüğüdür."],
      ["e", "12 = 2^2 · 3 ve 18 = 2 · 3^2\nEBOB: ortak asal çarpanların en küçük üslüleri → 2 · 3 = 6\nEKOK: bütün asal çarpanların en büyük üslüleri → 2^2 · 3^2 = 36"],
      ["tip", "İki doğal sayının çarpımı, EBOB'ları ile EKOK'larının çarpımına eşittir: 12 · 18 = 216 = 6 · 36."],
      ["t", "EBOB'u 1 olan sayılara **aralarında asal** sayılar denir. 8 ve 15 asal değildir ama aralarında asaldır."],
      ["tip", "Problemlerde 'eş parçalara ayırma, en büyük' ifadeleri EBOB'u; 'yeniden birlikte, en az kaç gün sonra' ifadeleri EKOK'u işaret eder."],
      ["t", "Bir sayının çarpan sayısı tek ise o sayı **tam karedir**. 36'nın çarpanları 1, 2, 3, 4, 6, 9, 12, 18, 36 (9 tane)."]
    ]
  });
  R.q("mat-8-carpanlar-katlar", 1, "60 sayısının asal çarpanlarına ayrılmış biçimi aşağıdakilerden hangisidir?", ["2^2 · 3 · 5", "2 · 3 · 10", "2^3 · 3 · 5", "2^2 · 15"], "A", "60 = 2 · 30 = 2 · 2 · 15 = 2 · 2 · 3 · 5 = 2^2 · 3 · 5. 10 ve 15 asal olmadığı için B ve D asal çarpanlara ayrılmış biçim değildir.");
  R.q("mat-8-carpanlar-katlar", 2, "EBOB(24, 36) + EKOK(24, 36) işleminin sonucu kaçtır?", ["60", "72", "84", "96"], "C", "24 = 2^3 · 3 ve 36 = 2^2 · 3^2. EBOB = 2^2 · 3 = 12, EKOK = 2^3 · 3^2 = 72. Toplam 12 + 72 = 84.");
  R.q("mat-8-carpanlar-katlar", 2, "Aşağıdaki sayı ikililerinden hangisi aralarında asaldır?", ["12 ve 18", "14 ve 21", "15 ve 28", "9 ve 33"], "C", "15 = 3 · 5 ve 28 = 2^2 · 7; ortak asal çarpanları yok, EBOB = 1. Diğerlerinde EBOB sırasıyla 6, 7 ve 3'tür.");
  R.q("mat-8-carpanlar-katlar", 3, "Bir okulda iki zil 12 dakikada bir ve 15 dakikada bir çalmaktadır. İki zil saat 09.00'da birlikte çaldığına göre bir sonraki birlikte çalışları saat kaçtadır?", ["09.30", "09.45", "10.00", "10.15"], "C", "Birlikte çalma aralığı EKOK(12, 15) = 60 dakikadır. 09.00 + 60 dakika = 10.00.");
  R.q("mat-8-carpanlar-katlar", 3, "Kenar uzunlukları 84 cm ve 60 cm olan dikdörtgen biçimindeki bir karton, hiç artmayacak şekilde birbirine eş ve olabilecek en büyük karelere ayrılacaktır. Kaç kare elde edilir?", ["35", "28", "20", "42"], "A", "Karenin kenarı EBOB(84, 60) = 12 cm olmalı. Uzun kenara 84 ÷ 12 = 7, kısa kenara 60 ÷ 12 = 5 kare sığar. 7 · 5 = 35 kare.");
  R.q("mat-8-carpanlar-katlar", 2, "Aşağıdaki sayılardan hangisinin çarpan sayısı tektir?", ["36", "18", "24", "40"], "A", "Çarpan sayısı tek olan sayılar tam karedir. 36 = 6^2 olduğundan çarpan sayısı tektir (9 tane).");

  R.unit("matematik", "Üslü İfadeler");
  R.topic({
    id: "mat-8-ustlu-ifadeler", subject: "matematik", title: "Üslü İfadeler", outcomeCodes: ["M.8.1.2.1", "M.8.1.2.2", "M.8.1.2.3", "M.8.1.2.4", "M.8.1.2.5"],
    summary: "Tam sayıların kuvvetleri, negatif üs, üslü işlemler ve bilimsel gösterim.", keywords: ["üs", "üslü", "kuvvet", "taban", "bilimsel gösterim", "negatif üs", "üzeri"],
    sections: [
      ["t", "a^n ifadesi a sayısının n kez kendisiyle çarpımıdır. a'ya **taban**, n'ye **üs** denir: 2^4 = 2 · 2 · 2 · 2 = 16."],
      ["list", ["Sıfırdan farklı her sayının sıfırıncı kuvveti 1'dir: 7^0 = 1", "Her sayının birinci kuvveti kendisidir: 9^1 = 9", "Negatif bir sayının çift kuvveti pozitif, tek kuvveti negatiftir: (−2)^4 = 16, (−2)^3 = −8", "−2^4 ile (−2)^4 aynı değildir: −2^4 = −16"]],
      ["t", "**Negatif üs**: a^(−n) = 1 / a^n. Örneğin 2^(−3) = 1/8 ve 10^(−2) = 0,01."],
      ["e", "Tabanlar aynı, çarpma: 3^4 · 3^2 = 3^6 (üsler toplanır)\nTabanlar aynı, bölme: 5^7 ÷ 5^3 = 5^4 (üsler çıkarılır)\nÜssün üssü: (2^3)^2 = 2^6 (üsler çarpılır)\nÜsler aynı: 2^5 · 5^5 = 10^5 (tabanlar çarpılır)"],
      ["t", "**Bilimsel gösterim**: Bir sayı a × 10^n biçiminde yazılır ve 1 ≤ a < 10 olmalıdır. 4 500 000 = 4,5 × 10^6 ve 0,00032 = 3,2 × 10^(−4)."],
      ["tip", "Farklı tabanları aynı tabana çevir: 4 = 2^2, 8 = 2^3, 9 = 3^2, 27 = 3^3. Böylece 4^3 · 8^2 = 2^6 · 2^6 = 2^12 olur."],
      ["t", "Ondalık gösterimdeki sayılar 10'un kuvvetleriyle çözümlenebilir: 3,07 = 3 × 10^0 + 7 × 10^(−2)."]
    ]
  });
  R.q("mat-8-ustlu-ifadeler", 1, "2^5 işleminin sonucu kaçtır?", ["10", "16", "32", "64"], "C", "2 sayısı 5 kez çarpılır: 2 · 2 · 2 · 2 · 2 = 32. Taban ile üssü çarpmak (2 · 5 = 10) sık yapılan bir hatadır.");
  R.q("mat-8-ustlu-ifadeler", 1, "(−3)^4 ifadesinin değeri kaçtır?", ["−81", "−12", "12", "81"], "D", "Negatif bir sayının çift kuvveti pozitiftir: (−3) · (−3) · (−3) · (−3) = 81.");
  R.q("mat-8-ustlu-ifadeler", 2, "5^(−2) ifadesinin değeri aşağıdakilerden hangisidir?", ["1/25", "−25", "−10", "1/10"], "A", "a^(−n) = 1 / a^n olduğundan 5^(−2) = 1 / 5^2 = 1/25. Negatif üs sayıyı negatif yapmaz.");
  R.q("mat-8-ustlu-ifadeler", 2, "3^4 · 3^5 ÷ 3^6 işleminin sonucu kaçtır?", ["9", "27", "81", "243"], "B", "Tabanlar aynı: üsler çarpmada toplanır, bölmede çıkarılır. 4 + 5 − 6 = 3 ve 3^3 = 27.");
  R.q("mat-8-ustlu-ifadeler", 2, "0,000065 sayısının bilimsel gösterimi aşağıdakilerden hangisidir?", ["65 × 10^(−6)", "6,5 × 10^(−5)", "6,5 × 10^(−6)", "0,65 × 10^(−4)"], "B", "Virgül 5 basamak sağa kaydırılınca 6,5 elde edilir, bu yüzden 10^(−5) ile çarpılır. A ve D sayıca doğru ama 1 ≤ a < 10 şartına uymaz.");
  R.q("mat-8-ustlu-ifadeler", 3, "Bir bakteri türünün sayısı her saat sonunda 2 katına çıkmaktadır. Başlangıçta 2^10 bakteri varsa 6 saat sonra kaç bakteri olur?", ["2^16", "2^60", "12^10", "2^12"], "A", "Her saat 2 ile çarpılır: 2^10 · 2^6 = 2^16. Üsler toplanır, çarpılmaz.");
  R.q("mat-8-ustlu-ifadeler", 3, "4^3 · 8^2 ifadesi 2'nin kaçıncı kuvvetine eşittir?", ["2^5", "2^9", "2^12", "2^36"], "C", "4^3 = (2^2)^3 = 2^6 ve 8^2 = (2^3)^2 = 2^6. 2^6 · 2^6 = 2^12.");

  R.unit("matematik", "Kareköklü İfadeler");
  R.topic({
    id: "mat-8-karekoklu", subject: "matematik", title: "Kareköklü İfadeler", outcomeCodes: ["M.8.1.3.1", "M.8.1.3.2", "M.8.1.3.3", "M.8.1.3.4", "M.8.1.3.5"],
    summary: "Tam kareler, karekök tahmini, a√b biçimi, kareköklü işlemler ve gerçek sayılar.", keywords: ["karekök", "kök", "tam kare", "irrasyonel", "gerçek sayı", "√"],
    sections: [
      ["t", "Bir doğal sayının karesi alınarak elde edilen sayılara **tam kare** denir: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225..."],
      ["t", "√a, karesi a olan negatif olmayan sayıdır. √49 = 7 çünkü 7^2 = 49."],
      ["t", "Tam kare olmayan bir sayının karekökü iki ardışık doğal sayı arasındadır: 36 < 40 < 49 olduğundan 6 < √40 < 7. 40, 36'ya daha yakın olduğu için √40 de 6'ya daha yakındır."],
      ["e", "a√b biçimine getirme: √72 = √(36 · 2) = 6√2\nKatsayıyı kök içine alma: 3√5 = √(9 · 5) = √45"],
      ["e", "Toplama-çıkarma (kök içleri aynı olmalı): 3√2 + 5√2 = 8√2\nÇarpma: √3 · √12 = √36 = 6\nBölme: √50 ÷ √2 = √25 = 5"],
      ["tip", "√2 ≈ 1,41 ve √3 ≈ 1,73 değerlerini bilmek tahmin sorularında işini hızlandırır."],
      ["t", "İki tam sayının oranı biçiminde yazılamayan sayılara **irrasyonel sayı** denir: √2, √5, π. Rasyonel ve irrasyonel sayıların tamamı **gerçek sayılar** kümesini oluşturur."]
    ]
  });
  R.q("mat-8-karekoklu", 1, "√81 kaçtır?", ["8", "9", "18", "40,5"], "B", "9 · 9 = 81 olduğundan √81 = 9. Karekök, sayıyı 2'ye bölmek değildir.");
  R.q("mat-8-karekoklu", 2, "√60 sayısı hangi iki ardışık doğal sayı arasındadır?", ["7 ile 8", "6 ile 7", "8 ile 9", "29 ile 30"], "A", "49 < 60 < 64 olduğundan √49 < √60 < √64, yani 7 < √60 < 8.");
  R.q("mat-8-karekoklu", 2, "√48 ifadesinin a√b biçimindeki en sade yazılışı aşağıdakilerden hangisidir?", ["2√6", "3√4", "4√3", "6√2"], "C", "48'i en büyük tam kare çarpanıyla yaz: 48 = 16 · 3. √48 = √16 · √3 = 4√3.");
  R.q("mat-8-karekoklu", 2, "2√3 + 5√3 − √3 işleminin sonucu kaçtır?", ["6√3", "7√3", "6", "8√3"], "A", "Kök içleri aynı olduğu için katsayılar toplanır: (2 + 5 − 1)√3 = 6√3.");
  R.q("mat-8-karekoklu", 3, "Alanı 98 cm² olan bir karenin bir kenar uzunluğu kaç santimetredir?", ["14", "2√7", "7√2", "49"], "C", "Karenin kenarı alanın kareköküdür: √98 = √(49 · 2) = 7√2 cm.");
  R.q("mat-8-karekoklu", 2, "Aşağıdakilerden hangisi irrasyonel bir sayıdır?", ["√16", "√0,25", "√12", "√(9/4)"], "C", "√16 = 4, √0,25 = 0,5, √(9/4) = 3/2 rasyoneldir. 12 tam kare olmadığından √12 = 2√3 irrasyoneldir.");
  R.q("mat-8-karekoklu", 3, "√2 · √18 + √50 ÷ √2 işleminin sonucu kaçtır?", ["11", "9", "10", "13"], "A", "√2 · √18 = √36 = 6 ve √50 ÷ √2 = √25 = 5. Toplam 6 + 5 = 11.");

  R.unit("matematik", "Veri Analizi");
  R.topic({
    id: "mat-8-veri-analizi", subject: "matematik", title: "Veri Analizi ve Grafikler", outcomeCodes: ["M.8.4.1.1", "M.8.4.1.2"],
    summary: "Sütun, çizgi ve daire grafiği; uygun grafiği seçme ve yorumlama.", keywords: ["grafik", "daire grafiği", "sütun", "çizgi grafiği", "veri", "tablo"],
    sections: [
      ["t", "Veriler **sıklık tablosu**, **sütun grafiği**, **çizgi grafiği** ve **daire grafiği** ile gösterilebilir. Hangi gösterimin seçileceği verinin türüne ve amaca bağlıdır."],
      ["list", ["Çizgi grafiği: zamana bağlı değişimi gösterir (aylara göre sıcaklık).", "Sütun grafiği: kategorileri karşılaştırır (sınıflara göre öğrenci sayısı).", "Daire grafiği: bir bütünün parçalarını gösterir (bütçenin dağılımı)."]],
      ["t", "Daire grafiğinde bütün 360°'dir. Bir dilimin merkez açısı = (parça ÷ bütün) × 360°."],
      ["e", "40 öğrenciden 10'u voleybolu seçmişse:\ndilim açısı = 10/40 × 360° = 90°"],
      ["tip", "Grafik sorularında önce eksenlerin neyi ve hangi birimle gösterdiğini oku. Hataların çoğu ölçeği yanlış okumaktan gelir."]
    ]
  });
  R.q("mat-8-veri-analizi", 1, "Bir şehrin bir yıl boyunca aylara göre ortalama sıcaklığındaki değişimi göstermek için en uygun gösterim hangisidir?", ["Daire grafiği", "Çizgi grafiği", "Resim grafiği", "Sıklık tablosu"], "B", "Zamana bağlı değişim çizgi grafiğiyle en iyi gösterilir; artış ve azalışlar çizginin eğiminden kolayca okunur.");
  R.q("mat-8-veri-analizi", 2, "Bir ailenin aylık 24 000 TL gelirinin 6 000 TL'si kiraya ayrılmaktadır. Bu durum daire grafiğinde gösterilirse kira diliminin merkez açısı kaç derece olur?", ["45", "60", "90", "120"], "C", "6 000 / 24 000 = 1/4. Dilim açısı 1/4 × 360° = 90°.");
  R.q("mat-8-veri-analizi", 2, "Bir sınıftaki öğrencilerin bir ayda okudukları kitap sayısı tabloda verilmiştir. Buna göre en az 2 kitap okuyan öğrenci sayısı kaçtır?", ["14", "10", "4", "22"], "A", "En az 2 kitap: 2 kitap okuyan 10 kişi + 3 kitap okuyan 4 kişi = 14 öğrenci.", { passage: "Okunan kitap → Öğrenci sayısı\n0 kitap → 3\n1 kitap → 8\n2 kitap → 10\n3 kitap → 4" });
  R.q("mat-8-veri-analizi", 3, "Bir daire grafiğinde 72°'lik dilim 30 öğrenciyi göstermektedir. Grafikte gösterilen toplam öğrenci sayısı kaçtır?", ["120", "150", "180", "216"], "B", "72° / 360° = 1/5. Bütünün 1/5'i 30 ise bütün 30 · 5 = 150 öğrencidir.");

  R.unit("matematik", "Basit Olayların Olma Olasılığı");
  R.topic({
    id: "mat-8-olasilik", subject: "matematik", title: "Basit Olayların Olma Olasılığı", outcomeCodes: ["M.8.5.1.1", "M.8.5.1.2", "M.8.5.1.3"],
    summary: "Örnek uzay, olay, eş olasılık, kesin ve imkânsız olay.", keywords: ["olasılık", "zar", "torba", "örnek uzay", "olay", "kesin olay", "imkansız"],
    sections: [
      ["t", "Bir deneyin bütün olası sonuçlarına **örnek uzay**, istenen sonuçlara **olay** denir. Zar atma deneyinde örnek uzay {1, 2, 3, 4, 5, 6} kümesidir."],
      ["t", "Sonuçlar eş olasılıklı ise: **Olasılık = istenen durum sayısı ÷ tüm durum sayısı**."],
      ["list", ["Olasılık 0 ile 1 arasında bir değerdir.", "İmkânsız olayın olasılığı 0'dır (zarda 7 gelmesi).", "Kesin olayın olasılığı 1'dir (zarda 7'den küçük gelmesi).", "Bir olayın olma ve olmama olasılıklarının toplamı 1'dir."]],
      ["e", "Torbada 3 kırmızı, 5 mavi bilye var.\nKırmızı çekme olasılığı: 3/8\nMavi çekme olasılığı: 5/8\nToplam: 3/8 + 5/8 = 1"],
      ["tip", "'Hangisi daha olası?' sorularında kesirleri karşılaştır. Paydalar farklıysa ortak paydaya veya ondalık gösterime çevir."]
    ]
  });
  R.q("mat-8-olasilik", 1, "Bir zar atıldığında üst yüze asal sayı gelme olasılığı kaçtır?", ["1/6", "1/3", "1/2", "2/3"], "C", "Zardaki asal sayılar 2, 3 ve 5'tir (1 asal değildir). 3 / 6 = 1/2.");
  R.q("mat-8-olasilik", 2, "Bir torbada 4 sarı, 6 yeşil ve 10 mavi top vardır. Torbadan rastgele çekilen bir topun yeşil olma olasılığı kaçtır?", ["3/10", "1/5", "1/2", "3/5"], "A", "Toplam 4 + 6 + 10 = 20 top var. Yeşil olma olasılığı 6/20 = 3/10.");
  R.q("mat-8-olasilik", 2, "Aşağıdakilerden hangisi kesin olaydır?", ["Bir zar atıldığında 6 gelmesi", "Madenî para atıldığında yazı gelmesi", "Bir haftanın 7 günden oluşması", "Rastgele seçilen bir ayın 31 gün çekmesi"], "C", "Kesin olay her durumda gerçekleşir; olasılığı 1'dir. Haftanın 7 gün olması her zaman doğrudur.");
  R.q("mat-8-olasilik", 3, "İçinde yalnızca kırmızı ve beyaz bilyeler bulunan bir torbadan rastgele çekilen bir bilyenin kırmızı olma olasılığı 2/5'tir. Torbada 12 beyaz bilye olduğuna göre kırmızı bilye sayısı kaçtır?", ["6", "8", "10", "18"], "B", "Beyaz olma olasılığı 1 − 2/5 = 3/5. Toplamın 3/5'i 12 ise toplam 20 bilyedir. Kırmızı: 20 − 12 = 8.");

  R.unit("matematik", "Cebirsel İfadeler ve Özdeşlikler");
  R.topic({
    id: "mat-8-cebirsel", subject: "matematik", title: "Cebirsel İfadeler ve Özdeşlikler", outcomeCodes: ["M.8.2.1.1", "M.8.2.1.2", "M.8.2.1.3"],
    summary: "Cebirsel ifadelerle çarpma, özdeşlikler ve çarpanlara ayırma.", keywords: ["cebirsel", "özdeşlik", "iki kare farkı", "tam kare", "çarpanlara ayırma", "katsayı", "değişken"],
    sections: [
      ["t", "İçinde bilinmeyen (değişken) bulunan ifadelere **cebirsel ifade** denir. 3x + 5 ifadesinde 3 **katsayı**, 5 **sabit terim**dir."],
      ["e", "Dağılma özelliği: 3(x + 4) = 3x + 12\nİki terimlilerin çarpımı: (x + 2)(x + 5) = x^2 + 5x + 2x + 10 = x^2 + 7x + 10"],
      ["t", "Değişkene hangi değer verilirse verilsin her zaman doğru olan eşitliklere **özdeşlik** denir."],
      ["list", ["(a + b)^2 = a^2 + 2ab + b^2", "(a − b)^2 = a^2 − 2ab + b^2", "(a + b)(a − b) = a^2 − b^2  (iki kare farkı)"]],
      ["e", "(x + 3)^2 = x^2 + 6x + 9\n99^2 = (100 − 1)^2 = 10 000 − 200 + 1 = 9 801\nx^2 − 16 = (x − 4)(x + 4)"],
      ["t", "**Çarpanlara ayırma**: ortak çarpan parantezine alarak ya da özdeşlikleri tersten kullanarak yapılır. 6x + 9 = 3(2x + 3)."],
      ["tip", "(a + b)^2, a^2 + b^2'ye eşit değildir. Ortadaki 2ab terimini unutmak en sık yapılan hatadır."]
    ]
  });
  R.q("mat-8-cebirsel", 1, "2(3x − 4) ifadesinin eşiti aşağıdakilerden hangisidir?", ["6x − 4", "6x − 8", "5x − 8", "6x + 8"], "B", "2 hem 3x'i hem −4'ü çarpar: 2 · 3x − 2 · 4 = 6x − 8.");
  R.q("mat-8-cebirsel", 2, "(x + 4)^2 ifadesinin eşiti aşağıdakilerden hangisidir?", ["x^2 + 16", "x^2 + 4x + 16", "x^2 + 8x + 16", "x^2 + 8x + 8"], "C", "(a + b)^2 = a^2 + 2ab + b^2 → x^2 + 2 · x · 4 + 4^2 = x^2 + 8x + 16.");
  R.q("mat-8-cebirsel", 2, "x^2 − 25 ifadesinin çarpanlarına ayrılmış biçimi aşağıdakilerden hangisidir?", ["(x − 5)(x + 5)", "(x − 5)^2", "(x + 5)^2", "(x − 25)(x + 1)"], "A", "İki kare farkı: a^2 − b^2 = (a − b)(a + b). x^2 − 5^2 = (x − 5)(x + 5).");
  R.q("mat-8-cebirsel", 3, "Kenar uzunluğu (a + 3) cm olan bir karenin alanı, kenar uzunluğu a cm olan bir karenin alanından kaç cm² fazladır?", ["6a + 9", "9", "3a + 9", "6a + 3"], "A", "(a + 3)^2 − a^2 = a^2 + 6a + 9 − a^2 = 6a + 9.");
  R.q("mat-8-cebirsel", 3, "102 · 98 işlemini iki kare farkı özdeşliğini kullanarak hesaplamak isteyen bir öğrenci aşağıdaki işlemlerden hangisini yapmalıdır?", ["100^2 − 2^2", "100^2 + 2^2", "(100 − 2)^2", "102^2 − 98^2"], "A", "102 = 100 + 2 ve 98 = 100 − 2. (100 + 2)(100 − 2) = 100^2 − 2^2 = 10 000 − 4 = 9 996.");
  R.q("mat-8-cebirsel", 2, "3a(2a − 5) ifadesinin eşiti aşağıdakilerden hangisidir?", ["6a − 15a", "6a^2 − 15a", "5a^2 − 15", "6a^2 − 5"], "B", "3a · 2a = 6a^2 ve 3a · (−5) = −15a. Sonuç 6a^2 − 15a.");
})(window.ROTA);
