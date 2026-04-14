"use client";

import { useState, useEffect, useCallback } from "react";
import { MealInput } from "@/components/MealInput";
import { MealCard } from "@/components/MealCard";
import { ScoreBadge } from "@/components/ScoreBadge";
import { InsightCard } from "@/components/InsightCard";
import { calculateScore } from "@/lib/scoring";
import { getRuleBasedRecommendation } from "@/services/ruleEngine";
import type { Meal } from "@/lib/scoring";

const MOCK_USER_ID = "demo-user";
const STORAGE_KEY = "nutritrack_meals";

interface Recommendation {
  suggestion: string;
  reasoning: string;
  healthier_swap: string;
  mealName: string;
}

export default function HomePage() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [score, setScore] = useState(100);
  const [nudges, setNudges] = useState<string[]>([]);
  const [latestRec, setLatestRec] = useState<Recommendation | null>(null);
  const [loadingRec, setLoadingRec] = useState(false);

  // Load meals from localStorage on mount (mock mode)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed: Meal[] = JSON.parse(stored);
        setMeals(parsed);
        const { score: s, nudges: n } = calculateScore(parsed);
        setScore(s);
        setNudges(n);
      }
    } catch (_) {}
  }, []);

  const persistMeals = useCallback((updated: Meal[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  }, []);

  const handleMealSubmit = async ({ name, category }: { name: string; category: string }) => {
    setLoadingRec(true);

    // Optimistic: add meal immediately
    const newMeal: Meal = {
      id: `local-${Date.now()}`,
      name,
      category,
      logged_at: new Date().toISOString(),
    };
    const updatedMeals = [newMeal, ...meals];
    setMeals(updatedMeals);
    persistMeals(updatedMeals);

    // Recalculate score immediately (optimistic)
    const { score: newScore, nudges: newNudges } = calculateScore(updatedMeals);
    setScore(newScore);
    setNudges(newNudges);

    // Fetch AI recommendation
    try {
      const isMock = process.env.NEXT_PUBLIC_MOCK_MODE === "true";
      let rec;
      if (isMock) {
        // Small artificial delay so UI feels real
        await new Promise(r => setTimeout(r, 800));
        rec = getRuleBasedRecommendation(name, category);
      } else {
        const recentNames = meals.slice(0, 5).map(m => m.name);
        const res = await fetch("/api/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mealName: name, category, recentMeals: recentNames }),
        });
        rec = await res.json();
      }
      setLatestRec({ ...rec, mealName: name });
    } catch (err) {
      console.error("Recommendation error:", err);
    } finally {
      setLoadingRec(false);
    }
  };

  const recentMeals = meals.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="relative bg-red-600 rounded-3xl p-6 md:p-8 text-white overflow-hidden shadow-lg animate-fade-in">
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight mb-1">What did you eat today?</h1>
            <p className="text-red-100 font-medium">Log meals to earn health streaks.</p>
          </div>
          <div className="bg-white/20 p-2 rounded-2xl backdrop-blur-md">
            <ScoreBadge score={score} />
          </div>
        </div>
        {/* Decorative circle */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-white opacity-10 blur-3xl pointer-events-none" />
      </div>

      {/* Nudges */}
      {nudges.length > 0 && (
        <div className="space-y-2 animate-fade-in">
          {nudges.map((nudge, i) => (
            <InsightCard key={i} nudge={nudge} />
          ))}
        </div>
      )}

      {/* Meal Input */}
      <MealInput onSubmit={handleMealSubmit} />

      {/* Recommendation Card */}
      {(loadingRec || latestRec) && (
        <div className="bg-white rounded-2xl p-5 border border-red-100 shadow-lg animate-slide-in relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-red-500" />
          {loadingRec ? (
            <div className="flex items-center gap-3 font-medium text-gray-600">
              <span className="inline-block w-4 h-4 border-2 border-red-500 border-t-transparent rounded-full animate-spin" />
              Chef is analyzing your meal...
            </div>
          ) : latestRec ? (
            <div className="pl-2">
              <div className="flex items-start gap-3 mb-3">
                <div className="p-2 bg-red-50 rounded-xl text-red-600">
                  <span className="text-xl leading-none">✨</span>
                </div>
                <div>
                  <p className="text-xs text-red-600 font-bold uppercase tracking-widest mb-1">
                    Smart Swap for "{latestRec.mealName}"
                  </p>
                  <p className="text-lg font-bold text-gray-900 leading-tight mb-2">{latestRec.suggestion}</p>
                  <p className="text-sm text-gray-500 leading-relaxed">{latestRec.reasoning}</p>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-gray-500 uppercase">Try this instead</span>
                <span className="inline-flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                  {latestRec.healthier_swap} ➔
                </span>
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* Recent Meals */}
      {recentMeals.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Recent meals
          </h2>
          <div className="space-y-2">
            {recentMeals.map((meal, i) => (
              <MealCard key={meal.id ?? i} meal={meal} />
            ))}
          </div>
        </div>
      )}

      {meals.length === 0 && !loadingRec && (
        <div className="text-center py-16 text-gray-400">
          <p className="text-4xl mb-3">🍽️</p>
          <p className="text-sm">No meals logged yet. Add your first one above!</p>
        </div>
      )}
    </div>
  );
}
