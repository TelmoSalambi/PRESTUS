import { useOutletContext } from 'react-router';
import CtaBand from '../components/CtaBand.jsx';
import PageHero from '../components/PageHero.jsx';
import Picture from '../components/Picture.jsx';
import { COMPANY } from '../content/company.js';

export default function CompanyPage() {
  const { lang, copy } = useOutletContext();
  const page = copy.companyPage;

  return (
    <>
      <PageHero
        copy={copy}
        eyebrow={page.label}
        title={page.title}
        lead={page.intro}
        currentLabel={copy.nav.company}
      />

      <section className="section">
        <div className="container split-editorial">
          <div>
            <span className="eyebrow">{page.factsTitle}</span>
            <h2
              style={{ marginTop: '0.75rem', marginBottom: '1.5rem', fontSize: 'var(--text-2xl)' }}
            >
              {COMPANY.shortName}
            </h2>
            <dl className="facts-grid">
              {page.facts.map((fact) => (
                <div key={fact.label} className="fact-row">
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="editorial-frame">
            <Picture
              slug="quem-somos"
              alt={copy.home.companyPreview.imgAlt}
              sizes="(max-width: 960px) 100vw, 560px"
              priority
            />
          </div>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{page.valuesTitle}</span>
            <h2>{page.valuesTitle}</h2>
          </div>

          <div className="grid-3">
            {page.values.map((val) => (
              <article key={val.number} className="surface-card step-card">
                <p className="step-number">{val.number}</p>
                <h3>{val.title}</h3>
                <p style={{ marginTop: '0.75rem', color: 'var(--ink-700)' }}>{val.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">{copy.footer.officesTitle}</span>
            <h2>{page.presenceTitle}</h2>
            <p>{page.presenceSubtitle}</p>
          </div>

          <div className="grid-3">
            <article className="surface-card">
              <span className="code-tag">HUÍLA · SEDE</span>
              <h3 style={{ marginTop: '0.75rem' }}>{copy.contactPage.operationalLabel}</h3>
              <p style={{ marginTop: '0.5rem', color: 'var(--ink-700)' }}>
                {lang === 'en'
                  ? COMPANY.offices.lubango.operationalAddressEn
                  : COMPANY.offices.lubango.operationalAddressPt}
              </p>
            </article>
            <article className="surface-card">
              <span className="code-tag">HUÍLA · COMERCIAL</span>
              <h3 style={{ marginTop: '0.75rem' }}>{copy.contactPage.commercialLabel}</h3>
              <p style={{ marginTop: '0.5rem', color: 'var(--ink-700)' }}>
                {lang === 'en'
                  ? COMPANY.offices.lubango.commercialAddressEn
                  : COMPANY.offices.lubango.commercialAddressPt}
              </p>
            </article>
            <article className="surface-card">
              <span className="code-tag">LUANDA · SUCURSAL</span>
              <h3 style={{ marginTop: '0.75rem' }}>{copy.contactPage.branchTitle}</h3>
              <p style={{ marginTop: '0.5rem', color: 'var(--ink-700)' }}>
                {lang === 'en'
                  ? COMPANY.offices.luanda.addressEn
                  : COMPANY.offices.luanda.addressPt}
              </p>
            </article>
          </div>
        </div>
      </section>

      <CtaBand copy={copy} />
    </>
  );
}
