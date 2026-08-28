import { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({ open, onClose, title, children, footer }) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose?.();
    }
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div
        className="absolute inset-0 bg-ink/40 backdrop-blur-[2px] animate-fadeUp"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative w-full sm:max-w-md bg-surface rounded-t-xl2 sm:rounded-xl2 shadow-card border border-line max-h-[90vh] overflow-y-auto animate-fadeUp"
      >
        <div className="flex items-center justify-between px-5 sm:px-6 pt-5 pb-4 border-b border-line sticky top-0 bg-surface">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-full text-ink-faint hover:text-ink hover:bg-surface-sunk transition-colors"
          >
            <X size={18} />
          </button>
        </div>
        <div className="px-5 sm:px-6 py-5">{children}</div>
        {footer && <div className="px-5 sm:px-6 pb-5 pt-2 flex justify-end gap-2">{footer}</div>}
      </div>
    </div>
  );
}
