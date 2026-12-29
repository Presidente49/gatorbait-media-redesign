#!/usr/bin/env python3
"""Local subject cutouts with BiRefNet (MIT) on onnxruntime. Nothing is uploaded. Run beside hi/ and cut/. usage: cutouts.py KEY@x0,y0,x1,y1 ...
Crops used: SC-12@600,0,2600,2000  FSU-53@200,0,2500,1963  TEX-sack@380,0,1480,1333"""
import sys,time,numpy as np
from PIL import Image
import onnxruntime as ort
o=ort.SessionOptions();o.intra_op_num_threads=3
import os;s=ort.InferenceSession(os.path.expanduser('~/.u2net/birefnet-general.onnx'),o,providers=['CPUExecutionProvider'])
n=s.get_inputs()[0].name
for a in sys.argv[1:]:
    k,box=a.split('@');t=time.time()
    im=Image.open(f'hi/{k}.jpg').convert('RGB').crop(tuple(map(int,box.split(','))))
    x=np.asarray(im.resize((1024,1024),Image.LANCZOS)).astype('float32')/255
    x=((x-[.485,.456,.406])/[.229,.224,.225]).transpose(2,0,1)[None].astype('float32')
    p=s.run(None,{n:x})[-1].squeeze();p=1/(1+np.exp(-p)) if p.min()<-.01 or p.max()>1.01 else p
    Image.fromarray((p*255).clip(0,255).astype('uint8')).resize(im.size,Image.LANCZOS).save(f'cut/{k}.png');print(k,im.size,round(time.time()-t,1),flush=True)
