// components/ThemeToggle.tsx
'use client'

import { useTheme } from '@/context/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button 
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Toggle ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className="theme-toggle-inner">
        <span className="sun-icon">☀️</span>
        <span className="moon-icon">🌙</span>
      </div>
    </button>
  )
}