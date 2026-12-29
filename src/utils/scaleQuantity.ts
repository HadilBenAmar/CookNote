/** Recalcule une quantité pour un autre nombre de personnes (2 décimales au maximum). */
export function scaleQuantity(quantity: number, fromServings: number, toServings: number): number {
  if (fromServings <= 0) return quantity;
  return Math.round((quantity * toServings * 100) / fromServings) / 100;
}
