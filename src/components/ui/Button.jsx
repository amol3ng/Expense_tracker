const variants = {
  primary: "bg-emerald text-white hover:bg-emerald-deep shadow-soft",
  secondary: "bg-surface text-ink border border-line hover:border-emerald hover:text-emerald",
  ghost: "text-ink-soft hover:text-ink hover:bg-surface-sunk",
  danger: "bg-rose-mist text-rose hover:bg-rose hover:text-white",
};

const sizes = {
  sm: "text-sm px-3 py-1.5 gap-1.5",
  md: "text-sm px-4 py-2.5 gap-2",
  lg: "text-base px-5 py-3 gap-2",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  icon: Icon,
  as: Tag = "button",
  ...rest
}) {
  return (
    <Tag
      className={`inline-flex items-center justify-center rounded-full font-medium transition-colors duration-150 whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {Icon && <Icon size={16} strokeWidth={2.25} />}
      {children}
    </Tag>
  );
}
