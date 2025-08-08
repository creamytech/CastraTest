import React from "react";
import clsx from "clsx";
export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea ref={ref} className={clsx("w-full rounded-md border border-gold/30 bg-transparent px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gold/40", className)} {...props} />
));
Textarea.displayName = "Textarea";
