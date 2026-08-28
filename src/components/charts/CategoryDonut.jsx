import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { categoryById } from "../../data/categories";
import { formatCurrency } from "../../utils/format";

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { label, value } = payload[0].payload;
  return (
    <div className="bg-ink text-white text-xs rounded-lg px-3 py-2 shadow-card">
      <p className="text-white/60 mb-1">{label}</p>
      <p className="font-semibold num">{formatCurrency(value)}</p>
    </div>
  );
}

export default function CategoryDonut({ data }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="label" innerRadius={62} outerRadius={90} paddingAngle={3} strokeWidth={0}>
            {data.map((entry) => (
              <Cell key={entry.id} fill={categoryById[entry.id]?.color || "#8A988F"} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-xs text-ink-faint">Total</span>
        <span className="font-display font-semibold num text-lg">{formatCurrency(total)}</span>
      </div>
    </div>
  );
}
