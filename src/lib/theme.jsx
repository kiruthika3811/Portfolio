import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)

export function useTheme() {
    const ctx = useContext(ThemeContext)
    if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
    return ctx
}

function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function applyTheme(theme) {
    const root = document.documentElement
    const resolved = theme === 'system' ? getSystemTheme() : theme
    root.classList.remove('light', 'dark')
    root.classList.add(resolved)
    root.setAttribute('data-theme', resolved)
}

export function ThemeProvider({ children, defaultTheme = 'dark' }) {
    const [theme, setThemeState] = useState(() => {
        try {
            return localStorage.getItem('portfolio-theme-v2') || defaultTheme
        } catch {
            return defaultTheme
        }
    })

    useEffect(() => {
        applyTheme(theme)
    }, [theme])

    // listen for system preference changes when in 'system' mode
    useEffect(() => {
        const mq = window.matchMedia('(prefers-color-scheme: dark)')
        const handler = () => { if (theme === 'system') applyTheme('system') }
        mq.addEventListener('change', handler)
        return () => mq.removeEventListener('change', handler)
    }, [theme])

    const setTheme = (t) => {
        setThemeState(t)
        try { localStorage.setItem('portfolio-theme-v2', t) } catch { }
    }

    const resolvedTheme = theme === 'system' ? getSystemTheme() : theme

    return (
        <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}
