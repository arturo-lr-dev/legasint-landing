import { Metadata } from 'next';
import PpcLanding from '@/components/ppc/PpcLanding';
import { ppcCopy } from '@/i18n/ppc-copy';
import { FaqPageJsonLd } from '@/components/seo/JsonLd';

// Contenido SEO de la página encima del copy común de la landing
const copy = {
  ...ppcCopy['cto-as-a-service'],
  metaTitle: 'CTO externo (CTO as a Service) para pymes | Legasint',
  metaDescription:
    'CTO externo para pymes: decisiones técnicas con criterio de negocio, auditoría y modernización de sistemas sin contratar un directivo a tiempo completo.',
  tagline:
    'Un CTO externo para tu empresa: estrategia, arquitectura y liderazgo técnico, sin el coste de un directivo a tiempo completo.',
  ctaPrimary: 'Pide tu diagnóstico gratuito de 30 minutos',
  benefits: [
    {
      title: 'Decisiones tecnológicas con criterio de negocio',
      description: 'Qué construir, qué comprar y qué no hacer. Cada decisión técnica evaluada por su impacto en tu cuenta de resultados.',
    },
    {
      title: 'Tu equipo deja de apagar fuegos',
      description: 'Ordenamos prioridades, procesos y arquitectura para que el equipo entregue en lugar de reaccionar.',
    },
    {
      title: 'Flexibilidad real',
      description: 'Por horas, por proyecto o mensual. Escala la dedicación según el momento de tu empresa.',
    },
    {
      title: 'Auditoría técnica incluida',
      description: 'Evaluamos tu stack, tu código y tus proveedores actuales. Sabrás dónde estás y qué te conviene.',
    },
  ],
  ctaFinal: {
    title: '¿Hablamos de tu situación?',
    subtitle: 'En el diagnóstico gratuito de 30 minutos analizamos tu caso y te decimos con franqueza si un CTO externo te conviene.',
  },
  intro: {
    title: 'Qué es un CTO externo y cuándo lo necesita tu empresa',
    paragraphs: [
      'Un CTO (director de tecnología) decide qué tecnología usa la empresa, cómo se construye y en qué orden se invierte. Un CTO externo, o CTO as a Service, hace ese trabajo con dedicación parcial: por horas, por proyecto o mensual.',
      'Suele hacer falta cuando las decisiones técnicas se toman sin un criterio claro: proveedores que no se entienden entre sí, un sistema antiguo que nadie se atreve a tocar, un desarrollo que se retrasa o normativa nueva (AI Act, RGPD, NIS2, DORA) que afecta a tus herramientas.',
      'Si tu empresa ya tiene un responsable técnico con tiempo y criterio, probablemente no lo necesites. Te lo diremos en el diagnóstico.',
    ],
  },
  offer: {
    title: 'Qué hace un CTO externo por tu empresa',
    items: [
      {
        title: 'Auditoría técnica',
        description: 'Revisamos tu stack, tu código y tus proveedores para saber dónde estás y qué riesgos hay.',
      },
      {
        title: 'Modernización y escalabilidad',
        description: 'Un plan para actualizar sistemas antiguos por partes, sin parar el día a día.',
      },
      {
        title: 'Dirección de proyectos y proveedores',
        description: 'Qué construir, qué comprar y qué no hacer, y seguimiento de quien lo desarrolla.',
      },
      {
        title: 'Cumplimiento normativo tecnológico',
        description: 'Adaptamos tus herramientas al AI Act, el RGPD, NIS2 o DORA cuando te afectan.',
      },
    ],
  },
  faq: {
    title: 'Preguntas frecuentes sobre el CTO externo',
    items: [
      {
        question: '¿Qué es y qué hace un CTO?',
        answer: 'Es la persona responsable de la tecnología de la empresa: define la arquitectura, elige herramientas y proveedores, prioriza el desarrollo y se asegura de que la tecnología sirve al negocio.',
      },
      {
        question: '¿Qué diferencia hay entre CEO, CIO y CTO?',
        answer: 'El CEO dirige la empresa. El CIO se centra en los sistemas internos y la información; el CTO, en la tecnología que se construye y en cómo evoluciona. En una pyme, un CTO externo suele cubrir las dos partes técnicas.',
      },
      {
        question: '¿Cuándo conviene un CTO externo en lugar de contratar uno?',
        answer: 'Cuando necesitas criterio técnico sénior pero no a tiempo completo: una pyme sin equipo técnico, una empresa que trabaja con varios proveedores o un proyecto concreto de modernización.',
      },
      {
        question: '¿Se contrata por horas, por proyecto o mensual?',
        answer: 'Las tres opciones son posibles. Ajustamos la dedicación al momento de tu empresa y el alcance queda cerrado en la propuesta.',
      },
      {
        question: '¿Puede ayudarnos con el AI Act, el RGPD o NIS2?',
        answer: 'Sí, en la parte tecnológica: revisamos cómo usan datos e IA tus herramientas y qué cambios técnicos hacen falta para cumplir. No damos asesoría jurídica; trabajamos junto a tu asesor.',
      },
      {
        question: '¿Cómo empezamos?',
        answer: 'Con un diagnóstico gratuito de 30 minutos: analizamos tu situación y te decimos con franqueza si un CTO externo te conviene.',
      },
    ],
  },
  related: {
    title: 'Sigue leyendo',
    links: [
      {
        href: '/software-a-medida',
        label: 'Software a medida',
        description: 'Herramientas diseñadas para tu forma de trabajar, con alcance y precio cerrado.',
      },
      {
        href: '/automatizacion-ia',
        label: 'Automatización con IA',
        description: 'Documentos, correos y tareas repetitivas automatizados dentro de tus herramientas.',
      },
      {
        href: '/blog/technical-debt-cuando-refactorizar-y-cuando-no-2026',
        label: 'Deuda técnica: cuándo refactorizar y cuándo no',
        description: 'Cómo decidir qué tocar de un sistema antiguo y qué dejar como está.',
      },
      {
        href: '/blog/por-que-proyecto-software-fracaso-2026',
        label: 'Por qué fracasan los proyectos de software',
        description: 'Señales de alerta y cómo evitar que tu inversión se pierda.',
      },
    ],
  },
};

export const metadata: Metadata = {
  // absolute: metaTitle ya incluye "| Legasint"; evita que el template del layout lo duplique
  title: { absolute: copy.metaTitle },
  description: copy.metaDescription,
  alternates: {
    canonical: 'https://legasint.com/cto-as-a-service',
  },
  openGraph: {
    title: copy.metaTitle,
    description: copy.metaDescription,
    url: 'https://legasint.com/cto-as-a-service',
    locale: 'es_ES',
  },
  twitter: {
    card: 'summary_large_image',
    title: copy.metaTitle,
    description: copy.metaDescription,
  },
};

export default function CtoAsAServicePage() {
  return (
    <>
      <FaqPageJsonLd items={copy.faq.items} />
      <PpcLanding copy={copy} />
    </>
  );
}
