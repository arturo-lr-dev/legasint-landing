import type { Metadata } from 'next';
import DiagnosticPageContent from '@/components/landing/DiagnosticPageContent';

const BASE_URL = 'https://legasint.com';

export const metadata: Metadata = {
  title: 'Free 30-minute assessment',
  description: 'Request a free 30-minute assessment to review a business process and identify improvements with custom software, integrations or automation.',
  alternates: {
    canonical: `${BASE_URL}/en/diagnostico`,
    languages: {
      en: `${BASE_URL}/en/diagnostico`,
      es: `${BASE_URL}/diagnostico`,
      'x-default': `${BASE_URL}/diagnostico`,
    },
  },
  openGraph: {
    title: 'Free 30-minute assessment | Legasint',
    description: 'We will review the process you want to improve and suggest the next steps, with no commitment.',
    url: `${BASE_URL}/en/diagnostico`,
    locale: 'en_US',
    alternateLocale: ['es_ES'],
  },
};

export default function DiagnosticPageEn() {
  return <DiagnosticPageContent locale="en" />;
}
