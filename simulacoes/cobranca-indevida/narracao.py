"""Gera a narração (voz offline RHVoice Letícia) e mixa com o vídeo.
Uso: python3 narracao.py <video_entrada.mp4> <video_saida.mp4>
Cada fala começa 0,3 s após o início da cena (tempos iguais aos de cena.html)."""
import subprocess, sys, tempfile, os

FALAS = [  # (início da cena em s, duração da cena em s, texto)
    (0.0,  4.5, "Veio cobrança indevida na sua conta de celular? Veja o que fazer."),
    (4.5,  6.5, "Etapa um. Entre em contato com a telefonia para contestar a cobrança."),
    (11.0, 6.5, "Etapa dois. Conteste a compra no banco onde foi feita a cobrança."),
    (17.5, 6.5, "Etapa três. Se a telefonia não resolver, entre em contato com o especialista do banco."),
    (24.0, 6.5, "Etapa quatro. Envie provas, se tiver, e aguarde o retorno."),
    (30.5, 6.5, "Etapa cinco. Troque a telefonia por outra de confiança."),
    (37.0, 6.0, "Agora você já sabe o passo a passo. Salve para não esquecer!"),
]

def dur(p):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                          "-of", "csv=p=0", p]).decode())

def main(entrada, saida):
    tmp = tempfile.mkdtemp()
    entradas, filtros = [], []
    for i, (ini, cena, texto) in enumerate(FALAS):
        wav = os.path.join(tmp, f"f{i}.wav")
        subprocess.run(["RHVoice-test", "-p", "leticia-f123", "-r", "105", "-o", wav], input=texto.encode(), check=True)
        d = dur(wav)
        cabe = cena - 0.6  # 0,3 s de folga em cada lado
        tempo = max(1.0, d / cabe)
        print(f"cena {i}: fala {d:.2f}s / espaço {cabe:.2f}s -> atempo {tempo:.2f}")
        entradas += ["-i", wav]
        filtros.append(f"[{i+1}:a]atempo={tempo:.3f},adelay={int((ini+0.3)*1000)}:all=1[a{i}]")
    n = len(FALAS)
    filtros.append("".join(f"[a{i}]" for i in range(n)) + f"amix=inputs={n}:normalize=0,loudnorm=I=-16:TP=-1.5,apad[voz]")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", entrada, *entradas,
                    "-filter_complex", ";".join(filtros), "-map", "0:v", "-map", "[voz]",
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-shortest", saida], check=True)
    print("ok:", saida)

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
