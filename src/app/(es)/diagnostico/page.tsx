import type { Metadata } from 'next';
import DiagnosticPageContent from '@/components/landing/DiagnosticPageContent';

const BASE_URL = 'https://legasint.com';

export const metadata: Metadata = {
  title: 'Diagnóstico gratuito de 30 minutos',
  description: 'Solicita un diagnóstico gratuito de 30 minutos para analizar un proceso de tu empresa e identificar mejoras con software, integraciones o automatización.',
  alternates: {
    canonical: `${BASE_URL}/diagnostico`,
    languages: {
      es: `${BASE_URL}/diagnostico`,
      en: `${BASE_URL}/en/diagnostico`,
      'x-default': `${BASE_URL}/diagnostico`,
    },
  },
  openGraph: {
    title: 'Diagnóstico gratuito de 30 minutos | Legasint',
    description: 'Analizamos el proceso que quieres mejorar y te proponemos los siguientes pasos, sin compromiso.',
    url: `${BASE_URL}/diagnostico`,
    locale: 'es_ES',
    alternateLocale: ['en_US'],
  },
};

export default function DiagnosticoPage() {
  return <DiagnosticPageContent locale="es" />;
}
