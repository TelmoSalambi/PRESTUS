/**
 * src/components/Title.jsx
 * Título de secção cujas palavras sobem uma a uma ao entrar no ecrã.
 */
import { Fragment, useEffect, useRef } from 'react';
import { EASE_CSS, onceInView } from '../lib/onceInView.js';

export default function Title({ as: Tag = 'h2', children, ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    return onceInView(el, () => {
      el.querySelectorAll('.word').forEach((word, i) => {
        word.animate(
          [
            { opacity: 0, transform: 'translateY(0.7em) rotate(3deg)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 800, delay: i * 55, easing: EASE_CSS, fill: 'backwards' },
        );
      });
    });
  }, [children]);

  return (
    <Tag ref={ref} {...rest}>
      {children.split(' ').map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          {i > 0 && ' '}
          <span className="word">{word}</span>
        </Fragment>
      ))}
    </Tag>
  );
}
