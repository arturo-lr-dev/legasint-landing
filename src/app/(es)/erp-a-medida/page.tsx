import { Metadata } from 'next';
import ErpAMedidaContent from './ErpAMedidaContent';

export const metadata: Metadata = {
  title: 'Software ERP a medida para pymes: precio cerrado',
  description:
    'ERP a medida para pymes que gestionan pedidos, almacén o producción en Excel. Alcance y precio cerrado antes de empezar. Diagnóstico gratuito.',
  keywords: [
    'ERP a medida',
    'software ERP a medida',
    'software ERP personalizado',
    'desarrollo ERP',
    'ERP para pymes',
    'sistema de gestión empresarial',
    'ERP industrial',
    'software de gestión a medida',
  ],
  alternates: {
    canonical: 'https://legasint.com/erp-a-medida',
    languages: {
      'es': 'https://legasint.com/erp-a-medida',
      'en': 'https://legasint.com/custom-erp',
      'x-default': 'https://legasint.com/erp-a-medida',
    },
  },
  openGraph: {
    title: 'Software ERP a medida para pymes: precio cerrado',
    description:
      'ERP a medida para pymes que gestionan pedidos, almacén o producción en Excel. Alcance y precio cerrado antes de empezar. Diagnóstico gratuito.',
    url: 'https://legasint.com/erp-a-medida',
    locale: 'es_ES',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Software ERP a medida para pymes: precio cerrado',
    description:
      'ERP a medida para pymes que gestionan pedidos, almacén o producción en Excel. Alcance y precio cerrado antes de empezar. Diagnóstico gratuito.',
  },
};

export default function ErpAMedidaPage() {
  const faqItems = [
    {
      question: '¿Qué es un ERP a medida?',
      answer:
        'Es un software de gestión diseñado a partir del proceso de tu empresa, no un producto genérico que adaptas como puedes. Reúne ventas, compras, almacén, producción y finanzas con las pantallas, los campos y las reglas que usa tu equipo.',
    },
    {
      question: '¿Cuánto cuesta un ERP a medida?',
      answer:
        'Depende de los módulos, las integraciones y los datos que haya que migrar. No hay tarifa única porque cada proceso es distinto: después del diagnóstico gratuito de 30 minutos te damos una propuesta con alcance, plazos y precio cerrado antes de empezar.',
    },
    {
      question: '¿Cuánto tiempo tarda en estar listo?',
      answer:
        'Una primera versión que ya se puede usar suele estar lista en 3-4 meses. Un ERP completo con todos los módulos puede llevar 6-12 meses, pero trabajamos por sprints y entregamos módulos que funcionan desde el primer mes.',
    },
    {
      question: '¿Migráis datos de nuestro sistema actual?',
      answer:
        'Sí. Migramos datos desde Excel, Access, ERP antiguos (Sage, SAP Business One, Navision, Odoo...) o cualquier base de datos. Limpiamos, transformamos y validamos la información antes de la migración.',
    },
    {
      question: '¿Se integra con otras herramientas?',
      answer:
        'Sí. Integramos con ecommerce, TPV, bancos, agencias de transporte, SII, facturación electrónica, CRMs y cualquier API externa que uses.',
    },
    {
      question: '¿Quién mantiene el sistema después?',
      answer:
        'Ofrecemos mantenimiento evolutivo: soporte técnico, copias de seguridad, actualizaciones de seguridad y nuevas funcionalidades bajo demanda.',
    },
    {
      question: '¿Es mejor un ERP a medida o uno estándar como SAP u Odoo?',
      answer:
        'Si tus procesos son estándar y no necesitas personalización, un ERP SaaS puede ser más barato. Pero si tienes procesos únicos, necesitas integraciones complejas o quieres escalar sin depender de licencias, el ERP a medida suele ser más rentable a medio plazo.',
    },
    {
      question: '¿Puedo mejorar mi ERP actual en lugar de cambiarlo?',
      answer:
        'Muchas veces, sí. Si el problema es que tu ERP no comparte datos con el ecommerce, el CRM o las hojas de cálculo, puede bastar con integrarlos. En el diagnóstico gratuito de 30 minutos revisamos tu caso y te decimos qué opción tiene sentido.',
    },
  ];

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'ERP a medida',
    description:
      'Desarrollo de software ERP personalizado para empresas: ventas, compras, almacén, producción, RRHH y finanzas integrados.',
    provider: {
      '@type': 'Organization',
      '@id': 'https://legasint.com/#organization',
      name: 'Legasint',
    },
    areaServed: ['ES', 'EU'],
    serviceType: 'Custom software development',
    offers: {
      '@type': 'Offer',
      priceCurrency: 'EUR',
      availability: 'https://schema.org/InStock',
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ErpAMedidaContent />
    </>
  );
}
