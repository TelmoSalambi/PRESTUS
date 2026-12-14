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

export function getServiceTheme(id) {
  return SERVICE_THEMES[id] ?? SERVICE_THEMES.construcao;
}

/** Variáveis CSS do tema, para aplicar num elemento com style={...} */
export function themeVars(id) {
  const t = getServiceTheme(id);
  return {
    '--t-deep': t.deep,
    '--t-accent': t.accent,
    '--t-glow': t.glow,
    '--t-ink': t.ink,
  };
}
