import { useState } from "react";
import { Plus, Wallet, TrendingUp } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import AddIncomeModal from "../components/dashboard/AddIncomeModal";
import { mockIncome } from "../data/income";
import { formatCurrency, formatDate } from "../utils/format";

export default function Income() {
  const [income, setIncome] = useState(mockIncome);
  const [modalOpen, setModalOpen] = useState(false);

  const total = income.reduce((sum, i) => sum + i.amount, 0);
  const thisMonth = income
    .filter((i) => i.date.startsWith("2026-08"))
    .reduce((sum, i) => sum + i.amount, 0);

  function handleAdd(entry) {
    setIncome((prev) => [entry, ...prev]);
  }

  return (
    <div>
      <PageHeader
        title="Income"
        subtitle="Every source of money coming in, in one place."
        action={
          <Button icon={Plus} onClick={() => setModalOpen(true)}>
            Add Income
          </Button>
        }
      />

      <div className="grid sm:grid-cols-2 gap-4 mb-5">
        <Card>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-ink-soft font-medium">Total income (all time)</p>
            <span className="w-8 h-8 rounded-full bg-emerald-mist text-emerald-deep flex items-center justify-center">
              <Wallet size={15} />
            </span>
          </div>
          <p className="font-display text-2xl font-semibold num">{formatCurrency(total)}</p>
        </Card>
        <Card>
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-ink-soft font-medium">This month</p>
            <span className="w-8 h-8 rounded-full bg-emerald-mist text-emerald-deep flex items-center justify-center">
              <TrendingUp size={15} />
            </span>
          </div>
          <p className="font-display text-2xl font-semibold num">{formatCurrency(thisMonth)}</p>
        </Card>
      </div>

      <Card>
        <h2 className="font-semibold mb-4">Recent income</h2>
        <div className="divide-y divide-line">
          {income.map((i) => (
            <div key={i.id} className="flex items-center justify-between gap-3 py-3.5 first:pt-0 last:pb-0">
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink truncate">{i.source}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs font-medium text-emerald-deep bg-emerald-mist px-2 py-0.5 rounded-full">
                    {i.type}
                  </span>
                  <span className="text-xs text-ink-faint">{formatDate(i.date)}</span>
                </div>
              </div>
              <span className="text-sm font-semibold num text-emerald-deep shrink-0">
                +{formatCurrency(i.amount)}
              </span>
            </div>
          ))}
        </div>
      </Card>

      <AddIncomeModal open={modalOpen} onClose={() => setModalOpen(false)} onAdd={handleAdd} />
    </div>
  );
}
