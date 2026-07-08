import { useState, type FormEvent } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import PageHero from '@/components/PageHero'

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <PageHero
        eyebrow="Get in touch"
        title="Get your free website review"
        description="Tell us a bit about your business and we'll send back a short teardown of what's working and what isn't."
      />

      <section className="py-20 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <span className="check-pill">
                <Mail size={16} />
              </span>
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-sm text-ink-900/60 dark:text-white/60">
                  support@company.com
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="check-pill">
                <Phone size={16} />
              </span>
              <div>
                <p className="font-semibold">Phone</p>
                <p className="text-sm text-ink-900/60 dark:text-white/60">
                  +1 (675) 40 1027
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="check-pill">
                <MapPin size={16} />
              </span>
              <div>
                <p className="font-semibold">Studio</p>
                <p className="text-sm text-ink-900/60 dark:text-white/60">
                  Remote-first, working worldwide
                </p>
              </div>
            </div>
          </div>

          <div className="card-surface p-6 sm:p-10">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <p className="text-lg font-semibold">Thanks — request sent.</p>
                <p className="mt-2 text-sm text-ink-900/60 dark:text-white/60">
                  We'll email your free website review within two business
                  days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-1">
                  <label htmlFor="name" className="text-sm font-medium">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    className="mt-2 w-full rounded-xl border border-ink-900/10 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-white/15 dark:bg-ink-900 dark:text-white"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="mt-2 w-full rounded-xl border border-ink-900/10 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-white/15 dark:bg-ink-900 dark:text-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="website" className="text-sm font-medium">
                    Website URL
                  </label>
                  <input
                    id="website"
                    type="url"
                    placeholder="https://"
                    className="mt-2 w-full rounded-xl border border-ink-900/10 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-white/15 dark:bg-ink-900 dark:text-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    What are you hoping to grow?
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    className="mt-2 w-full rounded-xl border border-ink-900/10 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-500 dark:border-white/15 dark:bg-ink-900 dark:text-white"
                  />
                </div>
                <button type="submit" className="btn-primary sm:col-span-2">
                  Send request
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
