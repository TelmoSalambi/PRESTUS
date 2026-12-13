import { useOutletContext } from 'react-router';
import { COMPANY } from '../content/company.js';
import Picture from '../components/Picture.jsx';

export default function CompanyPage() {
  const { lang, copy } = useOutletContext();
  const page = copy.companyPage;

  return (
    <section>
      <p>{page.label}</p>
      <h1>{page.title}</h1>
      <p>{page.intro}</p>
      <Picture slug="quem-somos" alt={copy.home.companyPreview.imgAlt} priority />

      <h2>{page.factsTitle}</h2>
      <dl>
        {page.facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>

      <h2>{page.valuesTitle}</h2>
      <ul>
        {page.values.map((val) => (
          <li key={val.number}>
            <h3>
              {val.number} — {val.title}
            </h3>
            <p>{val.text}</p>
          </li>
        ))}
      </ul>

      <h2>{page.presenceTitle}</h2>
      <p>{page.presenceSubtitle}</p>
      <ul>
        <li>
          {lang === 'en'
            ? COMPANY.offices.lubango.operationalAddressEn
            : COMPANY.offices.lubango.operationalAddressPt}
        </li>
        <li>
          {lang === 'en'
            ? COMPANY.offices.lubango.commercialAddressEn
            : COMPANY.offices.lubango.commercialAddressPt}
        </li>
        <li>
          {lang === 'en' ? COMPANY.offices.luanda.addressEn : COMPANY.offices.luanda.addressPt}
        </li>
      </ul>
    </section>
  );
}
