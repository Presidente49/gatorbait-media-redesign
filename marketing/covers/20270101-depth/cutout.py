import sys,json,subprocess
from PIL import Image
from rembg import remove,new_session
k,src,x,y,w,h=sys.argv[1],sys.argv[2],*map(float,sys.argv[3:7])
subprocess.run(['curl','-s','-m','30','-o',f'o-{k}.jpg',f'https://static.wixstatic.com/media/{src}~mv2.jpg'])
im=Image.open(f'o-{k}.jpg').convert('RGB');W,H=im.size
b=(int(W*x),int(H*y),int(W*(x+w)),int(H*(y+h)));c=im.crop(b);print(k,W,H,c.size);c.save(f'p-{k}.png')
remove(c,session=new_session('isnet-general-use')).save(f'k-{k}.png')
