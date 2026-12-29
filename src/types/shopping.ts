import type { Ingredient, Recipe } from './recipe';

export interface ShoppingItem extends Ingredient {
  id: string;
  recipeId: Recipe['id'];
  recipeTitle: Recipe['title'];
  checked: boolean;
}
