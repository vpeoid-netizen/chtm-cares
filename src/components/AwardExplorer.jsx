import { useState } from "react"
import { awards } from "../content"

export default function AwardExplorer() {
  const [activeId, setActiveId] = useState(awards[6].id)
  const active = awards.find((award) => award.id === activeId) ?? awards[0]

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
      <div>
        <label className="mb-4 block lg:hidden" htmlFor="award-select">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            Choose an award
          </span>
          <select
            id="award-select"
            className="mt-2 min-h-11 w-full cursor-pointer rounded-xl border border-line bg-paper px-3 text-base text-ink"
            value={activeId}
            onChange={(event) => setActiveId(event.target.value)}
          >
            {awards.map((award, index) => (
              <option key={award.id} value={award.id}>
                {String(index + 1).padStart(2, "0")} · {award.name}
              </option>
            ))}
          </select>
        </label>
        <div className="hidden max-h-[42rem] gap-2 overflow-y-auto pr-1 lg:grid" aria-label="CARES awards">
        {awards.map((award, index) => {
          const selected = award.id === active.id
          return (
            <button
              key={award.id}
              type="button"
              aria-pressed={selected}
              className={`flex min-h-11 cursor-pointer items-start gap-3 rounded-xl border px-3 py-3 text-left transition duration-200 ${
                selected
                  ? "border-navy bg-navy text-white"
                  : "border-line bg-paper text-ink hover:border-gold"
              }`}
              onClick={() => setActiveId(award.id)}
            >
              <span
                className={`mt-0.5 font-serif text-sm ${selected ? "text-[#e7d3a4]" : "text-gold"}`}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block text-sm font-semibold leading-snug">{award.name}</span>
                <span className={`mt-0.5 block text-xs ${selected ? "text-white/75" : "text-muted"}`}>
                  {award.door}
                </span>
              </span>
            </button>
          )
        })}
        </div>
      </div>

      <article
        id="award-panel"
        aria-live="polite"
        className="rounded-2xl border border-line bg-cream p-6 shadow-[0_18px_50px_-36px_rgba(14,39,68,0.7)] sm:p-8 lg:sticky lg:top-24"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-laurel">{active.door}</p>
        <h3 className="mt-2 font-serif text-3xl leading-tight text-navy">{active.name}</h3>
        <p className="mt-4 text-ink">{active.why}</p>

        <h4 className="mt-8 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Who may be named</h4>
        <p className="mt-2">{active.who}</p>

        <h4 className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted">How the score is built</h4>
        <ul className="mt-3 divide-y divide-line border-y border-line">
          {active.weights.map(([label, weight]) => (
            <li key={label} className="flex items-baseline justify-between gap-4 py-3">
              <span>{label}</span>
              <span className="shrink-0 font-serif text-lg text-navy">{weight}</span>
            </li>
          ))}
        </ul>

        <h4 className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Who judges</h4>
        <p className="mt-2">{active.judges}</p>
      </article>
    </div>
  )
}
