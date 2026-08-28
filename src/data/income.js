// Mock income records. Shape mirrors expenses so both can eventually share getTransactions().
export const mockIncome = [
  { id: "i1", source: "Salary", type: "Salary", amount: 16500, date: "2026-08-01", notes: "Monthly pay" },
  { id: "i2", source: "Freelance UI project", type: "Freelance", amount: 1500, date: "2026-08-09", notes: "Landing page build" },
  { id: "i3", source: "Birthday gift", type: "Gift", amount: 500, date: "2026-08-15", notes: "" },
  { id: "i4", source: "Freelance logo design", type: "Freelance", amount: 850, date: "2026-07-22", notes: "" },
  { id: "i5", source: "Salary", type: "Salary", amount: 16500, date: "2026-07-01", notes: "Monthly pay" },
];

export const incomeTypes = ["Salary", "Freelance", "Gift", "Other"];
