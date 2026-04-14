const SWAP_MAP: Record<string, { suggestion: string; reasoning: string; healthier_swap: string }> = {
  fast_food: { suggestion: "Try a grilled chicken wrap instead", reasoning: "Reduces saturated fat by ~60% while maintaining protein", healthier_swap: "Grilled chicken wrap" },
  snack:     { suggestion: "Swap for a handful of mixed nuts", reasoning: "Provides healthy fats and protein for sustained energy", healthier_swap: "Mixed nuts (30g)" },
  beverage:  { suggestion: "Replace with sparkling water + lemon", reasoning: "Eliminates added sugar while keeping the refreshing feeling", healthier_swap: "Sparkling water with lemon" },
};

export function getRuleBasedRecommendation(mealName: string, category: string) {
  return SWAP_MAP[category] ?? {
    suggestion: "Try adding a serving of vegetables to this meal",
    reasoning: "Increases fibre and micronutrient intake",
    healthier_swap: "Steamed vegetables (side portion)"
  };
}
