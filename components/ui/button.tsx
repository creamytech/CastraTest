import { cva, type VariantProps } from "class-variance-authority";
import clsx from "clsx";
import React from "react";
const styles = cva("inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none disabled:opacity-60 disabled:pointer-events-none",{
  variants:{ variant:{ default:"bg-indigo text-soft hover:opacity-90", outline:"bg-transparent border border-gold text-indigo hover:bg-indigo/5", ghost:"bg-transparent hover:bg-indigo/5", secondary:"bg-gold text-indigo hover:opacity-90" }, size:{ default:"h-9 px-4", lg:"h-11 px-6", icon:"h-9 w-9 p-0" } }, defaultVariants:{ variant:"default", size:"default" }
});
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof styles> {}
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, ...props }, ref) => (
  <button ref={ref} className={clsx(styles({ variant, size }), className)} {...props} />
));
Button.displayName = "Button";
