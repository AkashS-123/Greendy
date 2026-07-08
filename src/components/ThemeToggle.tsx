import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/context/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-ink-900/10 bg-white text-ink-900 transition-colors hover:border-brand-500 hover:text-brand-600 dark:border-white/15 dark:bg-ink-800 dark:text-white dark:hover:border-brand-400 dark:hover:text-brand-400"
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
