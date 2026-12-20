import type { Locale } from '@/i18n/home-copy';

/**
 * Escenas ilustradas generadas con IA (Replicate) para las bandas parallax.
 * Archivos en public/images/scenes/{id}-{wide|tall}.webp; procedencia en {id}.json.
 * Son ilustraciones abstractas: no representan proyectos, clientes ni pantallas reales.
 */
export type SceneId =
  | 'home-orden'
  | 'home-sprints'
  | 'services-areas'
  | 'sam-encaje'
  | 'ia-prisma'
  | 'cto-mapa'
  | 'erp-empresa'
  | 'diag-lupa';

type SceneCopy = { eyebrow: string; statement: string; alt: string };

export type Scene = {
  id: SceneId;
  width: number;
  height: number;
  /** Dimensiones de la variante wide. focus: object-position para recortes de la variante wide. */
  focus: string;
  copy: Record<Locale, SceneCopy>;
};

export const scenes: Record<SceneId, Scene> = {
  'home-orden': {
    id: 'home-orden',
    width: 3056,
    height: 1312,
    focus: '72% 50%',
    copy: {
      es: {
        eyebrow: 'Del caos al sistema',
        statement: 'Lo que hoy vive en Excel, correo y WhatsApp, en un único flujo ordenado.',
        alt: 'Ilustración: hojas y correos dispersos recorren una línea de luz y salen ordenados como láminas de cristal.',
      },
      en: {
        eyebrow: 'From chaos to system',
        statement: 'What lives in spreadsheets, email and WhatsApp today, in one ordered flow.',
        alt: 'Illustration: scattered sheets and emails travel along a line of light and come out ordered as glass tiles.',
      },
    },
  },
  'home-sprints': {
    id: 'home-sprints',
    width: 3056,
    height: 1312,
    focus: '70% 50%',
    copy: {
      es: {
        eyebrow: 'Entregas por sprints',
        statement: 'Piezas que encajan desde la primera entrega, no un gran lanzamiento a ciegas.',
        alt: 'Ilustración: módulos de cristal encajan uno a uno sobre una base modular iluminada.',
      },
      en: {
        eyebrow: 'Delivered in sprints',
        statement: 'Pieces that fit from the first delivery, not one big blind launch.',
        alt: 'Illustration: glass modules click into place one by one on an illuminated modular base.',
      },
    },
  },
  'services-areas': {
    id: 'services-areas',
    width: 3056,
    height: 1312,
    focus: '66% 50%',
    copy: {
      es: {
        eyebrow: 'Cuatro áreas, un mismo criterio',
        statement: 'Software, integraciones, automatización y dirección técnica conectados alrededor de tu operación.',
        alt: 'Ilustración: cuatro plataformas de cristal conectadas por líneas de luz.',
      },
      en: {
        eyebrow: 'Four areas, one approach',
        statement: 'Software, integrations, automation and technical leadership connected around your operations.',
        alt: 'Illustration: four glass platforms connected by lines of light.',
      },
    },
  },
  'sam-encaje': {
    id: 'sam-encaje',
    width: 3056,
    height: 1312,
    focus: '70% 50%',
    copy: {
      es: {
        eyebrow: 'Hecho para tu proceso',
        statement: 'Una herramienta que encaja con tu forma de trabajar, y no al revés.',
        alt: 'Ilustración: una pieza de cristal con forma a medida a punto de encajar en una máquina.',
      },
      en: {
        eyebrow: 'Built for your process',
        statement: 'A tool that fits the way you work, not the other way round.',
        alt: 'Illustration: a custom-shaped glass piece about to fit into a machine.',
      },
    },
  },
  'ia-prisma': {
    id: 'ia-prisma',
    width: 3056,
    height: 1312,
    focus: '62% 50%',
    copy: {
      es: {
        eyebrow: 'Automatización con criterio',
        statement: 'La IA clasifica, extrae y ordena. Tu equipo revisa y decide.',
        alt: 'Ilustración: documentos atraviesan un núcleo de cristal y salen clasificados en tres carriles.',
      },
      en: {
        eyebrow: 'Automation with judgement',
        statement: 'AI classifies, extracts and sorts. Your team reviews and decides.',
        alt: 'Illustration: documents pass through a glass core and come out sorted into three lanes.',
      },
    },
  },
  'cto-mapa': {
    id: 'cto-mapa',
    width: 3056,
    height: 1312,
    focus: '68% 50%',
    copy: {
      es: {
        eyebrow: 'Dirección técnica',
        statement: 'Un mapa claro de tu tecnología antes de invertir en la siguiente pieza.',
        alt: 'Ilustración: maqueta de una arquitectura tecnológica con una brújula de cristal en primer plano.',
      },
      en: {
        eyebrow: 'Technical leadership',
        statement: 'A clear map of your technology before investing in the next piece.',
        alt: 'Illustration: a model of a technology landscape with a glass compass in the foreground.',
      },
    },
  },
  'erp-empresa': {
    id: 'erp-empresa',
    width: 3056,
    height: 1312,
    focus: '64% 50%',
    copy: {
      es: {
        eyebrow: 'Toda la empresa conectada',
        statement: 'Ventas, almacén, producción y facturación trabajando sobre los mismos datos.',
        alt: 'Ilustración: almacén, fábrica, oficina y reparto en miniatura conectados a un núcleo central.',
      },
      en: {
        eyebrow: 'The whole company connected',
        statement: 'Sales, warehouse, production and invoicing working on the same data.',
        alt: 'Illustration: a miniature warehouse, factory, office and delivery connected to a central core.',
      },
    },
  },
  'diag-lupa': {
    id: 'diag-lupa',
    width: 3056,
    height: 1312,
    focus: '75% 50%',
    copy: {
      es: { eyebrow: '', statement: '', alt: '' },
      en: { eyebrow: '', statement: '', alt: '' },
    },
  },
};

/** wide: escena completa (desktop y narrativa fijada); tall: recorte 3:4 centrado en el sujeto (móvil). */
export const sceneSrc = (id: SceneId, variant: 'wide' | 'tall') => `/images/scenes/${id}-${variant}.webp`;
