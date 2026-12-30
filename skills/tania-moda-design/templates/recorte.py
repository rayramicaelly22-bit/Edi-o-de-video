"""Recorta a pessoa ou o objeto da foto e deixa pronto pra colagem.

Uso: python3 recorte.py foto.jpg saida.png [--pb] [--pessoa] [--escala 1.5]
  --pb      preto e branco com contraste (padrão das capas de colagem)
  --pessoa  modelo de pessoa (u2net_human_seg); sem ele usa isnet-general-use (objetos, sacolas, cartões)
  --escala  aumenta ou diminui o recorte

Precisa de: pip install rembg onnxruntime pillow
"""
import sys
from rembg import remove, new_session
from PIL import Image, ImageOps, ImageEnhance, ImageFilter

args = sys.argv[1:]
src, dst = args[0], args[1]
modelo = 'u2net_human_seg' if '--pessoa' in args else 'isnet-general-use'
esc = float(args[args.index('--escala') + 1]) if '--escala' in args else 1.0

im = Image.open(src).convert('RGB')
out = remove(im, session=new_session(modelo))
# encolhe a borda 1px e suaviza: tira o halo branco de recorte
a = out.split()[-1].filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.9))
if '--pb' in args:
    g = ImageOps.grayscale(out.convert('RGB'))
    g = ImageEnhance.Contrast(g).enhance(1.2)
    out = g.convert('RGBA')
out.putalpha(a)
out = out.crop(out.getbbox())
if esc != 1:
    out = out.resize((int(out.width * esc), int(out.height * esc)), Image.LANCZOS)
out.save(dst)
print(dst, out.size)
