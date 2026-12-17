# Puhu Rota · Ortak veri formatları

Web uygulaması içeriği `www/js/data-*.js` dosyalarında kısa yazımla tutar; `content.js` bunları aşağıdaki şemaya çevirir.
`node tools/export-content.js` aynı nesneleri `content/*.json` olarak dışa aktarır ve denetler. Sunucuya geçildiğinde API bu JSON'ları döndürür.

Her içerik kaydında **kaynak** (`source`) ve **durum** (`status`: `draft` | `reviewed` | `published`) bulunur. Uygulama yalnızca `published` kayıtları gösterir.

## 1. Ders ve oturum

```json
{ "key": "matematik", "name": "Matematik", "short": "Matematik", "colorKey": "math", "ico": "π",
  "session": "sayisal", "lgsCount": 20, "code": "mat" }
```

| Oturum | Süre | Dersler (soru) |
|---|---|---|
| `sozel` | 75 dk | Türkçe 20, İnkılap 10, Din Kültürü 10, İngilizce 10 |
| `sayisal` | 80 dk | Matematik 20, Fen 20 |

Net = Doğru − Yanlış ÷ 3 (`wrongPenaltyRatio: 3`).

Renkler (`colorKey`): `math` mavi, `sci` yeşil, `tr` turuncu, `hist` mor, `rel` teal, `eng` pembe. Renk tek başına bilgi taşımaz; her derste bir simge (`ico`) da vardır.

## 2. Konu (topic)

```json
{
  "id": "mat-8-karekoklu", "subject": "matematik", "unit": "Kareköklü İfadeler", "title": "Kareköklü İfadeler",
  "outcomeCodes": ["M.8.1.3.1"], "colorKey": "math", "summary": "…", "keywords": ["karekök", "tam kare"],
  "sections": [
    { "type": "text", "body": "**Kalın** ve 2^5 üs gösterimi desteklenir" },
    { "type": "example", "body": "…" },
    { "type": "tip", "body": "LGS ipucu" },
    { "type": "list", "items": ["madde 1", "madde 2"] },
    { "type": "video", "youtubeId": "Vt13PBZCBYg", "title": "…", "channel": "…", "views": "213 B", "approved": true }
  ],
  "source": "ozgun", "status": "published"
}
```

- `tip` ve `list` bölümleri bu projede eklendi.
- `video` bölümleri `data-videolar.js`'ten gelir. Yalnızca `approved: true` olanlar gösterilir. Oynatma her zaman youtube-nocookie gömülü oynatıcıyla yapılır.
- `keywords`, Puhu'ya Sor aramasında kullanılır.

## 3. Soru (question)

```json
{
  "id": "q-mat-000001", "topicId": "mat-8-karekoklu", "outcomeCodes": ["M.8.1.3.1"], "difficulty": 2,
  "stem": "…", "passage": null,
  "options": [{ "key": "A", "text": "…" }, { "key": "B", "text": "…" }, { "key": "C", "text": "…" }, { "key": "D", "text": "…" }],
  "correctKey": "B", "explanation": "…", "imageUrl": null,
  "source": { "type": "ozgun", "detail": null }, "estimatedSeconds": 75
}
```

- `difficulty`: 1 kolay, 2 orta, 3 zor.
- `passage` alanı (paragraf sorularında metin) bu projede eklendi.
- `source.type` şu değerlerden biridir:
  - `ozgun`: Puhu Rota için yazılmış soru.
  - `uretec`: matematik üreteci; id `gen-…` biçimindedir, yanlış defterine girmez.
  - `meb_cikmis`
  - `meb_ornek`

## 4. Etkinlik (game)

```json
{ "id": "act-read-01", "type": "reading", "topicId": "trk-8-paragraf", "subject": null, "title": "…",
  "timeLimitSeconds": 0, "xpReward": 25, "payload": { } }
```

| type | payload |
|---|---|
| `reading` | `{ text, questions: [{ stem, options: [4 metin], correctKey, explanation }] }`. Okuma hızı ölçülür (kelime/dk). |
| `flashcards` | `{ cards: [{ front, back }] }`. Leitner kutuları: 1 → 1 gün, 2 → 3 gün, 3 → 7 gün. |
| `matching` | `{ pairs: [{ left, right }] }` |
| `trueFalse` | `{ statements: [{ text, isTrue, explanation }] }` |
| `ordering` | `{ items: [doğru sırada] }`. Uygulama karıştırarak gösterir. |
| `fillBlank` | `{ sentences: [{ text: "… ___ …", blanks: [{ answer, options }] }] }` |
| `speedRace` | `{ questionIds: [], count, secondsPerQuestion }`. `subject` alanı zorunludur, sorular o dersten seçilir. |

## 5. İlerleme (progress)

Cihazda `localStorage["puhu-rota-v1"]` altında, profil başına tutulur. `App.progressJSON()` sunucu biçimini üretir:

```json
{ "userId": "u…", "streakDays": 4, "lastActiveDate": "2026-12-07", "xp": 340, "level": 3,
  "weeklyGoal": { "targetQuestions": 100, "done": 37 },
  "topicProgress": [{ "topicId": "…", "correct": 5, "wrong": 1, "lastStudiedAt": "ISO tarih" }],
  "wrongNotebook": ["q-…"], "badges": ["ilk-adim"] }
```

Profil alanları:
- `name`, `avatar {color, acc}`, `school`, `targetNet`
- `dailyQuestions` (5-500), `studyDays` (5-7), `weeklyTarget` (= günlük × gün), `weakSubjects[]`
- `examDate`: varsayılan `2027-06-13`, tahminidir.
- `parentPin`: özet değer, düz PIN saklanmaz.

XP ve seviye kuralları:
- Doğru cevap 10 XP, yanlış cevap 2 XP (emek puanı), konu okuma 5 XP.
- Denemede soru başına XP verilmez; bitirme ödülü verilir.
- Seviye L için gereken toplam XP: `50·L·(L−1)`.

Konu hâkimiyeti şu seviyelerle gösterilir: 0 Başlanmadı, 1 Eksik (<%50), 2 Gelişiyor, 3 Güçlü (≥%80 ve ≥5 soru).

## 6. Rozet (badge)

```json
{ "id": "7-gun-seri", "title": "7 Gün Üst Üste", "description": "…", "icon": "📅", "lottieFile": null,
  "condition": { "type": "streak", "value": 7 } }
```

`condition.type` şu değerlerden biridir:
- `questions`, `streak`
- `exams` (tam deneme), `anyExam`, `examNet`
- `wrongFixed`, `games`, `topicsMastered`, `level`, `read`

## 7. MEB geçmiş sınavı (past exam)

```json
{ "id": "lgs-2025", "year": 2025, "date": "2025-06-15", "booklet": "A", "status": "published",
  "source": { "type": "meb_cikmis", "title": "…", "url": "https://cdn.eba.gov.tr/…", "year": 2025 },
  "sessions": [
    { "id": "lgs-2025-sozel", "session": "sozel", "durationMinutes": 75, "pdf": "https://cdn.eba.gov.tr/…",
      "video": null, "parts": [{ "subject": "turkce", "key": "BACDC…" }] }
  ] }
```

- Soru metinleri **saklanmaz**. Kitapçık çalışma anında MEB/EBA adresinden indirilir ve gösterilir.
- Android bu indirmeyi yalnızca `meb.gov.tr`, `*.meb.gov.tr`, `*.meb.k12.tr`, `eba.gov.tr` ve `*.eba.gov.tr` adreslerinden yapar.
- `parts[].key`, MEB'in kamuya açık cevap anahtarıdır; optik formu puanlamak için kullanılır.
- Denetim: `node tools/check-meb.js`.

## 8. Deneme sonucu (progress.exams[])

```json
{ "id": "deneme-…", "kind": "gen" , "sub": "full", "title": "Tam LGS denemesi", "date": "2026-12-07",
  "full": true, "net": 54.33, "maxNet": 90, "d": 60, "y": 17, "b": 13, "minutes": 141,
  "perSubject": { "turkce": { "d": 15, "y": 3, "b": 2, "n": 20, "sec": 1650, "net": 14 } } }
```

`kind` alanı `gen` (uygulamanın denemesi) ya da `meb` (MEB kitapçığı + optik form) olur. MEB kayıtlarında `id` oturum kimliğidir.
