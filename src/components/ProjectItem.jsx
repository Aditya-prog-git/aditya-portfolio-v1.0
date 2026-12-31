import { ArrowUpRight } from "lucide-react";

export default function ProjectItem({ project }) {
  return (
    <article className="group grid gap-5 border-t border-line py-8 md:grid-cols-[72px_1fr_180px] md:gap-8">
      <span className="pt-1 font-mono text-sm text-accent">{project.number}</span>
      <div>
        <div className="mb-3 flex flex-wrap items-center gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">{project.category}</span>
          <span className="rounded-full border border-line px-2.5 py-1 text-[11px] text-muted">{project.type}</span>
        </div>
        <h3 className="text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-accent sm:text-2xl">{project.title}</h3>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((item) => <span key={item} className="tech-tag">{item}</span>)}
        </div>
      </div>
      <div className="flex flex-wrap content-start gap-x-4 gap-y-3 md:flex-col md:items-start">
        {project.links.map((link) => (
          <a key={link.label} href={link.href} className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-accent">
            {link.label} <ArrowUpRight size={15} />
          </a>
        ))}
      </div>
    </article>
  );
}
