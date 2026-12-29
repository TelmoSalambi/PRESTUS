# PRESTUS — Ponto de situação (28/12/2026)

Sessão só de estudo e proposta: **nenhum código alterado, nada publicado**.
Ramo actual: `pagina-inicial-secoes` (`b188386`, página inicial com mais secções, por juntar ao `main`).
Produção: https://prestus.vercel.app.

## Pedido do dono
Explorar a Liquid Glass UI (https://liquidglass.onemorethink.dev/docs) e propor melhorias para todas as
páginas. O dono vai pesquisar **outra biblioteca** para combinar as duas. Trabalho a continuar a 29/12.

## Por decidir (perguntar ao retomar)
1. Segunda biblioteca: **React Bits** (escolhida a 28/12, ver secção no fim).
2. Aprova código próprio (recomendado, conforme `INSTRUCAO.md`) em vez de instalar a biblioteca com Tailwind v4?
3. Aprova começar por: cabeçalho, banner da página inicial e página de Construção Civil, só local?

## Liquid Glass UI: factos
- Licença MIT; React 19, Tailwind v4 e alias `@/`; WebGL2; cerca de 1,2 MB de código-fonte (não é o peso
  final no browser); várias peças precisam de `@ui-sdk/core` e `@ui-sdk/react` (beta).
- Os autores pedem para copiar os ficheiros sem reescrever. Código próprio fica parecido, sem a distorção exacta.
- Documentação para agentes: `/llms.txt` e `/llms-full.txt` no mesmo site.

| Peça | Onde usar na PRESTUS |
|---|---|
| Tabs (lente que desliza) | Item activo do menu e selector PT/EN |
| Menu (cresce do botão) | Lista das 10 áreas em "Serviços" |
| Tab Bar | Barra flutuante de navegação no telemóvel |
| Button / Button Group | Botões sobre fotografia; WhatsApp e telefone juntos |
| Card | Um cartão de destaque por banner |
| Accordion | Só o movimento, nas FAQ; texto em fundo opaco |
| Dialog | "Pedir proposta": escolher a área e abrir o WhatsApp |
| Sweep (onda de cor) | Passagem para a área seguinte, na cor dela |

Fora: sliders, interruptores, caixas de selecção, datas, pesquisa, avisos.

## Melhorias em todas as páginas
1. Cabeçalho em cápsula de vidro flutuante, mais opaca ao fazer scroll.
2. Dourado quase ausente. Usar em botões e detalhes sobre azul-marinho (`#c9a227` em `#07213c` = 6,7:1);
   nunca em texto sobre branco (2,4:1; `--gold-600` dá 3,9:1, também abaixo de 4,5:1).
3. O botão flutuante do WhatsApp tapa texto e setas no telemóvel: integrar na barra inferior.
4. Rodapé: nomes das áreas partem em duas linhas e os pontos coloridos ficam desalinhados.
5. O HTML pré-renderizado traz secções com `opacity:0` (29 ocorrências na página inicial em produção) e sem
   `<noscript>`: tornar visíveis por defeito.

## Melhorias por página
- **Início:** cerca de 15 800 px no telemóvel; áreas em carrossel e juntar secções repetidas (alvarás em quatro
  sítios); o telefone parte em duas linhas no botão do banner em telemóvel.
- **Empresa:** banner com foto e cartão de vidro "Desde 2022 · Lubango e Luanda"; mapa de Angola com as duas bases.
- **Serviços:** hoje só lista de texto; foto da área ao passar o rato e miniaturas no telemóvel.
- **10 áreas:** cartão de vidro no banner com o alvará ou registo, em vez da faixa por baixo; onda de cor para a
  área seguinte; fotos maiores (máximo actual 1200 px; logística 730 px).
- **Contratação pública:** banner com foto; copiar cada número; alvarás e valores em fundo opaco.
- **Contactos:** WhatsApp em destaque, botões para copiar e ligar, mapa também para Luanda.
- **404:** atalhos para as áreas mais procuradas.

## Segunda biblioteca: o que procurar
Animações de scroll, galerias, carrosséis e mapas. Evitar outra de vidro ou de botões. Confirmar React 19, licença
livre, funcionamento sem Tailwind e compatibilidade com o pré-render.

## Urgente, fora do design
O site indica o alvará de fiscalização (99/FO/IRCOP/SC/2024) válido até **fev/2027**: tratar da renovação e
actualizar `company.js`, `pt.js`, `en.js` e os restantes textos que citem a validade.

## Limites da verificação
Páginas PT vistas em 1440 px e 390 px. Das áreas só foi vista Construção Civil. Versão EN não vista.
As pendências de 14/12 (12 áreas, Projectos e Certificações, fotos reais, certidão tributária, domínio e e-mail)
continuam em aberto em `PONTO-DE-SITUACAO-2026-12-14.md`.

---

## Técnicas de design a usar (decisão do dono, 28/12/2026)
O dono pediu para guardar estas oito técnicas e disse «vamos usar». Aplicam-se com as regras de `INSTRUCAO.md`.
«Pelta da foto» foi entendido como **paleta da foto** (confirmar).

| Técnica | O que é e para que serve | Onde usar na PRESTUS | Cuidados |
|---|---|---|---|
| **Grid de 12 colunas** | Divide a largura em 12 partes iguais. Alinha tudo e permite variar (6+6, 7+5, 4+4+4, 3×4) sem perder a ordem | Base de todas as páginas, dentro do `.container` de 1280 px | 12 colunas no computador, menos em tablet, 4 no telemóvel; ordem de leitura igual à do HTML |
| **Full bleed** | Imagem ou cor de margem a margem do ecrã. Dá impacto e separa momentos da página | Banners, faixa de cor da área, chamada final | Texto sempre dentro do banner e alinhado à grelha; fotos actuais têm no máximo 1200 px, são precisas maiores |
| **Tipografia display** | Letra grande e forte só para títulos. Cria hierarquia e personalidade | Título do banner, títulos de secção, números (6.ª, 750 M, 671) | Archivo (já no projecto, `--font-display`); texto corrido continua em Inter; testar palavras longas no telemóvel |
| **Paleta da foto** | Retirar da fotografia as cores do fundo, véu e detalhes. Faz foto e página parecerem uma só peça | Banner de cada área e cartões das áreas | Harmonizar com `--t-accent`, sem substituir a cor da área nem o azul-marinho e dourado; contraste mínimo 4,5:1 |
| **Backdrop blur** | Desfoca o que está por trás de um elemento. É a base do vidro e mantém o texto legível sobre a foto | Cabeçalho, menu, botões sobre foto, um cartão por banner, diálogo | Não usar em textos longos, tabelas ou dados legais; juntar `-webkit-`; poucas camadas; opaco com `prefers-reduced-transparency` |
| **Parallax** | Fundo e frente movem-se a velocidades diferentes ao descer a página. Dá profundidade | Foto dos banners, número grande da área | Movimento curto, só com `transform`; desligar com `prefers-reduced-motion` e reduzir no telemóvel |
| **Bento grid** | Blocos de tamanhos diferentes encaixados. Mostra muita informação e destaca o mais importante | Áreas na página inicial (Construção e Fiscalização maiores), Empresa, "Porquê a PRESTUS" | Assenta na grelha de 12; o tamanho segue a importância; uma coluna ou carrossel no telemóvel |
| **Stagger** | Elementos entram um a seguir ao outro, com pequeno atraso. Guia o olhar | Textos do banner, blocos do bento, lista das áreas no menu | 50 a 90 ms entre elementos; não atrasar a leitura; conteúdo visível sem JavaScript |

### Como se combinam
1. **Estrutura:** grid de 12 colunas, com full bleed nos banners e bento nas secções de destaque.
2. **Aspecto:** tipografia display, paleta da foto e backdrop blur.
3. **Movimento:** stagger na entrada e parallax ao descer a página.

### O que já existe
Tipografia display (Archivo), blur (`.lp-btn-glass`, `.lp-glass`, `.site-header.is-solid`) e stagger (`heroParent` /
`heroChild` e `Reveal`). Aperfeiçoar, não duplicar. O parallax pode usar `motion`, já instalado.

### Atenção ao mostrar ao dono
O Windows do dono tem as animações desligadas: não verá parallax nem stagger sem as ligar.

---

## React Bits (https://reactbits.dev): segunda biblioteca, pesquisada a 28/12/2026
Pesquisa feita no índice, no registo, na licença, no guia oficial e no código de 26 componentes. **Nada foi instalado
nem testado no site.** Um guia externo é só referência; as regras do dono em `INSTRUCAO.md` prevalecem.

### Factos
- 242 componentes gratuitos, cada um em 4 versões. A versão **JS + CSS** serve ao projecto: **não precisa de Tailwind**.
- Licença MIT + Commons Clause: uso comercial permitido como parte de um site; proibido vender ou redistribuir os
  componentes em si, mesmo adaptados. Guardar o aviso de licença junto do código copiado.
- Existe uma versão paga (React Bits Pro). Não é necessária.
- Instalação por componente: `npx shadcn@latest add https://reactbits.dev/r/<Nome>-JS-CSS`, ou copiar o código.
- Dependências variam: nenhuma, `motion`, `gsap`, `ogl`, `three`, `@hugeicons`. O projecto só tem `motion` (v14; os
  componentes declaram `^12.23.12`: testar).

### Escolhidos
| Componente | Dependências | Técnica | Onde usar |
|---|---|---|---|
| ScrollExpand | nenhuma | Full bleed | Foto que cresce até às margens (Empresa, áreas) |
| SpotlightCard | nenhuma | Bento | Luz suave nos blocos das áreas e em "Porquê a PRESTUS" |
| GradualBlur | nenhuma; sem código de movimento reduzido | Backdrop blur | Passagem do banner para a secção seguinte |
| PillNav | nenhuma | Stagger | Referência para o menu, a combinar com a cápsula de vidro |
| ScrollStack | nenhuma | Profundidade | "Como trabalhamos": os 4 passos empilham-se |
| CountUp | motion | Tipografia display | Só "750 M"; nunca em números de alvará, registo ou NIF |
| AccordionGallery | gsap | Full bleed + parallax | As 10 áreas na página Serviços |
| Carousel | @hugeicons | Navegação | As áreas no telemóvel |
| Stepper | @hugeicons | — | "Pedir proposta": área, local, prazo e abrir o WhatsApp |

### Só como referência
- **MagicBento** (61 KB de código, com cliques e brilhos): bento próprio em CSS Grid com SpotlightCard.
- **GlassSurface** (225 KB de código, WebGL): o vidro segue a Liquid Glass com código próprio.
- **SplitText, MaskedHeading, AnimatedContent, FadeContent** (gsap): o stagger já existe com `motion`.
- **StaggeredMenu** (gsap, sem código de movimento reduzido); **PinCluster** (conjunto de pinos, não é um mapa).
- **Topography** (57 KB, WebGL): se se quiser textura, usar curvas de nível em SVG estático.

### Rejeitados para esta marca
Cursores especiais, glitch, néon, píxeis, ASCII, partículas, bolas, relâmpagos, galáxias, fundos WebGL animados e
controlos de IA. Distraem, pesam e não transmitem confiança a um júri de concurso.

### Divisão entre as duas bibliotecas
- **Liquid Glass (código próprio):** cabeçalho, menu, botões sobre foto, um cartão por banner e diálogo.
- **React Bits (JS + CSS, adaptado):** entrada em full bleed, blocos, galeria, carrossel e passos.
- **`motion` (já instalado):** parallax e stagger. Evitar `gsap`, `ogl` e `three`; AccordionGallery refaz-se em CSS e
  `motion`, e os ícones `@hugeicons` trocam-se por SVG próprios.
- No máximo um efeito forte por ecrã, e cada um testado no build pré-renderizado, com movimento reduzido, teclado e telemóvel.

### Lacuna
Nenhuma das duas traz um mapa de Angola: fazer em SVG próprio.

---

## Open Design e Claude SEO (pesquisa de 28/12/2026)
Ferramentas para trabalhar com o Claude, não bibliotecas do site. Informação dos README oficiais e de pesquisa web;
**nada instalado nem testado**.

| | Open Design | Claude SEO |
|---|---|---|
| O que é | Protótipos, apresentações e imagens com IA | Extensão do Claude Code para auditar SEO |
| Repositório | https://github.com/nexu-io/open-design | https://github.com/AgriciDaniel/claude-seo |
| Licença | Apache 2.0; tem também planos pagos na nuvem | MIT |
| Instalação | Programa para Windows (Releases); `od mcp install claude` | `/plugin marketplace add AgriciDaniel/claude-seo`, `/plugin install claude-seo@agricidaniel-claude-seo`, `/seo setup` (ambiente Python e Chromium próprios) |
| Utilidade | Comparar 2 ou 3 versões de um ecrã | `/seo audit`, `technical`, `local`, `hreflang`, `images`, `schema`, `geo` |
| Decisão | Opcional, não faz falta agora | Sim, depois do desenho e antes de publicar |

### SEO: o que trava hoje
- O `canonical` da página inicial em produção, o `robots.txt` e o sitemap indicado usam `https://www.prestus.ao`, que
  **não respondeu** a 28/12. Em Novembro o domínio não existia; o registo não foi confirmado hoje (a consulta DNS falhou).
- Melhor saída: registar `prestus.ao`. Provisória: apontar o site para `prestus.vercel.app` até à compra. **Por decidir pelo dono.**
- Já existe uma auditoria: `AUDITORIA-SEO-ANIMACOES-2026-11-17.md` (parte dela já foi resolvida no redesign).

### Ordem aprovada
Desenho novo → domínio, em paralelo → auditoria com Claude SEO antes de publicar → Search Console e perfis Google.

---

## Taste Skill, Awesome Design e Image to Code (pesquisa de 28/12/2026)
«Teste Skill» foi entendido como Taste Skill. Nada foi instalado nem alterado.

| Ferramenta | O que é | Estado e decisão |
|---|---|---|
| Taste Skill 2.5.1 (MIT), https://github.com/Leonxlnx/taste-skill | Regras de design e verificação no navegador, contra o aspecto «feito por IA» | **Já instalada** (`design-taste-frontend`). Usar como revisor |
| Awesome Design (MIT), https://github.com/VoltAgent/awesome-design-md | Ficheiros `DESIGN.md` que descrevem o estilo de 134 sites | Não instalada. Aproveitar a estrutura para um `DESIGN.md` próprio |
| Image to Code, https://github.com/Leonxlnx/imagegen-skills | Cria e analisa uma imagem do ecrã e depois programa a página | Não instalada. Opcional. MIT segundo os catálogos; licença não confirmada na fonte |

### Onde a Taste Skill choca com a PRESTUS (vale o `INSTRUCAO.md`)
- Retira telefones reais, moradas completas e números fiscais: a PRESTUS tem de mostrar contactos, moradas e NIF.
- Proíbe carrosséis: foi escolhido um para as áreas no telemóvel.
- Usa fotos de catálogo licenciadas quando faltam reais: aqui preferem-se as fotos reais do dono.
- Tem um hook ao terminar (`gate.mjs`) que verifica as páginas feitas com ela.

### Ordem actualizada (substitui a «Ordem aprovada» acima)
1. Criar o `DESIGN.md` da PRESTUS. 2. Desenho novo: cabeçalho, banner da página inicial e Construção Civil, só local.
3. Domínio, em paralelo. 4. Auditoria com Claude SEO antes de publicar. 5. Search Console e perfis Google.

O que mais falta faz agora: **fotografias reais** e o **domínio**. Não juntar mais ferramentas sem necessidade.
