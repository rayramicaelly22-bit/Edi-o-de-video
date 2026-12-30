---
name: tania-moda-design
description: Cria posts de feed, carrosséis, capas de Reels, capas de destaque e stories da Tânia Moda Fashion (@taniamodafitness_, moda fitness e casual em Paragominas-PA) no estilo colagem aprovado pela Rayra. Usa só duas fontes (Poppins, a "reta", e Pinyon Script, a "cursiva"), a paleta preto, dourado e bege, recortes em preto e branco, adesivos dourados e o título duplo com a cursiva apoiada na reta. Use sempre que pedirem post, carrossel, capa, capa de Reels, destaque, story, arte, card ou design para a Tânia Moda, a loja, o Instagram da loja ou os posts fixados, mesmo sem citar a skill.
version: 1.0.0
---

# Design da Tânia Moda Fashion (estilo colagem)

Quem pede é a Rayra, social media da loja. Ela fala direto e corrige sem rodeio. Respostas em português do Brasil, frases curtas, tom leve.

## A regra que mais importa

**Quando ela mandar um modelo, copie o modelo.** Mesma composição, mesmo posicionamento, mesmos elementos, mesma relação de tamanho. Troque só texto, cores e fotos pelas da loja. Não acrescente nada que ela não pediu (logo, frase extra, linha dourada, símbolo a mais). Se o modelo tem o título encostando na foto, o seu também tem. Antes de entregar, ponha o modelo e o seu lado a lado e compare.

Sem modelo, escolha um formato do catálogo (`referencias/CATALOGO.md`) e diga qual usou.

## Identidade fixa

**Fontes: só duas, sempre.**
- **Reta:** Poppins. Títulos em caixa alta 700 (`letter-spacing:-5px` nos grandes), textos em 400, destaques em 700.
- **Cursiva:** Pinyon Script, a "enroladinha", parecida com o logo "Tânia". Só para a palavra de abertura do título duplo.
- Arquivos em `assets/fonts/`. Não use Oswald, Manrope, Cormorant, Fraunces nem outra fonte.

**Cores** (variáveis em `templates/base.css`):
- Preto Largada #111010
- Dourado Medalha #c5a059
- Bege Algodão #f3eee5, a "cor da loja"
- Grafite Asfalto #2b2927
- Marca-texto dourado claro #e2c68d

Nada de rosa, lilás ou vermelho dos modelos: troque pelo dourado ou pelo preto.

**Assinatura:** o @ `@taniamodafitness_` no lugar do logo. Se aparece numa peça de um carrossel, aparece em todas.

## Os blocos de construção

Todos estão prontos em `templates/base.css` e `templates/simbolos.html`.

1. **Título duplo.** A cursiva (`.cursiva`, preta no bege, bege no preto) fica em cima e a reta (`.reta`, dourada) embaixo. Exemplos: *Trocas* / **& DEVOLUÇÕES**, *Como nos* / **ENCONTRAR**, *Formas de* / **PAGAMENTO**.
   - **Encaixe:** a linha de base da cursiva ENCOSTA no topo das letras da reta. As pernas do g, do p e do s podem cruzar a reta.
   - Já errei duas vezes: uma com a cursiva cobrindo metade da reta e outra com a cursiva solta lá em cima. As duas foram reprovadas.
   - Confira com `templates/medir_titulo.py` e olhando um recorte ampliado.
2. **Textinhos dos 4 cantos** (`.canto se/sd/ie/id`). Poppins 400, 24 a 27px, em caixa alta.
   - Em cima: o tema à esquerda e o @ à direita.
   - Embaixo: uma chamada à esquerda e "Tânia Moda Fashion" ou o endereço à direita.
3. **Recorte em preto e branco** (`templates/recorte.py --pb`). Use a foto real recortada, com sombra leve e sem halo branco. Ele entra logo abaixo do título e pode sair pela borda de baixo.
4. **Adesivos:** asterisco, mola, xadrez, WhatsApp e NFC. Só em dourado ou preto, 2 ou 3 por peça, nos espaços vazios.
   - Não invente ícone, emoji desenhado, estrelinha, coração nem ilustração.
5. **Barra lateral de abas** (`.barra` + `.aba`), para os carrosséis informativos. São os nomes das seções na vertical. Os slides alternam fundo bege com barra dourada e fundo dourado com barra bege.
6. **Bloco arredondado com lista** (`.bloco escuro` ou `.bloco claro`). Ele encosta na borda direita e tem bolinhas na lista. A mola fica no canto de baixo à esquerda dele.
7. **Cartão branco com sombra preta** (`.cartao`). Levemente girado, usado para print de grupo, endereço ou etiquetas do tipo "garrafa cheia".
8. **Marca-texto** (`.marca-texto`): fundo dourado claro atrás da palavra, usado em "LINK NA BIO!" e "6x sem juros".
9. **Cartão de crédito pequeno** (`.cc preto` ou `.cc dourado`). Só como enfeite de canto, com `transform: scale(.48) rotate(...)`. Ela reprovou cartão grande.

## Formatos e tamanhos

| Peça | Tamanho | Observação |
|---|---|---|
| Post e slide de carrossel | 1080x1350 | |
| Capa de Reels | 1080x1920 | O grid mostra só o centro 1080x1350 (y 285 a 1635): título e texto vão aí dentro. |
| Story | 1080x1920 | Nada importante acima de y 250 nem abaixo de y 1600. |
| Capa de destaque | 1080x1920 | Fundo preto, cursiva bege em cima e reta dourada com brilho (`.reta.ouro`) embaixo, centralizadas em y ~1000. Ex.: *Nossa* / **REINAUGURAÇÃO**, *Nossas* / **CLIENTES**, *Seus* / **FEEDBACKS**, *Formas de* / **PAGAMENTO**. Sem ícone. Confira dentro de um círculo. |

**Carrossel:**
- **Capa:** no estilo "Capa com referência pop" do `referencias/CATALOGO.md`: título grande (reta + palavra cursiva), uma imagem-gancho de filme, personagem ou meme, moldura de colagem e etiqueta-retângulo com a frase de apoio. Antes de montar, proponha 2 ou 3 ganchos e peça as imagens que não achar no Canva.
- **Slides de dentro:** barra de abas, título reto com asterisco, texto e bloco.
- **Fechamento:** título duplo, cartão branco e marca-texto com a chamada.

## Imagens

- **Nunca** use imagem gerada por IA nem desenho no lugar de foto. A dona reprovou as duas coisas.
- **Produto e loja:** foto real. Peça à Rayra a lista exata do que precisa, com quantidade e enquadramento. Exemplo: "1 foto sua sorrindo com fundo liso; 2 imagens de cartão sem bandeira, em PNG".
- **Meme e objeto genérico:** imagem de Pinterest ou Canva sem logo de marca. Também pode pedir a ela.
  - Esta sessão não consegue buscar imagem na internet: Google Imagens, Pinterest e bancos de foto são bloqueados pela rede.
  - O conector do Canva não tem busca de banco de imagens.
  - Então peça a imagem. Se ela mandar um link público, o Canva consegue importar com `upload-asset-from-url`.
- **Se faltar foto:**
  - Faça com o que tem, avise o que usou e diga o que trocar.
  - Não repita a mesma foto em peças que ficam lado a lado sem avisar.
- **Fotos com pessoas:**
  - Foto de cliente só com autorização por escrito.
  - Em print de grupo, desfoque os nomes.
- Apague marca de terceiros (logo de copo, etiqueta) com inpaint antes de usar.

## Conteúdo

- **Palavras proibidas:** descubra, desvende, transforme, jornada, potencialize, o segredo, qualidade e excelência, solução completa, diva, musa, arrase, imperdível.
- **Humor:** sobre rotina e dinheiro, nunca sobre corpo.
- **Fatos:** não invente preço, prazo, tamanho nem regra. Use [confirmar] e pergunte.
  - Escassez só se for verdade.
  - Trocas seguem o Código de Defesa do Consumidor.
- **Legenda:** 3 a 7 emojis, no máximo um por linha e só na legenda (nunca na arte), e até 5 hashtags.

**Regras da loja já confirmadas:**
- **Endereço:** Av. Barão de Araruna, 885, Promissão, Paragominas-PA.
- **Trocas:**
  - Só com o cupom da compra.
  - A peça precisa estar sem uso, sem lavagem e com etiqueta.
  - Prazo de até 7 dias corridos.
  - Promoção e bazar não trocam. Peça com o desconto normal da loja troca.
  - Ela pediu para não pôr a linha "defeito até 90 dias".
- **Pagamento:** crédito, débito, Pix, dinheiro e link de pagamento. Parcela em até 6x sem juros; a compra mínima ainda está a confirmar.

## Passo a passo

1. Entenda a peça e o texto exato. Use o texto dela palavra por palavra; ajuste só ortografia.
2. Escolha o modelo, o dela ou um do catálogo, e o fundo (bege, dourado ou preto).
3. Liste as imagens que faltam e peça de uma vez.
4. Recorte as fotos com `python3 templates/recorte.py foto.jpg saida.png --pb [--pessoa]`.
5. Monte um HTML com `<link rel="stylesheet" href="CAMINHO/templates/base.css">`, `<!--#simbolos-->` logo depois do `<body>` e cada peça como `<div class="peca feed|story fundo-..." id="nome">`. Base pronta: `exemplos/exemplos.html`.
6. Renderize com `node templates/render.js arquivo.html pasta-saida`.
7. **Olhe cada PNG** antes de mandar:
   - Encaixe do título.
   - Texto quebrando ou saindo da borda.
   - Elemento por cima de texto.
   - Área segura.
   - Comparação lado a lado com o modelo.
8. Entregue os PNGs com uma explicação curta do que fez e do que ela pode trocar. Se algo foi decisão sua, diga.

Correções que ela já fez: `referencias/LICOES.md`. Leia antes de começar.
