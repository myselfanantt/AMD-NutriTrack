import { Meal, countCategory } from "./scoring";

export function detectUserPatterns(meals: Meal[]): string[] {
  const patterns: string[] = [];
  
  if (!meals || meals.length === 0) return patterns;

  // Example pattern: high fast food consumption
  if (countCategory(meals, 'fast_food') >= 3) {
    patterns.push("Frequent fast food consumption");
  }

  // Example pattern: high snack frequency
  if (countCategory(meals, 'snack') >= 4) {
    patterns.push("High snack frequency");
  }

  return patterns;
}
