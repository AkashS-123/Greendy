import { useState, type FormEvent } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section className="pb-20 sm:pb-28">
      <div className="container-page text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Stay update</h2>
        <p className="mt-3 text-ink-900/60 dark:text-white/60">
          Subscribe to our newsletter to receive our best daily, weekly and
          monthly offer.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="email address"
            className="w-full rounded-full border border-ink-900/10 bg-white px-5 py-3 text-sm outline-none transition-colors focus:border-brand-500 dark:border-white/15 dark:bg-ink-800 dark:text-white"
          />
          <button type="submit" className="btn-primary shrink-0">
            Subscribe
          </button>
        </form>

        {submitted && (
          <p className="mt-4 text-sm font-medium text-brand-600 dark:text-brand-400">
            Thanks — you're on the list.
          </p>
        )}
      </div>
    </section>
  )
}
