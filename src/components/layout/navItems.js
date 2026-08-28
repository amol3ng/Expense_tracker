import {
  LayoutDashboard,
  Receipt,
  Wallet,
  PiggyBank,
  Target,
  Users,
  Lightbulb,
  BarChart3,
} from "lucide-react";

export const mainNavItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/expenses", label: "Expenses", icon: Receipt },
  { to: "/income", label: "Income", icon: Wallet },
  { to: "/budgets", label: "Budgets", icon: PiggyBank },
  { to: "/goals", label: "Savings Goals", icon: Target },
  { to: "/shared", label: "Shared Finances", icon: Users },
  { to: "/tips", label: "Financial Tips", icon: Lightbulb },
  { to: "/reports", label: "Reports", icon: BarChart3 },
];
