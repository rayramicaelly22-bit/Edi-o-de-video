"""Monta uma capa a partir de um modelo e de um JSON com os textos e imagens.

Uso: python3 montar.py modelo dados.json pasta-saida
  modelo: 1-pessoa | 2-foto-inteira | 3-oval-reticula | 4-receita | 5-quadro-grade
  dados.json: {"CHAVE": "valor", ...}. Imagens com caminho absoluto. Veja as chaves no topo de cada modelo.
Gera pasta-saida/<modelo>.png (1080x1350). As texturas são geradas na hora se faltarem.
"""
import sys, os, json, subprocess, re
aqui = os.path.dirname(os.path.abspath(__file__))
raiz = os.path.dirname(aqui)
modelo, dados, saida = sys.argv[1], sys.argv[2], sys.argv[3]
os.makedirs(saida, exist_ok=True)
tex = os.path.join(saida, 'texturas')
if not os.path.exists(os.path.join(tex, 'grao.png')):
    subprocess.run([sys.executable, os.path.join(aqui, 'texturas.py'), tex], check=True)
html = open(os.path.join(raiz, 'modelos', modelo + '.html'), encoding='utf-8').read()
campos = json.load(open(dados, encoding='utf-8'))
campos.setdefault('FONTES', os.path.abspath(os.path.join(raiz, '..', 'tania-moda-design', 'assets', 'fonts')))
campos.setdefault('TEXTURAS', os.path.abspath(tex))
for k, v in campos.items():
    html = html.replace('{{' + k + '}}', str(v))
faltam = sorted(set(re.findall(r'{{([A-Z0-9_]+)}}', html)))
if faltam:
    sys.exit('Faltou preencher: ' + ', '.join(faltam))
arq = os.path.join(saida, modelo + '.html')
open(arq, 'w', encoding='utf-8').write(html)
subprocess.run(['node', os.path.join(raiz, '..', 'tania-moda-design', 'templates', 'render.js'), arq, saida], check=True)
