export function Button({
  children,
  variant = "default",
  size = "default",
  className = "",
  disabled = false,
  type = "button",
  onClick,
  ...props
}) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background";

  const variants = {
    default:
      "bg-primary text-primary-foreground hover:bg-primary/90 bg-slate-900 text-white hover:bg-slate-800",
    outline:
      "border border-input hover:bg-accent hover:text-accent-foreground border-gray-300",
    ghost: "hover:bg-accent hover:text-accent-foreground hover:bg-gray-100",
    blue: "bg-[#1570ef] text-white hover:bg-[#1570ef]/90 active:ring-[#1570ef]",
    secondary:
      "bg-secondary text-secondary-foreground hover:bg-secondary/80 bg-gray-100 text-gray-900 hover:bg-gray-200",
    naive: "",
  };

  const sizes = {
    default: "h-10 py-2 px-4 text-sm",
    sm: "h-9 px-3 rounded-lg text-sm",
    lg: "h-11 px-8 rounded-md text-base",
    xs: "h-8 px-2 text-xs",
    naive: "text-sm",
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}
