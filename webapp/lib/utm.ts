export const UTM_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
] as const;

export type UtmKey = (typeof UTM_KEYS)[number];
export type UtmParams = Partial<Record<UtmKey, string>>;

const STORAGE_KEY = 'utm_params';

function readFromUrl(): UtmParams {
  const params = new URLSearchParams(window.location.search);
  const found: UtmParams = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key)?.trim();
    if (value) found[key] = value;
  }
  return found;
}

function readFromStorage(): UtmParams {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as UtmParams) : {};
  } catch {
    return {};
  }
}

/** Guarda as UTMs da URL atual (se houver) para sobreviver à navegação. */
export function captureUtms(): void {
  const fromUrl = readFromUrl();
  if (Object.keys(fromUrl).length === 0) return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(fromUrl));
  } catch {
    // storage indisponível: seguimos só com a URL
  }
}

/** UTMs da URL atual; se não houver, as guardadas na sessão. */
export function getUtms(): UtmParams {
  const fromUrl = readFromUrl();
  return Object.keys(fromUrl).length > 0 ? fromUrl : readFromStorage();
}
