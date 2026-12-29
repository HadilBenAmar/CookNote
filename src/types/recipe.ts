export const CATEGORIES = ['entree', 'plat', 'dessert', 'petit-dejeuner', 'snack'] as const;
export type Category = (typeof CATEGORIES)[number];

export const DIFFICULTIES = ['facile', 'moyen', 'difficile'] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
}

export interface Recipe {
  id: string;
  title: string;
  category: Category;
  difficulty: Difficulty;
  durationMin: number;
  servings: number;
  image: string;
  ingredients: Ingredient[];
  steps: string[];
}

/** Données saisies dans le formulaire : l'id est généré à l'enregistrement. */
export type RecipeInput = Omit<Recipe, 'id'>;
