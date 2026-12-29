import SectionHeading from "@/components/SectionHeading"

const accenture = [
  "Desarrollo y mantenimiento de microservicios existentes, implementando nuevos requerimientos, correcciones y hotfixes.",
  "Desarrollo backend con Python, con incorporación y orientación tecnológica hacia Go (Golang).",
  "Utilización de OpenAI Codex desde terminal para la planificación e implementación de cambios sobre repositorios existentes.",
  "Elaboración y supervisión de planes de implementación mediante IA, evaluando las soluciones propuestas antes de su ejecución.",
  "Revisión técnica y validación del código generado por inteligencia artificial, verificando consistencia, calidad y adecuación a la arquitectura existente.",
  "Utilización de MCP (Model Context Protocol) y agentes especializados para interactuar con microservicios y facilitar tareas de análisis e implementación.",
  "Validación de modificaciones mediante revisión de código, Git y Git Diff.",
  "Ejecución y seguimiento de pruebas técnicas para verificar el correcto funcionamiento de las implementaciones.",
  "Coordinación, aprobación y ejecución de despliegues en diferentes entornos: DEV, TEST, UAT y PRODUCCIÓN.",
  "Seguimiento de los despliegues y validación de resultados en cada entorno hasta su puesta en producción.",
  "Desarrollo en un agente financiero con IA que brinda información general y detallada de gastos, tanto generales como por usuario. Acompañé su desarrollo desde TEST hasta PRODUCCIÓN.",
]

const accentureTech = ["Python", "Go", "Codex", "MCP", "AI Agents", "Git", "Microservicios"]

const ligo = [
  "Desarrollo y mantenimiento de microservicios en Node.js en entorno fintech productivo, soportando operaciones financieras críticas.",
  "Migración de microservicios legacy en PHP 6 a Node.js 20, modernizando su arquitectura y mantenibilidad.",
  "Implementación de comunicación asincrónica entre servicios mediante RabbitMQ.",
  "Diseño de soluciones técnicas incluyendo evaluación de alternativas de implementación e impacto en arquitectura y negocio.",
  "Diseño e implementación de APIs REST con autenticación y autorización JWT y OAuth 2.0.",
  "Integración continua mediante Jenkins y despliegue en entornos productivos.",
  "Gestión y actualización de datos críticos en MongoDB en entornos de desarrollo y producción.",
  "Realización de code reviews con el equipo para garantizar buenas prácticas y calidad.",
  "Identificación de riesgos técnicos y bloqueos durante la planificación.",
  "Resolución de incidentes en producción en entorno financiero.",
  "Implementación e integración de SFTP bancario con BBVA utilizando cifrado PGP, en entornos de desarrollo y producción, incluyendo validación estructural de archivos financieros, automatización de envíos y procesamiento de respuestas mediante jobs programados, y manejo de estados transaccionales en producción.",
  "Desarrollo de funcionalidades de backoffice para generación de reportes utilizados por el área de Business Intelligence (BI), optimizando consultas en MongoDB mediante indexación y permitiendo exportación estructurada a formato Excel.",
]

const ligoTech = ["Node.js", "PHP", "RabbitMQ", "MongoDB", "JWT", "OAuth 2.0", "PGP", "Jenkins"]

const nft = [
  "Desarrollo de marketplace NFT con integración de wallets como MetaMask para interacción con contratos inteligentes y sistema automático de comisiones para creadores.",
  "Diseño e implementación de APIs backend en Node.js.",
  "Implementación de autorización con JWT y gestión de roles.",
]

const nftTech = ["Node.js", "JWT", "MetaMask", "Smart Contracts"]

type JobProps = {
  role: string
  company: string
  period: string
  context?: string
  items: string[]
  tech: string[]
}

function Job({ role, company, period, context, items, tech }: JobProps) {
  return (
    <div className="relative pl-8">
      <span className="absolute left-0 top-2 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-background">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      </span>

      <div className="rounded-2xl border border-border bg-card/60 p-6 transition-colors hover:border-accent/40">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {role}
            </h3>
            <p className="text-sm text-accent">{company}</p>
            {context && (
              <p className="mt-1 text-xs text-muted">{context}</p>
            )}
          </div>

          <span className="w-fit shrink-0 rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-muted">
            {period}
          </span>
        </div>

        <ul className="mt-5 space-y-2.5 text-sm leading-6 text-muted">
          {items.map(item => (
            <li key={item} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap gap-2">
          {tech.map(tag => (
            <span
              key={tag}
              className="rounded-md border border-border bg-background/60 px-2 py-1 text-xs text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="mt-24">
      <SectionHeading
        eyebrow="Trayectoria"
        title="Experiencia"
        description="Roles en fintech y proyectos corporativos, con foco en microservicios, integraciones y despliegues en producción."
      />

      <div className="relative space-y-6 before:absolute before:bottom-4 before:left-[7px] before:top-2 before:w-px before:bg-border">
        <Job
          role="Senior Software Engineer"
          company="Accenture"
          period="Sep 2026 – Actualidad"
          context="Asignación externa a Mercado Libre"
          items={accenture}
          tech={accentureTech}
        />

        <Job
          role="Desarrollador Backend"
          company="Ligo (Fintech)"
          period="Ago 2022 – Sep 2026"
          items={ligo}
          tech={ligoTech}
        />

        <Job
          role="Backend Developer"
          company="Proyecto Marketplace NFT"
          period="Junio 2022"
          items={nft}
          tech={nftTech}
        />
      </div>
    </section>
  )
}
