// Label Component
export function Label({ className = "", children, htmlFor, ...props }) {
  const classes = `text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-700 ${className}`;
  return (
    <label htmlFor={htmlFor} className={classes} {...props}>
      {children}
    </label>
  );
}
