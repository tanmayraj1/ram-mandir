/** A placeholder is any string the temple still has to supply. It always starts with `[`. */
export type Placeholder = `[${string}]`;

export function isPlaceholder(value: unknown): value is Placeholder {
  return typeof value === 'string' && value.trimStart().startsWith('[');
}

/** Returns the value, or `fallback` when the value is still a placeholder. */
export function known<T>(value: T | Placeholder, fallback: T): T {
  return isPlaceholder(value) ? fallback : (value as T);
}
