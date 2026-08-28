import { useState } from "react";
import { Plus, AlertTriangle } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import ProgressBar from "../components/ui/ProgressBar";
import CreateBudgetModal from "../components/budgets/CreateBudgetModal";
import { mockBudgets, monthlyBudgetTotal } from "../data/budgets";
import { categoryById } from "../data/categories";
import { formatCurrency } from "../utils/format";

export default function Budgets() {
  const [budgets, setBudgets] = useState(mockBudgets);
  const [modalOpen, setModalOpen] = useState(false);

  const spent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const remaining = monthlyBudgetTotal - spent;

  function handleCreate(budget) {
    setBudgets((prev) => [budget, ...prev]);
  }

  return (
    <div>
      <PageHeader
        title="Budgets"
        subtitle="Set a limit per category and watch it in real time."
        action={
          <Button icon={Plus} onClick={() => setModalOpen(true)}>
            Create Budget
          </Button>
        }
      />

      <div className="grid sm:grid-cols-3 gap-4 mb-6">
        <Card>
          <p className="text-sm text-ink-soft font-medium mb-2">Monthly budget</p>
          <p className="font-display text-2xl font-semibold num">{formatCurrency(monthlyBudgetTotal)}</p>
        </Card>
        <Card>
          <p className="text-sm text-ink-soft font-medium mb-2">Spent so far</p>
          <p className="font-display text-2xl font-semibold num">{formatCurrency(spent)}</p>
        </Card>
        <Card>
          <p className="text-sm text-ink-soft font-medium mb-2">Remaining</p>
          <p className={`font-display text-2xl font-semibold num ${remaining < 0 ? "text-rose" : "text-emerald-deep"}`}>
            {formatCurrency(remaining)}
          </p>
        </Card>
      </div>

      <Card>
        <h2 className="font-semibold mb-5">Category budgets</h2>
        <div className="space-y-6">
          {budgets.map((b) => {
            const cat = categoryById[b.category];
            const over = b.spent > b.limit;
            const pct = Math.round((b.spent / b.limit) * 100);
            return (
              <div key={b.id}>
                <div className="flex items-center justify-between mb-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-ink">{cat.label}</span>
                    {over && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-rose bg-rose-mist px-2 py-0.5 rounded-full">
                        <AlertTriangle size={11} /> Over budget
                      </span>
                    )}
                  </div>
                  <span className="text-ink-soft num">
                    {formatCurrency(b.spent)} / {formatCurrency(b.limit)}{" "}
                    <span className="text-ink-faint">({pct}%)</span>
                  </span>
                </div>
                <ProgressBar value={b.spent} max={b.limit} color={cat.color} height="h-2.5" />
              </div>
            );
          })}
        </div>
      </Card>

      <CreateBudgetModal open={modalOpen} onClose={() => setModalOpen(false)} onCreate={handleCreate} />
    </div>
  );
}
