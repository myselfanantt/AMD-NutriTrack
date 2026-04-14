export function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 70 ? "emerald" : score >= 40 ? "amber" : "red";

  const borderClass =
    score >= 70
      ? "border-emerald-400"
      : score >= 40
      ? "border-amber-400"
      : "border-red-400";

  const textClass =
    score >= 70
      ? "text-emerald-600"
      : score >= 40
      ? "text-amber-600"
      : "text-red-600";

  const label =
    score >= 70 ? "Great" : score >= 40 ? "Fair" : "Poor";

  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={`inline-flex flex-col items-center justify-center w-24 h-24 rounded-full border-4 ${borderClass} bg-white shadow-sm`}
      >
        <span className={`text-3xl font-bold ${textClass}`}>{score}</span>
        <span className="text-xs text-gray-400">/ 100</span>
      </div>
      <span className={`text-xs font-semibold ${textClass}`}>{label}</span>
    </div>
  );
}
