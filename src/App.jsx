import AwardExplorer from "./components/AwardExplorer"
import Gallery from "./components/Gallery"
import Reveal from "./components/Reveal"
import SiteHeader from "./components/SiteHeader"
import {
  criteria,
  gapPoints,
  moves,
  photos,
  pipeline,
  recordItems,
  sources,
  stewards,
} from "./content"

function Kicker({ children }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-laurel">{children}</p>
  )
}

function SectionHeading({ index, kicker, title, lede }) {
  return (
    <div className="max-w-3xl">
      <Kicker>
        {index} · {kicker}
      </Kicker>
      <h2 className="mt-3 font-serif text-4xl leading-[1.1] text-navy sm:text-5xl">{title}</h2>
      {lede && <p className="mt-4 text-lg text-muted">{lede}</p>}
    </div>
  )
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <section id="top" className="relative overflow-hidden border-b border-line">
          <img
            src={photos[9].src}
            alt=""
            aria-hidden="true"
            width={1200}
            height={800}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[68%_center]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-cream from-20% via-cream/80 to-cream/15"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-cream/40 via-transparent to-cream/25 lg:to-transparent"
          />
          <div className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-6xl items-center px-5 py-14 sm:py-16">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-laurel">
                Partido State University
              </p>
              <p className="mt-2 text-sm font-medium text-muted">
                College of Hospitality and Tourism Management · San Jose Campus
              </p>
              <h1 className="mt-6 font-serif text-[3.25rem] leading-[0.92] font-semibold tracking-tight text-navy sm:text-7xl lg:text-[5.15rem]">
                <span className="block">Making</span>
                <span className="block">appreciation</span>
                <span className="block">a system.</span>
              </h1>
              <p className="mt-5 font-serif text-2xl italic leading-snug text-gold sm:text-3xl">
                And making excellence a culture.
              </p>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ink">
                CARES is how the college honors its own people.{" "}
                <span className="font-serif italic">Gawad Marhayon</span> — from the Bikol word{" "}
                <em>marhay</em>, meaning good or excellent — is the rite. The policy is what lets
                the morning happen again.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#awards"
                  className="inline-flex min-h-11 cursor-pointer items-center rounded-full bg-navy px-5 text-sm font-semibold text-white hover:bg-ink"
                >
                  The twelve awards
                </a>
                <a
                  href="#evidence"
                  className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-navy bg-paper px-5 text-sm font-semibold text-navy hover:bg-white"
                >
                  See the photographs
                </a>
              </div>
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6">
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
                    In 2026
                  </dt>
                  <dd className="mt-1 font-serif text-3xl text-navy sm:text-4xl">50+</dd>
                  <dd className="mt-1 text-xs leading-snug text-muted">Recognitions in the first year</dd>
                </div>
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
                    In force
                  </dt>
                  <dd className="mt-1 font-serif text-3xl text-navy sm:text-4xl">062</dd>
                  <dd className="mt-1 text-xs leading-snug text-muted">Office order, 21 April 2026</dd>
                </div>
                <div>
                  <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
                    Open to
                  </dt>
                  <dd className="mt-1 font-serif text-3xl text-navy sm:text-4xl">12</dd>
                  <dd className="mt-1 text-xs leading-snug text-muted">Awards, chair to utility crew</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section id="brief" className="scroll-mt-24 border-b border-line">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <Reveal>
              <SectionHeading
                index="01"
                kicker="The practice"
                title="Appreciation now has a date, a weight, and a name."
                lede="CARES is the College Awards and Recognition for Excellence in Service. It gives the San Jose campus a way to recognize faculty, staff, utility personnel, and student organizations while the work is still fresh."
              />
            </Reveal>
            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {criteria.map((item) => (
                <Reveal key={item.code}>
                  <article className="h-full rounded-2xl border border-line bg-paper p-6">
                    <p className="font-serif text-sm text-gold">{item.code}</p>
                    <h3 className="mt-2 font-serif text-2xl text-navy">{item.title}</h3>
                    <p className="mt-3 text-[1.02rem] leading-relaxed">{item.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">
              The Dean shares the judgment with a committee, with peers and students, and with an
              appeals panel. That shared judgment is how the culture lasts past any one officer.
            </p>
          </div>
        </section>

        <section id="gap" className="scroll-mt-24 border-b border-line bg-paper">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <Reveal>
              <SectionHeading
                index="02"
                kicker="The gap"
                title="The college had no recognition system of its own."
                lede="Partido State University, created under Republic Act 9029, already held Parangal, the awards night of the Charter Anniversary. San Jose Campus — the former San Jose Polytechnic Institute, now the College of Hospitality and Tourism Management — depended on that university rite alone."
              />
            </Reveal>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {gapPoints.map((point) => (
                <Reveal key={point.title}>
                  <article>
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">{point.kicker}</p>
                    <h3 className="mt-2 font-serif text-2xl leading-snug text-navy">{point.title}</h3>
                    <p className="mt-3 text-muted">{point.text}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <blockquote className="mt-12 max-w-3xl border-l-2 border-gold pl-5">
              <p className="font-serif text-2xl leading-snug text-navy italic">
                “The CARES Policy serves as a strategic mechanism to motivate personnel, reinforce
                institutional values, and promote accountability and continuous improvement.”
              </p>
              <footer className="mt-3 text-sm text-muted">
                From the rationale of the CARES Policy, College of Hospitality and Tourism Management,
                San Jose Campus.
              </footer>
            </blockquote>
          </div>
        </section>

        <section id="system" className="scroll-mt-24 border-b border-line">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <Reveal>
              <SectionHeading
                index="03"
                kicker="The system"
                title="Five moves carry the college from a missing policy to a rite with rules."
                lede="The college’s own phrase is the design: appreciation becomes a system, and excellence becomes a culture. The sequence is short enough for another college to copy."
              />
            </Reveal>
            <ol className="mt-10 grid gap-0">
              {moves.map((move) => (
                <li key={move.n} className="grid gap-3 border-t border-line py-6 sm:grid-cols-[5rem_minmax(0,1fr)]">
                  <span className="font-serif text-2xl text-gold">{move.n}</span>
                  <div>
                    <h3 className="font-serif text-2xl text-navy">{move.title}</h3>
                    <p className="mt-2 max-w-3xl text-muted">{move.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-12">
              <h3 className="font-serif text-3xl text-navy">Where a name travels</h3>
              <p className="mt-2 max-w-3xl text-muted">
                University PRAISE stays in place. CARES gives it a prepared nomination, grounded in
                records the university already audits.
              </p>
              <ol className="mt-6 grid gap-3 md:grid-cols-5">
                {pipeline.map((step, index) => (
                  <li key={step.title} className="rounded-2xl border border-line bg-paper p-4">
                    <p className="font-serif text-sm text-gold">{String(index + 1).padStart(2, "0")}</p>
                    <h4 className="mt-2 font-semibold leading-snug text-navy">{step.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="awards" className="scroll-mt-24 border-b border-line bg-paper">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <Reveal>
              <SectionHeading
                index="04"
                kicker="Twelve doors"
                title="Every role the college depends on has a published way in."
                lede="Open any award. The qualifications, the weights, and the committee are the ones written in the policy. Excellence in Teaching is open first, because the April record names its awardee."
              />
            </Reveal>
            <div className="mt-10">
              <AwardExplorer />
            </div>
          </div>
        </section>

        <section id="record" className="scroll-mt-24 border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div>
              <SectionHeading
                index="05"
                kicker="A day in the record"
                title="The 6 April rite was followed by the order that locked it in."
                lede="The college held its On-the-Spot Recognition and Quarterly Excellence Awards on 6 April. Fifteen days later the Dean issued the policy that makes the practice survive a change of officers."
              />
              <ul className="mt-8 grid gap-4">
                {recordItems.map((item) => (
                  <li key={item.title} className="border-t border-line pt-4">
                    <h3 className="font-semibold text-navy">{item.title}</h3>
                    <p className="mt-1 text-muted">{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
            <figure className="self-start overflow-hidden rounded-2xl border border-line bg-paper">
              <img
                src="/documents/office-order-062.png"
                alt="Office Order No. 062, series of 2026, of the College of Hospitality and Tourism Management, adopting the CARES Policy. Signed by Niño R. Rebuya, PhD, College Dean, and received by the Campus Records Management Unit on 21 April 2026."
                width={1200}
                height={1600}
                loading="lazy"
                className="w-full bg-white object-contain"
              />
              <figcaption className="px-4 py-4 text-sm leading-relaxed text-muted">
                Office Order No. 062, s. 2026. Issued 21 April 2026 to department chairs, the
                Administrative Officer V, the HRM Officer, unit heads, and all teaching and
                non-teaching personnel.{" "}
                <a
                  className="font-semibold text-navy underline decoration-gold underline-offset-4"
                  href="/documents/office-order-062-s-2026.pdf"
                >
                  Open the PDF
                </a>
                .
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="evidence" className="scroll-mt-24 border-b border-line bg-paper">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <Reveal>
              <SectionHeading
                index="06"
                kicker="Evidence"
                title="How the college practices conferment."
                lede="Photographs from San Jose Campus. Select any frame to view it at a larger size. Previous and Next move through the set."
              />
            </Reveal>
            <div className="mt-10">
              <Gallery />
            </div>
          </div>
        </section>

        <section id="changed" className="scroll-mt-24 border-b border-line">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <SectionHeading
              index="07"
              kicker="What changed"
              title="A college rite with a path into the university awards night."
              lede="The first year is on the record: a written policy, an office order, a morning of conferment, and more than fifty recognitions. The reading below stays inside those documents."
            />

            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              <article className="rounded-2xl bg-navy p-6 text-white">
                <h3 className="font-serif text-2xl">Nearer than the charter night</h3>
                <p className="mt-3 text-white/85">
                  The university already holds Parangal. CARES places a full recognition code inside
                  one college, times it to the week and the semester, and ties every regular award
                  to an instrument that CHED, the Civil Service Commission, or the university
                  already requires. The Bikol name keeps the rite particular to Partido. Student
                  organizations, coaches, utility personnel, and job-order staff stand in the same
                  line as the outstanding faculty member.
                </p>
              </article>
              <article className="rounded-2xl border border-line bg-paper p-6">
                <h3 className="font-serif text-2xl text-navy">Light enough to keep</h3>
                <p className="mt-3 text-muted">
                  The work uses staff time already assigned to the Dean’s office and the HR unit,
                  plus plaques and tokens from approved college funds, under ordinary auditing
                  rules. Monetary incentives stay with university PRAISE, so a college honor is a
                  plaque, a certificate, or a token. Another campus college can adopt the text,
                  give the rite its own name, and use the IPCR and SET it already files.
                </p>
              </article>
              <article className="rounded-2xl border border-line bg-paper p-6">
                <h3 className="font-serif text-2xl text-navy">One college, covered in full</h3>
                <p className="mt-3 text-muted">
                  The practice covers the College of Hospitality and Tourism Management at San Jose
                  Campus: Bachelor of Science in Tourism Management and Bachelor of Science in
                  Hospitality Management, both AACCUP Level III and covered by CHED certificates of
                  program compliance. It has twelve awards, the college’s report of more than 50
                  recognitions in 2026, and a designed path into university Parangal.
                </p>
              </article>
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-2">
              <article className="rounded-2xl border border-line bg-cream p-6">
                <h3 className="font-serif text-2xl text-navy">Cost and benefit, as the file states them</h3>
                <p className="mt-3 text-muted">
                  The college file states no separate program budget, so this page stays with that
                  fact. The stated cost is modest and bounded: certificates, plaques, and tokens,
                  subject to available college funds. The stated benefit, in the college’s case
                  note, is motivation linked to IPCR ratings and to the college’s physical targets
                  and strategic deliverables. What this page can show is the governing text, the
                  office order, the April rite, and the photographs. A peso-denominated
                  cost-benefit ratio would require the college’s actual obligation and a baseline
                  IPCR distribution. Both can be produced from records the HR unit already holds.
                </p>
              </article>
              <article className="rounded-2xl border border-line bg-cream p-6">
                <h3 className="font-serif text-2xl text-navy">What would widen the scope</h3>
                <ul className="mt-3 grid gap-3 text-muted">
                  <li>Publish a recognition register each cycle: counts by award and by employment class, without raw scores.</li>
                  <li>Record which CARES awardees are endorsed to university PRAISE, and which are conferred there.</li>
                  <li>Invite a second ParSU college to adopt the policy text in the next cycle.</li>
                  <li>Ask HR to compare IPCR distributions before 2026 and after, using the forms it already keeps.</li>
                </ul>
              </article>
            </div>

            <div className="mt-8 rounded-2xl border border-line bg-paper p-6 sm:p-8">
              <h3 className="font-serif text-2xl text-navy">Why the setting matters</h3>
              <p className="mt-3 max-w-3xl text-muted">
                CHTM trains people for hotels, tours, events, and destinations, and it has brought
                the Department of Tourism’s Filipino Brand of Service Excellence into student
                formation. On 5 May 2026 the college held Pag-Omaw, a separate rite of thanks for
                host training establishments. Pag-Omaw is not a CARES award. Together, the two
                practices show a college learning to appreciate in both directions: outward to
                industry partners, and inward to the people who teach, staff, clean, and coach.
                Academic life lines up with the service the college stands for.
              </p>
            </div>
          </div>
        </section>

        <section id="governance" className="scroll-mt-24 border-b border-line bg-paper">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <SectionHeading
              index="08"
              kicker="Governance"
              title="The culture is protected by procedure."
              lede="CARES is an office order, a committee, an appeal, and a privacy rule, so the practice continues when the officers change."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              <article className="rounded-2xl border border-line bg-cream p-6">
                <h3 className="font-serif text-2xl text-navy">Legal place</h3>
                <ul className="mt-3 grid gap-2 text-muted">
                  <li>ParSU PRAISE, approved by CSC Regional Office V on 19 February 2024 and by the Board of Regents in Resolution No. 27, s. 2024.</li>
                  <li>University Strategic Plan 2023–2027, Board of Regents Resolution No. 72, s. 2023.</li>
                  <li>CHED Memorandum Order No. 19, s. 2025, on evaluating faculty teaching effectiveness — the basis for using SET.</li>
                  <li>University Memoranda Nos. 057 and 058, s. 2026, the IPCR guidelines for non-teaching and teaching personnel.</li>
                  <li>CSC Memorandum Circular No. 14, s. 2024, the revised dress code, cited as support for recognitions such as ASEAN attire.</li>
                </ul>
              </article>
              <article className="rounded-2xl border border-line bg-cream p-6">
                <h3 className="font-serif text-2xl text-navy">Fairness written into the rules</h3>
                <ul className="mt-3 grid gap-2 text-muted">
                  <li>An appeal must be filed within five working days of the release of results. The panel decides within ten working days, and the decision is final.</li>
                  <li>Grounds include miscalculation, a broken procedure, eligibility, and any other defect that touches the integrity of the evaluation.</li>
                  <li>Members disclose conflicts and inhibit. If the secretariat is nominated, an alternate is designated.</li>
                  <li>Personal data and ratings are limited to authorized personnel and handled under National Privacy Commission rules.</li>
                  <li>A pending administrative case can disqualify a nominee, subject to existing rules and due process.</li>
                </ul>
              </article>
            </div>

            <h3 className="mt-12 font-serif text-3xl text-navy">The people who signed for it</h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {stewards.map((person) => (
                <li key={person.name} className="rounded-2xl border border-line bg-paper p-5">
                  <p className="font-serif text-xl text-navy">{person.name}</p>
                  <p className="mt-1 text-sm font-semibold uppercase tracking-[0.12em] text-laurel">{person.role}</p>
                  <p className="mt-2 text-muted">{person.detail}</p>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-3xl text-sm text-muted">
              The two academic programs are chaired, on the university’s campus profile, by Dong Rian
              C. Valencia, MBA (Hospitality Management) and Cristy V. Naldoza, MBA (Tourism Management).
              They are named here as the chairs of the programs the policy covers. The policy itself is
              signed by the Dean, the Administrative Officer V, and the HRM Officer.
            </p>
          </div>
        </section>

        <section id="sources" className="scroll-mt-24">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <SectionHeading
              index="09"
              kicker="Sources"
              title="The sources this page is built from."
              lede="College documents in the working file, the public profile of the campus, and the Civil Service PRAISE circular. Claims stay inside those sources."
            />
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {sources.map((source) => (
                <li key={source.title} className="grid gap-2 py-5 sm:grid-cols-[14rem_minmax(0,1fr)] sm:gap-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-gold">{source.kind}</p>
                  <div>
                    <h3 className="font-semibold text-navy">
                      {source.href ? (
                        <a
                          href={source.href}
                          className="underline decoration-gold underline-offset-4"
                          {...(source.href.startsWith("http")
                            ? { target: "_blank", rel: "noreferrer" }
                            : {})}
                        >
                          {source.title}
                        </a>
                      ) : (
                        source.title
                      )}
                    </h3>
                    <p className="mt-1 text-muted">{source.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-center gap-4">
            <img src="/logo.png" alt="" width={56} height={56} className="h-14 w-14" />
            <div>
              <p className="font-serif text-2xl">Campus that CARES</p>
              <p className="mt-1 max-w-md text-sm text-white/75">
                Partido State University · College of Hospitality and Tourism Management · San Jose
                Campus, Del Carmen, San Jose, Camarines Sur.
              </p>
            </div>
          </div>
          <p className="max-w-sm text-sm text-white/75">
            Gawad Marhayon is the college’s annual rite. The policy took effect upon adoption and
            stays in force until a later college issuance revises it.
          </p>
        </div>
      </footer>
    </>
  )
}
