/**
 * src/content/serviceThemes.js
 * Identidade de cor de cada área: cada landing page tem a sua própria paleta.
 *   deep   — fundo escuro do banner, do CTA e do menu ao fazer scroll
 *   accent — cor principal (botões, números, linhas)
 *   glow   — segunda cor dos gradientes e do brilho ambiente
 *   ink    — texto sobre o accent (contraste AA)
 * Os tons estão espalhados pelo círculo cromático para que nenhuma área repita a cor.
 */
export const SERVICE_THEMES = {
  construcao: { deep: '#2a0f06', accent: '#f97316', glow: '#ef4444', ink: '#1a0802' },
  fiscalizacao: { deep: '#1b1a12', accent: '#facc15', glow: '#f59e0b', ink: '#1b1a12' },
  logistica: { deep: '#121f07', accent: '#a3e635', glow: '#22c55e', ink: '#0d1705' },
  saude: { deep: '#03261f', accent: '#34d399', glow: '#14b8a6', ink: '#032019' },
  pesca: { deep: '#02202b', accent: '#22d3ee', glow: '#0ea5e9', ink: '#021a22' },
  limpeza: { deep: '#0f1440', accent: '#93a5ff', glow: '#6366f1', ink: '#0b0f30' },
  informatica: { deep: '#1a0a3a', accent: '#b794ff', glow: '#8b5cf6', ink: '#14072e' },
  diversos: { deep: '#2a0828', accent: '#f472d0', glow: '#d946ef', ink: '#22061f' },
  alimentacao: { deep: '#2e0812', accent: '#fb7185', glow: '#f43f5e', ink: '#24060e' },
  escritorio: { deep: '#221810', accent: '#e0b07a', glow: '#c2410c', ink: '#1c130b' },
};

/**
 * Páginas institucionais: cores que nenhuma área usa.
 *   home        — azul PRESTUS com o dourado da marca nos botões e detalhes
 *   services    — grafite, para que as 10 cores das áreas se destaquem na lista
 *   company     — azul-petróleo profundo
 *   procurement — vermelho de Estado (bandeira de Angola)
 *   contact     — preto quente e creme (papel timbrado)
 */
export const PAGE_THEMES = {
  home: { deep: '#0a1d4a', accent: '#dcba4c', glow: '#1d6fd1', ink: '#06122e' },
  services: { deep: '#15171c', accent: '#f4f4f2', glow: '#9aa0ab', ink: '#15171c' },
  company: { deep: '#0b2a33', accent: '#5fc4c9', glow: '#1f8a95', ink: '#06191e' },
  procurement: { deep: '#2b070b', accent: '#ef3b45', glow: '#b3141d', ink: '#fff' },
  contact: { deep: '#1c1a17', accent: '#f3e3c3', glow: '#a8957a', ink: '#1c1a17' },
  notFound: { deep: '#15171c', accent: '#f4f4f2', glow: '#9aa0ab', ink: '#15171c' },
};

/** Tema de uma rota: área (serviceId) ou página (key) */
export function getRouteTheme(key, serviceId) {
  if (serviceId && SERVICE_THEMES[serviceId]) return SERVICE_THEMES[serviceId];
  return PAGE_THEMES[key] ?? PAGE_THEMES.home;
}

export function getServiceTheme(id) {
  return SERVICE_THEMES[id] ?? SERVICE_THEMES.construcao;
}

/** Variáveis CSS de um tema (objeto) ou de uma área (id), para style={...} */
export function themeVars(idOrTheme) {
  const t = typeof idOrTheme === 'string' ? getServiceTheme(idOrTheme) : idOrTheme;
  return {
    '--t-deep': t.deep,
    '--t-accent': t.accent,
    '--t-glow': t.glow,
    '--t-ink': t.ink,
  };
}
