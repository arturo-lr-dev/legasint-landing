import type { Metadata } from 'next';
import AnimatedLanding from '@/components/landing/AnimatedLanding';
import ProblemsSection from '@/components/landing/ProblemsSection';
import SectorUseCasesSection from '@/components/landing/SectorUseCasesSection';
import FitSection from '@/components/landing/FitSection';
import ServicesSection from '@/components/landing/ServicesSection';
import PortfolioSection from '@/components/landing/PortfolioSection';
import ProcessSection from '@/components/landing/ProcessSection';
import SocialImpactSection from '@/components/landing/SocialSection';
import FaqSection from '@/components/landing/FaqSection';
import ConsoleEasterEgg from '@/components/landing/ConsoleEasterEgg';
import { SceneBand } from '@/components/landing/SceneBand';
import SceneStory from '@/components/landing/SceneStory';
import { ServiceJsonLd, FaqPageJsonLd } from '@/components/seo/JsonLd';
import { homeCopy } from '@/i18n/home-copy';

const BASE_URL = 'https://legasint.com';

export const metadata: Metadata = {
  title: { absolute: 'Software a medida para pymes | Legasint' },
  description: 'Software a medida, ERP, integraciones y automatización para eliminar trabajo manual en pymes. Solicita un diagnóstico gratuito de 30 minutos.',
  alternates: {
    canonical: BASE_URL,
    languages: {
      es: BASE_URL,
      en: `${BASE_URL}/en`,
      'x-default': BASE_URL,
    },
  },
  openGraph: {
    title: 'Software a medida para pymes | Legasint',
    description: 'Convertimos procesos manuales en herramientas adaptadas a tu empresa.',
    url: BASE_URL,
    locale: 'es_ES',
    alternateLocale: ['en_US'],
  },
};

export default function Home() {
  return (
    <>
      <ServiceJsonLd locale="es" />
      <FaqPageJsonLd items={homeCopy.es.faq.items} />
      <ConsoleEasterEgg />
      <main id="main-content" className="dispatch-home">
        <AnimatedLanding locale="es" />
        <ProblemsSection locale="es" />
        <SceneStory id="home-orden" locale="es" />
        <SectorUseCasesSection locale="es" />
        <PortfolioSection locale="es" />
        <ServicesSection locale="es" />
        <FitSection locale="es" />
        <SceneBand id="home-sprints" locale="es" />
        <ProcessSection locale="es" />
        <FaqSection locale="es" split />
        <SocialImpactSection locale="es" />
      </main>
    </>
  );
}
