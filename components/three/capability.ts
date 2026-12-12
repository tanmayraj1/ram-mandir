/**
 * Whether this device should get the WebGL versions of the decorative symbols. The SVGs stay when:
 * reduced motion is on, WebGL is missing, the device reports 4 GB of memory or less, save-data is on,
 * or the browser is automated (tests and bots; opt back in with localStorage 'rm-3d' = 'on').
 */
let cached: boolean | undefined;

export const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

export function can3D(): boolean {
  if (cached !== undefined) return cached && !matchMedia(reducedMotionQuery).matches;
  cached = detect();
  return cached && !matchMedia(reducedMotionQuery).matches;
}

function detect(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  let forced = false;
  try {
    forced = localStorage.getItem('rm-3d') === 'on';
  } catch {
    /* storage blocked */
  }
  if (nav.webdriver && !forced) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory <= 4) return false;
  if (nav.connection?.saveData) return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') ?? canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}
