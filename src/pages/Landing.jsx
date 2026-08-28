import { Link } from "react-router-dom";
import {
  Receipt,
  PiggyBank,
  BarChart3,
  Target,
  Lightbulb,
  Users,
  ArrowRight,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import FlowMark from "../components/ui/FlowMark";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import { formatCurrency } from "../utils/format";
import { monthlySpending, mockCategoryTotals } from "../data/transactions";
import { categoryById } from "../data/categories";

const features = [
  { icon: Receipt, title: "Expense Tracking", copy: "Log every purchase in seconds and see exactly where your money goes." },
  { icon: PiggyBank, title: "Budget Management", copy: "Set limits per category and get a clear signal before you overspend." },
  { icon: BarChart3, title: "Spending Analytics", copy: "Charts that turn months of transactions into decisions you can act on." },
  { icon: Target, title: "Savings Goals", copy: "Name a goal, set a target, and watch the progress bar close the gap." },
  { icon: Lightbulb, title: "Financial Tips", copy: "Short, practical reads on budgeting, saving, and getting out of debt." },
  { icon: Users, title: "Shared Finances", copy: "Split a household budget with a partner without spreadsheets." },
];

const steps = [
  { n: "01", title: "Create your account", copy: "Sign up in under a minute — no bank linking required to get started." },
  { n: "02", title: "Add your income and expenses", copy: "Log transactions manually or import them as you go." },
  { n: "03", title: "Understand your spending", copy: "See category breakdowns and trends the moment you have data." },
  { n: "04", title: "Reach your financial goals", copy: "Track progress on every goal until the balance hits target." },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-surface-soft overflow-x-clip">
      {/* Nav */}
      <header className="max-w-[1200px] mx-auto px-5 sm:px-8 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-emerald-deep">
          <FlowMark className="w-9 h-6" />
          <span className="font-display font-semibold text-lg text-ink">ExpenseFlow</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <Button as={Link} to="/login" variant="ghost" size="sm">
            Sign In
          </Button>
          <Button as={Link} to="/register" variant="primary" size="sm" icon={ArrowRight}>
            Get Started
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="relative max-w-[1200px] mx-auto px-5 sm:px-8 pt-10 sm:pt-16 pb-20 sm:pb-28">
        <div className="absolute -top-8 right-0 text-emerald-mist w-[420px] h-[220px] hidden md:block pointer-events-none" aria-hidden="true">
          <FlowMark className="w-full h-full" strokeWidth={10} />
        </div>
        <div className="relative max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-deep bg-emerald-mist px-3 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald" />
            Personal finance, made visible
          </span>
          <h1 className="font-display text-[2.5rem] leading-[1.08] sm:text-6xl sm:leading-[1.05] font-semibold tracking-tight text-ink">
            Take control of your money, one expense at a time
          </h1>
          <p className="mt-6 text-lg text-ink-soft leading-relaxed max-w-xl">
            Track your spending, manage your budget, and work toward your financial goals — all in one place.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button as={Link} to="/register" size="lg" icon={ArrowRight}>
              Get Started
            </Button>
            <Button as={Link} to="/login" variant="secondary" size="lg">
              Sign In
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-line">
        <div className="max-w-lg mb-12">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Everything your budget needs, nothing it doesn't</h2>
          <p className="mt-3 text-ink-soft">Six tools that cover the full loop from spending to saving.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, copy }) => (
            <Card key={title} className="hover:shadow-card hover:-translate-y-0.5 transition-all duration-200">
              <div className="w-10 h-10 rounded-full bg-emerald-mist text-emerald-deep flex items-center justify-center mb-4">
                <Icon size={18} strokeWidth={2.25} />
              </div>
              <h3 className="font-semibold text-ink mb-1.5">{title}</h3>
              <p className="text-sm text-ink-soft leading-relaxed">{copy}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-line">
        <div className="max-w-lg mb-12">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">How it works</h2>
          <p className="mt-3 text-ink-soft">Four steps between signing up and your first insight.</p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <div className="hidden lg:block absolute top-5 left-[12.5%] right-[12.5%] h-px bg-line" aria-hidden="true" />
          {steps.map(({ n, title, copy }) => (
            <div key={n} className="relative">
              <div className="w-10 h-10 rounded-full bg-surface border border-line flex items-center justify-center font-display font-semibold text-emerald-deep text-sm mb-4 relative z-10">
                {n}
              </div>
              <h3 className="font-semibold text-ink mb-1.5">{title}</h3>
              <p className="text-sm text-ink-soft leading-relaxed">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Preview */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-20 border-t border-line">
        <div className="max-w-lg mb-12">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">A dashboard that actually tells you something</h2>
          <p className="mt-3 text-ink-soft">A live preview using sample data — this is what greets you after you sign in.</p>
        </div>
        <Card className="p-4 sm:p-8 bg-ink text-white border-none">
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            {[
              { label: "Total Income", value: 18500, trend: "up" },
              { label: "Total Expenses", value: 11240, trend: "down" },
              { label: "Balance", value: 7260, trend: "up" },
            ].map(({ label, value, trend }) => (
              <div key={label} className="bg-white/5 rounded-xl2 p-4 border border-white/10">
                <p className="text-xs text-white/50 mb-2">{label}</p>
                <div className="flex items-center gap-2">
                  <span className="font-display text-xl num font-semibold">{formatCurrency(value)}</span>
                  {trend === "up" ? (
                    <TrendingUp size={14} className="text-emerald-light" />
                  ) : (
                    <TrendingDown size={14} className="text-emerald-light" />
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="grid sm:grid-cols-[1.4fr_1fr] gap-4">
            <div className="bg-white/5 rounded-xl2 p-4 border border-white/10">
              <p className="text-xs text-white/50 mb-4">Spending — last 6 months</p>
              <div className="flex items-end gap-2 h-28">
                {monthlySpending.map((m) => (
                  <div key={m.month} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-emerald to-emerald-light"
                      style={{ height: `${(m.spending / 13000) * 100}%` }}
                    />
                    <span className="text-[10px] text-white/40">{m.month}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white/5 rounded-xl2 p-4 border border-white/10">
              <p className="text-xs text-white/50 mb-4">By category</p>
              <div className="space-y-2.5">
                {mockCategoryTotals.slice(0, 4).map((c) => (
                  <div key={c.id} className="flex items-center gap-2 text-xs">
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: categoryById[c.id].color }} />
                    <span className="text-white/70 flex-1">{c.label}</span>
                    <span className="num text-white/90">{formatCurrency(c.value)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* CTA */}
      <section className="max-w-[1200px] mx-auto px-5 sm:px-8 pb-24 sm:pb-28">
        <div className="rounded-xl2 bg-emerald-mist px-6 sm:px-12 py-14 sm:py-16 text-center relative overflow-hidden">
          <div className="absolute -bottom-6 -right-6 text-emerald/20 w-64 h-40 hidden sm:block" aria-hidden="true">
            <FlowMark className="w-full h-full" strokeWidth={8} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-emerald-deep relative">
            Ready to take control of your finances?
          </h2>
          <div className="mt-7 relative">
            <Button as={Link} to="/register" size="lg" icon={ArrowRight}>
              Get Started
            </Button>
          </div>
        </div>
      </section>

      <footer className="border-t border-line py-8 text-center text-sm text-ink-faint">
        ExpenseFlow — built as a frontend portfolio prototype.
      </footer>
    </div>
  );
}
