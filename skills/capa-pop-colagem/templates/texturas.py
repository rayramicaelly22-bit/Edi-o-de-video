"""Texturas de fundo dos modelos (geradas, sem imagem de terceiros).

Uso: python3 texturas.py pasta-saida
Gera: papel.jpg (papel bege com fibra), papel-estrelas.jpg (papel com estrelas apagadas, ref. 4),
      grade.jpg (papel quadriculado, ref. 5), grao.png (grão para sobrepor em foto, ref. 2 e 3).
"""
import sys, os, math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

out = sys.argv[1] if len(sys.argv) > 1 else '.'
os.makedirs(out, exist_ok=True)
W, H = 1080, 1350
rng = np.random.default_rng(3)


def papel(cor=(240, 233, 220)):
    base = np.ones((H, W, 3)) * np.array(cor)
    n = rng.normal(0, 1, (H // 3, W // 3))
    n = np.array(Image.fromarray(((n - n.min()) / (n.max() - n.min()) * 255).astype('uint8')).resize((W, H), Image.BICUBIC)) / 255
    fibra = rng.normal(0, 1, (H, W))
    img = base + (n[..., None] - .5) * 22 + fibra[..., None] * 4
    yy, xx = np.mgrid[0:H, 0:W]
    img -= (((xx - W / 2) / W) ** 2 + ((yy - H / 2) / H) ** 2)[..., None] * 60
    return Image.fromarray(np.clip(img, 0, 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.6))


def estrela(d, cx, cy, r, cor):
    pts = []
    for i in range(10):
        a = -math.pi / 2 + i * math.pi / 5
        rr = r if i % 2 == 0 else r * .45
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    d.polygon(pts, fill=cor)


papel().save(os.path.join(out, 'papel.jpg'), quality=92)

p = papel((238, 230, 214)).convert('RGBA')
cam = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(cam)
for y in range(-60, H + 120, 190):
    for x in range(-60, W + 120, 210):
        off = 105 if (y // 190) % 2 else 0
        estrela(d, x + off + rng.integers(-15, 15), y + rng.integers(-15, 15), 62, (205, 185, 150, 70))
p = Image.alpha_composite(p, cam.filter(ImageFilter.GaussianBlur(1.5)))
p.convert('RGB').save(os.path.join(out, 'papel-estrelas.jpg'), quality=92)

g = papel((243, 238, 229)); d = ImageDraw.Draw(g)
for x in range(0, W, 54): d.line([(x, 0), (x, H)], fill=(222, 214, 200), width=2)
for y in range(0, H, 54): d.line([(0, y), (W, y)], fill=(222, 214, 200), width=2)
g.save(os.path.join(out, 'grade.jpg'), quality=92)

Image.fromarray(rng.normal(128, 40, (H, W)).clip(0, 255).astype('uint8')).save(os.path.join(out, 'grao.png'))
print('ok', out)
