# PLANO COMPLETO — Site Institucional PRESTUS

*Landing page única → site multi-página, design Stitch, 44 rotas PT/EN*

Estado: **plano fechado, pronto a executar (Fase 0)**

---

## 1. Decisões fechadas (não reabrir)

| # | Decisão | Valor |
|---|---|---|
| 1 | **Stack de estilos** | CSS puro + design tokens — **sem Tailwind** |
| 2 | **Direcção visual** | Stitch — arquitectónico/sóbrio; superfícies tonais, hairlines 1px, sem sombras pesadas, grelha rigorosa, muito espaço em branco |
| 3 | **Cores** | Só paleta Stitch: `--color-prestus-blue: #083D6D`, `--color-primary: #00274B`, superfícies `#FFFFFF / #F9F9FE / #F3F3F8`, texto `#1A1C1F / #42474F`, outline `#737780 / #C3C6D0`. **Dourado `#c9a227` CORTADO** |
| 4 | **Tipografia** | Manrope (títulos) + Lato (corpo) + Source Code Pro (códigos), **self-hosted via fontsource**; apagar `<link>` do Google Fonts |
| 5 | **Fotografia** | Manter fotos, tratamento editorial consistente; **foto actual da área no hero**, sem composição geométrica adicional |
| 6 | **Áreas canónicas** | **Os 10 do projecto** (não os 11 do Zip 1, não os 5 do Stitch) |
| 7 | **Navegação** | **Dropdown** no menu com as 10 áreas numeradas (`01`…`10`) |
| 8 | **Âmbito** | Só páginas públicas PT/EN — sem login, BD, admin, formulários. Contacto via WhatsApp |
| 9 | **Domínio** | **`https://www.prestus.ao/`** — decidido em `docs/AUDITORIA-SEO-ANIMACOES-2026-11-17.md:189`; `prestus.co.ao` do Zip 1 é legado e ignora-se; NXDOMAIN não é bloqueio (Fase 6 de SEO fica em espera) |
| 10 | **Animações** | **Conjunto curado** dentro do motion 120/240/160ms do Stitch — NÃO a lista completa de ~17 dos docs 03/12 |
| 11 | **Âmbito de páginas** | **Plano completo dos docs** — ~44 rotas |
| 12 | **Stack técnica** | React 19.3.1 + React Router 8.5.3 (data/declarative mode) + prerender estático manual |
| 13 | **Rotas** | **Reais** (`/en/...`), **nunca** `#/hash` |
| 14 | **i18n** | Sistema próprio (`src/content/pt.js\|en.js`), idioma pelo **caminho da rota**; sair de `react-i18next` |

---

## 2. Fontes — o que vem de onde

- **Stitch** (`stitch_plataforma_institucional_prestus.zip`) → design system completo: tokens de cor, type scale, spacing, radius, motion, regras Do/Don't, grelha 12 col / 1280px / margens 48–20px
- **Zip 1** (`prestus-institutional-platform-development.zip`) → arquitectura de rotas PT/EN com hreflang por rota, `content.ts` como fonte única, slugs SEO de áreas, padrão `hints` ("o que precisamos de si"), `GeometricArt`
- **Projecto actual** → conteúdo verdadeiro (alvará 6ª Classe nº 1637/CCOP/IRCOP/SC/2026, SNCP, 10 serviços PT/EN com copy escrita), pipeline de imagens AVIF/WebP+LQIP **já funcional**, WhatsApp como canal

---

## 3. Inventário de áreas — 10 canónicas

| # | Slug PT | Slug EN | Nome PT | Imagem |
|---|---|---|---|---|
| 01 | `construcao-civil` | `civil-construction-public-works` | Construção Civil e Obras Públicas | `construcao-civil` |
| 02 | `fiscalizacao-obras` | `works-inspection` | Fiscalização de Obras | `fiscalizacao-obras` |
| 03 | `saude-material-hospitalar` | `health-hospital-supplies` | Saúde e Material Hospitalar | `saude-material-hospitalar` |
| 04 | `limpeza-saneamento` | `cleaning-sanitation-hygiene` | Limpeza, Saneamento e Higienização | `limpeza-saneamento` |
| 05 | `informatica-redes` | `technology-it-networks` | Materiais e Redes Informáticas | `informatica-redes` |
| 06 | `mobiliario-escritorio` | `office-furniture-supplies` | Mobiliário e Consumíveis de Escritório | `mobiliario-escritorio` |
| 07 | `fornecimentos-diversos` | `goods-and-services-supply` | Fornecimento de Bens e Serviços Diversos | `fornecimentos-diversos` |
| 08 | `merenda-escolar` | `school-meals-catering` | Merenda e Alimentação Escolar | `merenda-escolar` |
| 09 | `logistica` | `logistics-planning` | Logística e Planificação | `logistica` |
| 10 | `pescas` | `fisheries-resource-management` | Gestão de Recursos Pesqueiros | `pescas` |

**Porque estes 10:** são os únicos com texto real PT/EN escrito, imagem própria e correspondência com o âmbito dos alvarás. Zip 1 (11, sem logística/pescas/escritório) e Stitch (5 agrupamentos) ficam como **referência de design, não de conteúdo**.

---

## 4. Mapa completo de rotas — 44 + 404

```
PT                                              EN
/                                               /en
/empresa                                        /en/company
/areas-de-atuacao                               /en/areas
/areas-de-atuacao/construcao-civil              /en/areas/civil-construction-public-works
/areas-de-atuacao/fiscalizacao-obras            /en/areas/works-inspection
/areas-de-atuacao/saude-material-hospitalar     /en/areas/health-hospital-supplies
/areas-de-atuacao/limpeza-saneamento            /en/areas/cleaning-sanitation-hygiene
/areas-de-atuacao/informatica-redes             /en/areas/technology-it-networks
/areas-de-atuacao/mobiliario-escritorio         /en/areas/office-furniture-supplies
/areas-de-atuacao/fornecimentos-diversos        /en/areas/goods-and-services-supply
/areas-de-atuacao/merenda-escolar               /en/areas/school-meals-catering
/areas-de-atuacao/logistica                     /en/areas/logistics-planning
/areas-de-atuacao/pescas                        /en/areas/fisheries-resource-management
/metodologia   /sectores   /contratacao-publica /en/methodology  /en/sectors  /en/public-procurement
/credenciais   /perguntas-frequentes  /contactos /en/credentials  /en/faq  /en/contact
404                                              /en/404
```

**Nav:** `Início · A Empresa · Áreas de Atuação ▾ · Metodologia · Contratação Pública · Credenciais · FAQ · Contactos`

Dropdown com as 10 áreas numeradas; repetido no footer em duas colunas.

---

## 5. Template de página de área (9 secções)

1. **Hero** — breadcrumb, kicker `01 / 10`, título display Manrope, lead, `<picture>` editorial AVIF/WebP+LQIP, CTA WhatsApp com mensagem pré-preenchida
2. **Enquadramento** — 2 colunas: texto + bloco de dados (alvará aplicável, classe, valor máximo)
3. **Âmbito da intervenção** — lista com hairlines 1px (deriva do `modal.html` actual)
4. **Como trabalhamos** — 4 passos numerados (partilhado com `/metodologia`)
5. **O que precisamos de si** — 3 requisitos (padrão `hints` do Zip 1)
6. **Credenciais aplicáveis** — alvará + SNCP
7. **FAQ da área** — 3–4 perguntas + JSON-LD `FAQPage`
8. **CTA final** + navegação **anterior / seguinte** entre áreas
9. **Shared-element** da imagem do cartão → hero via `<ViewTransition name>`

**Índice `/areas-de-atuacao`:** grelha dos 10 cartões (número, nome, descrição curta, imagem, link).

> Substitui o `ServiceModal` actual → resolve o **P0 "conteúdo escondido em modais"**.

---

## 6. Estrutura de ficheiros alvo

```
platform/frontend/src/
├── routes.jsx                 árvore PT + EN, handle:{key,lang}, * → 404
├── main.jsx                   createBrowserRouter + hydrateRoot
├── entry-server.jsx           createStaticHandler + StaticRouterProvider
├── layout/RootLayout.jsx      header/footer/whatsapp + <ViewTransition><Outlet/></ViewTransition>
├── content/
│   ├── areas.js               10 áreas: slug PT/EN, nº, ícone, imagem, copy, requisitos, FAQ
│   ├── company.js             NIF, alvarás (nº/classe/valor), SNCP, moradas, telefones — fonte única
│   ├── pt.js · en.js          textos de UI e páginas
│   └── images.json            ✅ já existe (1200×805, widths [480,800,1200], AVIF/WebP/LQIP)
├── seo/meta.js                head por rota (title, canonical, hreflang, OG, JSON-LD)
├── i18n/index.js              resolve idioma pela rota (substitui i18n/i18n.js)
├── pages/                     Home, Empresa, AreasIndex, Area, Metodologia, Sectores,
│                              PublicProcurement, Credentials, Faq, Contact, NotFound
│                              + en/ mirrors
└── styles/
    ├── variables.css          tokens Stitch (substituir actuais)
    └── … reset/global/components/sections/enhancements/responsive
platform/frontend/scripts/
├── prerender.mjs              gera dist/<path>/index.html, 404.html, sitemap.xml, robots.txt
└── images.mjs                 ✅ já existe
```

---

## 7. Fases e critérios de "verde"

| Fase | Trabalho | Verde quando |
|---|---|---|
| **0 — Estabilizar** | ① `git push -u origin redesign-multipagina` (ramo só local, risco de perda) ② repor `i18next`/`react-i18next`/`dompurify` temporariamente ③ religar imagens: `Hero.jsx:10`, `About.jsx:42`, `sections.css:1071-1100` → `/img/<slug>-800.webp` ④ religar logo: `index.html` (favicon, apple-touch, og:image, twitter:image, JSON-LD) → `/brand/logo.png` ⑤ `prettier --write` (2 ficheiros) + `globals.node` no eslint para `scripts/**` | `build` · `lint` · `format:check` |
| **1 — Design system** | Tokens Stitch em `variables.css`; fontes fontsource; hairlines em vez de sombras; grelha 12col/1280; **cortar `--color-accent*`** | site renderiza com paleta nova |
| **2 — Conteúdo + i18n** | `content/areas.js`, `company.js`, `pt.js`/`en.js`, `seo/meta.js`; sair de i18next/DOMPurify (fim do `dangerouslySetInnerHTML`); migrar 17 ficheiros com `useTranslation()` | build sem i18next |
| **3 — Routing + piloto** ⚠️ | `routes.jsx`, `RootLayout`, `entry-server.jsx`, `scripts/prerender.mjs`; **piloto só 3 rotas**: `/`, `/empresa`, `/areas-de-atuacao` | HTML real visível; rota inexistente → 404 real |
| **4 — Áreas ⭐** | Índice + 10 páginas com template de 9 secções | 11 rotas prerendered |
| **5 — Resto PT** | `/empresa` `/metodologia` `/sectores` `/contratacao-publica` `/credenciais` `/perguntas-frequentes` `/contactos` + 404 | PT completo |
| **6 — SEO/deploy** | Prerender as 44 rotas; `sitemap.xml` com hreflang cruzado; `404.html`; **remover rewrite catch-all** do `vercel.json`; corrigir cache (`/img/`, `/brand/`, apagar `/IMG/`); manter só o `vercel.json` da raiz | `curl` devolve HTML real |
| **7 — EN** | Espelho completo | 44 rotas |
| **8 — Animações** | `motion` + `LazyMotion` + `MotionConfig reducedMotion="user"` · `lenis` · preloader com contador · scroll reveal · page wipe · shared element · sticky/parallax leve · marquee · botão magnético | testado com reduced-motion **desligado** |
| **9 — Qualidade/limpeza** | Acessibilidade (skip link, foco, contraste, teclado, landmarks) · smoke test (todas as rotas geram HTML com título) · `npm audit fix` · apagar `converter_webp.py`, `platform/backend/` vazio, ramo `master`, um `vercel.json`, README reescrito, destino dos 2 zips e de `.agents/` (223 ficheiros, 1.3MB) | tudo verde |

---

## 8. Conteúdo por área — existe vs escrever

| Já existe (`ptServices.js` / `enServices.js`) | Escrever de raiz |
|---|---|
| `title`, `imgAlt`, `desc`, `cta` | Lead do hero |
| `modal.html` — corpo rico (licenciamento, capacidade técnica, lista de âmbito) → vira secção "Âmbito" | "O que precisamos de si" (3 requisitos) |
| Imagem + alt + LQIP | FAQ da área (3–4 perguntas) |
| | Bloco de dados do alvará (deriva do texto existente) |

Metodologia é **partilhada** entre áreas (vem de `/metodologia`), não se repete.

---

## 9. Riscos

1. **44 rotas** → build verde no fim de cada fase; piloto de prerender na Fase 3
2. **Prerender no Windows com caminhos acentuados** (`Programação`) → testar na Fase 3, não no fim
3. **`motion` v14 + React 19.3** → prova rápida antes da Fase 8
4. **Fotos geradas por IA** → mantidas agora; fotos reais de obras/equipa é o maior ganho seguinte
5. **Domínio NXDOMAIN** → `www.prestus.ao` no código desde já; Search Console fica em espera até compra

---

## 10. Bugs P0 conhecidos a resolver (auditoria 17/11 + estado actual)

- **Soft-404**: catch-all rewrite no `vercel.json` devolve 200 para qualquer rota
- **404 de imagens**: `/IMG/` removido mas referenciado em `sections.css:1071-1100`, `Hero.jsx:10`, `About.jsx:42`
- **404 de logo**: `public/Logo.png` movido para `assets-src/logo.png` mas em 6 sítios do `index.html`
- **SEO**: `<title>PRESTUS</title>` (regressão), Google Fonts CDN a duplicar fontsource
- **Regras de cache mortas**: `/IMG/` para pasta inexistente
- **17 ficheiros** a importar `i18next` removido → build falha
- **`npm audit`**: 2 altos em `vite 8.3.0`
- **0 testes** no projecto
