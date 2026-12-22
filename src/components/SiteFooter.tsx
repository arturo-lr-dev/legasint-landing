'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { legalEntity } from '@/data/legal';

const copy = {
  es: {
    navLabel: 'Información legal',
    links: [
      { href: '/aviso-legal', label: 'Aviso legal y condiciones de uso' },
      { href: '/terminos-del-servicio', label: 'Términos del servicio' },
      { href: '/politica-de-privacidad', label: 'Política de privacidad y cookies' },
    ],
  },
  en: {
    navLabel: 'Legal information',
    links: [
      { href: '/legal-notice', label: 'Legal notice and terms of use' },
      { href: '/terms-of-service', label: 'Terms of service' },
      { href: '/privacy-policy', label: 'Privacy and cookie policy' },
    ],
  },
};

export default function SiteFooter({ locale }: { locale: 'es' | 'en' }) {
  const pathname = usePathname();
  if (pathname === '/qr') return null;

  const t = copy[locale];

  return (
    <footer className="relative border-t border-white/10 bg-brand-canvas px-4 py-6 text-sm text-brand-body md:pr-28">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <p>© {legalEntity.name}</p>
        <nav aria-label={t.navLabel}>
          <ul className="flex flex-col gap-x-6 gap-y-2 sm:flex-row sm:flex-wrap">
            {t.links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-block rounded-sm py-1 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 focus-visible:ring-offset-brand-canvas"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
