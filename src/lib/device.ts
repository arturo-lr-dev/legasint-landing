'use client';

import { useEffect, useState } from 'react';

function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    setMatches(mql.matches);

    const onChange = (event: MediaQueryListEvent) => setMatches(event.matches);
    mql.addEventListener('change', onChange);

    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}

export function useIsMobile(): boolean {
  return useMediaQuery('(max-width: 767px)');
}

export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => setHydrated(true), []);

  return hydrated;
}

export function useIsTouch(): boolean {
  return useMediaQuery('(hover: none), (pointer: coarse)');
}

export type GpuTier = 'off' | 'lite' | 'full';

const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|software|basic render|mesa offscreen/i;

/**
 * Ejecuta `callback` cuando la página ha terminado de cargar y el navegador está
 * ocioso, para que las escenas WebGL no compitan con el primer pintado (LCP).
 * Devuelve una función para cancelar.
 */
export function whenPageIdle(callback: () => void, timeout = 2500): () => void {
  let cancelled = false;
  let idleId: number | undefined;
  let timerId: ReturnType<typeof setTimeout> | undefined;

  const schedule = () => {
    if (cancelled) return;
    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(() => !cancelled && callback(), { timeout });
    } else {
      timerId = setTimeout(() => !cancelled && callback(), 200);
    }
  };

  if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule, { once: true });

  return () => {
    cancelled = true;
    window.removeEventListener('load', schedule);
    if (idleId !== undefined) window.cancelIdleCallback(idleId);
    if (timerId !== undefined) clearTimeout(timerId);
  };
}

export function getGpuTier(): GpuTier {
  if (typeof window === 'undefined') return 'off';

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'off';

  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return 'off';
    // Sin aceleración por hardware (SwiftShader, llvmpipe…) la escena se renderiza
    // en la CPU y bloquea el hilo principal: mejor el visual estático.
    const debugInfo = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = debugInfo ? String(gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL)) : '';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    if (SOFTWARE_RENDERER.test(renderer)) return 'off';
  } catch {
    return 'off';
  }

  const isMobile = window.matchMedia('(max-width: 767px)').matches;
  const lowCores = (navigator.hardwareConcurrency ?? 8) <= 4;
  const lowMemory =
    ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) <= 4;

  if (isMobile || lowCores || lowMemory) return 'lite';

  return 'full';
}
