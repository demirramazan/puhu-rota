/* Puhu Deneme 1 · LGS formatında özgün tam deneme (90 soru).
   Sözel: Türkçe 20, İnkılap 10, Din 10, İngilizce 10 · Sayısal: Matematik 20, Fen 20.
   Her sorunun adım adım çözümü (Puhu tahtada anlatır) ve sınav taktiği vardır. Tüm sorular özgündür;
   yayın öncesi öğretmen kontrolünden geçmelidir. Şık harfleri çözümde geçmez: doğru şık yerleşimi dengelenir. */
(function (R) {
  var D = R.mock({ id: "pd1", title: "Puhu Deneme 1", desc: "90 özgün soru · 75 + 80 dakika · orta-zor" }), q = D.q;

  // ===================== TÜRKÇE =====================
  q("trk-8-sozcukte-anlam", 2, "“Ağır” sözcüğü aşağıdaki cümlelerin hangisinde “yavaş, acele etmeyen” anlamında kullanılmıştır?",
    ["Yaşlı adam ağır adımlarla köprüye doğru yürüdü.", "Bu bavul tek başıma taşıyamayacağım kadar ağır.", "Hakemin verdiği ceza bize çok ağır geldi.", "Odaya ağır bir parfüm kokusu yayılmıştı."], "A",
    ["İstenen anlamı not edelim: yavaş, acele etmeyen.", "Her cümlede “ağır” yerine “yavaş” koyup anlamın bozulup bozulmadığına bakalım.", "“Yaşlı adam yavaş adımlarla yürüdü” cümlesi anlamlı; diğerlerinde “yavaş” uymuyor.", "Bavulda kütlesi fazla, cezada katlanması güç, kokuda yoğun ve keskin anlamı var."],
    "Sözcükte anlam sorularında istenen anlamı, sözcüğün yerine koyarak dene.");
  q("trk-8-sozcukte-anlam", 2, "Aşağıdaki cümlelerin hangisinde tırnak içindeki deyim, cümleye “çok sevinmek” anlamı katmıştır?",
    ["Sınav sonucunu öğrenince “etekleri zil çaldı”.", "Bu yolculuğun bütün zorluklarını “göze aldı”.", "Kardeşi o işten “elini eteğini çekti”.", "Yeni okuluna geçince “burnu havada” dolaşmaya başladı."], "A",
    ["Her deyimin anlamını tek tek düşünelim.", "“Etekleri zil çalmak” çok sevinmek demektir.", "“Göze almak” tehlikeyi kabullenmek, “elini eteğini çekmek” bir işle ilgisini kesmek, “burnu havada olmak” kibirli olmaktır."],
    "Deyimler mecaz anlamlıdır; sözcüklerin gerçek anlamına değil, kalıbın bütününe bak.");
  q("trk-8-sozcukte-anlam", 2, "Aşağıdaki cümlelerin hangisinde tırnak içindeki sözcük terim anlamıyla kullanılmıştır?",
    ["Üçgenin iç “açıları” toplamı 180 derecedir.", "Olaya bir de onun “açısından” bakalım.", "Bu yaz tatil “rotamızı” Karadeniz'e çevirdik.", "Sınıfta herkes onun “sesini” hemen tanıdı."], "A",
    ["Terim, bir bilim ya da sanat dalına özgü anlam taşıyan sözcüktür.", "“İç açılar toplamı 180 derece” ifadesi matematiğe ait bir kavramdır; “açı” burada terimdir.", "“Onun açısından bakmak” bakış açısı anlamında mecazdır; diğer sözcükler günlük anlamda kullanılmıştır."],
    "Cümlede bir ders ya da meslek alanına ait bilgi geçiyorsa terim anlamı ara.");

  q("trk-8-cumlede-anlam", 2, "Aşağıdaki cümlelerin hangisinde amaç-sonuç ilişkisi vardır?",
    ["Sabah erken kalkmak için alarmı kurdu.", "Yağmur yağdığı için maç ertelendi.", "Çok çalıştığından sınavı kazandı.", "Yollar buz tuttuğundan okullar tatil edildi."], "A",
    ["Amaç-sonuçta eylem bir amaca ulaşmak için yapılır; neden-sonuçta ise bir sebebe bağlı olarak gerçekleşir.", "“İçin” yerine “amacıyla” koyalım: “Erken kalkmak amacıyla alarmı kurdu.” Anlam bozulmuyor, bu amaç-sonuçtur.", "Yağmur, çalışma ve buz örneklerinde “amacıyla” uymaz; bunlar sebeptir, yani neden-sonuçtur."],
    "“için”i “amacıyla” ile değiştirebiliyorsan amaç, “-dığı için” ile değiştirebiliyorsan neden-sonuçtur.");
  q("trk-8-cumlede-anlam", 3, "Aşağıdaki cümlelerin hangisinde kanıtlanabilirlik bakımından diğerlerinden farklı bir yargı vardır?",
    ["Romanın kapak tasarımı okuru hemen etkiliyor.", "Kitap, 12 bölüm ve 240 sayfadan oluşuyor.", "Yazar, romanını 2019 yılında yayımladı.", "Eserdeki olaylar İstanbul'da geçiyor."], "A",
    ["Nesnel yargı kanıtlanabilir, öznel yargı kişiden kişiye değişir.", "Bölüm sayısı, yayım yılı ve olayların geçtiği yer kontrol edilerek doğrulanabilir; bunlar nesneldir.", "Kapağın okuru “hemen etkilediği” ise kişisel bir değerlendirmedir; bu yüzden farklı olan öznel yargıdır."],
    "Duygu, beğeni ve değerlendirme bildiren sözcükler (güzel, etkileyici, sıkıcı) öznelliğin işaretidir.");
  q("trk-8-cumlede-anlam", 2, "Aşağıdaki cümlelerin hangisinde gerçekleşmesi bir şarta bağlanmış bir yargı vardır?",
    ["Düzenli kitap okursan kelime hazinen genişler.", "Hava kararınca sokak lambaları yandı.", "Kitabı bitirdiği için çok mutluydu.", "Yarışmaya katılmak üzere başvurusunu yaptı."], "A",
    ["Koşul-sonuçta bir yargının gerçekleşmesi bir şarta bağlıdır; genellikle “-sa, -se” eki kullanılır.", "“Okursan genişler” ifadesinde kelime hazinesinin genişlemesi okuma şartına bağlanmıştır.", "Diğerlerinde zaman (kararınca), neden (bitirdiği için) ve amaç (katılmak üzere) ilişkisi vardır."],
    "Cümlede “-sa/-se” ekini gördüğünde önce koşul-sonucu düşün.");

  q("trk-8-paragraf", 3, "Bu metinde asıl anlatılmak istenen aşağıdakilerden hangisidir?",
    ["Soru sorma cesareti öğrenmenin ve bilimin temelidir.", "Çocuklar yetişkinlerden her zaman daha zekidir.", "Bilim insanları çocukluklarında çok kitap okumuştur.", "Yanlış cevap vermek insanı başarısız kılar."], "A",
    ["Ana düşünce çoğunlukla metnin sonunda toparlanır: “Soru sormayı bırakan insan, öğrenmeyi de bırakır.”", "Metin, bilimin büyük adımlarının birinin “Neden?” diye sormasıyla atıldığını söylüyor.", "Çocukların zekâsı ve bilim insanlarının okuma alışkanlığı metinde yok; yanlış cevabın başarısızlık getirdiği de söylenmiyor."],
    "Ana düşünce sorusunda metnin bütününü kapsayan, aşırı genelleme yapmayan seçeneği seç.",
    { passage: "Çocukken hepimiz durmadan soru sorarız: Gökyüzü neden mavi, kuşlar nasıl uçar, yağmur nereden gelir? Büyüdükçe bu sorular azalır; çünkü yanlış bir şey söylemekten, bilmediğimizi göstermekten çekinmeye başlarız. Oysa bilimin bütün büyük adımları, birinin cesaret edip “Neden?” diye sormasıyla atılmıştır. Soru sormayı bırakan insan, öğrenmeyi de yavaş yavaş bırakır." });
  q("trk-8-paragraf", 3, "Bu metinden aşağıdakilerin hangisine ulaşılamaz?",
    ["Arılar en çok sabah saatlerinde çiçeklere gider.", "Arılar yiyecek kaynağının yerini birbirine iletebilir.", "Dansın süresi, kaynağın uzaklığıyla ilgili bilgi verir.", "Bir arının tek başına ürettiği bal miktarı azdır."], "A",
    ["Soru kökü olumsuz: metinde OLMAYAN bilgiyi arıyoruz.", "Arıların dansla yer anlattığı, dansın süresinin uzaklığı gösterdiği ve bir arının çok az bal ürettiği metinde açıkça var.", "Arıların hangi saatlerde çiçeklere gittiğinden ise hiç söz edilmiyor; bu yargıya ulaşılamaz."],
    "“Ulaşılamaz” sorularında her seçeneği metinde bul; bulamadığın, cevaptır.",
    { passage: "Bal arıları, buldukları bir çiçek tarlasının yerini kovandaki diğer arılara dans ederek anlatır. Dansın yönü, tarlanın Güneş'e göre konumunu; dansın süresi ise kovana olan uzaklığını gösterir. Bir arı, ömrü boyunca yalnızca bir çay kaşığının küçük bir kısmı kadar bal üretir. Bu yüzden bir kavanoz bal, binlerce arının ortak emeğidir." });
  q("trk-8-paragraf", 2, "Bu metne en uygun başlık aşağıdakilerden hangisidir?",
    ["Küçük Alışkanlık, Büyük Tasarruf", "Diş Sağlığının Önemi", "Kuraklığın Nedenleri", "Ailece Yapılan Etkinlikler"], "A",
    ["Başlık metnin konusunu ve ana düşüncesini yansıtmalıdır.", "Metin, musluğu kapatmak gibi küçük bir alışkanlıkla çok su tasarruf edilebileceğini anlatıyor.", "Diş sağlığı, kuraklığın nedenleri ve aile etkinlikleri metnin konusu değil; yalnızca küçük ayrıntılarla ilgili."],
    "Başlık sorularında metindeki bir ayrıntıyı değil, bütünü özetleyen seçeneği seç.",
    { passage: "Dişlerimizi fırçalarken musluğu açık bırakmak, her dakika yaklaşık altı litre suyun boşa akması demektir. Bunu günde iki kez yapan dört kişilik bir aile, bir ayda bir küveti defalarca dolduracak kadar suyu gereksiz yere harcar. Küçük görünen alışkanlıklarımızı değiştirmek, hem bütçemizi hem de giderek azalan su kaynaklarımızı korur." });
  q("trk-8-paragraf", 3, "Bu metinde aşağıdaki düşünceyi geliştirme yollarından hangisi kullanılmamıştır?",
    ["Tanık gösterme", "Sayısal verilerden yararlanma", "Benzetme", "Karşılaştırma"], "A",
    ["Metindeki her cümleye hangi yolun kullanıldığını sorarak bakalım.", "“50 ton toprak” sayısal veridir; bitki örtüsü olmayan yamaç “kökleri olmayan bir duvar gibidir” diyerek benzetme yapılmıştır.", "Ağaçlı yamaç ile bitki örtüsü olmayan yamaç karşılaştırılmıştır.", "Herhangi bir kişinin ya da kaynağın sözüne başvurulmadığı için tanık gösterme yoktur."],
    "Tanık göstermede mutlaka bir kişinin ya da kaynağın sözü aktarılır; sayı varsa sayısal veri, “gibi” varsa benzetme ara.",
    { passage: "Ağaçlar, kökleriyle toprağı tutarak erozyonu önler. Bir hektarlık orman, yılda yaklaşık 50 ton toprağın sel sularıyla taşınmasını engeller. Ağaçlarla kaplı bir yamaçta toprak yerinde kalırken bitki örtüsü olmayan bir yamaç, kökleri olmayan bir duvar gibidir; ilk sağanakta yıkılıp gider." });
  q("trk-8-paragraf", 3, "Ayşe, Burak, Cem ve Deniz adlı dört öğrencinin her biri kitap, dergi, gazete ve romandan farklı birini okumaktadır.\n• Ayşe gazete ya da roman okumuyor.\n• Burak dergi okuyor.\n• Cem roman okumuyor.\nBuna göre Deniz ne okumaktadır?",
    ["Roman", "Kitap", "Dergi", "Gazete"], "A",
    ["Kesin bilgiden başlayalım: Burak dergi okuyor.", "Ayşe gazete ve roman okumuyor, dergi de Burak'ın; o hâlde Ayşe kitap okuyor.", "Cem roman okumuyor; geriye gazete ve roman kaldığına göre Cem gazete okuyor.", "Geriye kalan roman da Deniz'in."],
    "Sözel mantıkta önce kesin bilgiyi yerleştir, sonra olumsuz bilgilerle seçenekleri ele.");

  q("trk-8-fiilimsiler", 2, "Aşağıdaki cümlelerin hangisinde sıfat-fiil (ortaç) vardır?",
    ["Okuduğum kitabı sana da vereceğim.", "Eve gelince seni arayacağım.", "Yüzmek bana çok iyi geliyor.", "Koşarak otobüse yetişti."], "A",
    ["Sıfat-fiiller -an, -ası, -mez, -ar, -dik, -ecek, -miş ekleriyle yapılır ve bir ismi niteler.", "“Okuduğum kitap” ifadesinde “okuduğum”, kitabı nitelediği için sıfat-fiildir.", "“Gelince” ve “koşarak” zarf-fiil, “yüzmek” ise isim-fiildir."],
    "Fiilimsinin hemen arkasından bir isim geliyorsa ve onu niteliyorsa sıfat-fiildir.");
  q("trk-8-fiilimsiler", 3, "“Bahçede oynayan çocuklar, akşam olunca eve dönmeyi unuttu.”\nBu cümlede hangi fiilimsi türleri vardır?",
    ["İsim-fiil, sıfat-fiil ve zarf-fiil", "Yalnızca sıfat-fiil", "Sıfat-fiil ve zarf-fiil", "İsim-fiil ve zarf-fiil"], "A",
    ["Cümledeki fiilimsileri tek tek bulalım.", "“Oynayan çocuklar”: çocukları nitelediği için sıfat-fiil.", "“Olunca”: zaman bildiren zarf-fiil.", "“Dönmeyi”: -me ekiyle yapılmış isim-fiil. Yani üç türün üçü de var."],
    "Fiilimsi sorularında bütün fiil kök ve gövdelerinin altını çiz; ekine bakarak türünü belirle.");

  q("trk-8-ogeler", 2, "“Dedem her sabah bahçedeki ağaçları sular.”\nBu cümlenin ögeleri sırasıyla aşağıdakilerin hangisinde doğru verilmiştir?",
    ["Özne – Zarf tümleci – Belirtili nesne – Yüklem", "Özne – Dolaylı tümleç – Belirtili nesne – Yüklem", "Özne – Zarf tümleci – Dolaylı tümleç – Yüklem", "Zarf tümleci – Özne – Belirtili nesne – Yüklem"], "A",
    ["Önce yüklemi bulalım: “sular”.", "“Sulayan kim?” sorusunun cevabı “Dedem”, yani özne.", "“Ne zaman sular?” sorusunun cevabı “her sabah”, yani zarf tümleci.", "“Neyi sular?” sorusunun cevabı “bahçedeki ağaçları”, yani belirtili nesne."],
    "Öge bulurken her zaman önce yüklemi bul, soruları yükleme sor.");
  q("trk-8-ogeler", 3, "Aşağıdaki cümlelerin hangisinde dolaylı tümleç yoktur?",
    ["Yarın sabah erkenden kalkacağız.", "Kardeşim okuldan yorgun döndü.", "Mektubu masanın üstüne bıraktım.", "Arkadaşına güzel bir hediye aldı."], "A",
    ["Dolaylı tümleç yükleme sorulan “nereye, nerede, nereden, kime, kimde, kimden” sorularının cevabıdır.", "“Okuldan”, “masanın üstüne” ve “arkadaşına” dolaylı tümleçtir.", "“Yarın sabah erkenden kalkacağız” cümlesinde yalnızca zaman ve durum bildiren zarf tümleçleri var; dolaylı tümleç yoktur."],
    "-e, -de, -den hâl eklerini taşıyan sözcükler genellikle dolaylı tümleçtir.");
  q("trk-8-ogeler", 2, "“Sınıfımızın en çalışkan öğrencisi, bu yıl da birinci oldu.”\nBu cümlenin öznesi aşağıdakilerden hangisidir?",
    ["Sınıfımızın en çalışkan öğrencisi", "Sınıfımızın", "En çalışkan", "Bu yıl"], "A",
    ["Yüklem: “birinci oldu”.", "“Birinci olan kim?” sorusunu soralım: “Sınıfımızın en çalışkan öğrencisi.”", "Söz grubu bölünmez; özne bu grubun tamamıdır. “Bu yıl” ise zaman bildiren zarf tümlecidir."],
    "Tamlamalar ve sıfatlarla genişlemiş söz grupları ögelere ayrılırken bölünmez.");

  q("trk-8-yazim-noktalama", 2, "Aşağıdaki cümlelerin hangisinde yazım yanlışı vardır?",
    ["Herşey planladığımız gibi gidiyor.", "Bu kitabı da mutlaka okumalısın.", "Toplantı saat 14.30'da başlayacak.", "Türkiye'nin başkenti Ankara'dır."], "A",
    ["Her cümledeki sözcüklerin yazımını kontrol edelim.", "“Her şey” ayrı yazılır; “herşey” biçimi yanlıştır.", "“da” bağlacı ayrı, saat 14.30'da ve özel adlara gelen ekler kesme işaretiyle doğru yazılmıştır."],
    "“Her şey, hiçbir, birkaç, birçok” sözcüklerinin yazımını ezberle: her şey ayrı, hiçbir bitişik.");
  q("trk-8-yazim-noktalama", 3, "“Ah ( ) Keşke ben de sizinle gelebilseydim ( )”\nBu cümlede ayraçla belirtilen yerlere sırasıyla hangi noktalama işaretleri getirilmelidir?",
    ["(!) (.)", "(,) (?)", "(?) (.)", "(:) (?)"], "A",
    ["“Ah” bir ünlemdir; ünlemlerden sonra ünlem işareti konur.", "Ardından gelen “Keşke” büyük harfle başladığı için yeni bir cümle başlıyor.", "“Keşke ben de sizinle gelebilseydim” bir dilek cümlesidir; soru değildir, sonuna nokta konur."],
    "Soru işareti yalnızca soru anlamı taşıyan cümlelere konur; dilek ve istek cümleleri nokta ile biter.");

  q("trk-8-soz-sanatlari", 2, "Aşağıdaki cümlelerin hangisinde kişileştirme yapılmıştır?",
    ["Rüzgâr, pencerenin camına küsmüş gibi vurup duruyordu.", "Gözleri yıldız gibi parlıyordu.", "Bu çanta bir ton ağırlığında!", "Sabah erkenden yola çıktık."], "A",
    ["Kişileştirme, insana ait bir özelliğin insan dışı varlıklara verilmesidir.", "Küsmek insana ait bir duygudur; rüzgâra verilmiştir. Bu kişileştirmedir.", "Gözlerin yıldıza benzetilmesi benzetme, çantanın bir ton olması abartmadır; son cümlede söz sanatı yoktur."],
    "İnsan dışı bir varlık duygu, düşünce ya da insan davranışı gösteriyorsa kişileştirme vardır.");
  q("trk-8-soz-sanatlari", 3, "“Ay, utangaç bir kız gibi bulutların arkasına saklandı.”\nBu cümlede hangi söz sanatları kullanılmıştır?",
    ["Benzetme ve kişileştirme", "Yalnızca abartma", "Konuşturma ve abartma", "Yalnızca konuşturma"], "A",
    ["“Gibi” sözcüğü Ay ile utangaç bir kız arasında benzetme kurduğunu gösteriyor.", "Utanmak ve saklanmak insana ait davranışlardır; Ay'a verildiği için kişileştirme de var.", "Ay konuşmadığı için konuşturma, ölçüsüz bir büyütme olmadığı için abartma yoktur."],
    "Bir cümlede birden fazla söz sanatı olabilir; her birini ayrı ayrı kontrol et.");

  // ===================== İNKILAP TARİHİ =====================
  q("ink-8-kahraman", 2, "Bu bilgilere göre Selanik'in Mustafa Kemal'in fikir hayatına etkisi aşağıdakilerden hangisidir?",
    ["Farklı düşüncelerle erken yaşta tanışmasını sağlamıştır.", "Yalnızca askerî konularla ilgilenmesine yol açmıştır.", "Yabancı dil öğrenmesini engellemiştir.", "Ticaretle uğraşmasına neden olmuştur."], "A",
    ["Metindeki anahtar ifadelere bakalım: matbaalar, gazeteler, farklı milletler ve kente ulaşan yeni fikirler.", "Bu ortamda büyüyen bir genç, milliyetçilik, özgürlük ve eşitlik gibi düşüncelerle erken tanışır.", "Metinde yalnızca askerlikle ilgilenme, dil öğrenememe ya da ticaret yapma gibi bir bilgi yoktur."],
    "Metin verilen tarih sorularında cevabı metne dayandır; bildiğin ama metinde olmayan bilgiyi seçme.",
    { passage: "Selanik; ticaret limanı, matbaaları, gazeteleri ve farklı milletlerden insanlarıyla Osmanlı Devleti'nin Avrupa'ya açılan kapılarından biriydi. Fransız İhtilali ile yayılan milliyetçilik, özgürlük ve eşitlik fikirleri kente hızla ulaşıyordu." });
  q("ink-8-kahraman", 3, "Mustafa Kemal'in öğrenim ve askerlik hayatıyla ilgili aşağıdaki bilgilerden hangisi yanlıştır?",
    ["Harp Akademisinden mezun olunca ilk görev yeri Trablusgarp olmuştur.", "Matematik öğretmeni ona “Kemal” adını vermiştir.", "Manastır Askerî İdadisinde edebiyata ve hitabete ilgi duymuştur.", "Harp Akademisini kurmay yüzbaşı olarak bitirmiştir."], "A",
    ["Soru kökü olumsuz: yanlış bilgiyi arıyoruz.", "Selanik Askerî Rüştiyesinde matematik öğretmeni ona “Kemal” adını vermiştir; Manastır'da edebiyata ilgi duymuş, Harp Akademisini kurmay yüzbaşı olarak bitirmiştir.", "Mezuniyetten sonraki ilk görev yeri Şam'daki 5. Ordu'dur; Trablusgarp sonraki yıllardadır. Bu yüzden yanlış olan bilgi budur."],
    "Mustafa Kemal'in öğrenim sırasını bil: Selanik → Manastır → İstanbul Harbiye → Harp Akademisi → Şam.");
  q("ink-8-kahraman", 3, "Bu durum Osmanlı Devleti'nin hangi sorununu göstermektedir?",
    ["Donanmasının zayıf olduğunu ve bölgeyle bağlantısının koptuğunu", "Ekonomisinin çok güçlü olduğunu", "Avrupa devletleriyle ittifak kurduğunu", "Bölgedeki halkın savaşa katılmadığını"], "A",
    ["Metne göre Osmanlı, bölgeye denizden de karadan da asker gönderemiyor.", "Denizde İtalyan donanmasının üstün olması Osmanlı donanmasının zayıflığını gösterir; Mısır'ın İngiliz denetiminde olması da kara bağlantısını koparır.", "Subaylar yerli halkı örgütlediğine göre halk savaşa katılmıştır; ekonomik güç ya da ittifaktan söz edilmiyor."],
    "Sonuçtan sebebe git: “asker gönderilemedi” bilgisi hangi zayıflığı gösteriyor?",
    { passage: "1911'de İtalya Trablusgarp'a saldırdığında Osmanlı Devleti bölgeye düzenli ordu gönderemedi. Mısır İngiltere'nin denetiminde olduğu için kara yolu kapalıydı, denizde ise İtalyan donanması üstündü. Bunun üzerine Mustafa Kemal'in de aralarında bulunduğu gönüllü subaylar bölgeye gizlice geçerek yerli halkı örgütledi." });

  q("ink-8-milli-uyanis", 3, "Bu madde ile ilgili aşağıdakilerden hangisi söylenebilir?",
    ["Belirsiz ifadesi nedeniyle işgallere geniş bir dayanak sağlamıştır.", "Osmanlı ordusunun güçlenmesini sağlamıştır.", "Yalnızca İstanbul'un işgaline izin vermiştir.", "İtilaf Devletleri'ni işgal yapmaktan caydırmıştır."], "A",
    ["Maddedeki “herhangi bir stratejik yer” ve “güvenliklerini tehdit eden bir durum” ifadeleri çok geniş ve belirsizdir.", "Tehdidin ne olduğuna İtilaf Devletleri karar verdiği için istedikleri yeri işgal edebilmişlerdir.", "Madde ordunun güçlenmesini değil, ülkenin savunmasız kalmasını sağlamış; yalnızca İstanbul'la da sınırlı değildir."],
    "Mondros'un 7. ve 24. maddeleri “işgallerin kapısını açan” maddeler olarak çok sorulur.",
    { passage: "Mondros Ateşkes Antlaşması'nın 7. maddesine göre İtilaf Devletleri, güvenliklerini tehdit eden bir durum ortaya çıkarsa herhangi bir stratejik yeri işgal edebilecekti." });
  q("ink-8-milli-uyanis", 2, "Aşağıdakilerden hangisi millî varlığa düşman (zararlı) cemiyetlerden biridir?",
    ["Mavri Mira Cemiyeti", "Kilikyalılar Cemiyeti", "Trakya Paşaeli Cemiyeti", "Millî Kongre Cemiyeti"], "A",
    ["Cemiyetleri iki gruba ayıralım: Türklerin kurduğu millî (yararlı) cemiyetler ve azınlıkların ya da işbirlikçilerin kurduğu zararlı cemiyetler.", "Kilikyalılar, Trakya Paşaeli ve Millî Kongre cemiyetleri vatanı savunmak için kurulmuştur.", "Mavri Mira, Rumların Bizans'ı yeniden kurma amacıyla oluşturduğu bir cemiyettir; bu yüzden zararlıdır."],
    "Zararlı cemiyetleri grupla: azınlıkların kurdukları (Mavri Mira, Pontus, Etnik-i Eterya, Taşnak) ve manda yanlıları.");
  q("ink-8-milli-uyanis", 3, "Bu bilgilere göre İzmir'in işgalinin sonuçlarından biri aşağıdakilerden hangisidir?",
    ["Kuvâ-yı Millîye birliklerinin ortaya çıkması", "Mondros Ateşkes Antlaşması'nın imzalanması", "Saltanatın kaldırılması", "Lozan Barış Antlaşması'nın imzalanması"], "A",
    ["Metne göre işgalden sonra halk kendi imkânlarıyla silahlı direniş birlikleri oluşturmuştur.", "Halkın kurduğu bu silahlı birliklere Kuvâ-yı Millîye denir.", "Mondros işgalden önce imzalanmıştır; saltanatın kaldırılması ve Lozan ise çok sonraki olaylardır."],
    "Sonuç sorularında kronolojiyi kontrol et: olaydan önce yaşanan bir gelişme onun sonucu olamaz.",
    { passage: "15 Mayıs 1919'da İzmir'in Yunanlar tarafından işgali Anadolu'da büyük bir tepkiye yol açtı. Pek çok şehirde mitingler düzenlendi; Batı Anadolu'da halk kendi imkânlarıyla silahlı direniş birlikleri oluşturdu." });

  q("ink-8-kongreler", 3, "Amasya Genelgesi'ndeki “Milletin istiklalini yine milletin azim ve kararı kurtaracaktır.” kararıyla aşağıdakilerden hangisi vurgulanmıştır?",
    ["Kurtuluşun millî egemenliğe ve halkın gücüne dayanacağı", "Kurtuluş için büyük devletlerden yardım isteneceği", "İstanbul Hükûmeti'nin kararlarına uyulacağı", "Padişahın yetkilerinin artırılacağı"], "A",
    ["Karardaki anahtar sözcük “millet”tir: bağımsızlığı kurtaracak olan yine millettir.", "Bu, kurtuluşun halkın iradesine, yani millî egemenliğe dayanacağını gösterir.", "Büyük devletlerden yardım istemek manda anlayışıdır; bu kararla reddedilmiştir. Padişah ve İstanbul Hükûmeti'ne bağlılık da vurgulanmamıştır."],
    "Amasya Genelgesi'nin 1. maddesi “Vatanın bütünlüğü, milletin bağımsızlığı tehlikededir.”; 3. maddesi millî egemenliği ilk kez vurgular.");
  q("ink-8-kongreler", 3, "Aşağıdakilerden hangisi ilk kez Sivas Kongresi'nde alınan kararlardandır?",
    ["Bütün millî cemiyetlerin tek çatı altında birleştirilmesi", "Manda ve himayenin reddedilmesi", "Kongrenin bölgesel olarak toplanması", "Mustafa Kemal'in askerlikten istifa etmesi"], "A",
    ["Erzurum Kongresi bölgesel, Sivas Kongresi ulusal bir kongredir.", "Manda ve himaye ilk kez Erzurum'da reddedilmiş, Sivas'ta tekrar edilmiştir. Mustafa Kemal ise Erzurum Kongresi'nden önce askerlikten istifa etmiştir.", "Bölgesel cemiyetlerin “Anadolu ve Rumeli Müdafaa-i Hukuk Cemiyeti” adıyla birleştirilmesi Sivas'a özgüdür."],
    "Erzurum ile Sivas'ı karıştırma: Sivas'ın “ilk”leri cemiyetlerin birleşmesi ve İrade-i Milliye gazetesidir.");

  q("ink-8-istiklal", 3, "Doğu Cephesi'nde imzalanan Gümrü Antlaşması'nın önemi aşağıdakilerden hangisidir?",
    ["TBMM'nin uluslararası alanda imzaladığı ilk antlaşma olması", "Yunanistan ile imzalanmış olması", "Saltanatın kaldırılmasını sağlaması", "Kapitülasyonları tamamen kaldırması"], "A",
    ["Gümrü Antlaşması 1920'de Ermenistan ile imzalanmıştır.", "TBMM bu antlaşmayla ilk kez uluslararası alanda bir devletle antlaşma imzalamış, ilk askerî ve siyasi başarısını kazanmıştır.", "Yunanistan ile değil Ermenistan ile imzalanmıştır; saltanatın ve kapitülasyonların kaldırılmasıyla ilgisi yoktur."],
    "“İlk”leri bil: ilk askerî ve siyasi başarı Gümrü, düzenli ordunun ilk zaferi I. İnönü.");
  q("ink-8-istiklal", 3, "Mustafa Kemal'in Sakarya Meydan Muharebesi sırasında söylediği “Hatt-ı müdafaa yoktur, sath-ı müdafaa vardır. O sath bütün vatandır.” sözüyle anlatmak istediği aşağıdakilerden hangisidir?",
    ["Savunmanın bir çizgiye değil, bütün vatan toprağına dayandığı", "Ordunun hiçbir koşulda geri çekilmemesi gerektiği", "Savaşın yalnızca bir şehirde yapılacağı", "Saldırının denizden yapılacağı"], "A",
    ["“Hat” bir çizgi, “sath” ise bir yüzey, yani alan demektir.", "Mustafa Kemal savunmanın tek bir çizgide değil, vatanın her karışında yapılacağını söylüyor.", "Bu emir, birliklerin gerekirse geri çekilip ilk uygun yerde yeniden savunma yapmasına izin verir; yani “asla geri çekilmeme” anlamına gelmez."],
    "Ünlü sözlerde anahtar kavramın anlamını çöz: hat = çizgi, sath = yüzey.");

  // ===================== DİN KÜLTÜRÜ =====================
  q("din-8-kader", 2, "“Su, deniz seviyesinde 100 °C'de kaynar.” ifadesi Allah'ın evrene koyduğu yasalardan hangisine örnektir?",
    ["Fiziksel yasa", "Biyolojik yasa", "Toplumsal yasa", "Ahlaki yasa"], "A",
    ["Evrendeki yasaları dört grupta inceleriz: fiziksel, biyolojik, toplumsal ve ahlaki.", "Suyun kaynaması maddenin hâl değişimidir; bu doğadaki maddeyle ilgili bir yasadır.", "Canlıların doğup büyümesi biyolojik, toplumların yükselip çökmesi toplumsal, iyiliğin iyilik getirmesi ahlaki yasadır."],
    "Cansız madde ve doğa olayları fiziksel, canlıların yaşamı biyolojik yasadır.");
  q("din-8-kader", 3, "Bir öğrenci sınava düzenli çalışıyor, elinden gelen her şeyi yaptıktan sonra sonucu Allah'a bırakıyor.\nBu öğrencinin davranışı aşağıdaki kavramlardan hangisiyle açıklanır?",
    ["Tevekkül", "Kaza", "Ecel", "Rızık"], "A",
    ["Öğrenci önce çalışıyor, yani üzerine düşeni yapıyor.", "Ardından sonucu Allah'a bırakıyor. Gerekli çabayı gösterdikten sonra Allah'a güvenip dayanmaya tevekkül denir.", "Kaza, takdir edilenin gerçekleşmesi; ecel, ömrün sona ereceği zaman; rızık ise Allah'ın verdiği nimetlerdir."],
    "Tevekkül, çalışmadan beklemek değildir: önce çaba, sonra Allah'a güven.");
  q("din-8-kader", 3, "Kader inancıyla ilgili aşağıdaki yargılardan hangisi yanlıştır?",
    ["Kader, insanın çalışmasını gereksiz kılar.", "İnsan, kendi seçimlerinden sorumludur.", "Allah, insana akıl ve irade vermiştir.", "Evrendeki düzen belli yasalara bağlıdır."], "A",
    ["Soru kökü olumsuz: yanlış yargıyı arıyoruz.", "İnsan akıl ve iradesiyle seçim yaptığı için seçimlerinden sorumludur; evrende de belli yasalar vardır.", "Kader inancı insanı tembelliğe değil, çalışmaya yöneltir. “Kader çalışmayı gereksiz kılar” yargısı yanlıştır."],
    "Kader sorularında “her şey baştan belli, çabaya gerek yok” anlamı veren seçenek genellikle yanlıştır.");
  q("din-8-kader", 2, "“Şüphesiz biz her şeyi bir ölçüye göre yarattık.” (Kamer suresi, 49. ayet)\nBu ayette vurgulanan kavram aşağıdakilerden hangisidir?",
    ["Kader", "Zekât", "Sadaka", "Hac"], "A",
    ["Ayetteki anahtar ifade “bir ölçüye göre” yaratılmaktır.", "Allah'ın her şeyi bir plan, ölçü ve düzen içinde takdir etmesine kader denir.", "Zekât, sadaka ve hac ibadetlerle ilgilidir; ayette bunlardan söz edilmez."],
    "Ayet ve hadis sorularında metindeki anahtar sözcüğü bul ve kavramla eşleştir.");

  q("din-8-zekat", 2, "Zekât ile ilgili aşağıdaki bilgilerden hangisi yanlıştır?",
    ["Zekât yalnızca Ramazan ayında verilebilir.", "Zengin olan Müslümanlara farzdır.", "Para ve ticaret mallarında kırkta bir oranında verilir.", "Zekât verilecek kişiler Kur'an-ı Kerim'de belirtilmiştir."], "A",
    ["Soru kökü olumsuz: yanlış bilgiyi arıyoruz.", "Zekât zengin Müslümanlara farzdır, paradan kırkta bir verilir ve kimlere verileceği Tevbe suresinde bildirilmiştir.", "Zekât yılın herhangi bir zamanında verilebilir; Ramazan'da verilmesi zorunlu değildir."],
    "Zekât ile fitreyi karıştırma: fitre Ramazan'a bağlıdır, zekât değildir.");
  q("din-8-zekat", 3, "Ramazan Bayramı'ndan önce verilmesi gereken ve vacip olan sadaka aşağıdakilerden hangisidir?",
    ["Fitre (sadaka-i fıtır)", "Kurban", "Zekât", "Öşür"], "A",
    ["İpucu: Ramazan Bayramı'na bağlı ve vacip.", "Ramazan Bayramı'ndan önce verilen bu sadakaya fitre ya da sadaka-i fıtır denir.", "Kurban Kurban Bayramı'nda kesilir; zekât farzdır ve belli bir aya bağlı değildir; öşür toprak ürünlerinin zekâtıdır."],
    "Hüküm sözcüklerine dikkat: zekât farz, fitre ve kurban vaciptir.");
  q("din-8-zekat", 3, "Bu metinde zekâtın hangi yönü vurgulanmaktadır?",
    ["Toplumsal dayanışmayı ve kardeşliği güçlendirmesi", "Kişinin malını azaltıp onu fakirleştirmesi", "Yalnızca verenin kişisel ihtiyaçlarını karşılaması", "Zenginler arasındaki rekabeti artırması"], "A",
    ["Metindeki anahtar ifade “zengin ile yoksul arasında bir köprü”dür.", "Köprü iki tarafı birbirine bağlar; zekât da toplumun kesimlerini birbirine yaklaştırır, dayanışmayı artırır.", "Zekât malı bereketlendirir, fakirleştirmez; amacı rekabet değil yardımlaşmadır."],
    "Din sorularında olumsuz ve ölçüsüz yargı içeren seçenekleri hemen ele.",
    { passage: "Zekât, zengin ile yoksul arasında kurulan bir köprüye benzer. Varlıklı kişi malının bir kısmını ihtiyaç sahibine verir; yoksul kişi de toplumda yalnız olmadığını hisseder. Böylece kıskançlık ve kin yerine sevgi ve güven büyür." });

  q("din-8-din-ve-hayat", 3, "Dinimizin korunmasını istediği temel değerler can, akıl, nesil, mal ve dindir.\n“Trafik kurallarına uymak ve emniyet kemeri takmak” davranışı bu değerlerden en çok hangisinin korunmasıyla ilgilidir?",
    ["Can", "Mal", "Nesil", "Din"], "A",
    ["Davranışın amacını düşünelim: trafik kuralları ve emniyet kemeri kazalarda hayatımızı korur.", "Hayatın korunması “canın korunması” değeridir.", "Mal, eşyaları; nesil, aileyi ve gelecek kuşakları; din ise inanç özgürlüğünü korumakla ilgilidir."],
    "Davranışın doğrudan sonucunu düşün: neyi korumak için yapılıyor?");
  q("din-8-din-ve-hayat", 3, "Hz. Peygamber, “Sizin en hayırlınız, ailesine karşı en hayırlı olanınızdır.” buyurmuştur.\nBu hadise göre aile içinde öncelikle hangi tutum benimsenmelidir?",
    ["Aile bireylerine iyi davranmak ve onları gözetmek", "Yalnızca kendi ihtiyaçlarını düşünmek", "Aile büyüklerinden uzak durmak", "Komşularla bütün ilişkiyi kesmek"], "A",
    ["Hadiste insanların en hayırlısı, ailesine karşı en hayırlı olan kişi olarak tanıtılıyor.", "Buna göre aile bireylerine iyi davranmak, onları korumak ve gözetmek önemlidir.", "Bencillik, aile büyüklerinden uzaklaşma ve komşularla ilişkiyi kesme hadisin mesajına aykırıdır."],
    "Hadis sorularında mesajı tek cümlede özetle, sonra o cümleyle örtüşen seçeneği bul.");
  q("din-8-din-ve-hayat", 3, "Bu örnekler dinin hangi işlevini göstermektedir?",
    ["Toplumsal birlik ve dayanışmayı güçlendirmesi", "Bireyleri toplumdan uzaklaştırması", "Yalnızca ekonomik kazanç sağlaması", "Toplumdaki kuralları ortadan kaldırması"], "A",
    ["Metindeki örneklerin ortak noktası insanların birbirine yakınlaşmasıdır.", "İftar paylaşmak, bayramda büyükleri ziyaret etmek ve hastayı yoklamak toplumsal bağları güçlendirir.", "Bu davranışlar insanları toplumdan uzaklaştırmaz; amaçları da ekonomik kazanç değildir."],
    "Örnek verilen sorularda örneklerin ortak paydasını bul.",
    { passage: "Ramazan'da komşulara iftar yemeği götürmek, bayramlarda büyükleri ziyaret etmek, hasta olan komşuyu yoklamak toplumumuzda yaygın olan güzel geleneklerdir." });

  // ===================== İNGİLİZCE =====================
  q("ing-8-friendship", 2, "Tom: Would you like to come to my birthday party on Saturday?\nJack: ---- I have to visit my grandparents.",
    ["I'd love to, but I can't.", "Sure, I'll be there.", "Yes, of course. Thanks.", "That sounds great. See you!"], "A",
    ["Boşluktan sonraki cümleye bakalım: “I have to visit my grandparents.” Jack'in büyükannesine ve büyükbabasına gitmesi gerekiyor.", "Bu, Jack'in davete gelemeyeceğini gösterir; kibarca reddetmeliyiz.", "“I'd love to, but I can't.” kibar bir reddetmedir; diğer seçeneklerin hepsi daveti kabul eder."],
    "Diyalogda boşluktan sonraki cümle, cevabın kabul mü ret mi olduğunu söyler.");
  q("ing-8-friendship", 3, "According to the text, which of the following is TRUE about Elif?",
    ["She can keep secrets.", "She often breaks her promises.", "She is a selfish person.", "She lives in another city."], "A",
    ["Metinde Elif için “reliable” yani güvenilir deniyor.", "“She always keeps my secrets” ifadesi onun sır tutabildiğini gösterir.", "Metinde sözünü hiç bozmadığı ve cömert olduğu yazıyor; başka şehirde yaşadığına dair bir bilgi yok."],
    "“TRUE” sorularında her seçeneği metinde bir cümleyle eşleştir.",
    { passage: "My best friend is Elif. We have been friends since primary school. She is very reliable because she always keeps my secrets and never breaks her promises. She is also generous; she shares everything with her friends. We don't always agree, but we never stay angry for a long time." });
  q("ing-8-teen-life", 2, "Ali: How often do you go to the cinema?\nCan: ----",
    ["Once a month.", "With my brother.", "At the shopping mall.", "Because I love films."], "A",
    ["Soru “How often?” ile başlıyor; bu “ne sıklıkla?” demektir.", "Sıklık bildiren cevap “Once a month.” yani ayda bir kezdir.", "“With my brother” kiminle, “At the shopping mall” nerede, “Because…” neden sorusunun cevabıdır."],
    "Soru sözcüğünü (how often, where, who, why) bul; cevap ona göre seçilir.");
  q("ing-8-teen-life", 3, "A class survey: “What do you do in your free time?”\nPlaying video games: 12 students\nDoing sports: 9 students\nReading books: 5 students\nWatching series: 4 students\nAccording to the survey, which of the following is TRUE?",
    ["Most students prefer playing video games.", "Reading books is the least popular activity.", "Doing sports is more popular than playing video games.", "More students watch series than read books."], "A",
    ["Sayıları sıralayalım: oyun 12, spor 9, kitap 5, dizi 4.", "En fazla öğrenci video oyunu oynuyor; “Most students prefer playing video games” doğru.", "En az tercih edilen dizi izlemek, kitap değil; spor 9, oyun 12'den az; dizi izleyen 4 kişi, kitap okuyan 5 kişiden az."],
    "Tablo sorularında önce sayıları büyükten küçüğe sırala, sonra seçenekleri kontrol et.");
  q("ing-8-kitchen", 2, "First, chop the onions. ----, fry them in olive oil. Finally, add the tomatoes.",
    ["Then", "First", "Because", "But"], "A",
    ["Tarif sırayla anlatılıyor: First (önce), boşluk, Finally (en sonunda).", "Ortadaki adım için sıralama bildiren “Then” (sonra) gerekir.", "“First” zaten kullanılmış; “Because” sebep, “But” zıtlık bildirir."],
    "Tarif sorularında sıra sözcüklerini bil: first, then, next, after that, finally.");
  q("ing-8-kitchen", 3, "According to the recipe, which of the following is NOT one of the steps?",
    ["Boiling the milk before adding it", "Whisking the eggs with sugar", "Adding flour to the mixture", "Baking the cake for 35 minutes"], "A",
    ["Soru “NOT” diyor: tarifte olmayan adımı arıyoruz.", "Tarifte yumurta ve şeker çırpılıyor, un ekleniyor ve kek 35 dakika pişiriliyor.", "Sütün kaynatılmasından hiç söz edilmiyor; süt doğrudan karışıma ekleniyor."],
    "Büyük harfle yazılmış NOT sözcüğünü gördüğünde metinde geçmeyeni ara.",
    { passage: "To make a simple cake, first break three eggs into a bowl and add a cup of sugar. Then whisk them well. Next, add milk, oil and flour, and mix until it is smooth. After that, pour the mixture into a baking tray. Bake it at 180 degrees for 35 minutes." });
  q("ing-8-phone", 2, "Receptionist: Good morning, City Hospital. How can I help you?\nMrs. Smith: Hello. ----?\nReceptionist: Sorry, he is in a meeting now. Can I take a message?",
    ["Can I speak to Doctor Brown, please", "What time is it", "Where is the hospital", "How are you today"], "A",
    ["Görevlinin cevabı ipucu veriyor: “Sorry, he is in a meeting now.” Biri aranan kişinin müsait olmadığını söylüyor.", "Demek ki Mrs. Smith biriyle görüşmek istemiş: “Can I speak to Doctor Brown, please?”", "Saat, adres ya da hâl hatır sorusu “he is in a meeting” cevabıyla uyuşmaz."],
    "Telefon diyaloglarında karşı tarafın cevabından geriye doğru düşün.");
  q("ing-8-phone", 3, "Which of the following means “wait a moment, please” in a phone conversation?",
    ["Hold on, please.", "Hang up, please.", "Call me back later.", "The line is busy."], "A",
    ["Telefonda “bir saniye, hatta kal” demek için “Hold on” kullanılır.", "“Hang up” telefonu kapatmak, “Call me back later” beni sonra ara demektir.", "“The line is busy” ise hattın meşgul olduğunu bildirir."],
    "Telefon kalıplarını ezberle: hold on, hang up, call back, take a message, leave a message.");
  q("ing-8-internet", 2, "I usually ---- my e-mails in the morning and ---- videos in the evening.",
    ["check / watch", "download / write", "post / cook", "send / read"], "A",
    ["E-postalar için uygun fiil: check (kontrol etmek).", "Videolar için uygun fiil: watch (izlemek).", "Videolar yazılmaz, pişirilmez ya da okunmaz; bu yüzden diğer ikililer uymuyor."],
    "İki boşluklu sorularda önce emin olduğun boşluğu doldur, uymayan seçenekleri ele.");
  q("ing-8-internet", 3, "Which of the following is a SAFE behaviour on the internet?",
    ["Using strong passwords and not sharing them", "Sharing your home address with strangers", "Opening links from people you don't know", "Using the same simple password everywhere"], "A",
    ["Güvenli internet kullanımını düşünelim: kişisel bilgiler korunmalı.", "Güçlü şifre kullanmak ve şifreyi kimseyle paylaşmamak güvenli bir davranıştır.", "Adres paylaşmak, tanımadığın kişilerin bağlantılarını açmak ve her yerde aynı basit şifreyi kullanmak risklidir."],
    "Seçeneklerdeki anahtar sözcüklere bak: strangers, unknown, same password riskli davranışları gösterir.");

  // ===================== MATEMATİK =====================
  q("mat-8-carpanlar-katlar", 2, "60 ve 84 sayılarının EBOB'u ile EKOK'unun toplamı kaçtır?",
    ["432", "420", "444", "372"], "A",
    ["Sayıları asal çarpanlarına ayıralım: 60 = 2² · 3 · 5 ve 84 = 2² · 3 · 7.", "EBOB ortak çarpanların en küçük kuvvetleridir: 2² · 3 = 12.", "EKOK bütün çarpanların en büyük kuvvetleridir: 2² · 3 · 5 · 7 = 420.", "Toplam: 12 + 420 = 432."],
    "Kontrol için: iki sayının EBOB'u ile EKOK'unun çarpımı, sayıların çarpımına eşittir (12 · 420 = 60 · 84).");
  q("mat-8-carpanlar-katlar", 3, "Kenar uzunlukları 48 cm ve 72 cm olan dikdörtgen biçimindeki bir pano, hiç boşluk kalmadan ve hiç kesilmeden birbirine eş kare kartonlarla kaplanacaktır.\nBu iş için en az kaç kare karton gerekir?",
    ["6", "12", "24", "36"], "A",
    ["En az karton için karelerin olabildiğince büyük olması gerekir; karenin kenarı EBOB(48, 72) olmalı.", "48 = 2⁴ · 3 ve 72 = 2³ · 3² olduğundan EBOB = 2³ · 3 = 24 cm.", "Kısa kenara 48 ÷ 24 = 2, uzun kenara 72 ÷ 24 = 3 karton sığar.", "Toplam 2 · 3 = 6 karton gerekir."],
    "“En az parça, en büyük kare” sorularında EBOB; “birlikte, yeniden, aynı anda” sorularında EKOK kullanılır.");
  q("mat-8-carpanlar-katlar", 3, "Bir istasyondan A treni 12 dakikada bir, B treni 18 dakikada bir kalkmaktadır. İki tren saat 08.00'de birlikte kalkmıştır.\nİki tren 08.00'deki kalkış da dahil olmak üzere saat 12.00'ye kadar kaç kez birlikte kalkar?",
    ["7", "6", "8", "5"], "A",
    ["Trenler EKOK(12, 18) dakikada bir birlikte kalkar: 12 = 2² · 3, 18 = 2 · 3², EKOK = 2² · 3² = 36 dakika.", "08.00 ile 12.00 arası 240 dakikadır.", "Birlikte kalkış anları 0, 36, 72, 108, 144, 180 ve 216. dakikalardır; 252 ise 240'ı geçer.", "Toplam 7 kez birlikte kalkarlar."],
    "“Dahil” sözcüğüne dikkat: başlangıç anını da saymayı unutma.");
  q("mat-8-carpanlar-katlar", 3, "72 sayısının pozitif bölenlerinden kaç tanesi çift sayıdır?",
    ["9", "6", "8", "12"], "A",
    ["72'yi asal çarpanlarına ayıralım: 72 = 2³ · 3².", "Toplam bölen sayısı (3 + 1) · (2 + 1) = 12'dir.", "Tek bölenlerde 2 çarpanı bulunmaz: 1, 3 ve 9 olmak üzere 3 tanedir.", "Çift bölenler: 12 − 3 = 9."],
    "Çift bölen sayısı = toplam bölen sayısı − tek bölen sayısı.");

  q("mat-8-ustlu-ifadeler", 2, "(−2)^4 + (−2)^3 − 2^2 işleminin sonucu kaçtır?",
    ["4", "12", "−4", "20"], "A",
    ["Negatif sayının çift kuvveti pozitif, tek kuvveti negatiftir.", "(−2)⁴ = 16 ve (−2)³ = −8 olur.", "2² = 4 olduğundan işlem 16 + (−8) − 4 = 4 olur."],
    "Parantez varsa işaret de kuvvete dahildir; (−2)⁴ ile −2⁴ aynı değildir.");
  q("mat-8-ustlu-ifadeler", 3, "Işık bir saniyede yaklaşık 3 · 10^5 km yol alır. Güneş'ten çıkan ışık Dünya'ya yaklaşık 500 saniyede ulaşır.\nBuna göre Güneş ile Dünya arasındaki uzaklık yaklaşık kaç km'dir?",
    ["1,5 · 10^8", "1,5 · 10^7", "15 · 10^8", "1,5 · 10^10"], "A",
    ["Yol = hız · zaman: 3 · 10⁵ · 500.", "500 = 5 · 10² olduğundan 3 · 5 · 10⁵ · 10² = 15 · 10⁷ olur.", "Bilimsel gösterimde katsayı 1 ile 10 arasında olmalı: 15 · 10⁷ = 1,5 · 10⁸ km."],
    "Bilimsel gösterimde katsayı 1'e eşit ya da 1'den büyük, 10'dan küçük olmalıdır.");
  q("mat-8-ustlu-ifadeler", 3, "2^x · 4 = 8^3 olduğuna göre x kaçtır?",
    ["7", "5", "9", "6"], "A",
    ["Her şeyi 2'nin kuvveti olarak yazalım: 4 = 2² ve 8 = 2³.", "Sol taraf 2ˣ · 2² = 2^(x + 2), sağ taraf (2³)³ = 2⁹ olur.", "Tabanlar eşit olduğundan x + 2 = 9, yani x = 7."],
    "Üslü denklemlerde tabanları eşitle, sonra üsleri eşitle.");

  q("mat-8-karekoklu", 2, "√48 + √27 − √12 işleminin sonucu kaçtır?",
    ["5√3", "7√3", "3√3", "√63"], "A",
    ["Her kökü a√b biçimine getirelim: √48 = 4√3, √27 = 3√3, √12 = 2√3.", "Kök içleri aynı olduğu için katsayılarla işlem yapılır: 4 + 3 − 2 = 5.", "Sonuç 5√3 olur."],
    "Kareköklü ifadelerde toplama-çıkarma yalnızca kök içleri aynıysa yapılır.");
  q("mat-8-karekoklu", 3, "Alanı 200 m² olan kare biçimindeki bir bahçenin bir kenar uzunluğu hangi iki ardışık doğal sayı arasındadır?",
    ["14 ile 15", "13 ile 14", "15 ile 16", "19 ile 20"], "A",
    ["Karenin kenarı alanın kareköküdür: √200.", "200'e en yakın tam kareler 196 = 14² ve 225 = 15²'dir.", "196 < 200 < 225 olduğundan 14 < √200 < 15 olur."],
    "Bir kökün yerini bulmak için altındaki ve üstündeki tam kareleri yaz.");
  q("mat-8-karekoklu", 3, "√2 · √18 + √50 : √2 işleminin sonucu kaçtır?",
    ["11", "6", "8", "16"], "A",
    ["İşlem önceliği: önce çarpma ve bölme, sonra toplama.", "√2 · √18 = √36 = 6.", "√50 : √2 = √25 = 5.", "Toplam: 6 + 5 = 11."],
    "Çarpma ve bölmede kök içleri birleştirilebilir: √a · √b = √(a · b).");
  q("mat-8-karekoklu", 3, "Alanları 12 cm² ve 27 cm² olan iki kare, kenarları çakışacak ve alt kenarları aynı doğru üzerinde olacak biçimde yan yana konularak yeni bir şekil oluşturuluyor.\nOluşan şeklin çevresi kaç cm'dir?",
    ["16√3", "20√3", "10√3", "12√3"], "A",
    ["Karelerin kenarlarını bulalım: √12 = 2√3 cm ve √27 = 3√3 cm.", "İki karenin çevreleri toplamı 4 · 2√3 + 4 · 3√3 = 20√3 cm'dir.", "Yan yana konulunca küçük karenin bir kenarı kadar uzunluk iki şekilde birden içeride kalır: 2 · 2√3 = 4√3.", "Çevre: 20√3 − 4√3 = 16√3 cm."],
    "Şekiller birleşince çakışan kenarlar çevreden iki kez düşülür: her iki şekilden birer kez.");

  q("mat-8-veri-analizi", 2, "Bir kitapçıda bir hafta boyunca satılan kitap sayıları şöyledir:\nPazartesi 40, Salı 35, Çarşamba 50, Perşembe 45, Cuma 30\nBu günlerde satılan kitap sayılarının aritmetik ortalaması kaçtır?",
    ["40", "45", "38", "50"], "A",
    ["Aritmetik ortalama = verilerin toplamı ÷ veri sayısı.", "Toplam: 40 + 35 + 50 + 45 + 30 = 200.", "5 gün olduğundan ortalama 200 ÷ 5 = 40."],
    "Ortalamayı bulduktan sonra mantık kontrolü yap: sonuç en küçük ve en büyük değer arasında olmalı.");
  q("mat-8-veri-analizi", 3, "Bir öğrencinin girdiği beş denemedeki netleri sırasıyla şöyledir:\n1. deneme 52 · 2. deneme 58 · 3. deneme 55 · 4. deneme 63 · 5. deneme 67\nBu öğrencinin netinin en fazla arttığı ardışık iki deneme hangileridir?",
    ["1. ve 2. denemeler", "2. ve 3. denemeler", "3. ve 4. denemeler", "4. ve 5. denemeler"], "C",
    ["Ardışık denemeler arasındaki farkları hesaplayalım.", "1'den 2'ye 58 − 52 = 6 artış, 2'den 3'e 55 − 58 = 3 azalış.", "3'ten 4'e 63 − 55 = 8 artış, 4'ten 5'e 67 − 63 = 4 artış.", "En büyük artış 8 net ile 3. ve 4. denemeler arasındadır."],
    "Çizgi grafiklerinde en dik yükselen parça en büyük artışı gösterir; farkları tek tek hesapla.", { keepOrder: true });
  q("mat-8-veri-analizi", 3, "36 öğrencinin en sevdiği derslerin gösterildiği bir daire grafiğinde Matematik dilimi 120°, Fen dilimi 90°, Türkçe dilimi 60°'dir; kalan dilim İngilizceyi gösterir.\nİngilizceyi seçen öğrenci sayısı kaçtır?",
    ["9", "6", "12", "10"], "A",
    ["Daire grafiğinin tamamı 360°'dir. İngilizce dilimi: 360 − (120 + 90 + 60) = 90°.", "90°, dairenin 90 ÷ 360 = 1/4'üdür.", "Öğrencilerin 1/4'ü: 36 ÷ 4 = 9 öğrenci."],
    "Daire grafiğinde dilim açısı ÷ 360 = o grubun bütüne oranıdır.");

  q("mat-8-olasilik", 2, "İçinde 4 kırmızı, 6 mavi ve 5 yeşil top bulunan bir torbadan rastgele bir top çekiliyor.\nÇekilen topun mavi olma olasılığı kaçtır?",
    ["2/5", "1/3", "6/10", "1/6"], "A",
    ["Olasılık = istenen durum sayısı ÷ tüm durumların sayısı.", "Toplam top: 4 + 6 + 5 = 15; mavi top: 6.", "Olasılık 6/15 = 2/5 olur."],
    "Olasılığı bulduktan sonra kesri sadeleştirmeyi unutma.");
  q("mat-8-olasilik", 2, "Bir zar atıldığında üst yüze gelen sayının asal sayı olma olasılığı kaçtır?",
    ["1/2", "1/3", "2/3", "1/6"], "A",
    ["Zarda 1, 2, 3, 4, 5 ve 6 olmak üzere 6 sonuç vardır.", "Bunlardan asal olanlar 2, 3 ve 5'tir; 1 asal değildir.", "Olasılık 3/6 = 1/2."],
    "1 asal sayı değildir; en küçük asal sayı 2'dir.");
  q("mat-8-olasilik", 3, "Bir kutuda 3 kırmızı ve bir miktar mavi kalem vardır. Kutudan rastgele çekilen bir kalemin kırmızı olma olasılığı 1/4'tür.\nKutuya kaç mavi kalem eklenirse kırmızı kalem çekme olasılığı 1/6 olur?",
    ["6", "9", "3", "12"], "A",
    ["Kırmızı olma olasılığı 3/toplam = 1/4 olduğundan toplam kalem 12'dir; yani 9 mavi kalem var.", "Olasılığın 1/6 olması için 3/yeni toplam = 1/6, yani yeni toplam 18 olmalı.", "Eklenecek mavi kalem: 18 − 12 = 6."],
    "Olasılık verilen sorularda önce toplam sayıyı bul.");

  q("mat-8-cebirsel", 2, "(x + 3)² ifadesinin özdeşi aşağıdakilerden hangisidir?",
    ["x² + 6x + 9", "x² + 9", "x² + 3x + 9", "x² + 6x + 6"], "A",
    ["Tam kare özdeşliği: (a + b)² = a² + 2ab + b².", "a = x, b = 3 alalım: x² + 2 · x · 3 + 3².", "Sonuç x² + 6x + 9."],
    "(a + b)² ≠ a² + b²; ortadaki 2ab terimini unutma.");
  q("mat-8-cebirsel", 3, "Bir kenar uzunluğu (2x + 1) cm olan bir karenin alanı ile kenar uzunlukları (x − 1) cm ve (x + 4) cm olan bir dikdörtgenin alanı arasındaki fark kaç cm²dir?",
    ["3x² + x + 5", "3x² + 7x + 5", "3x² + x − 3", "5x² + 7x − 3"], "A",
    ["Karenin alanı: (2x + 1)² = 4x² + 4x + 1.", "Dikdörtgenin alanı: (x − 1)(x + 4) = x² + 4x − x − 4 = x² + 3x − 4.", "Fark: (4x² + 4x + 1) − (x² + 3x − 4) = 3x² + x + 5."],
    "Çıkarma yaparken ikinci ifadenin bütün terimlerinin işaretini değiştir.");
  q("mat-8-cebirsel", 3, "Alanı (x² − 16) cm² olan bir dikdörtgenin bir kenar uzunluğu (x − 4) cm'dir.\nBu dikdörtgenin çevresi kaç cm'dir?",
    ["4x", "2x", "4x + 8", "2x + 8"], "A",
    ["İki kare farkı özdeşliği: x² − 16 = (x − 4)(x + 4).", "Bir kenar (x − 4) olduğuna göre diğer kenar (x + 4) cm'dir.", "Çevre: 2 · [(x − 4) + (x + 4)] = 2 · 2x = 4x."],
    "a² − b² gördüğünde hemen (a − b)(a + b) çarpanlarına ayır.");

  // ===================== FEN BİLİMLERİ =====================
  q("fen-8-mevsimler", 2, "21 Haziran tarihinde Kuzey Yarım Küre'de aşağıdakilerden hangisi yaşanır?",
    ["Yılın en uzun gündüzü yaşanır.", "Gece ile gündüz süreleri eşit olur.", "Yılın en kısa gündüzü yaşanır.", "Güneş ışınları Oğlak Dönencesi'ne dik gelir."], "A",
    ["21 Haziran'da Güneş ışınları Yengeç Dönencesi'ne, yani Kuzey Yarım Küre'ye dik gelir.", "Bu tarihte Kuzey Yarım Küre'de yılın en uzun gündüzü, en kısa gecesi yaşanır.", "Gece-gündüz eşitliği 21 Mart ve 23 Eylül'de; Oğlak Dönencesi'ne dik geliş ise 21 Aralık'ta olur."],
    "Dört tarihi tablo hâlinde ezberle: 21 Mart, 21 Haziran, 23 Eylül, 21 Aralık.");
  q("fen-8-mevsimler", 3, "Mevsimlerin oluşmasının temel nedeni aşağıdakilerden hangisidir?",
    ["Dünya'nın eksen eğikliği ile Güneş etrafında dolanması", "Dünya'nın Güneş'e olan uzaklığının değişmesi", "Dünya'nın kendi ekseni etrafında dönmesi", "Ay'ın Dünya etrafında dolanması"], "A",
    ["Mevsimler, Güneş ışınlarının yıl içinde farklı açılarla gelmesinden oluşur.", "Bunun nedeni Dünya'nın eksen eğikliği ile Güneş etrafında dolanmasıdır.", "Uzaklık farkı mevsimlerin nedeni değildir; kendi ekseni etrafında dönme gece-gündüzü oluşturur; Ay'ın dolanması ise mevsimlerle ilgili değildir."],
    "Yaygın yanılgı: “Yazın Güneş'e daha yakınız.” Mevsimlerin nedeni uzaklık değil, eksen eğikliğidir.");
  q("fen-8-mevsimler", 3, "Türkiye'de bir okul bahçesine dik olarak dikilen bir çubuğun öğle vakti oluşan gölge boyu ile ilgili aşağıdakilerden hangisi doğrudur?",
    ["21 Haziran'da en kısa, 21 Aralık'ta en uzundur.", "21 Haziran'da en uzun, 21 Aralık'ta en kısadır.", "Yıl boyunca hiç değişmez.", "21 Mart'ta hiç gölge oluşmaz."], "A",
    ["Güneş ışınları ne kadar dik gelirse gölge o kadar kısa olur.", "Türkiye'de ışınlar en dik açıyla 21 Haziran'da, en eğik açıyla 21 Aralık'ta gelir.", "Bu yüzden gölge 21 Haziran'da en kısa, 21 Aralık'ta en uzundur. Türkiye dönenceler arasında olmadığı için öğle vakti hiçbir zaman gölgesiz kalmaz."],
    "Gelme açısı büyüdükçe gölge kısalır, birim yüzeye düşen enerji artar.");

  q("fen-8-iklim", 2, "Aşağıdakilerden hangisi iklim ile ilgili bir ifadedir?",
    ["Akdeniz kıyılarında yazlar sıcak ve kurak, kışlar ılık ve yağışlı geçer.", "Yarın Ankara'da kar yağışı bekleniyor.", "Bugün İzmir'de hava sıcaklığı 28 °C.", "Bu akşam rüzgâr kuvvetli esecek."], "A",
    ["Hava durumu kısa süreli, iklim ise uzun yıllar boyunca görülen ortalama koşullardır.", "“Yarın, bugün, bu akşam” sözcükleri kısa süreyi gösterir; bunlar hava durumudur.", "Akdeniz'de yazların her yıl sıcak ve kurak geçmesi uzun süreli bir özelliktir; bu iklimdir."],
    "Zaman ifadelerine bak: yarın, bugün → hava durumu; her yıl, genellikle → iklim.");
  q("fen-8-iklim", 3, "Alçak basınç alanları ile ilgili aşağıdakilerden hangisi doğrudur?",
    ["Hava yükselir, soğur; bulut ve yağış oluşma olasılığı artar.", "Hava alçalır, ısınır ve gökyüzü genellikle açık olur.", "Rüzgâr alçak basınç alanından yüksek basınç alanına doğru eser.", "Bu alanlarda hiçbir hava hareketi olmaz."], "A",
    ["Alçak basınç alanında ısınan hava hafifler ve yükselir.", "Yükselen hava soğur, içindeki su buharı yoğuşur; bulut ve yağış oluşur.", "Havanın alçalması ve açık gökyüzü yüksek basınç alanının özelliğidir. Rüzgâr da yüksek basınçtan alçak basınca doğru eser."],
    "Alçak basınç = yükselen hava = bulut ve yağış; yüksek basınç = alçalan hava = açık hava.");
  q("fen-8-iklim", 3, "Gündüz saatlerinde bir deniz kıyısında esen meltem rüzgârı ile ilgili aşağıdakilerden hangisi doğrudur?",
    ["Denizden karaya doğru eser.", "Karadan denize doğru eser.", "Kara üzerinde yüksek basınç oluşur.", "Deniz, karadan daha çabuk ısınır."], "A",
    ["Gündüz kara, denizden daha çabuk ısınır.", "Kara üzerinde ısınan hava yükselir ve alçak basınç oluşur; deniz üzerinde ise görece yüksek basınç vardır.", "Rüzgâr yüksek basınçtan alçak basınca, yani denizden karaya doğru eser. Gece ise tersi olur."],
    "Meltem sorularında önce hangi yüzeyin daha çabuk ısındığını bul: gündüz kara, gece deniz daha sıcaktır.");

  q("fen-8-dna", 2, "DNA ile ilgili aşağıdaki bilgilerden hangisi yanlıştır?",
    ["Yapısında riboz şekeri bulunur.", "Çift zincirli, sarmal bir yapıya sahiptir.", "Adenin her zaman timin ile eşleşir.", "Kalıtsal bilgiyi taşır."], "A",
    ["Soru kökü olumsuz: yanlış bilgiyi arıyoruz.", "DNA çift zincirli ve sarmaldır, adenin timinle eşleşir ve kalıtsal bilgiyi taşır.", "DNA'nın yapısındaki şeker riboz değil deoksiribozdur; yanlış olan bu bilgidir."],
    "DNA'nın adı da ipucudur: Deoksiribo Nükleik Asit, yani şekeri deoksiriboz.");
  q("fen-8-dna", 3, "Bir DNA molekülünün bir zincirindeki baz dizisi ATG CCA TGA şeklindedir.\nKarşı zincirdeki baz dizisi aşağıdakilerden hangisidir?",
    ["TAC GGT ACT", "ATG CCA TGA", "UAC GGU ACU", "TAG GGT ACT"], "A",
    ["DNA'da adenin timinle (A–T), guanin sitozinle (G–C) eşleşir.", "ATG → TAC, CCA → GGT, TGA → ACT.", "Karşı zincir TAC GGT ACT olur. DNA'da urasil (U) bulunmadığı için U içeren seçenek yanlıştır."],
    "Eşleşmeyi harf harf yap ve sonucu bir kez daha kontrol et; tek harf farkı olan çeldiriciler olabilir.");
  q("fen-8-dna", 3, "Toplam 200 nükleotitten oluşan çift zincirli bir DNA molekülünde 60 tane adenin bulunmaktadır.\nBu DNA molekülündeki sitozin sayısı kaçtır?",
    ["40", "60", "80", "140"], "A",
    ["Adenin timinle eşleştiği için timin sayısı da 60'tır; A + T = 120.", "Geriye 200 − 120 = 80 nükleotit kalır; bunlar guanin ve sitozindir.", "Guanin ile sitozin eşit sayıda olduğundan sitozin = 80 ÷ 2 = 40."],
    "A = T ve G = C eşitliklerini kullan: toplamdan A + T'yi çıkar, kalanı ikiye böl.");

  q("fen-8-kalitim", 2, "Aşağıdaki genotiplerden hangisi heterozigot (melez) bir bireye aittir?",
    ["Aa", "AA", "aa", "BB"], "A",
    ["Heterozigot (melez) bireyde bir özellik için iki farklı gen bulunur.", "“Aa” genotipinde biri baskın (A), biri çekinik (a) iki farklı gen vardır.", "AA, aa ve BB genotiplerinde iki gen de aynıdır; bunlar homozigottur (saf döl)."],
    "Harfler aynıysa homozigot (saf), farklıysa heterozigot (melez).");
  q("fen-8-kalitim", 3, "Bezelyelerde sarı tohum rengi (S), yeşil tohum rengine (s) baskındır. Heterozigot sarı tohumlu iki bezelye çaprazlanıyor.\nOluşacak bezelyelerin yeşil tohumlu olma olasılığı yüzde kaçtır?",
    ["%25", "%50", "%75", "%0"], "A",
    ["Heterozigot sarı bezelyelerin genotipi Ss'dir; çaprazlama Ss × Ss.", "Olası genotipler: SS, Ss, Ss ve ss.", "Yeşil tohum için iki çekinik gen (ss) gerekir; dört ihtimalden biri: 1/4 = %25."],
    "Çaprazlama sorularında Punnett karesini mutlaka çiz.");
  q("fen-8-kalitim", 3, "İnsanlarda kahverengi göz rengi (K), mavi göz rengine (k) baskındır. Mavi gözlü bir anne ile heterozigot kahverengi gözlü bir babanın çocukları olacaktır.\nBu ailenin bir çocuğunun mavi gözlü olma olasılığı kaçtır?",
    ["1/2", "1/4", "3/4", "0"], "A",
    ["Mavi gözlü anne çekinik özelliği taşıdığı için kk, heterozigot baba Kk'dir.", "Çaprazlama kk × Kk: olası genotipler Kk, Kk, kk, kk.", "Mavi göz için kk gerekir; dört ihtimalden ikisi: 2/4 = 1/2."],
    "Çekinik özelliği gösteren bireyin genotipi her zaman iki çekinik gendir.");

  q("fen-8-mutasyon", 2, "Aşağıdakilerden hangisi bir modifikasyon örneğidir?",
    ["Yazın güneş altında kalan bir kişinin teninin bronzlaşması", "Albinizm", "Orak hücreli anemi", "Down sendromu"], "A",
    ["Modifikasyon, çevre etkisiyle oluşan ve genleri değiştirmeyen kalıtsal olmayan değişimlerdir.", "Güneşte bronzlaşma çevre etkisiyle olur, genleri değiştirmez ve çocuklara aktarılmaz.", "Albinizm, orak hücreli anemi ve Down sendromu DNA'daki değişikliklerden kaynaklanır; bunlar mutasyondur."],
    "Kalıtsal mı değil mi diye sor: aktarılmıyorsa modifikasyon, genler değişiyorsa mutasyon.");
  q("fen-8-mutasyon", 3, "Aşağıdakilerden hangisi adaptasyona örnektir?",
    ["Kutup ayılarının kalın yağ tabakasına ve yoğun kürke sahip olması", "Bir kişinin spor yaparak kas kütlesini artırması", "Radyasyon nedeniyle bir hayvanda fazladan bacak oluşması", "Ortanca bitkisinin toprağın asitliğine göre farklı renkte çiçek açması"], "A",
    ["Adaptasyon, canlının yaşadığı ortama uyumunu sağlayan ve kalıtsal olan özelliklerdir.", "Kutup ayısının kalın yağ tabakası ve yoğun kürkü soğuğa karşı onu korur; bu kalıtsal bir uyumdur.", "Spor yaparak kas büyütmek ve ortancanın renk değiştirmesi modifikasyon, radyasyonla bacak oluşması mutasyondur."],
    "Adaptasyon = ortama uyum + kalıtsal. Bir kişinin yaşamı boyunca kazandığı özellikler adaptasyon değildir.");
  q("fen-8-mutasyon", 3, "Mutasyonlarla ilgili aşağıdakilerden hangisi doğrudur?",
    ["Üreme hücrelerinde oluşan mutasyonlar sonraki nesillere aktarılabilir.", "Mutasyonların tamamı canlıya zarar verir.", "Modifikasyonlar da mutasyonlar gibi sonraki nesle aktarılır.", "Mutasyonlar DNA'yı etkilemez."], "A",
    ["Mutasyon, DNA'da meydana gelen kalıcı değişikliklerdir.", "Üreme hücrelerinde oluşan mutasyonlar yavrulara aktarılabilir.", "Mutasyonlar zararlı, yararlı ya da etkisiz olabilir; modifikasyonlar ise kalıtsal değildir."],
    "“Tamamı, her zaman, hiçbir” gibi kesin ifadeler fen sorularında genellikle yanlış seçeneği gösterir.");

  q("fen-8-basinc", 2, "Dikdörtgenler prizması şeklindeki bir tuğla, yere farklı yüzeyleri üzerine konuluyor.\nTuğlanın yere uyguladığı basınç hangi durumda en büyüktür?",
    ["En küçük yüzeyi üzerine konulduğunda", "En büyük yüzeyi üzerine konulduğunda", "Orta büyüklükteki yüzeyi üzerine konulduğunda", "Yüzey alanı basıncı etkilemediği için her durumda eşittir"], "A",
    ["Katı basıncı = ağırlık ÷ yüzey alanı.", "Tuğlanın ağırlığı her durumda aynıdır; değişen yalnızca yere değen yüzey alanıdır.", "Yüzey alanı küçüldükçe basınç artar; en büyük basınç en küçük yüzey üzerinde oluşur."],
    "Ağırlık sabitse basınç ile yüzey alanı ters orantılıdır.", { keepOrder: true });
  q("fen-8-basinc", 3, "Bir kaptaki durgun sıvının kabın tabanına uyguladığı basınç aşağıdakilerden hangisine bağlı değildir?",
    ["Kabın taban alanı", "Sıvının derinliği", "Sıvının yoğunluğu", "Sıvının cinsi"], "A",
    ["Sıvı basıncı, sıvının derinliğine ve yoğunluğuna bağlıdır.", "Sıvının cinsi değişirse yoğunluğu da değişir; bu yüzden cinsi de basıncı etkiler.", "Kabın taban alanı ya da şekli değişse de aynı derinlikteki sıvı basıncı değişmez."],
    "Sıvı basıncında kabın şekli ve genişliği değil, yalnızca derinlik ve yoğunluk önemlidir.");
  q("fen-8-basinc", 3, "Ağzı dağın zirvesinde sıkıca kapatılan boş bir pet şişe, dağın eteğine indirildiğinde buruşmaktadır.\nBu durumun nedeni aşağıdakilerden hangisidir?",
    ["Dağın eteğinde açık hava basıncının şişenin içindeki basınçtan büyük olması", "Şişenin içindeki havanın zamanla dışarı kaçması", "Dağın eteğinde açık hava basıncının daha küçük olması", "Şişedeki havanın kütlesinin artması"], "A",
    ["Yükseklik arttıkça açık hava basıncı azalır; zirvede basınç düşüktür.", "Şişe zirvede kapatıldığı için içindeki hava basıncı düşük kalır.", "Dağın eteğinde dışarıdaki açık hava basıncı daha büyüktür; dıştaki büyük basınç şişeyi içeri doğru iter ve şişe buruşur."],
    "Yükseklik artınca açık hava basıncı azalır; kapalı kaplarda iç ve dış basıncı karşılaştır.");

  q("fen-8-periyodik", 2, "Periyodik sistemde aynı grupta bulunan elementlerin ortak özelliği aşağıdakilerden hangisidir?",
    ["Kimyasal özelliklerinin benzer olması", "Atom numaralarının aynı olması", "Hepsinin oda sıcaklığında gaz olması", "Kütlelerinin eşit olması"], "A",
    ["Periyodik sistemde dikey sütunlara grup denir.", "Aynı gruptaki elementlerin kimyasal özellikleri benzerdir.", "Her elementin atom numarası farklıdır; aynı gruptakiler aynı hâlde ya da aynı kütlede olmak zorunda değildir."],
    "Grup = dikey sütun = benzer kimyasal özellik; periyot = yatay satır.");
  q("fen-8-periyodik", 2, "Aşağıdaki olaylardan hangisi kimyasal değişimdir?",
    ["Demirin paslanması", "Buzun erimesi", "Kâğıdın yırtılması", "Şekerin suda çözünmesi"], "A",
    ["Kimyasal değişimde maddenin kimliği değişir, yeni bir madde oluşur.", "Demir paslandığında demir oksit adlı yeni bir madde oluşur; bu kimyasal değişimdir.", "Buzun erimesi, kâğıdın yırtılması ve şekerin çözünmesinde maddenin kimliği değişmez; bunlar fiziksel değişimdir."],
    "Yeni madde oluşuyor mu? Yanma, paslanma, çürüme, ekşime kimyasal; hâl değişimi, kırılma, çözünme fizikseldir.");
})(window.ROTA);
