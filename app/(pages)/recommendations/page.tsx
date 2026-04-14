"use client";

import { useState, useEffect } from "react";
import { getRuleBasedRecommendation } from "@/services/ruleEngine";
import type { Meal } from "@/lib/scoring";
import Link from "next/link";

const STORAGE_KEY = "nutritrack_meals";
const ALL_CATEGORIES = ["all", "healthy", "fast_food", "snack", "beverage", "homemade", "other"];

const CATEGORY_COLORS: Record<string, string> = {
  healthy:   "bg-emerald-100 text-emerald-700",
  fast_food: "bg-red-100 text-red-700",
  snack:     "bg-amber-100 text-amber-700",
  beverage:  "bg-blue-100 text-blue-700",
  homemade:  "bg-violet-100 text-violet-700",
  other:     "bg-gray-100 text-gray-700",
};

interface RecommendationEntry {
  meal: Meal;
  rec: { suggestion: string; reasoning: string; healthier_swap: string };
}

export default function RecommendationsPage() {
  const [entries, setEntries] = useState<RecommendationEntry[]>([]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const meals: Meal[] = JSON.parse(stored);
        const built: RecommendationEntry[] = meals.map(meal => ({
          meal,
          rec: getRuleBasedRecommendation(meal.name, meal.category),
        }));
        setEntries(built);
      }
    } catch (_) {}
  }, []);

  const filtered =
    filter === "all" ? entries : entries.filter(e => e.meal.category === filter);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Recommendations</h1>
        <p className="text-sm text-gray-500 mt-1">
          AI-powered healthier swaps for every meal you&apos;ve logged.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap">
        {ALL_CATEGORIES.map(cat => (
          <button
            key={cat}
            id={`filter-${cat}`}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
              filter === cat
                ? "bg-red-600 text-white border-red-600 shadow-sm"
                : "bg-white text-gray-600 border-gray-200 hover:border-red-300"
            }`}
          >
            {cat === "all" ? "All" : cat.replace("_", " ")}
          </button>
        ))}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-4xl mb-3">💡</p>
          <p className="text-sm font-medium">
            {entries.length === 0
              ? "Log your first meal to get a recommendation"
              : "No meals in this category yet."}
          </p>
          <Link
            href="/"
            className="mt-4 inline-block bg-red-600 text-white text-sm px-6 py-2.5 rounded-xl font-bold shadow-md hover:bg-red-700 hover:shadow-lg transition-all"
          >
            Log a meal →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((entry, i) => {
            const timeStr = entry.meal.logged_at
              ? new Date(entry.meal.logged_at).toLocaleDateString([], {
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })
              : "";

            return (
              <div
                key={entry.meal.id ?? i}
                className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm animate-fade-in"
              >
                {/* Original meal */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <p className="text-xs text-gray-400 mb-0.5">{timeStr}</p>
                    <p className="font-semibold text-gray-800">{entry.meal.name}</p>
                  </div>
                  <span
                    className={`text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${
                      CATEGORY_COLORS[entry.meal.category] ?? "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {entry.meal.category.replace("_", " ")}
                  </span>
                </div>

                {/* Arrow */}
                <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                  <span className="text-lg">↓</span>
                  <span>Suggested swap</span>
                </div>

                {/* Recommendation */}
                <div className="bg-red-50 rounded-xl p-4 border border-red-100/50">
                  <p className="text-sm font-bold text-red-900 mb-1">
                    {entry.rec.suggestion}
                  </p>
                  <p className="text-xs text-red-800/80 mb-3">{entry.rec.reasoning}</p>
                  <span className="inline-flex items-center gap-1 bg-white text-red-700 text-xs font-bold px-3 py-1.5 rounded-full border border-red-200 shadow-sm">
                    ➔ Try this: {entry.rec.healthier_swap}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
