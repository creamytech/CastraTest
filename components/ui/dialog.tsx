"use client";
import React from "react";
import clsx from "clsx";

type CtxType = { open: boolean; setOpen: (o: boolean) => void };
const Ctx = React.createContext<CtxType | null>(null);

export function Dialog({ open: controlled, onOpenChange, children }: { open?: boolean; onOpenChange?: (o: boolean) => void; children: React.ReactNode }) {
  const [inner, setInner] = React.useState(false);
  const isControlled = controlled !== undefined;
  const open = isControlled ? !!controlled : inner;
  const setOpen = (o: boolean) => {
    if (!isControlled) setInner(o);
    onOpenChange?.(o);
  };
  return <Ctx.Provider value={{ open, setOpen }}>{children}</Ctx.Provider>;
}

export function DialogTrigger({ asChild, children }: { asChild?: boolean; children: React.ReactNode }) {
  const ctx = React.useContext(Ctx)!;
  const onClick = () => ctx.setOpen(true);
  if (asChild && React.isValidElement(children)) {
    const orig = (children as any).props?.onClick;
    return React.cloneElement(children as any, { onClick: (...args: any[]) => { orig?.(...args); onClick(); } });
  }
  return <button onClick={onClick}>{children}</button>;
}

export function DialogContent({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ctx = React.useContext(Ctx)!;
  if (!ctx.open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/30" onClick={() => ctx.setOpen(false)} />
      <div className={clsx("absolute left-1/2 top-1/2 w-[94vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-md glass border border-gold/30 p-4", className)}>
        {children}
      </div>
    </div>
  );
}

export function DialogHeader({ children }: { children: React.ReactNode }) { return <div className="mb-3">{children}</div>; }
export function DialogTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={clsx("text-lg font-semibold", className)}>{children}</div>;
}
