"use client";

import { useState, useEffect } from "react";
import { TrendChart } from "@/components/TrendChart";
import { InsightCard } from "@/components/InsightCard";
import { ScoreBadge } from "@/components/ScoreBadge";
import { calculateScore, countCategory } from "@/lib/scoring";
import Link from "next/link";
import type { Meal } from "@/lib/scoring";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

const STORAGE_KEY = "nutritrack_meals";

const CATEGORY_CHART_COLORS: Record<string, string> = {
  healthy:   "#10b981",
  fast_food: "#ef4444",
  snack:     "#f59e0b",
  beverage:  "#3b82f6",
  homemade:  "#8b5cf6",
  other:     "#6b7280",
};

const ALL_CATS = ["healthy", "fast_food", "snack", "beverage", "homemade", "other"];

export default function DashboardPage() {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [score, setScore] = useState(100);
  const [nudges, setNudges] = useState<string[]>([]);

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

  // Build a mock weekly trend from meals (group by date, pick latest score per day)
  const trendData = (() => {
    if (!meals.length) return [];
    const byDay: Record<string, Meal[]> = {};
    meals.forEach(m => {
      const day = m.logged_at
        ? new Date(m.logged_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })
        : "Unknown";
      if (!byDay[day]) byDay[day] = [];
      byDay[day].push(m);
    });
    return Object.entries(byDay)
      .slice(-7)
      .map(([date, dayMeals]) => ({
        date,
        score: calculateScore(dayMeals).score,
      }));
  })();

  // Category breakdown
  const categoryData = ALL_CATS
    .map(cat => ({
      name: cat.replace("_", " "),
      count: countCategory(meals, cat),
      color: CATEGORY_CHART_COLORS[cat],
    }))
    .filter(c => c.count > 0);

  // Summary stats
  const totalMeals = meals.length;
  const mostFreqCat =
    categoryData.length > 0
      ? categoryData.reduce((a, b) => (a.count >= b.count ? a : b)).name
      : "—";
  const bestScore =
    trendData.length > 0 ? Math.max(...trendData.map(d => d.score)) : score;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Your week at a glance.</p>
        </div>
        <ScoreBadge score={score} />
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Total Meals", value: totalMeals, icon: "🍽️" },
          { label: "Most Frequent", value: mostFreqCat, icon: "📊" },
          { label: "Best Day Score", value: bestScore, icon: "🏆" },
        ].map(stat => (
          <div
            key={stat.label}
            className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm text-center"
          >
            <p className="text-2xl mb-1">{stat.icon}</p>
            <p className="text-xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Score Trend */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
        <h2 className="text-sm font-semibold text-gray-700 mb-4">Health Score Trend</h2>
        <TrendChart data={trendData} />
      </div>

      {/* Category Breakdown */}
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
        <h2 className="text-sm font-semibold text-gray-700 mb-4">Meal Categories This Week</h2>
        {categoryData.length > 0 ? (
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={categoryData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: "#9ca3af" }} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} allowDecimals={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "12px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {categoryData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-sm text-gray-400 text-center py-8">
            No meal data yet. Log some meals first!
          </p>
        )}
      </div>

      {/* Nudges */}
      {nudges.length > 0 && (
        <div className="space-y-2">
          <h2 className="text-sm font-semibold text-gray-700">Insights This Week</h2>
          {nudges.map((nudge, i) => (
            <InsightCard key={i} nudge={nudge} />
          ))}
        </div>
      )}

      {/* CTA */}
      <div className="bg-red-600 rounded-2xl p-5 text-white text-center shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/food-pattern.png')] opacity-10 bg-repeat" />
        <div className="relative z-10">
          <p className="font-bold text-xl tracking-tight mb-1">Ready to log today&apos;s meals?</p>
          <p className="text-red-100 font-medium text-sm mb-5">Keep your healthy streak going strong!</p>
          <Link
            href="/"
            className="inline-block bg-white text-red-600 font-bold px-8 py-3 rounded-xl text-sm shadow-md hover:bg-gray-50 hover:shadow-lg transition-all"
          >
            Log today&apos;s meals →
          </Link>
        </div>
      </div>
    </div>
  );
}
