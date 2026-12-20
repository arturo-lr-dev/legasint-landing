import { Metadata } from 'next';
import PpcLanding from '@/components/ppc/PpcLanding';
import { ppcCopy } from '@/i18n/ppc-copy';
import { FaqPageJsonLd } from '@/components/seo/JsonLd';

// Contenido SEO de la página encima del copy común de la landing
const copy = {
  ...ppcCopy['automatizacion-ia'],
  metaTitle: 'Automatización con IA para empresas y pymes | Legasint',
  metaDescription:
    'Automatiza documentos, correos entrantes y tareas repetitivas con IA dentro de las herramientas que ya usas, con revisión humana donde haga falta.',
  tagline:
    'Documentos que se copian a mano, correos que alguien clasifica uno a uno, informes que se montan cada semana: los automatizamos con inteligencia artificial dentro de tus herramientas actuales, sin cambiar de software.',
  ctaPrimary: 'Pide tu diagnóstico gratuito de 30 minutos',
  benefits: [
    {
      title: 'Documentos y contratos',
      description: 'Generación, revisión y clasificación de documentación repetitiva, con una persona validando lo importante.',
    },
    {
      title: 'Compliance y reporting',
      description: 'Informes periódicos de RGPD, compliance o seguimiento de plazos generados solos y a tiempo.',
    },
    {
      title: 'Atención y triage de entrada',
      description: 'Clasificación y respuesta inicial de emails y formularios. Tu equipo solo ve lo que importa.',
    },
    {
      title: 'Integrado en tus herramientas',
      description: 'Trabajamos sobre lo que ya usas (n8n, Make, tus APIs). Sin migraciones ni software nuevo que aprender.',
    },
  ],
  ctaFinal: {
    title: '¿Cuántas horas pierde tu equipo cada semana?',
    subtitle: 'Cuéntanos tu proceso más repetitivo. En el diagnóstico gratuito de 30 minutos vemos qué se puede automatizar, por dónde empezar y qué no merece la pena tocar.',
  },
  intro: {
    title: 'Qué procesos se pueden automatizar con IA',
    paragraphs: [
      'La IA encaja en tareas repetitivas en las que hay que leer, clasificar o redactar: albaranes y facturas que se pasan a mano al ERP, correos y formularios que alguien reparte cada mañana o documentos que se rellenan siempre con los mismos datos.',
      'No sustituye a tu equipo ni a tus programas. Se conecta a lo que ya usáis (correo, ERP, CRM, hojas de cálculo) y deja a una persona revisando los casos dudosos.',
      'Si una regla sencilla o una automatización sin IA resuelve el problema, es mejor opción: más barata y más fácil de mantener. Te lo diremos en el diagnóstico.',
    ],
  },
  offer: {
    title: 'Cómo lo hacemos',
    items: [
      {
        title: 'Agentes y chatbots',
        description: 'Asistentes que responden preguntas frecuentes o hacen el primer filtro de solicitudes con la información de tu empresa.',
      },
      {
        title: 'Búsqueda en tus documentos (RAG)',
        description: 'Encuentra respuestas en manuales, contratos o expedientes preguntando en lenguaje natural, con la fuente citada.',
      },
      {
        title: 'Automatización de documentos',
        description: 'Extraer datos de PDF, albaranes o facturas y pasarlos al sistema que toca sin teclearlos.',
      },
      {
        title: 'Flujos con n8n y Make',
        description: 'Conectamos correo, ERP, CRM y hojas de cálculo para que cada paso se dispare solo.',
      },
    ],
  },
  faq: {
    title: 'Preguntas frecuentes sobre automatización con IA',
    items: [
      {
        question: '¿Qué procesos se pueden automatizar con IA?',
        answer: 'Los repetitivos que implican leer, clasificar o redactar: entrada de pedidos y albaranes, facturas de proveedores, clasificación de correos y formularios, informes periódicos o respuestas a preguntas frecuentes.',
      },
      {
        question: '¿Cómo empezar a automatizar con IA?',
        answer: 'Por un solo proceso: el que más horas o errores os cuesta. En el diagnóstico gratuito de 30 minutos lo revisamos y priorizamos las oportunidades de automatización por impacto y complejidad.',
      },
      {
        question: '¿Cuánto cuesta una automatización con IA?',
        answer: 'Depende del proceso, del volumen y de las herramientas que haya que conectar. Tras el diagnóstico te damos una propuesta con alcance, plazos y precio cerrado.',
      },
      {
        question: '¿Tenemos que cambiar de programas?',
        answer: 'No. Trabajamos sobre lo que ya usáis (correo, ERP, CRM, n8n, Make o vuestras APIs). Sin migraciones ni software nuevo que aprender.',
      },
      {
        question: '¿Qué pasa si la IA se equivoca?',
        answer: 'Diseñamos cada flujo con revisión humana donde hace falta: la IA propone y una persona valida los casos dudosos o con impacto.',
      },
      {
        question: '¿Qué pasa con la protección de datos?',
        answer: 'Revisamos qué datos usa cada automatización y dónde se procesan, teniendo en cuenta el RGPD y el AI Act. Si un dato no debe salir de tus sistemas, el flujo se diseña así.',
      },
    ],
  },
  related: {
    title: 'Sigue leyendo',
    links: [
      {
        href: '/software-a-medida',
        label: 'Software a medida',
        description: 'Cuando lo que hace falta es una herramienta propia para pedidos, almacén o gestión interna.',
      },
      {
        href: '/cto-as-a-service',
        label: 'CTO externo',
        description: 'Para ordenar las decisiones técnicas y decidir qué automatizar primero.',
      },
      {
        href: '/blog/automatizacion-empresas-pequenas',
        label: 'Automatizar una empresa pequeña: por dónde empezar',
        description: 'Cinco automatizaciones sencillas y cómo priorizarlas.',
      },
      {
        href: '/blog/automatizar-tareas-repetitivas',
        label: 'Cómo automatizar tareas repetitivas',
        description: 'Cómo detectar las tareas que os roban tiempo, con ejemplos para pymes.',
      },
    ],
  },
};

export const metadata: Metadata = {
  // absolute: metaTitle ya incluye "| Legasint"; evita que el template del layout lo duplique
  title: { absolute: copy.metaTitle },
  description: copy.metaDescription,
  alternates: {
    canonical: 'https://legasint.com/automatizacion-ia',
  },
  openGraph: {
    title: copy.metaTitle,
    description: copy.metaDescription,
    url: 'https://legasint.com/automatizacion-ia',
    locale: 'es_ES',
  },
  twitter: {
    card: 'summary_large_image',
    title: copy.metaTitle,
    description: copy.metaDescription,
  },
};

export default function AutomatizacionIaPage() {
  return (
    <>
      <FaqPageJsonLd items={copy.faq.items} />
      <PpcLanding copy={copy} />
    </>
  );
}
