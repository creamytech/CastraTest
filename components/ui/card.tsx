import clsx from "clsx";
export function Card({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <div className={clsx("rounded-md border bg-white/70 dark:bg-white/[0.05] backdrop-blur", className)}>{children}</div>;
}
