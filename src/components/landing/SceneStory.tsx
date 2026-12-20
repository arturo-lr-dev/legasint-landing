'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionStyle, type MotionValue } from 'framer-motion';
import type { Locale } from '@/i18n/home-copy';
import { sceneSrc, scenes, type SceneId } from '@/data/scenes';
import { useMotionEnabled } from './motion';

type Step = { label: string; title: string; text: string };

const storyCopy: Record<Locale, { aria: string; steps: Step[] }> = {
  es: {
    aria: 'Del trabajo disperso a un sistema en marcha',
    steps: [
      { label: '01', title: 'Trabajo disperso', text: 'Pedidos en Excel, avisos por WhatsApp y documentos perdidos en el correo.' },
      { label: '02', title: 'Fuentes conectadas', text: 'Cada dato entra una sola vez y viaja solo hasta donde se necesita.' },
      { label: '03', title: 'Sistema en marcha', text: 'Tu equipo trabaja sobre un único flujo ordenado y sabe qué toca después.' },
    ],
  },
  en: {
    aria: 'From scattered work to a running system',
    steps: [
      { label: '01', title: 'Scattered work', text: 'Orders in spreadsheets, updates on WhatsApp and documents lost in email.' },
      { label: '02', title: 'Connected sources', text: 'Each piece of data is entered once and travels on its own to where it is needed.' },
      { label: '03', title: 'System running', text: 'Your team works on one ordered flow and knows what comes next.' },
    ],
  },
};

function StoryStep({ step, index, total, progress }: { step: Step; index: number; total: number; progress: MotionValue<number> }) {
  const slot = 1 / total;
  const start = index * slot;
  const end = start + slot;
  const fade = slot * 0.22;
  const isFirst = index === 0;
  const isLast = index === total - 1;
  const opacity = useTransform(
    progress,
    [start - fade, start + fade, end - fade, end + fade],
    [isFirst ? 1 : 0, 1, 1, isLast ? 1 : 0]
  );
  const y = useTransform(progress, [start - fade, start + fade, end - fade, end + fade], [isFirst ? 0 : 36, 0, 0, isLast ? 0 : -36]);

  return (
    <motion.li className="dispatch-scene-story__step" style={{ opacity, y }}>
      <span className="dispatch-scene-story__label">{step.label}</span>
      <h3 className="dispatch-display">{step.title}</h3>
      <p>{step.text}</p>
    </motion.li>
  );
}

/**
 * Narrativa fijada (sticky) con scrubbing: la escena se recorre con el scroll
 * de izquierda (caos) a derecha (orden) mientras cambian los pasos.
 * La altura (340svh) y el sticky se reservan en CSS con prefers-reduced-motion: no-preference,
 * para que la página no cambie de altura al hidratar. Con movimiento reducido se muestra
 * como banda estática con los tres pasos en columnas.
 */
export default function SceneStory({ id, locale }: { id: SceneId; locale: Locale }) {
  const enabled = useMotionEnabled();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  // Paneo con transform (no repinta): --pan va de 0 (caos, izquierda) a 1 (orden, derecha)
  const pan = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const scene = scenes[id];
  const copy = storyCopy[locale];

  return (
    <section
      ref={ref}
      className={`dispatch-scene-story${enabled ? ' is-animated' : ''}`}
      aria-label={copy.aria}
    >
      <div className="dispatch-scene-story__sticky">
        <motion.div
          className="dispatch-scene-story__media"
          style={enabled ? ({ scale, '--pan': pan } as unknown as MotionStyle) : undefined}
          aria-hidden="true"
        >
          <img src={sceneSrc(id, 'wide')} width={scene.width} height={scene.height} alt="" loading="lazy" decoding="async" />
        </motion.div>
        <div className="dispatch-container dispatch-scene-story__copy">
          <ol>
            {copy.steps.map((step, index) =>
              enabled ? (
                <StoryStep key={step.label} step={step} index={index} total={copy.steps.length} progress={scrollYProgress} />
              ) : (
                <li key={step.label} className="dispatch-scene-story__step">
                  <span className="dispatch-scene-story__label">{step.label}</span>
                  <h3 className="dispatch-display">{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              )
            )}
          </ol>
          {enabled && (
            <div className="dispatch-scene-story__progress" aria-hidden="true">
              <motion.span style={{ scaleX: bar }} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
