import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock, ArrowRight } from "lucide-react";
import AuthLayout from "../components/layout/AuthLayout";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";

// Mock account creation — see the note in Login.jsx. Replace with Supabase Auth
// sign-up once the backend exists; form shape can stay the same.
export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    register(name, email);
    navigate("/dashboard");
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Set up ExpenseFlow in under a minute."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="text-emerald-deep font-medium hover:underline">
            Sign in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="text-sm font-medium text-ink-soft mb-1.5 block">Full name</span>
          <div className="relative">
            <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" />
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Amohelang"
              className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-line bg-surface text-sm focus:border-emerald outline-none transition-colors"
            />
          </div>
        </label>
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
              placeholder="Create a password"
              className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-line bg-surface text-sm focus:border-emerald outline-none transition-colors"
            />
          </div>
        </label>
        <Button type="submit" className="w-full" size="lg" icon={ArrowRight}>
          Create Account
        </Button>
        <p className="text-xs text-ink-faint text-center pt-1">
          This is a demo — no account data is sent anywhere.
        </p>
      </form>
    </AuthLayout>
  );
}
