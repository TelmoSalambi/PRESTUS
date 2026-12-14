# PRESTUS — Ponto de situação (14/12/2026, fim do dia)

Ramo `redesign-multipagina` (GitHub) · PR #1 aberto para `main`, **sem merge** (produção não mudou).
Último deploy de pré-visualização: https://prestus-rfskujs14-salambitelmo-1491s-projects.vercel.app
(protegido pela Vercel: abrir com a conta Vercel iniciada).

## Feito hoje
- Landing page por área (10 áreas, PT/EN). **O dono não gostou deste formato** ("tem que ter banner").
- Banner da página inicial com a foto da equipa (`assets-src/img/banner-equipa.jpg`), textos em HTML por cima.
  No telemóvel usa o banner vertical do dono sem texto (`banner-equipa-mobile.jpg`).
  **Regra do dono:** o texto fica sempre dentro do banner, nunca empilhado com a foto.
- Barra de topo (SNCP/NIF/moradas/contactos) retirada a pedido do dono.
- Menu fixo e transparente por cima do banner (sólido ao fazer scroll); "Serviços" abre lista das 10 áreas.
- NISS retirado do site; âmbito da fiscalização = "edifícios e vias"; foto de logística sem marca de terceiros.
- `npm audit` 0 vulnerabilidades; JS dividido em chunks; FAQ completa no HTML; correções de mobile.

## Referência recebida
`deliverables-2026-12-14.zip` (raiz do projeto): site estático de 13 páginas com banner em cada página,
12 áreas (inclui Agricultura e Consultoria/RH), páginas Projectos e Certificações. Analisado; problemas:
certidão tributária caducada (12/03/2026), NISS visível, fotos pequenas/de origem desconhecida, sem EN/SEO.

## Para decidir na próxima sessão
1. Páginas de área: refazer com **banner** (estilo do zip / do banner da equipa) — que foto em cada área?
2. Passar de 10 para 12 áreas e acrescentar Projectos e Certificações (conteúdo do zip)?
3. Fotos reais da empresa (as atuais são geradas por IA, com a marca ✦).
4. Certidão tributária renovada (a do zip venceu a 12/03/2026).
5. Domínio `prestus.ao` + e-mail profissional.
6. Quando aprovado: merge do PR #1 (põe o site novo em produção).

## Ficheiros soltos na raiz (não estão no git)
`deliverables-2026-12-14.zip`, `files.zip` (documentos Word, não são do site),
`stitch_plataforma_institucional_prestus.zip`, `PRESTUS banner sem texto e sem logotipo 1920x600.jpg`.

---

## Atualização — fim da sessão (14/12, noite)

Tudo gravado e enviado no ramo `redesign-multipagina` (último commit `582424d`).
**Ainda NÃO publicado**: o dono aprovou publicar em https://prestus.vercel.app, mas o
merge do PR #1 falhou por rede (GitHub instável) e a sessão foi interrompida.

### Feito nesta sessão
- Banner da equipa nítido (`Nitido.jpg`, 7680×2400) → `banner-equipa.jpg` 3840×1200 + versão telemóvel.
- Cada área com landing page própria: cor própria, banner com foto, animações (`ServiceLanding.jsx`,
  `serviceThemes.js`, `service-landing.css`). **O dono quer as fotos nos banners das áreas** — não tirar.
- Banner da página inicial no mesmo estilo das áreas (foto da equipa); texto ao centro do banner.
- Revisão completa: menu com 5 entradas (Início, Empresa, Serviços, Contratação pública, Contactos);
  Metodologia → Empresa, Credenciais → Contratação pública, FAQ → Contactos (redirecionamentos no
  `vercel.json` da raiz); textos PT/EN reescritos; páginas institucionais com cor própria (`site.css`).

### Próximo passo (amanhã)
1. Publicar: `gh pr merge 1 --merge` (ou merge de `redesign-multipagina` em `main` e push) →
   a Vercel publica em https://prestus.vercel.app. Confirmar no fim que o link mostra a versão nova.
2. Perguntar ao dono se quer banner com foto também em Empresa, Serviços, Contratação pública e
   Contactos (hoje abrem com bloco de cor sem foto) e que fotos usar.
