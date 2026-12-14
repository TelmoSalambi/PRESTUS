/**
 * src/components/Reveal.jsx
 * Revelação discreta ao entrar no ecrã. Com prefers-reduced-motion o MotionConfig
 * (RouteLayout) desliga o movimento e o conteúdo aparece logo.
 */
import { m } from 'motion/react';

export const EASE = [0.16, 1, 0.3, 1];

export default function Reveal({ as = 'div', delay = 0, y = 24, className, children, ...rest }) {
  const Tag = m[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
