import cut,numpy as np,subprocess
SR=48000;cut.audio();nat=np.fromfile('a.f32',np.float32);x=np.fromfile('ob48.f32',np.float32)
# strongest low-end onset near 1:56
h=480;seg=x[int(114.6*SR):int(118*SR)];lp=np.convolve(seg,np.ones(240)/240,'same');e=np.array([np.sqrt((lp[i:i+h*4]**2).mean()) for i in range(0,len(seg)-h*4,h)])
rise=np.array([e[i:i+20].mean()-e[max(0,i-40):i].mean() if i>40 else 0 for i in range(len(e))]);d=114.6+int(rise.argmax())*h/SR
n=cut.cnt;T=lambda i:sum(n[:i])/cut.FPS;td=T(6)+.95;s=d-td;L=len(nat);m=x[int(s*SR):int(s*SR)+L].copy();m=np.pad(m,(0,L-len(m)))
print('drop at song',round(d,2),'clip',round(td,2),'start',round(s,2))
g=np.interp(np.arange(L)/SR,[0,.25,td-.5,td-.02,td,L/SR-1.1,L/SR],[0,.62,.62,.35,.95,.95,0])
y=np.tanh((m/np.abs(m).max()*1.0*g+nat*.42)*1.1)*.9;y.astype(np.float32).tofile('mix.f32')
subprocess.run(['ffmpeg','-v','error','-y','-i','out.mp4','-f','f32le','-ar','48000','-ac','1','-i','mix.f32','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-14:TP=-1.5:LRA=11','-ar','48000','-ac','2','-c:a','aac','-b:a','192k','-movflags','+faststart','final.mp4'])
