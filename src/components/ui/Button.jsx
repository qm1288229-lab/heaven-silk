export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  ...props
}) {
  const styles =
    variant === "secondary"
      ? "border border-stone-300 bg-white text-stone-800 hover:border-stone-400 hover:bg-stone-100"
      : "bg-stone-900 text-white hover:bg-stone-700";
  const classes = `inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${styles} ${className}`;

  if (href) {
    return (
      <a className={classes} href={href} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
