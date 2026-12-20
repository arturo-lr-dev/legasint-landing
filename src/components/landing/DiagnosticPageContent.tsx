import ContactForm from '@/components/ContactForm';
import DiagnosticAside from '@/components/landing/DiagnosticAside';
import Reveal from '@/components/landing/Reveal';
import type { Locale } from '@/i18n/home-copy';

export default function DiagnosticPageContent({ locale }: { locale: Locale }) {
  return (
    <main id="main-content" className="dispatch-home dispatch-diagnostic-page">
      <section
        aria-label={locale === 'es' ? 'Diagnóstico gratuito' : 'Free assessment'}
        className="dispatch-diagnostic"
      >
        <Reveal className="dispatch-container dispatch-diagnostic__inner">
          <DiagnosticAside locale={locale} />
          <ContactForm
            locale={locale}
            variant="diagnostic"
            location={`diagnostic_${locale}_form`}
          />
        </Reveal>
      </section>
    </main>
  );
}
