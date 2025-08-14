// app/page.tsx
import ThemeToggle from '@/components/ThemeToggle'
import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.themeToggleContainer}>
        <ThemeToggle />
      </div>
      <h1>Welcome to My Next.js App</h1>
      <p>Current theme is persisted in localStorage</p>
    </main>
  )
}