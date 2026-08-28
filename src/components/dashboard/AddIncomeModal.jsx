import { useState } from "react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import { incomeTypes } from "../../data/income";

const inputClass =
  "w-full px-3.5 py-2.5 rounded-lg border border-line bg-surface text-sm focus:border-emerald outline-none transition-colors";

export default function AddIncomeModal({ open, onClose, onAdd }) {
  const [form, setForm] = useState({
    source: "",
    type: "Salary",
    amount: "",
    date: new Date().toISOString().slice(0, 10),
    notes: "",
  });

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.source || !form.amount) return;
    onAdd({ id: `i${Date.now()}`, ...form, amount: Number(form.amount) });
    setForm({ source: "", type: "Salary", amount: "", date: new Date().toISOString().slice(0, 10), notes: "" });
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title="Add income">
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-ink-soft mb-1.5 block">Source</span>
          <input
            className={inputClass}
            required
            placeholder="e.g. Freelance project"
            value={form.source}
            onChange={(e) => update("source", e.target.value)}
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
          <span className="text-sm font-medium text-ink-soft mb-1.5 block">Type</span>
          <select className={inputClass} value={form.type} onChange={(e) => update("type", e.target.value)}>
            {incomeTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>
        <Button type="submit" className="w-full" size="lg">
          Add Income
        </Button>
      </form>
    </Modal>
  );
}
