import { Meal } from "@/lib/scoring";

const CATEGORY_COLORS: Record<string, string> = {
  healthy:   "bg-emerald-100 text-emerald-700",
  fast_food: "bg-red-100 text-red-700",
  snack:     "bg-amber-100 text-amber-700",
  beverage:  "bg-blue-100 text-blue-700",
  homemade:  "bg-violet-100 text-violet-700",
  other:     "bg-gray-100 text-gray-700",
};

interface MealCardProps {
  meal: Meal;
}

export function MealCard({ meal }: MealCardProps) {
  const timeStr = meal.logged_at
    ? new Date(meal.logged_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "";

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl border border-gray-100 gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 flex-shrink-0">
          🍽
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-gray-800 truncate">{meal.name}</p>
          <p className="text-xs text-gray-400">{timeStr}</p>
        </div>
      </div>
      <span
        className={`text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${
          CATEGORY_COLORS[meal.category] ?? "bg-gray-100 text-gray-700"
        }`}
      >
        {meal.category.replace("_", " ")}
      </span>
    </div>
  );
}
