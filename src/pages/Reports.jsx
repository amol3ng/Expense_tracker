import { Download, FileText } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import IncomeExpenseChart from "../components/charts/IncomeExpenseChart";
import CategoryDonut from "../components/charts/CategoryDonut";
import SavingsTrendChart from "../components/charts/SavingsTrendChart";
import { monthlySpending, mockCategoryTotals } from "../data/transactions";
import { formatCurrency } from "../utils/format";

const savingsTrend = [
  { month: "Mar", savings: 2100 },
  { month: "Apr", savings: 2600 },
  { month: "May", savings: 1900 },
  { month: "Jun", savings: 3400 },
  { month: "Jul", savings: 3100 },
  { month: "Aug", savings: 4500 },
];

const topCategories = [...mockCategoryTotals].sort((a, b) => b.value - a.value);

export default function Reports() {
  return (
    <div>
      <PageHeader
        title="Reports"
        subtitle="A closer look at income, spending, and saving trends."
        action={
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" icon={FileText}>
              Export PDF
            </Button>
            <Button variant="secondary" size="sm" icon={Download}>
              Export CSV
            </Button>
          </div>
        }
      />

      <Card className="mb-5">
        <h2 className="font-semibold mb-1">Income vs expenses</h2>
        <p className="text-sm text-ink-faint mb-2">Last 6 months</p>
        <IncomeExpenseChart data={monthlySpending} />
      </Card>

      <div className="grid lg:grid-cols-[1fr_1fr] gap-5 mb-5">
        <Card>
          <h2 className="font-semibold mb-4">Category spending</h2>
          <CategoryDonut data={mockCategoryTotals} />
        </Card>
        <Card>
          <h2 className="font-semibold mb-4">Highest spending categories</h2>
          <div className="space-y-4">
            {topCategories.map((c, i) => (
              <div key={c.id} className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-surface-sunk text-ink-soft text-xs font-semibold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <span className="text-sm font-medium text-ink flex-1">{c.label}</span>
                <span className="text-sm font-semibold num">{formatCurrency(c.value)}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <h2 className="font-semibold mb-1">Savings trend</h2>
        <p className="text-sm text-ink-faint mb-2">How much you've put away each month</p>
        <SavingsTrendChart data={savingsTrend} />
      </Card>
    </div>
  );
}
