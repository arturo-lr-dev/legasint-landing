import { Metadata } from 'next';
import PpcLanding from '@/components/ppc/PpcLanding';
import { seoLandingCopy } from '@/i18n/seo-landing-copy';
import { FaqPageJsonLd } from '@/components/seo/JsonLd';

const copy = seoLandingCopy['desarrollo-saas'];
const url = 'https://legasint.com/desarrollo-saas';

export const metadata: Metadata = {
  // absolute: metaTitle ya incluye "| Legasint"; evita que el template del layout lo duplique
  title: { absolute: copy.metaTitle },
  description: copy.metaDescription,
  alternates: {
    canonical: url,
  },
  openGraph: {
    title: copy.metaTitle,
    description: copy.metaDescription,
    url,
    locale: 'es_ES',
  },
  twitter: {
    card: 'summary_large_image',
    title: copy.metaTitle,
    description: copy.metaDescription,
  },
};

export default function DesarrolloSaasPage() {
  return (
    <>
      {copy.faq && <FaqPageJsonLd items={copy.faq.items} />}
      <PpcLanding copy={copy} />
    </>
  );
}
