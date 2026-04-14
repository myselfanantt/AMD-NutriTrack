export type Meal = {
  id?: string;
  user_id?: string;
  name: string;
  category: string;
  calories?: number;
  logged_at?: string;
  notes?: string;
};

const CATEGORY_SCORES: Record<string, number> = {
  healthy:   90,
  homemade:  80,
  snack:     55,
  beverage:  50,
  other:     60,
  fast_food: 25,
};

const PENALTY_RULES = [
  { condition: (meals: Meal[]) => countCategory(meals, 'fast_food') >= 3,  penalty: 15, nudge: "You've had fast food 3+ times this week. Try swapping one meal for a home-cooked option." },
  { condition: (meals: Meal[]) => countCategory(meals, 'snack')     >= 4,  penalty: 10, nudge: "High snack frequency detected. Consider structured meals to reduce grazing." },
  { condition: (meals: Meal[]) => countCategory(meals, 'beverage')  >= 3,  penalty:  8, nudge: "3+ sugary drinks logged today. Water or herbal tea are great alternatives." },
];

export function calculateScore(meals: Meal[]): { score: number; nudges: string[] } {
  if (!meals.length) return { score: 100, nudges: [] };

  const base = meals.reduce((sum, m) => sum + (CATEGORY_SCORES[m.category] ?? 60), 0) / meals.length;

  let totalPenalty = 0;
  const nudges: string[] = [];

  for (const rule of PENALTY_RULES) {
    if (rule.condition(meals)) {
      totalPenalty += rule.penalty;
      nudges.push(rule.nudge);
    }
  }

  return {
    score: Math.max(0, Math.min(100, Math.round(base - totalPenalty))),
    nudges,
  };
}

export function countCategory(meals: Meal[], cat: string) {
  return meals.filter(m => m.category === cat).length;
}
