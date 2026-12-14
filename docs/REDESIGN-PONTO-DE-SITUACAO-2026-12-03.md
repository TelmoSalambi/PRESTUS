# PRESTUS — Redesenho multi-página: ponto de situação (03/12/2026)

Ramo: `redesign-multipagina` (o `main` não foi tocado e continua a ser o que está publicado).
**Estado: obra em curso. O frontend deste ramo NÃO compila ainda.** Os componentes antigos ainda importam
`react-i18next`, que já foi removido; vão ser todos reescritos.

## Decisões do dono (03/12)
- Âmbito: **site multi-página primeiro**, sem login nem base de dados. Portal interno/clientes fica para uma fase 2.
- Visual: **navy & dourado premium**: hero escuro cinematográfico, tipografia grande, secções alternadas escuro/claro.
- Todas as animações da lista pedida (parallax, scroll reveal, sticky, horizontal scroll, scrollytelling, botão magnético,
  tilt 3D, spotlight, ripple, morphing, typewriter, scramble, tipografia cinética, marquee, skeleton, page wipe,
  shared element, preloader com contador).
- Mantêm-se as decisões de 17/11 (ver `AUDITORIA-SEO-ANIMACOES-2026-11-17.md`): domínio `prestus.ao`, React 19,
  páginas por serviço, Vercel Analytics.

## Feito
- Dependências: React 19.3, React Router 8.5 (modo de dados), `motion` 14, `lenis`, fontes self-hosted
  (Inter, Archivo com eixo de largura, JetBrains Mono), `@vercel/analytics`, `@vercel/speed-insights`, `sharp` (dev).
  Removidos `i18next`, `react-i18next`, `dompurify`.
- Imagens: originais movidos para `platform/frontend/assets-src/` com nomes-slug. `scripts/images.mjs` gera
  AVIF + WebP responsivos em `public/img/`, logótipo azul/branco e símbolo em `public/brand/`, favicons, manifest icons
  e imagens de partilha `public/og/og-pt.jpg` / `og-en.jpg`; escreve `src/content/images.json` (dimensões + blur).

## Problemas encontrados nas imagens (para o dono)
- `Banner 01` (hero antigo) tem **marca d'água e logótipo de outra empresa** (`www.solucoeshightech.com`).
  Retirado do site; guardado como `assets-src/img/_banner-antigo-NAO-USAR-marca-dagua.webp`.
- `logistica.webp`: o camião tem a marca **"ANGOLA CARGO / LOGÍSTICA TOTAL"**. Substituir assim que possível.
- Quase todas as fotos parecem geradas por IA. Fotos reais de obras, equipa e escritórios continuam a ser o maior ganho.

## Arquitetura a implementar (próximo passo)
- `src/content/`: `company.js` (factos: NIF, alvarás, moradas, telefones; fonte única), `services.js`
  (10 serviços estruturados PT/EN, sem HTML), `pt.js` / `en.js` (textos de interface e páginas).
- `src/routes.jsx`: rotas PT em `/` e EN em `/en/`, com `handle: { key, lang }`; idioma vem do caminho.
- Páginas (PT / EN):
  `/` · `/empresa` · `/servicos` · `/servicos/<slug>` ×10 · `/metodologia` (supervisão estruturada) · `/sectores` ·
  `/contratacao-publica` · `/credenciais` · `/perguntas-frequentes` · `/contactos` · 404
  → `/en`, `/en/company`, `/en/services/...`, `/en/methodology`, `/en/sectors`, `/en/public-procurement`,
  `/en/credentials`, `/en/faq`, `/en/contact`.
- Pré-renderização: `vite build` (cliente) + `vite build --ssr src/entry-server.jsx` + `scripts/prerender.mjs`
  (`createStaticHandler` / `StaticRouterProvider`, guia em `node_modules/react-router/docs/start/data/custom.md`);
  cliente com `createBrowserRouter(routes, { hydrationData })` + `hydrateRoot`. Head (title, description, canonical,
  hreflang, OG, JSON-LD) gerado por `src/seo/meta.js` para servidor e cliente. Sitemap gerado no build.
- Transições: `<ViewTransition>` do React 19.3 à volta do `<Outlet>` (page wipe com classes CSS) e
  `<ViewTransition name>` partilhado entre a imagem do cartão de serviço e o hero da página do serviço.
  Guia: `node_modules/react-router/docs/how-to/view-transitions.md`.
- Motion: `LazyMotion` + `domAnimation`, `MotionConfig reducedMotion="user"`; Lenis desligado com reduced motion.
- `vercel.json` (raiz e frontend): remover o rewrite catch-all; 404 real.
- Atenção: o Windows do PC do dono tem os efeitos de animação desligados, por isso o site mostra só fades nesse PC.

## Alteração local herdada
`platform/frontend/index.html` tinha o `<title>`/`og:title` reduzido a "PRESTUS" (alteração anterior, não feita nesta
sessão). Foi incluída tal como estava; o `index.html` vai ser reescrito de qualquer forma.
