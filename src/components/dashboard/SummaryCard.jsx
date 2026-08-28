import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import Card from "../ui/Card";
import { formatCurrency } from "../../utils/format";

export default function SummaryCard({ label, value, icon: Icon, trend, trendLabel, tone = "default" }) {
  const positive = trend === "up";
  return (
    <Card className="relative overflow-hidden">
      <div className="flex items-start justify-between mb-4">
        <p className="text-sm text-ink-soft font-medium">{label}</p>
        {Icon && (
          <span className="w-8 h-8 rounded-full bg-emerald-mist text-emerald-deep flex items-center justify-center shrink-0">
            <Icon size={15} strokeWidth={2.25} />
          </span>
        )}
      </div>
      <p className={`font-display text-2xl sm:text-[26px] font-semibold num ${tone === "negative" ? "text-rose" : "text-ink"}`}>
        {formatCurrency(value)}
      </p>
      {trendLabel && (
        <div className="flex items-center gap-1 mt-2 text-xs font-medium">
          {positive ? (
            <ArrowUpRight size={13} className="text-emerald" />
          ) : (
            <ArrowDownRight size={13} className="text-rose" />
          )}
          <span className={positive ? "text-emerald-deep" : "text-rose"}>{trendLabel}</span>
        </div>
      )}
    </Card>
  );
}
