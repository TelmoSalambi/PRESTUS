/**
 * src/components/HeroMedia.jsx
 * Fotografia do banner com parallax curto: a foto desce mais devagar do que a página.
 * Só usa transform e fica parada com prefers-reduced-motion.
 */
import { m, useReducedMotion, useScroll, useTransform } from 'motion/react';

export default function HeroMedia({ children, ...rest }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 900], [0, reduce ? 0 : 90]);

  return (
    <m.div className="lp-hero-media" style={{ y }} {...rest}>
      {children}
    </m.div>
  );
}
