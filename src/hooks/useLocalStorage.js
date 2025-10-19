import { useState, useEffect, useRef } from 'react'

function isLocalStorageAvailable() {
  try {
    return typeof window !== 'undefined' && 'localStorage' in window && window.localStorage != null
  } catch (e) {
    return false
  }
}

export default function useLocalStorage(key, initialValue) {
  const hasLS = isLocalStorageAvailable()

  // Lazy initializer reads from localStorage only once (synchronous)
  const [state, setState] = useState(() => {
    if (!hasLS) {
      // If no localStorage (SSR), use initial value (call if function)
      return typeof initialValue === 'function' ? initialValue() : initialValue
    }

    try {
      const raw = window.localStorage.getItem(key)
      if (raw === null) {
        // Not set yet
        return typeof initialValue === 'function' ? initialValue() : initialValue
      }
      return JSON.parse(raw)
    } catch (err) {
      console.warn('useLocalStorage: failed to read or parse value for key', key, err)
      return typeof initialValue === 'function' ? initialValue() : initialValue
    }
  })

  // Keep a ref to avoid writing initial value to localStorage twice when hydrating
  const initializedRef = useRef(false)

  useEffect(() => {
    if (!hasLS) return
    try {
      // Write initial value on first effect if key didn't exist
      const exists = window.localStorage.getItem(key) !== null
      if (!exists) {
        window.localStorage.setItem(key, JSON.stringify(state))
      }
    } catch (err) {
      console.warn('useLocalStorage: failed to initialize key', key, err)
    }
    initializedRef.current = true
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!hasLS) return
    // Avoid writing during first render before initialization effect runs? It's OK to write.
    try {
      window.localStorage.setItem(key, JSON.stringify(state))
    } catch (err) {
      console.warn('useLocalStorage: failed to write value for key', key, err)
    }
  }, [key, state, hasLS])

  // Provide a wrapped setter that matches useState API and accepts functional updates
  const setValue = (value) => {
    setState((prev) => {
      const next = typeof value === 'function' ? value(prev) : value
      // Try writing to localStorage synchronously when possible
      if (hasLS) {
        try {
          window.localStorage.setItem(key, JSON.stringify(next))
        } catch (err) {
          console.warn('useLocalStorage: failed to write value for key', key, err)
        }
      }
      return next
    })
  }

  return [state, setValue]
}
