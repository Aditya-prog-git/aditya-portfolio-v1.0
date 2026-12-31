import { ArrowUpRight, FileText } from "lucide-react";

export default function PublicationItem({ publication, index }) {
  return (
    <article className="group grid gap-4 border-t border-line py-7 md:grid-cols-[64px_1fr_100px] md:gap-7">
      <div className="flex items-start gap-3 md:block">
        <FileText className="mt-1 text-accent md:mb-3" size={20} />
        <span className="font-mono text-xs text-muted">0{index + 1}</span>
      </div>
      <div>
        <div className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent">{publication.year} · {publication.venue}</div>
        <h3 className="max-w-4xl text-lg font-semibold leading-7 text-white transition-colors group-hover:text-accent sm:text-xl">{publication.title}</h3>
        <p className="mt-2 text-sm leading-6 text-muted">{publication.authors}</p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-muted/80">{publication.note}</p>
      </div>
      <a href={publication.href} className="inline-flex items-center gap-1 text-sm font-medium text-white hover:text-accent md:justify-end">
        Paper link <ArrowUpRight size={15} />
      </a>
    </article>
  );
}
