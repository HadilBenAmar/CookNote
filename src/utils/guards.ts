import { CATEGORIES, DIFFICULTIES, type Ingredient, type Recipe } from '@/types';

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isPositiveNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value > 0;
}

function isIngredient(value: unknown): value is Ingredient {
  return (
    isObject(value) &&
    typeof value.name === 'string' &&
    isPositiveNumber(value.quantity) &&
    typeof value.unit === 'string'
  );
}

export function isRecipe(value: unknown): value is Recipe {
  return (
    isObject(value) &&
    typeof value.id === 'string' &&
    typeof value.title === 'string' &&
    CATEGORIES.some((category) => category === value.category) &&
    DIFFICULTIES.some((difficulty) => difficulty === value.difficulty) &&
    isPositiveNumber(value.durationMin) &&
    isPositiveNumber(value.servings) &&
    typeof value.image === 'string' &&
    Array.isArray(value.ingredients) &&
    value.ingredients.every(isIngredient) &&
    Array.isArray(value.steps) &&
    value.steps.every((step) => typeof step === 'string')
  );
}
