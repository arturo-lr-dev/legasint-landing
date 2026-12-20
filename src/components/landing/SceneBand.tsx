'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionStyle } from 'framer-motion';
import type { Locale } from '@/i18n/home-copy';
import { sceneSrc, scenes, type SceneId } from '@/data/scenes';
import { useMotionEnabled } from './motion';

function SceneImage({ id, alt, eager = false }: { id: SceneId; alt: string; eager?: boolean }) {
  const scene = scenes[id];
  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={sceneSrc(id, 'tall')} />
      <img
        src={sceneSrc(id, 'wide')}
        width={scene.width}
        height={scene.height}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        style={{ objectPosition: scene.focus }}
      />
    </picture>
  );
}

function useSceneParallax<T extends HTMLElement>(range: number) {
  const ref = useRef<T>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${range}%`, `${range}%`]);
  return { ref, y, progress: scrollYProgress };
}

/**
 * Banda ilustrada a todo el ancho con parallax vertical suave (solo transform).
 * Sin movimiento reducido o antes de hidratar, la imagen queda estática.
 */
export function SceneBand({ id, locale }: { id: SceneId; locale: Locale }) {
  const enabled = useMotionEnabled();
  const { ref, y, progress } = useSceneParallax<HTMLElement>(9);
  // Capa de texto a otra velocidad (parallax por capas)
  const copyY = useTransform(progress, [0, 1], [48, -48]);
  // Tipografía reactiva: la frase se rellena de color al cruzar el viewport
  const fill = useTransform(progress, [0.18, 0.55], ['0%', '100%']);
  const copy = scenes[id].copy[locale];

  return (
    <figure ref={ref} className={`dispatch-scene-band${enabled ? ' is-animated' : ''}`}>
      <motion.div className="dispatch-scene-band__media" style={enabled ? { y } : undefined}>
        <SceneImage id={id} alt={copy.alt} />
      </motion.div>
      {copy.statement && (
        <motion.figcaption className="dispatch-container dispatch-scene-band__copy" style={enabled ? { y: copyY } : undefined}>
          <span className="dispatch-scene-band__eyebrow">{copy.eyebrow}</span>
          <motion.span
            className="dispatch-scene-band__statement dispatch-display"
            style={enabled ? ({ '--fill': fill } as unknown as MotionStyle) : undefined}
          >
            {copy.statement}
          </motion.span>
        </motion.figcaption>
      )}
    </figure>
  );
}

/** Fondo ilustrado decorativo para secciones oscuras (p. ej. diagnóstico). */
export function SceneBackdrop({ id }: { id: SceneId }) {
  const enabled = useMotionEnabled();
  const { ref, y } = useSceneParallax<HTMLDivElement>(5);

  return (
    <div ref={ref} className="dispatch-scene-backdrop" aria-hidden="true">
      <motion.div className="dispatch-scene-backdrop__media" style={enabled ? { y } : undefined}>
        <SceneImage id={id} alt="" eager />
      </motion.div>
    </div>
  );
}
