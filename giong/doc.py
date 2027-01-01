#!/usr/bin/env python3
"""Giọng đọc của Thu Hà.
  sh giong/vieneu/scripts/install.sh --with-asr                             # cài một lần: giọng và máy nghe lại
  ~/.vieneu-tts/venv/bin/pip install librosa                                # hoặc: uv pip install --python ~/.vieneu-tts/venv/bin/python librosa
  ~/.vieneu-tts/venv/bin/python giong/doc.py mau ra.mp3                     # đọc lại đoạn mẫu đã duyệt
  ~/.vieneu-tts/venv/bin/python giong/doc.py loi loi.json <thư mục ra>      # loi.json: [{"id":"001","chu":"...","nghi":0.2}, ...]
Ra: từng câu .wav, loi.mp3 ghép sẵn khoảng nghỉ, loi-do.json có giây bắt đầu từng câu. Sửa lời rồi chạy lại thì chỉ câu mới được thu.
Mỗi câu đọc vài lần, máy nghe lại rồi giữ bản đúng lời nhất. ASR=<thư mục model> để dùng model nghe có sẵn. Câu sai trên 5% được in ra để nghe lại."""
import hashlib,json,os,re,subprocess,sys,tempfile
from pathlib import Path
import librosa,numpy as np,soundfile as sf
G=Path(__file__).resolve().parent;sys.path.insert(0,str(G/'vieneu/scripts'))
import audio_qa as aq,textproc as tp,vieneu_tts as vt
C=json.loads((G/'giong.json').read_text(encoding='utf-8'));GI={g['ma']:g for g in C['giong']};SR=48000
may=vt.Engine(os.environ.get('PREC','int8'));lex=tp.Lexicon.load(None);asr=vt.make_asr(type('A',(),dict(asr=True,asr_model=os.environ.get('ASR'),threads=0)))
dv=lambda v:v/np.linalg.norm(v);emb=lambda t:np.asarray(may.tts.get_preset_voice(t)['speaker_emb'],np.float32);_p={}
def giong(g):
    if g['ma'] not in _p:_p[g['ma']]={'speaker_emb':dv(sum(w*dv(emb(t)) for t,w in g['pha'].items()))*np.linalg.norm(emb(g['nhip'])),'codes':may.tts.get_preset_voice(g['nhip'])['codes']}
    return _p[g['ma']]
def f0(x):
    f,c,_=librosa.pyin(librosa.resample(x,orig_sr=SR,target_sr=16000),fmin=100,fmax=600,sr=16000,frame_length=1024);f=f[c]
    return (float(np.median(f)),float(np.std(12*np.log2(f/np.median(f))))) if len(f) else (0.,0.)
def cat(x):
    h=SR//100;e=np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0,len(x)-h,h)]);k=np.where(e>e.max()*.018)[0];return x[max(0,k[0]-2)*h:(k[-1]+7)*h]
def tu(t):   # những chỗ máy nghe viết khác mà giọng Bắc đọc như nhau: tư/bốn, tr/ch, gi/d/r, s/x
    t=re.sub(r'mươi tư\b','mươi bốn',may.norm(t).lower())
    for a,b in ((r'\btr','ch'),(r'\bgi(?=[^\W\dcmnpt])','d'),(r'\br','d'),(r'\bs','x')):t=re.sub(a,b,t)
    return t
def sai(x,noi):return aq.cer(tu(noi),tu(tp.to_spoken(asr.transcribe(x,SR),lex)))
def doc(g,chu,lan=5):
    noi=tp.to_spoken(chu,lex);tot=None
    for s in range(lan):
        np.random.seed(101+s*17);x=cat(np.asarray(may.tts.infer(noi,voice=giong(g),apply_watermark=False,temperature=g['nhiet'],**({'phoneme_dict':lex.phoneme} if lex.phoneme else {})),np.float32))
        e=sai(x,noi);td=tp.count_syllables(may.norm(noi))/(len(x)/SR);d=e*10+max(0,3.2-td)+max(0,td-6.2)-min(f0(x)[1],4)*.12
        if tot is None or d<tot[0]:tot=(d,x,101+s*17)
        if e<.02 and s>=1:break
    with tempfile.TemporaryDirectory() as t:
        a,b=t+'/a.wav',t+'/b.wav';sf.write(a,tot[1]/np.abs(tot[1]).max()*.7,SR);r=g['cao']
        loc=[f'asetrate={int(SR*r)}',f'aresample={SR}',f'atempo={g["nhanh"]/r:.4f}','highpass=f=95','equalizer=f=260:t=q:w=1:g=-1.5','equalizer=f=3400:t=q:w=1.2:g=2','highshelf=f=9000:g=1.5','deesser=i=0.3','acompressor=threshold=-22dB:ratio=2.6:attack=8:release=120:makeup=2','alimiter=limit=0.84']
        subprocess.run(['ffmpeg','-v','error','-y','-i',a,'-af',','.join(loc),'-ar',str(SR),'-ac','1','-c:a','pcm_f32le',b],check=True);y,_=sf.read(b,dtype='float32')
    p=subprocess.run(['ffmpeg','-hide_banner','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','ebur128','-f','null','-'],input=y.tobytes(),capture_output=True).stderr.decode();I=float(re.findall(r'I:\s+(-?[\d.]+) LUFS',p)[-1])
    y=y*10**((-16-I)/20) if I>-60 else y;y=np.tanh(y/.89)*.89 if np.abs(y).max()>.84 and not g.get('ham_ngoai') else y;m,n=f0(y)   # ham_ngoai: nơi gọi tự giữ đỉnh (modules/wuxia/am-thanh/dinh.py)
    return y,dict(sai_loi=round(sai(y,noi),3),seed=tot[2],f0_hz=round(m),len_xuong=round(n,2),giay=round(len(y)/SR,2))
def ghep(o,ra):
    with tempfile.TemporaryDirectory() as t:
        sf.write(t+'/x.wav',np.concatenate(o),SR);subprocess.run(['ffmpeg','-v','error','-y','-i',t+'/x.wav','-af','loudnorm=I=-15:TP=-1.5:LRA=7','-ar','48000','-c:a','libmp3lame','-b:a','192k','-metadata','comment=AI-generated voice',str(ra)],check=True)
lang=lambda n:np.zeros(int(n*SR),np.float32)
if __name__=='__main__':
    g=GI[C['chinh']];k=sys.argv[1]
    if k=='mau':
        o=[]
        for c,n in g['mau']:
            y,q=doc(g,c);print(q,c,flush=True);o+=[y,lang(n)]
        ghep(o,sys.argv[2])
    else:
        ra=Path(sys.argv[3]);ra.mkdir(parents=True,exist_ok=True);do=ra/'loi-do.json';kq=[];o=[];t=0.
        cu={c['chu']:c for c in json.loads(do.read_text(encoding='utf-8'))} if do.exists() else {}   # câu không đổi lời thì dùng lại, không thu lại
        for c in json.loads(Path(sys.argv[2]).read_text(encoding='utf-8')):
            x=cu.get(c['chu'])
            if x and (ra/x['wav']).exists():y=sf.read(ra/x['wav'],dtype='float32')[0];q={a:x[a] for a in ('sai_loi','seed','f0_hz','len_xuong','giay','wav')}
            else:
                y,q=doc(g,c['chu']);q['wav']=hashlib.sha1(c['chu'].encode()).hexdigest()[:10]+'.wav';sf.write(ra/q['wav'],y,SR);print('NGHE LẠI' if q['sai_loi']>.05 else 'ok',c['id'],q,flush=True)
            kq.append({**c,**q,'bat_dau':round(t,3)});n=c.get('nghi',.2);o+=[y,lang(n)];t+=len(y)/SR+n
            cu[c['chu']]=kq[-1];do.write_text(json.dumps(list({**cu}.values()),ensure_ascii=False,indent=1)+'\n',encoding='utf-8')
        do.write_text(json.dumps(kq,ensure_ascii=False,indent=1)+'\n',encoding='utf-8');ghep(o,ra/'loi.mp3');print('Dài',round(t,1),'giây',flush=True)
