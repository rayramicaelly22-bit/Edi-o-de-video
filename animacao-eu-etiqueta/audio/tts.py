"""Gera as vozes das falas (Piper) e a linha do tempo usada pela animação.

Uso: python3 tts.py <modelo.onnx>
Saídas: ../public/falas/<id>.wav, ../src/timeline.json
"""
import json, subprocess, sys, wave
from pathlib import Path
import numpy as np
from piper import PiperVoice, SynthesisConfig

FPS = 30
HERE = Path(__file__).parent
OUT = HERE.parent / 'public' / 'falas'
OUT.mkdir(parents=True, exist_ok=True)
TMP = HERE / 'tmp'
TMP.mkdir(exist_ok=True)

voice = PiperVoice.load(sys.argv[1])
VOWELS = set('aeiouɐɛɔəɪʊæøœɑɒʌɨ')

def fix_nasals(ph):
    """A voz antiga não conhece o til combinante: tira o til e fecha o som nasal com 'ŋ'."""
    out, nasal = [], False
    for i, p in enumerate(ph):
        if p == '̃':
            nasal = True
            continue
        if nasal and p not in VOWELS:
            if p not in ('m', 'n', 'ŋ'):
                out.append('ŋ')
            nasal = False
        out.append(p)
    if nasal:
        out.append('ŋ')
    return out

# por falante: ritmo da fala e filtro do ffmpeg
STYLE = {
    'N': (1.0, 'aresample=44100,equalizer=f=180:t=q:w=1:g=3,volume=1.6'),
    'Z': (0.92, 'asetrate=16000*1.22,aresample=44100,atempo=0.86,volume=1.6'),
    'S': (1.05, "asetrate=16000*0.86,aresample=44100,atempo=1.12,"
                "afftfilt=real='hypot(re,im)*cos(0)':imag='hypot(re,im)*sin(0)':win_size=256:overlap=0.75,"
                "aecho=0.8:0.6:40:0.3,volume=1.4"),
}

def synth(text, spk, path):
    length, filt = STYLE[spk]
    cfg = SynthesisConfig(length_scale=length, noise_scale=0.6, noise_w_scale=0.7)
    chunks = []
    for sent in voice.phonemize(text):
        ids = voice.phonemes_to_ids(fix_nasals(sent))
        a = voice.phoneme_ids_to_audio(ids, cfg)
        chunks.append(np.asarray(a, dtype=np.float32))
        chunks.append(np.zeros(int(16000 * 0.18), dtype=np.float32))
    audio = np.concatenate(chunks)
    raw = TMP / 'raw.wav'
    with wave.open(str(raw), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(16000)
        w.writeframes((np.clip(audio, -1, 1) * 32767).astype(np.int16).tobytes())
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', str(raw), '-af', filt + ',alimiter=limit=0.95', '-ac', '1', str(path)], check=True)

def read(path):
    with wave.open(str(path)) as w:
        sr = w.getframerate()
        x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    return x, sr

def envelope(x, sr):
    hop = sr // FPS
    n = int(np.ceil(len(x) / hop))
    rms = np.array([np.sqrt(np.mean(x[i*hop:(i+1)*hop] ** 2) + 1e-9) for i in range(n)])
    rms = rms / (np.percentile(rms, 95) + 1e-6)
    return [round(float(min(1, v)), 2) for v in rms]

data = json.loads((HERE / 'falas.json').read_text())
t = 0.0
timeline = {'fps': FPS, 'cenas': [], 'falas': []}
for cena in data['cenas']:
    start = t
    t += cena['inicio']
    for f in cena['falas']:
        p = OUT / f"{f['id']}.wav"
        synth(f['t'], f['f'], p)
        x, sr = read(p)
        dur = len(x) / sr
        timeline['falas'].append({'id': f['id'], 'f': f['f'], 't': f['t'], 'from': round(t * FPS), 'dur': int(np.ceil(dur * FPS)), 'env': envelope(x, sr)})
        t += dur + f['pausa']
        print(f"{f['id']} {f['f']} {dur:.2f}s")
    t += cena['fim']
    timeline['cenas'].append({'id': cena['id'], 'from': round(start * FPS), 'dur': round(t * FPS) - round(start * FPS)})
timeline['total'] = round(t * FPS)
(HERE.parent / 'src' / 'timeline.json').write_text(json.dumps(timeline, ensure_ascii=False))
print('total', round(t, 1), 's')
