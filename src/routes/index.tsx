import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from "lucide-react";

const projects = [
  {
    number: "01",
    category: "Data analytics",
    title: "Local Business Analytics",
    summary:
      "An end-to-end analytics system that turns raw business data into clearer sales, customer, product, and regional insights.",
    detail:
      "Cleaned data in SQL, explored patterns with Python, and created four interactive Power BI dashboards with KPI cards and filters.",
    tags: ["Python", "SQL", "Power BI", "Pandas"],
    visual: "analytics",
  },
  {
    number: "02",
    category: "Machine learning",
    title: "Iris Flower Classification",
    summary:
      "A carefully evaluated Logistic Regression model for classifying iris flowers from their measured features.",
    detail:
      "Built a preprocessing and feature-scaling pipeline, explored class separation, and reviewed results with a confusion matrix and classification report.",
    tags: ["Scikit-learn", "Logistic Regression", "EDA", "Matplotlib"],
    visual: "classification",
  },
  {
    number: "03",
    category: "Full-stack product",
    title: "HungerSite",
    summary:
      "A food delivery platform bringing browsing, cart management, ordering, and administration together.",
    detail:
      "Built authentication, REST APIs, Stripe payment integration, and an admin dashboard for menu items and customer orders.",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    visual: "delivery",
    date: "Jan – Feb 2026",
  },
  {
    number: "04",
    category: "Full-stack product",
    title: "Real Estate MERN Application",
    summary:
      "A deployed property platform with authenticated listing management and search filters tailored to user criteria.",
    detail:
      "Implemented Google OAuth and create, edit, and delete flows for listings, then deployed the application on Render.",
    tags: ["React", "Express", "MongoDB", "Tailwind CSS"],
    visual: "property",
    date: "Aug – Sep 2025",
  },
];

const skillGroups = [
  {
    title: "AI & machine learning",
    items: ["Scikit-learn", "Classification", "Model evaluation", "Feature scaling", "EDA", "Prompt engineering", "Agentic AI"],
  },
  {
    title: "Data & analytics",
    items: ["Python", "Pandas", "NumPy", "SQL", "Matplotlib", "Power BI", "Jupyter Notebook"],
  },
  {
    title: "Product engineering",
    items: ["React", "JavaScript", "Node.js", "Express", "MongoDB", "REST APIs", "JWT", "Tailwind CSS"],
  },
  {
    title: "Foundations & tools",
    items: ["Java", "Data structures", "OOP", "DBMS", "Software testing", "Git", "Postman"],
  },
];

const certifications = [
  { title: "AI & Machine Learning", issuer: "FutureSkills Prime · NASSCOM", note: "Gold Category" },
  { title: "Software Testing", issuer: "IIT Kharagpur · NPTEL", note: "Elite · 2026" },
  { title: "Java Full Stack Development", issuer: "EduSkills Academy", note: "2025" },
  { title: "Design Thinking: A Primer", issuer: "NPTEL", note: "2024" },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Abdul Hamid — Applied AI & Machine Learning" },
      {
        name: "description",
        content:
          "Explore the projects, skills, and experience of Abdul Hamid, a computer science student building applied machine learning and full-stack products.",
      },
      { property: "og:title", content: "Abdul Hamid — Applied AI & Machine Learning" },
      {
        property: "og:description",
        content: "Machine learning, data analytics, and useful full-stack products by Abdul Hamid.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <main className="portfolio-shell min-h-screen text-foreground">
      <header className="portfolio-container flex items-center justify-between gap-6 py-6">
        <a href="#home" className="group flex items-center gap-3" aria-label="Abdul Hamid, home">
          <span className="grid size-10 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-sm">
            AH
          </span>
          <span className="leading-tight">
            <span className="block font-display text-sm font-extrabold tracking-tight text-foreground">Abdul Hamid</span>
            <span className="mt-1 block text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-muted-foreground">AI &amp; ML Engineer</span>
          </span>
        </a>

        <nav aria-label="Main navigation" className="flex items-center gap-7 text-sm font-medium text-muted-foreground">
          <a className="transition-colors hover:text-foreground" href="#work">Work</a>
          <a className="transition-colors hover:text-foreground" href="#about">About</a>
          <a className="transition-colors hover:text-foreground" href="#skills">Skills</a>
        </nav>

        <a
          href="mailto:ahamid234567890@gmail.com"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
        >
          Get in touch <ArrowUpRight aria-hidden="true" size={15} />
        </a>
      </header>

      <section id="home" className="portfolio-container grid min-h-[650px] items-center gap-14 pb-20 pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:pb-24 lg:pt-12">
        <div className="relative z-10">
          <p className="portfolio-kicker mb-6 flex items-center gap-2">
            <span className="size-2 rounded-full bg-[var(--portfolio-accent)]" aria-hidden="true" />
            Applied AI · Machine Learning · Product Engineering
          </p>
          <h1 className="portfolio-display max-w-3xl text-[clamp(3.2rem,7vw,5.75rem)] font-bold leading-[0.99] text-[var(--portfolio-ink)]">
            Machine learning, <span className="text-primary">made useful.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">
            I’m Abdul Hamid — a computer science student building applied ML systems, thoughtful data products, and full-stack applications.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-[var(--portfolio-ink)] px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5">
              Explore my work <ArrowRight aria-hidden="true" size={16} />
            </a>
            <a href="mailto:ahamid234567890@gmail.com" className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent">
              <Mail aria-hidden="true" size={16} /> Say hello
            </a>
          </div>
          <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-border pt-6">
            <div>
              <p className="font-display text-2xl font-bold text-[var(--portfolio-ink)]">500<span className="text-primary">+</span></p>
              <p className="mt-1 text-xs font-medium text-muted-foreground">LeetCode problems solved</p>
            </div>
            <div className="h-11 w-px bg-border" aria-hidden="true" />
            <div>
              <p className="font-display text-2xl font-bold text-[var(--portfolio-ink)]">4</p>
              <p className="mt-1 text-xs font-medium text-muted-foreground">Projects across AI &amp; full-stack</p>
            </div>
            <div className="h-11 w-px bg-border" aria-hidden="true" />
            <div>
              <p className="font-display text-2xl font-bold text-[var(--portfolio-ink)]">Gold</p>
              <p className="mt-1 text-xs font-medium text-muted-foreground">NASSCOM AI/ML certification</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[500px]">
          <div className="portfolio-grid-pattern absolute -inset-8 rounded-[2.5rem] opacity-40" aria-hidden="true" />
          <div className="portfolio-hero-panel relative overflow-hidden rounded-[2rem] p-7 text-primary-foreground sm:p-9">
            <div className="absolute -right-20 -top-20 size-64 rounded-full border border-[oklch(0.94_0.04_178_/_12%)]" aria-hidden="true" />
            <div className="absolute -right-10 -top-10 size-44 rounded-full border border-[oklch(0.94_0.04_178_/_16%)]" aria-hidden="true" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.17em] text-primary-foreground/65">A practical workflow</span>
                <span className="rounded-full border border-primary-foreground/15 px-3 py-1 text-[0.65rem] text-primary-foreground/75">01 — 03</span>
              </div>
              <h2 className="portfolio-display mt-9 max-w-sm text-3xl font-semibold leading-tight sm:text-4xl">From raw data to something people can use.</h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-primary-foreground/68">A hands-on approach across data preparation, model evaluation, and product delivery.</p>

              <div className="mt-10 space-y-3" aria-label="A three-step workflow">
                <div className="portfolio-node flex items-center gap-4 rounded-2xl p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-foreground/10 font-display text-sm font-bold">01</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">Understand the data</span>
                    <span className="mt-1 block text-xs text-primary-foreground/60">SQL · Python · exploration</span>
                  </span>
                  <span className="size-2 rounded-full bg-[var(--portfolio-accent)]" aria-hidden="true" />
                </div>
                <div className="portfolio-node flex items-center gap-4 rounded-2xl p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-foreground/10 font-display text-sm font-bold">02</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">Build &amp; evaluate</span>
                    <span className="mt-1 block text-xs text-primary-foreground/60">Scikit-learn · model metrics</span>
                  </span>
                  <span className="size-2 rounded-full bg-[var(--portfolio-accent)]" aria-hidden="true" />
                </div>
                <div className="portfolio-node flex items-center gap-4 rounded-2xl p-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-foreground/10 font-display text-sm font-bold">03</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold">Ship the experience</span>
                    <span className="mt-1 block text-xs text-primary-foreground/60">REST APIs · dashboards · apps</span>
                  </span>
                  <span className="size-2 rounded-full bg-[var(--portfolio-accent)]" aria-hidden="true" />
                </div>
              </div>
              <div className="mt-7 flex flex-wrap gap-2">
                {["Python", "Machine Learning", "Full-stack"].map((item) => (
                  <span key={item} className="rounded-full bg-primary-foreground/10 px-3 py-1.5 text-xs font-medium text-primary-foreground/80">{item}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-border bg-card px-4 py-3 shadow-lg sm:block">
            <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Currently studying</span>
            <span className="mt-1 block text-sm font-semibold text-foreground">B.Tech Computer Science</span>
          </div>
        </div>

        <a href="#work" aria-label="Scroll to selected work" className="col-span-full mt-1 hidden w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-muted-foreground transition-colors hover:text-primary lg:flex">
          Scroll to explore <ArrowDown aria-hidden="true" size={14} />
        </a>
      </section>

      <section id="work" className="border-y border-border/70 bg-card/45">
        <div className="portfolio-container portfolio-section">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="portfolio-kicker">Selected work</p>
              <h2 className="portfolio-display mt-3 text-4xl font-bold text-[var(--portfolio-ink)] sm:text-5xl">Projects with purpose.</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-muted-foreground">A mix of applied machine learning, practical analytics, and full-stack product work.</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <article key={project.number} className="portfolio-card group overflow-hidden rounded-[1.6rem]">
                <div className={`project-visual project-visual-${project.visual} relative flex h-48 items-end overflow-hidden p-6`} aria-hidden="true">
                  <span className="absolute left-6 top-5 font-display text-xs font-semibold tracking-[0.16em] text-primary/75">PROJECT / {project.number}</span>
                  <ProjectVisual kind={project.visual} />
                  <span className="relative z-10 rounded-full border border-border/70 bg-card/80 px-3 py-1.5 text-[0.68rem] font-semibold text-foreground backdrop-blur">{project.category}</span>
                  {project.date ? <span className="relative z-10 ml-auto text-xs font-medium text-muted-foreground">{project.date}</span> : null}
                </div>
                <div className="p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-xl font-bold tracking-tight text-[var(--portfolio-ink)] sm:text-2xl">{project.title}</h3>
                    <span className="mt-1 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"><ArrowUpRight aria-hidden="true" size={18} /></span>
                  </div>
                  <p className="mt-3 text-sm font-medium leading-6 text-foreground/85">{project.summary}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{project.detail}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => <span key={tag} className="rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground">{tag}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-xs text-muted-foreground">Project links were not included in the résumé; descriptions here reflect the details provided.</p>
        </div>
      </section>

      <section id="about" className="portfolio-container portfolio-section grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div>
          <p className="portfolio-kicker">A little about me</p>
          <h2 className="portfolio-display mt-3 max-w-md text-4xl font-bold leading-tight text-[var(--portfolio-ink)] sm:text-5xl">Curious by nature. Practical by design.</h2>
          <p className="mt-6 max-w-md text-base leading-7 text-muted-foreground">
            I’m pursuing a B.Tech in Computer Science and Engineering at Galgotias University. I enjoy working across the machine learning pipeline—from cleaning data and exploring patterns to evaluating models and delivering useful applications.
          </p>
          <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground">
            Alongside AI and analytics, I build full-stack products and keep strengthening my foundations through software testing, data structures, and hands-on projects.
          </p>
          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2.5 text-sm font-medium text-foreground">
            <span className="size-2 rounded-full bg-[var(--portfolio-accent)]" aria-hidden="true" /> B.Tech · 2023–2027 · Galgotias University
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[1.6rem] bg-[var(--portfolio-ink)] p-6 text-primary-foreground sm:col-span-2 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/55">Education</p>
            <h3 className="portfolio-display mt-4 text-2xl font-bold">B.Tech, Computer Science and Engineering</h3>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-primary-foreground/15 pt-4 text-sm">
              <span className="text-primary-foreground/75">Galgotias University</span>
              <span className="font-semibold">CGPA 7.92 · 2023–2027</span>
            </div>
          </div>
          <div className="portfolio-card rounded-[1.6rem] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Before university</p>
            <h3 className="mt-4 font-display text-lg font-bold text-[var(--portfolio-ink)]">Senior Secondary</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Kendriya Vidyalaya, Balrampur</p>
            <p className="mt-4 text-sm font-semibold text-foreground">75.8% · 2022</p>
          </div>
          <div className="portfolio-card rounded-[1.6rem] p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Foundation</p>
            <h3 className="mt-4 font-display text-lg font-bold text-[var(--portfolio-ink)]">Secondary</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Jesus &amp; Mary School and College, Balrampur</p>
            <p className="mt-4 text-sm font-semibold text-foreground">78.67% · 2020</p>
          </div>
        </div>
      </section>

      <section id="skills" className="border-y border-border/70 bg-card/45">
        <div className="portfolio-container portfolio-section">
          <div className="max-w-2xl">
            <p className="portfolio-kicker">Tools I work with</p>
            <h2 className="portfolio-display mt-3 text-4xl font-bold text-[var(--portfolio-ink)] sm:text-5xl">A practical, growing toolkit.</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">From data preparation and model evaluation to APIs, interfaces, and analytics dashboards.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group, index) => (
              <div key={group.title} className="portfolio-card rounded-[1.4rem] p-5 sm:p-6">
                <span className="font-display text-xs font-bold tracking-[0.16em] text-primary">0{index + 1}</span>
                <h3 className="mt-4 min-h-12 font-display text-base font-bold text-[var(--portfolio-ink)]">{group.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((skill) => <li key={skill} className="flex items-center gap-2 text-sm text-muted-foreground"><span className="size-1.5 rounded-full bg-[var(--portfolio-accent)]" aria-hidden="true" />{skill}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="portfolio-container portfolio-section grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="portfolio-kicker">Learning &amp; recognition</p>
          <h2 className="portfolio-display mt-3 text-4xl font-bold text-[var(--portfolio-ink)] sm:text-5xl">Building strong foundations.</h2>
          <p className="mt-5 max-w-sm text-base leading-7 text-muted-foreground">Certifications and milestones that reflect a steady commitment to learning and problem-solving.</p>
          <div className="mt-8 rounded-2xl border border-border bg-card p-5">
            <p className="font-display text-3xl font-bold text-[var(--portfolio-ink)]">1560<span className="text-primary">+</span></p>
            <p className="mt-1 text-sm text-muted-foreground">LeetCode contest rating · 500+ problems solved</p>
          </div>
        </div>
        <div className="divide-y divide-border rounded-[1.6rem] border border-border bg-card px-5 sm:px-7">
          {certifications.map((certification, index) => (
            <div key={certification.title} className="grid grid-cols-[36px_minmax(0,1fr)_auto] items-center gap-3 py-5 sm:gap-5">
              <span className="grid size-9 place-items-center rounded-xl bg-accent text-xs font-bold text-accent-foreground">0{index + 1}</span>
              <div className="min-w-0">
                <h3 className="truncate font-display text-sm font-bold text-[var(--portfolio-ink)] sm:text-base">{certification.title}</h3>
                <p className="mt-1 text-xs leading-5 text-muted-foreground sm:text-sm">{certification.issuer}</p>
              </div>
              <span className="shrink-0 rounded-full bg-secondary px-2.5 py-1.5 text-[0.65rem] font-semibold text-secondary-foreground sm:px-3 sm:text-xs">{certification.note}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="portfolio-container pb-20 sm:pb-28">
        <div className="relative overflow-hidden rounded-[2rem] bg-[var(--portfolio-ink)] px-6 py-12 text-primary-foreground sm:px-12 sm:py-14 lg:px-16">
          <div className="absolute -right-24 -top-36 size-96 rounded-full border border-primary-foreground/10" aria-hidden="true" />
          <div className="absolute -right-5 -top-16 size-64 rounded-full border border-primary-foreground/10" aria-hidden="true" />
          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.17em] text-primary-foreground/60">Let’s connect</p>
              <h2 className="portfolio-display mt-4 max-w-2xl text-4xl font-bold leading-tight sm:text-5xl">Have a meaningful problem to solve?</h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-primary-foreground/70">I’d be glad to hear about your team, project, or opportunity.</p>
            </div>
            <a href="mailto:ahamid234567890@gmail.com" className="inline-flex w-fit items-center gap-3 rounded-full bg-primary-foreground px-6 py-3.5 text-sm font-bold text-[var(--portfolio-ink)] transition-transform hover:-translate-y-0.5">
              <Mail aria-hidden="true" size={17} /> Email Abdul <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
          <div className="relative mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-primary-foreground/15 pt-5 text-sm text-primary-foreground/70">
            <a className="transition-colors hover:text-primary-foreground" href="mailto:ahamid234567890@gmail.com">ahamid234567890@gmail.com</a>
            <a className="transition-colors hover:text-primary-foreground" href="tel:+919044288589">+91 90442 88589</a>
          </div>
        </div>
      </section>

      <footer className="portfolio-container flex flex-col justify-between gap-3 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
        <p>© Abdul Hamid · Built with curiosity.</p>
        <a href="#home" className="inline-flex w-fit items-center gap-2 font-semibold transition-colors hover:text-primary">Back to top <ArrowUpRight aria-hidden="true" size={13} /></a>
      </footer>
    </main>
  );
}

type ProjectVisualKind = (typeof projects)[number]["visual"];

function ProjectVisual({ kind }: { kind: ProjectVisualKind }) {
  if (kind === "analytics") {
    return (
      <div className="visual-analytics absolute inset-x-7 bottom-6 top-12 flex items-end gap-3 px-5 pb-2">
        {[34, 56, 44, 72, 60, 88, 68, 96, 78, 100].map((height, index) => (
          <span key={`${height}-${index}`} className="min-w-2 flex-1 rounded-t-md bg-primary/20" style={{ height: `${height}%` }} />
        ))}
        <span className="absolute left-5 right-5 top-6 h-px bg-primary/15" />
        <span className="absolute left-5 right-5 top-1/2 h-px bg-primary/15" />
      </div>
    );
  }

  if (kind === "classification") {
    return (
      <div className="absolute inset-x-6 bottom-7 top-12">
        <span className="absolute left-[15%] top-[20%] size-3 rounded-full bg-primary/55" />
        <span className="absolute left-[24%] top-[52%] size-2.5 rounded-full bg-primary/40" />
        <span className="absolute left-[35%] top-[33%] size-4 rounded-full bg-primary/65" />
        <span className="absolute left-[49%] top-[62%] size-3 rounded-full bg-primary/45" />
        <span className="absolute left-[58%] top-[22%] size-2.5 rounded-full bg-primary/55" />
        <span className="absolute left-[69%] top-[46%] size-4 rounded-full bg-primary/35" />
        <span className="absolute left-[79%] top-[28%] size-3 rounded-full bg-primary/65" />
        <span className="absolute left-[42%] top-[15%] size-2 rounded-full bg-primary/35" />
        <span className="absolute left-[65%] top-[70%] size-2.5 rounded-full bg-primary/55" />
        <span className="absolute inset-2 rounded-[50%] border border-dashed border-primary/20" />
      </div>
    );
  }

  if (kind === "delivery") {
    return (
      <div className="absolute inset-x-7 bottom-6 top-12 flex items-end gap-3">
        {["w-1/3", "w-1/2", "w-2/3"].map((width, index) => (
          <div key={width} className={`relative h-[70%] ${width} rounded-t-xl border border-border/70 bg-card/65`}>
            <span className="absolute inset-x-3 top-3 h-2 rounded-full bg-primary/15" />
            <span className="absolute inset-x-3 top-8 h-2 rounded-full bg-primary/10" />
            <span className={`absolute inset-x-3 bottom-3 h-8 rounded-lg ${index === 1 ? "bg-[var(--portfolio-accent)]/45" : "bg-accent"}`} />
          </div>
        ))}
        <span className="absolute right-0 top-4 rounded-full border border-border/70 bg-card px-3 py-1.5 text-[0.6rem] font-semibold text-muted-foreground">order → kitchen → delivery</span>
      </div>
    );
  }

  return (
    <div className="absolute inset-x-7 bottom-6 top-12 flex items-end justify-center gap-4">
      <div className="relative h-[72%] w-[27%] rounded-t-[2rem] border border-border/70 bg-card/70">
        <span className="absolute inset-x-3 top-4 h-10 rounded-t-2xl bg-accent" />
        <span className="absolute inset-x-3 top-[4.3rem] h-px bg-primary/20" />
        <span className="absolute bottom-3 left-1/2 h-8 w-5 -translate-x-1/2 rounded-t-full bg-primary/15" />
      </div>
      <div className="relative h-[92%] w-[34%] rounded-t-[2rem] border border-border/70 bg-card/85">
        <span className="absolute inset-x-3 top-4 h-10 rounded-t-2xl bg-[var(--portfolio-accent)]/35" />
        <span className="absolute inset-x-3 top-[4.3rem] h-px bg-primary/20" />
        <span className="absolute bottom-3 left-1/2 h-8 w-5 -translate-x-1/2 rounded-t-full bg-primary/15" />
      </div>
      <div className="relative h-[60%] w-[25%] rounded-t-[2rem] border border-border/70 bg-card/60">
        <span className="absolute inset-x-3 top-4 h-9 rounded-t-2xl bg-accent" />
        <span className="absolute inset-x-3 top-[3.9rem] h-px bg-primary/20" />
        <span className="absolute bottom-3 left-1/2 h-7 w-5 -translate-x-1/2 rounded-t-full bg-primary/15" />
      </div>
    </div>
  );
}