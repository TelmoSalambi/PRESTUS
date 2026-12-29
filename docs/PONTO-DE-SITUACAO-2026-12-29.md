# PRESTUS — Ponto de situação (29/12/2026)

Novo desenho publicado em prestus.vercel.app a 29/12/2026, com autorização do dono (ramo `pagina-inicial-secoes` junto ao `main`).
Regras do desenho: `DESIGN.md`. Plano de origem: `PONTO-DE-SITUACAO-2026-12-28.md`.

## Feito

- **Todas as páginas:** cabeçalho em cápsula de vidro, com lente que desliza no menu e lista das áreas em vidro;
  barra no fundo do telemóvel (Início, Serviços, Ligar, WhatsApp) em vez do botão que tapava texto; rodapé alinhado.
- **Conteúdo sempre visível:** o HTML pré-renderizado deixou de ter blocos com `opacity:0`.
- **Início:** azul-marinho e dourado; a cápsula já não tapa a cabeça de ninguém na foto; credenciais num cartão de
  vidro dentro do banner; áreas em carrossel no telemóvel.
- **10 áreas (modelo comum):** foto à vista e com as suas cores, cartão com a habilitação no banner, bento em
  «O que fazemos», número do alvará em fundo opaco.
- **Serviços:** fotografia em cada linha. **Empresa** e **Contratação pública:** banner com foto.
- **Contratação pública e Contactos:** botões para copiar. **Contactos:** mapa também para Luanda.
- **404:** atalhos para quatro áreas.

### Segunda parte do dia

- **Menu Serviços** abre sozinho ao passar o rato, com as 10 áreas e a foto da área apontada.
- **Mais movimento:** títulos palavra a palavra, passos que se empilham, áreas que se alargam, luz nos cartões,
  contagem em «750 M», foto da área seguinte a crescer. Regras em `DESIGN.md`.
- **Mapa de Angola** na página inicial e **pedido de proposta por passos** em Contactos e nas 10 áreas.
- **Logística:** o cartão dizia a mesma coisa duas vezes; «Sedes» passou a «Cobertura: Sul e Centro-Norte».
- Entre 861 e 1620 px o botão do WhatsApp mostra só o ícone, para não tapar conteúdo.

## Verificado

Lint e build sem erros; todas as páginas PT e EN em 1440 e 390 px, mais 1024 e 320 px na página inicial; sem
deslocamento horizontal; contraste medido sobre as fotografias nos textos dos banners, menus e etiquetas (4,5:1 ou mais).
Só no Chrome: **falta ver no Safari e no Firefox**, e num telemóvel real.

Responsividade: 30 páginas em 12 tamanhos (320 a 2560 px, incluindo telemóvel deitado), sem texto cortado nem
deslocamento horizontal.

## Escolhas a confirmar pelo dono

1. O modelo das áreas é um só, por isso a mudança pensada para Construção Civil ficou nas 10.
2. As fotos dos banners de Empresa e Contratação pública são as que já existiam no site (geradas por IA).
3. «As áreas mais procuradas» na 404 são as quatro primeiras da lista, não um dado medido.

4. **Saúde:** o site apresenta o CAE 46493 como licença para vender produtos farmacêuticos. O CAE é um código de
   actividade: confirmar que autorização existe mesmo e corrigir o texto se for preciso.
5. **Limpeza:** os textos alternam «desinfestação» e «desinfeção», que são serviços diferentes. Confirmar quais presta.

## Por fazer

- Do plano: juntar secções repetidas na página inicial. Da React Bits não foi copiado nenhum componente.
- Fotografias reais e maiores: as actuais têm no máximo 1200 px (logística 730 px).
- Alvará de fiscalização (99/FO/IRCOP/SC/2024) válido até **fev/2027**: tratar da renovação.
- **Semana de 04/01/2027:** comprar o domínio `prestus.ao` (a 29/12 ainda não estava comprado) e ligá-lo ao site na Vercel.
- **Depois do domínio:** criar o perfil da empresa na Google, com fotografias reais, e fazer a auditoria de SEO.
- `pages.css` e `layout.css` têm estilos antigos sem uso, a limpar numa sessão própria.
