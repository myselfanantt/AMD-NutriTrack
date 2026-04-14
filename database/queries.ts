import { createClient } from "@/lib/supabase";
import type { Meal } from "@/lib/scoring";

// ─── Meals ──────────────────────────────────────────────────────────────────

export async function getMeals(userId: string): Promise<Meal[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("meals")
    .select("*")
    .eq("user_id", userId)
    .order("logged_at", { ascending: false })
    .limit(50);

  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function insertMeal(
  meal: Omit<Meal, "id" | "logged_at">
): Promise<Meal> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("meals")
    .insert(meal)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

// ─── Health Scores ───────────────────────────────────────────────────────────

export async function getScoreHistory(
  userId: string,
  limit = 7
): Promise<{ score: number; calculated_at: string }[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("health_scores")
    .select("score, calculated_at")
    .eq("user_id", userId)
    .order("calculated_at", { ascending: false })
    .limit(limit);

  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function insertScore(
  userId: string,
  score: number
): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase
    .from("health_scores")
    .insert({ user_id: userId, score });

  if (error) throw new Error(error.message);
}

// ─── Recommendations ─────────────────────────────────────────────────────────

export async function getRecommendations(mealId: string) {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("recommendations")
    .select("*")
    .eq("meal_id", mealId);

  if (error) throw new Error(error.message);
  return data ?? [];
}
