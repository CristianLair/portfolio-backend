import Navbar from "@/components/Navbar"
import About from "@/components/About"
import Experience from "@/components/Experience"
import Projects from "@/components/Projects"
import Skills from "@/components/Skills"
import Education from "@/components/Education"
import Contact from "@/components/Contact"

const heroTags = ["Go", "Node.js", "Python", "Microservicios", "AI-Assisted Engineering"]

const stats = [
  { value: "+4 años", label: "Experiencia backend" },
  { value: "Fintech", label: "Sistemas en producción" },
  { value: "Accenture", label: "Asignado a Mercado Libre" },
  { value: "Remoto", label: "Disponibilidad" },
]

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="top" className="relative mx-auto max-w-5xl px-6 pb-20 pt-16 sm:pt-24">

        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[620px] overflow-hidden">
          <div className="bg-grid absolute inset-0" />
          <div className="absolute left-1/2 top-[-220px] h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />
          <div className="absolute right-[-120px] top-[120px] h-[280px] w-[280px] rounded-full bg-accent-2/15 blur-[100px]" />
        </div>

        <section className="space-y-8">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-1.5 text-xs font-medium text-accent">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-3 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-3" />
            </span>
            Disponible para roles remotos
          </div>

          <div className="animate-fade-up space-y-5" style={{ animationDelay: "80ms" }}>
            <h1 className="max-w-3xl text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
              Senior Software Engineer
              <span className="mt-2 block bg-gradient-to-r from-accent via-sky-300 to-accent-2 bg-clip-text text-transparent">
                Backend · Go · Node.js · Python
              </span>
            </h1>

            <p className="max-w-2xl text-lg leading-8 text-muted">
              Diseño y mantengo microservicios e integraciones financieras en
              entornos productivos, con experiencia en ingeniería asistida por IA.
            </p>
          </div>

          <div className="animate-fade-up flex flex-wrap items-center gap-3" style={{ animationDelay: "160ms" }}>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-2 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-accent/20 transition-transform hover:-translate-y-0.5"
            >
              Hablemos
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m0 0-6-6m6 6-6 6" />
              </svg>
            </a>

            <a
              href="/CristianLairCV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              Descargar CV
            </a>
          </div>

          <div className="animate-fade-up flex flex-wrap gap-2" style={{ animationDelay: "240ms" }}>
            {heroTags.map(tag => (
              <span
                key={tag}
                className="rounded-lg border border-border bg-card/70 px-2.5 py-1 text-xs text-muted"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="animate-fade-up grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4" style={{ animationDelay: "320ms" }}>
            {stats.map(stat => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border bg-card/60 p-4 backdrop-blur-sm"
              >
                <p className="text-lg font-semibold text-foreground">{stat.value}</p>
                <p className="mt-1 text-xs leading-5 text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <About />

        <Experience />

        <Projects />

        <Skills />

        <Education />

        <Contact />

      </main>

      <footer className="border-t border-border/70">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-8 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Cristian Lair. Todos los derechos reservados.</p>
          <p>Construido con Next.js y Tailwind CSS.</p>
        </div>
      </footer>
    </>
  )
}
