import { Check } from 'lucide-react'
import type { ReactNode } from 'react'

interface CheckItemProps {
  title: string
  children: ReactNode
}

export default function CheckItem({ title, children }: CheckItemProps) {
  return (
    <div className="flex gap-4">
      <span className="check-pill mt-0.5">
        <Check size={16} strokeWidth={3} />
      </span>
      <div>
        <p className="font-semibold text-ink-900 dark:text-white">{title}</p>
        <p className="mt-1 text-sm leading-relaxed text-ink-900/60 dark:text-white/60">
          {children}
        </p>
      </div>
    </div>
  )
}
