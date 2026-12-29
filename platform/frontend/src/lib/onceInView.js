/**
 * Chama `play` quando o elemento entra no ecrã. Devolve a função de limpeza, ou undefined se
 * não houver nada a animar (já visível, movimento reduzido, browser antigo): fica como está.
 */
export function onceInView(el, play) {
  if (!el || !('IntersectionObserver' in window)) return undefined;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
  const box = el.getBoundingClientRect();
  // Já no ecrã, ou fora dele para o lado (carrossel): fica visível.
  if (box.top < window.innerHeight * 0.9 || box.left >= window.innerWidth) return undefined;

  el.dataset.reveal = 'wait';
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      delete el.dataset.reveal;
      play();
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  observer.observe(el);
  return () => {
    observer.disconnect();
    delete el.dataset.reveal;
  };
}

export const EASE_CSS = 'cubic-bezier(0.16, 1, 0.3, 1)';
