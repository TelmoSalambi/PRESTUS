# PRESTUS — Revisão completa e próximos passos (13/12/2026)

Ramo: `redesign-multipagina`. Estado: build, lint e format **verdes**; 37 páginas pré-renderizadas
(8 estáticas ×2 idiomas + 10 serviços ×2 + 404); sem links internos partidos.

## Próxima sessão (pedido do dono, 13/12)

**Criar uma página altamente profissional para cada área de atuação, ao estilo landing page.**
Hoje cada área usa `ServiceDetailView` (`src/pages/ServicesPage.jsx`): hero + imagem + lista + sidebar. É curto.
Ponto de partida sugerido (secção 5 do `PLANO-REDESIGN-2026-12-13.md`, adaptada a landing page):

1. Hero de impacto com foto da área, kicker `01 / 10`, título, lead, CTA WhatsApp com mensagem pré-preenchida
2. Faixa de prova: alvará/classe/valor máximo aplicável, SNCP
3. Enquadramento (texto + bloco de dados)
4. Âmbito / o que fazemos (lista com hairlines)
5. Como trabalhamos (4 passos, partilhados com `/metodologia`)
6. O que precisamos de si (3 requisitos)
7. FAQ da área (3–4 perguntas, todas no HTML) + JSON-LD
8. CTA final + navegação anterior/seguinte entre áreas

Conteúdo novo a escrever por área (PT e EN): lead, requisitos, FAQ, dados do alvará. Vive em `src/content/services.js`.

### Decisão pendente do dono (perguntar antes de começar)
O plano de hoje (`PLANO-REDESIGN-2026-12-13.md`) e o código divergem:

| | Plano 13/12 | Código actual |
|---|---|---|
| Visual | Stitch, **sem dourado** | Navy & Gold |
| Fontes | Manrope / Lato / Source Code Pro | Archivo / Inter / JetBrains Mono |
| Rotas | `/areas-de-atuacao/...`, `/en/areas/...` | `/servicos/...`, `/en/services/...` |
| Navegação | dropdown com as 10 áreas | links simples |
| Outras | página `/sectores` | não existe |

Escolher um antes de construir as landing pages.

## Problemas encontrados na revisão

### Críticos
- **Ramo só local** (nunca enviado para o GitHub): fazer `git push -u origin redesign-multipagina`. Em 13/12 o push ficou à espera de login e foi cancelado.
- Plano vs código divergentes (acima).
- **FAQ**: só a resposta aberta vai para o HTML (1 de 5); o JSON-LD declara as 5. Renderizar todas e usar `hidden` nas fechadas (`src/pages/FaqPage.jsx`).

### Importantes
- 404 sempre em PT, mesmo em `/en/...` (rota `*` com `lang: 'pt'` em `src/routes.jsx`).
- `npm audit`: 1 crítica + 4 altas (dev tooling: vite 8.3.0, cross-spawn, zod…) → `npm audit fix` (vite 8.4.2).
- Bundle JS 549 KB (173 KB gzip) num só ficheiro; dividir por página/idioma.
- `Header.jsx`: `end` em `services` tira o estado activo nas páginas de detalhe; Metodologia e FAQ só no menu móvel.
- `syncClientSeo` não actualiza JSON-LD e deixa hreflang antigo na 404 (navegação no cliente).
- Lenis + `window.scrollTo` no `RouteLayout` podem conflituar (confirmar no browser).

### Conteúdo (confirmar com o dono)
- Afirmações que têm de se manter verdadeiras: "AGT & INSS Regularizados", "Empresa de Pequena Dimensão Certificada", "24–48 h úteis", validade dos alvarás (fiscalização vence **Fev/2027**).
- Nome completo do gerente na homepage e NISS em 4 sítios: confirmar que é para publicar.
- E-mail `@gmail.com` apresentado como "e-mail corporativo" → criar `@prestus.ao`.
- Foto `logistica` com marca "ANGOLA CARGO"; fotos com ar de IA.
- "Pilares Institucionais" repetido (eyebrow + título) na Empresa; âmbito do alvará de fiscalização difere entre FAQ ("pontes") e Credenciais ("monumentos").

### Qualidade / limpeza
- Filtros de serviços sem `aria-pressed`; setas em texto `->`; muitos estilos inline.
- README desactualizado (React 18, i18next, `config.js`).
- Dois `vercel.json`; `converter_webp.py`, `Logo.png` na raiz; ramo `master`; `.agents/` (1,9 MB); `prestus-redesign-multipagina.md` duplica o plano.
- Zero testes (sugestão: smoke test que confirma 37 páginas com `<h1>` e `<title>`).

## O que está bem
HTML completo por rota com title/description/canonical/hreflang/sitemap; 404 com `noindex`; PT/EN com chaves
idênticas; imagens AVIF/WebP responsivas com LQIP; skip link, foco visível, `prefers-reduced-motion`;
headers de segurança; sem rewrite catch-all.

Nota: não foi possível ver o site no browser nesta sessão (extensão do Chrome desligada) — fazer verificação visual amanhã.

---

## Sessão de 14/12/2026 — feito

Decisão tomada sem o dono (sessão autónoma): **mantém-se o código actual** (Navy & Gold, `/servicos`).
As landing pages não dependem dessa escolha; se o dono preferir o plano Stitch, muda-se só tokens/rotas.

- **Landing page por área** (`ServiceDetailView` em `src/pages/ServicesPage.jsx`, estilos `.svc-*` em `pages.css`):
  hero com foto e kicker `Área 02 / 10`, faixa de prova (alvará/valor/validade/SNCP), enquadramento + âmbito,
  4 passos da metodologia, "o que precisamos de si", FAQ da área (`<details>`, todas as respostas no HTML),
  CTA final com WhatsApp pré-preenchido, navegação anterior/seguinte.
- Conteúdo novo em `src/content/serviceLanding.js` (PT/EN). **Só usa factos já publicados no site** —
  o dono deve rever os textos, sobretudo as respostas das FAQ e os "requisitos" por área.
- JSON-LD `FAQPage` em cada página de área (`src/seo/meta.js`, função `buildFaqSchema`).
- Corrigido: FAQ geral agora tem as 5 respostas no HTML (fechadas com `hidden`).
- Corrigido: rota `/en/*` desconhecida mostra a 404 em inglês na navegação no cliente.
  (O `404.html` estático servido pela Vercel continua em PT — falta gerar `/en/404`.)
- Corrigido: header em telemóvel transbordava (botão "Solicitar Proposta" não escondia por causa da ordem
  do CSS; o menu ficava fora do ecrã em todas as páginas).
- Corrigido: eyebrow da faixa CTA era azul-escuro sobre azul-escuro (invisível) em todas as páginas.
- Filtros de serviços com `aria-pressed`; setas `->` trocadas por `→` na lista de serviços.

Verificado no browser (desktop + 375 px, PT e EN). Build/lint/format verdes, 37 páginas.

### Mais tarde no mesmo dia (14/12)
- Ramo enviado para o GitHub (`origin/redesign-multipagina`) — a conta já estava autenticada.
- `npm audit fix`: 0 vulnerabilidades (vite 8.4.2).
- JS dividido em chunks (`react`, `motion`, `vendor`, app) em `vite.config.js`; sem aviso de tamanho.
- Menu: "Serviços" fica activo nas páginas de área.
- Empresa: eyebrow e título já não repetem "Pilares Institucionais".
- "E-mail corporativo" → "E-mail" (o endereço é @gmail.com).
- README reescrito para a arquitectura actual.

### Decisões tomadas (14/12, com autorização do dono para decidir)
- **Visual: fica Navy & Gold** e rotas `/servicos` / `/en/services`. O plano Stitch de 13/12 fica arquivado.
- **NISS retirado** de todas as páginas (Empresa, Credenciais, Contactos). O NIF fica, porque é o que a
  contratação pública pede. O nome do gerente fica (consta do registo comercial).
- **Alvará de fiscalização**: texto unificado para "edifícios e vias" (igual à ficha da área), sem
  "pontes" nem "monumentos", até haver a cópia do alvará para confirmar.
- **Foto de logística** recortada: sem a marca "ANGOLA CARGO" nem a matrícula.
- **Limpeza**: apagados `converter_webp.py`, `Logo.png` (raiz), `prestus-redesign-multipagina.md`, ramo local
  `master` (sem commits próprios). `.agents/` saiu do git e ficou no `.gitignore` (continua no disco).
- **Mantidos os dois `vercel.json`**: a pré-visualização da Vercel está protegida por login e não deu para
  confirmar qual deles a Vercel usa. Apagar o errado partiria o deploy.

### Ainda pendente (não se resolve com código)
- **Fotos geradas por IA**: 6 imagens têm a estrela ✦ de imagem gerada por IA no canto (construção,
  fiscalização, fornecimentos, informática, limpeza, pescas) e a de logística também. Não foi removida de
  propósito: as imagens não são de obras reais da PRESTUS. Substituir por fotos reais.
- **E-mail `@prestus.ao`**: o domínio ainda não resolve (NXDOMAIN). Registar o domínio e criar o e-mail.
- O PDF `PRESTUS_Portfolio_2026.pdf` pode conter o NISS: rever o PDF.
- Merge do PR #1 para `main` (produção) depois de ver a pré-visualização da Vercel.
