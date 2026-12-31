
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  GraduationCap,
  BriefcaseBusiness,
} from "lucide-react";

import Navbar from "./components/Navbar";
import SectionHeading from "./components/SectionHeading";
import ProjectItem from "./components/ProjectItem";
import PublicationItem from "./components/PublicationItem";

import {
  profile,
  skills,
  projects,
  publications,
} from "./data/portfolio";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

function SocialLink({ href, icon: Icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="social-link"
    >
      <Icon size={18} />
      <span>{label}</span>
      <ArrowUpRight size={13} className="opacity-50" />
    </a>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-24 pt-36 sm:pt-44"
    >
      <div className="hero-glow" />

      <div className="container-shell relative grid items-center gap-14 lg:grid-cols-[1fr_340px]">

        {/* Introduction */}
        <motion.div initial="hidden" animate="visible" variants={fadeUp}>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-line bg-panel/70 px-3 py-2 text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
            Open to Software Development Opportunities
          </div>

          <p className="mb-4 text-sm font-medium tracking-wide text-accent">
            HELLO, I'M
          </p>

          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-[-0.045em] text-white sm:text-6xl lg:text-7xl">
            Aditya Raj <span className="gradient-text">Singh.</span>
          </h1>

          <h2 className="mt-6 text-lg font-medium leading-relaxed text-slate-200 sm:text-xl">
            Software Developer
            <span className="text-muted"> / </span>
            Backend Engineering
            <span className="text-muted"> / </span>
            RAG & LLM Applications
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-muted">
            Computer Science graduate from Thapar Institute of Engineering
            and Technology, interested in building reliable software systems,
            backend applications and exploring LLM-powered solutions through
            Retrieval-Augmented Generation (RAG) and agentic workflows.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#projects" className="button-primary">
              Explore projects <ArrowUpRight size={16} />
            </a>

            <a href={profile.resume} className="button-outline">
              <Download size={16} /> Download resume
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-2">
            <SocialLink href={profile.github} icon={Github} label="GitHub" />
            <SocialLink href={profile.linkedin} icon={Linkedin} label="LinkedIn" />
            <SocialLink href={profile.scholar} icon={GraduationCap} label="Scholar" />
            <SocialLink href={`mailto:${profile.email}`} icon={Mail} label="Email" />
          </div>
        </motion.div>

        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="relative mx-auto w-full max-w-[310px]"
        >
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-violet-500/20 via-blue-500/10 to-transparent blur-2xl" />

          <div className="relative rounded-[1.7rem] border border-white/10 bg-gradient-to-br from-[#1a1e2a] to-[#10131b] p-3 shadow-glow">

            {/* Actual portrait */}
            <div className="aspect-[4/5] overflow-hidden rounded-[1.2rem] border border-white/5 bg-[#171b26]">
              <img
                src="/linkdin-profile-pic.png"
                alt="Aditya Raj Singh"
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* Education details */}
            <div className="px-2 pb-1 pt-4">
              <p className="text-sm font-semibold text-white">
                Computer Science
              </p>
              <p className="mt-1 text-xs text-muted">
                Thapar Institute · 2026
              </p>
            </div>
          </div>

          {/* CGPA badge */}
          <div className="absolute -bottom-5 -right-5 z-10 rounded-xl border border-line bg-panel px-4 py-3 shadow-xl">
            <p className="text-xs text-muted">Graduation CGPA</p>
            <p className="mt-1 text-xl font-semibold text-white">
              8.31{" "}
              <span className="text-xs font-normal text-muted">/ 10</span>
            </p>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-muted hover:text-white sm:flex"
      >
        Scroll to explore <ArrowDown size={14} />
      </a>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section-wrap">
      <div className="container-shell">
        <SectionHeading
          number="01"
          eyebrow="A little about me"
          title="About"
          description="A computer science graduate interested in software engineering, intelligent systems and applied research."
        />

        <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <p className="text-base leading-8 text-slate-300">
              I enjoy working across the software development lifecycle —
              from designing backend logic and building web applications
              to experimenting with machine learning models. My projects
              and research have given me opportunities to explore both
              practical engineering and data-driven problem solving.
            </p>

            <p className="mt-5 text-base leading-8 text-muted">
              I am particularly interested in writing maintainable code,
              understanding how systems work under the hood and building
              solutions that solve meaningful problems.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              <span className="tech-tag">Software engineering</span>
              <span className="tech-tag">AI / ML</span>
              <span className="tech-tag">Research</span>
              <span className="tech-tag">Problem solving</span>
            </div>
          </div>

          <div className="space-y-7">
            <div className="info-row">
              <div className="info-icon">
                <GraduationCap size={19} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted">
                  Education
                </p>
                <h3 className="mt-1 font-semibold text-white">
                  Thapar Institute of Engineering and Technology
                </h3>
                <p className="mt-1 text-sm text-muted">
                  B.E. Computer Science · 2022–2026 · CGPA 8.31/10
                </p>
              </div>
            </div>

            <div className="info-row">
              <div className="info-icon">
                <BriefcaseBusiness size={19} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted">
                  Experience
                </p>
                <h3 className="mt-1 font-semibold text-white">
                  Web Developer · Kohinoorr.in
                </h3>
                <p className="mt-1 text-sm text-muted">
                  August 2024 – September 2024
                </p>
                <p className="mt-3 text-sm leading-6 text-muted">
                  Built a Firebase-powered real-time content module,
                  implemented validated uploads and Google Sheets
                  synchronization, and integrated automated lead emails.
                </p>
              </div>
            </div>

            <div className="info-row">
              <div className="info-icon">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-muted">
                  Based in
                </p>
                <h3 className="mt-1 font-semibold text-white">India</h3>
                <p className="mt-1 text-sm text-muted">
                  Open to relevant opportunities
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section
      id="skills"
      className="section-wrap border-y border-white/[0.04] bg-[#0e1118]"
    >
      <div className="container-shell">
        <SectionHeading
          number="02"
          eyebrow="What I work with"
          title="Technical skills"
          description="A snapshot of the languages, tools and concepts I have used across software development and applied machine learning."
        />

        <div className="grid gap-x-12 md:grid-cols-2">
          {skills.map((group, index) => (
            <motion.div
              key={group.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeUp}
              className="border-t border-line py-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">
                    {group.title}
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-6 text-muted">
                    {group.description}
                  </p>
                </div>

                <span className="font-mono text-xs text-accent">
                  0{index + 1}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="skill-pill">
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="section-wrap">
      <div className="container-shell">
        <SectionHeading
          number="03"
          eyebrow="Selected work"
          title="Projects"
          description="Engineering projects and research-oriented work, presented with a focus on the problem, implementation and technologies involved."
        />

        <div>
          {projects.map((project) => (
            <ProjectItem key={project.number} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Publications() {
  return (
    <section
      id="publications"
      className="section-wrap border-y border-white/[0.04] bg-[#0e1118]"
    >
      <div className="container-shell">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading
            number="04"
            eyebrow="Research & writing"
            title="Publications"
            description="Research contributions across machine learning, intelligent energy systems, natural language processing and computer vision."
          />

          <a
            href={profile.scholar}
            target="_blank"
            rel="noreferrer"
            className="mb-10 inline-flex w-fit items-center gap-2 text-sm font-medium text-accent hover:text-white"
          >
            Google Scholar profile <ArrowUpRight size={16} />
          </a>
        </div>

        <div>
          {publications.map((publication, index) => (
            <PublicationItem
              key={publication.title}
              publication={publication}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="pb-20">
      <div className="container-shell">
        <div className="relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-[#171b29] to-[#10131b] px-7 py-12 sm:px-12 sm:py-16">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />

          <div className="relative max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Have an opportunity?
            </p>

            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
              Let's build something meaningful.
            </h2>

            <p className="mt-5 text-base leading-7 text-muted">
              I'm interested in connecting around software engineering,
              AI/ML and research opportunities.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="button-primary">
                <Mail size={16} /> Get in touch
              </a>

              <a href={profile.resume} className="button-outline">
                <Download size={16} /> Resume
              </a>
            </div>

            <p className="mt-6 text-sm text-muted">{profile.email}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-ink text-white">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Publications />
        <Contact />
      </main>

      <footer className="border-t border-line py-7">
        <div className="container-shell flex flex-col justify-between gap-3 text-xs text-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} Aditya Raj Singh. Built with React & Tailwind CSS.
          </p>
          <a href="#home" className="hover:text-white">
            Back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}