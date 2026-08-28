import { useState } from "react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import { categories } from "../../data/categories";

const inputClass =
  "w-full px-3.5 py-2.5 rounded-lg border border-line bg-surface text-sm focus:border-emerald outline-none transition-colors";

export default function CreateBudgetModal({ open, onClose, onCreate }) {
  const [form, setForm] = useState({ category: "food", limit: "" });

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.limit) return;
    onCreate({ id: `b${Date.now()}`, category: form.category, limit: Number(form.limit), spent: 0 });
    setForm({ category: "food", limit: "" });
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title="Create budget">
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-ink-soft mb-1.5 block">Category</span>
          <select
            className={inputClass}
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-ink-soft mb-1.5 block">Monthly limit (R)</span>
          <input
            type="number"
            min="0"
            step="1"
            required
            placeholder="2000"
            className={inputClass}
            value={form.limit}
            onChange={(e) => setForm((f) => ({ ...f, limit: e.target.value }))}
          />
        </label>
        <Button type="submit" className="w-full" size="lg">
          Create Budget
        </Button>
      </form>
    </Modal>
  );
}
