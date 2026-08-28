import { Wallet, Receipt, Scale, PiggyBank, Sparkles } from "lucide-react";
import Card from "../components/ui/Card";
import SummaryCard from "../components/dashboard/SummaryCard";
import RecentTransactions from "../components/dashboard/RecentTransactions";
import BudgetOverview from "../components/dashboard/BudgetOverview";
import SpendingChart from "../components/charts/SpendingChart";
import CategoryDonut from "../components/charts/CategoryDonut";
import { useAuth } from "../hooks/useAuth";
import { mockExpenses, monthlySpending, mockCategoryTotals } from "../data/transactions";
import { mockBudgets } from "../data/budgets";

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

export default function Dashboard() {
  const { user } = useAuth();
  const firstName = (user?.name || "Amohelang").split(" ")[0];
  const recent = mockExpenses.slice(0, 5);

  return (
    <div>
      <div className="mb-7">
        <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight">
          {getGreeting()}, {firstName} 👋
        </h1>
        <p className="text-ink-soft mt-1">Here's an overview of your finances.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <SummaryCard label="Total Income" value={18500} icon={Wallet} trend="up" trendLabel="+4.2% vs last month" />
        <SummaryCard label="Total Expenses" value={11240} icon={Receipt} trend="down" trendLabel="-6.1% vs last month" />
        <SummaryCard label="Current Balance" value={7260} icon={Scale} trend="up" trendLabel="On track" />
        <SummaryCard label="Savings" value={4500} icon={PiggyBank} trend="up" trendLabel="+R500 this month" />
      </div>

      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-5 mb-5">
        <Card>
          <div className="flex items-center justify-between mb-1">
            <h2 className="font-semibold">Spending over time</h2>
            <span className="text-xs text-ink-faint">Last 6 months</span>
          </div>
          <SpendingChart data={monthlySpending} />
        </Card>
        <Card>
          <h2 className="font-semibold mb-1">Expense categories</h2>
          <CategoryDonut data={mockCategoryTotals} />
          <div className="grid grid-cols-2 gap-2 mt-2">
            {mockCategoryTotals.map((c) => (
              <div key={c.id} className="flex items-center gap-1.5 text-xs text-ink-soft">
                <span
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ backgroundColor: { food: "#0F8A5F", transport: "#34C98E", shopping: "#C48A2F", entertainment: "#7C8CF8", bills: "#C04D4D" }[c.id] }}
                />
                {c.label}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid lg:grid-cols-[1fr_1fr] gap-5 mb-5">
        <Card>
          <div className="flex items-center justify-between mb-1">
            <h2 className="font-semibold">Recent transactions</h2>
            <a href="/expenses" className="text-xs font-medium text-emerald-deep hover:underline">
              View all
            </a>
          </div>
          <RecentTransactions items={recent} />
        </Card>
        <Card>
          <h2 className="font-semibold mb-4">Budget overview</h2>
          <BudgetOverview budgets={mockBudgets.slice(0, 3)} />
        </Card>
      </div>

      <Card className="flex items-start gap-4 bg-emerald-mist border-none">
        <span className="w-9 h-9 rounded-full bg-emerald text-white flex items-center justify-center shrink-0">
          <Sparkles size={16} />
        </span>
        <div>
          <p className="font-semibold text-emerald-deep text-sm mb-0.5">Financial insight</p>
          <p className="text-sm text-ink-soft">
            Your transport spending decreased by 12% compared with last month — keep it up and you'll free up
            room in your entertainment budget.
          </p>
        </div>
      </Card>
    </div>
  );
}
