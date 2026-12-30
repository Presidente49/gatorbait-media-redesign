from PIL import Image, ImageDraw, ImageFilter
im=Image.open('cover.jpg').convert('RGB'); k=4
m=Image.new('L',(im.width*k,im.height*k),0); d=ImageDraw.Draw(m)
book=[(53,272),(58,255),(92,243),(690,153),(706,154),(713,168),(944,818),(943,828),(922,836),(919,872),(940,893),(938,908),(925,914),(741,937),(200,1034),(186,1030),(166,1012),(158,985)]
rib=[(640,880),(718,874),(738,950),(741,1010),(722,1068),(680,1108),(620,1140),(566,1165),(533,1199),(536,1165),(478,1136),(560,1118),(622,1085),(655,1045),(668,1000),(662,945)]
for p in (book,rib): d.polygon([(x*k,y*k) for x,y in p],fill=255)
m=m.resize(im.size,Image.LANCZOS).filter(ImageFilter.GaussianBlur(.8))
im.putalpha(m); im.save('book.png')
