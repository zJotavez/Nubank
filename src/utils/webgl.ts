export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined') return false;

  // Allow explicit preview/testing of fallback mode via ?fallback=1
  const params = new URLSearchParams(window.location.search);
  if (params.get('fallback') === '1') return false;

  try {
    const canvas = document.createElement('canvas');
    const context =
      canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false });
    return Boolean(context);
  } catch {
    return false;
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get('reducedMotion') === '1') return true;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
