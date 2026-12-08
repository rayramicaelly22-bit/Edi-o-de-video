"""Gera a narração (voz offline RHVoice Letícia) a partir de roteiro.json e calcula a linha do tempo.
Saídas em out/: narracao.wav e tempos.json (início/fim de cada cena e início de cada fala),
que a animação (cena.html) usa para mostrar cada tópico quando a voz fala dele.
Uso: python3 audio.py"""
import json, os, subprocess

AQUI = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(AQUI, "out")
ANTES, ENTRE, DEPOIS = 0.6, 0.35, 1.1   # respiros em segundos

def dur(p):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                          "-of", "csv=p=0", p]).decode())

def main():
    os.makedirs(os.path.join(OUT, "falas"), exist_ok=True)
    roteiro = json.load(open(os.path.join(AQUI, "roteiro.json"), encoding="utf-8"))
    t, cenas, clipes = 0.0, [], []
    for c in roteiro["cenas"]:
        ini, segs = t, []
        t += ANTES
        for k, texto in enumerate(c["fala"]):
            wav = os.path.join(OUT, "falas", f"{c['id']}_{k}.wav")
            subprocess.run(["RHVoice-test", "-p", "leticia-f123", "-r", "108", "-o", wav],
                           input=texto.encode(), check=True)
            segs.append(round(t, 3))
            clipes.append((wav, t))
            t += dur(wav) + ENTRE
        t += DEPOIS - ENTRE
        cenas.append({"id": c["id"], "ini": round(ini, 3), "fim": round(t, 3), "segs": segs})
    total = round(t, 3)
    json.dump({"duracao": total, "cenas": cenas}, open(os.path.join(OUT, "tempos.json"), "w"), indent=1)

    entradas, filtros = [], []
    for i, (wav, ini) in enumerate(clipes):
        entradas += ["-i", wav]
        filtros.append(f"[{i}:a]adelay={int(ini*1000)}:all=1[a{i}]")
    filtros.append("".join(f"[a{i}]" for i in range(len(clipes))) +
                   f"amix=inputs={len(clipes)}:normalize=0,loudnorm=I=-16:TP=-1.5,apad,atrim=0:{total}[voz]")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *entradas, "-filter_complex", ";".join(filtros),
                    "-map", "[voz]", "-ar", "48000", os.path.join(OUT, "narracao.wav")], check=True)
    print(f"duração total: {total:.1f} s")
    for c in cenas:
        print(f"  {c['id']:6} {c['ini']:6.1f} -> {c['fim']:6.1f}")

if __name__ == "__main__":
    main()
