from PIL import Image, ImageDraw, ImageFilter
import os
base = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '')
im = Image.open(base+'logo-amora-kids.jpg').crop((620,360,1220,1060)).resize((1200,1400), Image.LANCZOS).convert('RGB')
cab = im.getpixel((700,200))
d = ImageDraw.Draw(im)
# repõe o cabelo escondido atrás das letras da logo
d.polygon([(505,150),(645,150),(640,370),(560,385),(490,430),(380,465),(345,420),(360,320),(420,225)], fill=cab)
fora = [(512,158,30),(478,182,31),(446,210,32),(416,242,32),(390,276,33),(368,312,33),(352,350,33),(342,390,33),(340,432,33),(360,462,28)]
dentro = [(625,345,26),(598,362,28),(566,372,28),(538,392,30),(505,398,28),(486,428,30),(450,438,28),(428,465,26),(396,465,28),(540,414,22),(515,420,24)]
d.polygon([(x,y) for x,y,r in fora] + [(x,y) for x,y,r in dentro[::-1]] + [(645,150)], fill=cab)
for x,y,r in fora+dentro:
    d.ellipse([x-r,y-r,x+r,y+r], fill=cab)
pts = [(500,128),(545,95),(620,85),(700,56),(775,75),(835,112),(932,128),(995,190),(1062,238),(1100,325),(1137,420),(1143,505),(1122,600),(1082,645),(1052,722),(992,775),(942,802),(862,820),(800,815),(760,805),(748,818),(768,860),(757,925),(735,965),(795,1040),(835,1120),(858,1172),(802,1218),(700,1253),(590,1268),(522,1245),(465,1292),(425,1355),(335,1362),(250,1322),(180,1292),(118,1257),(115,1208),(170,1162),(215,1148),(205,1132),(148,1102),(105,1060),(138,1018),(218,983),(288,953),(292,890),(318,848),(356,836),(332,772),(322,705),(360,668),(402,686),(418,668),(398,645),(348,612),(318,560),(308,505),(305,462),(360,440),(420,300),(505,160)]
m = Image.new('L', im.size, 0); pts=[(x-12,y) if x>1000 and y<700 else (x,y) for x,y in pts]
md=ImageDraw.Draw(m); md.polygon(pts, fill=255)
for x,y,r in fora: md.ellipse([x-r,y-r,x+r,y+r], fill=255)
md.polygon([(x,y) for x,y,r in fora] + [(x,y) for x,y,r in dentro[::-1]] + [(645,150)], fill=255)
for x,y,r in dentro: md.ellipse([x-r,y-r,x+r,y+r], fill=255)
borda = m.filter(ImageFilter.MaxFilter(25)).filter(ImageFilter.GaussianBlur(1.2))
m = m.filter(ImageFilter.GaussianBlur(1))
out = Image.new('RGBA', im.size, (255,255,255,0)); out.putalpha(borda)
out.paste(im, (0,0), m)
out = out.crop(borda.getbbox()).resize((640, round(640*(borda.getbbox()[3]-borda.getbbox()[1])/(borda.getbbox()[2]-borda.getbbox()[0]))), Image.LANCZOS)
out.save(base+'menina.webp', quality=90)

