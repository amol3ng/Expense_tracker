export default function Card({ children, className = "", padded = true, as: Tag = "div", ...rest }) {
  return (
    <Tag
      className={`bg-surface rounded-xl2 border border-line shadow-soft ${padded ? "p-5 sm:p-6" : ""} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
