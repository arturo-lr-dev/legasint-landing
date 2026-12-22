import { Metadata } from 'next';
import Link from 'next/link';
import { legalEntity } from '@/data/legal';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms governing the use of the applications, tools and online services of Legasint, S.L.',
  alternates: {
    canonical: 'https://legasint.com/terms-of-service',
    languages: {
      'es': 'https://legasint.com/terminos-del-servicio',
      'en': 'https://legasint.com/terms-of-service',
      'x-default': 'https://legasint.com/terminos-del-servicio',
    },
  },
  openGraph: {
    title: 'Terms of Service',
    description: 'Terms governing the use of the applications, tools and online services of Legasint, S.L.',
    url: 'https://legasint.com/terms-of-service',
    locale: 'en_US',
  },
};

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-blue-900 to-purple-900 pt-28 pb-16 px-4">
      <article className="max-w-3xl mx-auto bg-white/10 backdrop-blur-lg rounded-2xl p-8 md:p-10 border border-white/20 text-white">
        <h1 className="text-3xl md:text-4xl font-bold mb-6">Terms of Service</h1>

        <p className="text-blue-200 mb-6">
          These terms govern the use of the applications, tools, integrations and online services that Legasint makes available to you (the “Service”). By using the Service, you accept them. If you do not agree, do not use it.
        </p>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">1. Who provides the Service</h2>
          <p className="text-blue-100 leading-relaxed">
            The Service is provided by {legalEntity.name}, Spanish tax ID (NIF) {legalEntity.taxId}. Full company details are available in the{' '}
            <Link href="/legal-notice" className="underline underline-offset-2 hover:text-white">legal notice</Link>.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">2. Scope</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            These terms apply unless a specific service has its own terms or there is a signed contract with you. In that case, those terms or that contract prevail.
          </p>
          <p className="text-blue-100 leading-relaxed">
            Custom development projects are governed by their own proposal or contract.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">3. Access and accounts</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            You must have the legal capacity to accept these terms. If you act on behalf of a company, you represent that you can bind it.
          </p>
          <p className="text-blue-100 leading-relaxed">
            If the Service requires an account, provide accurate information, protect your credentials and let us know if you detect any unauthorised access.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">4. Permitted use</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            You may use the Service in accordance with the law and these terms. You may not:
          </p>
          <p className="text-blue-100 leading-relaxed">
            infringe the rights of others; publish unlawful, misleading or harmful content; send spam; introduce malicious software; bypass security measures or usage limits; or interfere with the operation of the Service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">5. Your content</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            You keep all rights to the text, images, videos and data you provide. You authorise us to host, process and transmit them only as needed to provide the Service to you.
          </p>
          <p className="text-blue-100 leading-relaxed">
            You are responsible for your content and for having the rights and permissions needed to use and publish it.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">6. Third-party platforms and services</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            The Service may connect to third-party platforms, such as social networks, if you authorise it. We will act on your account only within the permissions you grant, and you can revoke them at any time in the settings of that platform.
          </p>
          <p className="text-blue-100 leading-relaxed">
            Your use of each platform is also governed by its own terms and policies, which you must follow. Legasint does not control those platforms and is not responsible for their changes, outages or decisions about your account or content.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">7. Prices and payments</h2>
          <p className="text-blue-100 leading-relaxed">
            If a service is paid, we will tell you the price, taxes, payment method, renewal and cancellation terms before you purchase it.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">8. Intellectual property</h2>
          <p className="text-blue-100 leading-relaxed">
            The Service, its software, design and trademarks belong to Legasint or its licensors. We grant you a limited, non-exclusive, non-transferable and revocable permission to use it in accordance with these terms.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">9. Data protection</h2>
          <p className="text-blue-100 leading-relaxed">
            Our processing of your personal data is explained in the{' '}
            <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-white">privacy policy</Link>.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">10. Availability and changes to the Service</h2>
          <p className="text-blue-100 leading-relaxed">
            We work to keep the Service running properly, but we do not guarantee that it will always be available or free of errors. We may modify, suspend or withdraw it and, where possible, will give reasonable notice if the change significantly affects you.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">11. Suspension and termination</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            You may stop using the Service at any time. To request the closure of your account or the deletion of your data, write to {legalEntity.email}.
          </p>
          <p className="text-blue-100 leading-relaxed">
            We may suspend or terminate your access if you breach these terms, if the law requires it, or if it is necessary to protect the Service or other people.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">12. Liability</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            To the extent permitted by law, Legasint is not liable for indirect damages, loss of profit or losses arising from misuse of the Service, your content or third-party services.
          </p>
          <p className="text-blue-100 leading-relaxed">
            Nothing in these terms excludes or limits liability that cannot be excluded or limited by law, or your rights as a consumer.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">13. Changes to these terms</h2>
          <p className="text-blue-100 leading-relaxed">
            We may update these terms. We will publish the new version on this page and, if the changes are significant and we have your contact details, we will notify you before they apply.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl font-bold mb-3">14. Governing law and jurisdiction</h2>
          <p className="text-blue-100 leading-relaxed mb-3">
            These terms are governed by Spanish law. Disputes will be submitted to the courts of Madrid, without prejudice to the jurisdiction and rights that consumers are entitled to by law.
          </p>
          <p className="text-blue-100 leading-relaxed">
            This English version is a translation. If there is any discrepancy, the Spanish version prevails, unless the law provides otherwise.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-3">15. Contact</h2>
          <p className="text-blue-100 leading-relaxed">
            For any question about these terms, write to {legalEntity.email}.
          </p>
        </section>
      </article>
    </main>
  );
}
