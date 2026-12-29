/**
 * src/components/ProcessSteps.jsx
 * «Como trabalhamos»: o título fica preso à esquerda e os quatro cartões empilham-se uns
 * sobre os outros ao descer a página (position: sticky, sem JavaScript).
 */
import Title from './Title.jsx';

export default function ProcessSteps({ process }) {
  return (
    <div className="container st">
      <div className="st-head">
        <p className="x-label">{process.label}</p>
        <Title className="x-h2">{process.title}</Title>
      </div>
      <ol className="st-list">
        {process.steps.map((step, i) => (
          <li key={step.step} className="st-card" style={{ '--i': i }}>
            <span className="st-num" aria-hidden="true">
              {i + 1}
            </span>
            <div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
