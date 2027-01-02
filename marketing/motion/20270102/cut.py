from PIL import Image
from rembg import remove,new_session
a=Image.open('../cv2/o-haugh.jpg').convert('RGB');a.save('bg.jpg',quality=92)
b=(500,300,1600,3000);c=a.crop(b);k=remove(c,session=new_session('isnet-general-use'));o=Image.new('RGBA',a.size);o.paste(k,b[:2]);o.save('fg.png')
