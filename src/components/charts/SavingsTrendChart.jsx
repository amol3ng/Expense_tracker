import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { formatCurrency } from "../../utils/format";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-ink text-white text-xs rounded-lg px-3 py-2 shadow-card">
      <p className="text-white/60 mb-1">{label}</p>
      <p className="font-semibold num">{formatCurrency(payload[0].value)}</p>
    </div>
  );
}

export default function SavingsTrendChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="#E2E8E3" />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#8A988F", fontSize: 12 }} />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#8A988F", fontSize: 12 }}
          tickFormatter={(v) => `R${v / 1000}k`}
          width={44}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="savings"
          stroke="#C48A2F"
          strokeWidth={2.5}
          dot={{ r: 3, fill: "#C48A2F" }}
          activeDot={{ r: 5, stroke: "#fff", strokeWidth: 2 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
