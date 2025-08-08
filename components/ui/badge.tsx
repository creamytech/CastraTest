import clsx from "clsx";
export function Badge({ children, variant = "default" as "default" | "outline" }) {
  return <span className={clsx("px-2 py-0.5 rounded-full text-xs", variant === "outline" ? "border border-gold/40" : "bg-gold text-indigo")}>{children}</span>;
}
