"""Hygge Hattrick Remake - tek harita: Valby, Frederiksberg, Norrebro, Indre By, Christianshavn/Christiania.
Karolar: . cim  p park yolu  w gol  W kanal/liman (rihtimli)  h tepe  c kaya yuzu  s merdiven  r asfalt  x yaya gecidi
k kaldirim  o arnavut kaldirimi  b kopru  H bina tabani (kati)  F cit (kati)  T ray (kati)  E kenar  R kirmizi asfalt
g cakil  y kum  P saha cimi  m toprak"""
import random
W, H = 224, 144
rnd = random.Random(2026)
G = [['.'] * W for _ in range(H)]
def R(x0, y0, x1, y1, c):
    for y in range(max(0, y0), min(H, y1 + 1)):
        for x in range(max(0, x0), min(W, x1 + 1)): G[y][x] = c
def get(x, y): return G[y][x] if 0 <= x < W and 0 <= y < H else 'E'
RES = []   # bina konulmayacak alanlar
def reserve(x0, y0, x1, y1): RES.append((x0, y0, x1, y1))
def reserved(x0, y0, x1, y1):
    return any(not (x1 < a or x0 > c or y1 < b or y0 > d) for a, b, c, d in RES)
OBJ = []; NPC = []; VEN = []; STA = []; STK = []
def obj(t, x, y, **k): OBJ.append(dict(t=t, x=x, y=y, **k))

# ---- yollar ----
def hroad(y, x0, x1):
    R(x0, y - 1, x1, y - 1, 'k'); R(x0, y, x1, y + 1, 'r'); R(x0, y + 2, x1, y + 2, 'k')
def vroad(x, y0, y1):
    for yy in range(y0, y1 + 1):
        for xx, c in ((x - 1, 'k'), (x, 'r'), (x + 1, 'r'), (x + 2, 'k')):
            if get(xx, yy) not in 'r': G[yy][xx] = c
HR = [(44, 1, 96), (76, 1, 106), (120, 1, 178), (30, 56, 178)]
VR = [(40, 1, 142), (90, 1, 142), (150, 32, 142), (114, 32, 66)]
for y, a, b in HR: hroad(y, a, b)
for x, a, b in VR: vroad(x, a, b)
# kavsaklarda yaya gecitleri
for y, a, b in HR:
    for x, c, d in VR:
        if a <= x <= b and c <= y <= d:
            for xx in (x - 3, x + 4):
                if get(xx, y) == 'r': R(xx, y, xx, y + 1, 'x')

# ---- Soerne (goller) ve liman ----
for (y0, y1) in ((32, 56), (60, 84), (88, 104)):
    R(97, y0, 102, y1, 'w')
R(176, 26, 186, H - 2, 'W')                       # Inderhavnen
R(176, 26, 222, 28, 'W')                          # kuzey liman agzi
for y, x0, x1 in ((30, 96, 103), (76, 96, 103), (66, 176, 186), (100, 176, 186), (120, 176, 186)):
    R(x0, y, x1, y + 1, 'b')
R(97, 58, 102, 58, 'p'); R(97, 86, 102, 86, 'p')   # goller arasi patikalar
# Slotsholmen: kanalla cevrili ada
R(122, 88, 148, 90, 'W'); R(122, 110, 148, 112, 'W'); R(122, 88, 124, 112, 'W'); R(146, 88, 148, 112, 'W')
R(134, 88, 136, 90, 'b'); R(146, 98, 148, 99, 'b'); R(134, 110, 136, 112, 'b')
R(125, 91, 145, 109, 'o'); reserve(122, 88, 148, 112)
# Nyhavn kanali
R(152, 63, 175, 65, 'W'); R(152, 61, 175, 62, 'o'); R(152, 66, 175, 67, 'o')
R(160, 63, 161, 65, 'b')
reserve(150, 56, 178, 72)
# Christianshavn kanali
R(204, 64, 206, H - 2, 'W'); R(204, 80, 206, 81, 'b'); R(204, 100, 206, 101, 'b')
for y in range(64, H - 1):
    for x in (203, 207):
        if get(x, y) == '.': G[y][x] = 'o'

# ---- VALBY ----
x0, y0, x1, y1 = 6, 6, 30, 22                      # Valby Bakke
R(x0, y0, x1, y1, 'h'); R(x0, y1 + 1, x1, y1 + 3, 'c'); R(x1 + 1, y0 + 4, x1 + 2, y0 + 6, 's')
R(x1 + 3, y0 + 4, 39, y0 + 6, 'p'); reserve(x0 - 1, y0 - 1, x1 + 3, y1 + 4)
for i in range(12):
    obj('tree', rnd.randrange(x0, x1 - 1), rnd.randrange(y0, y1 - 1), lv=1)
obj('sign', 33, 14, txt='sg_valbybakke')
STK.append(('stk_bakke', 18, 8))
# demiryolu ve Valby istasyonu
R(1, 66, 88, 67, 'T')
for x in (40, 41, 90, 91): R(x, 66, x, 67, 'r')
reserve(1, 64, 89, 69)
STA.append(dict(id='valby', x=26, y=62, name='st_valby')); reserve(20, 58, 34, 65)
# Carlsberg fil kapisi (kendi cizimimiz)
obj('elephant', 52, 36); reserve(50, 32, 60, 42)
R(52, 40, 57, 43, 'o'); STK.append(('stk_elefant', 55, 41))
# Valby Idraetspark
VEN.append(dict(id='valby', x=8, y=86, w=28, h=18)); reserve(6, 84, 37, 106)
R(6, 84, 37, 106, '.')
# Toftegaards Plads
R(42, 96, 56, 108, 'o'); reserve(42, 96, 56, 108); obj('fountain', 47, 100)

# ---- FREDERIKSBERG ----
R(54, 48, 88, 74, '.'); reserve(54, 48, 88, 74)     # Frederiksberg Have
for yy in range(H):
    for xx in range(W):
        d = ((xx - 66) / 9) ** 2 + ((yy - 62) / 6) ** 2
        if 0.5 < d < 1.0 and 54 <= xx <= 88 and 48 <= yy <= 74: G[yy][xx] = 'w'
R(74, 61, 76, 62, 'b')
for p in ((56, 50, 86, 50), (56, 50, 56, 72), (86, 50, 86, 72), (56, 72, 86, 72), (71, 50, 71, 56), (60, 72, 60, 74)):
    R(*p, 'p')
obj('pavilion', 64, 58); STK.append(('stk_pavilion', 66, 64))
R(78, 52, 88, 58, 'h'); R(78, 59, 88, 60, 'c'); R(89, 54, 89, 56, 's')    # slot tepesi
obj('palace_s', 78, 50); STK.append(('stk_slot', 83, 56))
# Sondermarken + Cisternerne
R(58, 80, 88, 96, '.'); reserve(58, 78, 89, 96)
R(70, 86, 80, 92, 'p'); obj('pyramid', 71, 86); obj('pyramid', 77, 88); obj('cistdoor', 73, 91)
STK.append(('stk_cistern', 75, 90))
VEN.append(dict(id='frb', x=58, y=124, w=28, h=16)); reserve(56, 122, 87, 142); R(56, 122, 87, 142, '.')
STA.append(dict(id='frb', x=70, y=40, name='st_frb')); reserve(64, 36, 76, 43)

# ---- NORREBRO (kuzey) ----
R(62, 4, 88, 22, 'R'); reserve(60, 2, 89, 24)          # Superkilen - Kirmizi Meydan
VEN.append(dict(id='nor', x=63, y=6, w=24, h=15, night=True))
R(118, 4, 146, 24, '.'); reserve(116, 2, 148, 26)       # Assistens Kirkegaard
for p in ((118, 14, 146, 14), (132, 4, 132, 24)): R(*p, 'p')
STK.append(('stk_assistens', 140, 8))
STA.append(dict(id='nor', x=104, y=24, name='st_nor')); reserve(100, 20, 110, 27)
R(100, 2, 112, 18, 'R'); reserve(98, 2, 113, 19)        # Superkilen - Siyah Meydan devami
STK.append(('stk_superkilen', 106, 10))

# ---- INDRE BY ----
R(104, 68, 124, 86, 'o'); reserve(104, 68, 124, 87)    # Raadhuspladsen
obj('cityhall', 106, 60); reserve(104, 56, 124, 67); STK.append(('stk_raadhus', 120, 70))
R(124, 74, 150, 75, 'o'); reserve(124, 73, 149, 76)     # Stroget
R(124, 56, 149, 72, '.'); R(124, 77, 149, 86, '.')
obj('roundtower', 134, 64); reserve(132, 60, 140, 70); STK.append(('stk_rundetaarn', 138, 70))
R(150, 68, 162, 80, 'o'); reserve(150, 68, 163, 81)     # Kongens Nytorv
STA.append(dict(id='kgn', x=152, y=82, name='st_kgn')); reserve(150, 81, 160, 86)
obj('christiansborg', 127, 92); STK.append(('stk_borg', 140, 106))
VEN.append(dict(id='haven', x=162, y=70, w=13, h=9, cage=True)); reserve(158, 80, 178, 90); reserve(162, 69, 175, 80); R(162, 69, 175, 80, 'o')
STA.append(dict(id='hbg', x=110, y=112, name='st_hbg')); reserve(104, 108, 120, 118)
for i, x in enumerate(range(152, 175, 3)):
    obj('nyhavnhus', x, 55, w=3, col=i)
STK.append(('stk_nyhavn', 165, 66))
obj('boatdock', 170, 66)

# ---- CHRISTIANSHAVN / CHRISTIANIA ----
obj('frelsers', 192, 100); reserve(190, 94, 200, 110); STK.append(('stk_frelsers', 196, 108))
R(208, 80, 222, 140, '.'); reserve(208, 76, 222, 142)
for yy in range(H):
    for xx in range(W):
        d = ((xx - 216) / 5) ** 2 + ((yy - 92) / 8) ** 2
        if d < 1 and xx < 222: G[yy][xx] = 'w'
R(208, 112, 222, 128, 'g'); VEN.append(dict(id='fri', x=209, y=113, w=12, h=14, gravel=True))
obj('christiania_gate', 208, 84); STK.append(('stk_christiania', 211, 100))
STA.append(dict(id='chv', x=192, y=86, name='st_chv')); reserve(188, 82, 199, 92)
# kuzey: Kastellet benzeri yesil alan
R(188, 32, 222, 56, '.'); reserve(188, 30, 222, 58)
for yy in range(36, 54):
    for xx in range(192, 220):
        d = abs(xx - 206) / 12 + abs(yy - 45) / 8
        if 0.85 < d < 1.15: G[yy][xx] = 'w'
R(205, 52, 207, 54, 'b'); STK.append(('stk_kastel', 206, 45))
# Amager Faelled girisi (sonraki bolum)
obj('sign', 214, 140, txt='sg_next')

# meydan susleri
obj('fountain', 110, 76); obj('fountain', 118, 80)
for x in range(106, 124, 5): obj('lamp', x, 70); obj('lamp', x, 86)
for x in range(126, 150, 6): obj('lamp', x, 73)
obj('statue', 155, 72)
for x in range(64, 88, 6): obj('lamp', x, 4)
for x in range(102, 112, 4): obj('bench', x, 14); obj('lamp', x, 4)
for x in (108, 114, 120): obj('bench', x, 84)
# kenarlar
R(0, 0, W - 1, 0, 'E'); R(0, H - 1, W - 1, H - 1, 'E'); R(0, 0, 0, H - 1, 'E'); R(W - 1, 0, W - 1, H - 1, 'E')

# ---- sahalar: zemin ----
for v in VEN:
    R(v['x'], v['y'], v['x'] + v['w'] - 1, v['y'] + v['h'] - 1, 'g' if v.get('gravel') else ('R' if v.get('night') else 'P'))
    if v.get('cage'): R(v['x'], v['y'], v['x'] + v['w'] - 1, v['y'] + v['h'] - 1, 'P')

# ---- istasyonlar ----
for s in STA:
    obj('station', s['x'] - 3, s['y'] - 3, sid=s['id'])

# ---- sehir bloklari: yol kenarina sira evler ----
URB = [(1, 1, 39, 64, 'valby'), (43, 1, 89, 43, 'valby'), (1, 70, 39, 143, 'valby'), (43, 70, 89, 143, 'frb'), (43, 46, 89, 64, 'frb'),
       (93, 1, 175, 29, 'nor'), (104, 33, 149, 72, 'city'), (104, 78, 149, 143, 'city'), (153, 33, 175, 143, 'city'), (188, 60, 222, 143, 'chv')]
def free(x0, y0, x1, y1):
    if reserved(x0, y0, x1, y1): return False
    for yy in range(y0, y1 + 1):
        for xx in range(x0, x1 + 1):
            if get(xx, yy) not in '.': return False
    return True
STY = dict(valby=['yellow', 'red', 'white', 'brick'], frb=['yellow', 'white', 'ochre', 'brick'], nor=['brick', 'red', 'grey', 'white'],
           city=['ochre', 'yellow', 'red', 'green', 'blue', 'white'], chv=['ochre', 'red', 'yellow', 'brick'])
BLD = []
def build_row(x0, x1, y, depth, dist, face):
    x = x0
    while x <= x1:
        w = rnd.randrange(3, 7)
        if x + w - 1 > x1: w = x1 - x + 1
        if w < 3: break
        if rnd.random() < .16: x += 2; continue      # gecit
        if free(x, y, x + w - 1, y + depth - 1):
            BLD.append(dict(x=x, y=y, w=w, h=depth, s=rnd.choice(STY[dist]), face=face, roof=rnd.choice(['red', 'red', 'slate', 'copper'] if dist == 'city' else ['red', 'red', 'slate'])))
            R(x, y, x + w - 1, y + depth - 1, 'H')
        x += w
for (ax, ay, bx, by, dist) in URB:
    for yy in range(ay, by + 1):
        for xx in range(ax, bx + 1):
            # bir kaldirimin hemen kuzeyi: guneye bakan ev sirasi
            if get(xx, yy) == 'k' and get(xx, yy + 1) == 'r' and get(xx, yy - 1) == '.' and (xx == ax or get(xx - 1, yy) != 'k' or get(xx - 1, yy - 1) != '.'):
                pass
    # yatay yollarin kuzey ve guney yuzleri
    for (y, a, b) in HR:
        if ay <= y - 6 and y - 2 <= by:
            build_row(max(ax, a), min(bx, b), y - 6, 4, dist, 's')
        if ay <= y + 3 and y + 7 <= by:
            build_row(max(ax, a), min(bx, b), y + 3, 4, dist, 's')
    # ic sokaklar: blok icinde sik siralar
    step = 7 if dist in ('city', 'nor', 'chv') else 9
    for y in range(ay + 2, by - 4, step):
        build_row(ax + 1, bx - 1, y, 4, dist, 's')
    if dist in ('city', 'nor', 'chv'):
        for yy in range(ay, by + 1):
            for xx in range(ax, bx + 1):
                if get(xx, yy) == '.' and not reserved(xx, yy, xx, yy) and True: G[yy][xx] = 'k'
# her binanin onune kaldirim (giris) - gerekmez; cim avlular kalir
for b in BLD:
    for xx in range(b['x'], b['x'] + b['w']):
        yy = b['y'] + b['h']
        if get(xx, yy) == '.': G[yy][xx] = 'k'

# ---- park esyalari ----
for _ in range(900):
    x, y = rnd.randrange(2, W - 3), rnd.randrange(2, H - 3)
    if all(get(xx, yy) == '.' for xx in range(x - 1, x + 3) for yy in range(y - 1, y + 3)):
        t = rnd.choice(['oak48', 'cherry', 'tree', 'tree', 'autumn', 'bush', 'tuft', 'tuft2', 'bench', 'lamp'])
        if t in ('oak48', 'cherry', 'autumn') and not all(get(xx, yy) == '.' for xx in range(x - 1, x + 4) for yy in range(y - 1, y + 4)): continue
        if any(abs(o['x'] - x) < 3 and abs(o['y'] - y) < 3 for o in OBJ[-60:]): continue
        obj(t, x, y)
        sz = 3 if t in ('oak48', 'cherry', 'autumn') else 1
        R(x, y, x + sz - 1, y + sz - 1, '.' if t in ('tuft', 'tuft2', 'bench', 'lamp', 'bush') else '.')
# sokak lambalari kaldirimlar boyunca
for y in range(H):
    for x in range(0, W, 9):
        if get(x, y) == 'k' and get(x, y + 1) == 'r' and rnd.random() < .5: obj('lamp', x, y - 1)

# ---- NPC'ler ----
def npc(id, x, y, **k): NPC.append(dict(id=id, x=x, y=y, **k))
npc('holm', 168, 81); npc('bayram', 164, 82, team=1); npc('mads', 172, 82, team=1); npc('freja', 166, 83, team=1); npc('oskar', 170, 83, team=1)
npc('krag', 158, 74, hide='krag'); npc('baker', 138, 78)
npc('frode', 214, 111); npc('yasmin', 75, 23); npc('lone', 158, 68)
for v in VEN:
    if v['id'] in ('valby', 'frb', 'haven'): npc('cap_' + v['id'], v['x'] + v['w'] // 2, v['y'] + v['h'] + (0 if v.get('cage') else 1), img='captain')
npc('guide', 166, 66)
PEDS = []
for i in range(46):
    for _ in range(50):
        x, y = rnd.randrange(3, W - 3), rnd.randrange(3, H - 3)
        if get(x, y) in 'ko.p':
            PEDS.append(dict(id='ped%d' % i, x=x, y=y, img='ped%d' % (1 + i % 5))); break
START = [168, 84]

def build():
    return dict(w=W, h=H, map=[''.join(r) for r in G], objs=OBJ, bld=BLD, npcs=NPC, peds=PEDS, venues=VEN, stations=STA, stickers=STK, start=START)

if __name__ == '__main__':
    m = build()
    from collections import Counter
    print(len(m['bld']), 'bina', Counter(o['t'] for o in m['objs']).most_common(8))
    from PIL import Image
    C = {'.': (110, 170, 80), 'p': (210, 190, 140), 'w': (60, 120, 200), 'W': (40, 90, 170), 'h': (90, 150, 70), 'c': (120, 90, 70), 's': (160, 160, 160), 'r': (70, 72, 80),
         'x': (230, 230, 230), 'k': (180, 176, 168), 'o': (200, 180, 150), 'b': (140, 100, 60), 'H': (190, 80, 60), 'T': (60, 50, 40), 'E': (20, 30, 20), 'R': (200, 50, 50), 'g': (170, 150, 120), 'P': (60, 160, 70), 'F': (40, 90, 40)}
    im = Image.new('RGB', (W, H))
    for y in range(H):
        for x in range(W): im.putpixel((x, y), C.get(G[y][x], (255, 0, 255)))
    im.resize((W * 4, H * 4), Image.NEAREST).save('/tmp/hhr_map.png')
