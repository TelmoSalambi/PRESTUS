/**
 * src/pages/CompanyPage.jsx
 * Empresa: quem somos, ficha, o que nos guia, como trabalhamos e onde estamos.
 * (A antiga página "Metodologia" passou a ser a secção "Como trabalhamos".)
 */
import { useOutletContext } from 'react-router';
import CtaBand from '../components/CtaBand.jsx';
import PageIntro from '../components/PageIntro.jsx';
import ProcessSteps from '../components/ProcessSteps.jsx';
import Reveal from '../components/Reveal.jsx';
import { COMPANY } from '../content/company.js';

export default function CompanyPage() {
  const { lang, copy } = useOutletContext();
  const page = copy.companyPage;
  const en = lang === 'en';

  const offices = [
    {
      city: copy.contactPage.hqTitle,
      label: copy.contactPage.operationalLabel,
      address: en
        ? COMPANY.offices.lubango.operationalAddressEn
        : COMPANY.offices.lubango.operationalAddressPt,
    },
    {
      city: copy.contactPage.hqTitle,
      label: copy.contactPage.commercialLabel,
      address: en
        ? COMPANY.offices.lubango.commercialAddressEn
        : COMPANY.offices.lubango.commercialAddressPt,
    },
    {
      city: 'Luanda',
      label: copy.contactPage.branchTitle,
      address: en ? COMPANY.offices.luanda.addressEn : COMPANY.offices.luanda.addressPt,
    },
  ];

  return (
    <>
      <PageIntro
        copy={copy}
        label={page.label}
        title={page.title}
        lead={page.intro}
        image="quem-somos"
        aside={
          <p className="pi-card pi-since">
            <strong>{copy.home.about.badge}</strong>
            {copy.home.trust[3].title}
          </p>
        }
      />

      {/* Quem somos + ficha */}
      <section className="x-section">
        <div className="container x-split">
          <Reveal>
            <p className="x-label">{page.storyTitle}</p>
            {page.story.map((paragraph, i) => (
              <p key={paragraph} className={i === 0 ? 'x-big' : 'x-body'}>
                {paragraph}
              </p>
            ))}
          </Reveal>
          <Reveal delay={0.1}>
            <p className="x-label">{page.factsTitle}</p>
            <dl className="x-sheet">
              {page.facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* O que nos guia */}
      <section className="x-section x-dark">
        <div className="container">
          <Reveal className="x-head">
            <h2 className="x-h2">{page.principlesTitle}</h2>
          </Reveal>
          <div className="x-cols">
            {page.principles.map((item, i) => (
              <Reveal key={item.title} className="x-col" delay={i * 0.1}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Como trabalhamos */}
      <section className="x-section">
        <div className="container">
          <Reveal className="x-head">
            <p className="x-label">{copy.process.label}</p>
            <h2 className="x-h2">{copy.process.title}</h2>
          </Reveal>
          <ProcessSteps steps={copy.process.steps} />
        </div>
      </section>

      {/* Onde estamos */}
      <section className="x-section x-soft">
        <div className="container">
          <Reveal className="x-head x-head-split">
            <h2 className="x-h2">{page.presenceTitle}</h2>
            <p className="x-lead">{page.presenceText}</p>
          </Reveal>
          <div className="x-cols">
            {offices.map((office, i) => (
              <Reveal key={office.label} className="x-office" delay={i * 0.08}>
                <p className="x-office-label">{office.label}</p>
                <p className="x-office-city">{office.city}</p>
                <p>{office.address}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand copy={copy} />
    </>
  );
}
