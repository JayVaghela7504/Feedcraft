type MarqueeProps = {
  items: { icon: React.ReactNode; label: string }[];
};

export default function Marquee({ items }: MarqueeProps) {
  const loop = [...items, ...items];

  return (
    <div className="marquee-wrapper relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="marquee-track flex w-max items-center gap-12 py-2">
        {loop.map((item, i) => (
          <div
            key={`${item.label}-${i}`}
            className="flex shrink-0 items-center gap-2.5 text-neutral-500"
          >
            <span className="text-brand-navy/70">{item.icon}</span>
            <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
