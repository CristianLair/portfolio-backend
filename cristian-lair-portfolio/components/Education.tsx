import SectionHeading from "@/components/SectionHeading"

const education = [
  {
    title: "Tecnicatura en Desarrollo de Software",
    institution: "IEN",
    period: "En curso",
  },
  {
    title: "Full Stack Web Developer",
    institution: "Henry",
    period: "2022",
  },
  {
    title: "Diplomatura en Desarrollo Web",
    institution: "UTN FRBA",
    period: "",
  },
  {
    title: "Argentina Programa — Se Programar",
    institution: "Argentina Programa",
    period: "",
  },
  {
    title: "FreeCodeCamp — JavaScript",
    institution: "FreeCodeCamp",
    period: "",
  },
]

export default function Education() {
  return (
    <section id="education" className="mt-24">
      <SectionHeading
        eyebrow="Formación"
        title="Educación"
        description="Formación técnica continua en desarrollo de software y tecnologías web."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {education.map(item => (
          <div
            key={item.title}
            className="flex items-start justify-between gap-4 rounded-2xl border border-border bg-card/60 p-5 transition-colors hover:border-accent/40"
          >
            <div>
              <h3 className="text-sm font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-muted">{item.institution}</p>
            </div>

            {item.period && (
              <span className="shrink-0 rounded-full border border-border bg-background/60 px-2.5 py-1 text-xs text-muted">
                {item.period}
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
