# PRESTUS — Auditoria completa (SEO, imagens, performance, animações) e plano de execução

**Data:** 17/11/2026 · **Âmbito:** `platform/frontend` (React 18 + Vite 8, SPA estática na Vercel)
**Objetivo:** o site aparecer em tudo no Google (pesquisa, Maps, Imagens, partilhas sociais, pesquisa por IA) e ter animações profissionais com Motion (framer-motion).

Estado verificado nesta auditoria: `npm run build` ✅ (JS 290 KB / 93 KB gzip, CSS 41 KB / 8 KB gzip) · `eslint` ✅ sem erros.

---

## 0. Resumo executivo — os 6 bloqueadores

| # | Problema | Impacto |
|---|----------|---------|
| 1 | **O domínio `prestus.ao` não existe** (DNS devolve NXDOMAIN). Canonical, sitemap, robots, Open Graph e JSON-LD apontam todos para ele. | Google não consegue indexar um domínio que não resolve; se o site estiver num `*.vercel.app`, o canonical diz ao Google que a página "verdadeira" é outra, inexistente. **Nada de SEO funciona até isto estar resolvido.** |
| 2 | **O HTML entregue está vazio** (`<div id="root"></div>`). Todo o conteúdo só aparece depois de o JavaScript correr. | Google renderiza JS (com atraso), mas WhatsApp/Facebook/LinkedIn, a maior parte dos crawlers de IA (ChatGPT, Perplexity, Claude) e parte do Bing veem só o `<head>`. |
| 3 | **Só existe 1 URL indexável** e o conteúdo dos 10 serviços está em modais que **não existem no DOM até serem abertos** (`ServiceModal` devolve `null`). | O Google nunca vê os textos detalhados dos serviços. Com uma única página o site só pode posicionar-se para "PRESTUS" e pouco mais. |
| 4 | **hreflang EN quebrado**: `/?lang=en` tem canonical fixo para `/` (PT). | O Google trata a versão EN como duplicado da PT e ignora-a. |
| 5 | **Alteração por commitar** em `index.html` muda `<title>` e `og:title`/`twitter:title` para apenas `PRESTUS`. | Pré-visualizações no WhatsApp/Facebook e crawlers sem JS mostram só "PRESTUS". **Recomendo reverter.** |
| 6 | **"Não tem animações"** — o site tem animações (Ken Burns no hero, reveal ao scroll, marquee, botão WhatsApp), mas **o Windows deste PC tem "Efeitos de animação" desligados** (verificado: `ClientAreaAnimation=False`). O Chrome comunica isso ao site como `prefers-reduced-motion: reduce` e `reset.css` desliga todas as animações. | Os visitantes com animações ativas veem-nas; o dono do site não. Ver §5 para a decisão sobre isto com o Motion. |

---

## 1. Problemas encontrados (lista completa)

### P0 — Bloqueadores de indexação
1. **Domínio inexistente** — `index.html` (canonical, hreflang, og:url, og:image, JSON-LD), `public/sitemap.xml`, `public/robots.txt`.
2. **SPA sem pré-renderização** — `dist/index.html` não tem texto visível.
3. **Uma única URL + conteúdo de serviços oculto** — `src/components/ServiceModal.jsx:76` (`if (!isOpen) return null`).
4. **hreflang/canonical contraditórios** — `index.html:38-41`; `App.jsx` atualiza title/description mas não o canonical nem o `og:url`.
5. **Título reduzido a "PRESTUS"** — alteração local por commitar em `index.html`.
6. **Soft 404** — `vercel.json` reescreve tudo para `/index.html`; qualquer URL inventada devolve 200 com a homepage (o Google penaliza isto como conteúdo duplicado).

### P1 — Imagens e formatos
| Ficheiro | Real | Problema |
|---|---|---|
| `IMG/Banner 01.webp` (hero, LCP) | 1376×768, 90 KB | `Hero.jsx` declara `width=1920 height=1080` (errado). Sem `srcset` para mobile. Só é descoberta depois do JS → LCP atrasado. Falta `<link rel="preload">` no `<head>`. Ken Burns anima o próprio elemento LCP. |
| 10 imagens de serviços | 1200×805, 75–176 KB (**≈1,33 MB no total**) | Usadas como `background-image` em CSS (`sections.css:1071-1100`): **não indexáveis no Google Imagens, sem alt real, sem lazy-load** — as 10 descarregam todas no arranque. |
| `Gemini_Generated_Image_8jf59h8jf59h8jf5.webp`, `Gemini_Generated_Image_nubrncnubrncnubr.webp` | — | Nomes sem significado. Imagens geradas por IA prejudicam a credibilidade (E-E-A-T) de uma empresa que mostra alvarás e obras reais; o Google pode etiquetá-las como IA (metadados IPTC). |
| Todos os nomes de ficheiro | — | Espaços e acentos (`Construção Civil.webp`) → URLs `%C3%A7...`. Usar slugs: `construcao-civil.webp`. |
| `Logo.png` | 612×408, **129 KB** | Usado no header/rodapé sem `width`/`height` (provoca CLS). Usado como favicon (não é quadrado) e como `og:image`. |
| Favicon / ícones | — | Não existe `favicon.ico` (o browser pede-o e recebe o `index.html` por causa do rewrite), nem ícones 32/180/192/512, nem `site.webmanifest`. |
| Imagem de partilha (OG) | — | `og:image` = logo 612×408. O formato `summary_large_image` exige ~1200×630. Faltam `og:image:width/height/alt` e uma versão EN. |
| `PRESTUS_Portfolio_2026.pdf` | 2,1 MB | Verificar título/autor/idioma nas propriedades do PDF (o Google indexa PDFs) e comprimir. |

### P1 — Performance (Core Web Vitals)
- **Fontes:** 3 famílias / 14 pesos do Google Fonts (Inter, Poppins, JetBrains Mono), render-blocking. Self-host com `@fontsource-variable` e cortar para 2 famílias.
- **Mapa Google embutido** (`Contact.jsx`) — iframe pesado; trocar por fachada (imagem estática + botão "Abrir no Maps").
- **Bundle JS** 93 KB gzip para um site institucional — aceitável, mas o Motion acrescenta ~15–20 KB gzip; usar `LazyMotion` (ver §5).

### P1 — Dados estruturados (JSON-LD)
- `Corporation` sem `geo`, `openingHoursSpecification`, `image`, `sameAs` (redes sociais), nem `hasMap`. Usar `Organization` + um `LocalBusiness`/`GeneralContractor` por escritório (Lubango e Luanda).
- `FAQPage`: desde 2023 o Google só mostra rich results de FAQ para sites governamentais/saúde — manter (ajuda pesquisa por IA), mas sem esperar destaque na SERP. Só existe em PT.
- Faltam `Service` (um por serviço) e `BreadcrumbList` quando houver páginas.

### P1 — Presença fora do site (nada disto existe ainda)
- Google Search Console, Bing Webmaster Tools, **Perfil de Empresa no Google** (Maps / "pacote local"), Bing Places, Apple Business Connect.
- Páginas de LinkedIn/Facebook da empresa (para `sameAs` e confiança).
- Email profissional `@prestus.ao` (o Gmail reduz credibilidade em concursos e em E-E-A-T), com SPF/DKIM/DMARC.
- Analytics (nenhum instalado).

### P2 — Qualidade, acessibilidade, segurança
- Carrossel com autoplay a cada 3,2 s sem botão de pausa (WCAG 2.2.2); slides são `<div onClick>`.
- `<a type="button">` no modal (`ServiceModal.jsx`) — atributo inválido.
- Saltos de cabeçalho `h2 → h4` na secção Contacto.
- Dois `vercel.json` (raiz e `platform/frontend`) — risco de divergência; manter só o que corresponde ao Root Directory configurado na Vercel.
- Sem `Content-Security-Policy` nem `Strict-Transport-Security` explícitos.
- `meta keywords` e `geo.*` são ignorados pelo Google (inofensivos).
- `sitemap.xml` com `lastmod` parado em 28/09/2026 e uma só URL.
- Sistema `.reveal` esconde conteúdo com `opacity:0` até o JS correr — se o JS falhar, a página fica em branco.

---

## 2. Arquitetura-alvo para SEO

Manter React + Vite (sem migração de framework), acrescentando **rotas reais + pré-renderização estática no build**:

```
/                                 PT — homepage
/servicos/construcao-civil        PT — 1 página por serviço (10)
/servicos/fiscalizacao-de-obras
/servicos/saude-material-hospitalar
...
/en/                              EN — homepage
/en/services/civil-construction   EN — 10 páginas
...
/404                              página 404 real (status 404)
```

- **Router:** `react-router` com rotas acima. O modal de serviço passa a ser (ou a ligar para) a página do serviço; o conteúdo `modal.html` de `ptServices.js`/`enServices.js` passa a ser o corpo dessas páginas.
- **Pré-renderização:** build SSR do Vite + script `scripts/prerender.mjs` que gera um `index.html` completo por rota (padrão oficial "pre-rendering" do Vite). Cada página sai do build já com texto, `<title>`, description, canonical, hreflang, OG e JSON-LD próprios.
- **i18n:** idioma vem do caminho (`/en/...`), não de `?lang=` nem do localStorage (o localStorage pode continuar a sugerir, nunca a redirecionar).
- **Head por rota:** componente `<Seo>` (React 19 suporta `<title>`/`<meta>` nativos; em React 18 usar `react-helmet-async`). Recomendo atualizar para React 19 nesta fase.
- **Sitemap gerado no build** a partir da lista de rotas, com `lastmod` real e `xhtml:link` hreflang.
- **Vercel:** `cleanUrls`, remover o rewrite catch-all (as páginas existem como ficheiros), `404.html` servido com status 404.

> Alternativa maior: migrar para Next.js (App Router, SSG). Só compensa se houver planos de blog/notícias frequentes ou conteúdo dinâmico. Para um site institucional, a pré-renderização no Vite chega.

---

## 3. Plano de imagens

1. **Renomear** para slugs: `hero-prestus-angola.webp`, `construcao-civil.webp`, `fiscalizacao-obras.webp`, `saude-material-hospitalar.webp`, `limpeza.webp`, `informatica-redes.webp`, `material-escritorio.webp`, `fornecimentos-diversos.webp`, `merenda-escolar.webp`, `logistica.webp`, `pescas.webp`, `quem-somos.webp`.
2. **Script `scripts/images.mjs` com `sharp`** (substitui `converter_webp.py`): gera AVIF + WebP em 480/768/1200/1600 px a partir de originais em alta resolução guardados em `assets-src/` (fora do `public/`). Hero: pedir original ≥1920 px.
3. **`<picture>` com `srcset`/`sizes`**, `width`/`height` reais, `loading="lazy"` em tudo exceto o hero; hero com `fetchpriority="high"` e `<link rel="preload" as="image" imagesrcset=...>` no HTML pré-renderizado.
4. **Serviços:** trocar `background-image` por `<img>` com `alt` descritivo em PT/EN.
5. **Logo:** pedir o logótipo em SVG (ideal) ou gerar WebP 2× do tamanho exibido (~10–20 KB).
6. **Ícones:** `favicon.ico` (16/32/48), `icon.svg`, `apple-touch-icon.png` 180, `icon-192.png`, `icon-512.png`, `site.webmanifest`.
7. **OG:** `og-pt.jpg` e `og-en.jpg` 1200×630 (< 300 KB), com logo + slogan; opcionalmente uma por serviço.
8. **Substituir as 2 imagens Gemini** (e idealmente todas as genéricas) por **fotos reais** de obras, equipa e escritórios — é o maior ganho de credibilidade.

---

## 4. Checklist "aparecer em tudo"

**Pré-requisitos (dono da empresa):**
- [ ] Registar `prestus.ao` (através de um registador autorizado do domínio .ao) — ou decidir outro domínio e atualizar tudo.
- [ ] Ligar o domínio ao projeto Vercel (`www` principal + redirect 308 do apex).
- [ ] Criar email profissional `@prestus.ao` (Google Workspace ou Zoho) com SPF/DKIM/DMARC.
- [ ] Criar páginas LinkedIn e Facebook da empresa.
- [ ] Fotos reais (obras, equipa, sede Lubango, sucursal Luanda).

**Google:**
- [ ] Search Console — propriedade de domínio (registo TXT no DNS); submeter `sitemap.xml`; "Inspeção de URL" → pedir indexação da home e das páginas de serviço.
- [ ] Perfil de Empresa no Google para a **sede (Lubango)** e para a **sucursal (Luanda)** — categoria "Empreiteiro geral", horário, fotos, telefone, site; verificação. É isto que faz aparecer no Google Maps e no "pacote local".
- [ ] Testar: Rich Results Test, Schema Markup Validator, PageSpeed Insights (meta: LCP < 2,5 s, CLS < 0,1, INP < 200 ms).

**Outros motores e IA:**
- [ ] Bing Webmaster Tools (importar do Search Console) — alimenta também o Copilot e a pesquisa do ChatGPT.
- [ ] IndexNow (ping automático em cada deploy).
- [ ] Bing Places e Apple Business Connect.
- [ ] `robots.txt` já permite todos os bots (inclui GPTBot, ClaudeBot, PerplexityBot) — manter. Opcional: `llms.txt` com resumo da empresa.

**Consistência (NAP):** nome, morada e telefone **exatamente iguais** no site, JSON-LD, Perfil Google, LinkedIn, Facebook e diretórios angolanos.

**Medição:** Vercel Web Analytics + Speed Insights (sem cookies, não exige banner), ou GA4 (exige consentimento — Lei angolana 22/11 de Proteção de Dados).

---

## 5. Plano de animações com Motion (framer-motion)

**Pacote:** `motion` (é o framer-motion renomeado; mesma API — `import { m, LazyMotion, domAnimation, MotionConfig, AnimatePresence } from 'motion/react'`). Versão atual no npm: 14.14.0.

**Peso:** usar `LazyMotion` + `domAnimation` + componentes `m.*` (não `motion.*`) → ~15–20 KB gzip em vez de ~35 KB.

**Decisão sobre "reduced motion"** (porque o seu PC tem as animações do Windows desligadas):
- Recomendado: `<MotionConfig reducedMotion="user">` — quem desligou animações vê apenas fades suaves (opacidade), sem deslocações nem zoom. Boa prática de acessibilidade.
- Para ver as animações completas no seu PC: Definições do Windows → Acessibilidade → Efeitos visuais → **Efeitos de animação: Ativado**.

**Onde animar:**
| Componente | Animação |
|---|---|
| `Hero` | Entrada escalonada (kicker → título linha a linha → subtítulo → botões). **O `<h1>` e a imagem do hero não começam com `opacity:0`** (prejudicaria o LCP): só `y`/`clipPath`. Ken Burns passa para Motion com `useReducedMotion`. |
| Secções (`section-header`, About, Credentials, CTA, Contact) | `whileInView` com `viewport={{ once: true, amount: 0.2 }}`, fade + 24 px para cima. |
| Grelhas (valores, credenciais, trust bar, features) | `staggerChildren: 0.08` via `variants`. |
| `ServiceModal` | `AnimatePresence`: overlay fade + cartão scale 0.96→1 / saída inversa. |
| Menu mobile | `AnimatePresence` slide-in lateral + links escalonados. |
| `Faq` | Altura animada (`height: 'auto'`) na abertura/fecho. |
| `Header` | Encolher/sombra com `useScroll` + `useTransform`. |
| `ScrollProgress` | `useScroll` + `useSpring` (substitui o listener manual). |
| Carrossel de serviços | `drag="x"` com `dragConstraints` + `animate` (substitui ~100 linhas de drag manual), autoplay com botão de pausa. |
| `WhatsAppButton`, `BackToTop` | Entrada com spring; hover/tap `whileHover={{ scale: 1.05 }}`, `whileTap={{ scale: 0.95 }}`. |
| Botões e cartões | Micro-interações `whileHover` (elevação 2–4 px). |

**Limpeza obrigatória** (para não haver animação dupla): remover `useScrollReveal.js`, as classes `.reveal/.revealed/.delay-*` e `@keyframes` substituídos (`global.css`, `sections.css`, `enhancements.css`). Manter o `marqueeLoop` em CSS (é mais leve).

**Regras de SEO para animações:** conteúdo sempre presente no HTML pré-renderizado; nada essencial escondido atrás de `opacity:0` sem fallback (`@media (scripting: none)` já existe); só animar `transform`/`opacity` (sem CLS).

---

## 6. Ordem de execução

| Fase | Trabalho | Depende de |
|---|---|---|
| **0 — Já** | Reverter `<title>`/`og:title`; decidir domínio | — |
| **1 — Fundações SEO** | react-router + rotas PT/EN + páginas de serviço + pré-renderização + `<Seo>` por rota + sitemap gerado + 404 real + limpar `vercel.json` | Fase 0 |
| **2 — Imagens** | Script sharp, renomear, `<picture>`, OG 1200×630, favicons/manifest, logo otimizado | Originais em alta resolução |
| **3 — Performance** | Fontes self-hosted, fachada do mapa, preload do hero | Fase 2 |
| **4 — Animações** | Motion conforme §5 + remoção do sistema antigo | Fase 1 (estrutura de componentes estável) |
| **5 — JSON-LD** | Organization + LocalBusiness ×2 + Service ×10 + Breadcrumb + FAQ PT/EN | Fase 1 |
| **6 — Fora do site** | Search Console, Bing, Perfil de Empresa Google, redes sociais, email profissional, analytics | Domínio ativo |
| **7 — Verificação** | Lighthouse ≥ 95 em todas as categorias, Rich Results Test, teste de partilha no WhatsApp/LinkedIn, inspeção de URL no Search Console | Tudo |

**Dependências npm a adicionar:** `motion`, `react-router`, `sharp` (dev), `@fontsource-variable/inter`, `@fontsource-variable/poppins`, `@vercel/analytics`, `@vercel/speed-insights`; e `react-helmet-async` só se ficar em React 18.

---

## 7. Decisões (fechadas a 17/11/2026 — o dono delegou: "faz do jeito que vai tornar essa plataforma melhor")

1. **Domínio:** é mesmo `prestus.ao`; a compra vai ser feita mais tarde, em conjunto. Todas as referências a `https://www.prestus.ao/` no código mantêm-se. Até a compra estar feita, a Fase 6 (Search Console, Perfil de Empresa, email) fica em espera.
2. **Páginas por serviço: SIM.** Home + 10 páginas de serviço em PT (`/servicos/...`) e em EN (`/en/services/...`). O modal mantém-se como pré-visualização rápida, com um link "Ver mais" para a página do serviço.
3. **React 19: SIM.** Atualizar no início da Fase 1 e usar `<title>`/`<meta>` nativos por rota (dispensa `react-helmet-async`).
4. **Fotos reais:** ficam a cargo do dono e entram quando estiverem disponíveis. Até lá mantêm-se as imagens atuais, já otimizadas e renomeadas (Fase 2). As 2 imagens Gemini são as primeiras a substituir. O pipeline `sharp` fica preparado para receber os originais em `assets-src/`.
5. **Redes sociais e email:** criar páginas de LinkedIn e Facebook da empresa (tarefa do dono, na Fase 6). O `sameAs` do JSON-LD fica preparado num único ficheiro de configuração e é preenchido quando houver URLs. O email `@prestus.ao` só depois de comprar o domínio; até lá mantém-se `prestuslda1@gmail.com`.
6. **Analytics: Vercel Web Analytics + Speed Insights.** Sem cookies e sem banner de consentimento, e mede também os Core Web Vitals reais. Entra na Fase 3.

**Próximo passo quando o trabalho recomeçar:** Fase 0 (desfazer a alteração do título em `index.html`) e depois a Fase 1.
