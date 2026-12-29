import type { Category } from '@/types';

export const CATEGORY_INFO: Record<Category, { label: string; icon: string }> = {
  entree: { label: 'Entrées', icon: '🥗' },
  plat: { label: 'Plats', icon: '🍝' },
  dessert: { label: 'Desserts', icon: '🍰' },
  'petit-dejeuner': { label: 'Petit-déjeuner', icon: '🥐' },
  snack: { label: 'Snacks', icon: '🥪' },
};
