import { useState } from "react";
import { Plus } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import ProgressBar from "../components/ui/ProgressBar";
import CreateGoalModal from "../components/goals/CreateGoalModal";
import { mockGoals } from "../data/goals";
import { formatCurrency, formatDate } from "../utils/format";

export default function Goals() {
  const [goals, setGoals] = useState(mockGoals);
  const [modalOpen, setModalOpen] = useState(false);

  function handleCreate(goal) {
    setGoals((prev) => [goal, ...prev]);
  }

  return (
    <div>
      <PageHeader
        title="Savings Goals"
        subtitle="Name it, fund it, watch the bar close in."
        action={
          <Button icon={Plus} onClick={() => setModalOpen(true)}>
            New Goal
          </Button>
        }
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {goals.map((g) => {
          const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
          return (
            <Card key={g.id}>
              <div className="flex items-center gap-3 mb-4">
                <span className="w-11 h-11 rounded-full bg-emerald-mist flex items-center justify-center text-xl">
                  {g.emoji}
                </span>
                <div className="min-w-0">
                  <h3 className="font-semibold text-ink truncate">{g.name}</h3>
                  {g.deadline && <p className="text-xs text-ink-faint">Target: {formatDate(g.deadline)}</p>}
                </div>
              </div>
              <div className="flex items-baseline justify-between mb-2">
                <span className="font-display text-xl font-semibold num">{formatCurrency(g.saved)}</span>
                <span className="text-sm text-ink-faint num">of {formatCurrency(g.target)}</span>
              </div>
              <ProgressBar value={g.saved} max={g.target} height="h-2.5" />
              <p className="text-xs text-ink-soft mt-2">{pct}% there</p>
            </Card>
          );
        })}
      </div>

      <CreateGoalModal open={modalOpen} onClose={() => setModalOpen(false)} onCreate={handleCreate} />
    </div>
  );
}
