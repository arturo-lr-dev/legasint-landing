'use client';

import Link from 'next/link';
import { GA_EVENTS, trackEvent, trackOutboundContact } from '@/lib/analytics';
import { homeCopy, type Locale } from '@/i18n/home-copy';
import HeroProcessVisual from './HeroProcessVisual';

export default function AnimatedLanding({ locale = 'es' }: { locale?: Locale }) {
  const t = homeCopy[locale].hero;
  const whatsappMessage = locale === 'es'
    ? 'Hola Arturo, me gustaría solicitar un diagnóstico gratuito de 30 minutos sobre un proceso de mi empresa.'
    : 'Hi Arturo, I would like to request a free 30-minute assessment about a process in my company.';
  const whatsappUrl = `https://wa.me/34649355701?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="dispatch-hero dispatch-hero--machine" aria-labelledby="hero-title">
      <div className="dispatch-machine-hero__copy">
        <h1 id="hero-title" className="dispatch-display">{t.h1}</h1>
        <p>{t.description}</p>
      </div>

      <div className="dispatch-machine-hero__actions">
        <div className="dispatch-actions">
          <Link
            href={locale === 'en' ? '/en/diagnostico' : '/diagnostico'}
            onClick={() => trackEvent(GA_EVENTS.CONTACT_CLICK, { event_category: 'lead', event_label: 'home_hero_diagnostic' })}
            className="dispatch-button"
          >
            {t.primaryCta}
          </Link>
          <a
            href="#casos"
            onClick={() => trackEvent('case_study_click', { event_category: 'navigation', event_label: 'home_hero_cases' })}
            className="dispatch-button dispatch-button--secondary"
          >
            {t.secondaryCta}
          </a>
        </div>
        <div className="dispatch-machine-hero__contact">
          <p className="dispatch-microcopy">{t.microcopy}</p>
          <a
            href={whatsappUrl}
            aria-label={t.whatsappAria}
            onClick={(event) => {
              event.preventDefault();
              trackOutboundContact(whatsappUrl, GA_EVENTS.WHATSAPP_CLICK, 'home_hero');
            }}
            className="dispatch-whatsapp"
          >
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.149-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347M12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
            </svg>
            {t.whatsappLabel}
          </a>
        </div>
      </div>
      <HeroProcessVisual visual={t.visual} locale={locale} />
    </section>
  );
}
