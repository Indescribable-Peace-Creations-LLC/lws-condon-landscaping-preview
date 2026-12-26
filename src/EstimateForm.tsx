import { useId, useState, type FormEvent } from 'react'

const services = [
  'Lawn care',
  'Landscape maintenance',
  'Yard cleanup',
  'Planting',
  'Outdoor property upkeep',
  'More than one of these',
] as const

type FormState = {
  name: string
  phone: string
  email: string
  area: string
  service: string
  details: string
}

const emptyForm: FormState = {
  name: '',
  phone: '',
  email: '',
  area: '',
  service: '',
  details: '',
}

export function EstimateForm() {
  const headingId = useId()
  const noteId = useId()
  const [form, setForm] = useState<FormState>(emptyForm)
  const [submitted, setSubmitted] = useState(false)

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const next: FormState = {
      name: String(data.get('name') ?? '').trim(),
      phone: String(data.get('phone') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      area: String(data.get('area') ?? '').trim(),
      service: String(data.get('service') ?? '').trim(),
      details: String(data.get('details') ?? '').trim(),
    }
    setForm(next)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div
        className="bg-paper p-6 md:p-8"
        role="status"
        aria-live="polite"
        data-testid="estimate-confirmation"
      >
        <h3 className="font-serif text-[1.65rem] leading-tight text-soil">
          Preview request recorded on this page
        </h3>
        <p className="mt-4 max-w-[60ch] text-muted">
          This form is a client-side preview, so nothing was sent to Condon
          Landscaping Services. To ask for a real estimate, call{' '}
          <a className="font-semibold text-moss underline" href="tel:+12533304978">
            (253) 330-4978
          </a>{' '}
          or email{' '}
          <a
            className="font-semibold text-moss underline"
            href="mailto:condonlandscape@gmail.com"
          >
            condonlandscape@gmail.com
          </a>
          .
        </p>
        <dl className="mt-6 grid gap-3 text-[1rem]">
          <div>
            <dt className="font-semibold text-soil">Name</dt>
            <dd>{form.name}</dd>
          </div>
          <div>
            <dt className="font-semibold text-soil">Phone</dt>
            <dd>{form.phone}</dd>
          </div>
          {form.email ? (
            <div>
              <dt className="font-semibold text-soil">Email</dt>
              <dd>{form.email}</dd>
            </div>
          ) : null}
          <div>
            <dt className="font-semibold text-soil">Service</dt>
            <dd>{form.service}</dd>
          </div>
        </dl>
        <button
          type="button"
          className="btn btn-secondary mt-6"
          onClick={() => {
            setForm(emptyForm)
            setSubmitted(false)
          }}
        >
          Start another preview
        </button>
      </div>
    )
  }

  return (
    <form
      className="bg-paper p-6 md:p-8"
      aria-labelledby={headingId}
      aria-describedby={noteId}
      onSubmit={handleSubmit}
    >
      <h3 id={headingId} className="font-serif text-[1.65rem] leading-tight text-soil">
        Request an estimate
      </h3>
      <p id={noteId} className="mt-3 max-w-[60ch] text-muted">
        This form is a client-side preview. It does not send your details. Call{' '}
        <a className="font-semibold text-moss underline" href="tel:+12533304978">
          (253) 330-4978
        </a>{' '}
        or email{' '}
        <a
          className="font-semibold text-moss underline"
          href="mailto:condonlandscape@gmail.com"
        >
          condonlandscape@gmail.com
        </a>{' '}
        to reach the business directly.
      </p>

      <div className="mt-6">
        <div className="field">
          <label htmlFor="estimate-name">
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="estimate-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={form.name}
            onChange={(event) => update('name', event.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="estimate-phone">
            Phone <span aria-hidden="true">*</span>
          </label>
          <input
            id="estimate-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            required
            value={form.phone}
            onChange={(event) => update('phone', event.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="estimate-email">Email</label>
          <input
            id="estimate-email"
            name="email"
            type="email"
            autoComplete="email"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={form.email}
            onChange={(event) => update('email', event.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="estimate-area">Neighborhood or city</label>
          <input
            id="estimate-area"
            name="area"
            type="text"
            autoComplete="address-level2"
            value={form.area}
            onChange={(event) => update('area', event.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="estimate-service">
            Work needed <span aria-hidden="true">*</span>
          </label>
          <select
            id="estimate-service"
            name="service"
            required
            value={form.service}
            onChange={(event) => update('service', event.target.value)}
          >
            <option value="">Choose a service</option>
            {services.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="estimate-details">Yard details</label>
          <textarea
            id="estimate-details"
            name="details"
            value={form.details}
            onChange={(event) => update('details', event.target.value)}
          />
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-primary w-full sm:w-auto">
          Preview Request
        </button>
        <p className="max-w-[42ch] text-[0.98rem] text-muted">
          Preview only. Call (253) 330-4978 or email condonlandscape@gmail.com
          for a real estimate.
        </p>
      </div>
    </form>
  )
}
