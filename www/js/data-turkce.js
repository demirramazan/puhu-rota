/* Türkçe · 8. sınıf. Metinler ve sorular özgündür. Kazanım kodları yayın öncesi öğretmen kontrolünden geçmelidir. */
(function (R) {
  R.unit("turkce", "Anlam Bilgisi");
  R.topic({
    id: "trk-8-sozcukte-anlam", subject: "turkce", title: "Sözcükte Anlam", outcomeCodes: ["T.8.3.5", "T.8.3.6"],
    summary: "Gerçek, mecaz, terim anlam; deyim ve atasözleri.", keywords: ["gerçek anlam", "mecaz", "terim", "deyim", "atasözü", "eş anlam", "zıt anlam", "yan anlam"],
    sections: [
      ["t", "Bir sözcüğün akla gelen ilk anlamı **gerçek (temel) anlam**dır: 'Soğuk su içti.' Gerçek anlamdan tamamen uzaklaşan kullanım **mecaz anlam**dır: 'Bize soğuk davrandı.'"],
      ["t", "Gerçek anlamla ilgisini koruyarak yeni bir kavram karşılayan kullanım **yan anlam**dır: 'masanın ayağı', 'dağın eteği'. Bir bilim, sanat ya da meslek dalına özgü sözcükler **terim**dir: 'üçgen', 'fotosentez', 'özne'."],
      ["t", "**Deyim**: en az iki sözcükten oluşan, çoğunlukla mecaz anlamlı kalıplaşmış söz öbekleridir ('göz atmak', 'kulak vermek'). **Atasözü**: uzun deneyimlerle oluşmuş, öğüt veren kalıplaşmış cümlelerdir ('Damlaya damlaya göl olur')."],
      ["tip", "Bir sözcüğün anlamını bulurken sözcüğü cümleden çıkarıp yerine aynı anlamı taşıyan başka bir sözcük koymayı dene. Cümlenin anlamı korunuyorsa doğru yoldasın."]
    ]
  });
  R.q("trk-8-sozcukte-anlam", 1, "Aşağıdaki cümlelerin hangisinde kalın yazılan sözcük mecaz anlamda kullanılmıştır?", ["Kışın **soğuk** suyla yüzünü yıkadı.", "Toplantıda bize çok **soğuk** davrandı.", "Buzdolabındaki **soğuk** içecekleri çıkardı.", "Dağın tepesinde **soğuk** bir rüzgâr esiyordu."], "B", "'Soğuk davranmak' sıcaklıkla ilgili değildir; ilgisiz, mesafeli davranmak anlamında mecazdır.");
  R.q("trk-8-sozcukte-anlam", 2, "Aşağıdaki cümlelerin hangisinde bir terim kullanılmıştır?", ["Sabah erkenden yola koyulduk.", "Üçgenin iç açılarının toplamı 180 derecedir.", "Kardeşim bütün gün oyun oynadı.", "Bu kitabı bir solukta okudum."], "B", "'Üçgen' ve 'iç açı' matematiğe özgü terimlerdir.");
  R.q("trk-8-sozcukte-anlam", 2, "'Damlaya damlaya göl olur.' atasözüyle anlatılmak istenen düşünce aşağıdakilerden hangisidir?", ["Küçük birikimler zamanla büyük sonuçlar doğurur.", "Acele eden işini bozar.", "Yardımlaşma işleri kolaylaştırır.", "Su, canlılar için vazgeçilmezdir."], "A", "Atasözü, az az biriken şeylerin zamanla büyüdüğünü anlatır. Her gün çözülen birkaç soru da sınav gününe kadar büyük bir birikime dönüşür.");
  R.q("trk-8-sozcukte-anlam", 2, "'Kulak vermek' deyiminin anlamı aşağıdakilerden hangisidir?", ["Bir sesi duymamak", "Dikkatle dinlemek", "Gizlice dinlemek", "Sözünü kesmek"], "B", "'Kulak vermek' bir söze dikkatle dinlemek, önem vermek anlamındadır.");

  R.topic({
    id: "trk-8-cumlede-anlam", subject: "turkce", title: "Cümlede Anlam", outcomeCodes: ["T.8.3.14", "T.8.3.16"],
    summary: "Neden-sonuç, amaç-sonuç, koşul-sonuç; öznel ve nesnel yargı.", keywords: ["neden sonuç", "amaç sonuç", "koşul", "öznel", "nesnel", "karşılaştırma", "örtülü anlam"],
    sections: [
      ["t", "**Neden-sonuç**: bir yargının gerçekleşme nedeni verilir. 'Yağmur yağdığı için maç ertelendi.' **Amaç-sonuç**: eylemin hangi amaçla yapıldığı belirtilir. 'Sınavı kazanmak için çok çalıştı.'"],
      ["tip", "Neden-sonuç ile amaç-sonucu ayırmak için 'için' sözcüğünün yerine 'amacıyla' getir. Anlam bozulmuyorsa amaç-sonuçtur."],
      ["t", "**Koşul-sonuç**: bir yargının gerçekleşmesi bir şarta bağlıdır. 'Erken çıkarsan otobüse yetişirsin.'"],
      ["t", "**Nesnel** yargılar kanıtlanabilir, kişiden kişiye değişmez: 'Kitap 240 sayfadır.' **Öznel** yargılar kişisel görüş içerir, tartışılabilir: 'Kitabın sonu çok etkileyiciydi.'"],
      ["t", "**Örtülü anlam**: cümlede açıkça söylenmeyen ama sezdirilen anlamdır. 'Bu sefer de geç kalmadın.' cümlesi kişinin daha önce de geç kalmadığını sezdirir."]
    ]
  });
  R.q("trk-8-cumlede-anlam", 2, "Aşağıdaki cümlelerin hangisinde amaç-sonuç ilişkisi vardır?", ["Yollar buz tuttuğu için okullar tatil edildi.", "Hava kararınca eve döndük.", "Sağlıklı kalmak için her gün yürüyor.", "Çok yorulduğundan erken uyudu."], "C", "'Sağlıklı kalmak amacıyla yürüyor' denebilir; yürümenin amacı belirtildiği için amaç-sonuçtur. 'Buz tuttuğu için' ve 'yorulduğundan' ifadeleri ise neden bildirir; o cümleler neden-sonuçtur.");
  R.q("trk-8-cumlede-anlam", 2, "Aşağıdaki cümlelerin hangisi nesnel bir yargıdır?", ["Bu film yılın en sürükleyici yapımı.", "Kitabın kapağı insanı hemen içine çekiyor.", "Roman, 1950 yılında yayımlanmıştır.", "Yazarın üslubu çok akıcı."], "C", "Yayımlanma tarihi kanıtlanabilir bir bilgidir. Diğer seçenekler kişisel değerlendirme içerir.");
  R.q("trk-8-cumlede-anlam", 3, "'Bu yıl da kütüphaneyi en çok kullanan öğrenci Defne oldu.' cümlesinden aşağıdakilerin hangisi çıkarılabilir?", ["Defne kütüphaneyi ilk kez kullanmıştır.", "Defne daha önce de kütüphaneyi en çok kullanan öğrenci olmuştur.", "Kütüphanede çok az kitap vardır.", "Defne kitap okumayı sevmez."], "B", "'Bu yıl da' ifadesindeki 'da' bağlacı, durumun daha önce de yaşandığını sezdirir.");
  R.q("trk-8-cumlede-anlam", 2, "Aşağıdaki cümlelerin hangisinde koşul-sonuç ilişkisi vardır?", ["Erken yatarsan sabah dinç uyanırsın.", "Yağmur yağdığı için şemsiye aldı.", "Ödevini bitirip parka gitti.", "Kardeşine yardım etmek için geldi."], "A", "Dinç uyanmak, erken yatma şartına bağlanmıştır; '-sa/-se' eki koşul bildirir.");

  R.topic({
    id: "trk-8-paragraf", subject: "turkce", title: "Paragrafta Anlam", outcomeCodes: ["T.8.3.18", "T.8.3.20", "T.8.3.22"],
    summary: "Ana düşünce, yardımcı düşünce, konu, başlık ve paragrafın yapısı.", keywords: ["paragraf", "ana düşünce", "ana fikir", "yardımcı düşünce", "konu", "başlık", "giriş cümlesi"],
    sections: [
      ["t", "**Konu**: paragrafta neden söz edildiğidir; genellikle bir kelime grubuyla ifade edilir. **Ana düşünce**: yazarın okura vermek istediği temel mesajdır; bir yargı cümlesidir."],
      ["t", "**Yardımcı düşünceler** ana düşünceyi açıklar, örnekler ve destekler. Sorularda 'değinilmemiştir' ya da 'ulaşılamaz' ifadesi varsa her seçeneği metinde tek tek kontrol et."],
      ["list", ["Ana düşünce çoğunlukla paragrafın ilk ya da son cümlesindedir.", "'Bu nedenle, sonuç olarak, kısacası' gibi ifadelerle başlayan cümleler genellikle ana düşünceyi verir.", "Başlık, paragrafın konusunu kısa ve kapsayıcı biçimde yansıtmalıdır."]],
      ["tip", "LGS'de paragraf soruları uzun görünür ama soru kökünü önce okursan metinde neyi aradığını bilirsin. Önce soru, sonra metin."]
    ]
  });
  R.q("trk-8-paragraf", 2, "Bu paragrafın ana düşüncesi aşağıdakilerden hangisidir?", ["Kitap okumak zaman alan bir etkinliktir.", "Düzenli okuma alışkanlığı küçük adımlarla kazanılır.", "Her gün en az bir kitap bitirilmelidir.", "Okuma hızı herkes için aynıdır."], "B", "Paragraf, günde birkaç sayfayla başlayan küçük adımların alışkanlığa dönüştüğünü anlatır. Son cümle bu düşünceyi özetler.", { passage: "Birçok insan kitap okumaya vakit bulamadığından yakınır. Oysa okuma alışkanlığı bir anda kazanılmaz. Günde yalnızca on sayfa okuyan biri, bir yılda yaklaşık on iki kitap bitirir. Önemli olan, okumayı günün sıradan bir parçası hâline getirmektir. Küçük ama düzenli adımlar, zamanla güçlü bir alışkanlığa dönüşür." });
  R.q("trk-8-paragraf", 2, "Bu paragrafta aşağıdakilerin hangisine değinilmemiştir?", ["Arıların tozlaşmadaki rolüne", "Arı sayısının azalmasının nedenlerine", "Arıların bal üretim miktarına", "Arıların azalmasının tarıma etkisine"], "C", "Metinde tozlaşma, azalma nedenleri (ilaçlar, iklim) ve tarıma etkisi anlatılır; bal üretim miktarından söz edilmez.", { passage: "Arılar, çiçekten çiçeğe taşıdıkları polenlerle pek çok bitkinin tozlaşmasını sağlar. Son yıllarda tarım ilaçlarının yaygınlaşması ve iklimdeki ani değişimler arı sayısını hızla azaltıyor. Uzmanlar, arıların azalmasının meyve ve sebze üretimini doğrudan etkileyeceği konusunda uyarıyor. Bu nedenle arıları korumak yalnızca doğayı değil, sofralarımızı da korumak anlamına geliyor." });
  R.q("trk-8-paragraf", 3, "Bu paragrafa en uygun başlık aşağıdakilerden hangisidir?", ["Hatalar ve Öğrenme", "Sınavda Başarısızlık", "Bilim İnsanlarının Hayatı", "Ödev Hazırlama Teknikleri"], "A", "Paragraf, yapılan hataların öğrenmenin doğal bir parçası olduğunu anlatır. 'Hatalar ve Öğrenme' konuyu kapsayıcı biçimde yansıtır.", { passage: "Bir mucit, ampulü geliştirirken yüzlerce kez başarısız olmuş; ama her denemeden sonra neyin işe yaramadığını öğrendiğini söylemiştir. Öğrenme sürecinde hata yapmak, yolun sonu değil yol gösterici bir işarettir. Yanlış çözdüğümüz bir soru, eksik olduğumuz noktayı bize gösterir. Hatalarından kaçan değil onları inceleyen kişi daha hızlı ilerler." });
  R.q("trk-8-paragraf", 2, "Bu paragraftan aşağıdakilerin hangisine ulaşılabilir?", ["Şehirde hiç yeşil alan kalmamıştır.", "Çatı bahçeleri şehirlerdeki sıcaklığı azaltmaya katkı sağlar.", "Çatı bahçesi yapmak çok pahalıdır.", "Çatı bahçeleri yalnızca sebze yetiştirmek için kurulur."], "B", "Metinde çatı bahçelerinin binaların ısınmasını azalttığı ve şehri serinlettiği belirtilir.", { passage: "Kalabalık şehirlerde boş arazi bulmak giderek zorlaşıyor. Bu yüzden bazı belediyeler binaların çatılarını bahçeye dönüştürmeyi teşvik ediyor. Bitkilerle kaplı çatılar güneş ışığını emerek binaların aşırı ısınmasını önlüyor, yağmur suyunu tutuyor ve kuşlara yaşam alanı sağlıyor. Yaz aylarında çatı bahçeli mahallelerin daha serin olduğu ölçümlerle belirlenmiş." });

  R.unit("turkce", "Dil Bilgisi");
  R.topic({
    id: "trk-8-fiilimsiler", subject: "turkce", title: "Fiilimsiler", outcomeCodes: ["T.8.4.1"],
    summary: "İsim-fiil, sıfat-fiil ve zarf-fiil ekleri.", keywords: ["fiilimsi", "isim fiil", "sıfat fiil", "zarf fiil", "-ma", "-ış", "-mak", "-an", "-ası", "-dık", "-ken", "-ınca", "-ıp"],
    sections: [
      ["t", "Fiil kök ya da gövdelerine gelen bazı eklerle oluşan, cümlede isim, sıfat ya da zarf görevinde kullanılan sözcüklere **fiilimsi** denir. Fiilimsiler cümlede çekimli fiil olarak kullanılmaz."],
      ["list", ["**İsim-fiil**: -ma, -ış, -mak ekleri. 'Yüzmeyi çok seviyorum.' 'Bakışı ürkütücüydü.'", "**Sıfat-fiil**: -an, -ası, -mez, -ar, -dik, -ecek, -miş ekleri. 'Gelecek yıl', 'okunası kitap', 'kırılmış vazo'.", "**Zarf-fiil**: -ip, -arak, -ince, -ken, -meden, -dikçe, -ali, -esiye ekleri. 'Koşarak geldi.' 'Eve gelince aradı.'"]],
      ["tip", "Olumsuzluk eki -ma/-me ile isim-fiil eki -ma/-me karışabilir. 'Gelme!' cümlesinde ek olumsuzluk bildirir ve fiil çekimlidir; 'Gelmesi gecikti.' cümlesinde ise 'gelme' isim-fiildir."],
      ["e", "Eve **gelince** (zarf-fiil) **yazdığım** (sıfat-fiil) mektubu **okumayı** (isim-fiil) unutmadım."]
    ]
  });
  R.q("trk-8-fiilimsiler", 2, "'Pencereden bakan çocuk, yağmurun dinmesini bekliyordu.' cümlesindeki fiilimsilerin türü sırasıyla hangisidir?", ["Sıfat-fiil, isim-fiil", "İsim-fiil, zarf-fiil", "Zarf-fiil, sıfat-fiil", "Sıfat-fiil, zarf-fiil"], "A", "'Bakan' (-an) çocuğu niteleyen sıfat-fiildir. 'Dinmesini' (-me) isim-fiildir.");
  R.q("trk-8-fiilimsiler", 2, "Aşağıdaki cümlelerin hangisinde zarf-fiil vardır?", ["Okuduğum kitabı arkadaşıma verdim.", "Yüzmek en sevdiğim spordur.", "Kapıyı açınca içeri serin bir hava doldu.", "Yanan ışıkları söndürdü."], "C", "'Açınca' (-ınca) eylemin zamanını bildiren zarf-fiildir.");
  R.q("trk-8-fiilimsiler", 3, "Aşağıdaki cümlelerin hangisinde fiilimsi yoktur?", ["Gülerek yanımıza geldi.", "Akşam erkenden uyudu.", "Okunacak kitaplar masada duruyor.", "Koşmak ona iyi geliyor."], "B", "'Akşam erkenden uyudu.' cümlesinde 'uyudu' çekimli fiildir, başka fiilimsi yoktur. Diğer cümlelerdeki 'gülerek' (zarf-fiil), 'okunacak' (sıfat-fiil) ve 'koşmak' (isim-fiil) fiilimsidir.");

  R.topic({
    id: "trk-8-ogeler", subject: "turkce", title: "Cümlenin Ögeleri", outcomeCodes: ["T.8.4.2"],
    summary: "Yüklem, özne, nesne, yer tamlayıcısı, zarf tamlayıcısı.", keywords: ["öge", "yüklem", "özne", "nesne", "dolaylı tümleç", "yer tamlayıcısı", "zarf tamlayıcısı", "belirtili nesne"],
    sections: [
      ["t", "Cümlenin temel ögesi **yüklem**dir; iş, oluş ya da durum bildirir. Ögeler bulunurken önce yüklem bulunur, diğer sorular yükleme sorulur."],
      ["list", ["**Özne**: yüklemdeki işi yapan. Soru: 'kim, ne?'", "**Nesne**: işten etkilenen. Belirtili nesne 'neyi, kimi?', belirtisiz nesne 'ne?' sorusuyla bulunur.", "**Yer tamlayıcısı (dolaylı tümleç)**: '-e, -de, -den' hâl ekiyle: 'nereye, nerede, nereden?'", "**Zarf tamlayıcısı**: zaman, durum, miktar bildirir: 'ne zaman, nasıl, ne kadar?'"]],
      ["e", "Ali / dün akşam / kütüphaneden / iki kitap / aldı.\nÖzne / Zarf T. / Yer T. / Belirtisiz nesne / Yüklem"],
      ["tip", "'Ne?' sorusu hem özneyi hem belirtisiz nesneyi bulabilir. İşi yapanı bulduysan öznedir; işten etkileneni bulduysan nesnedir."]
    ]
  });
  R.q("trk-8-ogeler", 2, "'Kardeşim sabah erkenden okula gitti.' cümlesinde 'okula' sözcüğü hangi ögedir?", ["Özne", "Nesne", "Yer tamlayıcısı", "Zarf tamlayıcısı"], "C", "'Nereye gitti?' sorusunun cevabı 'okula'dır ve -a yönelme eki almıştır: yer tamlayıcısı.");
  R.q("trk-8-ogeler", 2, "'Öğretmenimiz yeni projeyi dikkatle anlattı.' cümlesinde belirtili nesne hangisidir?", ["Öğretmenimiz", "yeni projeyi", "dikkatle", "anlattı"], "B", "'Neyi anlattı?' sorusunun cevabı 'yeni projeyi'dir; -i eki aldığı için belirtili nesnedir.");
  R.q("trk-8-ogeler", 3, "'Yarın sabah müzeden dönen öğrenciler gördüklerini anlatacak.' cümlesinin öge dizilişi hangisidir?", ["Zarf T. – Özne – Nesne – Yüklem", "Zarf T. – Yer T. – Özne – Yüklem", "Özne – Yer T. – Nesne – Yüklem", "Zarf T. – Özne – Yer T. – Yüklem"], "A", "'Yarın sabah' zarf tamlayıcısı; 'müzeden dönen öğrenciler' öznedir ('müzeden' sıfat-fiil öbeğinin içinde kalır); 'gördüklerini' nesne; 'anlatacak' yüklemdir.");

  R.topic({
    id: "trk-8-yazim-noktalama", subject: "turkce", title: "Yazım ve Noktalama", outcomeCodes: ["T.8.4.6", "T.8.4.7"],
    summary: "Büyük harflerin, bağlaç 'de' ve 'ki'nin yazımı; virgül, noktalı virgül, iki nokta.", keywords: ["yazım", "noktalama", "de bağlacı", "ki", "virgül", "noktalı virgül", "iki nokta", "kesme işareti", "büyük harf"],
    sections: [
      ["t", "Bağlaç olan **de/da** ve **ki** ayrı yazılır: 'Ben de geldim.' 'Duydum ki gidiyorsun.' Hâl eki olan -de/-da bitişik yazılır: 'Evde kaldım.'"],
      ["tip", "'De'yi cümleden çıkar: anlam bozulmuyorsa bağlaçtır ve ayrı yazılır. 'Ben de geldim' → 'Ben geldim' (anlam korunur)."],
      ["list", ["**Virgül**: eş görevli sözcükleri ayırır; uzun cümlelerde özneden sonra kullanılabilir; hitaplardan sonra konur.", "**Noktalı virgül**: ögeleri arasında virgül bulunan eş görevli cümleleri ya da tür ayrımı yapılan grupları ayırır.", "**İki nokta**: açıklama ve örnek verilecek cümlenin sonuna konur.", "**Kesme işareti**: özel adlara gelen çekim eklerini ayırır: Ankara'ya, Atatürk'ün."]],
      ["t", "Kurum, kuruluş, kitap ve dergi adları ile tarihî olay adları büyük harfle başlar: 'Türk Dil Kurumu', 'Kurtuluş Savaşı'. Mevsim ve ay adları belirli bir tarih bildirmiyorsa küçük yazılır."]
    ]
  });
  R.q("trk-8-yazim-noktalama", 2, "Aşağıdaki cümlelerin hangisinde bir yazım yanlışı vardır?", ["Sınavda da başarılı oldu.", "Bu kitabı sende okumalısın.", "Evde kimse yoktu.", "Biliyorum ki sen haklısın."], "B", "'Sen de' bağlaçtır, ayrı yazılmalıdır: 'Bu kitabı sen de okumalısın.' 'Sınavda da başarılı oldu.' cümlesindeki 'sınavda' bulunma hâl ekini alır ve bitişik yazılır; ondan sonra gelen 'da' ise bağlaçtır ve ayrı yazılmıştır.");
  R.q("trk-8-yazim-noktalama", 2, "'Bahçede elma, armut ( ) erik ağaçları vardı ( ) kayısı ağacı yoktu.' cümlesinde boş bırakılan yerlere sırasıyla hangi noktalama işaretleri gelmelidir?", ["(,) (;)", "(;) (,)", "(:) (,)", "(,) (:)"], "A", "Eş görevli sözcükleri virgül ayırır. Ögeleri arasında virgül bulunan iki cümleyi ise noktalı virgül ayırır.");
  R.q("trk-8-yazim-noktalama", 1, "Aşağıdakilerin hangisinde kesme işareti doğru kullanılmıştır?", ["Ankara'ya gittik.", "Okul'a gittik.", "Kitap'ı okudum.", "Masa'nın üstü."], "A", "Kesme işareti özel adlara gelen ekleri ayırır. Okul, kitap, masa özel ad değildir.");

  R.unit("turkce", "Söz Sanatları ve Metin Türleri");
  R.topic({
    id: "trk-8-soz-sanatlari", subject: "turkce", title: "Söz Sanatları", outcomeCodes: ["T.8.3.27"],
    summary: "Benzetme, kişileştirme, konuşturma, abartma.", keywords: ["söz sanatı", "benzetme", "teşbih", "kişileştirme", "teşhis", "konuşturma", "intak", "abartma", "mübalağa"],
    sections: [
      ["t", "**Benzetme (teşbih)**: aralarında ilgi bulunan iki varlıktan zayıf olanı güçlü olana benzetmektir. 'Aslan gibi güçlü bir adam.'"],
      ["t", "**Kişileştirme (teşhis)**: insan dışındaki varlıklara insana özgü özellikler vermektir. 'Ağaçlar rüzgârda dertlerini fısıldıyordu.'"],
      ["t", "**Konuşturma (intak)**: insan dışındaki varlıkları konuşturmaktır. Konuşturma olan yerde kişileştirme de vardır, ama her kişileştirme konuşturma değildir."],
      ["t", "**Abartma (mübalağa)**: bir durumu olduğundan çok büyük ya da küçük göstermektir. 'Bir ağladı, dereler taştı.'"],
      ["tip", "Konuşturma için tırnak içinde bir konuşma ya da 'dedi, söyledi' gibi bir anlatım arayın."]
    ]
  });
  R.q("trk-8-soz-sanatlari", 2, "'Gökyüzü, şehrin üzerine gri bir yorgan gibi serildi.' cümlesinde hangi söz sanatı vardır?", ["Benzetme", "Konuşturma", "Abartma", "Karşıtlık"], "A", "Gökyüzü 'gibi' edatıyla bir yorgana benzetilmiştir.");
  R.q("trk-8-soz-sanatlari", 2, "Aşağıdaki cümlelerin hangisinde kişileştirme vardır?", ["Kar, şehri bembeyaz yaptı.", "Yaşlı çınar, yıllardır köyün sırlarını saklıyordu.", "Çok yorulduğu için erkenden yattı.", "Ders çalışırken müzik dinledi."], "B", "Sır saklamak insana özgü bir davranıştır; çınar ağacına bu özellik verilmiştir.");
  R.q("trk-8-soz-sanatlari", 3, "'Rüzgâr pencereme vurdu ve \"Uyan, bahar geldi!\" dedi.' cümlesinde aşağıdaki söz sanatlarından hangileri vardır?", ["Yalnız benzetme", "Kişileştirme ve konuşturma", "Yalnız abartma", "Benzetme ve abartma"], "B", "Rüzgâr konuşturulmuştur. Konuşturma olan yerde kişileştirme de bulunur.");
})(window.ROTA);
