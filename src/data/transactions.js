// Mock expense records. Later this will be replaced by getExpenses() backed by Supabase,
// so keep the shape stable: { id, name, category, amount, date, notes, type }.
export const mockExpenses = [
  { id: "e1", name: "Woolworths Groceries", category: "food", amount: 842, date: "2026-08-19", notes: "Weekly shop", type: "expense" },
  { id: "e2", name: "Uber to airport", category: "transport", amount: 265, date: "2026-08-18", notes: "", type: "expense" },
  { id: "e3", name: "Netflix", category: "entertainment", amount: 199, date: "2026-08-17", notes: "Monthly subscription", type: "expense" },
  { id: "e4", name: "City Power", category: "bills", amount: 850, date: "2026-08-16", notes: "Electricity", type: "expense" },
  { id: "e5", name: "Sneakers — Sportscene", category: "shopping", amount: 1199, date: "2026-08-14", notes: "", type: "expense" },
  { id: "e6", name: "Checkers", category: "food", amount: 356, date: "2026-08-13", notes: "", type: "expense" },
  { id: "e7", name: "MyCiti top-up", category: "transport", amount: 300, date: "2026-08-12", notes: "", type: "expense" },
  { id: "e8", name: "Vodacom contract", category: "bills", amount: 699, date: "2026-08-11", notes: "Fibre + mobile", type: "expense" },
  { id: "e9", name: "Kauai lunch", category: "food", amount: 129, date: "2026-08-10", notes: "", type: "expense" },
  { id: "e10", name: "Cinema — V&A Waterfront", category: "entertainment", amount: 240, date: "2026-08-09", notes: "Date night", type: "expense" },
  { id: "e11", name: "Takealot order", category: "shopping", amount: 675, date: "2026-08-07", notes: "Desk lamp", type: "expense" },
  { id: "e12", name: "Gym membership", category: "bills", amount: 450, date: "2026-08-05", notes: "Virgin Active", type: "expense" },
  { id: "e13", name: "Spar", category: "food", amount: 214, date: "2026-08-03", notes: "", type: "expense" },
  { id: "e14", name: "Petrol", category: "transport", amount: 780, date: "2026-08-02", notes: "Full tank", type: "expense" },
  { id: "e15", name: "Spotify", category: "entertainment", amount: 99, date: "2026-08-01", notes: "", type: "expense" },
];

export const mockCategoryTotals = [
  { id: "food", label: "Food", value: 1541 },
  { id: "transport", label: "Transport", value: 1345 },
  { id: "shopping", label: "Shopping", value: 1874 },
  { id: "entertainment", label: "Entertainment", value: 538 },
  { id: "bills", label: "Bills", value: 1999 },
];

export const monthlySpending = [
  { month: "Mar", spending: 9800, income: 18500 },
  { month: "Apr", spending: 10400, income: 18500 },
  { month: "May", spending: 12100, income: 18500 },
  { month: "Jun", spending: 9600, income: 18500 },
  { month: "Jul", spending: 12850, income: 19200 },
  { month: "Aug", spending: 11240, income: 18500 },
];
