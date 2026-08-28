import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, Settings, LogOut, User } from "lucide-react";
import FlowMark from "../ui/FlowMark";
import { mainNavItems } from "./navItems";
import { useAuth } from "../../hooks/useAuth";

const bottomItems = mainNavItems.slice(0, 4);

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <>
      <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 bg-surface/95 backdrop-blur border-b border-line">
        <div className="flex items-center gap-2 text-emerald-deep">
          <FlowMark className="w-7 h-5" />
          <span className="font-display font-semibold text-ink">ExpenseFlow</span>
        </div>
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="p-2 rounded-lg text-ink-soft hover:bg-surface-sunk"
        >
          <Menu size={20} />
        </button>
      </header>

      {open && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-ink/40" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-surface shadow-card p-5 flex flex-col animate-fadeUp">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2 text-emerald-deep">
                <FlowMark className="w-7 h-5" />
                <span className="font-display font-semibold text-ink">ExpenseFlow</span>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close menu" className="p-1.5 text-ink-faint">
                <X size={20} />
              </button>
            </div>
            <div className="flex items-center gap-3 px-1 pb-4 mb-2 border-b border-line">
              <div className="w-8 h-8 rounded-full bg-emerald-mist text-emerald-deep flex items-center justify-center">
                <User size={15} />
              </div>
              <p className="text-sm font-medium text-ink">{user?.name || "Amohelang"}</p>
            </div>
            <nav className="flex-1 space-y-1 overflow-y-auto">
              {mainNavItems.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive ? "text-emerald-deep bg-emerald-mist" : "text-ink-soft hover:bg-surface-sunk"
                    }`
                  }
                >
                  <Icon size={16} />
                  {label}
                </NavLink>
              ))}
              <NavLink
                to="/settings"
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? "text-emerald-deep bg-emerald-mist" : "text-ink-soft hover:bg-surface-sunk"
                  }`
                }
              >
                <Settings size={16} />
                Settings
              </NavLink>
            </nav>
            <button
              onClick={() => {
                logout();
                setOpen(false);
              }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-rose hover:bg-rose-mist transition-colors mt-2"
            >
              <LogOut size={16} />
              Log out
            </button>
          </div>
        </div>
      )}

      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface border-t border-line px-2 py-1.5 flex items-center justify-around">
        {bottomItems.map(({ to, label, icon: Icon }) => {
          const isActive = location.pathname === to;
          return (
            <NavLink
              key={to}
              to={to}
              className="flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg min-w-[3.5rem]"
            >
              <Icon size={19} className={isActive ? "text-emerald" : "text-ink-faint"} strokeWidth={2.25} />
              <span className={`text-[10px] font-medium ${isActive ? "text-emerald-deep" : "text-ink-faint"}`}>
                {label.split(" ")[0]}
              </span>
            </NavLink>
          );
        })}
      </nav>
    </>
  );
}
