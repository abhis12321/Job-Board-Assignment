// Textarea Component
export function Textarea({ className = "", ...props }) {
  const classes = `flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-4 py-2.5 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 border-gray-300 focus-visible:ring-blue-500 resize-none focus:ring-[#1570ef] focus:border-[#1570ef] ${className}`;
  return <textarea className={classes} {...props} />;
}
