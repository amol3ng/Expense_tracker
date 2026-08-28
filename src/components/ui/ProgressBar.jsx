export default function ProgressBar({ value, max, color = "#0F8A5F", trackClassName = "", height = "h-2" }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const over = value > max;
  return (
    <div className={`w-full ${height} rounded-full bg-surface-sunk overflow-hidden ${trackClassName}`}>
      <div
        className="h-full rounded-full transition-all duration-500 ease-out"
        style={{ width: `${pct}%`, backgroundColor: over ? "#C04D4D" : color }}
      />
    </div>
  );
}
