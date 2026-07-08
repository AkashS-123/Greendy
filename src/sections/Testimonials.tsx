import { useState } from 'react'
import { Quote } from 'lucide-react'
import SectionHeading from '@/components/SectionHeading'
import { testimonials } from '@/lib/data'

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const testimonial = testimonials[active]

  return (
    <section className="py-20 sm:py-28">
      <div className="container-page">
        <SectionHeading
          align="center"
          className="mx-auto"
          title="What our client say"
          description="We are flexible and cope with multiple tasks to make you a leader in the market."
        />

        <div className="mx-auto mt-14 max-w-2xl text-center">
          <Quote size={32} className="mx-auto text-brand-300 dark:text-brand-500/40" />
          <p className="mt-6 text-lg leading-relaxed text-ink-900/70 dark:text-white/70">
            {testimonial.quote}
          </p>
          <p className="mt-6 font-semibold">{testimonial.name}</p>
          <p className="text-sm text-ink-900/50 dark:text-white/50">{testimonial.role}</p>

          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((item, index) => (
              <button
                key={item.name + index}
                type="button"
                aria-label={`Show testimonial ${index + 1}`}
                onClick={() => setActive(index)}
                className={`h-2.5 w-2.5 rounded-full transition-colors ${
                  index === active
                    ? 'bg-brand-500'
                    : 'bg-ink-900/15 hover:bg-brand-300 dark:bg-white/15'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
