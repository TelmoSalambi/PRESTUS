/**
 * src/components/CopyButton.jsx
 * Copia um número ou contacto. Anuncia o resultado aos leitores de ecrã.
 */
import { useEffect, useRef, useState } from 'react';

export default function CopyButton({ value, what, labels }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return; // sem permissão do browser: o texto continua visível para copiar à mão
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      className={`cp${copied ? ' is-copied' : ''}`}
      aria-label={`${labels.copy}: ${what ?? value}`}
      onClick={copy}
    >
      <span aria-live="polite">{copied ? labels.copied : labels.copy}</span>
    </button>
  );
}
