import { categoryById } from "../../data/categories";

export default function CategoryBadge({ categoryId, className = "" }) {
  const cat = categoryById[categoryId] || { label: categoryId, color: "#8A988F" };
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${className}`}
      style={{ backgroundColor: `${cat.color}18`, color: cat.color }}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: cat.color }} />
      {cat.label}
    </span>
  );
}
