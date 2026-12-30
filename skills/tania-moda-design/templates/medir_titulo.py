"""Confere o encaixe do título duplo (cursiva em cima da reta) depois de renderizar.

Uso: python3 medir_titulo.py peca.png y_inicio y_fim
  y_inicio / y_fim: faixa vertical onde está o título.

Meta: diferença entre -5 e +8 px, ou seja, a cursiva ENCOSTANDO no topo da reta.
  diferença grande e positiva  -> cursiva solta lá em cima: desça a cursiva
  diferença negativa grande    -> cursiva cobrindo a reta: suba a cursiva
"""
import sys
import numpy as np
from PIL import Image

f, y0, y1 = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
a = np.array(Image.open(f).convert('RGB')).astype(int)[y0:y1]
ouro = ((abs(a[..., 0] - 197) < 30) & (abs(a[..., 2] - 89) < 35)).sum(1)
escura = (a.sum(2) < 150).sum(1)
clara = (a.min(2) > 225).sum(1)
cur = escura if escura.max() > clara.max() else clara
linhas_ouro = [i for i, v in enumerate(ouro) if v > 40]
topo_reta, fim_reta = linhas_ouro[0] + y0, linhas_ouro[-1] + y0
# só olha a cursiva até a metade da altura da reta (ignora foto e textos de baixo)
lim = (topo_reta - y0) + (fim_reta - topo_reta) // 2
cur = cur[:lim]
linhas = [i for i, v in enumerate(cur) if v > 0.25 * cur.max()]
base = linhas[-1] + y0
print(f'base da cursiva {base} | topo da reta {topo_reta} | diferença {topo_reta - base}')
