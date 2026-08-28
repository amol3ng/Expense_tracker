import { useState } from "react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";

const inputClass =
  "w-full px-3.5 py-2.5 rounded-lg border border-line bg-surface text-sm focus:border-emerald outline-none transition-colors";

const emojiOptions = ["🎯", "💻", "🛟", "🏝️", "🚗", "🏠", "🎓", "💍"];

export default function CreateGoalModal({ open, onClose, onCreate }) {
  const [form, setForm] = useState({ name: "", target: "", saved: "", emoji: "🎯", deadline: "" });

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name || !form.target) return;
    onCreate({
      id: `g${Date.now()}`,
      name: form.name,
      target: Number(form.target),
      saved: Number(form.saved) || 0,
      emoji: form.emoji,
      deadline: form.deadline,
    });
    setForm({ name: "", target: "", saved: "", emoji: "🎯", deadline: "" });
    onClose();
  }

  return (
    <Modal open={open} onClose={onClose} title="Create savings goal">
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-ink-soft mb-1.5 block">Goal name</span>
          <input
            className={inputClass}
            required
            placeholder="e.g. New Camera"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
        </label>
        <div>
          <span className="text-sm font-medium text-ink-soft mb-1.5 block">Icon</span>
          <div className="flex flex-wrap gap-2">
            {emojiOptions.map((em) => (
              <button
                type="button"
                key={em}
                onClick={() => setForm((f) => ({ ...f, emoji: em }))}
                className={`w-9 h-9 rounded-full flex items-center justify-center text-lg border transition-colors ${
                  form.emoji === em ? "border-emerald bg-emerald-mist" : "border-line hover:border-emerald"
                }`}
              >
                {em}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="text-sm font-medium text-ink-soft mb-1.5 block">Target (R)</span>
            <input
              type="number"
              min="0"
              required
              className={inputClass}
              placeholder="10000"
              value={form.target}
              onChange={(e) => setForm((f) => ({ ...f, target: e.target.value }))}
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-ink-soft mb-1.5 block">Already saved (R)</span>
            <input
              type="number"
              min="0"
              className={inputClass}
              placeholder="0"
              value={form.saved}
              onChange={(e) => setForm((f) => ({ ...f, saved: e.target.value }))}
            />
          </label>
        </div>
        <label className="block">
          <span className="text-sm font-medium text-ink-soft mb-1.5 block">Target date (optional)</span>
          <input
            type="date"
            className={inputClass}
            value={form.deadline}
            onChange={(e) => setForm((f) => ({ ...f, deadline: e.target.value }))}
          />
        </label>
        <Button type="submit" className="w-full" size="lg">
          Create Goal
        </Button>
      </form>
    </Modal>
  );
}
