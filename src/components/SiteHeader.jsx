import { useState } from "react"
import { nav } from "../content"

export default function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3">
        <a href="#top" className="flex min-h-11 items-center gap-3">
          <img
            src="/logo.png"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11"
          />
          <span className="leading-tight">
            <span className="block font-serif text-base font-semibold tracking-tight text-navy">
              CARES
            </span>
            <span className="block text-xs font-medium uppercase tracking-[0.16em] text-muted">
              ParSU · CHTM
            </span>
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Sections">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-ink hover:bg-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="ml-auto inline-flex min-h-11 cursor-pointer items-center rounded-full border border-line bg-paper px-4 text-sm font-semibold text-navy lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Sections"}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Sections"
          className="absolute inset-x-0 top-full border-t border-line bg-cream px-5 py-3 shadow-[0_18px_40px_-28px_rgba(14,39,68,0.7)] lg:hidden"
        >
          <ul className="grid gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex min-h-11 items-center rounded-lg px-3 font-medium text-navy hover:bg-white"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
