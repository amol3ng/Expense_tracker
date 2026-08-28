// Category metadata: color tokens map to Tailwind-safe hex values used in charts,
// since Recharts needs literal hex rather than class names.
export const categories = [
  { id: "food", label: "Food", color: "#0F8A5F" },
  { id: "transport", label: "Transport", color: "#34C98E" },
  { id: "shopping", label: "Shopping", color: "#C48A2F" },
  { id: "entertainment", label: "Entertainment", color: "#7C8CF8" },
  { id: "bills", label: "Bills", color: "#C04D4D" },
  { id: "other", label: "Other", color: "#8A988F" },
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));
