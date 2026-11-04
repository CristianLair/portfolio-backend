"use client"
import { useState } from "react"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const links = [
    { href: "#about", label: "Sobre mí" },
    { href: "#experience", label: "Experiencia" },
    { href: "#projects", label: "Proyectos" },
    { href: "#skills", label: "Tecnologías" },
    { href: "#education", label: "Educación" },
    { href: "#contact", label: "Contacto" },
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">

        <a
          href="#top"
          className="group flex items-center gap-2 text-sm font-semibold tracking-tight"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent to-accent-2 text-xs font-bold text-slate-950 shadow-lg shadow-accent/20">
            CL
          </span>
          <span className="transition-colors group-hover:text-accent">
            Cristian Lair
          </span>
        </a>

        <nav className="hidden items-center gap-6 text-sm text-muted md:flex">
          {links.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="/CristianLairCV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-lg border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent md:inline-flex"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
          </svg>
          CV
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="text-foreground md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

      </div>

      <div className={`overflow-hidden border-border/70 transition-all duration-300 md:hidden ${
        open ? "max-h-96 border-t opacity-100" : "max-h-0 opacity-0"
      }`}>
        <div className="flex flex-col gap-1 bg-background/95 px-6 py-4 text-sm text-muted">
          {links.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 transition-colors hover:bg-card hover:text-foreground"
            >
              {link.label}
            </a>
          ))}

          <a
            href="/CristianLairCV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 rounded-lg border border-border bg-card px-3 py-2.5 text-center font-medium text-foreground"
          >
            Descargar CV
          </a>
        </div>
      </div>
    </header>
  )
}
