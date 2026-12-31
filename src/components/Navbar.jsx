import { useState } from "react";
import { Menu, X, ArrowUpRight, Moon } from "lucide-react";
import { profile } from "../data/portfolio";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Research", "#publications"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-ink/85 backdrop-blur-xl">
      <nav className="container-shell flex h-[72px] items-center justify-between">
        <a href="#home" className="text-lg font-bold tracking-tight text-white">
          ARS<span className="text-accent">.</span>
        </a>
        <div className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="nav-link">{label}</a>
          ))}
          <a className="button-outline !px-4 !py-2 text-sm" href={profile.resume}>
            Resume <ArrowUpRight size={15} />
          </a>
        </div>
        <button className="rounded-lg border border-line p-2 text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-line bg-panel px-6 py-5 md:hidden">
          <div className="container-shell flex flex-col gap-4">
            {links.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setOpen(false)} className="nav-link text-base">{label}</a>
            ))}
            <a href={profile.resume} className="button-outline w-fit">View resume <ArrowUpRight size={15} /></a>
          </div>
        </div>
      )}
    </header>
  );
}
