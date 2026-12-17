/* Fen Bilimleri · 8. sınıf. Tüm sorular özgündür. Kazanım kodları yayın öncesi öğretmen kontrolünden geçmelidir. */
(function (R) {
  R.unit("fen", "Mevsimler ve İklim");
  R.topic({
    id: "fen-8-mevsimler", subject: "fen", title: "Mevsimlerin Oluşumu", outcomeCodes: ["F.8.1.1.1", "F.8.1.1.2"],
    summary: "Eksen eğikliği, dolanım ve Güneş ışınlarının geliş açısı.", keywords: ["mevsim", "eksen eğikliği", "dönence", "ekinoks", "gündönümü", "21 haziran", "21 aralık", "güneş ışınları"],
    sections: [
      ["t", "Mevsimler, Dünya'nın **dönme ekseninin yaklaşık 23,5° eğik olması** ve Dünya'nın Güneş etrafında **dolanması** sonucunda oluşur."],
      ["t", "Güneş ışınlarının yere geliş açısı büyüdükçe birim yüzeye düşen enerji artar. Dik gelen ışınlar dar bir alanı ısıttığı için sıcaklık yükselir; eğik gelen ışınlar enerjiyi geniş bir alana yayar."],
      ["list", ["21 Haziran: Işınlar Yengeç Dönencesi'ne dik gelir. Kuzey Yarım Küre'de yaz başlar, en uzun gündüz yaşanır.", "21 Aralık: Işınlar Oğlak Dönencesi'ne dik gelir. Kuzey Yarım Küre'de kış başlar, en uzun gece yaşanır.", "21 Mart ve 23 Eylül (ekinoks): Işınlar Ekvator'a dik gelir. Her yerde gece ve gündüz eşittir."]],
      ["tip", "Mevsimler Dünya'nın Güneş'e yaklaşıp uzaklaşmasıyla oluşmaz. Dünya, Kuzey Yarım Küre'de kış yaşanırken Güneş'e daha yakındır."],
      ["t", "Yarım kürelerde mevsimler birbirinin tersidir: Türkiye'de yaz yaşanırken Avustralya'da kış yaşanır."]
    ]
  });
  R.q("fen-8-mevsimler", 1, "Mevsimlerin oluşmasının temel nedeni aşağıdakilerden hangisidir?", ["Dünya'nın Güneş'e olan uzaklığının değişmesi", "Dünya'nın eksen eğikliği ve Güneş etrafında dolanması", "Ay'ın Dünya etrafında dolanması", "Dünya'nın kendi ekseni etrafında dönmesi"], "B", "Eksen eğikliği nedeniyle dolanım boyunca ışınların geliş açısı değişir. Kendi etrafında dönme gece-gündüzü oluşturur, mevsimleri değil.");
  R.q("fen-8-mevsimler", 2, "21 Haziran tarihinde Güneş ışınları hangi enleme dik gelir?", ["Ekvator", "Oğlak Dönencesi", "Yengeç Dönencesi", "Kuzey Kutup Dairesi"], "C", "21 Haziran'da ışınlar Yengeç Dönencesi'ne (23,5° kuzey) dik gelir; Kuzey Yarım Küre'de en uzun gündüz yaşanır.");
  R.q("fen-8-mevsimler", 2, "Kuzey Yarım Küre'de 21 Aralık tarihinde aşağıdakilerden hangisi gözlenir?", ["En uzun gündüz yaşanır.", "Gece ile gündüz eşit olur.", "En uzun gece yaşanır.", "Işınlar Ekvator'a dik gelir."], "C", "21 Aralık'ta ışınlar Oğlak Dönencesi'ne dik gelir. Kuzey Yarım Küre'de kış başlar ve yılın en uzun gecesi yaşanır.");
  R.q("fen-8-mevsimler", 3, "Bir öğrenci, el feneriyle bir kartona önce dik, sonra eğik ışık tutuyor. Eğik tutunca ışığın daha geniş alana yayıldığını ve aydınlığın azaldığını gözlüyor. Bu deney aşağıdakilerden hangisini açıklamak için uygundur?", ["Gece ile gündüzün oluşumunu", "Işınların geliş açısının birim alana düşen enerjiyi etkilediğini", "Ay'ın evrelerini", "Dünya'nın şeklinin küre olduğunu"], "B", "Eğik gelen ışık aynı enerjiyi daha geniş bir alana yayar; birim alana düşen enerji azalır. Mevsimlerde sıcaklık farkının nedeni budur.");
  R.q("fen-8-mevsimler", 2, "Türkiye'de yaz mevsimi yaşanırken Avustralya'da hangi mevsim yaşanır?", ["İlkbahar", "Yaz", "Sonbahar", "Kış"], "D", "Yarım kürelerde mevsimler terstir. Kuzey Yarım Küre'deki Türkiye'de yaz varken Güney Yarım Küre'deki Avustralya'da kış yaşanır.");

  R.topic({
    id: "fen-8-iklim", subject: "fen", title: "İklim ve Hava Hareketleri", outcomeCodes: ["F.8.1.2.1", "F.8.1.2.2"],
    summary: "Hava olayları ile iklim farkı, rüzgârın oluşumu.", keywords: ["iklim", "hava durumu", "meteoroloji", "klimatoloji", "rüzgar", "basınç", "alçak basınç", "yüksek basınç"],
    sections: [
      ["t", "**Hava olayları (hava durumu)**: dar bir bölgede kısa sürede görülen değişimlerdir; birkaç saat ya da gün içinde değişebilir. **İklim**: geniş bir bölgede uzun yıllar (en az 30-35 yıl) boyunca görülen ortalama hava koşullarıdır."],
      ["list", ["Meteoroloji hava olaylarını inceler; bu alanda çalışanlara meteorolog denir.", "Klimatoloji iklimi inceler; bu alanda çalışanlara klimatolog denir."]],
      ["t", "Isınan hava genleşir, yoğunluğu azalır ve yükselir; yerde **alçak basınç** alanı oluşur. Soğuyan hava ağırlaşıp alçalır; **yüksek basınç** alanı oluşur."],
      ["t", "**Rüzgâr**, havanın yüksek basınç alanından alçak basınç alanına doğru yatay hareketidir. Basınç farkı arttıkça rüzgârın hızı artar."],
      ["e", "Gündüz kara denizden çabuk ısınır → kara üzerinde alçak basınç → rüzgâr denizden karaya eser (meltem).\nGece kara çabuk soğur → rüzgâr karadan denize eser."],
      ["tip", "'Bugün İzmir'de yağmur var' hava durumudur; 'Akdeniz ikliminde yazlar sıcak ve kurak geçer' iklimdir. Süre ve alan genişliği farkına bak."]
    ]
  });
  R.q("fen-8-iklim", 1, "Aşağıdakilerden hangisi iklim ile ilgili bir ifadedir?", ["Yarın Ankara'da kar yağışı bekleniyor.", "Bu öğleden sonra rüzgâr kuvvetlenecek.", "Karadeniz kıyılarında her mevsim yağış görülür.", "Bugün hava 3 derece soğudu."], "C", "İklim, geniş bir bölgede uzun yıllar gözlenen ortalama koşullardır. Diğer seçenekler kısa süreli hava durumudur.");
  R.q("fen-8-iklim", 2, "Rüzgârın oluşmasının temel nedeni aşağıdakilerden hangisidir?", ["İki bölge arasındaki basınç farkı", "Bulutların hareketi", "Yağış miktarı", "Dünya'nın Ay'a uzaklığı"], "A", "Rüzgâr, yüksek basınçtan alçak basınca doğru hava akımıdır. Basınç farkı da yerin farklı ısınmasından kaynaklanır.");
  R.q("fen-8-iklim", 2, "Gündüz deniz kıyısında rüzgârın denizden karaya doğru esmesinin nedeni hangisidir?", ["Karanın denizden daha yavaş ısınması", "Karanın denizden daha çabuk ısınması ve üzerinde alçak basınç oluşması", "Denizin üzerinde alçak basınç oluşması", "Gündüz rüzgârın hiç esmemesi"], "B", "Kara çabuk ısınır, üzerindeki hava yükselir ve alçak basınç oluşur. Hava, denizdeki yüksek basınçtan karaya doğru hareket eder.");
  R.q("fen-8-iklim", 1, "Uzun yıllara ait hava olaylarını inceleyerek iklim özelliklerini belirleyen bilim insanına ne ad verilir?", ["Meteorolog", "Klimatolog", "Jeolog", "Astronom"], "B", "İklimi inceleyen bilim dalı klimatoloji, uzmanı klimatologdur. Meteorolog hava olaylarını inceler.");

  R.unit("fen", "DNA ve Genetik Kod");
  R.topic({
    id: "fen-8-dna", subject: "fen", title: "DNA ve Genetik Kod", outcomeCodes: ["F.8.2.1.1", "F.8.2.1.2"],
    summary: "Nükleotid, gen, kromozom ilişkisi ve DNA'nın kendini eşlemesi.", keywords: ["dna", "nükleotid", "gen", "kromozom", "adenin", "timin", "guanin", "sitozin", "eşlenme"],
    sections: [
      ["t", "Canlıların kalıtsal özelliklerini taşıyan molekül **DNA**'dır. Ökaryot hücrelerde DNA çekirdekte bulunur."],
      ["t", "DNA'nın yapı birimi **nükleotid**dir. Bir nükleotid; **fosfat**, **şeker (deoksiriboz)** ve **organik baz**dan oluşur."],
      ["list", ["DNA'da dört çeşit baz vardır: Adenin (A), Timin (T), Guanin (G), Sitozin (C).", "Karşılıklı zincirlerde A her zaman T ile, G her zaman C ile eşleşir.", "Bu nedenle bir DNA'da A sayısı T sayısına, G sayısı C sayısına eşittir."]],
      ["t", "**Gen**, DNA'nın belirli bir özelliği belirleyen bölümüdür. DNA proteinlerle paketlenerek **kromozom**u oluşturur. İnsanın vücut hücrelerinde 46 kromozom bulunur."],
      ["e", "Büyükten küçüğe: Kromozom > DNA > Gen > Nükleotid"],
      ["t", "Hücre bölünmeden önce DNA **kendini eşler**. İki zincir ayrılır, her zincirin karşısına uygun nükleotidler gelir ve iki özdeş DNA oluşur."],
      ["tip", "Bir zincirde 5'li dizi ATGCC ise karşı zincir TACGG olur. Eşleşme kuralını kullan: A-T, G-C."]
    ]
  });
  R.q("fen-8-dna", 1, "DNA'nın yapı birimi aşağıdakilerden hangisidir?", ["Kromozom", "Gen", "Nükleotid", "Protein"], "C", "Nükleotid; fosfat, şeker ve organik bazdan oluşan yapı birimidir. Çok sayıda nükleotid birleşerek DNA'yı oluşturur.");
  R.q("fen-8-dna", 2, "Bir DNA zincirindeki baz dizilimi A T G C A ise karşı zincirdeki dizilim hangisidir?", ["T A C G T", "A T G C A", "G C A T G", "T A G C T"], "A", "A-T ve G-C eşleşir: A→T, T→A, G→C, C→G, A→T. Karşı zincir T A C G T olur.");
  R.q("fen-8-dna", 2, "Bir DNA molekülünde 120 adenin bazı varsa aynı molekülde kaç timin bazı vardır?", ["60", "120", "240", "Bilinemez"], "B", "Adenin her zaman timinle eşleştiği için A sayısı T sayısına eşittir: 120.");
  R.q("fen-8-dna", 3, "Aşağıda kalıtım birimleri büyükten küçüğe doğru sıralanmıştır. Hangi sıralama doğrudur?", ["Gen > DNA > Kromozom > Nükleotid", "Kromozom > DNA > Gen > Nükleotid", "DNA > Kromozom > Nükleotid > Gen", "Nükleotid > Gen > DNA > Kromozom"], "B", "Kromozom DNA ve proteinden oluşur; DNA'nın bölümleri genlerdir; genler de nükleotidlerden oluşur.");
  R.q("fen-8-dna", 2, "DNA'nın kendini eşlemesi ile ilgili aşağıdakilerden hangisi doğrudur?", ["Hücre bölünmesinden sonra gerçekleşir.", "Eşlenme sonunda birbirinden farklı iki DNA oluşur.", "Hücre bölünmesinden önce gerçekleşir ve özdeş iki DNA oluşur.", "Yalnızca üreme hücrelerinde gerçekleşir."], "C", "Bölünmeden önce DNA eşlenir; böylece oluşan her yeni hücreye aynı kalıtsal bilgi aktarılır.");

  R.topic({
    id: "fen-8-kalitim", subject: "fen", title: "Kalıtım", outcomeCodes: ["F.8.2.2.1", "F.8.2.2.2"],
    summary: "Baskın-çekinik gen, genotip-fenotip, çaprazlama ve olasılık.", keywords: ["kalıtım", "mendel", "baskın", "çekinik", "genotip", "fenotip", "homozigot", "heterozigot", "çaprazlama", "saf döl", "melez"],
    sections: [
      ["t", "Kalıtsal özelliklerin anne-babadan yavrulara aktarılmasına **kalıtım** denir. Kalıtımın temel ilkeleri **Mendel**'in bezelyelerle yaptığı deneylerle ortaya kondu."],
      ["list", ["Baskın gen büyük harfle (A), çekinik gen küçük harfle (a) gösterilir.", "Baskın gen varken çekinik özellik görünmez. Çekinik özellik yalnızca aa durumunda ortaya çıkar.", "Aynı genleri taşıyan (AA, aa) bireyler **homozigot (saf döl)**, farklı genleri taşıyan (Aa) bireyler **heterozigot (melez)**dir.", "**Genotip** genetik yapıdır (Aa); **fenotip** dışarıdan görünen özelliktir (yuvarlak tohum)."]],
      ["e", "Aa × Aa çaprazlaması:\nOlası yavrular: AA, Aa, Aa, aa\nGenotip oranı → 1 AA : 2 Aa : 1 aa\nFenotip oranı → 3 baskın : 1 çekinik\nÇekinik özellikte olma olasılığı: 1/4"],
      ["tip", "Çaprazlama sorularında dörtlü tablo (Punnett karesi) çiz. Her ebeveynin gametini bir kenara yaz, kutuları doldur."]
    ]
  });
  R.q("fen-8-kalitim", 1, "Aşağıdaki genotiplerden hangisi heterozigottur?", ["AA", "aa", "Aa", "BB"], "C", "Heterozigot (melez) bireyde bir özelliği belirleyen iki gen farklıdır: Aa.");
  R.q("fen-8-kalitim", 2, "Bezelyelerde yuvarlak tohum (Y) buruşuk tohuma (y) baskındır. Yy genotipli iki bezelye çaprazlanırsa buruşuk tohumlu bezelye oluşma olasılığı kaçtır?", ["1/4", "1/2", "3/4", "0"], "A", "Yy × Yy → YY, Yy, Yy, yy. Buruşuk tohum yalnızca yy durumunda görülür: 1/4.");
  R.q("fen-8-kalitim", 2, "Kahverengi göz rengi mavi göz rengine baskındır. Mavi gözlü bir çocuğun genotipi için ne söylenebilir?", ["Kesinlikle heterozigottur.", "Kesinlikle homozigot çekiniktir.", "Homozigot baskındır.", "Genotipi bilinemez."], "B", "Çekinik özellik yalnızca iki çekinik gen bir aradayken görünür. Mavi gözlü çocuğun genotipi kesinlikle çekinik homozigottur (kk).");
  R.q("fen-8-kalitim", 3, "AA genotipli bir bitki ile aa genotipli bir bitki çaprazlanıyor. Oluşacak bitkilerin genotipi ile ilgili hangisi doğrudur?", ["Hepsi AA olur.", "Hepsi Aa olur.", "Yarısı AA, yarısı aa olur.", "1 AA : 2 Aa : 1 aa olur."], "B", "Bir ebeveyn yalnızca A, diğeri yalnızca a gameti verir. Bütün yavrular Aa (heterozigot) olur ve baskın özelliği gösterir.");
  R.q("fen-8-kalitim", 2, "Fenotip ile ilgili aşağıdakilerden hangisi doğrudur?", ["Yalnızca genlerin harflerle gösterimidir.", "Canlının dışarıdan gözlenebilen özellikleridir.", "Yalnızca çekinik genleri ifade eder.", "DNA'nın yapı birimidir."], "B", "Fenotip, genotip ve çevrenin etkisiyle ortaya çıkan, gözlenebilen özelliklerdir (göz rengi, tohum şekli gibi).");

  R.topic({
    id: "fen-8-mutasyon", subject: "fen", title: "Mutasyon, Modifikasyon ve Adaptasyon", outcomeCodes: ["F.8.2.3.1", "F.8.2.3.2", "F.8.2.4.1"],
    summary: "Kalıtsal ve kalıtsal olmayan değişimler, ortama uyum, biyoteknoloji.", keywords: ["mutasyon", "modifikasyon", "adaptasyon", "doğal seçilim", "biyoteknoloji", "genetik mühendisliği", "himalaya tavşanı"],
    sections: [
      ["t", "**Mutasyon**: DNA'nın yapısında meydana gelen kalıcı değişikliklerdir. Radyasyon, bazı kimyasallar ve ultraviyole ışınlar mutasyona yol açabilir. Üreme hücrelerinde olan mutasyonlar sonraki nesillere aktarılır."],
      ["t", "**Modifikasyon**: çevre koşullarının etkisiyle canlıda oluşan, genlerin yapısını değiştirmeyen değişimlerdir. Kalıtsal değildir, yavrulara aktarılmaz."],
      ["list", ["Himalaya tavşanının soğuk bölgelerindeki tüylerinin siyah olması", "Ortanca bitkisinin toprağın asitliğine göre farklı renkte çiçek açması", "Güneşte kalan bir insanın teninin bronzlaşması", "Spor yapan birinin kaslarının gelişmesi"]],
      ["t", "**Adaptasyon**: canlının yaşadığı ortamda hayatta kalma ve üreme şansını artıran kalıtsal özelliklerdir. Kutup ayısının kalın yağ tabakası ve kaktüsün diken biçimindeki yaprakları adaptasyondur."],
      ["t", "**Doğal seçilim**: ortama uyum sağlayan özelliklere sahip bireylerin daha çok hayatta kalıp üreyerek bu özellikleri sonraki nesillere aktarmasıdır."],
      ["t", "**Biyoteknoloji**: canlıları ve onların ürünlerini kullanarak yeni ürünler geliştirme teknolojisidir. Gen aktarımıyla insülin üreten bakteriler bunun bir örneğidir. Faydalarının yanında etik ve güvenlik tartışmaları da vardır."],
      ["tip", "Soru 'kalıtsal mı?' diye soruyorsa: mutasyon ve adaptasyon kalıtsaldır, modifikasyon kalıtsal değildir."]
    ]
  });
  R.q("fen-8-mutasyon", 1, "Aşağıdakilerden hangisi modifikasyona örnektir?", ["Bir kuzunun altı bacaklı doğması", "Güneşte kalan bir kişinin teninin bronzlaşması", "Kutup ayısının kalın yağ tabakası", "Albinizm"], "B", "Bronzlaşma çevre etkisiyle oluşur ve genleri değiştirmez; kalıtsal değildir, yani modifikasyondur.");
  R.q("fen-8-mutasyon", 2, "Mutasyonla ilgili aşağıdakilerden hangisi doğrudur?", ["Hiçbir zaman nesilden nesile aktarılmaz.", "DNA'nın yapısında meydana gelen değişikliktir.", "Yalnızca beslenme ile ortaya çıkar.", "Her zaman canlıya fayda sağlar."], "B", "Mutasyon DNA'daki kalıcı değişikliktir. Üreme hücrelerinde olursa aktarılır; çoğu zararlıdır ama nadiren faydalı da olabilir.");
  R.q("fen-8-mutasyon", 2, "Çöl ortamında yaşayan kaktüslerin yapraklarının diken biçiminde olması su kaybını azaltır. Bu durum aşağıdakilerden hangisine örnektir?", ["Modifikasyon", "Adaptasyon", "Mutasyon", "Biyoteknoloji"], "B", "Ortamda hayatta kalma şansını artıran kalıtsal özellik adaptasyondur.");
  R.q("fen-8-mutasyon", 3, "Aynı genotipe sahip iki ortanca bitkisinden asidik toprakta yetişen mavi, bazik toprakta yetişen pembe çiçek açmıştır. Bu gözleme göre hangisi söylenebilir?", ["Bitkilerde mutasyon olmuştur.", "Çiçek rengindeki fark yavrulara kesinlikle aktarılır.", "Çevre koşulları fenotipi etkileyebilir.", "Bitkilerin genotipleri farklıdır."], "C", "Genotip aynı, renk farklı: fark çevreden kaynaklanır. Bu bir modifikasyondur ve kalıtsal değildir.");

  R.unit("fen", "Basınç");
  R.topic({
    id: "fen-8-basinc", subject: "fen", title: "Katı, Sıvı ve Gaz Basıncı", outcomeCodes: ["F.8.3.1.1", "F.8.3.1.2", "F.8.3.1.3"],
    summary: "Basıncı etkileyen değişkenler ve günlük hayattaki uygulamaları.", keywords: ["basınç", "katı basıncı", "sıvı basıncı", "gaz basıncı", "açık hava basıncı", "pascal", "yüzey alanı", "derinlik", "yoğunluk"],
    sections: [
      ["t", "**Basınç**, birim yüzeye dik olarak etki eden kuvvettir. Birimi N/m² ya da **Pascal (Pa)**'dır."],
      ["e", "Katı basıncı = Ağırlık ÷ Yüzey alanı\n60 N ağırlığındaki kutu 0,5 m² yüzeye oturuyorsa:\nP = 60 ÷ 0,5 = 120 Pa"],
      ["list", ["Katı basıncı ağırlık arttıkça artar, yüzey alanı arttıkça azalır.", "Bıçak ve çivinin uçları basıncı artırmak için incedir.", "Kar ayakkabısı ve iş makinelerinin paletleri basıncı azaltmak için geniştir."]],
      ["t", "**Sıvı basıncı**, sıvının **derinliğine** ve **yoğunluğuna** bağlıdır. Kabın şekline, genişliğine ve sıvının miktarına bağlı değildir. Barajların alt kısmı bu yüzden daha kalın yapılır."],
      ["t", "Sıvılar kendilerine uygulanan basıncı her yöne aynen iletir (**Pascal ilkesi**). Hidrolik fren, kriko ve berber koltuğu bu ilkeyle çalışır."],
      ["t", "**Gaz basıncı**: Gaz tanecikleri bulundukları kabın her yerine çarparak basınç oluşturur. Atmosferin yeryüzüne uyguladığı basınca **açık hava basıncı** denir; yükseklik arttıkça azalır. Toricelli bu basıncı ilk ölçen bilim insanıdır."],
      ["tip", "Pipetle meyve suyu içerken pipetteki havayı çekersin; içerideki basınç azalır ve açık hava basıncı sıvıyı yukarı iter."]
    ]
  });
  R.q("fen-8-basinc", 1, "Aşağıdakilerden hangisinde basıncın azaltılması amaçlanmıştır?", ["Bıçağın ağzının bilenmesi", "Çivinin ucunun sivri yapılması", "Kar ayakkabısının tabanının geniş yapılması", "İğnenin ucunun ince olması"], "C", "Geniş taban ağırlığı daha büyük alana dağıtır, basınç azalır ve kişi kara batmaz. Diğerleri basıncı artırmak içindir.");
  R.q("fen-8-basinc", 2, "Ağırlığı 80 N olan bir cisim 0,4 m²'lik yüzeyle yere temas etmektedir. Cismin yere uyguladığı basınç kaç pascaldır?", ["20", "32", "200", "320"], "C", "P = F ÷ A = 80 ÷ 0,4 = 200 Pa.");
  R.q("fen-8-basinc", 2, "Barajların duvarlarının alt kısmının üst kısmından daha kalın yapılmasının nedeni hangisidir?", ["Sıvı basıncının derinlikle artması", "Suyun yoğunluğunun yüzeyde fazla olması", "Açık hava basıncının barajın tabanında azalması", "Sıvı basıncının kabın şekline bağlı olması"], "A", "Sıvı basıncı derinlik arttıkça artar. En büyük basınç tabanda olduğu için alt kısım daha dayanıklı yapılır.");
  R.q("fen-8-basinc", 3, "Aynı yükseklikte su bulunan dar ve geniş iki kabın tabanlarındaki sıvı basınçları için hangisi doğrudur?", ["Geniş kapta basınç daha büyüktür.", "Dar kapta basınç daha büyüktür.", "İki kapta basınç eşittir.", "Suyun miktarı bilinmeden karşılaştırılamaz."], "C", "Sıvı basıncı yalnızca derinliğe ve yoğunluğa bağlıdır. İki kapta da aynı sıvı aynı derinlikte olduğundan taban basınçları eşittir.");
  R.q("fen-8-basinc", 2, "Dağa tırmanan bir dağcının yükseldikçe karşılaştığı durum hangisidir?", ["Açık hava basıncı artar.", "Açık hava basıncı azalır.", "Açık hava basıncı değişmez.", "Sıvıların kaynama noktası yükselir."], "B", "Yükseldikçe üstteki hava tabakası incelir, açık hava basıncı azalır. Bu yüzden su yüksek yerlerde daha düşük sıcaklıkta kaynar.");
  R.q("fen-8-basinc", 2, "Hidrolik kriko ile ağır bir araç az bir kuvvetle kaldırılabilir. Bu sistem hangi ilkeye dayanır?", ["Sıvıların basıncı her yöne aynen iletmesi", "Gazların sıkıştırılamaması", "Katıların basıncı yalnızca aşağı iletmesi", "Sıvı basıncının kabın şekline bağlı olması"], "A", "Pascal ilkesi: kapalı kaptaki sıvıya uygulanan basınç her yöne aynen iletilir. Küçük pistona uygulanan kuvvet, büyük pistonda büyük kuvvete dönüşür.");

  R.unit("fen", "Madde ve Endüstri");
  R.topic({
    id: "fen-8-periyodik", subject: "fen", title: "Periyodik Sistem ve Değişimler", outcomeCodes: ["F.8.4.1.1", "F.8.4.1.2", "F.8.4.2.1"],
    summary: "Periyot-grup, metal-ametal-yarı metal-soygaz; fiziksel ve kimyasal değişim.", keywords: ["periyodik", "periyot", "grup", "metal", "ametal", "yarı metal", "soygaz", "fiziksel değişim", "kimyasal değişim", "mendeleyev", "moseley"],
    sections: [
      ["t", "Elementleri ilk kez benzer özelliklerine ve atom kütlelerine göre düzenleyen **Mendeleyev**'dir. **Moseley** ise elementleri **atom numaralarına** göre sıralayarak bugünkü tablonun temelini oluşturdu."],
      ["list", ["Yatay sıralara **periyot** denir; 7 periyot vardır.", "Dikey sütunlara **grup** denir; 18 grup vardır (8 tanesi A, 10 tanesi B grubu).", "Aynı gruptaki elementlerin kimyasal özellikleri benzerdir."]],
      ["list", ["1A: Alkali metaller (hidrojen hariç)", "2A: Toprak alkali metaller", "7A: Halojenler", "8A: Soygazlar (He, Ne, Ar...), tepkimeye girmeye çok isteksizdir."]],
      ["t", "**Metaller** parlaktır, ısı ve elektriği iyi iletir, tel ve levha hâline getirilebilir (cıva hariç oda sıcaklığında katıdır). **Ametaller** genellikle mattır, iletken değildir (grafit hariç), katıları kırılgandır. **Yarı metaller** hem metal hem ametal özelliği gösterir; bor ve silisyum örnektir."],
      ["t", "**Fiziksel değişim**: maddenin yalnızca dış görünüşü ya da hâli değişir, kimliği değişmez (buzun erimesi, kâğıdın yırtılması, şekerin suda çözünmesi). **Kimyasal değişim**: yeni madde oluşur (yanma, paslanma, çürüme, ekmeğin mayalanması)."],
      ["tip", "Renk değişimi, gaz çıkışı, ısı-ışık açığa çıkması ve kokunun değişmesi çoğunlukla kimyasal değişimin işaretidir."]
    ]
  });
  R.q("fen-8-periyodik", 1, "Periyodik sistemde yatay sıralara ne ad verilir?", ["Grup", "Periyot", "Blok", "Sütun"], "B", "Yatay sıralar periyot, dikey sütunlar gruptur. Periyodik sistemde 7 periyot ve 18 grup vardır.");
  R.q("fen-8-periyodik", 2, "Isı ve elektriği iyi ileten, parlak, tel ve levha hâline getirilebilen elementler hangi sınıftadır?", ["Ametaller", "Soygazlar", "Metaller", "Halojenler"], "C", "Parlaklık, iletkenlik ve tel-levha hâline gelebilme metallerin özellikleridir.");
  R.q("fen-8-periyodik", 2, "Aşağıdakilerden hangisi kimyasal değişimdir?", ["Buzun erimesi", "Camın kırılması", "Demirin paslanması", "Tuzun suda çözünmesi"], "C", "Paslanmada demir oksijenle tepkimeye girer ve yeni bir madde (pas) oluşur. Diğerlerinde maddenin kimliği değişmez.");
  R.q("fen-8-periyodik", 3, "Bir öğrenci periyodik sistemde aynı gruptaki iki elementi inceliyor. Bu elementlerle ilgili hangisi kesinlikle doğrudur?", ["Atom numaraları aynıdır.", "Kimyasal özellikleri benzerdir.", "Aynı periyottadırlar.", "Biri metal diğeri ametaldir."], "B", "Aynı gruptaki elementlerin son katmanındaki elektron sayısı aynıdır; bu yüzden kimyasal özellikleri benzerdir.");
  R.q("fen-8-periyodik", 2, "Tepkimeye girmeye çok isteksiz olan helyum, neon ve argon hangi gruptadır?", ["1A", "2A", "7A", "8A"], "D", "8A grubundaki elementler soygazlardır; kararlı yapıları nedeniyle tepkimeye girmeye çok isteksizdirler.");
})(window.ROTA);
