# Grammar Gym

Ağır İngilizce gramerini **drill** ederek oturtmak için küçük, tek-dosya bir antrenman uygulaması.
Duolingo'nun yapmadığı şeyi yapar: grameri **açıkça** anlatır, sonra **şak şak** örnek + dönüştürme
sorusuyla reflekse çevirir.

Canlı hedef: statik (GitHub Pages / herhangi bir static host).

## Ne var

- **34 konu**, 273 drill:
  - Reported Speech · İfadeler (B1) · Sorular (B1) · Emir & Rica (B2)
  - Passive Voice (B2) · Conditionals & Wish (B2) · Modals of Deduction (C1) · Relative Clauses (B2)
  - Articles · a/an/the (B2) · Gerund vs Infinitive (B2) · Causative · have/get done (B2) · Inversion & Emphasis (C1)
  - Phrasal Verbs (B2) · Dependent Prepositions (B2) · Passive Reporting · It is said that… (C1)
  - **Temel→ileri omurga:** present/past tenses · present perfect · past perfect · future forms · quantifiers · comparatives · modals · subject–verb agreement · questions · connectors · used to · participles · pronouns · present perfect continuous · future continuous/perfect · mixed conditionals & wish · prepositions of time/place · adverbs & word order · so/such/too/enough
- Her konuda: **kural** + **coach notu** + **şak şak örnekler** (from → to + dönüşüm notu) + drill seti.
- 4 drill tipi: **type** (serbest yazım), **choice** (seçenek), **build** (kelime diz), **fix** (hata düzeltme).
- **Sınav modu** — 10/25 karışık soru; SRS'i etkilemez, sonunda **tahmini seviye (A1–C1)** + seviye bazlı skor.
- **PWA** — mobilde "Ana ekrana ekle / Yükle" ile uygulama gibi.
- **3 çalışma modu** (ev ekranında seçilir, kalıcı):
  - **Yazılı** — normal, İngilizce kaynak görünür.
  - **Dinleme** — üretim drill'lerinde (reported sözü + build cümleleri) metin gizlenir, cümle
    TTS ile okunur; dinleyip yazarsın. Her drill'de `🔊` ile tekrar dinlenebilir.
  - **Üretim (TR→EN)** — Türkçe cümle verilir, İngilizcesini üretirsin (reported speech, passive,
    conditionals, deduction, relative, causative, inversion; type ve build drill'lerinde).
- Günlük antrenman (12 karışık drill), streak, XP, seviye.
- **Kalıcı öğrenme (SRS / Leitner):** her drill bir kutuya girer. Doğru yaptıkça
  `0→1→3→7→16→35` gün aralığıyla ileri atılır; yanlışta bir kutu geri düşer ve
  hemen tekrar kuyruğuna girer. 3. kutu = **"kalıcı"**.
  - Ev **"vadesi gelen tekrar"**i öne çıkarır; günlük set önce tekrarları, sonra
    yeni kartları verir (interleaving).
  - Her konuda **ustalık %**'si ve `x/y kalıcı` sayacı; üstte `N/90 kalıcı`.
  - Doğru cevap bir kartı kalıcı yaptığında anlık `🪨 kalıcı` ve bitişte takvim özeti.
- **İlerleme ekranı:** kalıcılık halkası (N/273), doğruluk %, toplam cevap, **önümüzdeki 7 gün
  tekrar takvimi** (bar grafik) ve konu bazında kalıcılık.
- **Konu arama** ve **"zor kartlar"** paneli (sürekli yanlış yapılan kartlara hedefli tekrar).
- **Haftalık hedef** — son 7 günün eğitim günleri, `X/5 gün` çubuğu (ev + ilerleme ekranı).
- **Veri** — ilerlemeyi JSON olarak yedekle/geri yükle, sıfırla (cihaz değişse de SRS takvimi yaşar).
- **İlk kullanım tanıtımı** (3 adım) ve **8 rozet** — ilerleme ekranında.
- **Klavye/erişilebilirlik** — 1–4 ile seçim, Enter ile kontrol/devam, azaltılmış-hareket desteği.
- **Yanlışta kural hatırlatması** — doğru cevabın yanında ilgili gramer kuralı gösterilir.
- Cevap karşılaştırma toleranslı: büyük/küçük harf, noktalama, kısaltmalar (didn't = did not),
  opsiyonel **"that"** yok sayılır.
- Offline (service worker) · PWA · Türkçe arayüz.
- Backend yok. Tüm ilerleme `localStorage` (`gg_v1`).

## Ses — ücretsiz seçenekler

Tarayıcı/OS TTS kullanılır; **ElevenLabs gerekmez.**
- **Edge "Natural / Online" sesleri** — ücretsiz, neural kalitesi (Edge'de aç → İlerleme → Ses).
- **macOS/iOS Enhanced & Premium sesler** — ücretsiz indirilir (Sistem Ayarları → Erişilebilirlik → Konuşulan İçerik).
- API/harici: **Azure Neural TTS ücretsiz katmanı (0,5M karakter/ay)**, **OpenAI tts-1** (~$0.015/1k karakter), yerel **Piper** ($0, offline, önceden üret).
- Otomatik seçim en iyi sesi (Natural/Online/Premium/Enhanced) tercih eder; hız ayarı da var.
- **Önceden üretilmiş neural ses** — dinleme drill'leri **ve şak şak örneklerin** MP3'leri `audio/` altında (185 klip · edge-tts · en-US-AriaNeural), offline ve tarayıcı sesinden bağımsız; dosya varsa çalar, yoksa TTS'e düşer. Learn ekranındaki her örnekte 🔊 var.

## Testler

```bash
node test/content.test.mjs   # içerik bütünlüğü (kind/cevap/örnek)
# CI: .github/workflows/test.yml her push'ta bu testi çalıştırır
```

## Çalıştırma

```bash
cd ~/projects/grammar-gym
python3 -m http.server 8799      # sonra: http://localhost:8799
```
`index.html`'i doğrudan açmak da çalışır (içerik `content.js` script etiketiyle yüklendiği için
`file://` fetch sorunu olmaz); SW yalnızca http(s)'te devreye girer.

## İçerik ekleme / düzenleme

Tüm müfredat `content.js` içinde `window.GRAMMAR.topics` dizisidir. Bir konu:

```js
{
  id: "rep-statements", lvl: "B1", title: "...", titleEn: "...", goal: "...", coach: "...",
  rule: "...",
  examples: [{ from: "\u201cI'm tired,\u201d she said.", to: "She said she was tired.", note: "am → was" }],
  drills: [
    { kind: "type",   q: "...", a: "he said he was ready", hint: "am → was" },
    { kind: "choice", q: "...", choices: ["can","could"], correct: 1, hint: "can → could" },
    { kind: "build",  q: "...", a: "he said he didn't understand", hint: "don't → didn't" }
  ]
}
```

- `type` / `build` için `a` **kanonik cevap**tır; `build` bunu kelimelere bölüp karıştırır.
- `choice` için `correct` sıfır-tabanlı indekstir.
- Cevapları noktalamasız, düz yaz (kontraksiyon serbest — karşılaştırıcı genişletir).

## Dosyalar

```
index.html            tüm uygulama (markup + stil + mantık)
content.js            müfredat (window.GRAMMAR)
manifest.webmanifest  PWA
sw.js                 offline cache
icon.svg
```
