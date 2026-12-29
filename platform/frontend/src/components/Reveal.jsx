/**
 * src/components/Reveal.jsx
 * Revelação discreta ao entrar no ecrã. O HTML sai sempre visível do pré-render: só depois
 * de hidratar, e só para blocos que ainda estão abaixo do ecrã, é que se esconde e anima.
 * Sem JavaScript ou com prefers-reduced-motion nada fica escondido.
 */
import { useEffect, useRef } from 'react';
import { EASE_CSS, onceInView } from '../lib/onceInView.js';

/** `mask` destapa a imagem da esquerda para a direita, em vez de subir. */
export default function Reveal({
  as: Tag = 'div',
  delay = 0,
  y = 24,
  mask = false,
  duration = mask ? 1.1 : 0.7,
  children,
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    return onceInView(el, () => {
      const frames = mask
        ? [{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 -10% -10% 0)' }]
        : [
            { opacity: 0, transform: `translateY(${y}px)` },
            { opacity: 1, transform: 'none' },
          ];
      el.animate(frames, {
        duration: duration * 1000,
        delay: delay * 1000,
        easing: EASE_CSS,
        fill: 'backwards',
      });
    });
  }, [delay, y, mask, duration]);

  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  );
}
