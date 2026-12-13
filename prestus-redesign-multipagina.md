# PRESTUS — Plano de Execução por Blocos (Redesign Multi-Página SSG)

> Branch: `redesign-multipagina` · Stack: React 19 + React Router 8 + Vite 8 + CSS Design Tokens (Navy & Gold) + Motion 14 + SSG (`prerender.mjs`).

## Blocos de Entrega

1. **Bloco 1 — Limpeza, Lint & Fonte Única de Dados (`src/content/`)**
   - Remover `.zip` obsoletos, `PROMPT MESTRE` antigo e `platform/backend` vazio.
   - Atualizar `eslint.config.js` (suporte Node para `scripts/` e React 19.3).
   - Criar `src/content/company.js`, `services.js`, `pt.js`, `en.js` com moradas oficiais unificadas e contacto WhatsApp + E-mail formal.
   - Verificação: `npm --prefix platform/frontend run lint` passa sem erros.

2. **Bloco 2 — Roteamento PT/EN, SEO & Pré-renderização Estática (SSG)**
   - Criar `src/routes.jsx`, `src/seo/meta.js` (title, description, canonical, hreflang, OG, JSON-LD) e `src/components/Picture.jsx`.
   - Configurar `src/entry-client.jsx`, `src/entry-server.jsx`, `scripts/prerender.mjs` (HTML por rota + `sitemap.xml` + `404.html`).
   - Atualizar `package.json`, `index.html`, `vercel.json` (raiz e frontend, sem catch-all rewrite).
   - Verificação: `npm run build` + `prerender` gera todas as rotas PT/EN com HTML completo.

3. **Bloco 3 — Design System Navy & Gold Editorial + Layout Base**
   - Definir tokens (`src/styles/tokens.css`, `base.css`, `layout.css`, `components.css`) com `Archivo`, `Inter` e `JetBrains Mono` self-hosted.
   - Implementar `Layout.jsx`, `Header.jsx` (navegação agrupada + toggle PT/EN por rota), `Footer.jsx`, `WhatsAppFloat.jsx`, `BackToTop.jsx` e `ScrollProgress.jsx`.
   - Verificação: navegação desktop/mobile, foco por teclado, contraste e `prefers-reduced-motion`.

4. **Bloco 4 — Homepage & Hero Tipográfico/Arquitetónico**
   - Construir `HomePage.jsx` com Hero Navy tipográfico (sem foto falsa), faixa de idoneidade jurídica, resumo institucional, eixos de atuação e CTAs WhatsApp + E-mail.
   - Verificação: `npm run build`, verificação visual e LCP sem `opacity: 0` no `<h1>`.

5. **Bloco 5 — Páginas de Serviços & Páginas Institucionais**
   - Implementar `ServicesPage.jsx`, `ServiceDetailPage.jsx` (10 serviços PT/EN com `<ViewTransition>` partilhado), `CompanyPage.jsx`, `MethodologyPage.jsx`, `ProcurementPage.jsx`, `CredentialsPage.jsx`, `FaqPage.jsx`, `ContactPage.jsx` e `NotFoundPage.jsx`.
   - Verificação: todas as 34+ rotas PT/EN pré-renderizadas, zero código morto legado.

6. **Bloco 6 — Auditoria Final & Preparação para Produção**
   - Remover ficheiros legados (`src/i18n/`, `src/locales/`, `src/hooks/useScrollReveal.js`, CSS antigo).
   - Correr `lint`, `format:check`, `build`, `python .agents/scripts/checklist.py .` e validação de links/SEO/acessibilidade.
