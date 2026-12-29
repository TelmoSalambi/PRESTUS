# DESIGN — PRESTUS

Como o site se apresenta e porquê. Valores exactos: `platform/frontend/src/styles/tokens.css` (letras, espaços),
`src/content/serviceThemes.js` (cores por página) e `src/styles/glass.css` (vidro, banners, movimento).

## Carácter

Empresa angolana de obras e fornecimentos, lida por júris de concurso e directores de compras. O site tem de
parecer sólido e fácil de verificar: fotografia grande, letra forte, números de alvará à vista, pouco enfeite.

## Cor

- **Marca:** azul-marinho e dourado. O dourado (`#dcba4c`) usa-se só sobre azul-marinho, em botões e detalhes.
  Nunca em texto sobre branco.
- **Cada página tem a sua paleta**, com quatro variáveis: `--t-deep` (fundo escuro), `--t-accent` (botões e
  números), `--t-glow` (brilho secundário) e `--t-ink` (texto sobre o accent). Nenhuma área repete a cor de outra.
- **O rodapé é igual em todas as páginas:** azul PRESTUS, dourado e as faixas diagonais do banner. Nunca preto.
- A fotografia mantém as suas cores e funde-se em `--t-deep`; não leva véu colorido por cima.

## Letra

- **Archivo** (`--font-display`): títulos, números e blocos. **Inter**: texto corrido. **JetBrains Mono**: etiquetas.
- Títulos em cor sólida, sem degradê. No máximo três linhas no computador.

## Grelha

- 12 colunas, dentro do `.container` de 1280 px. Uma coluna no telemóvel.
- Banner de área: texto em 7 colunas, cartão em 4, uma livre no meio.
- «O que fazemos»: bento 7+5 / 5+7, com o primeiro bloco escuro.
- Banners de margem a margem. O texto fica sempre dentro do banner, nunca por cima ou por baixo da foto.

## Vidro

Código próprio; a Liquid Glass UI é só referência de aspecto.

| Onde | Fundo |
|---|---|
| Cabeçalho em cápsula e botões sobre foto | `--glass-clear` (64 % da cor da página) |
| Cabeçalho ao fazer scroll, lista das áreas, barra do telemóvel | `--glass-strong` (86 %) |
| Um cartão por banner | 74 % na página inicial, 84 % nas áreas |

- Fora destes sítios não há vidro. Textos longos e o número completo do alvará ficam em fundo opaco (`.lp-licence`).
- O desfoque da cápsula está num `::before`, para a lista das áreas poder desfocar a página.
- Com `prefers-reduced-transparency` ou sem `backdrop-filter`, o fundo passa a opaco ou quase opaco.
- Contraste mínimo de 4,5:1, medido sobre a fotografia, não sobre a cor teórica.

## Movimento

- **Entrada dos banners:** classe `.rise`, 70 ms entre elementos, só CSS.
- **Blocos ao descer a página:** componente `Reveal`. O HTML sai sempre visível; só se esconde e anima o que
  está abaixo do ecrã, depois de o JavaScript arrancar.
- **Parallax:** `HeroMedia`, 90 px no máximo, só na foto do banner.
- **Menu:** uma lente desliza até ao item activo ou apontado.
- **Lista das áreas:** abre ao passar o rato em «Serviços», com a foto da área apontada. Com o teclado ou o dedo,
  abre ao carregar. Escape fecha.
- **Títulos de secção:** `Title`, as palavras sobem uma a uma.
- **Cartões com `data-spot`:** luz suave que segue o rato (`lib/spotlight.js`).
- **Como trabalhamos:** `ProcessSteps`, quatro cartões que se empilham (`position: sticky`, sem JavaScript).
- **Áreas na página inicial:** a que está debaixo do rato alarga-se (só a partir de 1025 px).
- **Área seguinte:** `NextArea`, a foto cresce até às margens ao descer a página.
- **Contagem:** `CountUp`, só em «750 M». Nunca em números de alvará, registo ou NIF.
- **Mapa de Angola:** `AngolaMap`, contorno simplificado da Natural Earth (domínio público).
- Tudo parado com `prefers-reduced-motion`. No máximo um efeito forte por ecrã.

## Pedido de proposta

`ProposalForm`, em Contactos (três passos) e no fim de cada área (dois, com a área já escolhida). Não envia nem
guarda dados: abre o WhatsApp ou o e-mail do visitante com a mensagem escrita.

## Telemóvel

- Barra de vidro no fundo com Início, Serviços, Ligar e WhatsApp (até 860 px). Não juntar outros botões flutuantes.
- As 10 áreas da página inicial passam a carrossel até 600 px.
- **Banners:** foto em cima e texto em baixo só até 600 px. De 601 a 860 px (tablet em pé, telemóvel deitado) o texto
  fica à esquerda e a foto à direita, com a pessoa à vista.
- Ecrãs baixos (até 520 px de altura): barra fina e passos sem empilhar.
- Ligações com pelo menos 40 px de altura e campos com letra de 16 px, para o iPhone não aproximar a página.

## Não fazer

- Cursores especiais, néon, partículas, fundos animados ou texto em degradê.
- Trazer de volta a barra de informações por cima do menu.
- Tirar a fotografia dos banners das áreas, ou cortar a marca ✦ das imagens geradas por IA.
- Juntar `gsap`, `ogl`, `three` ou Tailwind sem o dono aprovar.
