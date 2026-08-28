import { useState } from "react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import { categories } from "../../data/categories";

const inputClass =
  "w-full px-3.5 py-2.5 rounded-lg border border-line bg-surface text-sm focus:border-emerald outline-none transition-colors";

export default function AddExpenseModal({ open, onClose, onAdd }) {
  const [form, setForm] = useState({
    name: "",
    amount: "",
    category: "food",
    date: new Date().toISOString().slice(0, 10),
    notes: "",
  });

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.amount) return;
    onAdd({
      id: `e${Date.now()}`,
      name: form.name,
      amount: Number(form.amount),
      category: form.category,
      date: form.date,
      notes: form.notes,
      type: "expense",
    });
    setForm({ name: "", amount: "", category: "food", date: new Date().toISOString().slice(0, 10), notes: "" });
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title="Add expense">
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-ink-soft mb-1.5 block">Expense name</span>
          <input
            className={inputClass}
            required
            placeholder="e.g. Woolworths Groceries"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="text-sm font-medium text-ink-soft mb-1.5 block">Amount (R)</span>
            <input
              type="number"
              min="0"
              step="0.01"
              className={inputClass}
              required
              placeholder="0.00"
              value={form.amount}
              onChange={(e) => update("amount", e.target.value)}
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-ink-soft mb-1.5 block">Date</span>
            <input
              type="date"
              className={inputClass}
              value={form.date}
              onChange={(e) => update("date", e.target.value)}
            />
          </label>
        </div>
        <label className="block">
          <span className="text-sm font-medium text-ink-soft mb-1.5 block">Category</span>
          <select className={inputClass} value={form.category} onChange={(e) => update("category", e.target.value)}>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-ink-soft mb-1.5 block">Notes (optional)</span>
          <textarea
            className={inputClass}
            rows={2}
            placeholder="Add a note..."
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
          />
        </label>
        <Button type="submit" className="w-full" size="lg">
          Add Expense
        </Button>
      </form>
    </Modal>
  );
}
