// Contenido de las landings PPC (una por grupo de anuncios de la campaña Search - Leads B2B)
// Cada landing replica el mensaje del anuncio (message match) y concentra en una sola conversión: el formulario.

export type PpcServiceKey = 'software-a-medida' | 'cto-as-a-service' | 'automatizacion-ia';

// Landings orgánicas (SEO) que reutilizan el mismo componente; su copy vive en seo-landing-copy.ts
export type SeoLandingKey = 'desarrollo-saas' | 'crm-a-medida' | 'desarrollo-mvp';
export type LandingKey = PpcServiceKey | SeoLandingKey;

export interface PpcLandingCopy {
  key: LandingKey;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  tagline: string;
  ctaPrimary: string;
  benefitsTitle: string;
  benefits: { title: string; description: string }[];
  proofTitle: string;
  ctaFinal: { title: string; subtitle: string };
  intro?: { title: string; paragraphs: string[] };
  offer?: { title: string; items: { title: string; description: string }[] };
  faq?: { title: string; items: { question: string; answer: string }[] };
  related?: { title: string; links: { href: string; label: string; description: string }[] };
}

export const ppcCopy: Record<PpcServiceKey, PpcLandingCopy> = {
  'software-a-medida': {
    key: 'software-a-medida',
    metaTitle: 'Software a medida para empresas: precio cerrado | Legasint',
    metaDescription:
      'Software a medida para pymes que dependen de Excel, correo y WhatsApp: ERP, apps web y SaaS. Alcance, plazos y precio cerrado antes de empezar.',
    h1: 'Desarrollo de software a medida',
    tagline:
      'Para pymes que hoy sostienen pedidos, almacén o gestión interna con Excel, correo y WhatsApp: aplicaciones web, sistemas internos y SaaS diseñados para tu forma de trabajar. Precio cerrado y entregas por sprints.',
    ctaPrimary: 'Pide tu diagnóstico gratuito de 30 minutos',
    benefitsTitle: 'Por qué empresas como la tuya nos eligen',
    benefits: [
      {
        title: 'Precio cerrado, sin sorpresas',
        description: 'Definimos alcance, plazos y precio en la propuesta. Lo que firmamos es lo que pagas.',
      },
      {
        title: 'Entregas funcionales cada pocas semanas',
        description: 'Trabajamos por sprints: ves el software funcionando desde la primera entrega, no al final del proyecto.',
      },
      {
        title: 'Equipo senior, sin intermediarios',
        description: 'Hablas directamente con quien construye tu software. Nada de gestores de gestores.',
      },
      {
        title: 'Soporte evolutivo continuo',
        description: 'Despliegue, documentación y mantenimiento. Tu software no se queda obsoleto al entregarse.',
      },
    ],
    proofTitle: 'Software real que ya está en producción',
    ctaFinal: {
      title: '¿Qué proceso os quita más tiempo?',
      subtitle: 'En el diagnóstico gratuito de 30 minutos lo revisamos contigo, detectamos el cuello de botella y te decimos si compensa desarrollar o basta con conectar lo que ya usáis. Respuesta en menos de 24 horas.',
    },
    intro: {
      title: 'Qué es el software a medida y cuándo compensa',
      paragraphs: [
        'El software a medida es una herramienta diseñada a partir de cómo trabaja tu empresa: tus pedidos, tus expedientes, tus reglas. No adaptas tu proceso a un programa genérico; el programa se adapta a ti.',
        'Compensa cuando el proceso se sostiene con parches: pedidos que llegan por WhatsApp y se copian a una hoja de cálculo, datos que se teclean dos veces entre el ERP y la tienda online o informes que alguien monta a mano cada semana.',
        'Y a veces no compensa. Si una herramienta estándar resuelve el problema, o basta con conectar las que ya usáis, te lo decimos en el diagnóstico gratuito antes de proponer ningún desarrollo.',
      ],
    },
    offer: {
      title: 'Qué podemos desarrollar para tu empresa',
      items: [
        {
          title: 'ERP y sistemas internos',
          description: 'Pedidos, almacén, producción o gestión interna en una sola herramienta, con las pantallas, campos y reglas que ya usa tu equipo.',
        },
        {
          title: 'Aplicaciones web y SaaS',
          description: 'Portales para clientes o proveedores y plataformas que vendes a otras empresas como servicio.',
        },
        {
          title: 'MVP y prototipos',
          description: 'Una primera versión funcional para validar una idea con usuarios reales antes de invertir en el producto completo.',
        },
        {
          title: 'Integraciones con lo que ya usáis',
          description: 'Conectamos ERP, CRM, tienda online y hojas de cálculo con APIs y webhooks para que nadie copie datos a mano.',
        },
      ],
    },
    faq: {
      title: 'Preguntas frecuentes sobre software a medida',
      items: [
        {
          question: '¿Cuánto cuesta un software a medida?',
          answer: 'Depende del alcance: pantallas, usuarios, integraciones y datos que haya que migrar. Por eso empezamos con un diagnóstico gratuito de 30 minutos y después te damos una propuesta con alcance, plazos y precio cerrado. Lo que firmamos es lo que pagas.',
        },
        {
          question: '¿Cuánto se tarda en tenerlo funcionando?',
          answer: 'Trabajamos por sprints: ves una parte del software funcionando desde las primeras entregas, no al final del proyecto. El plazo total queda fijado en la propuesta según el alcance.',
        },
        {
          question: '¿Software a medida o un programa estándar?',
          answer: 'Si tu proceso es estándar, un programa estándar suele ser más rápido y barato. El software a medida tiene sentido cuando tu forma de trabajar es lo que te diferencia o cuando ninguna herramienta encaja sin parches. Si no hace falta desarrollar, te lo diremos.',
        },
        {
          question: '¿Se puede conectar con las herramientas que ya usamos?',
          answer: 'Sí. Lo integramos con tu ERP, CRM, tienda online u hojas de cálculo mediante APIs y webhooks, para que los datos pasen de un sistema a otro sin copiarlos a mano.',
        },
        {
          question: '¿Con quién hablo durante el proyecto?',
          answer: 'Con quien desarrolla tu software. Sin intermediarios ni gestores de gestores: las decisiones se toman con la persona que las va a programar.',
        },
        {
          question: '¿Quién mantiene el software después de la entrega?',
          answer: 'Nos encargamos del despliegue, la documentación y el mantenimiento evolutivo, para que el software siga al día cuando cambie tu proceso.',
        },
      ],
    },
    related: {
      title: 'Sigue leyendo',
      links: [
        {
          href: '/erp-a-medida',
          label: 'ERP a medida',
          description: 'Ventas, compras, almacén y producción en un solo sistema adaptado a tu proceso.',
        },
        {
          href: '/desarrollo-saas',
          label: 'Desarrollo SaaS a medida',
          description: 'Plataformas por suscripción: multi-tenant, pagos, roles y panel de administración.',
        },
        {
          href: '/desarrollo-mvp',
          label: 'Desarrollo de MVP',
          description: 'Una primera versión funcional para validar tu idea con usuarios reales.',
        },
        {
          href: '/crm-a-medida',
          label: 'CRM a medida',
          description: 'Clientes, oportunidades y seguimiento comercial adaptados a cómo vende tu equipo.',
        },
        {
          href: '/blog/cuanto-cuesta-software-a-medida-2026',
          label: 'Cuánto cuesta el software a medida',
          description: 'Qué factores mueven el precio de un desarrollo y cómo evitar sorpresas.',
        },
        {
          href: '/blog/7-senales-software-a-medida',
          label: 'Señales de que necesitas software a medida',
          description: 'Cómo saber si tu empresa ya ha superado las hojas de cálculo y las herramientas genéricas.',
        },
      ],
    },
  },
  'cto-as-a-service': {
    key: 'cto-as-a-service',
    metaTitle: 'CTO as a Service | Dirección Tecnológica Externa | Legasint',
    metaDescription:
      'CTO externo para tu empresa: estrategia tecnológica, arquitectura y liderazgo técnico sin el coste de un directivo a tiempo completo. Primera consulta gratuita.',
    h1: 'CTO as a Service',
    tagline:
      'Dirección tecnológica externa para tu empresa: estrategia, arquitectura y liderazgo técnico, sin el coste de un directivo a tiempo completo.',
    ctaPrimary: 'Primera consulta gratuita',
    benefitsTitle: 'Lo que un CTO fraccional aporta a tu negocio',
    benefits: [
      {
        title: 'Decisiones tecnológicas con criterio de negocio',
        description: 'Qué construir, qué comprar y qué no hacer. Cada decisión técnica evaluada por su impacto en tu cuenta de resultados.',
      },
      {
        title: 'Tu equipo rinde más desde la primera semana',
        description: 'Ordenamos prioridades, procesos y arquitectura. Tu equipo deja de apagar fuegos y empieza a entregar.',
      },
      {
        title: 'Flexibilidad real',
        description: 'Por horas, por proyecto o mensual. Escala la dedicación según el momento de tu empresa.',
      },
      {
        title: 'Auditoría técnica incluida',
        description: 'Evaluamos tu stack, tu código y tus proveedores actuales. Sabrás exactamente dónde estás y qué te conviene.',
      },
    ],
    proofTitle: 'Ya dirigimos la tecnología de productos en producción',
    ctaFinal: {
      title: '¿Hablamos de tu situación?',
      subtitle: 'Primera consulta gratuita. Analizamos tu caso y te decimos con franqueza si un CTO externo te conviene.',
    },
  },
  'automatizacion-ia': {
    key: 'automatizacion-ia',
    metaTitle: 'Automatización con IA para Empresas | Legasint',
    metaDescription:
      'Automatizamos procesos repetitivos con inteligencia artificial: documentos, compliance y atención al cliente. ROI medible en semanas. Pide una demo sin compromiso.',
    h1: 'Automatización con IA para empresas',
    tagline:
      'De 40 horas a 4: automatizamos tus procesos repetitivos con inteligencia artificial integrada en tus herramientas actuales. Sin cambiar de software.',
    ctaPrimary: 'Pide una demo sin compromiso',
    benefitsTitle: 'Qué automatizamos con IA',
    benefits: [
      {
        title: 'Documentos y contratos',
        description: 'Generación, revisión y clasificación automática de documentación repetitiva. De horas a minutos.',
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
    proofTitle: 'Automatización real, no promesas',
    ctaFinal: {
      title: '¿Cuántas horas pierde tu equipo cada semana?',
      subtitle: 'Cuéntanos tu proceso más repetitivo y te enseñamos en una demo cómo quedaría automatizado.',
    },
  },
};
