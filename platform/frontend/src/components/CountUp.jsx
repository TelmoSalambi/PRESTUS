/**
 * src/components/CountUp.jsx
 * Conta de 0 até ao número ao entrar no ecrã ("750 M"). Só para quantidades: nunca para
 * números de alvará, registo ou NIF. O HTML pré-renderizado traz já o valor final.
 */
import { useEffect, useRef } from 'react';
import { onceInView } from '../lib/onceInView.js';

export default function CountUp({ value }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    const [, digits, suffix] = value.match(/^(\d+)(.*)$/);
    const target = Number(digits);
    let frame = 0;
    const stop = onceInView(el, () => {
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / 1500, 1);
        el.textContent = `${Math.round(target * (1 - (1 - t) ** 4))}${suffix}`;
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    return () => {
      cancelAnimationFrame(frame);
      stop?.();
      el.textContent = value;
    };
  }, [value]);

  return <span ref={ref}>{value}</span>;
}
