import SectionHeading from "@/components/SectionHeading"

const groups = [
  {
    title: "Backend",
    accent: "bg-accent",
    items: ["Go (Golang)", "Node.js", "Python", "PHP", "APIs REST", "Microservicios"],
  },
  {
    title: "IA aplicada al desarrollo",
    accent: "bg-accent-2",
    items: [
      "OpenAI Codex",
      "MCP (Model Context Protocol)",
      "AI Agents",
      "AI-Assisted Development",
      "Revisión y validación de código generado por IA",
    ],
  },
  {
    title: "Bases de Datos",
    accent: "bg-accent-3",
    items: ["MongoDB", "PostgreSQL", "Optimización de consultas e indexación"],
  },
  {
    title: "Mensajería e Integraciones",
    accent: "bg-accent",
    items: ["RabbitMQ", "SFTP", "Integraciones bancarias"],
  },
  {
    title: "Infraestructura y DevOps",
    accent: "bg-accent-2",
    items: ["Docker", "Kubernetes", "Google Cloud Platform (GCP)", "Jenkins (CI/CD)"],
  },
  {
    title: "Seguridad y Autenticación",
    accent: "bg-accent-3",
    items: ["JWT", "OAuth 2.0", "Cifrado PGP"],
  },
  {
    title: "Herramientas",
    accent: "bg-accent",
    items: ["Git", "Git Diff", "Terminal"],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="mt-24">
      <SectionHeading
        eyebrow="Stack"
        title="Tecnologías"
        description="Herramientas y tecnologías con las que trabajo día a día en sistemas productivos."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map(group => (
          <div
            key={group.title}
            className="rounded-2xl border border-border bg-card/60 p-5 transition-colors hover:border-accent/40"
          >
            <div className="flex items-center gap-2.5">
              <span className={`h-2 w-2 rounded-full ${group.accent}`} />
              <h3 className="text-sm font-semibold text-foreground">
                {group.title}
              </h3>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map(item => (
                <span
                  key={item}
                  className="rounded-md border border-border bg-background/60 px-2 py-1 text-xs leading-5 text-muted"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
