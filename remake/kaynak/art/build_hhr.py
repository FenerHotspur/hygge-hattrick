"""HH Remake varliklari: EoS varliklarini temel alir, karakterler + forma renkleri + yuz portreleri ekler."""
import json, io, base64, colorsys
from PIL import Image
FULL='/home/claude/dl/nafull/Ninja Adventure - Asset Pack/'
A=json.load(open('/home/claude/eos/assets.json'))['img']
TABLE=json.load(open('/home/claude/eos/assets.json'))['table']
def uri(im):
    b=io.BytesIO();im.save(b,'PNG');return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
for k in [k for k in A if k.startswith('c_') or k.startswith('f_')]: del A[k]
CH=dict(alpis='Hunter',bayram='Villager',mads='Villager4',freja='Village6',oskar='Monk',holm='Master',krag='Noble',lone='Woman',
        frode='Caveman2',yasmin='Villager5',baker='OldMan',guide='Inspector',kid='Eskimo',ped1='Villager3',ped2='Princess',ped3='OldMan3',ped4='Samurai',ped5='Villager2',captain='KnightGold')
for k,v in CH.items():
    A['c_'+k]=uri(Image.open(FULL+'Actor/Character/'+v+'/SpriteSheet.png').convert('RGBA'))
    A['f_'+k]=uri(Image.open(FULL+'Actor/Character/'+v+'/Faceset.png').convert('RGBA'))
# forma: FighterWhite'in beyaz/gri kiyafeti takim rengine boyanir
base=Image.open(FULL+'Actor/Character/FighterWhite/SpriteSheet.png').convert('RGBA')
KITS=dict(valby=(60,140,220),frb=(240,200,60),fri=(80,170,90),nor=(220,60,60),krag=(40,40,50),haven=(240,140,40),gk=(150,90,200))
def kit(rgb):
    im=base.copy();px=im.load()
    for y in range(im.height):
        for x in range(im.width):
            r,g,b,a=px[x,y]
            if a==0: continue
            h,s,v=colorsys.rgb_to_hsv(r/255,g/255,b/255)
            if 0.92<h<0.995 and s>0.45:
                f=v/0.88;px[x,y]=(min(255,int(rgb[0]*f)),min(255,int(rgb[1]*f)),min(255,int(rgb[2]*f)),a)
    return im
TK=dict(valby='NinjaBlue',frb='NinjaYellow',fri='NinjaGreen',nor='NinjaRed',krag='NinjaDark',haven='NinjaMageOrange',gk='NinjaGray')
for k,v in TK.items(): A['k_'+k]=uri(Image.open(FULL+'Actor/Character/'+v+'/SpriteSheet.png').convert('RGBA'))
A['f_fighter']=uri(Image.open(FULL+'Actor/Character/FighterWhite/Faceset.png').convert('RGBA'))
json.dump(dict(img=A,table=TABLE),open('/home/claude/hhr/assets.json','w'))
print(len(A),sum(len(v) for v in A.values())//1024,'KB')
