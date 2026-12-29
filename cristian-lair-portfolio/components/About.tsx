import SectionHeading from "@/components/SectionHeading"

const facts = [
  { label: "Ubicación", value: "Argentina · Remoto" },
  { label: "Experiencia", value: "+4 años en backend" },
  { label: "Foco", value: "Fintech y microservicios" },
  { label: "IA aplicada", value: "Codex · MCP · AI Agents" },
]

export default function About() {
  return (
    <section id="about" className="mt-24">
      <SectionHeading
        eyebrow="Perfil"
        title="Sobre mí"
        description="Ingeniería backend orientada a sistemas mantenibles, integraciones críticas y entregas en producción."
      />

      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">

        <div className="space-y-4 text-sm leading-7 text-muted">
          <p>
            Soy Senior Software Engineer / Backend Developer con más de 4 años
            de experiencia en desarrollo de software, diseño y mantenimiento de
            microservicios en entornos productivos.
          </p>

          <p>
            Trabajo con Node.js, Go y Python en arquitecturas distribuidas,
            APIs REST e integraciones de sistemas en entornos fintech y
            corporativos.
          </p>

          <p>
            Actualmente me desempeño como Senior Software Engineer en Accenture,
            asignado externamente a Mercado Libre, participando en el desarrollo
            y mantenimiento de microservicios mediante herramientas de
            inteligencia artificial como Codex, MCP y agentes especializados.
          </p>

          <p>
            Tengo experiencia en planificación y supervisión de implementaciones
            asistidas por IA, revisión técnica de código generado, validación de
            cambios, ejecución de pruebas y coordinación de despliegues en
            distintos entornos hasta producción.
          </p>

          <p>
            También cuento con experiencia en diseño de soluciones técnicas,
            resolución de incidentes, integración continua y trabajo colaborativo
            en equipos de desarrollo.
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            En resumen
          </p>

          <dl className="mt-5 space-y-4">
            {facts.map(fact => (
              <div key={fact.label}>
                <dt className="text-xs text-muted">{fact.label}</dt>
                <dd className="mt-0.5 text-sm font-medium text-foreground">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

      </div>
    </section>
  )
}
