// Enlaza cada post del blog con la página de servicio que le corresponde, con un
// texto de enlace descriptivo. Antes solo 4 posts enlazaban a /software-a-medida y
// ninguno a /diagnostico: el blog no pasaba relevancia a las páginas que venden.

export interface ServiceLink {
  href: string;
  label: string;
  description: string;
}

interface Rule {
  pattern: RegExp;
  link: ServiceLink;
}

const ES_RULES: Rule[] = [
  {
    pattern: /\berp\b/,
    link: {
      href: '/erp-a-medida',
      label: 'ERP a medida para pymes',
      description: 'Pedidos, almacén, compras y producción en un solo sistema adaptado a tu proceso, con alcance y precio cerrados.',
    },
  },
  {
    pattern: /\bcrm\b/,
    link: {
      href: '/crm-a-medida',
      label: 'CRM a medida',
      description: 'Clientes, oportunidades y seguimiento comercial con los campos y pasos que usa tu equipo, conectado a tu ERP.',
    },
  },
  {
    pattern: /\bsaas\b|multi-?tenant|suscripci/,
    link: {
      href: '/desarrollo-saas',
      label: 'Desarrollo de plataformas SaaS a medida',
      description: 'Diseñamos y construimos tu plataforma SaaS: multi-tenant, suscripciones, roles y panel de administración.',
    },
  },
  {
    pattern: /\bmvp\b|validar (tu |una )?idea|prototipo/,
    link: {
      href: '/desarrollo-mvp',
      label: 'Desarrollo de MVP',
      description: 'Una primera versión funcional para validar tu idea con usuarios reales antes de invertir en el producto completo.',
    },
  },
  {
    pattern: /\bcto\b|partner tecnol|socio tecnol|tech partner|deuda t[eé]cnica|legacy|arquitectura|outsourcing|proveedor it|desarrollador se fue/,
    link: {
      href: '/cto-as-a-service',
      label: 'CTO externo (CTO as a Service)',
      description: 'Dirección tecnológica sin contratar un CTO a tiempo completo: arquitectura, prioridades y control de proveedores.',
    },
  },
  {
    pattern: /automatiz|\bagentes?\b|\brpa\b|\bn8n\b|chatbot|\bocr\b|\brag\b|workflow|flujos? de/,
    link: {
      href: '/automatizacion-ia',
      label: 'Automatización con IA para empresas',
      description: 'Documentos, clasificación de entradas y tareas repetitivas automatizadas dentro de las herramientas que ya usáis.',
    },
  },
];

const ES_DEFAULT: ServiceLink = {
  href: '/software-a-medida',
  label: 'Desarrollo de software a medida',
  description: 'Aplicaciones web y sistemas internos diseñados para tu forma de trabajar, con alcance y precio cerrados antes de empezar.',
};

const ES_DIAGNOSTIC: ServiceLink = {
  href: '/diagnostico',
  label: 'Diagnóstico gratuito de 30 minutos',
  description: 'Revisamos contigo un proceso concreto y te decimos si compensa desarrollar, automatizar o basta con lo que ya usáis.',
};

const EN_RULES: Rule[] = [
  {
    pattern: /\berp\b/,
    link: {
      href: '/custom-erp',
      label: 'Custom ERP development',
      description: 'Orders, inventory, purchasing and production in one system built around your process, with fixed scope and price.',
    },
  },
];

const EN_DEFAULT: ServiceLink = {
  href: '/services',
  label: 'Custom software development services',
  description: 'Web applications, internal systems, integrations and automation designed around how your company works.',
};

const EN_DIAGNOSTIC: ServiceLink = {
  href: '/en/diagnostico',
  label: 'Free 30-minute diagnostic',
  description: 'We review one of your processes and tell you whether it is worth building, automating or simply connecting what you already use.',
};

export function getServiceLinks(post: { title: string; tags: string[]; locale: string }): ServiceLink[] {
  const title = post.title.toLowerCase();
  const tags = post.tags.join(' ').toLowerCase();
  const isEs = post.locale === 'es';
  const rules = isEs ? ES_RULES : EN_RULES;
  const fallback = isEs ? ES_DEFAULT : EN_DEFAULT;
  // El título manda: un post sobre "software a medida" con la etiqueta "automatización"
  // debe enlazar a software a medida. Las etiquetas solo deciden si el título no lo hace.
  const byTitle = rules.find((rule) => rule.pattern.test(title));
  const titleIsGeneric = /a medida|desarrollo de software|custom software/.test(title);
  const byTags = titleIsGeneric ? undefined : rules.find((rule) => rule.pattern.test(tags));
  const service = byTitle?.link ?? byTags?.link ?? fallback;
  return [service, isEs ? ES_DIAGNOSTIC : EN_DIAGNOSTIC];
}

/** Landings de especialidad (solo ES) enlazadas desde la home y /servicios. */
export const SPECIALTY_LINKS_ES: { href: string; label: string }[] = [
  { href: '/erp-a-medida', label: 'ERP a medida' },
  { href: '/crm-a-medida', label: 'CRM a medida' },
  { href: '/desarrollo-saas', label: 'Desarrollo SaaS' },
  { href: '/desarrollo-mvp', label: 'Desarrollo de MVP' },
];
