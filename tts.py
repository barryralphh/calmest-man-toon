import json,re,wave,numpy as np
from kokoro_onnx import Kokoro
k=Kokoro("kokoro-v1.0.onnx","voices-v1.0.bin");SR=24000;FPS=30
shots=[];audio=[];t=0.0
for sid,text in json.load(open("story.json")):
    a,_=k.create(text.replace("*",""),voice="am_michael",speed=1.12,lang="en-us")
    pad=0.35 if sid not in("panic","shush") else 0.8
    dur=round((len(a)/SR+pad)*FPS)/FPS
    buf=np.zeros(int(round(dur*SR)),np.float32);buf[:len(a)]=a[:len(buf)]
    words=text.split();w=[len(x.strip("*.,!?"))+2+(4 if x[-1] in ".!?," else 0) for x in words]
    acc=0;cap=[]
    for x,n in zip(words,w):
        s=t+acc/sum(w)*len(a)/SR;acc+=n
        cap.append([round(s,3),re.sub(r"[*.,]","",x).upper(),1 if "*" in x else 0,x.strip("*")])
    # whoosh on each cut
    n=int(.22*SR);rng=np.random.default_rng(len(shots))
    noise=np.convolve(rng.standard_normal(n),np.ones(12)/12,"same")
    buf[:n]+=(noise*np.sin(np.linspace(0,np.pi,n))**2*0.18).astype(np.float32)
    shots.append({"id":sid,"start":t,"dur":dur,"words":cap});audio.append(buf);t+=dur
a=np.concatenate(audio)
beat=60/104;notes=[57,60,64,60,55,59,62,59,53,57,60,57,55,59,62,67]
for i in range(int(len(a)/SR/(beat/2))):
    s=int(i*beat/2*SR);n=min(int(.25*SR),len(a)-s);x=np.arange(n)/SR
    f=440*2**((notes[(i//2)%16]+(12 if i%2 else 0)-69)/12)
    a[s:s+n]+=(np.sin(2*np.pi*f*x)*np.exp(-x*14)*0.07).astype(np.float32)
a=np.clip(a,-1,1)
with wave.open("audio.wav","wb") as o:
    o.setnchannels(1);o.setsampwidth(2);o.setframerate(SR);o.writeframes((a*32767).astype("<i2").tobytes())
json.dump({"fps":FPS,"frames":int(round(t*FPS)),"shots":shots},open("timings.json","w"))
print("seconds",t)
