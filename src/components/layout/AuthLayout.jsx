import { Link } from "react-router-dom";
import FlowMark from "../ui/FlowMark";

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex flex-col justify-between w-[42%] bg-ink text-white p-12 relative overflow-hidden">
        <div className="absolute -bottom-16 -left-16 w-96 h-64 text-white/10" aria-hidden="true">
          <FlowMark className="w-full h-full" strokeWidth={10} />
        </div>
        <Link to="/" className="flex items-center gap-2.5 relative">
          <FlowMark className="w-9 h-6 text-emerald-light" />
          <span className="font-display font-semibold text-lg">ExpenseFlow</span>
        </Link>
        <div className="relative">
          <p className="font-display text-3xl leading-snug font-medium max-w-sm">
            "Understanding where your money goes is the first real step to controlling it."
          </p>
          <p className="text-white/50 text-sm mt-4">— Every ExpenseFlow user, eventually</p>
        </div>
        <div />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12 bg-surface-soft">
        <div className="w-full max-w-sm">
          <Link to="/" className="lg:hidden flex items-center gap-2 text-emerald-deep mb-8 justify-center">
            <FlowMark className="w-8 h-6" />
            <span className="font-display font-semibold text-lg text-ink">ExpenseFlow</span>
          </Link>
          <h1 className="text-2xl font-semibold tracking-tight text-center">{title}</h1>
          {subtitle && <p className="text-ink-soft text-sm text-center mt-2">{subtitle}</p>}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-6 text-center text-sm text-ink-soft">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
