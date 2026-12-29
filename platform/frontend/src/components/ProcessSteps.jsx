/**
 * src/components/ProcessSteps.jsx
 * Os quatro passos de trabalho, ligados por uma linha que se desenha ao entrar no ecrã.
 */
import Reveal from './Reveal.jsx';

export default function ProcessSteps({ steps }) {
  return (
    <ol className="ps">
      <Reveal as="span" className="ps-line" aria-hidden="true" from="scaleX(0)" duration={1.3} />
      {steps.map((step, i) => (
        <Reveal as="li" key={step.step} className="ps-step" delay={0.12 + i * 0.1}>
          <span className="ps-dot">{step.step}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}
