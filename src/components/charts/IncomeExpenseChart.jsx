import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { formatCurrency } from "../../utils/format";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink text-white text-xs rounded-lg px-3 py-2 shadow-card space-y-1">
      <p className="text-white/60">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} className="font-semibold num" style={{ color: p.fill }}>
          {p.name}: {formatCurrency(p.value)}
        </p>
      ))}
    </div>
  );
}

export default function IncomeExpenseChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }} barGap={6}>
        <CartesianGrid vertical={false} stroke="#E2E8E3" />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#8A988F", fontSize: 12 }} />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#8A988F", fontSize: 12 }}
          tickFormatter={(v) => `R${v / 1000}k`}
          width={44}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: "#EFF3F0" }} />
        <Legend wrapperStyle={{ fontSize: 12, color: "#4B5C54" }} />
        <Bar dataKey="income" name="Income" fill="#34C98E" radius={[4, 4, 0, 0]} />
        <Bar dataKey="spending" name="Expenses" fill="#0F8A5F" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
