# Nyhavn test haritasi (Parti 1). 48x30 tile, 16px.
W,H=48,30
M=[['.']*W for _ in range(H)]
def rect(x0,y0,x1,y1,c):
    for y in range(y0,y1+1):
        for x in range(x0,x1+1): M[y][x]=c
# kuzey: renkli Nyhavn evleri (satir 0-5), cati satir 0
rect(0,0,W-1,0,'^')
rect(0,1,W-1,5,'H')
for x in (6,15,27,38): M[5][x]='D'   # kapilar
M[5][15]='K'   # bageri kapisi
rect(0,6,W-1,8,'.')
for x in range(2,W,6): M[6][x]='l'   # sokak lambasi
M[7][20]='u'  # kanelsnegl tabelasi/bank
# kanal
rect(0,9,W-1,12,'~')
for x,y in ((4,10),(10,11),(17,10),(31,11),(37,10),(43,11)): M[y][x]='b'; M[y][x+1]='c'
rect(22,9,24,12,':')   # kopru
rect(0,13,W-1,14,'.')
for x in range(5,W,9): M[13][x]='k'  # bisiklet park
# bisiklet yolu
rect(0,15,W-1,16,'=')
# alt bolge
rect(0,17,W-1,H-1,'.')
# S-tog istasyonu
rect(2,18,9,21,'S'); M[21][5]='s'
# park
rect(13,18,30,27,'g')
for x,y in ((14,19),(18,24),(26,19),(29,26),(15,26),(22,22)): M[y][x]='t'
M[21][20]='F'; M[24][24]='B'; M[24][25]='B'
rect(19,18,21,27,'p') ; # park yolu
M[21][20]='F'
# panna kafesi
rect(34,19,43,26,'#'); rect(35,20,42,25,'o'); M[19][38]='o'; M[19][39]='o'
# sinir agaclari
for x in range(0,W): M[H-1][x]='t'
for y in range(17,H): M[y][0]='t'; M[y][W-1]='t'
MAP=[''.join(r) for r in M]
SOLID='^HDKb c~S#tFlkuB'.replace(' ','')
# erisilebilirlik
from collections import deque
st=(20,7);seen={st};q=deque([st])
while q:
    x,y=q.popleft()
    for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
        a,b=x+dx,y+dy
        if 0<=a<W and 0<=b<H and (a,b) not in seen and MAP[b][a] not in SOLID:
            seen.add((a,b));q.append((a,b))
assert (38,22) in seen, 'kafes'
assert (5,22) in seen
if __name__=='__main__':
    print('\n'.join(MAP));print(len(seen))

# ================= PARTI 2: semtler ve ic mekanlar =================
def grid(w,h,c):return [[c]*w for _ in range(h)]
def R_(M,x0,y0,x1,y1,c):
    for y in range(y0,y1+1):
        for x in range(x0,x1+1): M[y][x]=c
def border(M,c='t',top=False):
    h=len(M);w=len(M[0])
    for x in range(w):
        M[h-1][x]=c
        if top:M[0][x]=c
    for y in range(h):M[y][0]=c;M[y][w-1]=c
def fin(M):return [''.join(r) for r in M]
SOLID=SOLID+'IJNCYZhwfVvRPXATQUEnOWsrMmL!Øz12345678y'   # G (cim saha) yurunur
def reach(Mp,st,targets,name):
    from collections import deque
    W_,H_=len(Mp[0]),len(Mp);seen={st};q=deque([st])
    while q:
        x,y=q.popleft()
        for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
            a,b=x+dx,y+dy
            if 0<=a<W_ and 0<=b<H_ and (a,b) not in seen and Mp[b][a] not in SOLID:
                seen.add((a,b));q.append((a,b))
    for t in targets: assert t in seen,(name,t)
# ---- VALBY: eski sanayi, amator saha, Valby Parken ----
V=grid(40,28,'g')
R_(V,0,0,39,0,'J');R_(V,0,1,39,4,'I')
for x in (6,15,24):V[0][x]='C'
R_(V,28,1,35,4,'S');V[4][31]='s';V[4][10]='O'
R_(V,0,5,39,6,'a');R_(V,0,7,39,7,'=')
R_(V,2,9,25,24,'G');
for y in (15,16,17):V[y][2]='N';V[y][25]='N'
R_(V,28,9,38,26,'g')
for x,y in ((29,10),(33,12),(37,10),(30,16),(36,15),(29,23),(34,25),(37,21)):V[y][x]='t'
R_(V,31,9,32,26,'p');V[19][34]='B';V[19][35]='B'
R_(V,34,17,37,19,'W') ; V[19][34]='B';V[19][35]='B'
R_(V,34,17,37,18,'W');V[19][34]='g';V[19][35]='g';V[20][34]='B';V[20][35]='B'
for y in range(8,27):V[y][0]='t';V[y][39]='t'
for x in range(40):V[27][x]='t'
VALBY=fin(V);reach(VALBY,(31,5),[(10,5),(12,16),(31,20)],'valby')
# ---- FREDERIKSBERG: saray bahcesi ----
F=grid(40,28,'g')
R_(F,10,0,29,0,'Z');R_(F,10,1,29,5,'Y')
R_(F,0,0,9,0,'t');R_(F,30,0,39,0,'t')
R_(F,18,6,21,27,'p');R_(F,2,6,37,7,'p')
for y in range(9,27,2):F[y][17]='t';F[y][22]='t'
for (x0,x1) in ((3,14),(25,36)):
    R_(F,x0,9,x1,15,'h');R_(F,x0+1,10,x1-1,14,'f');R_(F,x0+1,12,x1-1,12,'p');R_(F,(x0+x1)//2,9,(x0+x1)//2,15,'p')
R_(F,18,16,21,18,'p');R_(F,19,16,20,17,'w')
R_(F,2,20,7,23,'S');F[23][4]='s'
for x,y in ((10,20),(13,24),(28,21),(33,25),(30,19),(12,19)):F[y][x]='t'
F[22][25]='B';F[22][26]='B'
border(F)
FREDERIKSBERG=fin(F);reach(FREDERIKSBERG,(4,24),[(19,8),(19,19),(30,22)],'frb')
# ---- LYNGBY & HOLTE: gol, orman, villalar ----
L=grid(40,28,'g')
for i,x0 in enumerate((10,17,34)):
    R_(L,x0,1,x0+4,1,'v');R_(L,x0,2,x0+4,4,'V')
R_(L,24,1,30,4,'S');L[4][27]='s'
R_(L,1,5,38,6,'p')
for y in range(7,27):
    for x in range(0,9):
        if (x+y*3)%4!=1 or x<2:L[y][x]='P'
R_(L,9,8,12,26,'p');R_(L,3,13,8,14,'p')
R_(L,14,12,38,26,'W')
for x in range(14,39):
    if x%3: L[12][x]='R'
for y in range(12,27):
    if y%3: L[y][14]='R'
R_(L,22,12,23,18,'j')
L[18][11]='X';L[10][11]='B'
for x,y in ((15,8),(20,9),(30,8),(36,10),(26,10)):L[y][x]='t'
R_(L,13,7,38,11,'g');R_(L,13,7,38,7,'p')
for x,y in ((16,9),(30,9),(36,9)):L[y][x]='t'
border(L,'P')
LYNGBY=fin(L);reach(LYNGBY,(27,5),[(22,17),(10,18),(5,13)],'lyngby')
# ---- VESTEGNEN (Brondby): stadyum, otopark, bloklar ----
B=grid(40,28,'g')
R_(B,6,1,33,8,'T');R_(B,18,8,21,8,'U')
for x,y in ((5,1),(34,1),(5,8),(34,8)):B[y][x]='Q'
R_(B,1,9,38,10,'p');R_(B,2,11,37,16,'a')
R_(B,2,18,10,25,'A');R_(B,28,18,37,25,'A')
R_(B,14,21,21,24,'S');B[24][17]='s'
R_(B,1,17,38,17,'p');R_(B,12,18,12,26,'p');R_(B,24,18,24,26,'p')
R_(B,25,19,26,20,'B')
B[19][25]='B';B[19][26]='B';B[20][25]='g';B[20][26]='g'
border(B)
for x in range(40):B[0][x]='t'
VESTEGNEN=fin(B);reach(VESTEGNEN,(17,25),[(19,9),(30,13),(26,21)],'vest')
# ---- IC MEKANLAR ----
K=grid(12,9,'e');border(K,'E');R_(K,0,0,11,0,'E')
R_(K,2,3,9,3,'n');K[8][6]='x';K[1][2]='E';K[1][9]='E'
BAGERI=fin(K)
O=grid(12,9,'e');border(O,'E');R_(O,0,0,11,0,'E')
R_(O,2,3,9,3,'n');O[8][6]='x';O[6][2]='E';O[6][9]='E';O[1][3]='E';O[1][8]='E'
SPORT=fin(O)
C=grid(14,10,'e');border(C,'E');R_(C,0,0,13,1,'E');C[9][7]='x'
for y in (4,6):
    R_(C,2,y,11,y,'Q2'[1])
CINEMA=fin(C)

# ---- VALBY (gercek duzen): Langgade kuzeyde, demiryolu ve istasyon ortada,
#      Toftegards Plads guneyde, Carlsberg Byen doguda, Idraetspark en guneyde ----
V=grid(40,34,'g')
R_(V,0,0,39,0,'J');R_(V,0,1,39,3,'I')                 # Valby Langgade evleri (kirmizi tugla)
R_(V,4,1,9,3,'V');R_(V,4,0,9,0,'v')                   # Valby Kro (beyaz, kirmizi cati)
R_(V,0,4,39,5,'a');R_(V,0,6,39,6,'=')                 # Valby Langgade + bisiklet yolu
R_(V,0,7,39,7,'.')
R_(V,12,8,21,10,'S');V[10][16]='s'                    # Valby st. (demiryolunun kuzeyinde)
R_(V,0,8,11,10,'I');R_(V,22,8,30,10,'I')
R_(V,12,11,21,11,'.')
R_(V,0,12,39,13,'r');R_(V,22,7,24,13,'a')             # demiryolu + Toftegards Alle koprusu
R_(V,0,14,39,15,'a');R_(V,0,16,39,16,'=')             # Vigerslev Alle
R_(V,22,16,24,33,'a')                                 # Toftegards Alle guneye
R_(V,0,17,9,21,'I');V[21][5]='O'                      # tugla bloklar + sportsbutik
R_(V,10,17,21,24,'q')                                 # Toftegards Plads
R_(V,12,17,15,19,'A');V[19][13]='A'                   # Valby Kulturhus
for x,y in ((17,20),(20,22),(11,23)):V[y][x]='t'
V[21][18]='B';V[21][19]='B'
R_(V,25,17,31,21,'q')
R_(V,32,8,39,21,'I');V[8][34]='C';V[8][38]='C'        # Carlsberg Byen eski bira fabrikasi
R_(V,32,8,39,8,'J');V[8][34]='C';V[8][38]='C'
R_(V,25,22,39,24,'.')
R_(V,0,22,9,24,'.')
R_(V,2,26,20,32,'G')                                  # Valby Idraetspark (amator saha)
for y in (28,29,30):V[y][2]='N';V[y][20]='N'
R_(V,25,25,39,33,'g')                                 # Valbyparken baslangici
for x,y in ((26,26),(30,28),(35,26),(38,30),(27,31),(33,32),(36,29)):V[y][x]='t'
R_(V,30,25,31,33,'p');R_(V,33,29,36,31,'W');V[27][33]='B';V[27][34]='B'
for y in range(25,34):V[y][0]='t';V[y][39]='t'
for x in range(40):V[33][x]='t'
VALBY=fin(V);reach(VALBY,(16,11),[(5,22),(10,29),(30,27),(28,18),(23,6)],'valby')
# ---- FREDERIKSBERG (gercek duzen): Alle + Runddel kuzeyde, romantik bahce, kanallar,
#      Cin koskü adada, zoo/fil evi batida, saray guneyde tepede, Roskildevej, Sondermarken ----
F=grid(40,34,'g')
R_(F,0,0,15,3,'H');R_(F,24,0,39,3,'H')                # Alle evleri
R_(F,2,1,9,3,'S');F[3][5]='s'                         # istasyon
R_(F,16,0,23,3,'a');
for y in range(0,4):F[y][16]='t';F[y][23]='t'
R_(F,16,0,16,3,'t');R_(F,23,0,23,3,'t');R_(F,17,0,22,3,'a')
R_(F,0,4,39,6,'.')                                    # Frederiksberg Runddel
R_(F,0,7,39,7,'h');R_(F,18,7,21,7,'.');F[7][17]='!';F[7][22]='!'   # ana giris
R_(F,1,8,38,26,'g')
# kivrimli kanal
import math
for x in range(5,38):
    yc=int(13+2.2*math.sin(x/4.0))
    for dy in range(0,2):F[yc+dy][x]='W'
R_(F,24,15,31,19,'W');R_(F,26,16,28,17,'g');F[16][27]='M'   # ada + Cin koskü
F[18][26]='j';F[19][26]='j'
for x in range(5,38):
    for y in range(8,22):
        pass
# kopru (kanal ustu) ana yolda
for y in range(8,27):
    if F[y][19]=='W' or F[y][20]=='W':F[y][19]='j';F[y][20]='j'
    elif F[y][19]=='g':F[y][19]='p';F[y][20]='p'
R_(F,6,20,33,20,'p')
for y in range(8,21):
    for x in (6,33):F[y][x]='j' if F[y][x]=='W' else 'p'
for x,y in ((9,9),(13,10),(25,9),(30,10),(36,9),(10,19),(15,18),(23,21),(35,22),(12,23),(28,23),(4,9),(36,18)):
    if F[y][x]=='g':F[y][x]='t'
# zoo: fil evi bati kenarda
R_(F,0,8,4,19,'#');R_(F,0,9,3,18,'z');R_(F,1,10,2,12,'m')
# kaskad ve saray (tepede)
R_(F,18,21,21,23,'L');R_(F,17,21,17,23,'p');R_(F,22,21,22,23,'p')
R_(F,12,24,27,24,'h');R_(F,17,24,22,24,'p')
R_(F,12,25,27,25,'Z');R_(F,12,26,27,29,'Y')
R_(F,4,25,10,29,'g');R_(F,29,25,35,29,'g')
for x,y in ((6,26),(9,28),(31,26),(34,28)):F[y][x]='t'
R_(F,0,30,39,31,'a')                                  # Roskildevej
R_(F,0,32,39,33,'t');R_(F,10,32,12,32,'g');F[32][11]='u2' if False else 'g'
R_(F,30,32,32,32,'q')                                 # Cisternerne giris camlari
F[32][31]='q'
FREDERIKSBERG=fin(F);reach(FREDERIKSBERG,(5,4),[(19,20),(17,22),(10,27),(31,31),(26,17)],'frb')

# ===== GENIS VALBY (gercek duzen, 2026) =====
# bati: Nordisk Film (Mosedalvej) | orta: Valby st. + Spinderiet, Gl. Jernbanevej: Big Bowl + biograf
# demiryolu dogu-bati | guney: Toftegards Plads, Idraetspark | dogu: Carlsberg Byen (Valby Bakke, Elefantporten)
# kuzeydogu: Sondermarken (Cisternerne)
V=grid(60,40,'g')
R_(V,0,0,45,0,'J');R_(V,0,1,45,1,'I');R_(V,4,0,9,0,'v');R_(V,4,1,9,1,'V')       # Langgade evleri + Valby Kro
R_(V,0,2,45,3,'a');R_(V,0,4,45,4,'=')                                           # Valby Langgade + cykelsti
R_(V,46,0,59,13,'g')                                                            # Sondermarken
for x,y in ((47,1),(50,2),(54,1),(57,3),(48,6),(52,5),(56,7),(49,10),(53,11),(58,10),(46,12)):V[y][x]='t'
R_(V,46,8,58,8,'p');R_(V,51,1,51,13,'p');V[5][54]='Ø';V[9][47]='Ø'               # Cisternerne cam girisleri
V[6][50]='B'
R_(V,0,5,13,12,'I');V[5][7]='3';V[5][8]='3'                                     # Nordisk Film (kirmizi cephe)
R_(V,14,5,15,14,'a')                                                            # Mosedalvej
R_(V,16,5,27,8,'y');V[8][21]='U2'[0] if False else 'y'                          # Spinderiet (cam cati)
V[8][21]='D'
R_(V,28,5,35,8,'S');V[8][31]='s'                                               # Valby st.
R_(V,36,5,43,8,'I');V[8][39]='2'                                               # biograf (Gl. Jernbanevej, istasyonun karsisi)
R_(V,16,9,45,10,'a')                                                            # Gammel Jernbanevej
R_(V,16,11,27,13,'I');V[11][21]='1'                                             # Big Bowl
R_(V,16,11,27,11,'I');V[11][21]='1'
R_(V,28,11,35,13,'.')
R_(V,0,13,13,14,'.')
R_(V,0,15,59,16,'r');R_(V,23,9,25,22,'a')                                       # demiryolu + Toftegards Alle koprusu
R_(V,0,17,45,18,'a');R_(V,0,19,45,19,'=')                                       # Vigerslev Alle
R_(V,0,20,9,25,'I');V[25][5]='O'                                               # tugla bloklar + sportsbutik
R_(V,10,20,22,26,'q');R_(V,12,20,15,22,'A')                                     # Toftegards Plads + Kulturhus
for x,y in ((17,23),(20,25),(11,25)):V[y][x]='t'
V[24][18]='B';V[24][19]='B'
R_(V,26,20,35,26,'q')
# Carlsberg Byen: Valby Bakke'de, Elefantporten
R_(V,46,14,59,14,'g')
R_(V,36,17,59,17,'p')
R_(V,46,18,59,30,'I');R_(V,46,18,59,18,'J');V[18][49]='C';V[18][56]='C'
R_(V,50,26,53,30,'q');V[26][51]='4';V[26][52]='4'                               # Elefantporten (gecit kuzeyden)
R_(V,40,20,45,30,'q');R_(V,36,20,39,24,'A')
R_(V,0,27,59,28,'a')
R_(V,2,30,22,37,'G')                                                            # Valby Idraetspark
for y in (32,33,34):V[y][2]='N';V[y][22]='N'
R_(V,26,29,59,38,'g')                                                           # Valbyparken
for x,y in ((27,30),(31,32),(36,30),(40,34),(45,31),(50,33),(55,30),(58,36),(29,36),(48,37)):V[y][x]='t'
R_(V,34,29,35,38,'p');R_(V,38,33,42,35,'W');V[32][36]='B';V[32][37]='B'
for y in range(29,40):V[y][0]='t';V[y][59]='t'
for x in range(60):V[39][x]='t'
VALBY=fin(V);reach(VALBY,(31,9),[(5,26),(10,33),(30,31),(28,22),(20,4),(7,4),(21,10),(39,9),(51,27),(51,9),(54,7),(21,9)],'valby')
# ===== HOLTE (gercek duzen, 2026) =====
# Holte st. (Hillerod-hatti, kuzey-guney), Kongevejen, Holte Midtpunkt, Reprise Teatret, raadhus (1942),
# Vejleso + Holte Havn (Fureso'ya rutebad), Geels Skov + Holtekollen kalintisi, Holte Kirke (Geels Bakke)
Ho=grid(44,32,'g')
R_(Ho,0,0,43,0,'P')
R_(Ho,0,4,43,5,'a');R_(Ho,0,6,25,6,'=')                                        # Kongevejen
R_(Ho,26,0,27,31,'r')                                                           # Nordbanen (kuzey-guney)
R_(Ho,26,4,27,5,'a')                                                            # gecit
R_(Ho,2,1,9,2,'v');R_(Ho,2,3,9,3,'V');R_(Ho,13,1,20,2,'v');R_(Ho,13,3,20,3,'V')  # villalar
R_(Ho,4,7,15,11,'A');R_(Ho,4,7,15,7,'y');Ho[11][9]='8'                          # Holte Midtpunkt
R_(Ho,18,8,25,12,'S');Ho[12][21]='s'                                            # Holte st. (Stationsvej)
R_(Ho,16,13,25,14,'.');R_(Ho,2,12,15,13,'.')
R_(Ho,3,14,9,16,'I');Ho[16][6]='2'                                              # Reprise Teatret
R_(Ho,30,6,39,9,'7');Ho[9][34]='7'                                              # raadhus (beyaz, saat kulesi)
R_(Ho,28,1,43,3,'v');R_(Ho,28,3,43,3,'V');R_(Ho,30,10,40,11,'p')
R_(Ho,2,18,24,29,'W');R_(Ho,10,17,16,17,'p');R_(Ho,12,18,13,22,'j')            # Vejleso + Holte Havn iskelesi
for x in range(2,25):
    if x%4==1:Ho[18][x]='R'
R_(Ho,0,30,25,31,'P')
R_(Ho,28,12,43,31,'P')                                                          # Geels Skov
for y in range(12,32):
    for x in range(28,44):
        if (x*7+y*3)%5==0:Ho[y][x]='g'
R_(Ho,31,12,40,31,'g')
for x,y in ((32,16),(35,21),(38,18),(33,26),(39,27),(36,29),(41,22),(30,22)):Ho[y][x]='P'
R_(Ho,34,13,36,14,'6')                                                          # Holte Kirke (Geels Bakke)
R_(Ho,30,15,40,15,'p');R_(Ho,35,15,35,31,'p')
R_(Ho,38,23,40,25,'5')                                                          # Holtekollen kalintisi
R_(Ho,0,17,1,29,'P')
HOLTE=fin(Ho);reach(HOLTE,(21,13),[(9,12),(6,17),(34,10),(12,22),(35,16),(37,24)],'holte')

# ================= PARTI 7: Brøndby Strand, Amager Strandpark, Vedbæk, Christiania, Nørrebro =================
SOLID=SOLID+'9i0*+$;'   # 9 hojhus, i hav, 0 pension, * Helgoland, + livreddertarn, $ kiosk, ; gravsten
# ----- BRØNDBY STRAND (Brøndby Strand Parkerne, Centrum, st., Strandparken, Pension Brøndbyhus, lystbådehavn)
Bs=grid(56,42,'g')
R_(Bs,0,0,55,1,'a');R_(Bs,0,2,55,2,'h')                                          # Køge Bugt Motorvejen + hæk
for i,x0 in enumerate((2,8,14,20,26,32)):                                        # 12 højhuse (7 står, 5 revet ned pga. PCB)
    R_(Bs,x0,3,x0+3,7,'9' if x0<26 else ',')
for i,x0 in enumerate((5,11,17,23,29,35)):
    R_(Bs,x0,9,x0+3,13,'9' if x0<23 else ',')
R_(Bs,0,8,41,8,'p');R_(Bs,40,3,46,7,'A');Bs[7][43]='D'                           # Brønden (kulturhus)
R_(Bs,0,14,55,14,'t');R_(Bs,0,15,55,16,'p')                                      # Esplanadeparken
for x in range(0,56,3):Bs[14][x]='g'
for x in range(1,56,4):Bs[17][x]='t'
R_(Bs,2,18,18,21,'A');Bs[21][10]='8'                                             # Brøndby Strand Centrum
R_(Bs,22,18,29,21,'S');Bs[21][25]='s'                                           # Brøndby Strand st.
R_(Bs,19,22,43,22,'q');R_(Bs,0,22,18,22,'.')
R_(Bs,0,23,55,24,'r');R_(Bs,24,23,26,24,'a')                                     # S-banen + underføring
R_(Bs,44,0,45,41,'a');R_(Bs,44,23,45,24,'a')                                     # Brøndbyvester Strandvej
R_(Bs,2,25,40,26,'v');R_(Bs,2,27,40,27,'V')                                      # parcelhuse
for x in range(4,40,7):Bs[27][x]='g';Bs[26][x]='g';Bs[25][x]='g'
R_(Bs,24,25,26,27,'.')
R_(Bs,0,28,55,28,'a')                                                            # Strandesplanaden
R_(Bs,6,29,17,32,'0');Bs[32][11]='D'                                             # Pension Brøndbyhus (gl. Brøndby Strand Badehotel 1910-12)
R_(Bs,19,29,28,33,'G');                                                          # pensionens åbne have-bane
for y in (30,31,32):Bs[y][19]='N';Bs[y][28]='N'
R_(Bs,29,29,43,33,'g');R_(Bs,0,29,5,33,'g')
for x,y in ((1,30),(31,30),(36,32),(41,29),(3,32)):Bs[y][x]='t'
R_(Bs,0,33,43,34,'%');R_(Bs,0,35,43,37,'d')                                      # klitter + strand (Køge Bugt Strandpark)
R_(Bs,0,38,55,41,'i')
R_(Bs,46,29,55,37,'i');R_(Bs,46,29,55,29,'q');R_(Bs,46,30,46,37,'-');R_(Bs,50,30,50,37,'-');R_(Bs,54,30,54,37,'-')  # Brøndby Lystbådehavn
for x,y in ((47,31),(48,34),(51,32),(52,35),(53,31)):Bs[y][x]='b'
R_(Bs,44,33,45,37,'d')
BRONDBY=fin(Bs);reach(BRONDBY,(25,22),[(10,22),(43,8),(11,33),(23,31),(10,36),(50,36),(30,8)],'brondby')
# ----- AMAGER STRANDPARK (lagune, strandø, Helgoland Søbadeanstalt, metro M2)
Am=grid(50,36,'g')
R_(Am,0,0,5,35,'I');R_(Am,0,0,5,0,'J')                                           # boligblokke
R_(Am,1,12,5,15,'S');Am[15][3]='s';R_(Am,0,16,5,17,'q')                          # Amager Strand st. (M2)
Am[16][3]='q'
R_(Am,6,0,7,35,'a');R_(Am,8,0,9,35,'q')                                          # Amager Strandvej + promenade
R_(Am,10,0,19,35,'W')                                                            # lagunen
for y0 in (6,17,29):R_(Am,10,y0,19,y0+1,':')                                     # broer
R_(Am,20,0,24,35,'%');R_(Am,25,0,25,35,'p');R_(Am,26,0,33,35,'d');R_(Am,34,0,49,35,'i')
for y in (4,15,26):R_(Am,21,y,23,y+1,'$')                                        # strandstationer
for y in range(0,36,3):Am[y][20]='g'
Am[10][29]='+';Am[22][29]='+'                                                    # livreddertårne
R_(Am,34,3,37,3,'-');R_(Am,38,1,43,4,'*')                                         # Helgoland
R_(Am,34,30,41,30,'-')                                                           # badebro syd
AMAGER=fin(Am);reach(AMAGER,(3,16),[(30,3),(37,3),(30,18),(22,10),(41,30)],'amager')
# ----- VEDBÆK (Kystbanen, Vedbæk st. af Heinrich Wenck, Strandvejen, havn, Nord- og Sydstrand)
Vb=grid(44,34,'g')
R_(Vb,0,0,3,33,'P');R_(Vb,4,0,5,33,'r')                                          # Trørød Skov + Kystbanen
R_(Vb,6,12,12,15,'S');Vb[15][9]='s'
R_(Vb,6,16,24,17,'a');R_(Vb,4,16,5,17,'a')                                       # Vedbæk Stationsvej
for x0 in (7,14,19):R_(Vb,x0,2,x0+3,3,'v');R_(Vb,x0,4,x0+3,4,'V')               # landsteder
for x0 in (7,14,19):R_(Vb,x0,20,x0+3,21,'v');R_(Vb,x0,22,x0+3,22,'V')
R_(Vb,6,7,24,8,'p');R_(Vb,13,26,15,27,'6')                                       # Vedbæk Kirke
for x,y in ((9,10),(17,10),(22,6),(8,29),(20,30),(11,25),(23,25)):Vb[y][x]='t'
R_(Vb,25,0,26,33,'a')                                                            # Vedbæk Strandvej
R_(Vb,27,0,30,12,'g');R_(Vb,31,0,35,12,'d');R_(Vb,36,0,43,12,'i');R_(Vb,36,6,41,6,'-')   # Nordstrand + badebro
for x,y in ((28,2),(29,7),(27,10)):Vb[y][x]='t'
R_(Vb,27,13,35,14,'q');R_(Vb,27,13,30,15,'A');Vb[15][28]='8'                    # havnekontor/restaurant
R_(Vb,27,16,29,21,'q');R_(Vb,30,15,41,20,'~');R_(Vb,30,21,43,21,'q');R_(Vb,36,13,43,14,'q');R_(Vb,42,13,43,20,'q')  # Vedbæk Havn
for x,y in ((31,16),(33,18),(35,16),(37,19),(39,17)):Vb[y][x]='b';Vb[y][x+1]='c'
R_(Vb,27,22,30,33,'g');R_(Vb,31,22,35,33,'d');R_(Vb,36,22,43,33,'i');R_(Vb,36,28,40,28,'-')   # Sydstrand
VEDBAEK=fin(Vb);reach(VEDBAEK,(9,16),[(33,3),(41,6),(28,16),(43,17),(33,27),(14,28),(28,16)],'vedbaek')
# ----- CHRISTIANIA (Fristaden: porten, selvbyggerhuse, Den Grå Hal, Stadsgraven)
Ch=grid(44,32,'g')
R_(Ch,0,0,43,1,'a');R_(Ch,0,2,43,2,'=')                                          # Prinsessegade
R_(Ch,0,3,17,6,'I');R_(Ch,22,3,43,6,'I');R_(Ch,18,3,21,6,'.')                    # porten
R_(Ch,2,3,7,6,'S');Ch[6][4]='s'                                                 # Christianshavn st. (metro M1/M2)
R_(Ch,18,7,21,30,'.')
R_(Ch,2,8,15,13,'H');Ch[13][6]='D';Ch[13][12]='D'                               # farverige huse
R_(Ch,23,8,35,14,'I');Ch[14][29]='2'                                             # Den Grå Hal
R_(Ch,2,16,13,22,',');Ch[19][2]='N';Ch[19][13]='N'                               # grusbanen
R_(Ch,23,17,30,21,'v');R_(Ch,23,22,30,22,'V')
R_(Ch,36,7,43,31,'W');R_(Ch,33,10,35,28,'P')                                     # Stadsgraven + træer
R_(Ch,31,24,35,26,'H');Ch[26][33]='D';R_(Ch,31,27,35,27,'p')                                            # træhuse ved vandet
for x,y in ((4,25),(9,28),(14,26),(24,27),(28,29),(16,15)):Ch[y][x]='t'
R_(Ch,0,31,35,31,'t')
CHRISTIANIA=fin(Ch);reach(CHRISTIANIA,(4,7),[(7,19),(29,15),(6,14),(33,27),(20,29)],'christiania')
# ----- NØRREBRO (Nørrebrogade, Superkilen: Rød Plads, Sort Marked, Grøn Park; Assistens Kirkegård)
Nb=grid(48,32,'g')
R_(Nb,0,0,47,0,'J');R_(Nb,0,1,47,1,'H');for_=None
R_(Nb,0,2,47,3,'a');R_(Nb,0,4,47,5,'=')                                          # Nørrebrogade (verdens travleste cykelgade)
R_(Nb,40,6,47,9,'S');Nb[9][43]='s'                                               # Nørrebro st.
R_(Nb,0,6,15,31,'P');R_(Nb,1,7,14,30,'g')                                        # Assistens Kirkegård
for y in range(8,30,3):
    for x in range(2,14,3):Nb[y][x]=';'
R_(Nb,7,6,8,31,'p');R_(Nb,1,18,14,18,'p')
R_(Nb,16,6,39,6,'.');R_(Nb,16,7,17,31,'.')
R_(Nb,18,7,39,13,'æ')                                                            # Rød Plads
R_(Nb,18,14,39,22,'ø')                                                           # Sort Marked
R_(Nb,18,23,39,31,'g')                                                           # Grøn Park
for x,y in ((20,25),(25,29),(33,27),(37,24),(29,31)):Nb[y][x]='t'
for y in (10,11):Nb[y][18]='N';Nb[y][39]='N'                                     # natbane på Rød Plads
R_(Nb,40,10,47,13,'.');R_(Nb,40,14,47,31,'I');Nb[14][44]='D'
NORREBRO=fin(Nb);reach(NORREBRO,(43,10),[(28,10),(28,18),(28,28),(8,20),(17,30)],'norrebro')
MAPS={'brondby':BRONDBY,'amager':AMAGER,'vedbaek':VEDBAEK,'christiania':CHRISTIANIA,'norrebro':NORREBRO,'nyhavn':MAP,'valby':VALBY,'holte':HOLTE,'cinema':CINEMA,'frederiksberg':FREDERIKSBERG,'lyngby':LYNGBY,'vestegnen':VESTEGNEN,'bageri':BAGERI,'sport':SPORT}
