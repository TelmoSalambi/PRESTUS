/**
 * src/components/Reveal.jsx
 * Revelação discreta ao entrar no ecrã. O HTML sai sempre visível do pré-render: só depois
 * de hidratar, e só para blocos que ainda estão abaixo do ecrã, é que se esconde e anima.
 * Sem JavaScript ou com prefers-reduced-motion nada fica escondido.
 */
import { useEffect, useRef } from 'react';

const EASE_CSS = 'cubic-bezier(0.16, 1, 0.3, 1)';

/** `from` substitui o ponto de partida (ex.: 'scaleX(0)' para uma linha que se desenha). */
export default function Reveal({
  as: Tag = 'div',
  delay = 0,
  y = 24,
  from,
  duration = 0.7,
  children,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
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
        el.animate(
          [
            { opacity: 0, transform: from ?? `translateY(${y}px)` },
            { opacity: 1, transform: 'none' },
          ],
          { duration: duration * 1000, delay: delay * 1000, easing: EASE_CSS, fill: 'backwards' },
        );
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.reveal;
    };
  }, [delay, y, from, duration]);

  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  );
}
