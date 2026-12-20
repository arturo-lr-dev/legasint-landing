'use client';

import { useEffect, type CSSProperties } from 'react';
import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import FaqSection from '@/components/landing/FaqSection';
import ProcessSection from '@/components/landing/ProcessSection';
import Reveal from '@/components/landing/Reveal';
import ServiceHero from '@/components/landing/ServiceHero';
import { SceneBand } from '@/components/landing/SceneBand';
import type { SceneId } from '@/data/scenes';
import { StaggerGroup, StaggerItem } from '@/components/landing/motion';
import { homeCopy, type ServiceId } from '@/i18n/home-copy';
import { trackEvent, trackOutboundContact, GA_EVENTS } from '@/lib/analytics';
import type { PpcLandingCopy } from '@/i18n/ppc-copy';

const serviceIds: Record<PpcLandingCopy['key'], ServiceId> = {
  'software-a-medida': 'software',
  'automatizacion-ia': 'ia',
  'cto-as-a-service': 'consultoria',
  'desarrollo-saas': 'software',
  'crm-a-medida': 'software',
  'desarrollo-mvp': 'software',
};

const WHATSAPP_URL =
  'https://wa.me/34649355701?text=Hola%20Arturo%2C%20vi%20vuestra%20web%20y%20me%20gustar%C3%ADa%20hablar%20sobre%20un%20proyecto.%20%C2%BFCu%C3%A1ndo%20tienes%20un%20hueco%3F';

const sceneIds: Record<PpcLandingCopy['key'], SceneId> = {
  'software-a-medida': 'sam-encaje',
  'automatizacion-ia': 'ia-prisma',
  'cto-as-a-service': 'cto-mapa',
  'desarrollo-saas': 'sam-encaje',
  'crm-a-medida': 'erp-empresa',
  'desarrollo-mvp': 'sam-encaje',
};

const PPC_KEYS: PpcLandingCopy['key'][] = ['software-a-medida', 'automatizacion-ia', 'cto-as-a-service'];

export default function PpcLanding({ copy }: { copy: PpcLandingCopy }) {
  // Las landings orgánicas (seo-landing-copy) reutilizan este componente: su analítica
  // no debe mezclarse con la de las campañas de Google Ads.
  const channel = PPC_KEYS.includes(copy.key) ? 'ppc' : 'seo';

  useEffect(() => {
    trackEvent(`${channel}_landing_view`, {
      event_category: channel,
      event_label: copy.key,
    });
  }, [channel, copy.key]);

  const contactLabel = `${channel}_${copy.key}`;

  return (
    <main id="main-content" className={`dispatch-home ppc-page ppc-page--${copy.key}`}>
      <ServiceHero
        locale="es"
        title={copy.h1}
        description={copy.tagline}
        primaryCta={copy.ctaPrimary}
        secondaryCta="Ver proyectos reales"
        primaryHref="#formulario"
        secondaryHref="#proyectos"
        eventLabel={`${contactLabel}_hero`}
        variant="services"
        serviceId={serviceIds[copy.key]}
        serviceHrefBase="/servicios"
      />

      {copy.intro && (
        <section className="dispatch-section dispatch-ppc-intro" aria-labelledby="ppc-intro-title">
          <div className="dispatch-container">
            <Reveal>
              <h2 id="ppc-intro-title" className="dispatch-display">{copy.intro.title}</h2>
            </Reveal>
            <Reveal className="dispatch-ppc-intro__copy">
              {copy.intro.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </Reveal>
          </div>
        </section>
      )}

      <section className="dispatch-section dispatch-ppc-benefits" aria-labelledby="ppc-benefits-title">
        <div className="dispatch-container dispatch-ppc-benefits__layout">
          <Reveal className="dispatch-section-heading dispatch-ppc-benefits__heading">
            <h2 id="ppc-benefits-title" className="dispatch-display">{copy.benefitsTitle}</h2>
          </Reveal>
          {/* Tarjetas apiladas: cada una se fija (sticky) y la siguiente se superpone al bajar */}
          <ol className="dispatch-ppc-stack">
            {copy.benefits.map((benefit, index) => (
              <li key={benefit.title} style={{ '--i': index } as CSSProperties}>
                <article>
                  <span className="dispatch-ppc-stack__number">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <SceneBand id={sceneIds[copy.key]} locale="es" />

      {copy.offer && (
        <section className="dispatch-section dispatch-ppc-offer" aria-labelledby="ppc-offer-title">
          <div className="dispatch-container">
            <Reveal className="dispatch-section-heading">
              <h2 id="ppc-offer-title" className="dispatch-display">{copy.offer.title}</h2>
            </Reveal>
            <StaggerGroup as="div" className="dispatch-ppc-grid">
              {copy.offer.items.map((item) => (
                <StaggerItem as="article" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}

      <section id="proyectos" className="dispatch-section dispatch-service-proof dispatch-ppc-proof scroll-mt-24" aria-labelledby="ppc-proof-title">
        <div className="dispatch-container">
          <Reveal className="dispatch-section-heading dispatch-section-heading--dark">
            <h2 id="ppc-proof-title" className="dispatch-display">{copy.proofTitle}</h2>
            <p>{homeCopy.es.portfolio.subtitle}</p>
          </Reveal>
          <StaggerGroup as="div" className="dispatch-service-proof__grid">
            {homeCopy.es.portfolio.projects.map((project) => (
              <StaggerItem as="article" key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="dispatch-ppc-proof__tags" aria-label={`Tecnologías y ámbito de ${project.title}`}>
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </StaggerItem>
            ))}
          </StaggerGroup>
          <Link href="/#casos" className="dispatch-text-link">Explorar los proyectos en detalle</Link>
        </div>
      </section>

      <ProcessSection locale="es" />

      {copy.faq && (
        <FaqSection
          locale="es"
          content={{
            title: copy.faq.title,
            subtitle: 'Respuestas claras antes de tomar una decisión.',
            items: copy.faq.items,
          }}
          id="ppc-faq"
          split
        />
      )}

      {copy.related && (
        <section className="dispatch-section dispatch-ppc-related" aria-labelledby="ppc-related-title">
          <div className="dispatch-container">
            <Reveal className="dispatch-section-heading">
              <h2 id="ppc-related-title" className="dispatch-display">{copy.related.title}</h2>
            </Reveal>
            <StaggerGroup as="div" className="dispatch-ppc-grid">
              {copy.related.links.map((link) => (
                <StaggerItem as="article" key={link.href}>
                  <h3><Link href={link.href}>{link.label}</Link></h3>
                  <p>{link.description}</p>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </section>
      )}

      <section className="dispatch-final-cta" aria-labelledby="ppc-final-title">
        <div className="dispatch-container">
          <Reveal>
            <h2 id="ppc-final-title" className="dispatch-display">{copy.ctaFinal.title}</h2>
            <p>{copy.ctaFinal.subtitle}</p>
            <a
              href="#formulario"
              onClick={() => trackEvent(GA_EVENTS.CONTACT_CLICK, { event_label: `${contactLabel}_final` })}
              className="dispatch-button"
            >
              {copy.ctaPrimary}
            </a>
          </Reveal>
        </div>
      </section>

      <section id="formulario" className="dispatch-diagnostic scroll-mt-24" aria-label={copy.ctaPrimary}>
        <div className="dispatch-container dispatch-diagnostic__inner">
          <aside className="dispatch-diagnostic-aside" aria-labelledby="ppc-diagnostic-title">
            <h2 id="ppc-diagnostic-title">{homeCopy.es.diagnostic.title}</h2>
            <ul>
              {homeCopy.es.diagnostic.items.map((item) => (
                <li key={item}>
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m5 12 4 4L19 6" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
            <div className="dispatch-direct-contact">
              <p>¿Prefieres hablar directamente?</p>
              <a
                href={WHATSAPP_URL}
                onClick={(event) => {
                  event.preventDefault();
                  trackOutboundContact(WHATSAPP_URL, GA_EVENTS.WHATSAPP_CLICK, contactLabel);
                }}
              >
                WhatsApp
              </a>
              <a
                href="mailto:arturo@legasint.com"
                onClick={(event) => {
                  event.preventDefault();
                  trackOutboundContact('mailto:arturo@legasint.com', GA_EVENTS.EMAIL_CLICK, contactLabel);
                }}
              >
                arturo@legasint.com
              </a>
            </div>
          </aside>
          <ContactForm locale="es" variant="diagnostic" location={`${contactLabel}_form`} />
        </div>
      </section>
    </main>
  );
}
