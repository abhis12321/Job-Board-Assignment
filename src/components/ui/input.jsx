export function Input({ className = "", type = "text", error, ...props }) {
  const classes = `flex h10 w-full px-3 py-2.5 rounded-md border border-input bg-transparent text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 border-gray-300 focus-visible:ring-blue-500 focus:ring-[#1570ef] focus:border-[#1570ef] ${
    error ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""
  } ${className}`;
  return <input type={type} className={classes} {...props} />;
}
