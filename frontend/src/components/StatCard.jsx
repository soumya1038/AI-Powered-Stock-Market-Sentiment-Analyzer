function StatCard({ label, value, tone = "neutral" }) {
  const toneClass = {
    positive: "text-emerald-700",
    neutral: "text-slate-700",
    negative: "text-red-700"
  }[tone];

  return (
    <div className="rounded-md border border-line bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold text-muted">{label}</p>
      <p className={`mt-2 text-3xl font-semibold tracking-normal ${toneClass}`}>{value}</p>
    </div>
  );
}

export default StatCard;

