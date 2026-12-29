import data from '../../assets/data/recipes.json';
import type { Category, Recipe } from '@/types';
import { isRecipe } from '@/utils/guards';
import { normalize } from '@/utils/text';

export class RecipeNotFoundError extends Error {
  constructor(public readonly recipeId: string) {
    super(`Recette introuvable : ${recipeId}`);
    this.name = 'RecipeNotFoundError';
  }
}

let simulateErrors = false;
let requestCount = 0;

export function setSimulateErrors(enabled: boolean): void {
  simulateErrors = enabled;
  requestCount = 0;
}

/** Imite une vraie source de données : délai de 300 à 800 ms, 1 échec sur 3 si demandé. */
async function request(): Promise<Recipe[]> {
  await new Promise<void>((resolve) => setTimeout(resolve, 300 + Math.random() * 500));
  requestCount += 1;
  if (simulateErrors && requestCount % 3 === 0) {
    throw new Error('Erreur simulée. Veuillez réessayer.');
  }
  const raw: unknown[] = data;
  return raw.filter(isRecipe);
}

export function getAll(): Promise<Recipe[]> {
  return request();
}

export async function getById(id: string): Promise<Recipe> {
  const recipe = (await request()).find((r) => r.id === id);
  if (!recipe) throw new RecipeNotFoundError(id);
  return recipe;
}

export async function getByCategory(category: Category): Promise<Recipe[]> {
  return (await request()).filter((r) => r.category === category);
}

export async function search(text: string): Promise<Recipe[]> {
  const query = normalize(text);
  return (await request()).filter(
    (r) =>
      normalize(r.title).includes(query) ||
      r.ingredients.some((i) => normalize(i.name).includes(query)),
  );
}

export async function getRandom(): Promise<Recipe> {
  const recipes = await request();
  const recipe = recipes[Math.floor(Math.random() * recipes.length)];
  if (!recipe) throw new RecipeNotFoundError('aléatoire');
  return recipe;
}
