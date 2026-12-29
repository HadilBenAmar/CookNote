const pad = (n: number) => String(n).padStart(2, '0');

/** Date du jour du téléphone au format AAAA-MM-JJ. */
export function today(): string {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

/** Date réelle, au format AAAA-MM-JJ, et pas dans le futur. */
export function isValidPastDate(text: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const date = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(text) && text <= today();
}

/** 2026-12-28 → 28/12/2026 */
export function formatDate(iso: string): string {
  return iso.slice(0, 10).split('-').reverse().join('/');
}
