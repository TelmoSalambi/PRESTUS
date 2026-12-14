# PRESTUS — Website Institucional

> **PRESTUS — Comércio & Prestação de Serviços (SU), LDA**
> Construção Civil, Fiscalização de Obras, Saúde, Tecnologias, Logística, Merenda Escolar, Pescas e Fornecimentos.
> Contacto por **WhatsApp** e e-mail — sem formulários, sem servidor.

---

## Arquitetura

Site **estático pré-renderizado (SSG)**, multi-página, em português e inglês. Não precisa de backend.

- **React 19 + React Router 8 + Vite 8**. Cada rota é renderizada no build (`scripts/prerender.mjs`)
  e hidratada no browser.
- **37 páginas**: 8 páginas institucionais × 2 idiomas, 10 áreas de atuação × 2 idiomas, 404.
- Rotas: PT na raiz (`/servicos/construcao-civil`), EN em `/en/...` (`/en/services/civil-construction`).
- SEO por página: title, description, canonical, hreflang, Open Graph, JSON-LD (Organization,
  LocalBusiness, BreadcrumbList, Service, FAQPage) e `sitemap.xml` gerado no build.
- Imagens AVIF + WebP responsivas com placeholder LQIP (`npm run images`).
- Design tokens Navy & Gold em CSS puro (`src/styles/`).

### Onde está o conteúdo (`platform/frontend/src/content/`)

| Ficheiro | Conteúdo |
|---|---|
| `company.js` | Dados da empresa: contactos, moradas, alvarás, NIF, WhatsApp |
| `pt.js` / `en.js` | Textos de todas as páginas e rotas por idioma |
| `services.js` | As 10 áreas de atuação (título, âmbito, alvará, slugs PT/EN) |
| `serviceLanding.js` | Landing page de cada área: dados de prova, requisitos, FAQ |
| `images.json` | Manifesto gerado pelo pipeline de imagens |

---

## Como executar

Pré-requisitos: Node.js 22 ou superior.

```bash
npm install
npm --prefix platform/frontend install
npm run dev            # http://localhost:5173
```

## Build de produção

```bash
npm run build:frontend # gera platform/frontend/dist (HTML de todas as rotas + sitemap)
npm run preview
```

## Qualidade

```bash
npm --prefix platform/frontend run lint
npm --prefix platform/frontend run format:check
```

## Deploy (Vercel)

O `vercel.json` na raiz define o build, `cleanUrls`, cache e headers de segurança.
Cada push no `main` faz deploy em produção; os outros ramos geram deploys de pré-visualização.

---

Documentação do redesign e próximos passos: pasta `docs/`.
