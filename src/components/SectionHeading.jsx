export default function SectionHeading({ eyebrow, title, description, number }) {
  return (
    <div className="mb-10 max-w-3xl">
      <div className="mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
        {number && <span className="text-muted">{number}</span>}
        <span>{eyebrow}</span>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 max-w-2xl text-base leading-7 text-muted">{description}</p>}
    </div>
  );
}
