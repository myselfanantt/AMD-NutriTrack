export function InsightCard({ nudge }: { nudge: string }) {
  return (
    <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-800 flex gap-3 items-start animate-fade-in">
      <span className="text-base mt-0.5">⚡</span>
      <p>{nudge}</p>
    </div>
  );
}
