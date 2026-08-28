import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, ArrowRight } from "lucide-react";
import AuthLayout from "../components/layout/AuthLayout";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";

// NOTE: this is mock authentication. Any email/password combination "succeeds" —
// there is no server-side check. Swap the onSubmit handler for a real Supabase
// Auth call when the backend is connected; the form fields stay the same.
export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    login(email);
    navigate("/dashboard");
  }

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Sign in to see where your money's been."
      footer={
        <>
          Don't have an account?{" "}
          <Link to="/register" className="text-emerald-deep font-medium hover:underline">
            Create one
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-ink-soft mb-1.5 block">Email</span>
          <div className="relative">
            <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-line bg-surface text-sm focus:border-emerald outline-none transition-colors"
            />
          </div>
        </label>
        <label className="block">
          <span className="text-sm font-medium text-ink-soft mb-1.5 block">Password</span>
          <div className="relative">
            <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-line bg-surface text-sm focus:border-emerald outline-none transition-colors"
            />
          </div>
        </label>
        <Button type="submit" className="w-full" size="lg" icon={ArrowRight}>
          Sign In
        </Button>
        <p className="text-xs text-ink-faint text-center pt-1">
          This is a demo — any email and password will sign you in.
        </p>
      </form>
    </AuthLayout>
  );
}
