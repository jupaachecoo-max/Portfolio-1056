type Props = {
  index: string;
  label: string;
  title: string;
  subtitle?: string;
};

export function SectionHeading({ index, label, title, subtitle }: Props) {
  return (
    <div className="reveal max-w-2xl">
      <span className="font-mono text-[11px] tracking-[0.22em] text-orange uppercase">
        [ {index} — {label} ]
      </span>
      <h2 className="mt-3 font-display text-4xl leading-[0.95] tracking-tight text-olive sm:text-5xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-olive-soft">{subtitle}</p>
      ) : null}
    </div>
  );
}
