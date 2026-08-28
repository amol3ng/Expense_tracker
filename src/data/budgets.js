export const mockBudgets = [
  { id: "b1", category: "food", limit: 2000, spent: 1450 },
  { id: "b2", category: "transport", limit: 1500, spent: 850 },
  { id: "b3", category: "entertainment", limit: 1000, spent: 600 },
  { id: "b4", category: "shopping", limit: 1800, spent: 1874 },
  { id: "b5", category: "bills", limit: 2200, spent: 1999 },
];

export const monthlyBudgetTotal = 8500;
export const monthlyBudgetSpent = mockBudgets.reduce((sum, b) => sum + b.spent, 0);
