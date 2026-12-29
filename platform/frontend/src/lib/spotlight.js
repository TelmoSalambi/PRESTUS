/** Luz suave que segue o rato no cartão [data-spot] apontado (a cor vem do CSS). */
export function trackSpotlight(e) {
  const card = e.target.closest('[data-spot]');
  if (!card) return;
  const box = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - box.left}px`);
  card.style.setProperty('--my', `${e.clientY - box.top}px`);
}
