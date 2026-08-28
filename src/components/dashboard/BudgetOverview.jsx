import ProgressBar from "../ui/ProgressBar";
import { categoryById } from "../../data/categories";
import { formatCurrency } from "../../utils/format";

export default function BudgetOverview({ budgets }) {
  return (
    <div className="space-y-4">
      {budgets.map((b) => {
        const cat = categoryById[b.category];
        return (
          <div key={b.id}>
            <div className="flex items-center justify-between mb-1.5 text-sm">
              <span className="font-medium text-ink">{cat.label}</span>
              <span className="text-ink-soft num">
                {formatCurrency(b.spent)} / {formatCurrency(b.limit)}
              </span>
            </div>
            <ProgressBar value={b.spent} max={b.limit} color={cat.color} />
          </div>
        );
      })}
    </div>
  );
}
