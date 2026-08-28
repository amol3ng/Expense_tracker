import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import CategoryBadge from "../ui/CategoryBadge";
import { formatCurrency, formatDateShort } from "../../utils/format";

export default function RecentTransactions({ items }) {
  return (
    <div className="divide-y divide-line">
      {items.map((tx) => {
        const isIncome = tx.type === "income";
        return (
          <div key={tx.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
            <span
              className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                isIncome ? "bg-emerald-mist text-emerald-deep" : "bg-surface-sunk text-ink-soft"
              }`}
            >
              {isIncome ? <ArrowDownLeft size={15} /> : <ArrowUpRight size={15} />}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-ink truncate">{tx.name}</p>
              <div className="flex items-center gap-2 mt-0.5">
                {tx.category && <CategoryBadge categoryId={tx.category} />}
                <span className="text-xs text-ink-faint">{formatDateShort(tx.date)}</span>
              </div>
            </div>
            <span className={`text-sm font-semibold num shrink-0 ${isIncome ? "text-emerald-deep" : "text-ink"}`}>
              {isIncome ? "+" : "-"}
              {formatCurrency(tx.amount)}
            </span>
          </div>
        );
      })}
    </div>
  );
}
