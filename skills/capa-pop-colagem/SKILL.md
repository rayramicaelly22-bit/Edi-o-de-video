---
name: capa-pop-colagem
description: Monta capas de carrossel (e capas de Reels ou posts de abertura) no estilo "referência pop" que a Rayra aprovou para a Tânia Moda Fashion (@taniamodafitness_). O estilo usa uma cena de filme, personagem ou meme que conversa com o tema; título enorme misturando letra reta pesada com uma palavra cursiva; palavra destacada numa etiqueta chapada; moldura oval, recortes e figurinhas de colagem; etiqueta retangular com a frase de apoio; e textinhos nos cantos. Use sempre que pedirem capa de carrossel, capa nova, capa "nesse estilo", capa com meme, com filme ou com personagem, ou refazer uma capa que ficou "simples", mesmo sem citar a skill. Funciona junto com tania-moda-design (fontes, cores e regras da loja).
version: 1.0.0
---

# Capa no estilo referência pop (colagem com filme, meme ou personagem)

A Rayra mandou 5 referências em 30/12/2026 e disse: "A capa dos carrosséis eu quero nesse estilo aqui". Antes disso, ela tinha achado as capas "bonitas, mas simples".

As imagens das referências **não** ficam no repositório, porque ele é público e as peças são de terceiros. Elas estão descritas abaixo.

Identidade da loja, regras de conteúdo e lições continuam valendo: leia `../tania-moda-design/SKILL.md` e `../tania-moda-design/referencias/LICOES.md` antes.

## As 5 referências (o que copiar de cada uma)

1. **Trio de psicóloga (fundo creme, rosa e vinho).**
   - Título grande em sans pesado com uma palavra pequena numa caixa chapada vermelha ("Como", "Quanto", "não é para").
   - Pessoa recortada sentada, estrelinhas espalhadas, textura de papel.
   - No do meio: moldura **oval de renda** em volta de uma cena de filme em P&B, frase de apoio numa caixa escura e a última palavra na cursiva ("mesmos").
   - Microtexto nos 4 cantos (@ e registro).
2. **"hábitos canceláveis" (meme dos gatos).**
   - A foto É a piada: gato de pescoço comprido de cardigã encarando gato laranja no celular.
   - Título com uma palavra em sans branca enorme e a de baixo em cursiva rosa. Dois emojis soltos.
   - Etiqueta marrom com borda tracejada e quadradinhos nos cantos, com a frase de apoio ("que toda **empreendedora** precisa ter"). Uma seta desenhada à mão aponta para ela.
3. **Cultura pop (Barbie, espelho, Tony Soprano).**
   - Personagem de filme recortado; **moldura oval prateada** de espelho com cena; foto em **retícula** (ponto de jornal).
   - Título em sans condensado pesado com palavras em tamanhos diferentes. Estrelas, arabescos, fundo pastel.
4. **"Vou te receitar um gato."**
   - Título serifado enorme, muito apertado, em vinho.
   - **Figurinhas de cabeça de gato** com contorno, foto em **oval**, **estrelas bordadas** prateadas.
   - Etiqueta vinho com a frase entre parênteses e reticências: "(e quem sabe você perceba que…)". Ela puxa o arraste.
   - Fundo de papel com estrelas apagadas e microtexto nos 4 cantos.
5. **"Minha criatividade não trabalha com a sua urgência!"**
   - Frase de abertura num quadro fino com quadradinhos nos cantos.
   - Título enorme em duas cores (rosa + vinho na última linha). Fundo quadriculado.
   - Objeto 3D que conta a piada: armários "EM CASO DE URGÊNCIA PROCURE OUTRA DESIGNER".

**O que todas têm em comum (isso é o estilo):**
- **Gancho visual:** uma imagem que faz a piada ou a provocação sozinha (filme, personagem, meme, objeto absurdo).
- **Título que ocupa o terço de cima**, grande e curto, misturando pesos e tamanhos. Uma palavra muda de fonte (cursiva) ou ganha caixa.
- **Camadas de colagem:** oval, recorte, figurinha, estrela, fita. As camadas se sobrepõem de propósito.
- **Etiqueta retangular de frase de apoio**, chapada e escura, cruzando a imagem. Frequentemente entre parênteses ou com reticências.
- **Microtexto nos cantos** e **fundo com textura** (papel, grade ou estrelas apagadas).

## Tradução para a Tânia Moda

| Nas referências | Aqui |
|---|---|
| Rosa, lilás, vinho, vermelho | Preto #111010, dourado #c5a059, bege #f3eee5, grafite #2b2927 |
| Sans pesado / condensado / serifa | **Poppins** 700–800 (Canva `YAFdJjbTu24,1`) |
| Palavra cursiva rosa | **Pinyon Script** (Canva `YACgEQzTJgs,1`), em preto ou dourado |
| Caixa vermelha chapada na palavra | Retângulo preto com letra bege, ou dourado com letra preta. **Canto reto, nunca pílula.** |
| Etiqueta vinho da frase | Retângulo preto (ou grafite) com sombra, levemente girado, com 2 quadradinhos dourados nos cantos |
| Oval de renda / espelho prateado | `pecas_pop.py oval --borda renda` ou `--borda ouro` |
| Foto em retícula | `pecas_pop.py cena --reticula` |
| Cabeças de gato / figurinhas | `pecas_pop.py figurinha` (recorte com contorno branco) |
| Estrelas bordadas prateadas | Só se a Rayra mandar a imagem real (estrela vetorial genérica foi reprovada como "cara de IA") |
| Emojis na arte | **Não.** Emoji só na legenda |
| Seta desenhada | Só a seta/rabisco do Canva que ela já aprovou (`MAHfNGSMoFA`), solta. Nunca colada numa pílula |
| @ do criador nos cantos | `@taniamodafitness_` e "TÂNIA MODA FASHION" em cima; "ARRASTA PRO LADO" e o tema embaixo |

## Como montar: em HTML, não pela API do Canva (aprovado em 30/12/2026)

A Rayra reprovou a versão montada direto no Canva ("ainda não gostei"). A API do Canva não faz sombra de adesivo, borda de papel, fita translúcida, papel rasgado nem letra gigante sobreposta. O padrão aprovado é o mesmo do carrossel do feed pessoal dela (estilo Grécia antiga, skill social-media-rayra, seção "Modelo visual de carrossel"), só que nas cores e fontes da loja.

**Monte em HTML e renderize** com `node ../tania-moda-design/templates/render.js arquivo.html pasta-saida`. O modelo pronto é `exemplos/capa-legging-cansada.html`: copie e troque textos e imagens.

Receita da capa (1080x1350):
- **Fundo de papel** com textura (gere com ruído em Python ou use papel real que ela mandar), nunca bege chapado.
- **Faixa do @ no topo:** faixa preta girada -2°, de borda a borda, com "@TANIAMODAFITNESS_ · " repetido em Poppins 700 bege, espaçado.
- **Palavra principal gigante** em Poppins 800, ~230px, letter-spacing -10px, preta, atrás da imagem.
- **Imagem-gancho no centro, na frente das letras:** a cena em P&B no oval com anel dourado (`pecas_pop.py oval --pb --borda ouro`), sombra `drop-shadow(0 12px 16px rgba(17,16,16,.35))` e uma fita dourada translúcida em cima.
- **Fala do meme:** caixa preta com letra bege em Poppins 800 e sombra dura dourada (`box-shadow:6px 6px 0 #c5a059`), girada uns 5°, cruzando a borda do oval perto do rosto do personagem.
- **Palavra de efeito em Pinyon** (~290px), cruzando a parte de baixo do oval, com brilho bege em volta (`text-shadow:0 0 18px #f6eee3`).
- **Etiqueta pontilhada** com 4 quadradinhos nos cantos (a "seleção do Figma"), girada -3°, com o subtítulo e um trecho em negrito.
- **Adesivos dos produtos** com borda de papel bege (~16px), girados de 8° a 30°, com sombra, saindo pelas bordas da arte. Um com fita por cima.
- **2 ou 3 estrelinhas de 4 pontas** em SVG (dourado ou preto).
- **Rodapé de papel rasgado preto** (clip-path) com uma frase curta em Pinyon dourada à esquerda e "ARRASTA PRO LADO" à direita.

Depois de renderizar, olhe o PNG inteiro e dê zoom nos adesivos: recorte que veio com pedaço de fundo é refeito, guardando só o maior bloco (scipy `ndimage.label`).

## Os 5 modelos prontos (pasta `modelos/`)

A Rayra pediu os 5 modelos das referências dela prontos pra usar, em colagem, nas cores e fontes da loja. Cada um é um HTML com campos `{{CHAVE}}` (as chaves estão no comentário no topo de cada arquivo). Para montar:

```bash
python3 templates/montar.py <modelo> dados.json pasta-saida
```

As texturas (papel, papel com estrelas, quadriculado, grão) são geradas na hora por `templates/texturas.py`, então nada de imagem de terceiros no repositório.

| Modelo | Referência | Quando usar |
|---|---|---|
| `1-pessoa` | psicóloga com caixa "Como" + título pesado + cursiva | quando tem foto da Rayra ou de cliente autorizada, recortada |
| `2-foto-inteira` | "hábitos canceláveis" | **cena de filme ou meme de fundo, texto por cima** (o preferido dela em 30/12/2026, capa da Legging cansada) |
| `3-oval-reticula` | "A violência não termina" | cena dramática no espelho oval com renda, cenas laterais em retícula |
| `4-receita` | "Vou te receitar um gato" | título pesado + oval horizontal + figurinhas engraçadas + estrelas bordadas |
| `5-quadro-grade` | "Minha criatividade não trabalha com a sua urgência" | frase provocativa, quadro com cantos, objeto repetido 3x embaixo |

Peças de cada modelo:
- **Oval:** `pecas_pop.py oval foto saida.png [--pb] --borda ouro|renda`
- **Cena com retícula:** `pecas_pop.py cena foto saida.png --reticula`
- **Figurinha com contorno branco:** `pecas_pop.py figurinha recorte.png saida.png`. Se o recorte trouxer pedaço de fundo, fique só com o maior bloco.
- **Figurinha engraçada da legging:** a Rayra gostou de usar uma peça com cara de "legging que já passou do ponto" (ex.: legging jeans estampada com fivela de strass) como a piada da capa. Peça a imagem a ela.

No modelo 2, a fala do personagem vira o título ("eu nunca vou / te abandonar.") e a virada da loja vai na etiqueta pontilhada ("isso não serve pra aquela **legging cansada**").

## Passo a passo

1. **Leia o carrossel inteiro** e ache a ideia central em uma frase (ex.: "a legging já deu o que tinha que dar").
2. **Pense em 3 ganchos** e mostre à Rayra antes de montar, com a imagem que cada um pede:
   - um **filme ou cena** (ex.: Rocky subindo a escada; "O Diabo Veste Prada" com a Miranda julgando o look)
   - um **personagem** (ex.: Elle Woods, de Legalmente Loira: "o que, é difícil?")
   - um **meme** (ex.: gato cansado; "eu depois de 3 anos com a mesma legging")
   - Humor sobre rotina e dinheiro, **nunca sobre corpo**. Nada que ridicularize cliente.
3. **Consiga a imagem:**
   - Esta sessão **não** acessa Pinterest nem Google Imagens (a rede bloqueia) e o conector do Canva não busca no banco de imagens.
   - Peça à Rayra a imagem exata ("1 print da cena X, de preferência horizontal e sem legenda"). Ela pega no Pinterest.
   - Link público direto da imagem: tente `upload-asset-from-url` no Canva.
   - Avise uma vez que cena de filme é material com direito autoral (uso em meme é comum, mas o risco é dela). Não insista.
4. **Prepare as peças** com `templates/pecas_pop.py` (oval, cena em P&B ou retícula, figurinha). Para recortar pessoa ou objeto antes, use `../tania-moda-design/templates/recorte.py`. Suba no Canva com `create-upload-url` e use o `media_id` no `add_image`.
5. **Monte em HTML** (veja "Como montar" acima). Use a grade abaixo só como referência de zonas.
6. **Confira** com o checklist e mande o PNG da capa com 1 linha dizendo qual gancho usou e o que dá para trocar.

## Grade da capa (1080x1350)

Valores de partida. Ajuste ao texto, mas mantenha as zonas.

- **Fundo:** papel bege (`MAHfNJ6ZZHc`) ou bege liso. Em capa escura, preto com textura.
- **Cantos (Poppins 500, 22px, caixa alta, espaçado):**
  - y 36: "TÂNIA MODA FASHION" à esquerda (x 54) e `@taniamodafitness_` à direita (até x 1026).
  - y 1296: "ARRASTA PRO LADO" à esquerda; o tema ou "PARAGOMINAS-PA" à direita, se não cair em cima da foto.
- **Título (y 80 a ~520):**
  - Linha reta Poppins 800, 130–170px, colada (line-height ~0.95).
  - Uma palavra em Pinyon 170–220px, encaixada e sobreposta à reta, como "canceláveis" sob "hábitos".
  - Uma palavra ou expressão curta numa **caixa chapada** (preto com letra bege, ~60px), levemente girada (-2°).
  - No máximo 3 "pesos" visuais no título. Nada de subtítulo comprido.
- **Gancho (y ~480 a 1350):**
  - A imagem-gancho é o maior elemento depois do título: oval de 420–520px de largura, ou recorte grande saindo pela borda de baixo.
  - Se tem foto da loja junto, ela fica do outro lado, **grande e encostada na borda de baixo** (sem recorte no meio da perna).
- **Etiqueta da frase de apoio:**
  - Retângulo preto 480–560 × 120–150, girado -3°, com sombra (preto 20%, deslocada 10/12px) e 2 quadradinhos dourados de 26px em cantos opostos.
  - Texto Poppins 500, 30–36px, bege, entre parênteses ou terminando em "…".
  - Cruza a borda da imagem-gancho (sobreposição proposital).
- **Enfeites:** no máximo 2 ou 3 (fita dourada, figurinha, rabisco aprovado). Espaço vazio é parte do estilo.

## No Canva (edit-design-v2)

- `text_align` aceita `start`, `center`, `end` ou `justify`. `left` e `right` dão erro.
- Para escrever dentro de retângulo, use `add_shape` com `spans` (dá para pôr `font_weight: 'bold'`), `text_color`, `font_size`, `font_ref` e `vertical_align`.
- O Canva não corta imagem em oval pela API: gere o PNG oval com `pecas_pop.py` e suba.
- Linha (`line`) não move: remova e recrie.
- Sobreposição de colagem gera dezenas de avisos de "overlap". Confira a miniatura e salve com `commit_despite_warnings: true` só se a sobreposição for proposital.
- Mudou só a capa? Mexa só na página 1 (lição 10: não refaça o que ela não pediu).

## Checklist antes de mandar

- [ ] Dá para entender a piada ou a provocação em 2 segundos, sem ler o carrossel?
- [ ] O título ocupa o terço de cima e tem uma palavra na Pinyon e/ou uma palavra em caixa?
- [ ] Só Poppins e Pinyon? Só preto, dourado, bege e grafite?
- [ ] Nenhuma pílula arredondada, nenhuma seta colada em etiqueta, nenhum emoji ou ícone vetorial na arte?
- [ ] Foto da loja diferente das outras peças do dia e encostada na borda?
- [ ] A frase de apoio puxa o arraste?
- [ ] Microtexto nos cantos, sem cobrir rosto nem produto?
- [ ] Nenhuma palavra proibida (descubra, transforme, jornada, diva, arrase, imperdível…) e nenhum fato inventado?

## Carrossel inteiro no modelo 4 (aprovado em 30/12/2026)

Exemplo completo em `exemplos/carrossel-receita-legging-cansada.html` (4 páginas: capa, sinais 1-2, sinais 3-4, CTA). As imagens não vêm no repositório; gere de novo com `pecas_pop.py`.
- **Capa:** tem uma **bolha de fala** saindo do personagem, com a fala famosa do filme ("eu nunca vou / te abandonar."): fundo bege-claro, borda preta de 3px, sombra dura e rabinho apontando pra boca.
- **Páginas internas:** número enorme dourado ("01"), título pesado em 3 linhas e uma caixa escura com a frase engraçada. Os blocos alternam esquerda e direita, cada um com uma figurinha diferente.
- **CTA:** pergunta pesada, frase em Pinyon dourada, a peça como adesivo cercada de estrelas bordadas, a caixa "vem provar na loja" e o endereço.
- **Canva:** suba cada página como imagem de página inteira (1080x1350) no design, substituindo os elementos antigos.
