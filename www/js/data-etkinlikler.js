/* Çalışma etkinlikleri (ortak formatta "game" kaydı; docs/data-formats.md §3).
   8. sınıf öğrencisi için çocukça oyun yerine okuma-anlama, tekrar ve süre yönetimi odaklı etkinlikler.
   Türler: reading (Günün Paragrafı), flashcards (Kavram Kartları), matching, trueFalse, ordering (Zaman Çizelgesi),
   fillBlank (Cümle Tamamlama), speedRace (Hız Turu). */
(function (R) {
  // ---------- Günün Paragrafı: okuma anlama + okuma hızı ----------
  R.game({ id: "act-read-01", type: "reading", topicId: "trk-8-paragraf", title: "Uykunun Gizli Gücü", timeLimitSeconds: 0, xpReward: 25, payload: {
    text: "Sınav dönemlerinde birçok öğrenci daha fazla çalışabilmek için uykusundan feda eder. Oysa araştırmalar, gün içinde öğrenilen bilgilerin büyük kısmının uyku sırasında kalıcı belleğe aktarıldığını gösteriyor. Beyin, gece boyunca gün içinde edinilen bilgileri bir arşivci gibi düzenler; önemli olanları güçlendirir, gereksiz olanları ayıklar. Yeterince uyumayan bir öğrenci, gün içinde saatlerce çalışsa bile bu bilgilerin önemli bir bölümünü ertesi gün hatırlamakta zorlanır. Uzmanlar, 13-14 yaşındaki gençlerin her gece sekiz ila on saat uyumasını öneriyor. Ayrıca yatmadan önce ekranlara bakmanın uykuya dalmayı zorlaştırdığını hatırlatıyorlar. Kısacası iyi bir uyku, çalışmanın rakibi değil, en güçlü yardımcısıdır.",
    questions: [
      { stem: "Bu metnin ana düşüncesi aşağıdakilerden hangisidir?", options: ["Sınav döneminde uyku süresi azaltılmalıdır.", "Yeterli uyku, öğrenilenlerin kalıcı olmasına yardım eder.", "Gençler ekran karşısında daha çok vakit geçirmelidir.", "Beyin yalnızca gündüz çalışır."], correctKey: "B", explanation: "Son cümle ana düşünceyi özetler: iyi uyku çalışmanın en güçlü yardımcısıdır." },
      { stem: "Metinde beyin neye benzetilmiştir?", options: ["Bir kütüphaneciye", "Bir arşivciye", "Bir bilgisayara", "Bir öğretmene"], correctKey: "B", explanation: "'Beyin ... bir arşivci gibi düzenler' ifadesinde benzetme vardır." },
      { stem: "Metne göre aşağıdakilerden hangisi uykuya dalmayı zorlaştırır?", options: ["Kitap okumak", "Erken yatmak", "Yatmadan önce ekrana bakmak", "Gün içinde çalışmak"], correctKey: "C", explanation: "Metinde yatmadan önce ekranlara bakmanın uykuya dalmayı zorlaştırdığı belirtilir." }
    ] } });
  R.game({ id: "act-read-02", type: "reading", topicId: "trk-8-paragraf", title: "Bir Köprünün Hikâyesi", timeLimitSeconds: 0, xpReward: 25, payload: {
    text: "Yüzyıllar önce iki köyü ayıran hırçın bir nehir vardı. Köylüler karşı kıyıya geçmek için günlerce yol yürür, yağmurlu mevsimlerde birbirlerinden tamamen kopardı. Bir gün genç bir taş ustası, nehrin en dar yerine bir köprü yapmaya karar verdi. İlk denemesinde sel, kurduğu iskeleyi alıp götürdü. İkinci denemesinde taşlar yeterince sağlam değildi. Köylüler onunla alay etmeye başladı. Usta pes etmedi; her başarısızlıktan sonra neyi yanlış yaptığını not etti, sel sularının yükseldiği zamanları gözledi ve daha dayanıklı taşlar aradı. Üçüncü yılın sonunda köprü tamamlandı. Bugün o köprü hâlâ ayakta ve iki köyün insanları her bayram köprünün üzerinde buluşuyor.",
    questions: [
      { stem: "Bu metinde asıl vurgulanan düşünce hangisidir?", options: ["Köprüler en dar yerlere yapılmalıdır.", "Kararlılık ve hatalardan ders çıkarmak başarıya götürür.", "Taş ustalığı zor bir meslektir.", "Köylüler yardımlaşmayı sevmez."], correctKey: "B", explanation: "Usta her başarısızlıktan ders çıkararak hedefine ulaşır; metin kararlılığı vurgular." },
      { stem: "Ustanın başarısızlıklardan sonra yaptıkları arasında aşağıdakilerden hangisi yoktur?", options: ["Hatalarını not etmek", "Sel zamanlarını gözlemlemek", "Daha dayanıklı taşlar aramak", "Köylülerden para toplamak"], correctKey: "D", explanation: "Metinde para toplamaktan söz edilmez." },
      { stem: "Metnin son cümlesinden hangisi çıkarılabilir?", options: ["Köprü yıkılmıştır.", "Köprü iki köy arasında bağ kurmuştur.", "Köylüler bayramları kutlamaz.", "Usta köyden ayrılmıştır."], correctKey: "B", explanation: "İki köyün insanlarının köprüde buluşması, köprünün onları birbirine bağladığını gösterir." }
    ] } });
  R.game({ id: "act-read-03", type: "reading", topicId: "trk-8-paragraf", title: "Plastiksiz Bir Hafta", timeLimitSeconds: 0, xpReward: 25, payload: {
    text: "Bir okulun sekizinci sınıf öğrencileri, bir hafta boyunca tek kullanımlık plastik kullanmamaya karar verdi. İlk gün işler hiç de kolay değildi; kantindeki içeceklerin çoğu plastik şişedeydi, atıştırmalıklar plastik paketlerdeydi. Öğrenciler evden matara ve beslenme kabı getirmeye başladı. Üçüncü gün kantin, öğrencilerin isteği üzerine cam şişede içecek satmaya başladı. Hafta sonunda sınıf, normalde bir haftada yaklaşık iki yüz plastik ambalajı çöpe attığını hesapladı. Öğretmenleri bu sonucu bir grafikle okul panosuna astı. Grafiği gören diğer sınıflar da projeye katılmak istedi. Küçük bir sınıf etkinliği, kısa sürede bütün okulu etkileyen bir harekete dönüştü.",
    questions: [
      { stem: "Metinde anlatılan olayın sonucu hangisidir?", options: ["Kantin kapatılmıştır.", "Proje başka sınıflara da yayılmıştır.", "Öğrenciler projeden vazgeçmiştir.", "Plastik kullanımı artmıştır."], correctKey: "B", explanation: "Grafiği gören diğer sınıflar da projeye katılmak istemiştir." },
      { stem: "Metne göre kantin hangi gün değişiklik yapmıştır?", options: ["İlk gün", "İkinci gün", "Üçüncü gün", "Hafta sonu"], correctKey: "C", explanation: "'Üçüncü gün kantin ... cam şişede içecek satmaya başladı.'" },
      { stem: "Bu metne en uygun başlık hangisidir?", options: ["Kantindeki Yiyecekler", "Küçük Bir Adımın Büyük Etkisi", "Grafik Çizmeyi Öğreniyoruz", "Okul Panosu"], correctKey: "B", explanation: "Metin, küçük bir sınıf etkinliğinin bütün okulu etkilemesini anlatır." }
    ] } });
  R.game({ id: "act-read-04", type: "reading", topicId: "trk-8-paragraf", title: "Göç Eden Kuşlar", timeLimitSeconds: 0, xpReward: 25, payload: {
    text: "Her sonbahar milyonlarca kuş, binlerce kilometre uzaklıktaki sıcak bölgelere göç eder. Türkiye, Avrupa ile Afrika arasındaki göç yollarının üzerinde bulunduğu için bu yolculuğun önemli duraklarından biridir. Leylekler ve yırtıcı kuşlar, enerji harcamamak için kanat çırpmak yerine yükselen sıcak hava akımlarını kullanır. Bu akımlar denizlerin üzerinde oluşmadığı için kuşlar uzun deniz geçişlerinden kaçınır ve boğazların üzerinden geçmeyi tercih eder. İstanbul Boğazı'nda ve Hatay'daki Belen Geçidi'nde her yıl yüz binlerce kuş gözlemlenir. Kuş gözlemcileri saydıkları kuşları kaydederek bilim insanlarına türlerin sayısındaki değişimler hakkında önemli bilgiler sağlar.",
    questions: [
      { stem: "Metne göre kuşlar uzun deniz geçişlerinden neden kaçınır?", options: ["Denizde yiyecek bulamadıkları için", "Yükselen sıcak hava akımları denizlerin üzerinde oluşmadığı için", "Deniz üzerinde rüzgâr olmadığı için", "Kuşlar suyu sevmediği için"], correctKey: "B", explanation: "Metinde sıcak hava akımlarının denizlerde oluşmadığı açıkça belirtilir." },
      { stem: "Metinde aşağıdakilerden hangisine değinilmemiştir?", options: ["Türkiye'nin göç yolları üzerindeki konumuna", "Kuş gözlemcilerinin bilime katkısına", "Kuşların göç ederken ne yediklerine", "Leyleklerin enerji tasarrufu yöntemine"], correctKey: "C", explanation: "Göç sırasında beslenmeden söz edilmez." },
      { stem: "Metnin türü aşağıdakilerden hangisine daha yakındır?", options: ["Bilgilendirici metin", "Masal", "Şiir", "Mektup"], correctKey: "A", explanation: "Metin bir konuda nesnel bilgi verir; bilgilendirici metindir." }
    ] } });

  // ---------- Kavram Kartları (aralıklı tekrar) ----------
  R.game({ id: "act-cards-fen-dna", type: "flashcards", topicId: "fen-8-dna", title: "DNA ve Kalıtım Kavramları", timeLimitSeconds: 0, xpReward: 15, payload: { cards: [
    { front: "Nükleotid", back: "DNA'nın yapı birimi: fosfat + şeker (deoksiriboz) + organik baz" },
    { front: "Gen", back: "DNA'nın belirli bir özelliği belirleyen bölümü" },
    { front: "Kromozom", back: "DNA'nın proteinlerle paketlenmiş hâli; insan vücut hücresinde 46 tane" },
    { front: "Homozigot", back: "Bir özellik için aynı genleri taşıyan birey (AA veya aa), saf döl" },
    { front: "Heterozigot", back: "Bir özellik için farklı genleri taşıyan birey (Aa), melez" },
    { front: "Fenotip", back: "Dışarıdan gözlenebilen özellik (göz rengi, tohum şekli)" },
    { front: "Modifikasyon", back: "Çevre etkisiyle oluşan, kalıtsal olmayan değişim" },
    { front: "Adaptasyon", back: "Ortamda hayatta kalma şansını artıran kalıtsal özellik" }
  ] } });
  R.game({ id: "act-cards-ink", type: "flashcards", topicId: "ink-8-kongreler", title: "Millî Mücadele Kavramları", timeLimitSeconds: 0, xpReward: 15, payload: { cards: [
    { front: "Manda ve himaye", back: "Bir devletin başka bir devletin koruması ve yönetimi altına girmesi; Millî Mücadele'de reddedildi" },
    { front: "Heyet-i Temsiliye", back: "Erzurum'da seçilen, Sivas'ta tüm yurdu temsil eden yürütme kurulu" },
    { front: "Kuvâ-yi Millîye", back: "İşgallere karşı halkın kurduğu düzensiz direniş birlikleri" },
    { front: "Misak-ı Millî", back: "Son Osmanlı Mebusan Meclisi'nin kabul ettiği millî and (28 Ocak 1920)" },
    { front: "Tekâlif-i Millîye", back: "Sakarya öncesinde ordunun ihtiyaçları için halktan yardım istenen emirler" },
    { front: "Gümrü Antlaşması", back: "TBMM'nin imzaladığı ilk uluslararası antlaşma (1920)" }
  ] } });
  R.game({ id: "act-cards-ing", type: "flashcards", topicId: "ing-8-phone", title: "Phone & Internet Words", timeLimitSeconds: 0, xpReward: 15, payload: { cards: [
    { front: "hold on", back: "beklemek (telefonda)" }, { front: "hang up", back: "telefonu kapatmak" },
    { front: "call back", back: "geri aramak" }, { front: "leave a message", back: "mesaj bırakmak" },
    { front: "sign up", back: "kaydolmak" }, { front: "download", back: "indirmek" },
    { front: "cyberbullying", back: "siber zorbalık" }, { front: "search engine", back: "arama motoru" }
  ] } });

  // ---------- Kavram Eşleştirme ----------
  R.game({ id: "act-match-fen-basinc", type: "matching", topicId: "fen-8-basinc", title: "Basınç: Durum ve Açıklama", timeLimitSeconds: 90, xpReward: 20, payload: { pairs: [
    { left: "Kar ayakkabısı", right: "Yüzey alanını artırıp basıncı azaltır" },
    { left: "Bıçağın bilenmesi", right: "Yüzey alanını azaltıp basıncı artırır" },
    { left: "Baraj tabanının kalın olması", right: "Sıvı basıncı derinlikle artar" },
    { left: "Hidrolik fren", right: "Sıvılar basıncı her yöne iletir" },
    { left: "Dağda suyun erken kaynaması", right: "Yükseklik arttıkça açık hava basıncı azalır" }
  ] } });
  R.game({ id: "act-match-tr-sanat", type: "matching", topicId: "trk-8-soz-sanatlari", title: "Söz Sanatı Eşleştirme", timeLimitSeconds: 90, xpReward: 20, payload: { pairs: [
    { left: "Ay, gökyüzünde gümüş bir tabak gibiydi.", right: "Benzetme" },
    { left: "Rüzgâr pencereye 'Aç beni!' diye seslendi.", right: "Konuşturma" },
    { left: "Yorgun sokak lambaları uykuya dalmıştı.", right: "Kişileştirme" },
    { left: "Bir ağladı, dereler taştı.", right: "Abartma" }
  ] } });

  // ---------- Doğru mu, Yanlış mı? ----------
  R.game({ id: "act-tf-mevsim", type: "trueFalse", topicId: "fen-8-mevsimler", title: "Mevsimler: Hızlı Kontrol", timeLimitSeconds: 60, xpReward: 15, payload: { statements: [
    { text: "Mevsimler Dünya'nın Güneş'e yaklaşıp uzaklaşmasıyla oluşur.", isTrue: false, explanation: "Mevsimler eksen eğikliği ve dolanım sonucunda oluşur." },
    { text: "21 Haziran'da Güneş ışınları Yengeç Dönencesi'ne dik gelir.", isTrue: true, explanation: "Kuzey Yarım Küre'de en uzun gündüz yaşanır." },
    { text: "Ekinoks tarihlerinde her yerde gece ve gündüz eşittir.", isTrue: true, explanation: "21 Mart ve 23 Eylül'de ışınlar Ekvator'a dik gelir." },
    { text: "Eğik gelen ışınlar birim alana daha fazla enerji bırakır.", isTrue: false, explanation: "Dik gelen ışınlar birim alana daha fazla enerji bırakır." },
    { text: "Türkiye'de kış yaşanırken Avustralya'da yaz yaşanır.", isTrue: true, explanation: "Yarım kürelerde mevsimler terstir." }
  ] } });
  R.game({ id: "act-tf-kader", type: "trueFalse", topicId: "din-8-kader", title: "Kader İnancı: Hızlı Kontrol", timeLimitSeconds: 60, xpReward: 15, payload: { statements: [
    { text: "Tevekkül, hiç çaba göstermeden sonucu beklemektir.", isTrue: false, explanation: "Tevekkül, gerekli çabayı gösterdikten sonra sonucu Allah'a bırakmaktır." },
    { text: "İnsan özgür iradesiyle yaptığı seçimlerden sorumludur.", isTrue: true, explanation: "Kader inancı sorumluluğu ortadan kaldırmaz." },
    { text: "Canlıların büyüyüp gelişmesi biyolojik yasalara örnektir.", isTrue: true, explanation: "Doğma, büyüme ve üreme biyolojik yasalardır." },
    { text: "Rızık yalnızca yiyecek ve içeceklerden oluşur.", isTrue: false, explanation: "Rızık, canlıların yararlandığı her şeydir: bilgi, sağlık, imkânlar." }
  ] } });

  // ---------- Zaman Çizelgesi (sıralama) ----------
  R.game({ id: "act-order-ink-1", type: "ordering", topicId: "ink-8-kongreler", title: "Kurtuluş Yolunda İlk Adımlar", timeLimitSeconds: 120, xpReward: 20, payload: { items: [
    "Mondros Ateşkes Antlaşması", "İzmir'in işgali", "Mustafa Kemal'in Samsun'a çıkışı", "Amasya Genelgesi", "Erzurum Kongresi", "Sivas Kongresi", "Misak-ı Millî", "TBMM'nin açılışı"
  ] } });
  R.game({ id: "act-order-ink-2", type: "ordering", topicId: "ink-8-istiklal", title: "Cephelerden Lozan'a", timeLimitSeconds: 120, xpReward: 20, payload: { items: [
    "Sevr Antlaşması", "Gümrü Antlaşması", "I. İnönü Muharebesi", "Kütahya-Eskişehir Muharebeleri", "Sakarya Meydan Muharebesi", "Büyük Taarruz", "Mudanya Ateşkes Antlaşması", "Lozan Barış Antlaşması"
  ] } });

  // ---------- Cümle Tamamlama ----------
  R.game({ id: "act-fill-ing", type: "fillBlank", topicId: "ing-8-friendship", title: "Complete the Dialogues", timeLimitSeconds: 0, xpReward: 15, payload: { sentences: [
    { text: "A: Would you like to come to my party? B: Sure, I'd ___ to.", blanks: [{ answer: "love", options: ["love", "hate", "mind"] }] },
    { text: "I'm sorry, I can't come. I ___ to study for my exam.", blanks: [{ answer: "have", options: ["have", "has", "having"] }] },
    { text: "First, boil the water. ___, add the pasta.", blanks: [{ answer: "Then", options: ["Then", "Finally", "Before"] }] },
    { text: "Could you tell him to call me ___?", blanks: [{ answer: "back", options: ["back", "up", "off"] }] },
    { text: "She can't ___ waiting in long queues.", blanks: [{ answer: "stand", options: ["stand", "enjoy", "prefer"] }] }
  ] } });
  R.game({ id: "act-fill-tr", type: "fillBlank", topicId: "trk-8-fiilimsiler", title: "Fiilimsi Ekleri", timeLimitSeconds: 0, xpReward: 15, payload: { sentences: [
    { text: "Eve gel___ seni arayacağım. (zarf-fiil)", blanks: [{ answer: "ince", options: ["ince", "en", "mek"] }] },
    { text: "Kitap oku___ en sevdiği uğraştı. (isim-fiil)", blanks: [{ answer: "mak", options: ["mak", "an", "arak"] }] },
    { text: "Bahçede koş___ çocuklar çok neşeliydi. (sıfat-fiil)", blanks: [{ answer: "an", options: ["an", "ıp", "ma"] }] },
    { text: "Gül___ yanımıza geldi. (zarf-fiil)", blanks: [{ answer: "erek", options: ["erek", "en", "me"] }] }
  ] } });

  // ---------- Hız Turu (LGS temposu: soru başına ortalama ~90 sn) ----------
  R.game({ id: "act-speed-mat", type: "speedRace", topicId: null, subject: "matematik", title: "Matematik Hız Turu", timeLimitSeconds: 0, xpReward: 30, payload: { questionIds: [], count: 8, secondsPerQuestion: 120 } });
  R.game({ id: "act-speed-fen", type: "speedRace", topicId: null, subject: "fen", title: "Fen Hız Turu", timeLimitSeconds: 0, xpReward: 30, payload: { questionIds: [], count: 8, secondsPerQuestion: 90 } });
  R.game({ id: "act-speed-trk", type: "speedRace", topicId: null, subject: "turkce", title: "Türkçe Hız Turu", timeLimitSeconds: 0, xpReward: 30, payload: { questionIds: [], count: 8, secondsPerQuestion: 80 } });

  // ---------- Rozetler (docs/data-formats.md §6) ----------
  [
    { id: "ilk-adim", title: "İlk Adım", description: "İlk sorunu çözdün. Rota başladı.", icon: "👣", condition: { type: "questions", value: 1 } },
    { id: "100-soru", title: "Yüzlük", description: "100 soru çözdün.", icon: "💯", condition: { type: "questions", value: 100 } },
    { id: "500-soru", title: "Soru Avcısı", description: "500 soru çözdün.", icon: "🎯", condition: { type: "questions", value: 500 } },
    { id: "3-gun-seri", title: "Isınma Turu", description: "3 gün üst üste çalıştın.", icon: "🔥", condition: { type: "streak", value: 3 } },
    { id: "7-gun-seri", title: "7 Gün Üst Üste", description: "Bir hafta boyunca her gün çalıştın.", icon: "📅", condition: { type: "streak", value: 7 } },
    { id: "30-gun-seri", title: "Alışkanlık Ustası", description: "30 gün üst üste çalıştın.", icon: "🏔️", condition: { type: "streak", value: 30 } },
    { id: "ilk-deneme", title: "İlk Deneme", description: "İlk tam LGS denemeni bitirdin.", icon: "📝", condition: { type: "exams", value: 1 } },
    { id: "5-deneme", title: "Prova Ustası", description: "5 tam deneme bitirdin.", icon: "🏁", condition: { type: "exams", value: 5 } },
    { id: "net-60", title: "60 Net", description: "Bir denemede 60 neti geçtin.", icon: "🚀", condition: { type: "examNet", value: 60 } },
    { id: "yanlis-avcisi", title: "Yanlış Avcısı", description: "Yanlış defterinden 20 soruyu düzelttin.", icon: "🧹", condition: { type: "wrongFixed", value: 20 } },
    { id: "kitap-kurdu", title: "Konu Kaşifi", description: "10 konu anlatımını okudun.", icon: "📚", condition: { type: "read", value: 10 } },
    { id: "etkinlik-10", title: "Aktif Öğrenci", description: "10 etkinlik tamamladın.", icon: "⚡", condition: { type: "games", value: 10 } },
    { id: "konu-ustasi", title: "Konu Ustası", description: "5 konuda 'güçlü' seviyeye ulaştın.", icon: "🏅", condition: { type: "topicsMastered", value: 5 } },
    { id: "seviye-5", title: "Odaklı", description: "5. seviyeye ulaştın.", icon: "🦉", condition: { type: "level", value: 5 } },
    { id: "seviye-10", title: "Efsane", description: "10. seviyeye ulaştın.", icon: "👑", condition: { type: "level", value: 10 } }
  ].forEach(function (b) { b.lottieFile = null; R.badge(b); });
})(window.ROTA);
