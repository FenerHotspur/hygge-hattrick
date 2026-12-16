# HYGGE HATTRICK: Oyun Tasarım Dokümanı (GDD)

*Çalışma adı. Danimarka'da geçen 16-bit retro futbol RPG'si. Diller: Danca (DA) ve İngilizce (EN).*

## 1. Özet
Genç bir sokak futbolcusu Kopenhag'a gelir. Kendisi de hayali bir karakter olan Træner Holm onu bir sokak takımına alır. Oyuncu semt semt dolaşır: Nyhavn, Valby, Frederiksberg, Lyngby/Holte ve en son Vestegnen (Brøndby). Yolda Danimarka tarihinden ilham alan yan görevleri çözer, takımı büyütür ve en sonunda büyük maça çıkar.

- **Tür:** Üstten görünüm RPG ve sıra tabanlı/komutlu futbol maçları
- **Görünüm:** SNES dönemi 16-bit: 256x224 çözünürlük, 16x16 tile, bol renkli palet, mavi gradyanlı RPG kutuları
- **Platform:** Tarayıcı (itch.io), Windows (exe), telefon (ekran üstü pad)
- **Hedef süre:** 2–3 saatlik ana hikâye ve yan görevler

## 2. Teknik kararlar (Parti 1)
| Konu | Karar | Neden |
|---|---|---|
| Motor | **Saf HTML5 Canvas + JavaScript**, tek dosya `index.html` | Godot/Phaser'a gerek yok. Çubuklu Efsaneler'de kullandığımız itch.io, Windows exe ve mobil pad hattı hazır; kurulum yok. |
| Kaynak | `src/engine.js`, `src/world.js`, `src/main.js`, `build.py` → `index.html` | Parça parça geliştirme, tek dosya yayın |
| Lokalizasyon | Metinler **kodda değil**, `lang/da.json` ve `lang/en.json` sözlüklerinde. Kod `T('anahtar')` ile çeker | Yeni dil = yeni json. Build, iki dosyanın aynı anahtarlara sahip olduğunu kontrol eder |
| Dil değiştirme | Oyun içinde anında: **L** tuşu, üstteki DA/EN butonu, başlık menüsü, duraklat menüsü | GDD'deki "alt kısımda hızlı dil değiştirme" maddesi |
| Font | 5x7 piksel font, **Æ Ø Å** eklendi. Build, json'daki her karakterin fontta olup olmadığını kontrol eder | Danca harfler taşmasın, kaybolmasın |
| Kayıt | `localStorage` (`hh_save`, `hh_lang`, `hh_snd`) | Tarayıcıda ve exe'de çalışır |
| Kontrol | Klavye, oyun kolu, dokunmatik pad | A: konuş/onay, B (basılı): koş, Start: menü |

## 3. Temel oyun döngüsü
Haritada gez → NPC'lerle konuş, yan görev al → görevi çöz (eşya, bilgi, mini oyun) → para (kr), XP, yetenek kazan → maç oyna → yeni semtin S-tog hattı açılır.

## 4. Karakter istatistikleri (Parti 3)
| Stat | Danca | Etkisi |
|---|---|---|
| Hız | Fart | Koşu, top kapma |
| Şut | Skud | Gol şansı |
| Pas | Aflevering | Pas isabeti |
| Top sürme | Dribling | Çalım ("panna") |
| Dayanıklılık | Udholdenhed | Enerji barı, maç sonu düşüş |
| Takım ruhu | **Hygge** | Kombine özel hareketler ve moral |

Özel vuruşlar: *Nordenvind-skud* (Kuzey Rüzgârı Şutu), *Vikingepres* (Viking Presi), *Panna-trick*.
Ekipman: krampon, forma, eldiven. Can yenileme: **kanelsnegl**, rugbrød, saftevand.

## 5. Dünya (Parti 2)
| Semt | Atmosfer | Rakip tarzı | Zorluk |
|---|---|---|---|
| **Nyhavn / København** | Renkli evler, kanal, tekneler, panna kafesi | Teknik sokak oyuncuları | Başlangıç (Parti 1'deki test haritası) |
| **Valby** | Valby Langgade, Valby st. ve demiryolu, Toftegårds Plads, Carlsberg Byen, Idrætspark sahası | Dengeli | Kolay |
| **Frederiksberg** | Frederiksberg Allé ve Runddel, kanallı romantik bahçe, Çin köşkü, zoo filleri, tepedeki saray, Søndermarken | Taktik, pas oyunu | Orta |
| **Lyngby & Holte** | Göl kıyısı, orman, doğa parkurları | Dayanıklı koşucular | Orta-zor |
| **Vestegnen (Brøndby)** | Stadyum, sarı-mavi tribün kültürü | Fiziksel, yüksek tempo | Final bölgesi |

Semtler arası yolculuk: **S-tog** istasyonları (kırmızı tren, tren menüsü).

## 6. HUD (Parti 1'de hazır)
- **Sol üst:** portre, seviye (NIV/LV), enerji barı, para (KR/DKK)
- **Sağ üst:** görev takipçisi: aktif görev, adım ve hedefi gösteren pusula oku
- **Sol alt:** DA | EN dil göstergesi
- Hedef NPC'nin üstünde zıplayan sarı ünlem

## 7. Tarihî yan görevler (Parti 4)
| Görev | Semt | Ödül |
|---|---|---|
| **1992 Yaz Mucizesi:** Son anda turnuvaya katılıp kupayı alan "sahilden çağrılan takım" hikâyesi. Rådhuspladsen çevresinde eski kramponları topla | København | "92 ruhu": maç sonunda geri dönüş bonusu |
| **Masal Kitabının Kayıp Sayfaları:** Ünlü masal yazarının hikâyelerinden ilham alan sayfaları parkta topla (çirkin ördek yavrusu motifi) | Frederiksberg | Özel çalım "Svanen" |
| **Viking Mirası:** Göl kıyısındaki rün taşlarını sırayla çöz | Lyngby & Holte | Dayanıklılık antrenmanı |
| **Banliyö Derbisi:** İki semt arasında eski bir dostluk maçının hikâyesini tamamla | Valby ↔ Vestegnen | Efsane kaleci eldiveni |

## 8. Ses (Parti 5)
Her bölgeye ayrı chiptune melodi: København hareketli, Lyngby/Holte sakin, Vestegnen yüksek tempolu. Ses efektleri: vuruş, direk, düdük, S-tog, yazı sesi, bisiklet zili (Parti 1'de var). Tüm melodiler özgün olacak.

## 9. Yol haritası
| Parti | İçerik | Durum |
|---|---|---|
| 1 | GDD, mimari, DA/EN sözlük, motor, HUD, Nyhavn test haritası, 2 adımlı görev | ✅ Bitti |
| 2 | Valby, Frederiksberg, Lyngby & Holte, Vestegnen haritaları; tren menüsü ve yolculuk sahnesi; bageri ve sportsbutik iç mekânları; SELECT bykort; 4 oyunculu "Find spillere" görevi | ✅ Bitti |
| 3 | Maç motoru (5v5 + 3v3 panna, düello menüleri, kaleci, SP özel hareketleri, devre arası), statlar, XP/seviye, Sportsbutik, kadro ekranı, 5 maçlık turnuva | ✅ Bitti |
| Cila A | **Maç:** gerçek zamanlı pas (yön + hedef halkası), basılı tutup şarjlı şut (mavi = mükemmel), yukarı/aşağı nişan, düelloda zamanlama halkası (QTE), savunmada gerçek zamanlı kayarak müdahale, rakip stilleri (pres / kısa pas / kontra), gol tekrarı, yayın tarzı skor tabelası, maç istatistikleri, oynarken öğretici ipuçları, ekran sarsıntısı / donma / ağır çekim / parçacık / konfeti / kamera yakınlaşması | ✅ Bitti |
| Cila B | **Dünya:** 4 kareli yürüme ve koşu, nefes alma ve göz kırpma, şut/sevinç/kaleci uçuşu/kayma pozları, NPC rutinleri, zemin geçişleri, detay katmanı (çatlak, rögar, yaprak, saksı, çöp kutusu, bisiklet, su birikintisi), gün döngüsü + gece ışıkları, hava (yağmur/sis/kar), trende parallax, ifadeli diyalog portreleri, ekran geçişleri | ✅ Bitti |
| Cila C | **Derinlik:** Hygge bağları (pas veren ikililer) ve 3 kombine özel hareket, 6 mini oyun (göl koşusu, bisiklet yarışı, koni slalomu, duvar pası, kanalda kayık, kış yüzmesi), haftalık takvim (antrenman günü çift, cumartesi maç günü +%50, pazar bedava çörek), 10 eski maç bileti | ✅ Bitti |
| Cila D | **Hikâye ve ayarlar:** kötü karakter Direktør Krag (kafesi satın almak istiyor), takım arkadaşı hikâyeleri (Mads, Freja, Oskar, Sami) ve stat ödülleri, sinematik sahneler, Ayarlar (zorluk, yazı hızı, renk körü işaretleri, ekran sarsıntısı) | ✅ Bitti |
| 4 | Tarihî yan görevler ve görev günlüğü | ⏭ Sıradaki |
| 5 | Müzik, ses efektleri, metin taşma testleri | |
| 6 | Denge, kayıt/yükleme, itch.io ve Windows paketleri | |

## 10. Hukuki ve etik notlar
- Gerçek kulüp adları, armaları, marşları ve logoları kullanılmayacak. Takımlar hayali isimlerle gelecek (ör. "Vestegnens Løver").
- Gerçek futbolcuların adı ve yüzü yok. 1992 görevi "o yaz" hikâyesi olarak anlatılacak, oyuncu ismi geçmeyecek.
- S-tog ve DSB logoları kopyalanmayacak. İstasyonlar genel "STATION" tabelasıyla gösterilecek.
- Semt ve yer adları (Nyhavn, Valby…) serbestçe kullanılabilir.
- Oyun "uofficielt fanspil / unofficial fan game" notunu taşır.

## 11. Parti 6 (sürüm 0.4.0)
- **Ana karakterler:** Alpis (Holte'li film delisi, gözlüklü, DRI 8, özel: Makas vuruşu) ve Bayram (sakallı, "bir planım var" esprisi, UDH 8, özel: Boğa hücumu, 74 px içindeki rakipleri yere serer). Kombi: Holte-Ekspres. Açılış sahnesi `duo`, Holte sahnesi, sinema sahnesi, 2 galibiyet sonrası sahne.
- **Maçlar:** semt maçları 7'ye 7 (mads, bayram, oskar, freja, alpis, hero, sami). Panna 3'e 3: hero, Alpis, Bayram.
- **Haritalar:** Valby 60x40 gerçek düzen (Nordisk Film Mosedalvej, Valby st. + Spinderiet, Big Bowl ve sinema Gl. Jernbanevej, Søndermarken, Carlsberg Byen + Elefantporten, Toftegårds Plads, Valby Idrætspark). Holte ayrı durak (44x32): Holte st., Vejlesø, Holte Havn, Geels Skov, Holtekollen kalıntısı, Holte Kirke, Søllerød Rådhus, Holte Midtpunkt, Reprise Teatret. Sinema iç mekânı.
- **İçerik:** "Mikkelsen-Banden og Kanelsneglens Hemmelighed" (sepya film, 11 sahne, Alpis/Bayram yorumları, 30 kr), Big Bowl (5 frame, nişan + güç), Nordisk Film figüran seçmesi (10 komut, reaksiyon).
- **Müzik:** WebAudio chiptune sıralayıcı; her semtin kendi orijinal teması, maç, tren, gece ninnisi (orijinal), mini oyunlarda "Lille Peter Edderkop" (halk ezgisi). "Hjulene på bussen" ve "Elefantens vuggevise" telifli olduğu için kullanılmadı, onların yerine benzer havada orijinal "tren" ve "ninni" melodileri yazıldı.
- **Sistem:** Pause menüsü (Devam / Takım / Kaydet / Yükle / Ayarlar / Başlık), 3 kayıt yuvası (`hh_slot1-3`), başlıkta "Indlæs spil". Ayarlar: müzik ve efekt sesi, ekran filtresi (CRT, VHS 1994, Game-Dreng, sepya), dil.

## 12. Parti 7 (sürüm 0.5.0)
- **Yeni haritalar:** Brøndby Strand (7 kule + PCB yüzünden yıkılmış 5 kulenin şantiyesi, Centrum, istasyon, Esplanadeparken, Brønden, Pension Brøndbyhus = 1910-12 Badehotel, açık bahçe sahası, Strandpark, marina), Amager Strandpark (M2, lagün, köprüler, plaj adası, Helgoland, cankurtaran kuleleri, rüzgâr türbinleri), Vedbæk (Kystbanen, Wenck istasyonu, landsteder, liman, Nord/Sydstrand, kilise), Christiania (kapı, "EU" tabelası, Den Grå Hal, Stadsgraven, çakıl saha), Nørrebro (Nørrebrogade, Superkilen 3 bölge, Assistens Kirkegård). Tren haritası 4 hatlı (S-tog, A, Kystbanen, metro).
- **Kanal turu:** Nyhavn → Skuespilhuset → Opera → Havfrue (turist kalabalığı) → Amalienborg → Christianshavn → Vor Frelsers → Diamant → Christiansborg → Børsen (2024 yangını sonrası iskele). Köprülerde ↓ ile eğil.
- **Oynanış:** Hyggeligaen (10 takım, 9 tur, simülasyon), kadro seçimi (7, ilk = kaleci), yorgunluk (maç +22, gün -30), Lone ile antrenman (+1, en fazla +3), saha türleri (kum yavaş, çakıl, gece kırmızı asfalt), Krag finali + 3 son + jenerik.
- **Yeni oyuncular:** Kim (pension, kaleci), Lærke (Amager), Viggo (Vedbæk), Frode (Christiania), Yasmin (Nørrebro); kendi takımları yenilince katılırlar.
- **Sosyal:** 2 oyuncu (P1 WASD+J/K, P2 oklar + . / , veya 2. kol), TV spiker, günlük görev + rozet, çıkartma albümü, foto modu (PNG indirir), 40 günlük mevsim döngüsü (Jul, Fastelavn, Sankt Hans), yan görevler (DSB formu, Jante komşu, scooter, ladcykel, iş görüşmesi takımı), Reprise'de siyah-beyaz sessiz film, kayıt dışa/içe aktarma.
