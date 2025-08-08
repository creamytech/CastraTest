export default function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <div className="text-teal text-sm tracking-wide mb-1">{eyebrow}</div>
      <h2 className="h-serif text-2xl md:text-3xl">{title}</h2>
    </div>
  );
}
