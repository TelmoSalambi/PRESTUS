/**
 * src/pages/ServicesPage.jsx
 * Lista das 10 áreas (índice com a cor de cada área) e reexporta a landing page de área.
 */
import { useOutletContext } from 'react-router';
import AreaIndex from '../components/AreaIndex.jsx';
import CtaBand from '../components/CtaBand.jsx';
import PageIntro from '../components/PageIntro.jsx';

export default function ServicesPage() {
  const { lang, copy } = useOutletContext();
  const page = copy.servicesPage;

  return (
    <>
      <PageIntro copy={copy} label={page.label} title={page.title} lead={page.subtitle} />
      <section className="x-section x-section-tight">
        <div className="container">
          <AreaIndex lang={lang} />
        </div>
      </section>
      <CtaBand copy={copy} />
    </>
  );
}

export { default as ServiceDetailView } from './ServiceLanding.jsx';
