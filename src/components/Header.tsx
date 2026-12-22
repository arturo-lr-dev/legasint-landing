'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import slugMap from '@/data/slug-map.json';
import { decodeTagParam, encodeTagSegment } from '@/lib/tags';
import { GA_EVENTS, trackEvent } from '@/lib/analytics';

const menuVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2, ease: 'easeOut' as const } },
  exit: { opacity: 0, transition: { duration: 0.15, ease: 'easeIn' as const } },
};

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!servicesOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!servicesRef.current?.contains(event.target as Node)) setServicesOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setServicesOpen(false);
      servicesRef.current?.querySelector<HTMLButtonElement>('button')?.focus();
    };
    const handleFocusIn = (event: FocusEvent) => {
      if (!servicesRef.current?.contains(event.target as Node)) setServicesOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('focusin', handleFocusIn);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('focusin', handleFocusIn);
    };
  }, [servicesOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = 'hidden';
    const focusFrame = requestAnimationFrame(() => {
      menuRef.current?.querySelector<HTMLElement>('a')?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;

      const menuLinks = Array.from(menuRef.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
      const focusableElements = [...menuLinks, ...(menuButton ? [menuButton] : [])];
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];
      const activeElement = document.activeElement;

      if (!focusableElements.includes(activeElement as HTMLElement)) {
        event.preventDefault();
        firstElement?.focus();
      } else if (event.shiftKey && activeElement === firstElement) {
        event.preventDefault();
        lastElement?.focus();
      } else if (!event.shiftKey && activeElement === lastElement) {
        event.preventDefault();
        firstElement?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      cancelAnimationFrame(focusFrame);
      window.removeEventListener('keydown', handleKeyDown);
      menuButton?.focus();
    };
  }, [menuOpen]);

  if (pathname === '/qr') return null;

  const isEnglish =
    pathname === '/en' ||
    !!pathname?.startsWith('/en/') ||
    pathname === '/contact' ||
    pathname === '/custom-erp' ||
    pathname === '/services' ||
    pathname === '/privacy-policy' ||
    pathname === '/legal-notice' ||
    pathname === '/terms-of-service' ||
    !!pathname?.startsWith('/blog/en');
  const isBlogPage = !!pathname?.startsWith('/blog');
  const isPpcPage = pathname === '/software-a-medida' || pathname === '/automatizacion-ia' || pathname === '/cto-as-a-service' || pathname === '/desarrollo-saas' || pathname === '/crm-a-medida' || pathname === '/desarrollo-mvp';
  const isHome = pathname === '/' || pathname === '/en' || pathname === '/diagnostico' || pathname === '/en/diagnostico' || pathname === '/servicios' || pathname === '/services' || pathname === '/erp-a-medida' || pathname === '/custom-erp' || isPpcPage || isBlogPage;

  const homeHref = isEnglish ? '/en' : '/';
  const servicesHref = isEnglish ? '/services' : '/servicios';
  const erpHref = isEnglish ? '/custom-erp' : '/erp-a-medida';
  const blogHref = isEnglish ? '/blog/en' : '/blog';

  const navLinks = [
    { href: homeHref, label: isEnglish ? 'Home' : 'Inicio', active: pathname === homeHref },
    { href: servicesHref, label: isEnglish ? 'Services' : 'Servicios', active: pathname === servicesHref || isPpcPage },
    { href: erpHref, label: isEnglish ? 'Custom ERP' : 'ERP a medida', active: pathname === erpHref },
    { href: blogHref, label: 'Blog', active: isBlogPage },
  ];

  // Submenú de servicios (solo ES: las landings de servicio no tienen versión EN).
  // Se renderiza siempre en el HTML para que los buscadores sigan los enlaces.
  const serviceMenuLinks = isEnglish
    ? []
    : [
        { href: '/servicios', label: 'Todos los servicios' },
        { href: '/software-a-medida', label: 'Software a medida' },
        { href: '/erp-a-medida', label: 'ERP a medida' },
        { href: '/crm-a-medida', label: 'CRM a medida' },
        { href: '/desarrollo-saas', label: 'Desarrollo SaaS' },
        { href: '/desarrollo-mvp', label: 'Desarrollo de MVP' },
        { href: '/automatizacion-ia', label: 'Automatización e IA' },
        { href: '/cto-as-a-service', label: 'CTO as a Service' },
      ];

  const diagnosticHref = isEnglish ? '/en/diagnostico' : '/diagnostico';
  const diagnosticLabel = isEnglish ? 'Free assessment' : 'Diagnóstico gratuito';
  const mobileDiagnosticLabel = isEnglish ? diagnosticLabel : 'Diagnóstico';

  const trackDiagnosticClick = (eventLabel: 'header_desktop' | 'header_mobile') => {
    trackEvent(GA_EVENTS.CONTACT_CLICK, {
      event_category: 'lead',
      event_label: eventLabel,
    });
  };

  const getAlternateUrl = (targetLocale: 'es' | 'en'): string => {
    const path = pathname || '/';

    if (path === '/' || path === '/en') return targetLocale === 'en' ? '/en' : '/';
    if (path === '/diagnostico' || path === '/en/diagnostico')
      return targetLocale === 'en' ? '/en/diagnostico' : '/diagnostico';
    if (path === '/servicios' || path === '/services')
      return targetLocale === 'en' ? '/services' : '/servicios';
    if (path === '/erp-a-medida' || path === '/custom-erp')
      return targetLocale === 'en' ? '/custom-erp' : '/erp-a-medida';
    if (path === '/contacto' || path === '/contact')
      return targetLocale === 'en' ? '/contact' : '/contacto';
    if (path === '/aviso-legal' || path === '/legal-notice')
      return targetLocale === 'en' ? '/legal-notice' : '/aviso-legal';
    if (path === '/terminos-del-servicio' || path === '/terms-of-service')
      return targetLocale === 'en' ? '/terms-of-service' : '/terminos-del-servicio';
    if (path === '/politica-de-privacidad' || path === '/privacy-policy')
      return targetLocale === 'en' ? '/privacy-policy' : '/politica-de-privacidad';
    if (path === '/blog' || path === '/blog/en')
      return targetLocale === 'en' ? '/blog/en' : '/blog';

    const blogPostMatch = path.match(/^\/blog\/(en\/)?([^/]+)$/);
    if (blogPostMatch) {
      const slug = blogPostMatch[2];
      const key = `${targetLocale === 'en' ? 'es' : 'en'}:${slug}` as keyof typeof slugMap.posts;
      const alternate = slugMap.posts[key];
      if (alternate) return targetLocale === 'en' ? `/blog/en/${alternate}` : `/blog/${alternate}`;
      return targetLocale === 'en' ? '/en' : '/';
    }

    const tagMatch = path.match(/^\/blog\/(en\/)?tag\/([^/]+)$/);
    if (tagMatch) {
      const tag = decodeTagParam(tagMatch[2]);
      const exists = targetLocale === 'en'
        ? (slugMap.tagsEn as string[]).includes(tag)
        : (slugMap.tagsEs as string[]).includes(tag);
      if (exists) {
        const encoded = encodeTagSegment(tag);
        // Antes faltaba "/tag/": generaba /blog/en/{tag} y Search Console acumulaba 404.
        return targetLocale === 'en' ? `/blog/en/tag/${encoded}` : `/blog/tag/${encoded}`;
      }
      return targetLocale === 'en' ? '/blog/en' : '/blog';
    }

    return targetLocale === 'en' ? '/en' : '/';
  };

  const esUrl = getAlternateUrl('es');
  const enUrl = getAlternateUrl('en');
  const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-brand-canvas';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${isHome ? 'dispatch-header' : ''} ${
        scrolled && !menuOpen
          ? 'border-b border-white/10 bg-brand-canvas/90 backdrop-blur-lg'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            key="mobile-menu"
            id="mobile-menu"
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={`${isHome ? 'dispatch-mobile-menu' : 'brand-page'} fixed inset-0 z-40 h-[100dvh] overflow-y-auto overscroll-contain md:hidden`}
          >
            <nav className="mx-auto flex min-h-full w-full max-w-sm flex-col justify-center px-6 py-24" aria-label={isEnglish ? 'Mobile navigation' : 'Navegación móvil'}>
              <ul className="divide-y divide-white/10 border-y border-white/10">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={link.active ? 'page' : undefined}
                      className={`block rounded-sm py-4 text-3xl font-semibold tracking-tight transition-colors ${focusRing} ${
                        link.active ? 'text-brand-blue' : 'text-brand-heading hover:text-brand-blue'
                      }`}
                    >
                      {link.label}
                    </Link>
                    {link.href === servicesHref && serviceMenuLinks.length > 0 && (
                      <ul className="-mt-1 grid grid-cols-2 gap-x-4 gap-y-1 pb-4" aria-label="Páginas de servicio">
                        {serviceMenuLinks.slice(1).map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={() => setMenuOpen(false)}
                              aria-current={pathname === item.href ? 'page' : undefined}
                              className={`block rounded-sm py-1.5 text-sm transition-colors ${focusRing} ${
                                pathname === item.href ? 'text-brand-blue' : 'text-brand-body hover:text-white'
                              }`}
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
              </ul>

              <Link
                href={diagnosticHref}
                onClick={() => {
                  trackDiagnosticClick('header_mobile');
                  setMenuOpen(false);
                }}
                className={`mt-8 inline-flex min-h-12 items-center justify-center rounded-xl brand-button-primary px-5 py-3 text-center text-sm font-semibold text-white transition-shadow ${focusRing}`}
              >
                {diagnosticLabel}
              </Link>

              <div className="mt-8" role="group" aria-label={isEnglish ? 'Language' : 'Idioma'}>
                <div className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/[0.04] p-1">
                  <Link
                    href={esUrl}
                    onClick={() => setMenuOpen(false)}
                    hrefLang="es"
                    aria-current={!isEnglish ? 'page' : undefined}
                    className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                      !isEnglish ? 'bg-white/15 text-white' : 'text-brand-body hover:text-white'
                    }`}
                  >
                    ES
                  </Link>
                  <Link
                    href={enUrl}
                    onClick={() => setMenuOpen(false)}
                    hrefLang="en"
                    aria-current={isEnglish ? 'page' : undefined}
                    className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                      isEnglish ? 'bg-white/15 text-white' : 'text-brand-body hover:text-white'
                    }`}
                  >
                    EN
                  </Link>
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-50 mx-auto max-w-6xl px-4">
        <nav className="flex h-14 items-center justify-between md:h-16" aria-label={isEnglish ? 'Main navigation' : 'Navegación principal'}>
          <Link
            href={homeHref}
            onClick={() => setMenuOpen(false)}
            className={`${isHome ? 'dispatch-logo' : ''} shrink-0 rounded-sm font-mono text-lg font-bold text-white transition-colors hover:text-brand-blue md:text-xl ${focusRing}`}
          >
            {isHome ? (
              <><Image src="/legasint-logo.png" alt="" width={36} height={34} className="dispatch-logo__mark" aria-hidden="true" />Legasint</>
            ) : (
              <><Image src="/legasint-logo.png" alt="" width={36} height={34} className="header-logo__mark" aria-hidden="true" /><span>{'<'}Legasint{'/>'}</span></>
            )}
          </Link>

          <div className="hidden items-center gap-4 md:flex lg:gap-6">
            {navLinks.map((link) =>
              link.href === servicesHref && serviceMenuLinks.length > 0 ? (
                <div key={link.href} ref={servicesRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setServicesOpen((open) => !open)}
                    aria-expanded={servicesOpen}
                    aria-controls="services-menu"
                    className={`inline-flex items-center gap-1 whitespace-nowrap rounded-sm text-sm font-medium transition-colors ${focusRing} ${
                      link.active || servicesOpen ? 'text-white' : 'text-brand-body hover:text-white'
                    }`}
                  >
                    {link.label}
                    <svg className={`h-3.5 w-3.5 transition-transform duration-150 motion-reduce:transition-none ${servicesOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                  <div
                    id="services-menu"
                    hidden={!servicesOpen}
                    className="absolute left-1/2 top-full z-50 mt-3 w-64 -translate-x-1/2 rounded-xl border border-white/10 bg-brand-canvas/95 p-2 shadow-2xl backdrop-blur-lg"
                  >
                    <ul>
                      {serviceMenuLinks.map((item, index) => (
                        <li key={item.href} className={index === 0 ? 'mb-1 border-b border-white/10 pb-1' : undefined}>
                          <Link
                            href={item.href}
                            onClick={() => setServicesOpen(false)}
                            aria-current={pathname === item.href ? 'page' : undefined}
                            className={`block rounded-lg px-3 py-2 text-sm transition-colors ${focusRing} ${
                              pathname === item.href ? 'bg-white/10 text-white' : 'text-brand-body hover:bg-white/[0.06] hover:text-white'
                            }`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={link.active ? 'page' : undefined}
                  className={`whitespace-nowrap rounded-sm text-sm font-medium transition-colors ${focusRing} ${
                    link.active ? 'text-white' : 'text-brand-body hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              ),
            )}

            <div className="ml-2 flex items-center gap-1 border-l border-white/20 pl-2 lg:ml-4 lg:gap-2 lg:pl-4" role="group" aria-label={isEnglish ? 'Language' : 'Idioma'}>
              <Link
                href={esUrl}
                hrefLang="es"
                aria-current={!isEnglish ? 'page' : undefined}
                className={`rounded px-2 py-1 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                  !isEnglish ? 'bg-white/15 text-white' : 'text-brand-body hover:text-white'
                }`}
              >
                ES
              </Link>
              <Link
                href={enUrl}
                hrefLang="en"
                aria-current={isEnglish ? 'page' : undefined}
                className={`rounded px-2 py-1 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                  isEnglish ? 'bg-white/15 text-white' : 'text-brand-body hover:text-white'
                }`}
              >
                EN
              </Link>
            </div>

            <Link
              href={diagnosticHref}
              onClick={() => trackDiagnosticClick('header_desktop')}
              className={`inline-flex items-center justify-center whitespace-nowrap rounded-xl brand-button-primary px-3 py-2 text-xs font-semibold text-white transition-shadow lg:px-4 lg:text-sm ${focusRing}`}
            >
              {diagnosticLabel}
            </Link>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <Link
              href={diagnosticHref}
              onClick={() => trackDiagnosticClick('header_mobile')}
              className={`${menuOpen ? 'hidden' : 'inline-flex'} items-center justify-center whitespace-nowrap rounded-xl brand-button-primary px-3 py-2 text-xs font-semibold leading-none text-white transition-shadow ${focusRing}`}
            >
              {mobileDiagnosticLabel}
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className={`relative -mr-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white ${focusRing}`}
              aria-label={menuOpen
                ? isEnglish ? 'Close menu' : 'Cerrar menú'
                : isEnglish ? 'Open menu' : 'Abrir menú'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span className={`absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-200 motion-reduce:transition-none ${menuOpen ? 'rotate-45' : '-translate-y-1'}`} />
              <span className={`absolute h-0.5 w-5 rounded-full bg-current transition-transform duration-200 motion-reduce:transition-none ${menuOpen ? '-rotate-45' : 'translate-y-1'}`} />
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
