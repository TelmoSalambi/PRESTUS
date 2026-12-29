/**
 * src/components/ProposalForm.jsx
 * Pedido de proposta em três passos: área, pedido e revisão. Não envia nem guarda dados:
 * no fim abre o WhatsApp ou o e-mail do visitante com a mensagem já escrita.
 * `serviceId` fixa a área (páginas de área), e o pedido começa logo no segundo passo.
 */
import { useEffect, useId, useRef, useState } from 'react';
import { buildMailtoUrl, buildWhatsAppUrl } from '../content/company.js';
import { getServiceLanding } from '../content/serviceLanding.js';
import { getServiceTheme } from '../content/serviceThemes.js';
import { SERVICES } from '../content/services.js';

const EMPTY = { need: '', place: '', deadline: '', entity: '' };

export default function ProposalForm({ copy, serviceId = null }) {
  const t = copy.proposalForm;
  const { lang } = copy;
  const id = useId();
  const first = serviceId ? 1 : 0;
  const [step, setStep] = useState(first);
  const [area, setArea] = useState(serviceId);
  const [data, setData] = useState(EMPTY);
  const [error, setError] = useState(false);
  const headingRef = useRef(null);
  const moved = useRef(false);

  // Ao mudar de passo, o foco vai para o título do passo (teclado e leitores de ecrã).
  useEffect(() => {
    if (moved.current) headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const goTo = (next) => {
    moved.current = true;
    setStep(next);
  };
  const set = (key) => (e) => {
    setData((prev) => ({ ...prev, [key]: e.target.value }));
    if (key === 'need') setError(false);
  };

  const service = SERVICES.find((item) => item.id === area);
  const title = service?.[lang].title;
  const hints = area ? (getServiceLanding(area, lang)?.requirements ?? []) : [];
  const rows = [
    [t.area, title],
    [t.need, data.need.trim()],
    [t.place, data.place.trim()],
    [t.deadline, data.deadline.trim()],
    [t.entity, data.entity.trim()],
  ].filter(([, value]) => value);
  const message = [t.greeting, '', ...rows.map(([k, v]) => `${k}: ${v}`)].join('\n');
  const steps = t.steps.slice(first);

  return (
    <div className="pf">
      <ol className="pf-steps">
        {steps.map((name, i) => {
          const index = i + first;
          return (
            <li
              key={name}
              className={index <= step ? 'is-done' : undefined}
              aria-current={index === step ? 'step' : undefined}
            >
              {name}
            </li>
          );
        })}
      </ol>

      <div key={step} className="pf-panel">
        <h3 ref={headingRef} tabIndex={-1}>
          {t.titles[step]}
        </h3>

        {step === 0 && (
          <ul className="pf-areas">
            {SERVICES.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  style={{ '--dot': getServiceTheme(item.id).accent }}
                  aria-pressed={area === item.id}
                  onClick={() => {
                    setArea(item.id);
                    goTo(1);
                  }}
                >
                  {item[lang].shortTitle}
                </button>
              </li>
            ))}
          </ul>
        )}

        {step === 1 && (
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              if (data.need.trim()) goTo(2);
              else {
                setError(true);
                e.currentTarget.elements.need.focus();
              }
            }}
          >
            <div className="pf-field">
              <label htmlFor={`${id}-need`}>{t.need}</label>
              <textarea
                id={`${id}-need`}
                name="need"
                rows={4}
                value={data.need}
                onChange={set('need')}
                aria-invalid={error}
                aria-describedby={`${id}-hint${error ? ` ${id}-error` : ''}`}
              />
              {error && (
                <p id={`${id}-error`} className="pf-error" role="alert">
                  {t.error}
                </p>
              )}
              <div id={`${id}-hint`} className="pf-hint">
                {t.hint}
                <ul>
                  {hints.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            {['place', 'deadline', 'entity'].map((key) => (
              <div key={key} className={`pf-field pf-${key}`}>
                <label htmlFor={`${id}-${key}`}>
                  {t[key]} <span>{t.optional}</span>
                </label>
                <input
                  id={`${id}-${key}`}
                  type="text"
                  autoComplete={key === 'entity' ? 'organization' : 'off'}
                  value={data[key]}
                  onChange={set(key)}
                />
              </div>
            ))}
            <div className="pf-nav">
              {first === 0 && (
                <button type="button" className="pf-back" onClick={() => goTo(0)}>
                  {t.back}
                </button>
              )}
              <button type="submit" className="x-btn pf-next">
                {t.next}
              </button>
            </div>
          </form>
        )}

        {step === 2 && (
          <>
            <dl className="pf-review">
              {rows.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="pf-nav">
              <button type="button" className="pf-back" onClick={() => goTo(1)}>
                {t.back}
              </button>
              <a
                className="x-btn x-btn-outline"
                href={buildMailtoUrl(copy.email.serviceSubject(title), message)}
              >
                {t.email}
              </a>
              <a
                className="x-btn pf-next pf-wa"
                href={buildWhatsAppUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.whatsapp}
              </a>
            </div>
            <p className="pf-note">{t.note}</p>
          </>
        )}
      </div>
    </div>
  );
}
