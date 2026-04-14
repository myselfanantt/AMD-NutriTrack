"use client";

import { useState } from "react";

const CATEGORIES = ["healthy", "fast_food", "snack", "beverage", "homemade", "other"];

const CATEGORY_COLORS: Record<string, string> = {
  healthy:   "bg-emerald-500 text-white border-emerald-500",
  fast_food: "bg-red-500 text-white border-red-500",
  snack:     "bg-amber-500 text-white border-amber-500",
  beverage:  "bg-blue-500 text-white border-blue-500",
  homemade:  "bg-violet-500 text-white border-violet-500",
  other:     "bg-gray-500 text-white border-gray-500",
};

interface MealInputProps {
  onSubmit: (data: { name: string; category: string }) => Promise<void>;
}

export function MealInput({ onSubmit }: MealInputProps) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("other");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim()) return;
    setLoading(true);
    await onSubmit({ name: name.trim(), category });
    setName("");
    setLoading(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSubmit();
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Log a meal</h2>

      <input
        id="meal-name-input"
        value={name}
        onChange={e => setName(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="What did you eat? (e.g. Chicken Caesar Salad)"
        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm mb-3
                   focus:outline-none focus:ring-2 focus:ring-red-400 transition"
      />

      {/* Category selector */}
      <div className="flex gap-2 flex-wrap mb-4">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            id={`category-${cat}`}
            onClick={() => setCategory(cat)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
              category === cat
                ? CATEGORY_COLORS[cat]
                : "bg-gray-50 text-gray-600 border-gray-200 hover:border-red-300"
            }`}
          >
            {cat.replace("_", " ")}
          </button>
        ))}
      </div>

      <button
        id="submit-meal-btn"
        onClick={handleSubmit}
        disabled={loading || !name.trim()}
        className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50
                   text-white rounded-xl py-3.5 text-sm font-bold transition-colors shadow-sm
                   flex items-center justify-center gap-2 cursor-pointer"
      >
        {loading ? (
          <>
            <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Analysing your meal...
          </>
        ) : (
          "Log meal + get suggestion"
        )}
      </button>
    </div>
  );
}
