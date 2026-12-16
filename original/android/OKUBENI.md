# Hygge Hattrick: Android (APK)

## Telefona kurma
1. `HyggeHattrick.apk` dosyasını telefona at (kablo, Google Drive, e-posta).
2. Dosyaya dokun. Android "bilinmeyen kaynaklardan yükleme" izni isterse, açtığın uygulama için (Dosyalar, Chrome) izin ver.
3. Hygge Hattrick menüde Danimarka bayraklı top ikonuyla görünür.

- Android 5.0 ve üzeri, Android TV'de de çalışır (LEANBACK).
- Kayıtlar telefonda kalır; uygulama kapanıp açılınca devam eder.

## Oyun kolu
Bluetooth ya da USB kol bağla (Xbox, PlayStation, 8BitDo, Android kolları). Kol bağlanınca dokunmatik tuşlar kaybolur ve ekran büyür.

| Kol | Oyunda |
|---|---|
| A (alt) | A: konuş / pas / basılı: şut / müdahale |
| B (sağ), X (sol) | B: çalım, basılı: koşu / omuz atma |
| Y (üst), Start | Menü (kadro) |
| Select, RB | Özel hareket / şehir haritası |
| LB | Dil: Danca / İngilizce |
| Sol çubuk, yön tuşları | Hareket |
| Telefonun geri tuşu | B (oyundan çıkmaz) |

Titreşim: Ayarlar > Vibration (kol ve telefon titrer).

## İmza anahtarı: KAYBETME
`keys/hh-release-key.pem` ve `keys/hh-release-cert.pem` bu APK'nın imzası. Güncellemeler aynı anahtarla imzalanmazsa telefon eski sürümün üstüne kurmaz. Bu iki dosyayı yedekle ve kimseyle paylaşma.

## itch.io ve Google Play
- **itch.io:** APK'yı aynı sayfaya yükle, platform olarak **Android** seç.
- **Google Play:** Play, APK değil AAB ve kendi imzalama sistemini istiyor. Oraya geçmek istersen ayrıca hazırlarız.

## Kaynak
`AndroidManifest.xml`, `src/.../MainActivity.java` (tam ekran WebView, kol tuşu köprüsü, titreşim), `res/` (ikon). Oyunun kendisi `assets/index.html` olarak paketlenir.
