'use client';

import { useState } from 'react';
import { homeCopy, type Locale, type ServiceId } from '@/i18n/home-copy';

type ServicesHeroVisualProps = {
  locale: Locale;
  activeServiceId?: ServiceId;
  hrefBase?: string;
};

export default function ServicesHeroVisual({ locale, activeServiceId, hrefBase = '' }: ServicesHeroVisualProps) {
  const services = homeCopy[locale].services.items;
  const initialIndex = Math.max(0, services.findIndex((service) => service.id === activeServiceId));
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const current = services[activeIndex];

  return (
    <div className="dispatch-catalog">
      <div className="dispatch-catalog__tabs" role="group" aria-label={homeCopy[locale].servicesPage.navigationTitle}>
        {services.map((service, index) => (
          <button
            key={service.id}
            type="button"
            aria-pressed={activeIndex === index}
            onClick={() => setActiveIndex(index)}
          >
            <span>{`0${index + 1}`}</span>
            {service.title}
          </button>
        ))}
      </div>
      <div className="dispatch-catalog__detail" key={current.id}>
        <h2>{current.title}</h2>
        <p>{current.description}</p>
        <ul>
          {current.features.map((feature) => (
            <li key={feature}>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m5 12 4 4L19 6" />
              </svg>
              {feature}
            </li>
          ))}
        </ul>
        <a href={`${hrefBase}#${current.id}`}>{current.cta}</a>
      </div>
    </div>
  );
}
