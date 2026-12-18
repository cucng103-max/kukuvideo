"""Create optional English demo narration with FFmpeg's Flite filter (no cloud)."""
import json, pathlib, subprocess, tempfile, wave, contextlib, math
ROOT = pathlib.Path(__file__).resolve().parent.parent
demos = json.loads(subprocess.check_output(['node','-e',"console.log(JSON.stringify(require('./studio.js').demos))"],cwd=ROOT))
def ff(*args):
    subprocess.run(['ffmpeg','-nostdin','-y','-loglevel','error',*args],check=True)
def one(rate):
    return ['-ac','1','-ar',str(rate),'-c:a','pcm_s16le']
rate=24000
for name, demo in demos.items():
    out=ROOT/'assets'/'demo'
    out.mkdir(parents=True,exist_ok=True)
    marks=[]
    with tempfile.TemporaryDirectory(prefix='kvvoice-') as folder:
        folder=pathlib.Path(folder)
        at=0
        with contextlib.closing(wave.open(str(folder/'sum.wav'),'wb')) as acc:
            acc.setparams((1,2,rate,0,'NONE','not compressed'))
            for i,shot in enumerate(demo['shots']):
                (folder/'line.txt').write_text(shot['en'],encoding='utf-8')
                voice='rms' if name=='lighthouse' else 'slt' if shot.get('who')=='main' else 'awb'
                orig=folder/'orig.wav'; cooked=folder/'cooked.wav'
                ff('-f','lavfi','-i',f'flite=textfile={folder}/line.txt:voice={voice}',*one(rate),str(orig))
                with wave.open(str(orig)) as w: duration=w.getnframes()/rate
                speed=max(1.02,duration/(shot['dur']-.42))
                ff('-i',str(orig),'-af',f'highpass=f=105,atempo={speed},acompressor=threshold=0.08:ratio=2.5',*one(rate),str(cooked))
                with wave.open(str(cooked)) as w: data=w.readframes(w.getnframes())
                frames=int(round(shot['dur']*rate)); delay=int(.17*rate)
                data=data[:(frames-delay)*2]
                acc.writeframes(b'\0\0'*delay+data+b'\0\0'*(frames-delay-len(data)//2))
                marks.append({'i':i,'a':round(at,4),'b':round(at+(delay+len(data)/2)/rate,4)})
                at+=frames/rate
        ff('-i',str(folder/'sum.wav'),'-b:a','80k',str(out/(name+'.mp3')))
    (out/(name+'.json')).write_text(json.dumps(marks),encoding='utf-8')
