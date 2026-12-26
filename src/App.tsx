import { EstimateForm } from './EstimateForm'

const services = [
  {
    name: 'Lawn care',
    detail:
      'Regular lawn care for residential yards in Puyallup and nearby neighborhoods.',
  },
  {
    name: 'Landscape maintenance',
    detail:
      'Ongoing upkeep for planted areas and outdoor spaces around the property.',
  },
  {
    name: 'Yard cleanups',
    detail:
      'Cleanup visits that clear a yard so the rest of the property can be maintained.',
  },
  {
    name: 'Planting',
    detail: 'Planting work for beds and other outdoor areas on the property.',
  },
  {
    name: 'Outdoor property upkeep',
    detail:
      'General outdoor upkeep so the yard and surrounding property stay cared for.',
  },
]

const seasons = [
  {
    name: 'Spring',
    detail: 'Yard cleanups and planting as the growing season starts.',
  },
  {
    name: 'Summer',
    detail: 'Lawn care and landscape maintenance through the dry months.',
  },
  {
    name: 'Fall',
    detail: 'Yard cleanups and outdoor property upkeep as growth slows.',
  },
  {
    name: 'Winter',
    detail: 'Outdoor property upkeep between the busier growing seasons.',
  },
]

const areas = ['Puyallup', 'South Hill', 'Sumner', 'Surrounding Pierce County neighborhoods']

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header className="border-b border-limestone-deep bg-paper">
        <div className="site-wrap flex flex-wrap items-center justify-between gap-2 py-3 md:gap-3 md:py-4">
          <a
            href="#top"
            className="font-serif text-[1.2rem] leading-tight text-soil no-underline"
          >
            Condon Landscaping Services
          </a>
          <nav aria-label="Primary" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a className="inline-flex min-h-12 items-center text-[1rem] text-soil no-underline" href="#services">
              Services
            </a>
            <a className="inline-flex min-h-12 items-center text-[1rem] text-soil no-underline" href="#area">
              Service area
            </a>
            <a className="inline-flex min-h-12 items-center text-[1rem] text-soil no-underline" href="#estimate">
              Estimate
            </a>
            <a className="btn btn-primary header-call" href="tel:+12533304978">
              Call (253) 330-4978
            </a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section id="top" className="bg-limestone">
          <div className="site-wrap grid gap-8 py-8 md:grid-cols-[minmax(0,1.3fr)_minmax(16rem,0.7fr)] md:items-end md:gap-10 md:py-20">
            <div>
              <h1 className="max-w-[16ch] font-serif text-[clamp(2rem,1.35rem+2.8vw,3.6rem)] leading-[1.12] text-soil [text-wrap:balance]">
                Lawn care and landscape maintenance in Puyallup
              </h1>
              <p className="mt-4 max-w-[58ch] text-[1.05rem] text-bark [text-wrap:pretty] md:mt-5 md:text-[1.125rem]">
                Condon Landscaping Services handles lawn care, landscape
                maintenance, yard cleanups, planting, and outdoor property
                upkeep for homes in Puyallup, South Hill, Sumner, and nearby
                Pierce County neighborhoods.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row">
                <a className="btn btn-primary" href="tel:+12533304978">
                  Call (253) 330-4978
                </a>
                <a className="btn btn-secondary" href="#estimate">
                  Request an estimate
                </a>
              </div>
            </div>

            <aside className="bg-moss px-5 py-5 text-limestone md:mb-1 md:px-6 md:py-7">
              <p className="font-serif text-[2.1rem] leading-none md:text-[2.4rem]">5.0 stars</p>
              <p className="mt-3 max-w-[28ch] text-[1.05rem] leading-snug">
                From 57 Google Maps reviews for this Puyallup landscaping
                business.
              </p>
              <p className="mt-6 hidden text-[0.98rem] text-limestone-deep md:block">
                3204 15th St Pl SW
                <br />
                Puyallup, WA 98373
              </p>
            </aside>
          </div>
        </section>

        <section id="services" className="bg-paper">
          <div className="site-wrap py-14 md:py-20">
            <div className="grid gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-16">
              <div>
                <h2 className="font-serif text-[clamp(1.8rem,1.3rem+1.6vw,2.5rem)] leading-tight text-soil">
                  Landscaping and seasonal maintenance
                </h2>
                <p className="mt-4 max-w-[42ch] text-muted [text-wrap:pretty]">
                  The work covers everyday lawn and landscape care, plus the
                  cleanup and planting jobs that come with the seasons.
                </p>
              </div>
              <ul className="space-y-7">
                {services.map((service) => (
                  <li key={service.name} className="grid gap-2 md:grid-cols-[11rem_minmax(0,1fr)] md:gap-8">
                    <p className="font-semibold text-soil">{service.name}</p>
                    <p className="text-muted">{service.detail}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-2">
              {seasons.map((season) => (
                <article key={season.name} className="bg-limestone px-5 py-6">
                  <h3 className="font-serif text-[1.45rem] text-soil">{season.name}</h3>
                  <p className="mt-2 text-muted">{season.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="area" className="bg-soil text-limestone">
          <div className="site-wrap grid gap-10 py-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:py-20">
            <div>
              <h2 className="font-serif text-[clamp(1.8rem,1.3rem+1.6vw,2.5rem)] leading-tight">
                Based in Puyallup, serving nearby Pierce County
              </h2>
              <p className="mt-4 max-w-[48ch] text-limestone-deep [text-wrap:pretty]">
                Condon Landscaping Services works from 3204 15th St Pl SW in
                Puyallup and serves Puyallup, South Hill, Sumner, and
                surrounding Pierce County neighborhoods.
              </p>
            </div>
            <div>
              <ul className="space-y-3 text-[1.15rem]">
                {areas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
              <p className="mt-8 text-limestone-deep">
                Call{' '}
                <a className="font-semibold text-limestone underline" href="tel:+12533304978">
                  (253) 330-4978
                </a>{' '}
                or email{' '}
                <a
                  className="font-semibold text-limestone underline"
                  href="mailto:condonlandscape@gmail.com"
                >
                  condonlandscape@gmail.com
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        <section id="estimate" className="bg-limestone">
          <div className="site-wrap grid gap-10 py-14 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:py-20">
            <div>
              <h2 className="font-serif text-[clamp(1.8rem,1.3rem+1.6vw,2.5rem)] leading-tight text-soil">
                Ask about work on your property
              </h2>
              <p className="mt-4 max-w-[42ch] text-muted [text-wrap:pretty]">
                Use the preview form to outline the job, or contact the
                business directly by phone or email.
              </p>
              <p className="mt-6 text-soil">
                <a className="font-semibold underline" href="tel:+12533304978">
                  (253) 330-4978
                </a>
                <br />
                <a className="font-semibold underline" href="mailto:condonlandscape@gmail.com">
                  condonlandscape@gmail.com
                </a>
              </p>
            </div>
            <EstimateForm />
          </div>
        </section>
      </main>

      <footer className="bg-moss-deep text-limestone">
        <div className="site-wrap grid gap-8 py-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <div>
            <p className="font-serif text-[1.35rem]">Condon Landscaping Services</p>
            <p className="mt-3 max-w-[46ch] text-limestone-deep">
              Lawn care, landscape maintenance, yard cleanups, planting, and
              outdoor property upkeep in Puyallup, WA.
            </p>
            <p className="mt-5 text-[0.95rem] text-limestone-deep">
              This is a working website preview prepared for Condon Landscaping
              Services.
            </p>
          </div>
          <div className="text-limestone-deep">
            <p>
              3204 15th St Pl SW
              <br />
              Puyallup, WA 98373
            </p>
            <p className="mt-4">
              <a className="text-limestone underline" href="tel:+12533304978">
                (253) 330-4978
              </a>
              <br />
              <a className="text-limestone underline" href="mailto:condonlandscape@gmail.com">
                condonlandscape@gmail.com
              </a>
            </p>
          </div>
        </div>
      </footer>

      <div className="mobile-call-bar">
        <a className="btn btn-primary flex-1" href="tel:+12533304978">
          Call (253) 330-4978
        </a>
        <a className="btn btn-secondary flex-1" href="#estimate">
          Estimate
        </a>
      </div>
    </>
  )
}
