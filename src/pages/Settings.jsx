import { useState, useEffect } from "react";
import { User, LogOut, Sun, Moon, Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";

const inputClass =
  "w-full px-3.5 py-2.5 rounded-lg border border-line bg-surface text-sm focus:border-emerald outline-none transition-colors";

const PREFS_KEY = "expenseflow_preferences";

function readPrefs() {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    return raw ? JSON.parse(raw) : { currency: "ZAR (R)", dateFormat: "DD MMM YYYY", notifications: true, appearance: "light" };
  } catch {
    return { currency: "ZAR (R)", dateFormat: "DD MMM YYYY", notifications: true, appearance: "light" };
  }
}

export default function Settings() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState(user?.name || "Amohelang");
  const [email, setEmail] = useState(user?.email || "amohelang@example.com");
  const [prefs, setPrefs] = useState(readPrefs);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
  }, [prefs]);

  function updatePref(key, value) {
    setPrefs((p) => ({ ...p, [key]: value }));
  }

  function handleSaveProfile(e) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div>
      <PageHeader title="Settings" subtitle="Manage your profile, preferences, and account." />

      <div className="grid lg:grid-cols-2 gap-5">
        <Card>
          <h2 className="font-semibold mb-5">Profile</h2>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-16 h-16 rounded-full bg-emerald-mist text-emerald-deep flex items-center justify-center">
                <User size={26} />
              </div>
              <Button type="button" variant="secondary" size="sm">
                Change photo
              </Button>
            </div>
            <label className="block">
              <span className="text-sm font-medium text-ink-soft mb-1.5 block">Name</span>
              <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} />
            </label>
            <label className="block">
              <span className="text-sm font-medium text-ink-soft mb-1.5 block">Email</span>
              <input type="email" className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <Button type="submit">{saved ? "Saved ✓" : "Save changes"}</Button>
          </form>
        </Card>

        <div className="space-y-5">
          <Card>
            <h2 className="font-semibold mb-5">Preferences</h2>
            <div className="space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-ink-soft mb-1.5 block">Currency</span>
                <select className={inputClass} value={prefs.currency} onChange={(e) => updatePref("currency", e.target.value)}>
                  <option>ZAR (R)</option>
                  <option>USD ($)</option>
                  <option>EUR (€)</option>
                  <option>GBP (£)</option>
                </select>
              </label>
              <label className="block">
                <span className="text-sm font-medium text-ink-soft mb-1.5 block">Date format</span>
                <select className={inputClass} value={prefs.dateFormat} onChange={(e) => updatePref("dateFormat", e.target.value)}>
                  <option>DD MMM YYYY</option>
                  <option>MM/DD/YYYY</option>
                  <option>DD/MM/YYYY</option>
                  <option>YYYY-MM-DD</option>
                </select>
              </label>
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2">
                  <Bell size={16} className="text-ink-faint" />
                  <span className="text-sm font-medium text-ink">Notifications</span>
                </div>
                <button
                  type="button"
                  onClick={() => updatePref("notifications", !prefs.notifications)}
                  className={`w-10 h-6 rounded-full transition-colors relative ${
                    prefs.notifications ? "bg-emerald" : "bg-surface-sunk"
                  }`}
                  aria-pressed={prefs.notifications}
                  aria-label="Toggle notifications"
                >
                  <span
                    className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-soft transition-transform ${
                      prefs.notifications ? "translate-x-4.5 left-0.5" : "left-0.5"
                    }`}
                  />
                </button>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="font-semibold mb-5">Appearance</h2>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => updatePref("appearance", "light")}
                className={`flex flex-col items-center gap-2 py-4 rounded-xl2 border transition-colors ${
                  prefs.appearance === "light" ? "border-emerald bg-emerald-mist" : "border-line"
                }`}
              >
                <Sun size={20} className={prefs.appearance === "light" ? "text-emerald-deep" : "text-ink-faint"} />
                <span className="text-sm font-medium">Light</span>
              </button>
              <button
                type="button"
                onClick={() => updatePref("appearance", "dark")}
                className={`flex flex-col items-center gap-2 py-4 rounded-xl2 border transition-colors ${
                  prefs.appearance === "dark" ? "border-emerald bg-emerald-mist" : "border-line"
                }`}
              >
                <Moon size={20} className={prefs.appearance === "dark" ? "text-emerald-deep" : "text-ink-faint"} />
                <span className="text-sm font-medium">Dark</span>
              </button>
            </div>
            <p className="text-xs text-ink-faint mt-3">Dark mode is a preview preference for now — the interface stays light.</p>
          </Card>

          <Card>
            <h2 className="font-semibold mb-4">Account</h2>
            <Button variant="danger" icon={LogOut} onClick={handleLogout}>
              Log out
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
