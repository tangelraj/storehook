import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import useLocalStorage from './hooks/useLocalStorage'
import './index.css'

function App() {
  const [count, setCount] = useState(0)
  const [theme, setTheme] = useLocalStorage('theme', 'dark')

  useEffect(() => {
    try {
      if (theme === 'dark') document.documentElement.classList.add('dark')
      else document.documentElement.classList.remove('dark')
    } catch (e) {
      // ignore
    }
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex items-center justify-center p-6">
      <div className="max-w-xl w-full bg-gray-50 dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <header className="flex items-center gap-4 mb-4">
          <img src={viteLogo} className="h-8 w-8" alt="Vite" />
          <img src={reactLogo} className="h-8 w-8" alt="React" />
          <h1 className="text-2xl font-semibold">Vite + React</h1>
        </header>

        <main>
          <div className="flex items-center gap-4 mb-4">
            <button
              className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
              onClick={() => setCount((c) => c + 1)}
            >
              count is {count}
            </button>

            <button
              className="px-3 py-2 rounded border bg-transparent dark:border-gray-600"
              onClick={toggleTheme}
            >
              Toggle theme (current: {theme})
            </button>
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-300">
            Edit <code>src/App.jsx</code> and save to test HMR
          </p>
        </main>

        <footer className="mt-6 text-xs text-gray-500 dark:text-gray-400">
          Click on the Vite and React logos to learn more
        </footer>
      </div>
    </div>
  )
}

export default App
