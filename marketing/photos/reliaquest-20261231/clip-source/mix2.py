import cut,numpy as np,subprocess
SR=48000;cut.render(10);cut.audio();nat=np.fromfile('a.f32',np.float32);x=np.fromfile('gb.f32',np.float32);L=len(nat);s=91.72
m=x[int(s*SR):int(s*SR)+L].copy();g=np.interp(np.arange(L)/SR,[0,.03,L/SR-.35,L/SR],[0,1,1,0]);m*=g*.62/np.sqrt((m**2).mean())/3.2
y=np.tanh((m+nat*.34)*1.15)*.9;y.astype(np.float32).tofile('mix.f32');print('len',L/SR,'song',s,s+L/SR)
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','l.txt','-f','f32le','-ar','48000','-ac','1','-i','mix.f32','-map','0:v','-map','1:a','-c:v','libx264','-preset','medium','-crf','15','-maxrate','18M','-bufsize','36M','-profile:v','high','-pix_fmt','yuv420p','-af','loudnorm=I=-13:TP=-1.5:LRA=9','-ar','48000','-ac','2','-c:a','aac','-b:a','256k','-movflags','+faststart','final2.mp4'])
