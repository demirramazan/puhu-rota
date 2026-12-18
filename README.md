# 🦉 Puhu Rota · LGS hazırlık

**8. sınıf öğrencileri için kişiye özel, ücretsiz ve reklamsız LGS hazırlık uygulaması.**

Puhu adlı baykuş öğrencinin hedef netine göre her gün küçük bir rota çizer: konu anlatımı, testler, LGS formatında denemeler, MEB'in geçmiş sınavları ve kara tahtada konuşarak anlatılan dersler. Hesap açmak gerekmez; bütün ilerleme telefonda kalır.

> **Durum:** Geliştirme sürümü. Android'de test APK'sıyla çalışıyor; Play Store'da henüz yok. iOS sürümü şimdilik planlanmıyor.

---

## Öne çıkanlar

- 🎯 **Kişisel rota:** hedef lise, hedef net ve günlük soru hedefine göre her gün 3 görev
- 📚 **6 ders, 32 konu, 424 özgün soru:** her konuda anlatım, test ve LGS ayarında zor sorular
- 🎬 **Puhu Anlatıyor:** Puhu konuyu kara tahtada kalemle yazarak ve konuşarak anlatır, sonunda soru sorar
- 📝 **Deneme Merkezi:** tam LGS denemesi (75 + 80 dk), ders ders net analizi ve **MEB formülüyle tahmini LGS puanı**
- 🏛 **MEB geçmiş sınavları:** 2020–2026 LGS kitapçıkları, optik form ve MEB cevap anahtarıyla puanlama
- ⚡ **Challenge:** Günün Challenge'ı, Zaman saldırısı, 3 can, Hayalet yarışı ve zayıf konu "boss"u; sorular kolaydan zora ilerler
- 🏆 **Sunucusuz sıralama:** sonucunu WhatsApp vb. ile paylaş, arkadaşlarının kodlarını yapıştır, günlük ve haftalık sıralamayı gör
- ✅ **Çalışma takibi:** izlenen videolar, çalışılan konular, pekişen konular ve "🔁 Tekrar zamanı"
- 📱 **Ana ekran widget'ı:** seri, LGS'ye kalan gün, Günün Challenge'ı ve bugünün görevleri
- 🤔 **Puhu'ya Sor:** yalnızca uygulamadaki konulardan cevap verir, uydurmaz; işlemleri adım adım çözer
- 👪 **Veli ekranı:** PIN ile açılır, çalışma özetini gösterir
- 🌗 **Göz yormayan tasarım:** Açık, Kâğıt ve Koyu tema, yazı boyutu, hareketi azaltma, sesli okuma

## Gizlilik

- Hesap, reklam, analiz ya da takip aracı yok.
- Profil ve ilerleme yalnızca cihazda saklanır (WebView `localStorage`). Widget verisi de cihazdadır.
- Sıralama sunucu kullanmaz: öğrenci kendi sonucunu kendi seçtiği uygulamayla paylaşır; arkadaşlarının kodları telefonunda karşılaştırılır.
- İnternet yalnızca şunlar için kullanılır: YouTube videoları (youtube-nocookie oynatıcısı), MEB'in resmî PDF kitapçıkları, telefonun sesli okuma motoru ve Google Play uygulama içi güncellemesi.
- Gizlilik politikası: [`docs/gizlilik.html`](docs/gizlilik.html) (KVKK aydınlatma metni dahil).

---

## Özellikler

### Kişisel rota (Bugün ekranı)
- Tanışma ekranında öğrenci adını, baykuş avatarını (8 renk, 6 aksesuar), hedef lisesini, hedef netini, günlük soru hedefini (5–500), haftada kaç gün çalışacağını, zorlandığı dersleri ve LGS tarihini seçer. Bir cihazda birden fazla profil olabilir.
- Bugün ekranı:
  - LGS geri sayımı, seri, seviye ve XP;
  - 3 görevlik günlük rota (günlük soru hedefi, konu çalışma, günün paragrafı). Büyük hedefler en fazla 20 soruluk setlere bölünür; aynı gün çözülen sorular tekrar gelmez;
  - haftalık hedef halkası, son deneme netinin hedefle karşılaştırması;
  - güçlendirilmesi gereken konular, tekrar zamanı gelen konular ve Challenge kartı.

### Dersler ve testler
- 6 ders (Türkçe, Matematik, Fen, İnkılap Tarihi, Din Kültürü, İngilizce), 32 konu anlatımı, 424 özgün soru. Doğru şıklar A–D arasında dengeli dağılır.
- Sınırsız soru üreteci: matematiğin 6 konusu, katı basıncı ve kalıtım (çaprazlama).
- Her konuda YouTube'da en çok izlenen anlatım ve soru çözümü videoları (yaklaşık 150 video ve liste). Videolar uygulama içinde youtube-nocookie oynatıcısıyla oynar; aynı anda tek video açık kalır.
- Test akışı: seç → **Kontrol et** → açıklama. Günün testi eksik konulara ve zorlanılan derslere göre ağırlıklı seçilir.
- Yanlış defteri: doğru çözülen soru defterden çıkar.

### Çalışma takibi (`www/js/takip.js`)
- **Video:** 1 dakika oynayınca "izlendi" sayılır; kartın altındaki düğmeyle elle işaretlenir ya da işaret kaldırılır.
- **Konu durumları:** ○ Başlanmadı → 📖 Çalışıldı → ✅ Pekişti → 🔁 Tekrar zamanı.
  - Çalışıldı: anlatımın sonu görülünce (sayfada en az 15 sn kalınmış olmalı), Puhu Anlatıyor dersi bitince ya da konunun videosu izlenince.
  - Pekişti: konu testinde güçlü seviyeye gelince.
  - Tekrar zamanı: 21 gün dokunulmayan konu; ana sayfada listelenir.
- MEB oturumlarında çözülenler ✓, net ve tarihle gösterilir; dokununca tekrar çözülür.

### Deneme Merkezi (`www/js/exam.js`)
- LGS formatında tam deneme (75 + 80 dk, oturum arası), zorlu deneme, sözel, sayısal ve mini deneme.
- Sınav ekranı sadedir: süre, soru haritası ve işaretleme var; maskot, animasyon ve konfeti yok.
- Sonuç ekranında ders ders D/Y/B/net, süre analizi, hedef farkı ve önce çalışılacak konular gösterilir.
- **Tahmini LGS puanı** (`www/js/data-lgs-puan.js`): altı testin tamamı çözülen denemelerde MEB kılavuzundaki formülle hesaplanır.
  - Ham puan = D − Y/3; SP = 10 × (HP − ortalama) / sapma + 50; katsayılar 4-4-4-1-1-1; MSP 100–500.
  - Ortalama ve sapma MEB'in 2022 raporundandır (daha yeni raporlarda bu tablo yok). Puan iki kesin noktaya göre ölçeklenir: tam yapan öğrenci 500, ortalama öğrenci 285,88.
  - Ekranda tahmin olduğu yazar. MEB yeni istatistik yayımlarsa yalnızca bu dosya güncellenir.

### MEB geçmiş sınavları
- 2020–2026 LGS kitapçıkları ile Nisan 2025 ve Şubat 2024 örnek soru paketleri.
- Kitapçık MEB'in kendi adresinden açılır; uygulama soruları kopyalamaz.
- Süre, kitapçık indikten sonra **Başla**'ya basınca başlar. Cevap anahtarı (PDF'nin son sayfası) sınav bitene kadar gösterilmez.
- Öğrenci cevaplarını kitapçığın üstünde açılan optik form paneline işler; bitirince MEB anahtarıyla puanlanır. Varsa çözüm videosu gösterilir.

### Challenge (`www/js/challenge.js`)
Sorular her seferinde değişir ve kolaydan zora ilerler. Kaybetmek XP götürmez.

| Mod | Kural |
|---|---|
| ⚡ Günün Challenge'ı | Tarihe göre seçilen 10 soru: 3 kolay, 4 orta, 3 zor; bir dersten en çok 3. Puan doğruluk, zorluk ve hızdan gelir. Seri tutulur; haftada bir günlük boşluk affedilir. |
| ⏱ Zaman saldırısı | 90 sn; doğru +5 sn, yanlış −10 sn. Doğru sayısı arttıkça zorluk artar. Rekor tutulur. |
| ❤️ 3 can | Üç yanlışta biter. Doğru sayısı arttıkça zorluk artar. |
| 👻 Hayalet yarışı | Geçmiş bir günün soruları, o günkü kendi puanına karşı. |
| 👾 Boss | Zayıf bir konudan kolaydan zora 10 soru. 8 doğru konuyu fetheder: Rotam haritasında 🏆, +50 XP. |

Her modun sonunda "Puhu yanlışlarımı çözsün" düğmesi yanlış soruları Puhu Anlatıyor'da adım adım çözdürür.

**Sunucusuz sıralama**
- Kod biçimi `YYAAGG-PUAN-AD-K`, örneğin `261217-1790-AYŞE-K`. Son harf kontrol harfidir ve yanlış yazılmış kodu yakalar. Eski `YYAAGG-PUAN-K` biçimi de okunur.
- "📤 Sonucumu paylaş" Android paylaş menüsünü açar (WhatsApp, Telegram, SMS…). Mesaj adı, puanı ve kodu içerir.
- Arkadaşların mesajları "Arkadaşlarının kodları" alanına olduğu gibi yapıştırılır; metindeki bütün geçerli kodlar bulunur. **Bugün** ve **Bu hafta** sıralaması telefonda oluşur ve 35 gün saklanır.
- Bugünü henüz çözmemiş öğrenciye, yapıştırdığı arkadaşıyla aynı sorularda yarışması önerilir.
- Sınır: kodlar cihazda doğrulanır; puan elle değiştirilmek istenirse engellenemez. Arkadaş grupları için tasarlanmıştır.

### Puhu Anlatıyor (`www/js/anlat.js`)
- Puhu kara tahtada konuyu cümle cümle konuşarak anlatır ve tahtaya yazar. Altyazı, süre, bölüm çizelgesi, hız (0,8× / 1× / 1,2×), ses ve altyazı açma-kapama var.
- Kalemle yazma: Puhu hangi kelimeyi söylüyorsa tahtada o kelime harf harf yazılır. Android okunan kelimenin konumunu bildirir (`onRangeStart` → `onTtsProgress`); bildirim yoksa tahmini süreye göre yazılır.
- Sonunda LGS tarzı soru sorar; ardından sohbet: "Anladım", "Tam anlamadım", "LGS'de nasıl çıkar?", yeni soru, konu videosu.
- İngilizce ifadeler İngiliz aksanıyla (en-GB), Türkçe açıklamalar Türkçe sesle okunur.
- Ekran kapanınca ya da uygulamadan çıkılınca ders duraklar, dönülünce kaldığı yerden sürer (`onAppState`). Ders oynarken ekran kapanmaz (`Android.keepAwake`).
- Tahta yazı tipi: El yazısı / Düz / Kitap (`device.boardFont`).
- Soru çözümü: soru → seçenekler → öğrencinin cevabı → adımlar → doğru cevap → sınav taktiği (`A.lesson.solve`).

### Puhu'ya Sor (`www/js/chat.js`)
- Yalnızca uygulamadaki konulardan cevap verir; bulamazsa "Bu konuyu uygulamada bulamadım" der.
- Sorunun ne istediğini anlar (tanım, fark, neden, örnek, LGS taktiği, soru isteme); "örnek ver", "anlamadım" gibi devam sorularını son konuyla cevaplar.
- İşlem önceliği, birinci dereceden denklem, yüzde, EBOB, EKOK, karekök, üslü sayı ve asal çarpan hesaplarını adım adım çözer.
- Sesle soru ve sesli okuma destekler.

### Etkinlikler
Günün Paragrafı (okuma hızı + anlama), Kavram Kartları (aralıklı tekrar), Kavram Eşleştirme, Doğru mu Yanlış mı?, Zaman Çizelgesi, Cümle Tamamlama, Hız Turu ve Odak Oturumu (15/25/40/50 dk).

### Rotam
Konu haritası (Başlanmadı / Eksik / Gelişiyor / Güçlü, ayrıca 🏆 fethedildi, 📖 çalışıldı, 🔁 tekrar zamanı), ders başarıları, deneme geçmişi ve 15 rozet.

### Ana ekran widget'ı (Android)
- Dosyalar: `RotaWidget.java`, `res/layout/widget_rota.xml`, `res/xml/widget_rota_info.xml`. Varsayılan boyut 4×2; büyütülüp küçültülebilir.
- Gösterdikleri: ad, 🔥 seri, LGS'ye kalan gün, Günün Challenge'ı (hazır ya da ✓ puan), bugünün görevleri (x/3) ve tekrar zamanı gelen bir konu.
- `www/js/widget.js` özeti kayıttan 1,2 sn sonra ve uygulamadan çıkarken `Android.widgetUpdate(json)` ile gönderir. Widget saatte bir yenilenir ve gün değişimini kendi hesaplar.
- Challenge satırı uygulamayı Challenge ekranında, widget'ın geri kalanı Bugün ekranında açar (`onNewIntent` → `onOpenTarget`). Sınav ya da challenge sürerken yönlendirme yapılmaz.
- Ekleme: ana ekranda boş yere basılı tut → Widget'lar → Puhu Rota.

### Profil, erişilebilirlik ve veli ekranı
- Göz yormayan palet (saf beyaz ve siyah yok); Açık, **Kâğıt** (sepya) ve Koyu tema; yazı boyutu, hareketi azaltma, ses, titreşim, sesli okuma hızı.
- **Veli ekranı** PIN ile açılır ve yalnızca özet gösterir.

---

## Teknoloji

| Katman | Ayrıntı |
|---|---|
| Web uygulaması | `www/`: çerçevesiz, sade HTML/CSS/JavaScript. Sıkı CSP; satır içi olay yöneticisi yok, tıklamalar `data-act` ile yönlendirilir. |
| Android | `Puhu-Rota-Android/`: Java WebView sarmalayıcı (`com.puhu.rota`), minSdk 26, targetSdk 36. Sesli okuma (TTS), sesle soru, PDF görüntüleme, uygulama içi güncelleme, widget ve paylaş menüsü köprüsü. |
| Veri | İçerik `www/js/data-*.js` dosyalarında; ilerleme cihazda `localStorage`'da. |
| Araçlar | `tools/`: Node.js betikleri (geliştirme sunucusu, içerik denetimi, video ve MEB bağlantı kontrolü, yayın taraması, simge üretimi). |

## Kurulum ve geliştirme

Gerekenler: Node.js 18+; Android için JDK 17+ (Android Studio'nun JBR'si yeterli) ve Android SDK.

Geliştirme sunucusu (http://localhost:5200):
```powershell
node tools/serve.js
```

Android test APK'sı:
```powershell
$env:JAVA_HOME = "C:\Program Files\Android\Android Studio\jbr"; cd Puhu-Rota-Android; .\gradlew.bat assembleDebug
```
Çıktı: `Puhu-Rota-Android/app/build/outputs/apk/debug/app-debug.apk`. Derleme sırasında `www/` uygulamanın içine kopyalanır.

Sürüm (release) derlemesi web kodunu küçültür ve önce yayın taramasını çalıştırır:
1. `tools` klasöründe bir kez `npm install` çalıştırın.
2. `Puhu-Rota-Android/keystore.properties.example` dosyasını `keystore.properties` olarak kopyalayıp **bu uygulama için oluşturulmuş** yükleme anahtarının bilgilerini yazın. Anahtar dosyaları (`keystore.properties`, `*.jks`) git'e girmez.
3. `Puhu-Rota-Android` klasöründe `.\gradlew.bat bundleRelease`. Çıktı: `app/build/outputs/bundle/release/app-release.aab`.

Play Console'da doldurulacak her şey (mağaza metinleri, veri güvenliği, içerik derecelendirmesi, yayın sırası) [`PLAY-STORE.md`](PLAY-STORE.md) dosyasındadır.

### Denetim komutları

| Komut | Ne yapar |
|---|---|
| `node tools/export-content.js` | İçeriği `content/*.json` olarak dışa aktarır ve denetler (kimlikler, şıklar, cevap dağılımı; doğru şıkkı yer değiştiren sorunun açıklamasında şık harfi geçiyorsa uyarır). |
| `node tools/ogretmen-paketi.js` | Ders ders öğretmen kontrol dosyaları üretir (`ogretmen-kontrol/*.html`, git'e girmez): her soru, öğrencinin göreceği şık sırası, doğru cevap, açıklama ve işaretlenecek kutular. Tarayıcıda açıp PDF olarak yazdırılabilir. |
| `node tools/check-videos.js` | Video ve oynatma listesi kimliklerini YouTube oEmbed ile doğrular. |
| `node tools/check-meb.js` | MEB kitapçık adreslerini ve cevap anahtarlarını denetler. |
| `node tools/release-check.js` | Yayın öncesi kişisel bilgi ve gizli anahtar taraması. |
| `node tools/gen-icon.js` | Uygulama simgesini yeniden üretir (`res/drawable/ic_bg_art.xml`, `ic_fg.xml`). |
| `node tools/store-shots.js` | Play Store simgesi (512), öne çıkan görsel (1024×500) ve 7 ekran görüntüsü (1080×1920) üretir → `Puhu-Rota-Android/store/`. |

## Klasörler

| Yol | İçerik |
|---|---|
| `www/` | Web uygulaması (tek kaynak) |
| `www/js/data-*.js` | İçerik: konular, sorular, etkinlikler, videolar, MEB sınavları, LGS puan istatistikleri. `data-sorular-2.js` ve `data-sorular-3.js` ek soru paketleridir; soru kimlikleri değişmesin diye ders dosyalarından sonra, bu sırayla yüklenir. |
| `Puhu-Rota-Android/` | Android sarmalayıcı |
| `tools/` | Geliştirme ve denetim araçları; `tools/promo/` tanıtım videosu üreticisi |
| `docs/data-formats.md` | Ortak JSON formatları |
| `content/` | `export-content.js` çıktısı (JSON) |
| `store/` | Tanıtım videosu |
| `Puhu-Rota-Android/store/` | Play Store simgesi, öne çıkan görsel ve ekran görüntüleri |
| `docs/gizlilik.html` | Gizlilik politikası (GitHub Pages ile yayınlanır) |

## İçerik ekleme

- **Soru:** ilgili ders dosyasında `R.q(konuId, zorluk, kök, [4 şık], doğruŞık, açıklama)`. Doğru şık otomatik olarak dengeli bir konuma taşınır; açıklamada şık harfi yazmayın.
- Her değişiklikten sonra `node tools/export-content.js` çalıştırın.

## Tanıtım videosu

Hazır video `store/puhu-rota-tanitim.mp4` dosyasında; senaryo ve mağaza adımları `store/tanitim-videosu.md` dosyasında. Yeniden üretmek için (Chrome ve Node gerekir):
1. `node tools/promo/server.js` (port 5301).
2. `tools/promo` klasöründe `node shots-1.js` ve `node shots-2.js` ile ekran görüntülerini alın.
3. `node stills.js 3.6,10.5` ile belirli saniyeleri kontrol edin.
4. `node rec.js enc` ile videoyu kodlayın; çıktı `tools/promo/out/puhu-rota-tanitim.mp4`.

## Telif ve kaynaklar

- Konu anlatımları ve sorular Puhu Rota'ya özgüdür.
- LGS kitapçıklarının ve cevap anahtarlarının telif hakkı MEB Ölçme, Değerlendirme ve Sınav Hizmetleri Genel Müdürlüğü'ne aittir. Uygulama bunları kopyalamaz, MEB'in resmî adresinden açar.
- Videolar YouTube'daki sahiplerine aittir ve YouTube'un resmî oynatıcısıyla gösterilir.
- Tahmini puan kaynakları:
  - [MEB – 2026 LGS Başvuru ve Uygulama Kılavuzu](https://odsgm.meb.gov.tr/meb_iys_dosyalar/2026_04/69cfb9daaf8f2557696260_LGS_Basvuru_ve_Uygulama_K%C4%B1lavuzu_2026.pdf)
  - [MEB – 2022 Merkezi Sınav Raporu](https://hatayodm.meb.gov.tr/meb_iys_dosyalar/2022_12/15161636_2022_LGS_rapor.pdf)
  - [MEB – 2026 Merkezî Sınav Raporu](https://nevsehirodm.meb.gov.tr/meb_iys_dosyalar/2026_09/6aa901b78efce420834641_6a50862c73d81732286292_2026_Merkez%C3%AE_S%C4%B1nav_Raporu.pdf)

## Lisans

Henüz bir lisans seçilmedi. Lisans dosyası eklenene kadar kodun ve içeriğin tüm hakları saklıdır.
