"""Peças prontas para a capa no estilo "referência pop" (colagem com filme, meme ou personagem).

Gera PNGs transparentes para subir no Canva (create-upload-url) e usar com add_image.

Uso:
  python3 pecas_pop.py oval   foto.jpg saida.png [--pb] [--largura 900] [--altura 620] [--borda ouro|preto|renda]
      Corta a foto em oval (moldura de espelho/renda das referências 1, 3 e 4).
  python3 pecas_pop.py cena   foto.jpg saida.png [--retícula] [--largura 900]
      Cena de filme em preto e branco com contraste, opcionalmente com retícula (ponto de jornal, ref. 3).
  python3 pecas_pop.py figurinha recorte.png saida.png [--contorno 14]
      Recorte (já sem fundo, feito com tania-moda-design/templates/recorte.py) virando adesivo:
      contorno branco grosso + sombra leve (as cabeças de gato da ref. 4).

Precisa de: pillow (e rembg só para o recorte, que é feito antes).
"""
import sys
from PIL import Image, ImageOps, ImageEnhance, ImageFilter, ImageDraw, ImageChops

OURO, PRETO, BEGE = (197, 160, 89), (17, 16, 16), (243, 238, 229)


def arg(nome, padrao):
    a = sys.argv
    return type(padrao)(a[a.index(nome) + 1]) if nome in a else padrao


def pb(im, contraste=1.25):
    g = ImageOps.grayscale(im.convert('RGB'))
    return ImageEnhance.Contrast(g).enhance(contraste).convert('RGB')


def reticula(im, passo=5):
    g = ImageOps.grayscale(im)
    w, h = g.size
    out = Image.new('L', (w, h), 255)
    d = ImageDraw.Draw(out)
    px = g.load()
    for y in range(0, h, passo):
        for x in range(0, w, passo):
            v = px[min(x + passo // 2, w - 1), min(y + passo // 2, h - 1)]
            r = (1 - v / 255) * passo * 0.72
            if r > 0.4:
                d.ellipse([x + passo / 2 - r, y + passo / 2 - r, x + passo / 2 + r, y + passo / 2 + r], fill=0)
    # mistura leve com a foto para não perder rosto
    return Image.blend(out.convert("RGB"), g.convert("RGB"), 0.6)


def cobrir(im, w, h):
    return ImageOps.fit(im, (w, h), Image.LANCZOS, centering=(0.5, 0.35))


def oval(src, dst):
    W, H = arg('--largura', 900), arg('--altura', 620)
    borda = arg('--borda', 'ouro')
    im = Image.open(src).convert('RGB')
    if '--pb' in sys.argv:
        im = pb(im)
    pad = 40
    tela = Image.new('RGBA', (W + 2 * pad, H + 2 * pad), (0, 0, 0, 0))
    # sombra
    sombra = Image.new('L', tela.size, 0)
    ImageDraw.Draw(sombra).ellipse([pad + 8, pad + 14, pad + W + 8, pad + H + 14], fill=90)
    sombra = sombra.filter(ImageFilter.GaussianBlur(10))
    tela.paste((0, 0, 0, 255), (0, 0), sombra)
    # anéis da moldura
    d = ImageDraw.Draw(tela)
    if borda == 'renda':
        n = 46
        import math
        for i in range(n):
            t = 2 * math.pi * i / n
            cx = pad + W / 2 + (W / 2 + 6) * math.cos(t)
            cy = pad + H / 2 + (H / 2 + 6) * math.sin(t)
            d.ellipse([cx - 16, cy - 16, cx + 16, cy + 16], fill=BEGE + (255,), outline=OURO + (255,), width=3)
        d.ellipse([pad - 6, pad - 6, pad + W + 6, pad + H + 6], fill=BEGE + (255,), outline=OURO + (255,), width=4)
    else:
        cor = OURO if borda == 'ouro' else PRETO
        d.ellipse([pad - 14, pad - 14, pad + W + 14, pad + H + 14], fill=cor + (255,))
        d.ellipse([pad - 5, pad - 5, pad + W + 5, pad + H + 5], fill=BEGE + (255,))
    # foto no oval
    m = Image.new('L', (W, H), 0)
    ImageDraw.Draw(m).ellipse([0, 0, W - 1, H - 1], fill=255)
    m = m.filter(ImageFilter.GaussianBlur(0.8))
    tela.paste(cobrir(im, W, H), (pad, pad), m)
    tela.save(dst)
    print(dst, tela.size)


def cena(src, dst):
    W = arg('--largura', 900)
    im = pb(Image.open(src))
    im = im.resize((W, int(im.height * W / im.width)), Image.LANCZOS)
    if '--retícula' in sys.argv or '--reticula' in sys.argv:
        im = reticula(im)
    im.save(dst)
    print(dst, im.size)


def figurinha(src, dst):
    c = arg('--contorno', 14)
    im = Image.open(src).convert('RGBA')
    pad = c * 3
    base = Image.new('RGBA', (im.width + 2 * pad, im.height + 2 * pad), (0, 0, 0, 0))
    base.paste(im, (pad, pad), im)
    a = base.split()[-1].point(lambda v: 255 if v > 40 else 0)
    contorno = a.filter(ImageFilter.MaxFilter(c * 2 + 1)).filter(ImageFilter.GaussianBlur(1.2))
    sombra = contorno.filter(ImageFilter.GaussianBlur(8)).point(lambda v: int(v * 0.35))
    out = Image.new('RGBA', base.size, (0, 0, 0, 0))
    out.paste((0, 0, 0, 255), (4, 8), sombra)
    out.paste((255, 255, 255, 255), (0, 0), contorno)
    out = Image.alpha_composite(out, base)
    out = out.crop(out.getbbox())
    out.save(dst)
    print(dst, out.size)


if __name__ == '__main__':
    modo, src, dst = sys.argv[1], sys.argv[2], sys.argv[3]
    {'oval': oval, 'cena': cena, 'figurinha': figurinha}[modo](src, dst)
