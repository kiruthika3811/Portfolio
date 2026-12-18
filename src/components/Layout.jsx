import { useState, useEffect } from 'react'
import { NavLink, Link, useRouter } from '../router'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
const Motion = motion
import {
    Menu, X, Linkedin, Instagram, Mail, ArrowUpRight
} from 'lucide-react'
import { ThemeTogglerButton } from './animate-ui/components/buttons/theme-toggler'

const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/skills', label: 'Skills' },
    { path: '/projects', label: 'Projects' },
    { path: '/contact', label: 'Contact' },
]

const socialLinks = [
    { label: 'LinkedIn', icon: Linkedin, url: 'https://www.linkedin.com/in/mg-kiruthika-b89034379/' },
    { label: 'Instagram', icon: Instagram, url: 'https://instagram.com/im._kirthi_' },
    { label: 'Email', icon: Mail, url: 'mailto:kiruthika33.work@gmail.com' },
]

export default function Layout({ children }) {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const { path } = useRouter()
    const { scrollYProgress } = useScroll()
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 28,
        restDelta: 0.001,
    })

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 16)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        setMobileOpen(false)
        window.scrollTo({ top: 0, behavior: 'instant' })
    }, [path])

    return (
        <div className="page-layout">
            {/* Scroll progress bar */}
            <Motion.div className="scroll-progress-bar" style={{ scaleX }} />

            {/* Animated blue gradient backdrop */}
            <div className="bg-ambient">
                <div className="blue-orb blue-orb-1" />
                <div className="blue-orb blue-orb-2" />
                <div className="blue-orb blue-orb-3" />
            </div>
            <div className="bg-grid-pattern" />

            {/* ===== TOP NAVBAR ===== */}
            <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
                <div className="navbar-inner">
                    {/* Brand Wordmark */}
                    <NavLink to="/" className="navbar-logo">
                        <Motion.span
                            className="navbar-monogram"
                            whileHover={{ rotate: 8, scale: 1.08 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                        >
                            KM
                        </Motion.span>
                        <span>Kiruthika M.G</span>
                    </NavLink>

                    {/* Desktop Navigation */}
                    <nav aria-label="Primary navigation">
                        <ul className="navbar-nav">
                            {navItems.map(({ path: itemPath, label }) => (
                                <li key={itemPath}>
                                    <NavLink
                                        to={itemPath}
                                        exact={itemPath === '/'}
                                        className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}
                                    >
                                        {label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Actions */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <ThemeTogglerButton
                            variant="secondary"
                            size="default"
                            direction="ttb"
                            modes={['light', 'dark', 'system']}
                        />
                        <NavLink to="/contact">
                            <button className="navbar-cta" type="button">
                                Get in Touch
                                <ArrowUpRight size={15} />
                            </button>
                        </NavLink>
                        <button
                            type="button"
                            className="mobile-menu-btn"
                            onClick={() => setMobileOpen(true)}
                            aria-label="Open navigation menu"
                        >
                            <Menu size={20} />
                        </button>
                    </div>
                </div>
            </header>

            {/* ===== MOBILE DRAWER ===== */}
            <AnimatePresence>
                {mobileOpen && (
                    <Motion.div
                        className="mobile-drawer"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }}
                    >
                        <Motion.div
                            className="mobile-drawer-overlay"
                            onClick={() => setMobileOpen(false)}
                        />

                        <Motion.div
                            className="mobile-drawer-panel"
                            initial={{ x: '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '-100%' }}
                            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem' }}>
                                <div className="navbar-logo" style={{ fontSize: '1rem' }}>
                                    <span className="navbar-monogram">KM</span>
                                    <span>Kiruthika M.G</span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setMobileOpen(false)}
                                    aria-label="Close navigation menu"
                                    style={{
                                        background: 'var(--bg-subtle)',
                                        border: '1px solid var(--border)',
                                        color: 'var(--text-primary)',
                                        padding: '0.4rem',
                                        borderRadius: '0.5rem',
                                        cursor: 'pointer',
                                        display: 'flex',
                                    }}
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            <p className="mono-label" style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '0.5rem', paddingLeft: '0.5rem' }}>
                                NAVIGATION
                            </p>
                            {navItems.map(({ path: itemPath, label }) => (
                                <NavLink
                                    key={itemPath}
                                    to={itemPath}
                                    exact={itemPath === '/'}
                                    onClick={() => setMobileOpen(false)}
                                    className={({ isActive }) => `navbar-link${isActive ? ' active' : ''}`}
                                    style={{ display: 'flex', width: '100%', marginBottom: '0.2rem' }}
                                >
                                    {label}
                                </NavLink>
                            ))}

                            <div style={{ height: '1px', background: 'var(--border)', margin: '1.25rem 0' }} />

                            <p className="mono-label" style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '0.65rem', paddingLeft: '0.5rem' }}>
                                CONNECT
                            </p>
                            <div style={{ display: 'flex', gap: '0.55rem', paddingLeft: '0.5rem' }}>
                                {socialLinks.map((item) => {
                                    const Icon = item.icon
                                    return (
                                        <a
                                            key={item.label}
                                            href={item.url}
                                            target={item.url.startsWith('http') ? '_blank' : undefined}
                                            rel={item.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                                            aria-label={item.label}
                                            className="social-btn"
                                        >
                                            <Icon size={16} />
                                        </a>
                                    )
                                })}
                            </div>

                            <div style={{ marginTop: 'auto', paddingTop: '2rem' }}>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                    © {new Date().getFullYear()} Kiruthika M.G
                                </p>
                            </div>
                        </Motion.div>
                    </Motion.div>
                )}
            </AnimatePresence>

            {/* ===== MAIN CONTENT ===== */}
            <main className="main-content">
                <AnimatePresence mode="wait">
                    <Motion.div
                        key={path}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.22, ease: 'easeOut' }}
                    >
                        {children}
                    </Motion.div>
                </AnimatePresence>
            </main>

            {/* ===== GLOBAL FOOTER ===== */}
            <footer className="site-footer">
                <div className="site-footer-inner">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                        <span className="navbar-monogram" style={{ width: 28, height: 28, fontSize: '0.7rem' }}>KM</span>
                        <div>
                            <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                                Kiruthika M.G
                            </div>
                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                                Full-Stack Software Engineer · Tamil Nadu, India
                            </div>
                        </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                            <Link to="/about" style={{ transition: 'color 0.2s' }}>About</Link>
                            <Link to="/skills" style={{ transition: 'color 0.2s' }}>Skills</Link>
                            <Link to="/projects" style={{ transition: 'color 0.2s' }}>Projects</Link>
                            <Link to="/contact" style={{ transition: 'color 0.2s' }}>Contact</Link>
                        </div>

                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            {socialLinks.map((item) => {
                                const Icon = item.icon
                                return (
                                    <a
                                        key={item.label}
                                        href={item.url}
                                        target={item.url.startsWith('http') ? '_blank' : undefined}
                                        rel={item.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                                        aria-label={item.label}
                                        className="social-btn"
                                        style={{ width: 34, height: 34 }}
                                    >
                                        <Icon size={15} />
                                    </a>
                                )
                            })}
                        </div>
                    </div>
                </div>
                <div style={{ borderTop: '1px solid var(--border)', padding: '0.9rem 2rem', textAlign: 'center', fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                    © {new Date().getFullYear()} Kiruthika M.G. All rights reserved.
                </div>
            </footer>
        </div>
    )
}
