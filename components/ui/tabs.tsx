"use client";
import React from "react";
import clsx from "clsx";
type TabsContext = { value: string; onValueChange: (v: string) => void };
const Ctx = React.createContext<TabsContext | null>(null);
export function Tabs({ value, onValueChange, children }: { value: string; onValueChange: (v: string) => void; children: React.ReactNode }) {
  return <Ctx.Provider value={{ value, onValueChange }}>{children}</Ctx.Provider>;
}
export function TabsList({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={clsx("inline-flex items-center gap-1 p-1 rounded-md border border-gold/20", className)}>{children}</div>;
}
export function TabsTrigger({ value, children }: { value: string; children: React.ReactNode }) {
  const ctx = React.useContext(Ctx)!; const active = ctx.value === value;
  return <button className={clsx("px-3 py-1 rounded-md text-sm", active ? "bg-indigo text-soft" : "hover:bg-indigo/5")} onClick={() => ctx.onValueChange(value)}>{children}</button>;
}
