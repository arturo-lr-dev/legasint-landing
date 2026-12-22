import { Metadata } from 'next';
import Link from 'next/link';
import { legalEntity } from '@/data/legal';

export const metadata: Metadata = {
  title: 'Legal Notice and Terms of Use',
  description: 'Company details of Legasint, S.L. and terms of use of the legasint.com website.',
  alternates: {
    canonical: 'https://legasint.com/legal-notice',
    languages: {
      'es': 'https://legasint.com/aviso-legal',
      'en': 'https://legasint.com/legal-notice',
      'x-default': 'https://legasint.com/aviso-legal',
    },
  },
  openGraph: {
    title: 'Legal Notice and Terms of Use',
    description: 'Company details of Legasint, S.L. and terms of use of the legasint.com website.',
    url: 'https://legasint.com/legal-notice',
    locale: 'en_US',
  },
};

export default function LegalNoticePage() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-blue-900 to-purple-900 pt-28 pb-16 px-4">
      <article className="max-w-3xl mx-auto bg-white/10 backdrop-blur-lg rounded-2xl p-8 md:p-10 border border-white/20 text-white">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">Legal Notice and Terms of Use</h1>

        <p className="text-blue-200 mb-6">
          This page identifies the owner of legasint.com, as required by article 10 of Spanish Law 34/2002 on information society services and electronic commerce (LSSI), and sets out the terms of use of the website.
        </p>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">1. Website owner</h2>
          <p className="text-blue-100 leading-relaxed">
            <strong>Owner:</strong> {legalEntity.name} (Sociedad Unipersonal, single-member limited company) <br />
            <strong>Tax ID (NIF):</strong> {legalEntity.taxId} <br />
            <strong>Registered office:</strong> {legalEntity.address}, Spain <br />
            <strong>Registration:</strong> Madrid Commercial Registry (Registro Mercantil), sheet {legalEntity.registrySheet} <br />
            <strong>Email:</strong> {legalEntity.email} <br />
            <strong>Phone:</strong> {legalEntity.phone} <br />
            <strong>Website:</strong> {legalEntity.website}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">2. Terms of use</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            These terms apply to anyone visiting this website. Access is free and requires no registration.
          </p>
          <p className="text-blue-100 leading-relaxed">
            You agree to use the site lawfully, not to damage or overload it, not to attempt to access restricted areas, and to provide accurate information in its forms.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">3. Engaging our services</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            This site presents the services of Legasint and lets you request information, but services cannot be purchased online. Submitting a form or requesting a free assessment does not commit you to hiring us.
          </p>
          <p className="text-blue-100 leading-relaxed">
            The scope, price, timelines, software ownership and warranties of each project are set out in the proposal or contract signed by the parties, which prevails over the general information on this website.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">4. Informational content</h2>
          <p className="text-blue-100 leading-relaxed">
            The content of this site and its blog is informational and may not be complete or up to date. It is not legal, tax or professional advice for any specific case.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">5. Intellectual property</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            The text, designs, code, logos and other elements of this site belong to Legasint or are used with the permission or licence of their owners. Third-party trademarks belong to their respective owners.
          </p>
          <p className="text-blue-100 leading-relaxed">
            You may link to and quote our content if you credit the source. Any other reproduction, distribution or adaptation requires prior permission, except where the law allows it.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">6. Liability and external links</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            We work to keep the site running properly, but we cannot guarantee that it will always be available or free of errors. We are not liable for damage arising from misuse of the site.
          </p>
          <p className="text-blue-100 leading-relaxed mb-3">
            Links to third-party websites are provided for reference. We do not control their content; if you find anything unlawful, let us know and we will review it.
          </p>
          <p className="text-blue-100 leading-relaxed">
            Nothing above excludes or limits liability that cannot be excluded or limited by law.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">7. Data protection and cookies</h2>
          <p className="text-blue-100 leading-relaxed">
            Our processing of personal data and use of cookies are explained in the{' '}
            <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-white">privacy policy</Link>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">8. Changes, governing law and jurisdiction</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            We may update this page to reflect legal changes or changes to the site. The version published at any given time applies.
          </p>
          <p className="text-blue-100 leading-relaxed mb-3">
            These terms are governed by Spanish law. Disputes will be submitted to the courts of Madrid, without prejudice to the jurisdiction and rights that consumers are entitled to by law.
          </p>
          <p className="text-blue-100 leading-relaxed">
            This English version is a translation. If there is any discrepancy, the Spanish version prevails.
          </p>
        </section>
      </article>
    </main>
  );
}
