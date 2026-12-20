// Landings orgánicas para búsquedas de "construir software" que no tenían página propia
// (auditoría SEO 20-dic-2026). Reutilizan PpcLanding.
// Regla de PRODUCT.md: sin precios, plazos, métricas, clientes ni testimonios que no se puedan sostener.

import type { PpcLandingCopy, SeoLandingKey } from './ppc-copy';

const sharedBenefits: PpcLandingCopy['benefits'] = [
  {
    title: 'Alcance y precio cerrados antes de empezar',
    description: 'Definimos qué se construye, en qué orden y cuánto cuesta en la propuesta. Lo que firmamos es lo que pagas.',
  },
  {
    title: 'Entregas funcionales por sprints',
    description: 'Ves el producto funcionando desde las primeras entregas y decides con algo real delante, no con un documento.',
  },
  {
    title: 'Hablas con quien lo construye',
    description: 'Sin intermediarios ni gestores de gestores: las decisiones se toman con la persona que las va a programar.',
  },
  {
    title: 'Propiedad y soporte claros desde el inicio',
    description: 'Despliegue, documentación y soporte posterior, con la propiedad del código, las licencias y las condiciones fijadas en el contrato.',
  },
];

export const seoLandingCopy: Record<SeoLandingKey, PpcLandingCopy> = {
  'desarrollo-saas': {
    key: 'desarrollo-saas',
    metaTitle: 'Desarrollo SaaS a medida: crea tu plataforma | Legasint',
    metaDescription:
      'Desarrollo de plataformas SaaS a medida: multi-tenant, suscripciones, roles y panel de administración. Del MVP a producción con alcance y precio cerrados.',
    h1: 'Desarrollo de plataformas SaaS a medida',
    tagline:
      'Para empresas y equipos que quieren vender su software como servicio: diseñamos y construimos la plataforma, desde la primera versión hasta producción, con alcance y precio cerrados.',
    ctaPrimary: 'Pide tu diagnóstico gratuito de 30 minutos',
    benefitsTitle: 'Cómo trabajamos un proyecto SaaS',
    benefits: sharedBenefits,
    proofTitle: 'Plataformas que ya están en producción',
    ctaFinal: {
      title: '¿Tienes una idea de SaaS o un producto que se ha quedado corto?',
      subtitle: 'En el diagnóstico gratuito de 30 minutos revisamos tu idea o tu plataforma actual y te decimos por dónde empezar, qué dejar para después y si compensa construirlo a medida.',
    },
    intro: {
      title: 'Qué implica desarrollar un SaaS',
      paragraphs: [
        'Un SaaS (software como servicio) es una aplicación que tus clientes usan desde el navegador y pagan por suscripción. Construirlo no es solo programar pantallas: hay que decidir cómo se separan los datos de cada cliente, cómo se cobra, qué puede hacer cada rol y cómo se despliegan cambios sin romper nada.',
        'Lo hemos hecho en proyectos reales como Cronos, un aula virtual de marca blanca para academias construida como plataforma SaaS multi-tenant: cada academia tiene su propio espacio, su marca y sus contenidos sobre una misma base de código.',
        'Si todavía estás validando la idea, empezamos por un MVP con lo imprescindible. Si ya tienes clientes, partimos de lo que funciona y ordenamos la arquitectura para que la plataforma pueda crecer.',
      ],
    },
    offer: {
      title: 'Qué construimos en una plataforma SaaS',
      items: [
        {
          title: 'Arquitectura multi-tenant',
          description: 'Datos de cada cliente aislados, configuración por cuenta y opción de marca blanca cuando el modelo de negocio lo pide.',
        },
        {
          title: 'Suscripciones y pagos',
          description: 'Planes, periodos de prueba, facturación recurrente y gestión de cobros integrada con tu pasarela de pago.',
        },
        {
          title: 'Usuarios, roles y permisos',
          description: 'Altas, invitaciones, inicio de sesión seguro y permisos por rol para que cada usuario vea solo lo que le toca.',
        },
        {
          title: 'Panel de administración e integraciones',
          description: 'Un panel para gestionar clientes y métricas de uso, y APIs o webhooks para conectar la plataforma con otras herramientas.',
        },
      ],
    },
    faq: {
      title: 'Preguntas frecuentes sobre desarrollo SaaS',
      items: [
        {
          question: '¿Cuánto cuesta desarrollar un SaaS?',
          answer: 'Depende sobre todo del alcance de la primera versión: número de roles, integraciones, pagos y lo que haya que migrar. Por eso empezamos con un diagnóstico gratuito de 30 minutos y después te damos una propuesta con alcance, plazos y precio cerrado.',
        },
        {
          question: '¿Es mejor empezar con un MVP?',
          answer: 'Casi siempre. Una primera versión con lo imprescindible permite validar con usuarios reales qué funciona antes de invertir en el producto completo. Te ayudamos a decidir qué entra en esa versión y qué puede esperar.',
        },
        {
          question: '¿Qué es una arquitectura multi-tenant?',
          answer: 'Es la forma de servir a muchos clientes desde una misma plataforma manteniendo sus datos separados. Es lo habitual en un SaaS porque simplifica el mantenimiento y las actualizaciones. Elegimos el nivel de aislamiento según tus requisitos de seguridad y de negocio.',
        },
        {
          question: '¿De quién es el código?',
          answer: 'La propiedad del código, las licencias y las condiciones de soporte se fijan en la propuesta y el contrato de cada proyecto, antes de empezar.',
        },
        {
          question: '¿Podéis continuar un SaaS que ya está empezado?',
          answer: 'Sí. Primero revisamos el código y la arquitectura actuales para saber qué se puede aprovechar, y te decimos con franqueza si compensa continuar, refactorizar o rehacer alguna parte.',
        },
      ],
    },
    related: {
      title: 'Sigue leyendo',
      links: [
        {
          href: '/desarrollo-mvp',
          label: 'Desarrollo de MVP',
          description: 'Cómo lanzar una primera versión funcional para validar tu idea con usuarios reales.',
        },
        {
          href: '/blog/multi-tenant-vs-single-tenant',
          label: 'Multi-tenant vs single-tenant',
          description: 'Qué arquitectura conviene a tu SaaS según el aislamiento de datos y el coste de mantenimiento.',
        },
        {
          href: '/blog/saas-a-medida-vs-generico-2026',
          label: 'SaaS a medida o SaaS genérico',
          description: 'Cuándo construir tu propia plataforma en vez de pagar suscripciones a una herramienta estándar.',
        },
        {
          href: '/software-a-medida',
          label: 'Software a medida',
          description: 'Aplicaciones web y sistemas internos diseñados para tu forma de trabajar.',
        },
      ],
    },
  },

  'crm-a-medida': {
    key: 'crm-a-medida',
    metaTitle: 'CRM a medida para empresas: desarrollo propio | Legasint',
    metaDescription:
      'CRM a medida para pymes cuyo proceso comercial no encaja en un CRM estándar: clientes, oportunidades y seguimiento conectados con tu ERP. Precio cerrado.',
    h1: 'CRM a medida para tu empresa',
    tagline:
      'Para empresas que siguen a sus clientes entre hojas de cálculo, correo y un CRM que nadie actualiza: un CRM con los campos, pasos y permisos de tu proceso comercial, conectado con lo que ya usáis.',
    ctaPrimary: 'Pide tu diagnóstico gratuito de 30 minutos',
    benefitsTitle: 'Cómo trabajamos un CRM a medida',
    benefits: sharedBenefits,
    proofTitle: 'Software real que ya está en producción',
    ctaFinal: {
      title: '¿Dónde se pierden hoy tus oportunidades comerciales?',
      subtitle: 'En el diagnóstico gratuito de 30 minutos revisamos tu proceso comercial y te decimos si basta con configurar un CRM estándar o compensa uno a medida.',
    },
    intro: {
      title: 'Qué es un CRM a medida y cuándo compensa',
      paragraphs: [
        'Un CRM a medida es una herramienta de gestión de clientes construida alrededor de tu proceso comercial: tus etapas de venta, tus campos, tus documentos y tus reglas de seguimiento, en lugar de adaptarte a las de un producto genérico.',
        'Compensa cuando el CRM estándar obliga a trabajar alrededor de él: datos que se copian a mano desde el ERP o la web, presupuestos que se montan fuera, campos que nadie rellena porque no reflejan cómo vendéis, o licencias por usuario que crecen más rápido que el uso real.',
        'Y a veces no compensa. Si un CRM estándar bien configurado resuelve tu proceso, te lo diremos en el diagnóstico antes de proponer ningún desarrollo.',
      ],
    },
    offer: {
      title: 'Qué puede incluir tu CRM',
      items: [
        {
          title: 'Clientes, contactos y oportunidades',
          description: 'Ficha de cliente completa, embudo con tus etapas de venta y tareas de seguimiento para que nada se quede sin responder.',
        },
        {
          title: 'Presupuestos y documentos',
          description: 'Presupuestos, propuestas y contratos generados desde el propio CRM con tus plantillas y tus reglas de precios.',
        },
        {
          title: 'Integración con ERP, web y correo',
          description: 'Los contactos de la web y los pedidos del ERP entran solos, sin teclear dos veces los mismos datos.',
        },
        {
          title: 'Informes y permisos',
          description: 'Paneles con la información que usa dirección y permisos por rol para cada comercial o equipo.',
        },
      ],
    },
    faq: {
      title: 'Preguntas frecuentes sobre CRM a medida',
      items: [
        {
          question: '¿CRM a medida o un CRM estándar como Salesforce o HubSpot?',
          answer: 'Si tu proceso comercial es estándar, un CRM estándar suele ser más rápido de poner en marcha. Un CRM a medida tiene sentido cuando el proceso es lo que os diferencia, cuando necesitáis integraciones profundas con vuestro ERP o cuando las licencias y personalizaciones ya cuestan más que construirlo.',
        },
        {
          question: '¿Cuánto cuesta un CRM a medida?',
          answer: 'Depende de los módulos, los usuarios y las integraciones. Tras el diagnóstico gratuito te damos una propuesta con alcance, plazos y precio cerrado: lo que firmamos es lo que pagas.',
        },
        {
          question: '¿Se pueden migrar los datos que ya tenemos?',
          answer: 'Sí. Importamos clientes, contactos e históricos desde hojas de cálculo o desde tu CRM actual, y revisamos los datos duplicados o incompletos antes de la migración.',
        },
        {
          question: '¿Se puede conectar con nuestro ERP?',
          answer: 'Sí. Integramos el CRM con tu ERP, tu tienda online o tu web mediante APIs y webhooks para que clientes, pedidos y facturas estén sincronizados.',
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
          href: '/blog/crm-personalizado-por-que-salesforce-no-siempre-respuesta',
          label: 'CRM personalizado frente a Salesforce',
          description: 'Por qué el CRM más conocido no siempre es la mejor opción para una pyme.',
        },
        {
          href: '/blog/integraciones-negocio-apis-crm-erp-2026',
          label: 'Integraciones entre CRM, ERP y más',
          description: 'Qué conectar primero para que los datos dejen de copiarse a mano.',
        },
        {
          href: '/software-a-medida',
          label: 'Software a medida',
          description: 'Aplicaciones web y sistemas internos diseñados para tu forma de trabajar.',
        },
      ],
    },
  },

  'desarrollo-mvp': {
    key: 'desarrollo-mvp',
    metaTitle: 'Desarrollo de MVP: valida tu idea antes de invertir | Legasint',
    metaDescription:
      'Desarrollo de MVP para startups y empresas: una primera versión funcional para validar tu idea con usuarios reales. Alcance, plazos y precio cerrados.',
    h1: 'Desarrollo de MVP',
    tagline:
      'Para fundadores y empresas con una idea de producto: construimos una primera versión funcional con lo imprescindible para ponerla delante de usuarios reales y decidir con datos si merece seguir invirtiendo.',
    ctaPrimary: 'Pide tu diagnóstico gratuito de 30 minutos',
    benefitsTitle: 'Cómo trabajamos un MVP',
    benefits: sharedBenefits,
    proofTitle: 'Productos que ya están en producción',
    ctaFinal: {
      title: '¿Qué tendría que demostrar tu MVP?',
      subtitle: 'En el diagnóstico gratuito de 30 minutos revisamos tu idea, separamos lo imprescindible de lo que puede esperar y te decimos cómo validarla con el menor coste posible.',
    },
    intro: {
      title: 'Qué es un MVP y qué debe incluir',
      paragraphs: [
        'Un MVP (producto mínimo viable) es la versión más pequeña de tu producto que permite comprobar con usuarios reales si resuelve el problema por el que pagarían. No es una maqueta ni un prototipo de diseño: es software que funciona, con lo justo para aprender.',
        'El error habitual es meter demasiado en la primera versión y tardar meses en lanzar. Empezamos por la hipótesis que hay que validar y dejamos fuera todo lo que no ayude a validarla.',
        'Construimos el MVP sobre una base técnica que pueda crecer: si la idea funciona, la siguiente fase parte de ese código en lugar de tirarlo y empezar de cero.',
      ],
    },
    offer: {
      title: 'Qué incluye el desarrollo de tu MVP',
      items: [
        {
          title: 'Definición del alcance',
          description: 'Qué hipótesis validar, qué funcionalidades son imprescindibles y cuáles se quedan para después.',
        },
        {
          title: 'Aplicación web funcional',
          description: 'Registro de usuarios, el flujo principal del producto y un panel básico de administración, listo para usuarios reales.',
        },
        {
          title: 'Medición desde el primer día',
          description: 'Analítica de uso para saber qué hacen los usuarios y decidir la siguiente iteración con datos.',
        },
        {
          title: 'Base preparada para crecer',
          description: 'Arquitectura y código que se pueden ampliar hacia el producto completo o una plataforma SaaS.',
        },
      ],
    },
    faq: {
      title: 'Preguntas frecuentes sobre el desarrollo de un MVP',
      items: [
        {
          question: '¿Cuánto cuesta desarrollar un MVP?',
          answer: 'Depende de lo que tenga que demostrar: el número de flujos, roles e integraciones. Tras el diagnóstico gratuito te damos una propuesta con alcance, plazos y precio cerrado.',
        },
        {
          question: '¿Cuánto se tarda en tener el MVP?',
          answer: 'El plazo se fija en la propuesta según el alcance. Trabajamos por sprints, así que ves partes funcionando desde las primeras entregas en lugar de esperar al final.',
        },
        {
          question: '¿Qué diferencia hay entre un MVP y un prototipo?',
          answer: 'Un prototipo sirve para enseñar cómo sería el producto; un MVP lo usan usuarios reales. El prototipo valida el diseño y el MVP valida que el producto resuelve un problema por el que alguien pagaría.',
        },
        {
          question: '¿Hay que rehacer el MVP si la idea funciona?',
          answer: 'No debería. Lo construimos sobre una base que permite seguir añadiendo funcionalidades. Lo que se descarta son las partes que los usuarios no usan, no el producto entero.',
        },
      ],
    },
    related: {
      title: 'Sigue leyendo',
      links: [
        {
          href: '/desarrollo-saas',
          label: 'Desarrollo SaaS a medida',
          description: 'Cuando el MVP funciona: convertirlo en una plataforma por suscripción.',
        },
        {
          href: '/blog/validar-idea-tecnologica',
          label: 'Cómo validar tu idea antes de invertir',
          description: 'Qué comprobar antes de escribir la primera línea de código.',
        },
        {
          href: '/blog/mvp-vs-producto-completo-cuando-lanzar',
          label: 'MVP o producto completo',
          description: 'Cuándo lanzar y qué incluir en la primera versión.',
        },
        {
          href: '/cto-as-a-service',
          label: 'CTO externo',
          description: 'Dirección técnica para tu producto sin contratar un CTO a tiempo completo.',
        },
      ],
    },
  },
};
