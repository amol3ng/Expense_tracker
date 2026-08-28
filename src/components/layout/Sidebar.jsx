import { NavLink } from "react-router-dom";
import { Settings, LogOut, User } from "lucide-react";
import FlowMark from "../ui/FlowMark";
import { mainNavItems } from "./navItems";
import { useAuth } from "../../hooks/useAuth";

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 h-screen sticky top-0 border-r border-line bg-surface">
      <div className="px-6 pt-7 pb-6">
        <div className="flex items-center gap-2.5 text-emerald-deep">
          <FlowMark className="w-8 h-6" />
          <span className="font-display font-semibold text-lg text-ink">ExpenseFlow</span>
        </div>
      </div>

      <nav className="flex-1 px-3 space-y-0.5 relative">
        {/* connecting rail behind the dots — reinforces the "flow" between steps of your finances */}
        <div className="absolute left-[26px] top-2 bottom-2 w-px bg-line" aria-hidden="true" />
        {mainNavItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `relative flex items-center gap-3 pl-3 pr-3 py-2.5 rounded-lg text-sm font-medium transition-colors group ${
                isActive
                  ? "text-emerald-deep bg-emerald-mist"
                  : "text-ink-soft hover:text-ink hover:bg-surface-sunk"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`relative z-10 flex items-center justify-center w-6 h-6 rounded-full transition-colors ${
                    isActive ? "bg-emerald text-white" : "bg-surface text-ink-faint group-hover:text-ink-soft"
                  }`}
                >
                  <Icon size={13} strokeWidth={2.25} />
                </span>
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 pb-5 pt-3 border-t border-line space-y-0.5">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 pl-3 pr-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              isActive ? "text-emerald-deep bg-emerald-mist" : "text-ink-soft hover:text-ink hover:bg-surface-sunk"
            }`
          }
        >
          <Settings size={16} />
          Settings
        </NavLink>
        <div className="flex items-center gap-3 px-3 py-2.5">
          <div className="w-7 h-7 rounded-full bg-emerald-mist text-emerald-deep flex items-center justify-center">
            <User size={14} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-ink truncate">{user?.name || "Amohelang"}</p>
          </div>
          <button
            onClick={logout}
            aria-label="Log out"
            className="p-1.5 rounded-full text-ink-faint hover:text-rose hover:bg-rose-mist transition-colors"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </aside>
  );
}
