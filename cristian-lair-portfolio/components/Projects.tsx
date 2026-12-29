import SectionHeading from "@/components/SectionHeading"

const prodeItems = [
  "Diseño y desarrollo end-to-end de aplicación de predicciones deportivas para una comunidad real de usuarios, desde arquitectura hasta despliegue en producción (Render + Vercel).",
  "Implementación de autenticación JWT con control de acceso basado en roles (admin/cliente) y cálculo automático de puntajes con lógica de corrección y reversión de resultados.",
  "Sistema de logging y reportería: registro de eventos de sesión y votaciones de usuarios, con generación de reportes en Excel filtrados por rango de fechas para uso administrativo.",
  "Indexación de colecciones MongoDB para optimizar consultas de agregación sobre grandes volúmenes de eventos.",
]

const prodeTech = ["Flask", "Python", "MongoDB Atlas", "Next.js", "TypeScript", "Tailwind", "Render", "Vercel"]

export default function Projects() {
  return (
    <section id="projects" className="mt-24">
      <SectionHeading
        eyebrow="Portfolio"
        title="Proyectos propios"
        description="Productos desarrollados de punta a punta, desde la arquitectura hasta el despliegue en producción."
      />

      <article className="rounded-2xl border border-border bg-card/60 p-6 transition-all hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5 sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-3">
              Proyecto propio
            </p>
            <h3 className="mt-2 text-xl font-semibold text-foreground">
              Prode IEN
            </h3>
            <p className="mt-1 text-sm text-muted">
              Plataforma de predicciones Mundial 2026
            </p>
            <p className="mt-4 text-sm leading-6 text-muted">
              Full Stack Developer · Flask/Python + MongoDB Atlas · Next.js/TypeScript + Tailwind
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {prodeTech.map(tag => (
                <span
                  key={tag}
                  className="rounded-md border border-border bg-background/60 px-2 py-1 text-xs text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <ul className="space-y-2.5 text-sm leading-6 text-muted">
            {prodeItems.map(item => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-3/70" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </section>
  )
}
