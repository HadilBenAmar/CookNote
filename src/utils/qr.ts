/** Renvoie l'identifiant contenu dans « cooknote://recipe/{id} », sinon null. */
export function parseRecipeQr(value: string): string | null {
  return /^cooknote:\/\/recipe\/([\w-]+)$/.exec(value.trim())?.[1] ?? null;
}
