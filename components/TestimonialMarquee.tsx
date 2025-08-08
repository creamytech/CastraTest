export default function TestimonialMarquee({ items, className = "" }: { items: { quote: string; name: string; role: string }[]; className?: string }) {
  const list = [...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`}>
      <div className="marquee">
        {list.map((t, i) => (
          <div key={i} className="min-w-[320px] max-w-sm glass border border-gold/20 rounded-md p-4">
            <div className="text-sm">“{t.quote}”</div>
            <div className="text-xs text-slate mt-2">— {t.name}, {t.role}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
