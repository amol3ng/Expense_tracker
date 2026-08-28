import { Trash2 } from "lucide-react";
import CategoryBadge from "../ui/CategoryBadge";
import { formatCurrency, formatDate } from "../../utils/format";

export default function ExpenseTable({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return (
      <div className="py-16 text-center text-ink-soft text-sm">
        No expenses match your filters. Try clearing search or filters.
      </div>
    );
  }

  return (
    <>
      {/* Desktop table */}
      <table className="w-full hidden sm:table">
        <thead>
          <tr className="text-left text-xs font-medium text-ink-faint border-b border-line">
            <th className="pb-3 font-medium">Name</th>
            <th className="pb-3 font-medium">Category</th>
            <th className="pb-3 font-medium">Date</th>
            <th className="pb-3 font-medium">Notes</th>
            <th className="pb-3 font-medium text-right">Amount</th>
            <th className="pb-3 font-medium w-10"></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {expenses.map((e) => (
            <tr key={e.id} className="text-sm group">
              <td className="py-3.5 font-medium text-ink">{e.name}</td>
              <td className="py-3.5">
                <CategoryBadge categoryId={e.category} />
              </td>
              <td className="py-3.5 text-ink-soft">{formatDate(e.date)}</td>
              <td className="py-3.5 text-ink-faint max-w-[180px] truncate">{e.notes || "—"}</td>
              <td className="py-3.5 text-right font-semibold num">{formatCurrency(e.amount)}</td>
              <td className="py-3.5 text-right">
                <button
                  onClick={() => onDelete(e.id)}
                  aria-label={`Delete ${e.name}`}
                  className="p-1.5 rounded-full text-ink-faint opacity-0 group-hover:opacity-100 hover:text-rose hover:bg-rose-mist transition-all"
                >
                  <Trash2 size={15} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile cards */}
      <div className="sm:hidden divide-y divide-line">
        {expenses.map((e) => (
          <div key={e.id} className="py-3.5 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-medium text-sm text-ink truncate">{e.name}</p>
              <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                <CategoryBadge categoryId={e.category} />
                <span className="text-xs text-ink-faint">{formatDate(e.date)}</span>
              </div>
              {e.notes && <p className="text-xs text-ink-faint mt-1">{e.notes}</p>}
            </div>
            <div className="flex flex-col items-end gap-2 shrink-0">
              <span className="font-semibold num text-sm">{formatCurrency(e.amount)}</span>
              <button
                onClick={() => onDelete(e.id)}
                aria-label={`Delete ${e.name}`}
                className="p-1 text-ink-faint hover:text-rose"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
