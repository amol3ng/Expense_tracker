import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import ExpenseTable from "../components/expenses/ExpenseTable";
import AddExpenseModal from "../components/expenses/AddExpenseModal";
import { mockExpenses } from "../data/transactions";
import { categories } from "../data/categories";

const sortOptions = [
  { id: "date-desc", label: "Newest first" },
  { id: "date-asc", label: "Oldest first" },
  { id: "amount-desc", label: "Amount: high to low" },
  { id: "amount-asc", label: "Amount: low to high" },
];

export default function Expenses() {
  const [expenses, setExpenses] = useState(mockExpenses);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [sort, setSort] = useState("date-desc");
  const [modalOpen, setModalOpen] = useState(false);

  const filtered = useMemo(() => {
    const now = new Date("2026-08-22");
    let list = expenses.filter((e) => e.name.toLowerCase().includes(search.toLowerCase()));
    if (category !== "all") list = list.filter((e) => e.category === category);
    if (dateFilter !== "all") {
      const days = dateFilter === "7d" ? 7 : dateFilter === "30d" ? 30 : 90;
      list = list.filter((e) => (now - new Date(e.date)) / 86400000 <= days);
    }
    list = [...list].sort((a, b) => {
      if (sort === "date-desc") return new Date(b.date) - new Date(a.date);
      if (sort === "date-asc") return new Date(a.date) - new Date(b.date);
      if (sort === "amount-desc") return b.amount - a.amount;
      if (sort === "amount-asc") return a.amount - b.amount;
      return 0;
    });
    return list;
  }, [expenses, search, category, dateFilter, sort]);

  function handleAdd(expense) {
    setExpenses((prev) => [expense, ...prev]);
  }

  function handleDelete(id) {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  }

  const selectClass =
    "px-3 py-2 rounded-lg border border-line bg-surface text-sm text-ink-soft focus:border-emerald outline-none transition-colors";

  return (
    <div>
      <PageHeader
        title="Expenses"
        subtitle={`${filtered.length} of ${expenses.length} transactions`}
        action={
          <Button icon={Plus} onClick={() => setModalOpen(true)}>
            Add Expense
          </Button>
        }
      />

      <Card padded={false} className="p-4 sm:p-5 mb-5">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search expenses..."
              className="w-full pl-10 pr-3.5 py-2 rounded-lg border border-line bg-surface text-sm focus:border-emerald outline-none transition-colors"
            />
          </div>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={selectClass}>
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
          <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className={selectClass}>
            <option value="all">All time</option>
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className={selectClass}>
            {sortOptions.map((o) => (
              <option key={o.id} value={o.id}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </Card>

      <Card>
        <ExpenseTable expenses={filtered} onDelete={handleDelete} />
      </Card>

      <AddExpenseModal open={modalOpen} onClose={() => setModalOpen(false)} onAdd={handleAdd} />
    </div>
  );
}
