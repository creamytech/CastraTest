import { Badge } from "./ui/badge";
export default function TrustBar({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((t) => (
        <Badge key={t} variant="outline">{t}</Badge>
      ))}
    </div>
  );
}
