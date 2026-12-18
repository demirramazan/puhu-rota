# Puhu Rota'yı Google Play'e yükleme rehberi

Bu dosya Play Console'da doldurulacak her şeyi sırasıyla verir. Kopyalanacak metinler kod bloklarının içindedir.

## 1. Hazır olanlar (19 Aralık 2026)

| Konu | Durum |
|---|---|
| Uygulama kimliği | `com.puhu.rota` (Play'de bir kez seçilir, sonra değişmez) |
| Sürüm | `versionCode 1`, `versionName 1.0.0`; sürüm notu: `Puhu-Rota-Android/surum-notlari-1.0.0.txt` |
| Hedef Android | `targetSdk 36` (Play'in güncel şartını karşılar), en düşük Android 8.0 (`minSdk 26`) |
| İzinler | Yalnızca İnternet, ağ durumu ve titreşim. Mikrofon, konum, kişiler, depolama izni yok |
| WebView güvenliği | Dosya/içerik erişimi kapalı, karışık içerik yasak, Safe Browsing açık, konum kapalı, çerçeve olarak yalnızca youtube-nocookie |
| İndirme kuralı | PDF yalnızca MEB adreslerinden, en fazla 160 MB; yönlendirme sonrası adres de denetlenir |
| Yayın öncesi tarama | `bundleRelease` her seferinde kişisel bilgi / gizli anahtar taraması yapar, sonra web kodunu küçültür |
| Derleme uyarıları | Eski (deprecated) API uyarıları giderildi; derleme temiz |
| Gizlilik politikası | `docs/gizlilik.html` (yayınlanması gerekiyor, bkz. 4. bölüm) |
| Görseller | `Puhu-Rota-Android/store/` (bkz. 6. bölüm) |
| LGS tarihi | 13 Haziran 2027: MEB 2027 sınav takvimiyle doğrulandı, uygulamada "tahmini" yazmıyor |

## 2. Yükleme anahtarı oluşturma (bir kez, sizin yapmanız gerekir)

Puhu (5. sınıf) uygulamasının anahtarı **kullanılmaz**; Puhu Rota için yeni bir anahtar oluşturulur.
PowerShell'de `Puhu-Rota-Android` klasöründe:

```powershell
& "C:\Program Files\Android\Android Studio\jbr\bin\keytool.exe" -genkeypair -v -keystore puhu-rota-upload.jks -alias puhurota -keyalg RSA -keysize 2048 -validity 10000
```

Komut şifre ve ad-soyad gibi bilgileri sorar; şifreyi **siz** belirleyin. Sonra `keystore.properties.example`
dosyasını `keystore.properties` adıyla kopyalayıp iki şifreyi yazın.

> ⚠️ `puhu-rota-upload.jks` dosyasını ve şifreyi güvenli bir yere (şifre yöneticisi + harici disk) yedekleyin.
> İkisi de git'e gönderilmez (`.gitignore`). Play "Uygulama imzalama" kullandığı için anahtar kaybolursa
> Play Console'dan yeni yükleme anahtarı istenebilir, ama bu zahmetlidir.

## 3. Play'e yüklenecek paketi (AAB) üretme

İlk seferde bir kez: `cd tools; npm install; cd ..` (küçültme aracını kurar; bu bilgisayarda kuruldu).
Sonra her yayında `Puhu-Rota-Android` klasöründe:

```powershell
$env:JAVA_HOME="C:\Program Files\Android\Android Studio\jbr"; .\gradlew.bat bundleRelease
```

Çıktı: `Puhu-Rota-Android\app\build\outputs\bundle\release\app-release.aab`

`keystore.properties` yoksa paket **imzasız** çıkar ve Play kabul etmez. İmzalı olduğunu kontrol etmek için:

```powershell
& "C:\Program Files\Android\Android Studio\jbr\bin\jarsigner.exe" -verify app\build\outputs\bundle\release\app-release.aab
```

"jar verified." yazmalı. Her yeni yüklemede `app/build.gradle` içindeki `versionCode` bir artırılır ve
`surum-notlari-<sürüm>.txt` yazılır.

## 4. Gizlilik politikası adresi (GitHub Pages)

`docs/gizlilik.html` hazır. Yayınlamak için:

1. Dosya GitHub'a gönderilmiş olmalı (`docs/gizlilik.html`).
2. GitHub → `puhu-rota` deposu → **Settings → Pages → Build and deployment → Source: Deploy from a branch →
   Branch: `master`, klasör `/docs` → Save**.
3. Birkaç dakika sonra adres: **https://demirramazan.github.io/puhu-rota/gizlilik.html**
   (uygulamanın "Kaynaklar ve telif" ekranında da bu adres yazar).

Depo ileride gizli (private) yapılırsa ücretsiz GitHub Pages çalışmaz; o zaman Puhu'da önerildiği gibi ayrı,
açık bir `puhu-gizlilik` deposuna `rota.html` olarak konup adres değiştirilir.

## 5. Play Console'da doldurulacaklar

### Uygulama oluştur
- Uygulama adı: **Puhu Rota: LGS Hazırlık** · Varsayılan dil: **Türkçe – tr-TR** · Uygulama · **Ücretsiz**
- Geliştirici hesabı: Puhu'yu yüklediğiniz hesap kullanılabilir (yeniden 25 $ ödenmez).

### Uygulama içeriği (App content)

| Bölüm | Cevap |
|---|---|
| Gizlilik politikası | https://demirramazan.github.io/puhu-rota/gizlilik.html |
| Reklamlar | **Hayır, uygulamamda reklam yok** |
| Uygulama erişimi | **Tüm işlevler özel erişim gerekmeden kullanılabilir** (veli PIN'ini kullanıcı kendisi oluşturur, hesap yok) |
| İçerik derecelendirmesi | Kategori: **Eğitim / Referans**. Şiddet, korku, cinsellik, küfür, kumar, uyuşturucu: **Hayır**. Kullanıcılar uygulama içinde birbirleriyle iletişim kuruyor mu: **Hayır** (sonuç kodu, kullanıcının seçtiği başka bir uygulamayla paylaşılır; uygulamada sohbet yok). Konum paylaşımı: **Hayır**. Dijital ürün satın alma: **Hayır**. Beklenen sonuç: **3+ / PEGI 3 / Herkes** |
| Hedef kitle ve içerik | Yaş grubu: **13-15** (8. sınıf). 13 yaş altı **seçilmez**; seçilirse Aileler politikası ve ek şartlar devreye girer |
| Veri güvenliği | **Uygulama kullanıcı verisi toplamıyor veya paylaşmıyor.** Aktarılan veri şifreli mi: **Evet** (yalnızca https). Silme talebi: veri toplanmadığı için gerekmez. Aşağıdaki nota bakın |
| Kamu kurumu uygulaması | **Hayır** (MEB ile resmî bağlantı yok; açıklamada da yazıyor) |
| Haber / sağlık / finans / COVID uygulaması | **Hayır** |

**Veri güvenliği notu:** Profil, ilerleme ve arkadaş kodları yalnızca cihazda durur. "Sonucumu paylaş" düğmesi
Android'in paylaş menüsünü açar; mesajı kullanıcı kendisi, kendi seçtiği uygulamayla gönderir. Google'ın tanımına göre
bu, uygulamanın veri "toplaması" ya da "paylaşması" sayılmaz. YouTube oynatıcısı ve MEB PDF indirmesi standart
isteklerdir; uygulama bu sırada kişisel veri göndermez.

**Play Billing notu:** Plus kapalı olduğu hâlde ödeme kütüphanesi pakette duruyor (satın alma ekranı görünmüyor,
Play Console'da ürün tanımlı değil). Play bu yüzden "uygulama içi satın alma" etiketi göstermez. Plus açılacağı zaman
mağaza girişi, veri güvenliği ve gizlilik politikası yeniden güncellenir.

### Mağaza girişi

- **Kategori:** Eğitim · **Etiketler:** Eğitim, Sınav hazırlık
- **İletişim e-postası:** demir.uygulamalar@gmail.com (gizlilik politikasındaki adres; isterseniz değiştirin)
- **Uygulama adı (en çok 30 karakter):**

```
Puhu Rota: LGS Hazırlık
```

- **Kısa açıklama (en çok 80 karakter):**

```
8. sınıf LGS: tahtada konu anlatımı, deneme, tahmini puan ve günlük challenge
```

- **Tam açıklama (en çok 4000 karakter):**

```
Puhu Rota, 8. sınıf öğrencilerinin LGS'ye kendi hızlarında, her gün küçük adımlarla hazırlanması için yapılmış reklamsız bir eğitim uygulamasıdır. Bilge baykuş Puhu hedef netini sorar, eksik konularını bulur ve sana her gün kişisel bir rota çizer.

🗺️ Kişisel rota
Hedef netini ve günlük soru sayını seç; Puhu her gün sana özel görevler hazırlar. Seri, XP ve seviyelerle ilerlemeni gör. Konu haritasında çalıştığın, pekiştirdiğin ve fethettiğin konular işaretlenir; tekrar zamanı gelen konular hatırlatılır.

✍️ Puhu Anlatıyor
Puhu konuyu kara tahtada konuşarak anlatır; söylediği her kelime tahtaya kalemle yazılıyormuş gibi belirir. Soruları adım adım çözer. Durdur, geri sar, hızını ayarla; yazı tipini ayarlardan değiştir.

📚 6 ders, 32 konu
Türkçe, Matematik, Fen Bilimleri, T.C. İnkılap Tarihi ve Atatürkçülük, Din Kültürü ve Ahlak Bilgisi, İngilizce. Her konu MEB 8. sınıf öğretim programı kazanımlarına göre özgün olarak yazıldı: anlatım, örnek, sık yapılan hatalar ve LGS ipuçları.

✏️ 424 özgün soru ve sınırsız matematik sorusu
Kolaydan zora sıralanmış konu testleri, her sorunun açıklaması ve çözüm adımları. Yanlışların Yanlış Defteri'ne düşer, tekrar çözünce silinir.

📊 LGS formatında deneme
Sözel ve sayısal oturum, gerçek süreyle. Bitince netini, ders ders analizini, soru başına süreni ve MEB'in puan formülüyle hesaplanan tahmini LGS puanını gör.

📂 Gerçek LGS kitapçıkları
MEB'in 2020–2026 LGS kitapçıkları ve örnek soru paketleri MEB'in resmî adresinden açılır. Cevaplarını optik forma işle, MEB'in cevap anahtarıyla otomatik puanlansın.

🔥 Günün Challenge'ı
Her gün herkese aynı 10 soru, kolaydan zora. Zamana karşı, hayatta kalma ve boss modlarıyla kendini zorla. Sonucunu WhatsApp gibi istediğin uygulamayla paylaş; arkadaşlarının kodlarını yapıştır, sıralamada kimin önde olduğunu gör. Üyelik ve sunucu yok: sıralama senin telefonunda oluşur.

💬 Puhu'ya Sor
Takıldığın kavramı yaz ya da sesle sor; Puhu uygulamadaki konu bilgisinden cevap verir, işlemleri adım adım çözer. İnternet gerekmez.

🎬 Video dersler
Her konu için seçilmiş eğitim videoları uygulamanın içinde, YouTube'un gizliliği artırılmış oynatıcısıyla.

🏠 Ana ekran widget'ı
Serini, LGS'ye kalan günü ve bugünün görevlerini ana ekranda gör; tek dokunuşla Günün Challenge'ına geç.

🎮 Etkinlikler ve rozetler
Konu tekrarını eğlenceli hâle getiren etkinlikler, 15 rozet ve renk ve aksesuarını seçtiğin kendi baykuşun.

👨‍👩‍👧 Veli ekranı
PIN ile açılan özet ekranında haftalık soru sayısı, doğruluk, seri, odak süresi, deneme netleri ve eksik konular.

✔ Reklam yok ✔ Üyelik yok ✔ Kişisel veri toplanmaz ✔ İnternetsiz de çalışır (video ve MEB kitapçıkları hariç)

Not: Puhu Rota bağımsız bir eğitim uygulamasıdır; Millî Eğitim Bakanlığı ile resmî bir bağlantısı yoktur. LGS kitapçıkları ve cevap anahtarları MEB'in resmî adresinden açılır; telif hakları MEB'e aittir. Videoların hakları ilgili YouTube kanallarına aittir.
```

### Görseller (`Puhu-Rota-Android/store/`)

| Alan | Dosya |
|---|---|
| Uygulama simgesi 512×512 | `icon-512.png` (uygulamadaki simgenin birebir aynısı) |
| Öne çıkan görsel 1024×500 | `feature-1024x500.png` |
| Telefon ekran görüntüleri 1080×1920 (sırasıyla) | `screenshots/01-ana-sayfa.png` … `07-meb-sinavlari.png` |
| Tanıtım videosu (YouTube bağlantısı) | `store/puhu-rota-tanitim.mp4`; yükleme adımları `store/tanitim-videosu.md` |

Uygulama değişince yeniden üretmek için: `cd tools; node store-shots.js` (yalnızca biri için `node store-shots.js 3`,
`icon` ya da `feature`). Görsellerde örnek öğrenci adı "Elif", arkadaşlar "Mert, Ayşe, Zeynep, Emre" olarak geçer;
gerçek kişiler değildir. 7" ve 10" tablet görüntüleri isteğe bağlıdır.

### Sürüm notları (1.0.0)

`Puhu-Rota-Android/surum-notlari-1.0.0.txt` dosyasındaki `<tr-TR>` bloğu olduğu gibi yapıştırılır.

## 6. Yayın sırası

1. **Test → Dahili test** (isteğe bağlı, hemen yayına girer): AAB'yi yükleyip kendi telefonunuzda Play'den kurarak deneyin.
2. **Test → Kapalı test**: AAB'yi yükleyin, en az **12 test kullanıcısının** Gmail adresini ekleyin, yayınlayın.
   Kişisel geliştirici hesaplarında üretime çıkmadan önce test kullanıcılarının uygulamayı **14 gün** boyunca
   kullanması istenir; Play Console "Üretime erişim" bölümünde bu uygulama için ne istendiğini gösterir.
   Puhu'nun test grubundaki aileler 8. sınıf öğrencisi olanlarla değiştirilebilir.
3. 14 gün dolunca **Üretime erişim başvurusu** → onaylanınca **Üretim** kanalına aynı AAB → incelemeye gönder.

## 7. Dikkat edilecek politika noktaları

- **Resmî uygulama izlenimi verilmemeli:** Ad, simge ve görsellerde MEB logosu yok; açıklamanın sonunda "resmî bağlantı
  yoktur" notu var. "MEB onaylı", "resmî LGS uygulaması" gibi ifadeler kullanılmamalı.
- **Telif:** LGS kitapçıkları uygulamaya kopyalanmıyor, MEB adresinden açılıyor. Sorular ve anlatımlar özgün.
- **YouTube:** Videolar gömülü oynatıcıyla açılıyor; reklam atlatma veya indirme yok.
- **Sıralama ve paylaşım:** Paylaşım yalnızca kullanıcının isteğiyle. 13 yaş üstü hedef kitlede sorun değil;
  inceleme ekibi sorarsa "uygulama içi sohbet yok, sunucu yok, paylaşım Android paylaş menüsüyle" diye açıklanır.
- **İsim:** Yüklemeden önce Play'de "Puhu Rota" aratıp aynı adlı bir uygulama olmadığını kontrol edin.
