import { UNITS } from '@/theme/units';
import type { Category, Difficulty, Recipe, RecipeInput } from '@/types';

export interface IngredientRow {
  name: string;
  quantity: string;
  unit: string;
}

export interface RecipeFormValues {
  title: string;
  category: Category;
  difficulty: Difficulty;
  durationMin: string;
  servings: string;
  image: string;
  ingredients: IngredientRow[];
  steps: string[];
}

export const emptyIngredient: IngredientRow = { name: '', quantity: '', unit: '' };

export function toFormValues(recipe?: Recipe): RecipeFormValues {
  if (!recipe) {
    return {
      title: '',
      category: 'plat',
      difficulty: 'facile',
      durationMin: '',
      servings: '2',
      image: '',
      ingredients: [emptyIngredient],
      steps: [''],
    };
  }
  return {
    ...recipe,
    durationMin: String(recipe.durationMin),
    servings: String(recipe.servings),
    ingredients: recipe.ingredients.map((i) => ({ ...i, quantity: String(i.quantity) })),
  };
}

/** Accepte la virgule décimale : « 1,5 ». */
const toNumber = (text: string) => Number(text.trim().replace(',', '.'));
const isPositive = (value: number) => Number.isFinite(value) && value > 0;

export function parseRecipeForm(
  values: RecipeFormValues,
): { ok: true; input: RecipeInput } | { ok: false; errors: string[] } {
  // Les lignes entièrement vides sont ignorées.
  const rows = values.ingredients.filter((i) => i.name.trim() !== '' || i.quantity.trim() !== '');
  const ingredients = rows.map((i) => ({ name: i.name.trim(), quantity: toNumber(i.quantity), unit: i.unit.trim() }));
  const steps = values.steps.map((s) => s.trim()).filter((s) => s !== '');
  const durationMin = toNumber(values.durationMin);
  const servings = toNumber(values.servings);

  const errors: string[] = [];
  if (!values.title.trim()) errors.push('Le titre est obligatoire.');
  if (!isPositive(durationMin)) errors.push('La durée doit être un nombre supérieur à 0.');
  if (!Number.isInteger(servings) || servings < 1 || servings > 8) errors.push('Le nombre de personnes va de 1 à 8.');
  if (ingredients.length === 0) errors.push('Ajoutez au moins un ingrédient.');
  if (ingredients.some((i) => !i.name || !isPositive(i.quantity))) {
    errors.push('Chaque ingrédient a un nom et une quantité supérieure à 0.');
  }
  if (ingredients.some((i) => !UNITS.some((unit) => unit === i.unit))) {
    errors.push('Choisissez une unité pour chaque ingrédient.');
  }
  if (steps.length === 0) errors.push('Ajoutez au moins une étape.');

  if (errors.length > 0) return { ok: false, errors };
  return {
    ok: true,
    input: {
      title: values.title.trim(),
      category: values.category,
      difficulty: values.difficulty,
      durationMin,
      servings,
      image: values.image,
      ingredients,
      steps,
    },
  };
}
