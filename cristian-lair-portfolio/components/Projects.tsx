import SectionHeading from "@/components/SectionHeading"

const prodeItems = [
  "Autenticación JWT con control de acceso basado en roles (admin/cliente).",
  "Cálculo automático de puntajes con lógica de corrección y reversión de resultados.",
  "Sistema de logging y reportería de sesiones y votaciones de usuarios.",
  "Generación de reportes en Excel filtrados por rango de fechas para uso administrativo.",
  "Indexación de colecciones MongoDB para optimizar consultas de agregación sobre grandes volúmenes de eventos.",
]

const prodeTech = ["Flask", "Python", "MongoDB Atlas", "Next.js", "TypeScript", "Tailwind"]

const nftItems = [
  "Diseño e implementación de APIs backend en Node.js.",
  "Autenticación de usuarios y autorización con JWT.",
  "Gestión de roles y permisos.",
  "Integración con MetaMask para interacción con contratos inteligentes.",
  "Persistencia de datos utilizando MongoDB.",
]

const nftTech = ["Node.js", "JWT", "MetaMask", "MongoDB", "Smart Contracts"]

export default function Projects() {
  return (
    <section id="projects" className="mt-24">
      <SectionHeading
        eyebrow="Portfolio"
        title="Proyectos"
        description="Productos propios y proyectos donde participé de punta a punta, desde la arquitectura hasta el despliegue."
      />

      <div className="grid gap-6 md:grid-cols-2">

        <article className="group flex flex-col rounded-2xl border border-border bg-card/60 p-6 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-3">
                Proyecto propio
              </p>
              <h3 className="mt-2 text-lg font-semibold text-foreground">
                Prode IEN
              </h3>
              <p className="mt-1 text-sm text-muted">
                Plataforma de predicciones Mundial 2026
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-6 text-muted">
            Diseño y desarrollo end-to-end de una aplicación de predicciones
            deportivas para una comunidad real de usuarios, desde la arquitectura
            hasta el despliegue en producción (Render + Vercel).
          </p>

          <ul className="mt-5 space-y-2.5 text-sm leading-6 text-muted">
            {prodeItems.map(item => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-3/70" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-5">
            <div className="flex flex-wrap gap-2">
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
        </article>

        <article className="group flex flex-col rounded-2xl border border-border bg-card/60 p-6 transition-all hover:-translate-y-1 hover:border-accent/40 hover:shadow-xl hover:shadow-accent/5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
                Proyecto
              </p>
              <h3 className="mt-2 text-lg font-semibold text-foreground">
                Marketplace NFT
              </h3>
              <p className="mt-1 text-sm text-muted">
                Backend Developer · Junio 2022
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-6 text-muted">
            Desarrollo de un marketplace para la creación, compra y venta de NFTs,
            con integración de wallets como MetaMask para interacción con contratos
            inteligentes y sistema automático de comisiones para creadores.
          </p>

          <ul className="mt-5 space-y-2.5 text-sm leading-6 text-muted">
            {nftItems.map(item => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-5">
            <div className="flex flex-wrap gap-2">
              {nftTech.map(tag => (
                <span
                  key={tag}
                  className="rounded-md border border-border bg-background/60 px-2 py-1 text-xs text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="https://github.com/CristianLair/Henry-Backend-PF"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg border border-border bg-background/60 px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              Ver código
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7m0 0v10m0-10H7" />
              </svg>
            </a>
          </div>
        </article>

      </div>
    </section>
  )
}
