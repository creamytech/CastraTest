import clsx from "clsx";
import React from "react";
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input ref={ref} className={clsx("h-9 w-full rounded-md border border-gold/30 bg-transparent px-3 text-sm outline-none focus:ring-2 focus:ring-gold/40", className)} {...props} />
));
Input.displayName = "Input";
