import { Card } from "./ui/card";
export default function GlowCard({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <Card className={`glass border border-gold/20 shadow-glow ${className}`}>{children}</Card>;
}
