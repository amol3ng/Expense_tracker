import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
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

export default function SpendingChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0F8A5F" stopOpacity={0.28} />
            <stop offset="100%" stopColor="#0F8A5F" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="#E2E8E3" />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: "#8A988F", fontSize: 12 }} />
        <YAxis
          tickLine={false}
          axisLine={false}
          tick={{ fill: "#8A988F", fontSize: 12 }}
          tickFormatter={(v) => `R${v / 1000}k`}
          width={44}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ stroke: "#D7E2DC" }} />
        <Area
          type="monotone"
          dataKey="spending"
          stroke="#0F8A5F"
          strokeWidth={2.5}
          fill="url(#spendGradient)"
          activeDot={{ r: 5, fill: "#0F8A5F", stroke: "#fff", strokeWidth: 2 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
