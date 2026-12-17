/* Puhu Deneme 2 · LGS formatında özgün tam deneme (90 soru).
   Sözel: Türkçe 20, İnkılap 10, Din 10, İngilizce 10 · Sayısal: Matematik 20, Fen 20.
   Her sorunun adım adım çözümü ve sınav taktiği vardır. Tüm sorular özgündür; yayın öncesi öğretmen kontrolünden geçmelidir. */
(function (R) {
  var D = R.mock({ id: "pd2", title: "Puhu Deneme 2", desc: "90 özgün soru · 75 + 80 dakika · orta-zor" }), q = D.q;

  // ===================== TÜRKÇE =====================
  q("trk-8-sozcukte-anlam", 2, "“Göz” sözcüğü aşağıdaki cümlelerin hangisinde “dolap, çekmece gibi eşyalarda bölme” anlamında kullanılmıştır?",
    ["Havluları dolabın alt gözüne yerleştirdi.", "Gözleri yorgunluktan kızarmıştı.", "Annesinin gözü hep onun üstündeydi.", "Bu işe hiç gözü yoktu."], "A",
    ["İstenen anlam: eşyalardaki bölme.", "“Dolabın alt gözü” ifadesinde göz, dolabın bölmelerinden biridir.", "Kızaran göz organdır; “gözü üstünde olmak” gözetmek, “gözü olmak” istemek anlamındadır."],
    "Çok anlamlı sözcüklerde cümlede sözcüğün yerine istenen anlamı koyup dene.");
  q("trk-8-sozcukte-anlam", 2, "Aşağıdaki cümlelerin hangisinde zıt (karşıt) anlamlı sözcükler bir arada kullanılmıştır?",
    ["İyi günde de kötü günde de yanımda oldu.", "Güzel ve sevimli bir kedisi vardı.", "Yavaş yavaş yürüyerek eve vardık.", "Kitabı bir solukta okuyup bitirdi."], "A",
    ["Zıt anlamlı sözcükler birbirinin karşıtı olan anlamları taşır.", "“İyi” ile “kötü” birbirinin karşıtıdır.", "“Güzel” ile “sevimli” yakın anlamlıdır; “yavaş yavaş” ikilemedir; son cümlede zıt anlamlı sözcük yoktur."],
    "Zıt anlam ile olumsuzluğu karıştırma: “gelmek–gelmemek” zıt anlam değil, olumsuzluktur.");
  q("trk-8-sozcukte-anlam", 2, "Aşağıdaki cümlelerin hangisinde tırnak içindeki deyim “dikkatle dinlemek” anlamında kullanılmıştır?",
    ["Öğretmeninin öğütlerine “kulak verdi”.", "Bu haberi duyunca “kulaklarına inanamadı”.", "Söylediklerimi “kulak ardı etti”.", "Konuşmaların bir kısmı “kulağına çalındı”."], "A",
    ["Her deyimin anlamını düşünelim.", "“Kulak vermek” dikkatle dinlemek demektir.", "“Kulaklarına inanamamak” çok şaşırmak, “kulak ardı etmek” önemsememek, “kulağına çalınmak” bir şeyi tesadüfen duymaktır."],
    "Aynı sözcükle kurulan deyimler sıkça çeldirici olur; her birinin anlamını ayrı ayrı düşün.");

  q("trk-8-cumlede-anlam", 2, "Aşağıdaki cümlelerin hangisinde neden-sonuç ilişkisi vardır?",
    ["Hasta olduğu için okula gelemedi.", "Kitap almak için kitapçıya gitti.", "Hava güzel olursa pikniğe gideriz.", "Sınava girmek üzere erkenden çıktı."], "A",
    ["Neden-sonuçta bir olay, kendinden önceki bir sebebe bağlı olarak gerçekleşir.", "Okula gelememenin sebebi hasta olmaktır; bu neden-sonuçtur.", "Kitap almak ve sınava girmek amaç bildirir; “olursa” ise koşul bildirir."],
    "“-dığı için, -dığından” neden; “için, üzere, amacıyla” amaç; “-sa, -se” koşul bildirir.");
  q("trk-8-cumlede-anlam", 2, "Aşağıdakilerden hangisi tanım cümlesidir?",
    ["Kütüphane, kitapların düzenli biçimde saklandığı ve okunduğu yerdir.", "Kütüphaneler bir şehrin en sessiz yerleridir.", "Kütüphaneye gitmeyi çok severim.", "Okulumuzun kütüphanesi bu yaz yenilendi."], "A",
    ["Tanım cümlesi bir kavramın ne olduğunu, temel özellikleriyle açıklar.", "“Kütüphane … yerdir.” cümlesi kütüphanenin ne olduğunu anlatıyor; bu bir tanımdır.", "Diğerleri kütüphane hakkında bir yargı, bir duygu ya da bir haber bildiriyor; kavramın ne olduğunu açıklamıyor."],
    "Tanım cümlesinde “… nedir?” sorusunun cevabı vardır ve cümle genellikle “-dır/-dir” ile biter.");
  q("trk-8-cumlede-anlam", 3, "Aşağıdaki cümlelerin hangisinde açıkça söylenmeyen ama anlaşılan bir yargı (örtülü anlam) vardır?",
    ["Bu yıl da sınıf birincisi Zeynep oldu.", "Zeynep bu yıl sınıf birincisi oldu.", "Sınav sonuçları dün açıklandı.", "Okulumuzda yaklaşık beş yüz öğrenci var."], "A",
    ["Örtülü anlamda cümlede doğrudan söylenmeyen bir bilgi dolaylı olarak anlaşılır.", "“Bu yıl da” ifadesindeki “da”, Zeynep'in daha önce de birinci olduğunu sezdirir.", "Diğer cümleler yalnızca söylediğini anlatır; arkasında gizli bir bilgi yoktur."],
    "“da, bile, yine, artık, hâlâ” gibi sözcükler örtülü anlamın en sık ipuçlarıdır.");

  q("trk-8-paragraf", 3, "Bu metnin ana düşüncesi aşağıdakilerden hangisidir?",
    ["Başarı, sabırlı ve düzenli çalışmanın sonucudur.", "Müzik aleti çalmayı herkes kolayca öğrenir.", "Keman, öğrenilmesi en zor çalgıdır.", "Müzik eğitimine çok küçük yaşta başlanmalıdır."], "A",
    ["Metnin sonundaki yargıya bakalım: “Her gün yarım saat çalışmak, bir günde beş saat çalışmaktan daha değerlidir.”", "Metin, ilk haftaların zor geçtiğini ama sabredip düzenli çalışanın sonunda başardığını anlatıyor.", "Kolay öğrenme, en zor çalgı ya da başlama yaşı metinde savunulmuyor."],
    "Ana düşünce, yazarın okura vermek istediği temel mesajdır; genellikle bir öğüt ya da genel yargı biçimindedir.",
    { passage: "Keman çalmayı öğrenmeye başladığım ilk haftalarda çıkardığım sesler kulak tırmalıyordu. Birkaç kez bırakmayı düşündüm. Öğretmenim ise bana her gün yalnızca yarım saat çalışmamı söyledi. Aylar sonra bir akşam, çaldığım ezgiyi ailem gülümseyerek dinlediğinde anladım: Her gün yarım saat çalışmak, bir günde beş saat çalışmaktan daha değerlidir." });
  q("trk-8-paragraf", 3, "Bu metinden aşağıdakilerin hangisine ulaşılamaz?",
    ["Bölgeyi en çok yabancı turistler ziyaret eder.", "Peribacaları volkanik malzemeden oluşmuştur.", "Rüzgâr ve yağmur, peribacalarının biçimlenmesinde etkilidir.", "Bölgedeki kayalar geçmişte konut olarak kullanılmıştır."], "A",
    ["Soru kökü olumsuz: metinde olmayan bilgiyi arıyoruz.", "Volkanik kül, rüzgâr ve yağmurun aşındırması ve kayaların ev olarak kullanılması metinde var.", "Bölgeyi kimlerin daha çok ziyaret ettiğine dair bir bilgi ise metinde yoktur."],
    "Seçenekteki bilgi metinde geçmiyorsa doğru olsa bile “ulaşılamaz”.",
    { passage: "Kapadokya'daki peribacaları, milyonlarca yıl önce yanardağlardan çıkan küllerin katmanlar hâlinde birikmesiyle oluşan kayalardan meydana gelmiştir. Rüzgâr ve yağmur bu yumuşak kayaları zamanla aşındırarak onlara bugünkü ilginç biçimlerini vermiştir. Bölgede yaşayan insanlar, yüzyıllar boyunca bu kayaları oyarak ev, ahır ve kiler olarak kullanmıştır." });
  q("trk-8-paragraf", 3, "(I) Uyku, vücudumuzun dinlenmesi için gereklidir. (II) Uyku sırasında beynimiz gün içinde öğrendiklerimizi düzenler. (III) Bu yüzden sınavdan önceki gece iyi uyumak önemlidir. (IV) Kahvaltıda yumurta yemek de pek çok vitamin sağlar. (V) Uzmanlar, öğrencilerin günde en az sekiz saat uyumasını önerir.\nBu paragrafta numaralanmış cümlelerden hangisi düşüncenin akışını bozmaktadır?",
    ["II", "III", "IV", "V"], "C",
    ["Paragrafın konusunu belirleyelim: uykunun önemi.", "Birinci, ikinci, üçüncü ve beşinci cümleler uykuyla ilgilidir.", "Dördüncü cümle kahvaltı ve beslenmeden söz ediyor; konunun dışına çıktığı için akışı bozar."],
    "Akışı bozan cümle sorularında önce paragrafın konusunu bul; konudan sapan cümle cevaptır.");
  q("trk-8-paragraf", 3, "Bu metinde ağırlıklı olarak hangi anlatım biçimi kullanılmıştır?",
    ["Betimleme", "Tartışma", "Öyküleme", "Açıklama"], "A",
    ["Metinde çınarın gövdesi, dalları, yaprakları ve kokusu ayrıntılarla anlatılıyor.", "Okurun zihninde bir resim oluşturan bu anlatım, betimlemedir.", "Metinde bir olay akışı (öyküleme), karşıt görüşlerin çürütülmesi (tartışma) ya da bilgi aktarımı (açıklama) yoktur."],
    "Renk, ses, koku gibi duyulara ait ayrıntılar ağırlıktaysa anlatım biçimi betimlemedir.",
    { passage: "Köyün girişindeki yaşlı çınarın gövdesi, beş kişinin kol kola girse saramayacağı kadar kalındı. Kalın ve kıvrım kıvrım dalları, meydanın üzerine yeşil bir çatı gibi uzanıyordu. Koyu yeşil yaprakların arasından süzülen ışık, toprağa altın sarısı benekler düşürüyordu. Havada nemli toprak ve ıhlamur kokusu vardı." });
  q("trk-8-paragraf", 3, "Ali, Bora, Ceren ve Duru adlı dört arkadaş soldan sağa 1, 2, 3 ve 4 numaralı sandalyelerde yan yana oturmaktadır.\n• Ceren en sağdaki sandalyede oturuyor.\n• Ali, Bora'nın hemen sağında oturuyor.\n• Duru, Ceren'in yanında oturmuyor.\nBuna göre soldan ikinci sandalyede kim oturmaktadır?",
    ["Bora", "Ali", "Duru", "Ceren"], "A",
    ["Ceren en sağda, yani 4 numarada oturuyor.", "Duru Ceren'in yanında oturmadığı için 3 numarada olamaz.", "Ali, Bora'nın hemen sağında olduğundan bu ikili ya 1-2 ya da 2-3 numaralardadır. 1-2'de olsalar Duru 3'e kalırdı; bu olamaz.", "O hâlde Bora 2, Ali 3, Duru 1 numarada oturuyor. Soldan ikinci sandalyede Bora var."],
    "Sıralama sorularında kutucuklar çiz, kesin bilgiyi yerleştir, olasılıkları tek tek dene.");

  q("trk-8-fiilimsiler", 2, "Aşağıdaki cümlelerin hangisinde zarf-fiil (bağ-fiil) vardır?",
    ["Kapıyı açar açmaz kedi içeri daldı.", "Gülen yüzler herkesi mutlu eder.", "Kitap okumayı çok seviyor.", "Yazılan mektup bugün elime ulaştı."], "A",
    ["Zarf-fiiller fiile zaman, durum ya da tarz anlamı katar: -ınca, -arak, -ip, -alı, -dıkça, -ar … -maz gibi.", "“Açar açmaz” ifadesi, kedinin ne zaman daldığını bildiren bir zarf-fiildir.", "“Gülen” ve “yazılan” sıfat-fiil, “okumayı” isim-fiildir."],
    "Zarf-fiil yükleme “ne zaman, nasıl” sorularının cevabını verir.");
  q("trk-8-fiilimsiler", 3, "Aşağıdaki cümlelerin hangisinde isim-fiil kullanılmamıştır?",
    ["Eve dönünce hemen uyudu.", "Sabahları yürüyüş yapmak ona iyi geliyor.", "Bu sözcüğün okunuşu biraz zor.", "Yüzmeyi geçen yaz öğrendi."], "A",
    ["İsim-fiil ekleri: -ma, -ış, -mak.", "“Yapmak”, “okunuş” ve “yüzmeyi” sözcüklerinde isim-fiil eki var.", "“Dönünce” bir zarf-fiildir; bu cümlede isim-fiil yoktur."],
    "“-ış” ve “-ma” eklerini görünce sözcüğün kalıcı isim olup olmadığını kontrol et (örneğin “dondurma” kalıcı isimdir, fiilimsi değildir).");

  q("trk-8-ogeler", 2, "Aşağıdaki cümlelerin hangisinde belirtisiz nesne vardır?",
    ["Kardeşim her sabah süt içer.", "Kitabı masanın üstüne koydu.", "Annem bahçede çalışıyor.", "Arkadaşım yarın bize gelecek."], "A",
    ["Belirtisiz nesne yükleme sorulan “ne?” sorusunun cevabıdır ve hâl eki almaz.", "“Ne içer?” sorusunun cevabı “süt”tür; ek almadığı için belirtisiz nesnedir.", "“Kitabı” -ı eki aldığı için belirtili nesnedir; diğer iki cümlede nesne yoktur."],
    "Nesne bulmak için yükleme “neyi?” (belirtili) ve “ne?” (belirtisiz) sorularını sor.");
  q("trk-8-ogeler", 3, "“Öğrenciler, müzeye sabah otobüsle gittiler.”\nBu cümlenin ögeleri sırasıyla aşağıdakilerin hangisinde verilmiştir?",
    ["Özne – Dolaylı tümleç – Zarf tümleci – Zarf tümleci – Yüklem", "Özne – Nesne – Zarf tümleci – Zarf tümleci – Yüklem", "Özne – Dolaylı tümleç – Zarf tümleci – Dolaylı tümleç – Yüklem", "Nesne – Dolaylı tümleç – Zarf tümleci – Zarf tümleci – Yüklem"], "A",
    ["Yüklem “gittiler”; “Giden kim?” sorusunun cevabı “öğrenciler”, yani özne.", "“Nereye gittiler?” sorusunun cevabı “müzeye”, yani dolaylı tümleç.", "“Ne zaman?” sorusunun cevabı “sabah”, “nasıl, neyle?” sorusunun cevabı “otobüsle”dir; ikisi de zarf tümlecidir."],
    "Araç bildiren “-la/-le” ekli sözcükler (otobüsle, kalemle) zarf tümlecidir.");
  q("trk-8-ogeler", 2, "Aşağıdaki cümlelerin hangisinde özne cümlede yer almamış, yüklemin kişi ekinden anlaşılmaktadır?",
    ["Yarın erkenden yola çıkacağız.", "Kuşlar sabah ötmeye başladı.", "Annem bize çorba pişirdi.", "Bu soruyu Ayşe çözdü."], "A",
    ["Gizli öznede özne cümlede sözcük olarak bulunmaz, yüklemdeki kişi ekinden anlaşılır.", "“Çıkacağız” yüklemindeki “-ız” eki öznenin “biz” olduğunu gösterir.", "Diğer cümlelerde özne açıkça yazılmıştır: kuşlar, annem, Ayşe."],
    "Yükleme “kim?” diye sor; cevap cümlede yoksa özne gizlidir.");

  q("trk-8-yazim-noktalama", 2, "Aşağıdaki cümlelerin hangisinde “de” sözcüğünün yazımıyla ilgili bir yanlışlık yapılmıştır?",
    ["Bende seninle sinemaya geleceğim.", "Kitabı sıranın üstünde unuttum.", "Sen de bu yarışmaya katılmalısın.", "Evde kimse yoktu."], "A",
    ["Bağlaç olan “de” her zaman ayrı, hâl eki olan “-de” bitişik yazılır.", "“Bende seninle geleceğim” cümlesinde “de” “ben de” anlamında bağlaçtır; ayrı yazılmalıdır.", "“Üstünde” ve “evde” hâl eki aldığı için bitişik, “sen de” bağlaç olduğu için ayrı ve doğru yazılmıştır."],
    "“de”yi cümleden çıkar: anlam bozulmuyorsa bağlaçtır ve ayrı yazılır.");
  q("trk-8-yazim-noktalama", 3, "Aşağıdaki cümlelerin hangisinde kesme işaretinin kullanımıyla ilgili bir yanlışlık vardır?",
    ["Türk'çe dersinde bir şiir okuduk.", "Atatürk'ün hayatını anlatan bir kitap okudum.", "Ankara'ya trenle gittik.", "TBMM'nin açılışı 23 Nisan 1920'dedir."], "A",
    ["Kesme işareti özel adlara getirilen çekim eklerini ayırmak için kullanılır.", "“Türkçe” tek bir sözcüktür; “-çe” bir yapım ekidir ve kesmeyle ayrılmaz.", "Atatürk'ün, Ankara'ya, TBMM'nin ve 1920'de yazımları doğrudur."],
    "Yapım ekleri (Türkçe, Türklük, Ankaralı) kesmeyle ayrılmaz; yalnızca çekim ekleri ayrılır.");

  q("trk-8-soz-sanatlari", 2, "Aşağıdaki cümlelerin hangisinde abartma (mübalağa) yapılmıştır?",
    ["Öyle çok ağladı ki gözyaşları sel oldu.", "Güneş bize gülümsüyordu.", "Arkadaşım aslan gibi cesurdur.", "Bahçedeki çiçekler açmıştı."], "A",
    ["Abartma, bir durumu olduğundan çok büyük ya da küçük göstermektir.", "Gözyaşlarının sel olması gerçekte mümkün değildir; durum çok büyütülmüştür.", "Güneş'in gülümsemesi kişileştirme, arkadaşın aslana benzetilmesi benzetmedir; son cümlede söz sanatı yoktur."],
    "Gerçekte olamayacak kadar büyütülmüş ifadeler abartmadır.");
  q("trk-8-soz-sanatlari", 3, "Aşağıdaki cümlelerin hangisinde konuşturma (intak) sanatı vardır?",
    ["Yaşlı ağaç, “Beni kesme, sana gölge olurum.” dedi.", "Kar, beyaz bir yorgan gibi her yeri örttü.", "Bu çanta dünyanın en ağır çantası!", "Sokak lambaları birer birer yandı."], "A",
    ["Konuşturma, insan dışındaki varlıkları konuşturmaktır.", "Ağaç tırnak içinde bir söz söylüyor; bu konuşturmadır.", "Karın yorgana benzetilmesi benzetme, çantanın dünyanın en ağırı olması abartmadır; son cümlede söz sanatı yoktur."],
    "Konuşturma yapılan her cümlede kişileştirme de vardır; ama her kişileştirmede konuşturma yoktur.");

  // ===================== İNKILAP TARİHİ =====================
  q("ink-8-kahraman", 2, "Bu bilgiler Ali Rıza Efendi ile ilgili aşağıdakilerden hangisini göstermektedir?",
    ["Yenilikçi bir eğitim anlayışını benimsediğini", "Oğlunun okula gitmesini istemediğini", "Yalnızca dinî eğitime önem verdiğini", "Ailesinin görüşlerini hiç önemsemediğini"], "A",
    ["Metne göre babası, oğlunun modern yöntemlerle eğitim veren bir okula gitmesini istemiş.", "Bu tercih, Ali Rıza Efendi'nin yeni ve çağdaş eğitime önem verdiğini gösterir.", "Annenin isteği önce yerine getirildiği için ailenin görüşünü önemsemediği söylenemez; oğlunun okula gitmesini istemediği de yanlıştır."],
    "Tarih metinlerinde bir kişinin tercihlerinden onun düşünce yapısına ulaşılır.",
    { passage: "Mustafa Kemal'in annesi Zübeyde Hanım, oğlunun geleneksel bir mahalle mektebinde okumasını istiyordu. Babası Ali Rıza Efendi ise modern yöntemlerle eğitim veren Şemsi Efendi Okulu'nu tercih ediyordu. Mustafa Kemal önce mahalle mektebine başladı, kısa süre sonra ise Şemsi Efendi Okulu'na geçti." });
  q("ink-8-kahraman", 2, "Mustafa Kemal'in gençlik yıllarında şiirlerini okuyup etkilendiği, eserlerinde özellikle “vatan” ve “hürriyet” kavramlarını işleyen yazar aşağıdakilerden hangisidir?",
    ["Namık Kemal", "Mehmet Âkif Ersoy", "Yahya Kemal Beyatlı", "Ziya Gökalp"], "A",
    ["İpucu kavramlar: vatan ve hürriyet.", "Bu kavramları eserlerinde en çok işleyen ve “vatan şairi” olarak bilinen yazar Namık Kemal'dir.", "Mehmet Âkif İstiklal Marşı'nın şairidir; Ziya Gökalp Türkçülük düşüncesiyle, Yahya Kemal ise İstanbul şiirleriyle tanınır."],
    "Mustafa Kemal'in fikir hayatında Namık Kemal (vatan, hürriyet), Ziya Gökalp (milliyetçilik) ve Tevfik Fikret öne çıkar.");
  q("ink-8-kahraman", 3, "Balkan Savaşları sonunda Mustafa Kemal'in doğduğu şehir olan Selanik hangi devletin eline geçmiştir?",
    ["Yunanistan", "Bulgaristan", "Sırbistan", "İtalya"], "A",
    ["Selanik, 1912'de Birinci Balkan Savaşı sırasında Yunan ordusu tarafından ele geçirildi.", "Bulgar ordusu da şehre yaklaşmış ama Selanik'i Yunanistan almıştır.", "İtalya ise Balkan Savaşları'nda değil, Trablusgarp Savaşı'nda Osmanlı ile savaşmıştır."],
    "Balkan Savaşları'nın sonuçlarını haritayla çalış: Selanik Yunanistan'a, Edirne ise İkinci Balkan Savaşı'nda geri alındı.");

  q("ink-8-milli-uyanis", 3, "Mustafa Kemal'in Çanakkale Savaşı'nda askerlerine söylediği “Ben size taarruzu emretmiyorum, ölmeyi emrediyorum.” sözü aşağıdakilerden hangisini göstermektedir?",
    ["Vatan savunmasında kararlılığı ve fedakârlığı", "Saldırının ertelenmesini istediğini", "Askerlerin geri çekilmesini emrettiğini", "Savaşın kaybedildiğini kabul ettiğini"], "A",
    ["Mustafa Kemal düşmanın ilerleyişini durdurmak için askerlerden en büyük fedakârlığı istiyor.", "Söz, vatan uğruna canını vermeyi göze alan bir kararlılığı ifade eder.", "Söz, saldırıyı ertelemek, geri çekilmek ya da yenilgiyi kabul etmek anlamı taşımaz; tam tersine savunmayı sürdürme kararlılığıdır."],
    "Liderlerin sözlerinde vurgulanan değeri (kararlılık, fedakârlık, bağımsızlık) bul.");
  q("ink-8-milli-uyanis", 3, "Mondros Ateşkes Antlaşması'ndan sonra Türkler, haklarını savunmak için Wilson İlkeleri'nin hangi maddesine dayanmıştır?",
    ["Bir milletin çoğunlukta olduğu topraklarda kendi geleceğini kendisinin belirleyebilmesi", "Gizli antlaşmaların geçerli sayılması", "Savaşı kaybeden devletlerin silahlanmasının serbest bırakılması", "Boğazların yalnızca İtilaf Devletleri'ne açık olması"], "A",
    ["Wilson İlkeleri, ABD Başkanı Wilson'ın savaş sonrası barış için önerdiği maddelerdir.", "Bu ilkelerden biri, bir milletin çoğunlukta olduğu yerlerde kendi geleceğini belirleme hakkıdır.", "Türkler, nüfusun çoğunluğunu oluşturdukları yerlerin kendilerine ait olduğunu bu ilkeye dayanarak savunmuştur. Wilson İlkeleri gizli antlaşmalara karşıdır."],
    "Wilson İlkeleri sorularında “milletlerin kendi geleceğini belirleme hakkı” anahtar ifadedir.");
  q("ink-8-milli-uyanis", 3, "Kuvâ-yı Millîye ile ilgili aşağıdakilerden hangisi söylenemez?",
    ["Merkezî bir otoriteye bağlı düzenli bir ordudur.", "Halkın kendi imkânlarıyla kurduğu gönüllü birliklerdir.", "Düşmanın ilerleyişini yavaşlatmıştır.", "Düzenli ordunun kurulmasına zaman kazandırmıştır."], "A",
    ["Soru kökü olumsuz: Kuvâ-yı Millîye'nin özelliği olmayanı arıyoruz.", "Kuvâ-yı Millîye, halkın gönüllü olarak kurduğu, düşmanı yavaşlatan ve düzenli orduya zaman kazandıran birliklerdir.", "Bu birlikler bölgesel ve düzensizdi; merkezî bir otoriteye bağlı düzenli ordu değildi. Düzensizlik daha sonra düzenli ordunun kurulmasını gerekli kılmıştır."],
    "Kuvâ-yı Millîye = gönüllü, bölgesel, düzensiz. Düzenli ordu TBMM döneminde kuruldu.");

  q("ink-8-kongreler", 3, "Erzurum Kongresi için “Toplanış şekli bakımından bölgesel, aldığı kararlar bakımından ulusaldır.” denir.\nBu ifadenin dayanağı aşağıdakilerden hangisidir?",
    ["Yalnızca Doğu illerinin temsilcileri katılsa da kararların bütün yurdu ilgilendirmesi", "Kongreye bütün illerden temsilci katılması", "Kongrenin İstanbul'da toplanması", "Kongrede yalnızca Doğu Anadolu'yu ilgilendiren kararların alınması"], "A",
    ["Erzurum Kongresi'ne yalnızca Doğu Anadolu illerinden temsilciler katılmıştır; bu yüzden toplanışı bölgeseldir.", "Ancak alınan “Vatan bir bütündür, parçalanamaz.” gibi kararlar bütün yurdu kapsar; bu yüzden kararları ulusaldır.", "Bütün illerden temsilcilerin katıldığı kongre Sivas Kongresi'dir; Erzurum Kongresi İstanbul'da değil Erzurum'da toplanmıştır."],
    "Erzurum: toplanış bölgesel, kararlar ulusal. Sivas: hem toplanış hem kararlar ulusal.");
  q("ink-8-kongreler", 3, "Misak-ı Millî kararlarını kabul eden meclis aşağıdakilerden hangisidir?",
    ["Son Osmanlı Mebusan Meclisi", "Türkiye Büyük Millet Meclisi", "Sivas Kongresi'nde oluşturulan Temsil Heyeti", "Erzurum Kongresi'nde seçilen Heyet-i Temsiliye"], "A",
    ["Misak-ı Millî 28 Ocak 1920'de kabul edilmiştir.", "Bu tarihte İstanbul'da toplanan Son Osmanlı Mebusan Meclisi bu kararları kabul etmiştir.", "TBMM ise 23 Nisan 1920'de, yani Misak-ı Millî'den sonra açılmıştır. Temsil Heyeti bir yürütme kuruluydu, meclis değildi."],
    "Tarih sırası: Son Osmanlı Mebusan Meclisi açılır → Misak-ı Millî kabul edilir → İstanbul işgal edilir → TBMM açılır.");

  q("ink-8-istiklal", 3, "Aşağıdakilerden hangisi I. İnönü Muharebesi'nin sonuçlarından biri değildir?",
    ["Mudanya Ateşkes Antlaşması'nın imzalanması", "TBMM'nin düzenli ordusunun ilk zaferini kazanması", "İtilaf Devletleri'nin Londra Konferansı'nı toplaması", "Halkın TBMM'ye olan güveninin artması"], "A",
    ["I. İnönü Muharebesi Ocak 1921'de yapılmış, düzenli ordunun ilk zaferi olmuştur.", "Bu zaferden sonra İtilaf Devletleri Londra Konferansı'nı toplamış, halkın TBMM'ye güveni artmıştır.", "Mudanya Ateşkes Antlaşması ise 1922'de Büyük Taarruz'dan sonra imzalanmıştır; I. İnönü'nün sonucu olamaz."],
    "Sonuç sorularında tarih sırasını kontrol et: çok sonra olan olay, önceki savaşın sonucu olamaz.");
  q("ink-8-istiklal", 3, "Sakarya Meydan Muharebesi'nden önce yayımlanan Tekalif-i Milliye emirlerinin temel amacı aşağıdakilerden hangisidir?",
    ["Ordunun ihtiyaçlarını halkın katkısıyla karşılamak", "Saltanatı kaldırmak", "Yeni bir anayasa hazırlamak", "Kapitülasyonları kaldırmak"], "A",
    ["Tekalif-i Milliye, “millî yükümlülükler” demektir.", "Bu emirlerle halktan ordu için yiyecek, giyecek, hayvan ve silah gibi katkılar istenmiştir.", "Saltanatın kaldırılması 1922'de, kapitülasyonların kaldırılması Lozan'da gerçekleşmiştir; anayasa ise bu emirlerin konusu değildir."],
    "Tekalif-i Milliye, Kurtuluş Savaşı'nın topyekûn bir millet savaşı olduğunu gösterir.");

  // ===================== DİN KÜLTÜRÜ =====================
  q("din-8-kader", 2, "“Bir tohumun uygun ortamda çimlenip filizlenmesi ve büyüyerek bitkiye dönüşmesi” Allah'ın evrene koyduğu yasalardan hangisine örnektir?",
    ["Biyolojik yasa", "Fiziksel yasa", "Toplumsal yasa", "Ahlaki yasa"], "A",
    ["Örnekte bir canlının, yani bitkinin gelişimi anlatılıyor.", "Canlıların doğması, büyümesi ve gelişmesiyle ilgili yasalara biyolojik yasa denir.", "Fiziksel yasa cansız madde ve doğa olaylarıyla, toplumsal yasa toplumlarla, ahlaki yasa davranışların sonuçlarıyla ilgilidir."],
    "Canlı + büyüme, üreme, beslenme → biyolojik yasa.");
  q("din-8-kader", 2, "Her canlının ömrünün sona ereceği ve Allah tarafından bilinen vakte ne ad verilir?",
    ["Ecel", "Rızık", "Tevekkül", "İrade"], "A",
    ["Tanımdaki anahtar ifade: ömrün sona ereceği vakit.", "Bu vakte ecel denir.", "Rızık Allah'ın verdiği nimetler, tevekkül çalıştıktan sonra Allah'a güvenmek, irade ise seçme gücüdür."],
    "Kader konusundaki kavramları (ecel, rızık, tevekkül, irade, kaza) kısa tanımlarıyla eşleştirerek çalış.");
  q("din-8-kader", 3, "“İnsan için ancak çalıştığının karşılığı vardır.” (Necm suresi, 39. ayet)\nBu ayette vurgulanan düşünce aşağıdakilerden hangisidir?",
    ["İnsanın emek ve çabasının karşılığını alacağı", "İnsanın çalışmadan her şeye ulaşabileceği", "Kaderin insanın çabasını önemsiz kıldığı", "Başarının yalnızca şansa bağlı olduğu"], "A",
    ["Ayetteki anahtar sözcük “çalıştığının karşılığı”dır.", "Ayet, insanın emeği ve çabası ölçüsünde karşılık bulacağını bildirir.", "Çalışmadan elde etmek, şans ya da kaderin çabayı önemsiz kılması ayetin mesajına aykırıdır."],
    "Ayetin anahtar sözcüğünü bul; anlamı tersine çeviren seçenekleri hemen ele.");
  q("din-8-kader", 3, "“Adaletin ve dayanışmanın yaygın olduğu toplumlar güçlenir; haksızlığın ve bencilliğin yayıldığı toplumlar zamanla zayıflar.”\nBu ifade Allah'ın evrene koyduğu yasalardan hangisiyle ilgilidir?",
    ["Toplumsal yasa", "Fiziksel yasa", "Biyolojik yasa", "Ahlaki yasa"], "A",
    ["İfadede bireyler değil, toplumların güçlenmesi ve zayıflaması anlatılıyor.", "Toplumların yükselişi ve çöküşüyle ilgili yasalara toplumsal yasa denir.", "Ahlaki yasa bireyin davranışlarının sonuçlarıyla ilgilidir; burada konu toplumların durumudur."],
    "Özne “toplum, millet, devlet” ise toplumsal; “kişi, insan, davranış” ise ahlaki yasa düşün.");

  q("din-8-zekat", 3, "Aşağıdakilerden hangisine zekât verilemez?",
    ["Kişinin kendi annesine", "Borcunu ödeyemeyen kişiye", "Yolda kalmış yolcuya", "Yoksul bir komşuya"], "A",
    ["Zekât; yoksullara, borçlulara, yolda kalmışlara ve Kur'an'da sayılan diğer gruplara verilir.", "Kişi bakmakla yükümlü olduğu anne, baba, eş ve çocuklarına zekât veremez; onlara zaten bakmak zorundadır.", "Borçlu, yolda kalmış ve yoksul komşu zekât verilebilecek kişilerdendir."],
    "Usul (anne, baba, dede, nine), füru (çocuk, torun) ve eşe zekât verilmez.");
  q("din-8-zekat", 3, "“Sevdiğiniz şeylerden Allah yolunda harcamadıkça iyiliğe asla ulaşamazsınız.” (Âl-i İmrân suresi, 92. ayet)\nBu ayette aşağıdakilerden hangisi vurgulanmaktadır?",
    ["Sevilen şeylerden paylaşmanın önemi", "Yalnızca gereksiz eşyaların bağışlanması", "Malın biriktirilip saklanması", "Yardımın yalnızca bayramlarda yapılması"], "A",
    ["Ayetteki anahtar ifade “sevdiğiniz şeylerden” harcamaktır.", "Gerçek iyiliğe, insanın değer verdiği şeyleri de paylaşmasıyla ulaşılacağı vurgulanıyor.", "Gereksiz eşyaları vermek ya da malı biriktirmek ayetin mesajına aykırıdır; ayette belli bir zaman da belirtilmemiştir."],
    "Ayet ve hadislerde “yalnızca, asla, her zaman” gibi sınırlayıcı sözcükler içeren seçeneklere dikkat et.");
  q("din-8-zekat", 2, "Hz. Peygamber, “Kardeşini güler yüzle karşılaman bir sadakadır.” buyurmuştur.\nBu hadisten aşağıdaki sonuçlardan hangisine ulaşılabilir?",
    ["Sadaka yalnızca maddi yardımlarla sınırlı değildir.", "Sadaka yalnızca zengin kişilerin görevidir.", "Sadaka sadece para olarak verilebilir.", "Sadaka yılda bir kez verilir."], "A",
    ["Hadiste güler yüz gösterilmesi sadaka olarak tanımlanıyor.", "Güler yüz maddi bir şey değildir; demek ki sadaka para ya da eşya ile sınırlı değildir.", "Sadaka herkesin yapabileceği bir iyiliktir; zenginlere ya da belli bir zamana özgü değildir."],
    "Sadaka; tatlı söz, yardım eli, yol göstermek gibi her türlü iyiliği kapsar.");

  q("din-8-din-ve-hayat", 2, "Dinimizin korunmasını istediği temel değerler can, akıl, nesil, mal ve dindir.\n“Hırsızlığın yasaklanması” bu değerlerden hangisinin korunmasıyla doğrudan ilgilidir?",
    ["Mal", "Akıl", "Nesil", "Can"], "A",
    ["Hırsızlık, başkasına ait bir şeyi izinsiz almaktır.", "Hırsızlığın yasaklanmasıyla insanların mülkü, yani malı korunur.", "Akıl, nesil ve can başka yasaklarla korunur: aklı bozan maddeler, aileyi koruyan kurallar ve hayata zarar veren davranışlar gibi."],
    "Yasağın neyi koruduğunu sor: hırsızlık → mal, cana kıymak → can.");
  q("din-8-din-ve-hayat", 3, "Aşağıdakilerden hangisi dinin sanat ve kültür üzerindeki etkisine örnektir?",
    ["Mimar Sinan'ın Selimiye Camii'ni inşa etmesi", "Kış aylarında havaların soğuması", "Bir şehrin nüfusunun artması", "Yollara trafik ışıklarının konulması"], "A",
    ["Dinin kültüre etkisi; mimari, hat, ebru, musiki ve gelenekler gibi alanlarda görülür.", "Selimiye Camii dinî bir ihtiyaç için yapılmış ve mimarlık sanatının şaheserlerinden biri olmuştur.", "Havaların soğuması doğa olayı, nüfus artışı toplumsal bir değişim, trafik ışıkları ise bir güvenlik düzenlemesidir; dinle doğrudan ilgileri yoktur."],
    "Cami, ezan, hat, mevlit, bayram gelenekleri dinin kültüre yansımalarına örnektir.");
  q("din-8-din-ve-hayat", 2, "Hz. Peygamber, “Temizlik imanın yarısıdır.” buyurmuştur.\nBu hadise göre aşağıdakilerden hangisi söylenebilir?",
    ["Temizlik, inancın önemli bir parçasıdır.", "Temizlik yalnızca ibadetten önce gereklidir.", "İman ile temizlik arasında bir ilişki yoktur.", "Temizlik yalnızca bireyin kendi sorumluluğundadır, çevreyi kapsamaz."], "A",
    ["Hadiste temizliğin “imanın yarısı” olduğu söyleniyor.", "Bu, temizliğin inancın önemli bir parçası sayıldığını gösterir.", "Hadis temizliği belli bir zamanla sınırlamaz; temizlik beden, giysi ve çevreyi de kapsar."],
    "“Yalnızca” sözcüğü geçen seçenekleri dikkatle oku; dinî değerler genellikle hayatın tamamını kapsar.");

  // ===================== İNGİLİZCE =====================
  q("ing-8-friendship", 2, "Mia: I'm really sorry, I forgot your birthday.\nEmma: ---- We can celebrate it this weekend.",
    ["Don't worry, it's OK.", "Happy birthday to you!", "No, I don't like parties.", "Yes, I'm very angry with you."], "A",
    ["Mia özür diliyor: doğum gününü unutmuş.", "Emma'nın sonraki cümlesi “Bu hafta sonu kutlayabiliriz.” olduğuna göre özrü kabul ediyor.", "Özrü kabul eden cevap “Don't worry, it's OK.”tur; kızgın olduğunu söylemek ya da partileri sevmediğini söylemek sonraki cümleyle uyuşmaz."],
    "Özür kabul etme kalıpları: Don't worry. It's OK. No problem. Never mind.");
  q("ing-8-friendship", 2, "A friend who always tells the truth is ----.",
    ["honest", "rude", "selfish", "jealous"], "A",
    ["Cümle “her zaman doğruyu söyleyen arkadaş” diyor.", "Doğruyu söyleyen kişi “honest” yani dürüsttür.", "Rude kaba, selfish bencil, jealous kıskanç demektir."],
    "Kişilik sıfatlarını olumlu-olumsuz diye iki listeye ayırarak çalış.");
  q("ing-8-teen-life", 2, "Mert ---- playing football to playing basketball.",
    ["prefers", "wants", "hates", "needs"], "A",
    ["Cümlede iki etkinlik karşılaştırılıyor ve arada “to” var.", "“Prefer A to B” kalıbı “A'yı B'ye tercih etmek” demektir.", "Want, hate ve need bu kalıpla kullanılmaz."],
    "Tercih kalıpları: prefer … to …, would rather … than …");
  q("ing-8-teen-life", 3, "According to the text, which of the following is NOT true about Zeynep?",
    ["She often eats fast food.", "She does her homework before dinner.", "She plays volleyball on some days.", "She goes to bed early."], "A",
    ["Metinde “She never eats fast food” yazıyor; yani hiç fast food yemiyor.", "Ödevini yemekten önce yapması, bazen voleybol oynaması ve erken yatması metinde var.", "“She often eats fast food.” metinle çeliştiği için doğru değildir."],
    "Sıklık zarflarını bil: always > usually > often > sometimes > rarely > never.",
    { passage: "Zeynep is a busy student. She always does her homework before dinner. She sometimes plays volleyball with her friends after school. She never eats fast food because she wants to stay healthy. She usually goes to bed early on weekdays." });
  q("ing-8-kitchen", 2, "---- the water until it is very hot and bubbly. Then put the pasta in it.",
    ["Boil", "Chop", "Peel", "Slice"], "A",
    ["Cümle suyun çok sıcak ve kabarcıklı olmasından söz ediyor.", "Suyu kaynatmak “boil” fiiliyle anlatılır.", "Chop doğramak, peel soymak, slice dilimlemektir; bunlar su için kullanılmaz."],
    "Mutfak fiillerini resimle eşleştirerek çalış: boil, fry, chop, peel, slice, stir, pour.");
  q("ing-8-kitchen", 3, "According to the recipe, what do you add last?",
    ["Eggs", "Onions", "Peppers", "Tomatoes"], "A",
    ["Tarifteki sıra sözcüklerini izleyelim: First, Then, Next, Finally.", "Finally (en sonunda) sözcüğünden sonra yumurtalar ekleniyor.", "Soğan ve biber ilk adımda, domates ise sonraki adımda ekleniyor."],
    "“Last, at the end” soruluyorsa “finally” sözcüğünü ara.",
    { passage: "Here is how to make menemen. First, chop an onion and two green peppers. Then fry them in a pan with some olive oil. Next, add two chopped tomatoes and cook for five minutes. Finally, break two eggs into the pan and stir gently." });
  q("ing-8-phone", 2, "Ben: Hello, is this Pizza Town?\nWoman: ----\nBen: Oh, I'm so sorry! I dialed the wrong number.",
    ["No, I'm afraid you have the wrong number.", "Yes, what would you like to order?", "Hold on, I'll call the manager.", "Sure, I can take a message."], "A",
    ["Ben'in son cümlesi ipucu: “Yanlış numarayı aradım.”", "Demek ki kadın, burasının Pizza Town olmadığını söylemiş.", "Sipariş almak, müdürü çağırmak ya da mesaj almak, aranan yerin doğru olduğunu gösterir; son cümleyle çelişir."],
    "Diyaloğun son cümlesi, boşluğun ne olması gerektiğini çoğu zaman açıkça söyler.");
  q("ing-8-phone", 2, "Ms. Green isn't in the office right now. Would you like to ----?",
    ["leave a message", "take a picture", "make a cake", "turn off the light"], "A",
    ["Telefonda aranan kişi yoksa “mesaj bırakmak ister misiniz?” diye sorulur.", "Bunun İngilizcesi “Would you like to leave a message?”tır.", "Fotoğraf çekmek, kek yapmak ya da ışığı kapatmak telefon görüşmesine uymaz."],
    "Leave a message: mesaj bırakmak (arayan). Take a message: mesaj almak (telefonu açan).");
  q("ing-8-internet", 2, "Selin uses the internet to download music, chat with her friends and do research for her homework.\nSelin doesn't use the internet for ----.",
    ["online shopping", "chatting", "downloading music", "doing research"], "A",
    ["Metinde Selin'in interneti kullandığı üç şey var: müzik indirmek, sohbet etmek ve ödev araştırması.", "Alışveriş metinde hiç geçmiyor.", "Bu yüzden Selin'in interneti kullanmadığı alan “online shopping”dir."],
    "“doesn't” ile sorulan sorularda metinde olmayanı bul.");
  q("ing-8-internet", 2, "To protect our computers from viruses, we should install ----.",
    ["antivirus software", "a printer", "a keyboard", "a webcam"], "A",
    ["Cümle bilgisayarı virüslerden korumaktan söz ediyor.", "Virüslere karşı koruyan program antivirüs yazılımıdır.", "Yazıcı, klavye ve kamera donanımdır; virüslere karşı koruma sağlamaz."],
    "Cümledeki anahtar sözcük (viruses, protect) doğru cevabı gösterir.");

  // ===================== MATEMATİK =====================
  q("mat-8-carpanlar-katlar", 2, "Aşağıdaki sayı ikililerinden hangisi aralarında asaldır?",
    ["14 ve 25", "12 ve 18", "15 ve 35", "21 ve 49"], "A",
    ["Aralarında asal sayıların 1'den başka ortak böleni yoktur, yani EBOB'ları 1'dir.", "14 = 2 · 7 ve 25 = 5 · 5; ortak asal çarpan yok, EBOB 1.", "12 ve 18'in EBOB'u 6, 15 ve 35'in EBOB'u 5, 21 ve 49'un EBOB'u 7'dir."],
    "Aralarında asal olmak için sayıların asal olması gerekmez; 14 ve 25 asal değildir ama aralarında asaldır.");
  q("mat-8-carpanlar-katlar", 3, "Bir kutudaki kalemler 6'şar, 8'er ve 10'ar sayıldığında her seferinde 3 kalem artmaktadır.\nKutuda en az kaç kalem vardır?",
    ["123", "120", "117", "243"], "A",
    ["Her seferinde 3 kalem arttığına göre, kalem sayısının 3 eksiği 6, 8 ve 10'un ortak katıdır.", "EKOK(6, 8, 10): 6 = 2 · 3, 8 = 2³, 10 = 2 · 5 olduğundan EKOK = 2³ · 3 · 5 = 120.", "En az kalem sayısı 120 + 3 = 123."],
    "“Her seferinde k artıyor” denirse EKOK + k; “k eksik kalıyor” denirse EKOK − k.");
  q("mat-8-carpanlar-katlar", 3, "Uzunlukları 90 cm, 120 cm ve 150 cm olan üç tahta çubuk, hiç artmayacak biçimde, eşit uzunlukta ve olabildiğince uzun parçalara ayrılacaktır.\nToplam kaç parça elde edilir?",
    ["12", "10", "15", "30"], "A",
    ["Parçalar olabildiğince uzun olacağı için parça uzunluğu EBOB(90, 120, 150) olmalı.", "90 = 2 · 3² · 5, 120 = 2³ · 3 · 5, 150 = 2 · 3 · 5²; EBOB = 2 · 3 · 5 = 30 cm.", "Parça sayıları: 90 ÷ 30 = 3, 120 ÷ 30 = 4, 150 ÷ 30 = 5.", "Toplam 3 + 4 + 5 = 12 parça."],
    "Soru parça uzunluğunu değil, parça sayısını soruyor; son adımı unutma.");
  q("mat-8-carpanlar-katlar", 2, "360 sayısı asal çarpanlarına ayrılarak 2^a · 3^b · 5^c biçiminde yazıldığında a + b + c kaçtır?",
    ["6", "5", "7", "8"], "A",
    ["360'ı asal çarpanlarına ayıralım: 360 = 36 · 10 = 2² · 3² · 2 · 5.", "Aynı tabanları birleştirelim: 360 = 2³ · 3² · 5¹.", "a = 3, b = 2, c = 1 olduğundan a + b + c = 6."],
    "Asal çarpanlara ayırırken sonucu çarparak kontrol et: 8 · 9 · 5 = 360.");

  q("mat-8-ustlu-ifadeler", 2, "5^(−2) ifadesinin değeri kaçtır?",
    ["1/25", "−25", "−10", "1/10"], "A",
    ["Negatif üs, sayının çarpmaya göre tersini alır: a^(−n) = 1 / aⁿ.", "5^(−2) = 1 / 5².", "5² = 25 olduğundan sonuç 1/25."],
    "Negatif üs sonucu negatif yapmaz; yalnızca sayıyı ters çevirir.");
  q("mat-8-ustlu-ifadeler", 2, "0,00042 sayısının bilimsel gösterimi aşağıdakilerden hangisidir?",
    ["4,2 · 10^(−4)", "42 · 10^(−5)", "4,2 · 10^(−5)", "0,42 · 10^(−3)"], "A",
    ["Bilimsel gösterimde katsayı 1 ile 10 arasında olmalıdır: 4,2.", "0,00042'den 4,2'ye ulaşmak için virgül 4 basamak sağa kayar; bu yüzden üs −4 olur.", "42 · 10^(−5) ve 0,42 · 10^(−3) aynı sayıya eşittir ama katsayıları 1 ile 10 arasında olmadığı için bilimsel gösterim değildir."],
    "Virgülü sağa kaydırırsan üs negatif, sola kaydırırsan pozitif olur.");
  q("mat-8-ustlu-ifadeler", 3, "Bir bakteri türü her saat sonunda sayısını 2 katına çıkarmaktadır. Başlangıçta 3 bakteri olan bir ortamda 10 saat sonra kaç bakteri olur?",
    ["3 · 2^10", "6^10", "3 · 2^9", "2^30"], "A",
    ["Her saat sayı 2 ile çarpılıyor: 1 saat sonra 3 · 2, 2 saat sonra 3 · 2², …", "10 saat sonra 3 · 2¹⁰ bakteri olur.", "3 · 2¹⁰ = 3 · 1024 = 3072; 6¹⁰ ise 3 ve 2'nin birlikte 10 kez çarpılması demektir ve çok daha büyüktür."],
    "Katlanarak artan durumlarda başlangıç değeri × (artış katı)^(süre) kullanılır.");

  q("mat-8-karekoklu", 2, "√0,49 + √1,44 işleminin sonucu kaçtır?",
    ["1,9", "1,3", "19", "0,19"], "A",
    ["Ondalık sayıların karekökünü alalım: √0,49 = 0,7 çünkü 0,7 · 0,7 = 0,49.", "√1,44 = 1,2 çünkü 1,2 · 1,2 = 1,44.", "Toplam: 0,7 + 1,2 = 1,9."],
    "Ondalık sayının karekökünde virgülden sonraki basamak sayısı yarıya iner.");
  q("mat-8-karekoklu", 3, "Aşağıdakilerden hangisi irrasyonel bir sayıdır?",
    ["√12", "√(4/9)", "√0,16", "√81"], "A",
    ["Bir sayının karekökü, sayı tam kare değilse irrasyoneldir.", "√(4/9) = 2/3, √0,16 = 0,4 ve √81 = 9; hepsi rasyoneldir.", "12 tam kare olmadığı için √12 = 2√3 irrasyoneldir."],
    "Kök içindeki sayının (kesirse pay ve paydanın) tam kare olup olmadığına bak.");
  q("mat-8-karekoklu", 2, "3√5 = √x olduğuna göre x kaçtır?",
    ["45", "15", "75", "8"], "A",
    ["Kök dışındaki sayı köke karesi alınarak girer: 3√5 = √(3² · 5).", "3² · 5 = 9 · 5 = 45.", "Buna göre x = 45."],
    "a√b = √(a² · b). Kök içine alırken katsayının karesini almayı unutma.");
  q("mat-8-karekoklu", 3, "Kenar uzunlukları √18 cm ve √8 cm olan bir dikdörtgenin alanı kaç cm²dir?",
    ["12", "26", "5√2", "10√2"], "A",
    ["Dikdörtgenin alanı = kısa kenar · uzun kenar = √18 · √8.", "Kök içleri çarpılır: √(18 · 8) = √144.", "√144 = 12 cm². (10√2 ise bu dikdörtgenin çevresidir.)"],
    "Alan ile çevreyi karıştırma: alan için çarp, çevre için topla ve 2 ile çarp.");

  q("mat-8-veri-analizi", 2, "Bir fırının dört günlük ekmek satışları şöyledir:\nPazartesi 120 · Salı 150 · Çarşamba 90 · Perşembe 140\nArdışık iki gün arasında satışların en çok azaldığı günler hangileridir?",
    ["Pazartesi–Salı", "Salı–Çarşamba", "Çarşamba–Perşembe", "Hiçbir ardışık günde azalma olmamıştır."], "B",
    ["Ardışık günler arasındaki değişimi hesaplayalım.", "Pazartesi'den Salı'ya 30 artış, Salı'dan Çarşamba'ya 60 azalış, Çarşamba'dan Perşembe'ye 50 artış var.", "Tek azalış ve en büyük azalış Salı ile Çarşamba arasındadır."],
    "Değişim sorularında farkın işaretine dikkat et: artış mı azalış mı?", { keepOrder: true });
  q("mat-8-veri-analizi", 3, "Ali ve Bora'nın dört ay boyunca okudukları kitap sayıları şöyledir:\nAli: 1. ay 3 · 2. ay 5 · 3. ay 4 · 4. ay 6\nBora: 1. ay 4 · 2. ay 4 · 3. ay 5 · 4. ay 3\nBuna göre aşağıdakilerden hangisi doğrudur?",
    ["Dört ayın toplamında Ali, Bora'dan 2 kitap fazla okumuştur.", "Ali her ay Bora'dan daha fazla kitap okumuştur.", "Bora'nın okuduğu kitap sayısı her ay artmıştır.", "Ali'nin en çok kitap okuduğu ay 2. aydır."], "A",
    ["Toplamları bulalım: Ali 3 + 5 + 4 + 6 = 18, Bora 4 + 4 + 5 + 3 = 16. Fark 2 kitap.", "1. ayda ve 3. ayda Bora daha fazla okumuş; yani Ali her ay fazla okumamış.", "Bora'nın sayısı 4. ayda azalmış; Ali'nin en çok okuduğu ay ise 6 kitapla 4. aydır."],
    "Çift veri sorularında her seçeneği tabloda tek tek kontrol et; ilk doğru gibi görüneni hemen işaretleme.");
  q("mat-8-veri-analizi", 3, "Bir okuldaki 240 öğrencinin %40'ı okula otobüsle, %35'i yürüyerek gelmektedir. Geri kalan öğrenciler okul servisini kullanmaktadır.\nBu bilgiler daire grafiğinde gösterildiğinde servis kullanan öğrenci sayısı kaçtır?",
    ["60", "84", "96", "90"], "A",
    ["Servis kullananların oranı: %100 − (%40 + %35) = %25.", "240'ın %25'i: 240 ÷ 4 = 60 öğrenci.", "Bu grup daire grafiğinde 360°'nin dörtte biri, yani 90°'lik dilimle gösterilir."],
    "Yüzde sorularında önce kalan oranı bul, sonra toplamla çarp.");

  q("mat-8-olasilik", 2, "Bir sınıfta 14 kız ve 16 erkek öğrenci vardır. Bu sınıftan rastgele seçilen bir öğrencinin kız olma olasılığı kaçtır?",
    ["7/15", "7/8", "8/15", "1/2"], "A",
    ["Toplam öğrenci: 14 + 16 = 30.", "Kız olma olasılığı: 14/30.", "Sadeleştirince 7/15 olur. (7/8 kızların erkeklere oranıdır, olasılık değildir.)"],
    "Olasılıkta payda her zaman tüm durumların sayısıdır, diğer grubun sayısı değil.");
  q("mat-8-olasilik", 2, "Aşağıdaki olaylardan hangisi imkânsız olaydır?",
    ["Bir zar atıldığında üst yüze 7 gelmesi", "Madeni bir para atıldığında yazı gelmesi", "Bir zar atıldığında üst yüze çift sayı gelmesi", "Bir zar atıldığında üst yüze 6'dan küçük bir sayı gelmesi"], "A",
    ["İmkânsız olayın olasılığı 0'dır; hiçbir zaman gerçekleşmez.", "Zarda 1'den 6'ya kadar sayılar bulunur; 7 gelmesi mümkün değildir.", "Yazı gelmesi 1/2, çift sayı gelmesi 1/2, 6'dan küçük gelmesi 5/6 olasılıklıdır."],
    "Olasılık 0 → imkânsız, 1 → kesin olay. Diğer bütün olayların olasılığı 0 ile 1 arasındadır.");
  q("mat-8-olasilik", 3, "Üzerinde 1'den 20'ye kadar sayılar yazılı 20 kart bir torbaya konuyor. Torbadan rastgele bir kart çekiliyor.\nÇekilen kartın üzerindeki sayının 3'ün katı olma olasılığı kaçtır?",
    ["3/10", "1/3", "7/20", "1/4"], "A",
    ["1 ile 20 arasındaki 3'ün katları: 3, 6, 9, 12, 15, 18. Toplam 6 sayı.", "Tüm durumların sayısı 20.", "Olasılık 6/20 = 3/10."],
    "Katları sayarken son sayıyı aşmamaya dikkat et: 21 bu aralıkta değildir.");

  q("mat-8-cebirsel", 2, "x² − 9 ifadesinin çarpanlarına ayrılmış biçimi aşağıdakilerden hangisidir?",
    ["(x − 3)(x + 3)", "(x − 3)²", "(x + 3)²", "(x − 9)(x + 1)"], "A",
    ["x² − 9 iki kare farkıdır: x² − 3².", "İki kare farkı özdeşliği: a² − b² = (a − b)(a + b).", "Sonuç (x − 3)(x + 3)."],
    "Ortada x'li terim yoksa ve iki terim de tam kareyse iki kare farkını düşün.");
  q("mat-8-cebirsel", 3, "2x(x − 3) − (x² − 5x) ifadesinin en sade biçimi aşağıdakilerden hangisidir?",
    ["x² − x", "x² − 11x", "3x² − x", "x² + x"], "A",
    ["Önce çarpalım: 2x(x − 3) = 2x² − 6x.", "Parantezin önündeki eksiyi dağıtalım: −(x² − 5x) = −x² + 5x.", "Benzer terimleri toplayalım: 2x² − x² = x² ve −6x + 5x = −x. Sonuç x² − x."],
    "Parantezin önünde eksi varsa içerideki bütün terimlerin işareti değişir.");
  q("mat-8-cebirsel", 3, "Kenar uzunlukları (x + 5) cm ve (x − 2) cm olan dikdörtgen biçimindeki bir kartondan, bir kenarı x cm olan kare biçiminde bir parça kesilip çıkarılıyor.\nKartonun kalan kısmının alanı kaç cm²dir?",
    ["3x − 10", "3x + 10", "2x² + 3x − 10", "7x − 10"], "A",
    ["Dikdörtgenin alanı: (x + 5)(x − 2) = x² − 2x + 5x − 10 = x² + 3x − 10.", "Kesilen karenin alanı: x².", "Kalan alan: (x² + 3x − 10) − x² = 3x − 10."],
    "Çarpımda dört terimi de yaz (x · x, x · (−2), 5 · x, 5 · (−2)), sonra benzerleri topla.");

  // ===================== FEN BİLİMLERİ =====================
  q("fen-8-mevsimler", 2, "21 Aralık tarihi ile ilgili aşağıdakilerden hangisi doğrudur?",
    ["Güney Yarım Küre'de yaz mevsimi başlar.", "Kuzey Yarım Küre'de yılın en uzun gündüzü yaşanır.", "Güneş ışınları Yengeç Dönencesi'ne dik gelir.", "Ekvator'da gece, gündüzden daha uzun olur."], "A",
    ["21 Aralık'ta Güneş ışınları Oğlak Dönencesi'ne, yani Güney Yarım Küre'ye dik gelir.", "Bu yüzden Güney Yarım Küre'de yaz, Kuzey Yarım Küre'de kış başlar; Kuzey'de en uzun gece yaşanır.", "Ekvator'da yıl boyunca gece ve gündüz süreleri eşittir."],
    "Yarım kürelerde mevsimler her zaman zıttır: Kuzey'de kış başlarken Güney'de yaz başlar.");
  q("fen-8-mevsimler", 2, "21 Mart ve 23 Eylül tarihlerinde aşağıdakilerden hangisi gerçekleşir?",
    ["Dünya'nın her yerinde gece ve gündüz süreleri birbirine eşit olur.", "Güneş ışınları Oğlak Dönencesi'ne dik gelir.", "Kuzey Yarım Küre'de yılın en kısa gecesi yaşanır.", "Kutuplarda 24 saat gece yaşanır."], "A",
    ["Bu tarihlerde Güneş ışınları Ekvator'a dik gelir; bunlara ekinoks tarihleri denir.", "Aydınlanma çizgisi iki kutuptan geçtiği için her yerde gece ve gündüz yaklaşık 12'şer saat olur.", "Oğlak Dönencesi'ne dik geliş 21 Aralık'ta, Kuzey'de en kısa gece 21 Haziran'dadır; kutuplarda ise bu tarihlerde gece-gündüz eşitlenir."],
    "Ekinoks = eşit gece. 21 Mart ve 23 Eylül'de ışınlar Ekvator'a dik gelir.");
  q("fen-8-mevsimler", 2, "Türkiye'de yaz mevsimi yaşanırken Güney Yarım Küre'de bulunan Avustralya'da hangi mevsim yaşanır?",
    ["Kış", "Yaz", "İlkbahar", "Sonbahar"], "A",
    ["Türkiye Kuzey Yarım Küre'de, Avustralya Güney Yarım Küre'dedir.", "Eksen eğikliği nedeniyle yarım kürelerde aynı anda zıt mevsimler yaşanır.", "Türkiye'de yaz varken Avustralya'da kış yaşanır."],
    "Zıt eşleşmeler: yaz ↔ kış, ilkbahar ↔ sonbahar.");

  q("fen-8-iklim", 2, "İklim olaylarını inceleyen bilim insanına ne ad verilir?",
    ["Klimatolog", "Meteorolog", "Jeolog", "Astronom"], "A",
    ["İklimi inceleyen bilim dalına klimatoloji, bu alanda çalışan bilim insanına klimatolog denir.", "Meteorolog hava durumunu, yani kısa süreli hava olaylarını inceler.", "Jeolog yer kabuğunu ve kayaçları, astronom ise gök cisimlerini inceler."],
    "Hava durumu → meteoroloji → meteorolog; iklim → klimatoloji → klimatolog.");
  q("fen-8-iklim", 2, "Rüzgârın oluşmasının temel nedeni aşağıdakilerden hangisidir?",
    ["İki bölge arasındaki hava basıncı farkı", "Ay'ın Dünya etrafında dolanması", "Bulutların birbirine çarpması", "Yağmurun yağması"], "A",
    ["Farklı ısınan yerlerde hava basıncı da farklı olur.", "Hava, basıncın yüksek olduğu yerden alçak olduğu yere doğru hareket eder; bu yatay hava hareketine rüzgâr denir.", "Ay'ın dolanması gel-gitle ilgilidir; bulutlar ve yağmur rüzgârın nedeni değildir."],
    "Rüzgâr her zaman yüksek basınçtan alçak basınca eser; basınç farkı arttıkça rüzgârın hızı artar.");
  q("fen-8-iklim", 3, "Aşağıdakilerden hangisi küresel iklim değişikliğinin sonuçlarından biri değildir?",
    ["Kutuplardaki buzulların genişlemesi", "Deniz seviyesinin yükselmesi", "Bazı bölgelerde kuraklığın artması", "Sel ve fırtına gibi aşırı hava olaylarının sıklaşması"], "A",
    ["Küresel iklim değişikliğinde Dünya'nın ortalama sıcaklığı artar.", "Sıcaklık artınca buzullar erir, deniz seviyesi yükselir, kuraklık ve aşırı hava olayları artar.", "Buzulların genişlemesi ise ısınmanın tersidir; bu yüzden küresel iklim değişikliğinin sonucu değildir."],
    "Olumsuz köklü sorularda “bu olay sıcaklığın artmasıyla uyumlu mu?” diye sor.");

  q("fen-8-dna", 2, "Bir nükleotidin yapısında aşağıdakilerden hangisi bulunmaz?",
    ["Amino asit", "Fosfat", "Şeker", "Organik baz"], "A",
    ["Nükleotit üç bölümden oluşur: fosfat, şeker (deoksiriboz) ve organik baz.", "Amino asit ise proteinlerin yapı birimidir; nükleotidin yapısında yer almaz.", "Bu yüzden nükleotitte bulunmayan, amino asittir."],
    "Nükleotit = fosfat + şeker + baz. Dört baz: adenin, timin, guanin, sitozin.");
  q("fen-8-dna", 2, "DNA'nın kendini eşlemesi aşağıdaki olaylardan hangisinden önce gerçekleşir?",
    ["Hücre bölünmesi", "Sindirim", "Fotosentez", "Terleme"], "A",
    ["DNA eşlenmesi, bir DNA molekülünün kendisinin aynısını oluşturmasıdır.", "Hücre bölünmeden önce DNA eşlenir; böylece oluşan yeni hücrelerin her biri aynı kalıtsal bilgiyi alır.", "Sindirim, fotosentez ve terleme DNA eşlenmesi gerektiren olaylar değildir."],
    "Eşlenme → bölünme. Yeni hücreler aynı DNA'yı taşır.");
  q("fen-8-dna", 3, "Nükleotit, gen, DNA ve kromozom kavramlarının küçükten büyüğe doğru sıralanışı aşağıdakilerden hangisidir?",
    ["Nükleotit – Gen – DNA – Kromozom", "Gen – Nükleotit – DNA – Kromozom", "Kromozom – DNA – Gen – Nükleotit", "Nükleotit – DNA – Gen – Kromozom"], "A",
    ["En küçük birim nükleotittir; nükleotitler art arda dizilerek DNA'yı oluşturur.", "Gen, DNA üzerinde belli bir özelliği belirleyen nükleotit dizisidir; yani DNA'nın bir parçasıdır.", "DNA özel proteinlerle birleşip kısalarak kromozomu oluşturur. Sıralama: nükleotit, gen, DNA, kromozom."],
    "Gen, DNA'nın bir bölümüdür; bu yüzden DNA'dan küçüktür.");

  q("fen-8-kalitim", 2, "Bir canlının gözle görülebilen ve dışarıdan gözlenebilen özelliklerinin tamamına ne ad verilir?",
    ["Fenotip", "Genotip", "Gen", "Alel"], "A",
    ["Canlının dışarıdan görülen özellikleri, örneğin göz rengi ya da boy uzunluğu, fenotiptir.", "Genotip ise bu özellikleri belirleyen genlerin yapısıdır (örneğin Aa).", "Gen kalıtım birimidir; alel ise bir genin farklı biçimleridir."],
    "Fenotip = görünüş; genotip = genlerin harflerle gösterimi.");
  q("fen-8-kalitim", 2, "Bezelyelerde uzun boy (U), kısa boya (u) baskındır. Homozigot uzun boylu (UU) bir bezelye ile kısa boylu (uu) bir bezelye çaprazlanıyor.\nOluşacak bezelyelerin yüzde kaçı uzun boylu olur?",
    ["%100", "%75", "%50", "%25"], "A",
    ["Çaprazlama UU × uu. Birinci bezelye yalnızca U, ikinci yalnızca u verebilir.", "Oluşacak bütün bezelyelerin genotipi Uu olur.", "Uu bireylerde baskın U geni etkisini gösterdiği için hepsi, yani %100'ü uzun boyludur."],
    "Homozigot baskın × homozigot çekinik çaprazlamasında bütün yavrular heterozigot olur ve baskın özelliği gösterir.");
  q("fen-8-kalitim", 3, "Akraba evliliklerinde kalıtsal hastalıkların görülme olasılığının artmasının temel nedeni aşağıdakilerden hangisidir?",
    ["Akrabaların aynı çekinik geni taşıma olasılığının yüksek olması", "Akrabaların hiç ortak geni bulunmaması", "Kalıtsal hastalıkların çevre koşullarıyla oluşması", "Baskın genlerin akrabalarda etkisini kaybetmesi"], "A",
    ["Pek çok kalıtsal hastalık çekinik genlerle taşınır; hastalığın görülmesi için iki çekinik gen gerekir.", "Akrabalar ortak atalardan gelen benzer genleri taşır; aynı çekinik geni taşıma olasılıkları yüksektir.", "Bu yüzden çocuğun iki çekinik geni birden alma olasılığı artar. Akrabaların ortak genleri vardır; hastalık çevre koşullarından kaynaklanmaz."],
    "Kalıtsal hastalık + akraba evliliği sorularında anahtar kavram “aynı çekinik gen”dir.");

  q("fen-8-mutasyon", 2, "Aşağıdakilerden hangisi mutasyona neden olabilecek etmenlerdendir?",
    ["Radyasyon ve bazı kimyasal maddeler", "Düzenli spor yapmak", "Bol su içmek", "Dengeli beslenmek"], "A",
    ["Mutasyon, DNA'nın yapısında meydana gelen kalıcı değişikliklerdir.", "Radyasyon, X ışınları, bazı kimyasal maddeler ve aşırı morötesi ışınlar DNA'ya zarar verebilir.", "Spor yapmak, su içmek ve dengeli beslenmek DNA'yı değiştirmez; sağlıklı yaşamın parçalarıdır."],
    "Mutasyon etkenleri: radyasyon, X ışını, morötesi ışın, bazı kimyasallar ve ani sıcaklık değişimleri.");
  q("fen-8-mutasyon", 3, "Aynı genetik yapıya sahip tek yumurta ikizlerinden biri farklı beslenme ve yaşam koşulları nedeniyle diğerinden daha uzun boylu olmuştur.\nBu durum aşağıdakilerden hangisine örnektir?",
    ["Modifikasyon", "Mutasyon", "Adaptasyon", "Çaprazlama"], "A",
    ["Tek yumurta ikizlerinin genleri aynıdır.", "Boy farkı genlerden değil, beslenme ve yaşam koşullarından, yani çevreden kaynaklanıyor.", "Çevre etkisiyle oluşan ve genleri değiştirmeyen bu değişim modifikasyondur; kalıtsal değildir."],
    "Genler aynı, görünüş farklıysa çevre etkisi vardır: modifikasyon.");
  q("fen-8-mutasyon", 3, "Çölde yaşayan bazı bitkilerin yapraklarının diken biçiminde olması su kaybını azaltır.\nBu özellik aşağıdakilerden hangisine örnektir?",
    ["Adaptasyon", "Modifikasyon", "Mutasyon", "Eşlenme"], "A",
    ["Dikenli yapraklar, bitkinin buharlaşma yüzeyini küçültür ve su kaybını azaltır.", "Bu özellik bitkinin kurak ortamda yaşamını sürdürmesini sağlar ve kalıtsaldır.", "Ortama uyum sağlayan kalıtsal özelliklere adaptasyon denir."],
    "Adaptasyon soruları genellikle “bu ortamda yaşamasını sağlar” ifadesiyle gelir.");

  q("fen-8-basinc", 2, "Kayakçıların karda uzun ve geniş kayaklar kullanmasının temel amacı aşağıdakilerden hangisidir?",
    ["Yüzey alanını artırarak kara uygulanan basıncı azaltmak", "Ağırlıklarını artırmak", "Kara uygulanan basıncı artırmak", "Hızlarını azaltmak"], "A",
    ["Katı basıncı, ağırlık ile doğru, yüzey alanı ile ters orantılıdır.", "Kayaklar yere değen yüzey alanını büyütür; ağırlık değişmediği için basınç azalır.", "Basınç azaldığı için kayakçı karın içine batmaz."],
    "Yüzey alanı arttırılarak basıncın azaltıldığı örnekler: kar ayakkabısı, kayak, tankların paletleri, deve ayağı.");
  q("fen-8-basinc", 3, "Barajların duvarlarının alt kısımlarının üst kısımlarından daha kalın yapılmasının nedeni aşağıdakilerden hangisidir?",
    ["Derinlik arttıkça sıvı basıncının artması", "Suyun yoğunluğunun yüzeyde daha büyük olması", "Sıvı basıncının derinliğe bağlı olmaması", "Açık hava basıncının barajın alt kısmında daha az olması"], "A",
    ["Sıvı basıncı derinlik arttıkça artar.", "Barajın alt kısmındaki su, duvara üst kısımdakinden çok daha büyük bir basınç uygular.", "Bu büyük basınca dayanabilmesi için duvarın alt kısmı daha kalın yapılır."],
    "Sıvı basıncı derinlikle doğru orantılıdır: dalgıçların kulak ağrısı, barajlar, su kulesi örnekleri.");
  q("fen-8-basinc", 3, "Kapalı bir kaptaki sıvıya uygulanan basınç, sıvı tarafından her yöne aynen iletilir.\nAşağıdakilerden hangisi bu ilkeden yararlanılarak çalışır?",
    ["Otomobillerin hidrolik fren sistemi", "Pipetle meyve suyu içmek", "Kar ayakkabısı", "Bıçağın keskin olması"], "A",
    ["Verilen ilke Pascal ilkesidir ve kapalı kaptaki sıvılar için geçerlidir.", "Hidrolik frenlerde pedala uygulanan basınç, fren sıvısı aracılığıyla tekerleklere iletilir.", "Pipet açık hava basıncıyla, kar ayakkabısı ve keskin bıçak ise katı basıncıyla ilgilidir."],
    "Pascal ilkesi örnekleri: hidrolik fren, hidrolik kriko, berber koltuğu, iş makineleri.");

  q("fen-8-periyodik", 2, "Aşağıdakilerden hangisi metallerin ortak özelliklerindendir?",
    ["Isı ve elektriği iyi iletirler.", "Kırılgan ve mat görünümlüdürler.", "Oda sıcaklığında hepsi gaz hâlindedir.", "Tel ve levha hâline getirilemezler."], "A",
    ["Metaller parlak görünümlüdür, ısı ve elektriği iyi iletir.", "Tel ve levha hâline getirilebilirler; esnek ve dövülebilirdirler.", "Kırılganlık ve mat görünüm ametallerin özelliğidir; metallerin çoğu oda sıcaklığında katıdır (cıva sıvıdır)."],
    "Metal: parlak, iletken, işlenebilir. Ametal: mat, yalıtkan, kırılgan.");
  q("fen-8-periyodik", 2, "Periyodik sistemde yatay sıralara ne ad verilir?",
    ["Periyot", "Grup", "Bileşik", "Karışım"], "A",
    ["Periyodik sistemde yatay sıralara periyot, dikey sütunlara grup denir.", "Periyodik sistemde 7 periyot ve 18 grup vardır.", "Bileşik ve karışım ise maddenin çeşitleridir; periyodik sistemin bölümleri değildir."],
    "Periyot yatay (satır), grup dikey (sütun). Aynı gruptakilerin kimyasal özellikleri benzerdir.");
})(window.ROTA);
