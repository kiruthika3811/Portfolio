import { useState, useEffect, createContext, useContext } from 'react'

// ─── Router Context ────────────────────────────────────────────────
const RouterContext = createContext(null)

export function useRouter() {
    return useContext(RouterContext)
}

// ─── Router Provider ───────────────────────────────────────────────
export function HashRouter({ children }) {
    const getPath = () => window.location.hash.replace('#', '') || '/'

    const [path, setPath] = useState(getPath)

    useEffect(() => {
        const handleHashChange = () => setPath(getPath())
        window.addEventListener('hashchange', handleHashChange)
        // If no hash, set default
        if (!window.location.hash) window.location.hash = '#/'
        return () => window.removeEventListener('hashchange', handleHashChange)
    }, [])

    const navigate = (to) => {
        window.location.hash = '#' + to
    }

    return (
        <RouterContext.Provider value={{ path, navigate }}>
            {children}
        </RouterContext.Provider>
    )
}

// ─── Routes ────────────────────────────────────────────────────────
export function Routes({ children }) {
    const { path } = useRouter()
    let matched = null
    for (const child of (Array.isArray(children) ? children : [children])) {
        const routePath = child.props.path
        if (routePath === path || (routePath === '/' && path === '')) {
            matched = child.props.element
            break
        }
    }
    return matched || null
}

export function Route({ path, element }) {
    return null // Used only by Routes for config
}

// ─── NavLink ───────────────────────────────────────────────────────
export function NavLink({ to, children, className, exact, onClick }) {
    const { path, navigate } = useRouter()
    const isActive = exact ? path === to : path === to

    const handleClick = (e) => {
        e.preventDefault()
        navigate(to)
        onClick?.()
    }

    const resolvedClass = typeof className === 'function'
        ? className({ isActive })
        : (isActive ? (className || '') + ' active' : (className || ''))

    return (
        <a href={'#' + to} onClick={handleClick} className={resolvedClass}>
            {children}
        </a>
    )
}

// ─── Link ──────────────────────────────────────────────────────────
export function Link({ to, children, style, className }) {
    const { navigate } = useRouter()
    const handleClick = (e) => {
        e.preventDefault()
        navigate(to)
    }
    return (
        <a href={'#' + to} onClick={handleClick} style={style} className={className}>
            {children}
        </a>
    )
}
