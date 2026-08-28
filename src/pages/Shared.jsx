import { useState } from "react";
import { UserPlus, Users } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import ProgressBar from "../components/ui/ProgressBar";
import InvitePartnerModal from "../components/shared/InvitePartnerModal";
import { sharedSummary, sharedExpenses, sharedGoals, sharedActivity } from "../data/shared";
import { formatCurrency, formatDate } from "../utils/format";

export default function Shared() {
  const [modalOpen, setModalOpen] = useState(false);
  const totalContrib = sharedSummary.contributions.reduce((s, c) => s + c.amount, 0);

  return (
    <div>
      <PageHeader
        title="Shared Finances"
        subtitle="Manage a household budget together, transparently."
        action={
          <Button icon={UserPlus} onClick={() => setModalOpen(true)}>
            Invite Partner
          </Button>
        }
      />

      <div className="grid lg:grid-cols-[1fr_1fr] gap-5 mb-5">
        <Card className="bg-ink text-white border-none">
          <p className="text-sm text-white/60 font-medium mb-2">Shared balance</p>
          <p className="font-display text-3xl font-semibold num mb-6">{formatCurrency(sharedSummary.balance)}</p>
          <p className="text-xs text-white/50 mb-3">Monthly contributions</p>
          <div className="space-y-3">
            {sharedSummary.contributions.map((c) => (
              <div key={c.name}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-white/80">{c.name}</span>
                  <span className="num font-medium">{formatCurrency(c.amount)}</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-emerald-light rounded-full"
                    style={{ width: `${(c.amount / totalContrib) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="font-semibold mb-4">Shared goals</h2>
          {sharedGoals.map((g) => {
            const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
            return (
              <div key={g.id}>
                <div className="flex items-baseline justify-between mb-2">
                  <span className="font-medium text-ink">{g.name}</span>
                  <span className="text-sm text-ink-soft num">
                    {formatCurrency(g.saved)} / {formatCurrency(g.target)}
                  </span>
                </div>
                <ProgressBar value={g.saved} max={g.target} height="h-2.5" />
                <p className="text-xs text-ink-faint mt-2">{pct}% funded together</p>
              </div>
            );
          })}

          <h2 className="font-semibold mt-6 mb-3">Recent activity</h2>
          <ul className="space-y-2.5">
            {sharedActivity.map((a) => (
              <li key={a.id} className="flex items-start gap-2.5 text-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald mt-1.5 shrink-0" />
                <span className="text-ink-soft flex-1">{a.text}</span>
                <span className="text-xs text-ink-faint shrink-0">{a.time}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card>
        <div className="flex items-center gap-2 mb-4">
          <Users size={16} className="text-emerald-deep" />
          <h2 className="font-semibold">Shared expenses</h2>
        </div>
        <div className="divide-y divide-line">
          {sharedExpenses.map((e) => (
            <div key={e.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
              <div>
                <p className="text-sm font-medium text-ink">{e.name}</p>
                <p className="text-xs text-ink-faint mt-0.5">
                  Paid by {e.paidBy} · {formatDate(e.date)}
                </p>
              </div>
              <span className="text-sm font-semibold num">{formatCurrency(e.amount)}</span>
            </div>
          ))}
        </div>
      </Card>

      <InvitePartnerModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
