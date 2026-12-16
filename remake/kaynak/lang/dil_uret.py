import json
L={}
def t(k,da,en,tr): L[k]=(da,en,tr)
# baslik / menu
t('title_sub','Remake · Del 1: København','Remake · Part 1: Copenhagen','Remake · Bölüm 1: Kopenhag')
t('t_continue','Fortsæt','Continue','Devam et'); t('t_new','Nyt spil','New game','Yeni oyun'); t('t_lang','Sprog: Dansk','Language: English','Dil: Türkçe')
t('t_press','Tryk A','Press A','A tuşuna bas'); t('t_newwarn','Overskriv gemt spil? A = ja','Overwrite save? A = yes','Kayıt silinsin mi? A = evet')
t('m_resume','Fortsæt','Resume','Devam'); t('m_map','Kort','Map','Harita'); t('m_lang','Sprog','Language','Dil'); t('m_music','Musik','Music','Müzik'); t('m_sfx','Lyd','Sound','Ses')
t('m_full','Fuld skærm','Fullscreen','Tam ekran'); t('m_title','Gem og afslut','Save and quit','Kaydet ve çık'); t('paused','PAUSE','PAUSED','DURAKLATILDI')
t('m_tour','Byturneringen','City tournament','Şehir turnuvası'); t('m_squad','Holdet','The team','Kadro'); t('m_stickers','Klistermærker','Stickers','Çıkartmalar'); t('m_mapt','København','Copenhagen','Kopenhag')
t('h_talk','Tal','Talk','Konuş'); t('h_look','Se','Look','Bak'); t('h_train','S-tog','S-train','S-tren'); t('h_sprint','Løb / Rul','Run / Roll','Koş / Yuvarlan'); t('h_map','Kort','Map','Harita')
t('h_back','Tilbage','Back','Geri'); t('h_ok','Vælg','Select','Seç'); t('cred','Grafik og musik: Ninja Adventure (Pixel-Boy, AAA) · CC0 · Fangame af SefBlood','Art and music: Ninja Adventure (Pixel-Boy, AAA) · CC0 · Fan game by SefBlood','Grafik ve müzik: Ninja Adventure (Pixel-Boy, AAA) · CC0 · SefBlood hayran oyunu')
# semtler
t('dist_valby','Valby','Valby','Valby'); t('dist_frb','Frederiksberg','Frederiksberg','Frederiksberg'); t('dist_nor','Nørrebro','Nørrebro','Nørrebro'); t('dist_city','Indre By','Inner City','Merkez (Indre By)')
t('dist_chv','Christianshavn','Christianshavn','Christianshavn'); t('dist_christiania','Christiania','Christiania','Christiania'); t('dist_holmen','Kastellet','Kastellet','Kastellet')
# gorevler
t('q0','Tal med træner Holm ved buret','Talk to Coach Holm by the cage','Kafesteki Koç Holm ile konuş')
t('q1','Køb en kanelsnegl hos bageren på Strøget','Buy a cinnamon swirl at the Strøget bakery','Strøget’teki fırından tarçınlı çörek al')
t('q2','Tilbage til Holm med kanelsneglen','Back to Holm with the swirl','Çörekle Holm’a dön')
t('q3','Første kamp: udfordr Havnens Børn i buret','First match: challenge the Harbour Kids in the cage','İlk maç: kafesteki Liman Çocukları’na meydan oku')
t('q4','Byturnering: vind i 4 bydele ({0}/4)','City tournament: win in 4 districts ({0}/4)','Şehir turnuvası: 4 semtte kazan ({0}/4)')
t('q5','Turneringen er vundet! Tal med Holm','Tournament won! Talk to Holm','Turnuva kazanıldı! Holm ile konuş')
t('q6','Hyggeligaen, runde {1}: spil mod {0}','Hygge League, round {1}: play {0}','Hygge Ligi, {1}. tur: {0} ile oyna')
t('q6f','Top 2! Find Krag ved Kongens Nytorv','Top 2! Find Krag at Kongens Nytorv','İlk 2! Krag’ı Kongens Nytorv’da bul')
t('q6x','Tal med Holm om ligaen','Talk to Holm about the league','Lig hakkında Holm ile konuş')
t('q7','Del 1 fuldført · Vestegnen venter','Part 1 complete · The western suburbs await','Bölüm 1 bitti · Batı banliyöleri bekliyor')
# isimler
for k,v in dict(holm='Træner Holm',krag='Direktør Krag',alpis='Alpis',bayram='Bayram',mads='Mads',freja='Freja',oskar='Oskar',frode='Frode',yasmin='Yasmin',lone='Lone',baker='Bageren',guide='Kanalguide',captain='Anfører').items():
    en={'Træner Holm':'Coach Holm','Direktør Krag':'Director Krag','Bageren':'The baker','Kanalguide':'Canal guide','Anfører':'Captain'}.get(v,v)
    tr={'Træner Holm':'Koç Holm','Direktør Krag':'Direktör Krag','Bageren':'Fırıncı','Kanalguide':'Kanal rehberi','Anfører':'Kaptan'}.get(v,v)
    t('nm_'+k,v,en,tr)
# takimlar
t('lg_us','Panna XI','Panna XI','Panna XI'); t('tm_haven','Havnens Børn','Harbour Kids','Liman Çocukları'); t('tm_valby','Valby Vikinger','Valby Vikings','Valby Vikingleri')
t('tm_frb','Frederiksberg Fasaner','Frederiksberg Pheasants','Frederiksberg Sülünleri'); t('tm_nor','Nørrebro Neon','Nørrebro Neon','Nørrebro Neon'); t('tm_fri','Fristaden FC','Freetown FC','Özgür Şehir FC'); t('tm_krag','Krag Akademiet','Krag Academy','Krag Akademisi')
t('lg_title','Hyggeligaen','Hygge League','Hygge Ligi'); t('lg_head','HOLD                K   +/-  P','TEAM                P   +/-  PTS','TAKIM               O   +/-  P')
# hikaye
t('st_krag1','Søde. Et gadehold i et rustent bur. Jeg er Krag, fra Krag Akademiet.','Cute. A street team in a rusty cage. I’m Krag, of the Krag Academy.','Ne tatlı. Paslı kafeste bir sokak takımı. Ben Krag, Krag Akademisi.')
t('st_krag2','Buret er for alle børn i Nyhavn, Krag. Det er ikke til salg.','The cage belongs to every kid in Nyhavn, Krag. It’s not for sale.','Kafes Nyhavn’daki bütün çocukların, Krag. Satılık değil.')
t('st_krag3','Alt er til salg. Vind byen og ligaen, ellers bygger jeg en privat bane her.','Everything is for sale. Win the city and the league, or I build a private pitch here.','Her şey satılık. Şehri ve ligi kazanın, yoksa buraya özel saha yaparım.')
t('st_krag4','Så vinder vi byen. Og ligaen.','Then we’ll win the city. And the league.','O zaman şehri kazanırız. Ligi de.')
t('st_krag5','Vi ses i finalen. Mine droner glæder sig.','See you in the final. My drones can’t wait.','Finalde görüşürüz. Dronlarım sabırsızlanıyor.')
t('h_snegl','Først: ingen taktik uden kanelsnegl. Bageren på Strøget, tak!','First: no tactics without a cinnamon swirl. The bakery on Strøget, please!','Önce: tarçınlı çörek olmadan taktik olmaz. Strøget’teki fırın, lütfen!')
t('h_first','Perfekt. Nu: Havnens Børn i buret. Spil, aflever, nyd det.','Perfect. Now: the Harbour Kids in the cage. Play, pass, enjoy it.','Harika. Şimdi kafeste Liman Çocukları. Oyna, pas ver, tadını çıkar.')
t('h_after1','Første sejr! Nu skal byen se os: Valby, Frederiksberg, Nørrebro og Christiania.','First win! Now the city must see us: Valby, Frederiksberg, Nørrebro and Christiania.','İlk galibiyet! Şimdi şehir bizi görmeli: Valby, Frederiksberg, Nørrebro ve Christiania.')
t('h_retry','Bare rolig. Tal med anføreren og prøv igen.','Easy now. Talk to the captain and try again.','Sakin. Kaptanla konuş, tekrar dene.')
t('h_tour','Tag S-toget mellem bydelene. Stationerne står på kortet.','Take the S-train between districts. Stations are on the map.','Semtler arasında S-trene bin. İstasyonlar haritada.')
t('h_train','Lone ved Nyhavn træner holdet, hvis du har kroner.','Lone by Nyhavn trains the team, if you have kroner.','Nyhavn’daki Lone, paran varsa takımı çalıştırır.')
t('st_liga1','Turneringen er vundet, men Krag giver ikke op.','The tournament is won, but Krag won’t give up.','Turnuva kazanıldı ama Krag pes etmiyor.')
t('st_liga2','Planen: Hyggeligaen. Seks hold, fem runder. Top to møder Krag.','The plan: the Hygge League. Six teams, five rounds. Top two face Krag.','Plan: Hygge Ligi. Altı takım, beş tur. İlk iki Krag’la karşılaşır.')
t('st_liga4','Tabellen ligger i pausemenuen. Find næste modstander på kortet.','The table is in the pause menu. Find the next opponent on the map.','Puan tablosu duraklatma menüsünde. Sıradaki rakibi haritada bul.')
t('h_league','Næste modstander er markeret på kortet. Kom så!','The next opponent is marked on the map. Let’s go!','Sıradaki rakip haritada işaretli. Hadi!')
t('h_final','Top to! Krag venter ved Kongens Nytorv. Nu gælder det buret.','Top two! Krag waits at Kongens Nytorv. Now it’s about the cage.','İlk iki! Krag Kongens Nytorv’da bekliyor. Şimdi iş kafes için.')
t('h_lgfail','Ikke top to. Vi starter en ny sæson. Hovedet op!','Not top two. We start a new season. Chin up!','İlk ikide değiliz. Yeni sezon başlıyor. Başını dik tut!')
t('h_done','Buret er reddet. Men jeg har hørt om et hold i Brøndby…','The cage is saved. But I’ve heard of a team in Brøndby…','Kafes kurtuldu. Ama Brøndby’de bir takım duydum…')
t('d_krag','Hyggeligt hold. Jeg glæder mig til at købe buret.','Cosy team. I look forward to buying the cage.','Şirin takım. Kafesi satın almayı dört gözle bekliyorum.')
t('d_krag_challenge','Så I overlevede ligaen. Mit akademi har 14 trænere og 3 droner. Finalen starter nu!','So you survived the league. My academy has 14 coaches and 3 drones. The final starts now!','Ligden sağ çıktınız demek. Akademimde 14 antrenör ve 3 dron var. Final şimdi başlıyor!')
t('k_win','Alt kan købes. Selv en sejr. Prøv igen, hvis du tør.','Everything can be bought. Even a win. Try again if you dare.','Her şey satın alınır. Galibiyet bile. Cesaretin varsa tekrar dene.')
t('t_bayram','Jeg dækker midten. Ingen kommer forbi mig og min mors frikadeller.','I cover the middle. Nobody gets past me and my mum’s meatballs.','Ortayı ben tutarım. Kimse beni ve annemin köftelerini geçemez.')
t('t_mads','Jeg skyder hårdt. Nogle gange endda mod målet.','I shoot hard. Sometimes even at the goal.','Sert şut atarım. Bazen kaleye bile.')
t('t_freja','Hold B nede for at spurte. Jeg spurter altid.','Hold B to sprint. I always sprint.','Depar için B’yi basılı tut. Ben hep deparlarım.')
t('t_oskar','Jeg står i mål. Det er stille og fint derinde.','I’m in goal. It’s quiet and nice in there.','Kalede ben varım. Orası sessiz ve güzel.')
t('b_sell','Én kanelsnegl, varm fra ovnen. 25 kroner, tak!','One cinnamon swirl, warm from the oven. 25 kroner, please!','Fırından yeni çıkmış bir tarçınlı çörek. 25 kron, lütfen!')
t('b_again','Endnu en snegl? Du får fuld energi igen. 15 kroner.','Another swirl? Full energy again. 15 kroner.','Bir çörek daha mı? Enerjin doldu. 15 kron.')
t('b_poor','Du mangler kroner. Vind en kamp først!','You’re short of kroner. Win a match first!','Paran yetmiyor. Önce bir maç kazan!')
t('l_early','Kom tilbage, når I har vundet jeres første kamp.','Come back after your first win.','İlk galibiyetinizden sonra gel.')
t('l_poor','Træning koster 40 kroner. Hyggeligt, men ikke gratis.','Training costs 40 kroner. Cosy, but not free.','Antrenman 40 kron. Keyifli ama bedava değil.')
t('l_tr1','Skudtræning ved kanalen! Holdets skud +1.','Shooting drills by the canal! Team shooting +1.','Kanal kenarında şut çalışması! Takımın şutu +1.')
t('l_tr2','Afleveringer mellem cyklerne! Holdets afleveringer +1.','Passing between the bikes! Team passing +1.','Bisikletlerin arasında pas! Takımın pası +1.')
t('l_tr3','Tacklinger i regnvejr! Holdets tacklinger +1.','Tackling in the rain! Team tackling +1.','Yağmurda müdahale! Takımın müdahalesi +1.')
t('l_tr0','Trappeløb ved Rundetårn! Holdets fart +1.','Stair runs at the Round Tower! Team speed +1.','Yuvarlak Kule’de merdiven koşusu! Takımın hızı +1.')
t('g_tour','Kanaltur rundt i havnen? 30 kroner. Hop om bord!','A canal tour round the harbour? 30 kroner. Hop aboard!','Limanda kanal turu? 30 kron. Atla bakalım!')
t('g_poor','Kanalturen koster 30 kroner.','The canal tour costs 30 kroner.','Kanal turu 30 kron.')
t('tour_1','Nyhavn blev gravet i 1670’erne. Husene var engang værtshuse for sømænd.','Nyhavn was dug in the 1670s. The houses were once sailors’ taverns.','Nyhavn 1670’lerde kazıldı. Evler bir zamanlar denizci meyhaneleriydi.')
t('tour_2','Inderhavnsbroen kaldes „kyssebroen“: de to halvdele mødes på midten.','The Inner Harbour Bridge is called the “kissing bridge”: its halves meet in the middle.','İç Liman Köprüsü’ne “öpüşen köprü” denir: iki yarısı ortada buluşur.')
t('tour_3','Til højre: Christiansborg på Slotsholmen, hvor Folketinget mødes.','On the right: Christiansborg on Slotsholmen, home of the Danish parliament.','Sağda: Slotsholmen’deki Christiansborg, Danimarka meclisi orada toplanır.')
t('tour_4','Til venstre: Vor Frelsers Kirke. Spiret har en trappe udenpå.','On the left: the Church of Our Saviour. Its spire has stairs on the outside.','Solda: Kurtarıcımız Kilisesi. Kulesinin merdivenleri dışarıda.')
t('tour_5','Mod nord ligger Kastellet, en stjerneformet fæstning fra 1600-tallet.','To the north lies Kastellet, a star-shaped fortress from the 1600s.','Kuzeyde Kastellet var, 1600’lerden yıldız biçimli bir kale.')
t('tour_skip','B: spring over','B: skip','B: geç')
t('tr_title','S-tog · Vælg station','S-train · Choose station','S-tren · İstasyon seç')
for k,v in dict(st_valby='Valby St.',st_frb='Frederiksberg St.',st_nor='Nørrebro St.',st_kgn='Kongens Nytorv St.',st_hbg='Hovedbanegården',st_chv='Christianshavn St.').items(): t(k,v,v.replace('Hovedbanegården','Central Station'),v.replace('Hovedbanegården','Merkez İstasyonu'))
# kaptanlar
t('c_haven_early','Snak med Holm først. Han har altid en plan.','Talk to Holm first. He always has a plan.','Önce Holm’la konuş. Onun hep bir planı vardır.')
t('c_haven','Havnens Børn klar! Taber betaler is.','Harbour Kids ready! Loser buys ice cream.','Liman Çocukları hazır! Kaybeden dondurma ısmarlar.')
t('c_haven_again','Revanche i buret? Altid!','Rematch in the cage? Always!','Kafeste rövanş mı? Her zaman!')
t('c_early','Vi spiller kun mod hold, der har vundet noget. Kom tilbage senere.','We only play teams that have won something. Come back later.','Sadece bir şey kazanmış takımlarla oynarız. Sonra gel.')
t('c_valby','Velkommen til Valby! Vores bakke er stejl, vores forsvar er stejlere.','Welcome to Valby! Our hill is steep, our defence steeper.','Valby’ye hoş geldin! Tepemiz dik, savunmamız daha dik.')
t('c_frb','Frederiksberg Fasaner. Vi spiller fint, men vi tackler hårdt.','Frederiksberg Pheasants. We play pretty, but we tackle hard.','Frederiksberg Sülünleri. Güzel oynarız ama sert gireriz.')
t('c_nor','Nørrebro Neon uden Yasmin? Vi klarer os. Kom an!','Nørrebro Neon without Yasmin? We’ll manage. Bring it!','Yasmin’siz Nørrebro Neon mu? İdare ederiz. Gel bakalım!')
t('c_fri','Fristaden FC spiller videre. Geden er fodret.','Freetown FC plays on. The goat is fed.','Özgür Şehir FC oynamaya devam. Keçi beslendi.')
t('c_again','Godt kæmpet. Kom tilbage og tag revanche!','Well fought. Come back for a rematch!','İyi mücadele. Rövanş için gel!')
t('d_yasmin_early','Natkamp på Den Røde Plads er kun for hold, der har vist noget.','The night match on Red Square is only for teams that have shown something.','Kırmızı Meydan’daki gece maçı kendini gösteren takımlar için.')
t('d_yasmin_m','Superkilen: rød asfalt, neonskilte fra hele verden og ingen tilskuere. Kun altanerne.','Superkilen: red asphalt, neon signs from all over the world and no spectators. Only the balconies.','Superkilen: kırmızı asfalt, dünyanın her yerinden neon tabelalar, seyirci yok. Sadece balkonlar.')
t('d_yasmin_join','Du kan spille på asfalt. Jeg dribler bedre end nogen på Nørrebrogade. Jeg er med!','You can play on asphalt. I dribble better than anyone on Nørrebrogade. I’m in!','Asfaltta oynayabiliyorsun. Nørrebrogade’de herkesten iyi çalım atarım. Ben de varım!')
t('d_frode_early','Fristaden FC spiller ikke mod begyndere. Det er ikke en regel, bare en stemning.','Freetown FC doesn’t play beginners. Not a rule, just a vibe.','Özgür Şehir FC acemilerle oynamaz. Kural değil, sadece bir his.')
t('d_frode_m','Grusbanen! Ingen dommer, ingen offside. Vi spiller, til nogen skal fodre geden.','The gravel pitch! No referee, no offside. We play until someone has to feed the goat.','Çakıl saha! Hakem yok, ofsayt yok. Biri keçiyi beslemeye gidene kadar oynarız.')
t('d_frode_join','Du spillede med hjerte. Jeg syr mine egne støvler af cykelslanger. Vil du have mig?','You played with heart. I sew my own boots from bike tubes. Want me on the team?','Yürekle oynadın. Kramponlarımı bisiklet iç lastiğinden dikerim. Beni takıma alır mısın?')
# fodgaengere
peds=[('Hej! Pas på cyklerne, de har altid travlt.','Hi! Watch the bikes, they’re always in a hurry.','Merhaba! Bisikletlere dikkat, hep acelecidirler.'),
('Det er hyggeligt vejr i dag. Eller også regner det om fem minutter.','Lovely weather today. Or it rains in five minutes.','Bugün hava güzel. Ya da beş dakika sonra yağmur yağar.'),
('Har du set Rundetårn? Der er ingen trapper, kun en snoet rampe.','Seen the Round Tower? No stairs, just a spiral ramp.','Yuvarlak Kule’yi gördün mü? Merdiven yok, sadece sarmal rampa.'),
('Jeg har spillet i buret i Nyhavn siden jeg var otte.','I’ve played in the Nyhavn cage since I was eight.','Sekiz yaşımdan beri Nyhavn’daki kafeste oynarım.'),
('Krag vil bygge en privat bane? Ikke på min vagt!','Krag wants a private pitch? Not on my watch!','Krag özel saha mı yapacak? Ben izin vermem!'),
('Klistermærker? Jeg så et glimte ved Kastellet.','Stickers? I saw one glinting near Kastellet.','Çıkartma mı? Kastellet yakınında bir şey parladı.'),
('S-toget er hurtigere end at gå. Men gåturen er smukkere.','The S-train is faster than walking. But the walk is prettier.','S-tren yürümekten hızlı. Ama yürüyüş daha güzel.'),
('Fællesskab, fodbold og kaffe. Det er hele hemmeligheden.','Community, football and coffee. That’s the whole secret.','Dayanışma, futbol ve kahve. Bütün sır bu.')]
for i,(a,b,c) in enumerate(peds): t('ped_%d'%i,a,b,c)
# skilte / ting
t('sg_valbybakke','Valby Bakke · Klatr op ad skrænten eller tag trappen mod øst','Valby Hill · Climb the slope or take the stairs to the east','Valby Tepesi · Yamaçtan tırman ya da doğudaki merdiveni kullan')
t('sg_next','Amager og Brøndby · Kommer i Del 2','Amager and Brøndby · Coming in Part 2','Amager ve Brøndby · Bölüm 2’de geliyor')
t('d_cist','Cisternerne under Søndermarken. Engang byens vandreservoir, nu et kunstrum.','The Cisterns under Søndermarken. Once the city’s water reservoir, now an art space.','Søndermarken altındaki Sarnıçlar. Bir zamanlar şehrin su deposu, şimdi sanat mekânı.')
t('d_rt','Rundetårn, 1642. En snoet rampe fører op til et observatorium.','The Round Tower, 1642. A spiral ramp leads to an observatory.','Yuvarlak Kule, 1642. Sarmal bir rampa gözlemevine çıkar.')
# kucuk bildirimler
t('p_cold','For koldt og dybt!','Too cold and deep!','Çok soğuk ve derin!'); t('p_fell','Du gled!','You slipped!','Kaydın!'); t('p_sank','Du sank…','You sank…','Battın…')
t('p_bike','Pas på cyklen!','Mind the bike!','Bisiklete dikkat!'); t('p_tour','Turnering {0}/4','Tournament {0}/4','Turnuva {0}/4'); t('p_join','{0} er med på holdet!','{0} joins the team!','{0} takıma katıldı!')
t('p_stk','Klistermærke {0}/{1}!','Sticker {0}/{1}!','Çıkartma {0}/{1}!'); t('p_stk_all','Albummet er fuldt! +200 kr','Album complete! +200 kr','Albüm tamam! +200 kr'); t('p_station','Ny S-togsstation fundet','New S-train station found','Yeni S-tren istasyonu bulundu')
t('tip_top2','Top to! Find Krag ved Kongens Nytorv','Top two! Find Krag at Kongens Nytorv','İlk iki! Krag’ı Kongens Nytorv’da bul'); t('tip_lgfail','Sæsonen er slut. Tal med Holm','The season is over. Talk to Holm','Sezon bitti. Holm ile konuş')
for k,v in dict(stk_bakke=('Valby Bakke','Valby Hill','Valby Tepesi'),stk_elefant=('Elefantporten','The Elephant Gate','Fil Kapısı'),stk_pavilion=('Det Kinesiske Lysthus','The Chinese Pavilion','Çin Köşkü'),
  stk_slot=('Frederiksberg Slot','Frederiksberg Palace','Frederiksberg Sarayı'),stk_cistern=('Cisternerne','The Cisterns','Sarnıçlar'),stk_assistens=('Assistens Kirkegård','Assistens Cemetery','Assistens Mezarlığı'),
  stk_superkilen=('Superkilen','Superkilen','Superkilen'),stk_raadhus=('Rådhuset','City Hall','Belediye Binası'),stk_rundetaarn=('Rundetårn','The Round Tower','Yuvarlak Kule'),stk_borg=('Christiansborg','Christiansborg','Christiansborg'),
  stk_nyhavn=('Nyhavn','Nyhavn','Nyhavn'),stk_frelsers=('Vor Frelsers Kirke','Church of Our Saviour','Kurtarıcımız Kilisesi'),stk_christiania=('Christiania','Christiania','Christiania'),stk_kastel=('Kastellet','Kastellet','Kastellet')).items():
    t(k,*v)
# mac
t('mh_pass','Aflever','Pass','Pas'); t('mh_shoot','Skyd (hold)','Shoot (hold)','Şut (basılı)'); t('mh_sprint','Spurt','Sprint','Depar'); t('mh_tackle','Tackl','Tackle','Müdahale'); t('mh_switch','Skift','Switch','Değiştir')
t('m_goal','MÅL!','GOAL!','GOL!'); t('m_goal_them','Mål imod…','They score…','Gol yedik…'); t('m_ht','Halvleg','Half-time','Devre arası'); t('m_ft','Slutfløjt','Full time','Maç sonu')
t('m_win','SEJR!','VICTORY!','GALİBİYET!'); t('m_draw','Uafgjort','Draw','Beraberlik'); t('m_lose','Nederlag','Defeat','Yenilgi')
t('cm_start','Kampen er i gang!','The match is on!','Maç başladı!'); t('cm_save','Kæmpe redning!','Huge save!','Müthiş kurtarış!'); t('cm_parry','Keeperen slår den væk!','The keeper parries it!','Kaleci çeliyor!')
t('cm_tackle','Flot tackling!','Great tackle!','Harika müdahale!'); t('cm_goal','Hvilket mål! Publikum jubler!','What a goal! The crowd erupts!','Ne gol! Tribünler coştu!'); t('cm_goal_them','Modstanderen scorer. Op igen!','The opponents score. Get back up!','Rakip attı. Hadi toparlan!'); t('cm_ht','Fløjt til halvleg','Whistle for half-time','Devre arası düdüğü')
# son
t('end1','Krag pakker sine droner og går hjem.','Krag packs up his drones and goes home.','Krag dronlarını toplayıp evine gidiyor.')
t('end2','Buret i Nyhavn tilhører stadig alle børn.','The Nyhavn cage still belongs to every kid.','Nyhavn’daki kafes hâlâ bütün çocukların.')
t('end3','Men ude vest for byen venter nye hold…','But west of the city, new teams are waiting…','Ama şehrin batısında yeni takımlar bekliyor…')
t('end4','DEL 1 SLUT','END OF PART 1','BÖLÜM 1 SONU'); t('end5','Du kan spille videre i ligaen og udforske byen.','Keep playing the league and exploring the city.','Ligde oynamaya ve şehri keşfetmeye devam edebilirsin.')
for i,c in enumerate(['da','en','tr']):
    json.dump({k:v[i] for k,v in L.items()},open(f'/home/claude/hhr/lang/{c}.json','w'),ensure_ascii=False,indent=0)
print(len(L))
