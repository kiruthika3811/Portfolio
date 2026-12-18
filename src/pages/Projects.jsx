import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
const Motion = motion
import {
    ExternalLink, Globe, Bot, Users, CheckSquare,
    FolderGit2, X, CheckCircle2, ArrowUpRight, Sparkles
} from 'lucide-react'
import GridMotion from '../components/GridMotion'

const BASE = import.meta.env.BASE_URL

const projects = [
    {
        title: 'Smart Attendance',
        category: 'Web Application',
        status: 'Live',
        featured: true,
        role: 'Web Developer · Hope3 Foundation',
        desc: 'Automated attendance tracking system featuring a secure login portal and real-time Admin Dashboard for workforce monitoring, filtered reporting, and leave approvals.',
        highlights: [
            'Built a secure authentication portal and real-time Admin Dashboard displaying daily attendance records and quick actions.',
            'Implemented detailed attendance reporting with multi-criteria filtering and a streamlined leave request approval workflow.',
            'Deployed to production on Vercel using React, Firebase, and Tailwind CSS.',
        ],
        tech: ['React', 'Firebase', 'Tailwind CSS', 'Vercel'],
        icon: CheckSquare,
        iconColor: 'icon-box-cyan',
        image: `${BASE}projects/smart-attendance.jpg`,
        screenshots: [`${BASE}projects/smart-attendance.jpg`],
        links: {
            live: 'https://attendance-app-l7jr.vercel.app/',
            hope3: 'https://services.hope3.org/projects',
        },
    },
    {
        title: 'AI Study Assistant',
        category: 'AI & Web',
        status: 'Completed',
        featured: true,
        role: 'Web Developer · Hope3 Foundation',
        desc: 'Intelligent learning platform that transforms any topic, study duration, and daily available hours into a structured study plan and comprehensive study materials.',
        highlights: [
            'Integrated AI-powered content generation to turn complex subjects into clear, digestible learning modules.',
            'Built custom study schedule generation tailored to each learner’s duration and daily time commitment.',
            'Designed an intuitive React interface focused on pedagogical clarity and student retention.',
        ],
        tech: ['React', 'AI Integration', 'Web'],
        icon: Bot,
        iconColor: 'icon-box-violet',
        image: 'https://services.hope3.org/images/project%20images/ai_study_assistant.svg',
        screenshots: ['https://services.hope3.org/images/project%20images/ai_study_assistant.svg'],
        links: {
            hope3: 'https://services.hope3.org/projects',
        },
    },
    {
        title: 'Hope3 Services Website',
        category: 'Web Application',
        status: 'Live',
        featured: false,
        role: 'Web Developer · Hope3 Foundation',
        desc: 'Official digital platform for Hope3 Services showcasing organizational services, community testimonials, and 50+ collaborative software and hardware projects.',
        highlights: [
            'Contributed as core Web Developer alongside the Hope3 engineering team to deliver the live production platform.',
            'Built interactive sections highlighting foundation initiatives, team profiles, and project showcases.',
        ],
        tech: ['React', 'Tailwind CSS', 'Three.js', 'Vite'],
        icon: Globe,
        iconColor: 'icon-box-cyan',
        image: 'https://services.hope3.org/images/logo.png',
        screenshots: ['https://services.hope3.org/images/logo.png'],
        links: {
            live: 'https://services.hope3.org/',
        },
    },
    {
        title: 'BrainLift',
        category: 'Full-Stack',
        status: 'Completed',
        featured: false,
        role: 'Web Developer (React) · Hope3 Foundation',
        desc: 'Community-driven problem-solving platform where users post real-world challenges, receive AI-suggested titles/tags, and collaborate on step-by-step solutions.',
        highlights: [
            'Developed the React web frontend supporting structured problem posting and step-by-step solution workflows.',
            'Supported community validation features including solution upvoting, discussion threads, badges, and contributor leaderboards.',
            'Integrated personal profile tracking for saved problems and submitted solutions.',
        ],
        tech: ['React', 'Flutter', 'AI Integration'],
        icon: Sparkles,
        iconColor: 'icon-box-violet',
        image: `${BASE}projects/brainlift.jpg`,
        screenshots: [`${BASE}projects/brainlift.jpg`],
        links: {
            hope3: 'https://services.hope3.org/projects',
        },
    },
    {
        title: 'Crew Call',
        category: 'Full-Stack',
        status: 'Completed',
        featured: false,
        role: 'Web Developer (React) · Hope3 Foundation',
        desc: 'Networking platform connecting event organizers with skilled talent through role-based accounts, skill discovery, and paid or volunteer collaboration opportunities.',
        highlights: [
            'Built the React web experience supporting dual Organizer and Talent account onboarding.',
            'Implemented skill-based discovery so organizers can invite contributors matched to specific event needs.',
            'Supported both paid and community-volunteer collaboration listings.',
        ],
        tech: ['React', 'Flutter', 'Web'],
        icon: Users,
        iconColor: 'icon-box-pink',
        image: `${BASE}projects/crewcall-home.jpg`,
        screenshots: [`${BASE}projects/crewcall-home.jpg`, `${BASE}projects/crewcall-events.jpg`],
        links: {
            hope3: 'https://services.hope3.org/projects',
        },
    },
]

const statusStyle = {
    Live: { badge: 'badge-cyan', label: 'Live' },
    Completed: { badge: 'badge-violet', label: 'Completed' },
}

const filterOptions = ['All', 'Web Application', 'AI & Web', 'Full-Stack']

export default function Projects() {
    const [filter, setFilter] = useState('All')
    const [selectedProject, setSelectedProject] = useState(null)

    const motionItems = useMemo(() => {
        const crewCall = projects.find(p => p.title === 'Crew Call')
        const showcaseEntries = [
            ...projects.map(p => ({ project: p, thumb: p.image, subtitle: p.category })),
            ...(crewCall
                ? [{ project: crewCall, thumb: `${BASE}projects/crewcall-events.jpg`, subtitle: 'Events & Reservations' }]
                : []),
        ]

        return showcaseEntries.map(({ project: p, thumb, subtitle }, idx) => {
            const Icon = p.icon
            const status = statusStyle[p.status]
            return (
                <button
                    key={`${p.title}-${idx}`}
                    type="button"
                    onClick={() => setSelectedProject(p)}
                    style={{
                        position: 'relative',
                        width: '100%',
                        height: '100%',
                        padding: '0.95rem 1.05rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        textAlign: 'left',
                        background: 'linear-gradient(145deg, rgba(2, 6, 23, 0.92) 0%, rgba(29, 78, 216, 0.28) 55%, rgba(14, 165, 233, 0.16) 100%)',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#ffffff',
                    }}
                >
                    {thumb && (
                        <img
                            src={thumb}
                            alt=""
                            aria-hidden="true"
                            onError={(e) => { e.currentTarget.style.display = 'none' }}
                            style={{
                                position: 'absolute',
                                inset: 0,
                                width: '100%',
                                height: '100%',
                                objectFit: 'cover',
                                opacity: 0.16,
                                filter: 'brightness(0.45) contrast(1.1) saturate(1.2)',
                                mixBlendMode: 'screen',
                                pointerEvents: 'none',
                            }}
                        />
                    )}
                    <div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(180deg, rgba(2, 6, 23, 0.35) 0%, rgba(3, 7, 18, 0.84) 100%)',
                            pointerEvents: 'none',
                        }}
                    />
                    <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', width: '100%' }}>
                        <span className={`icon-box ${p.iconColor}`} style={{ width: 32, height: 32, borderRadius: '0.5rem' }}>
                            <Icon size={16} />
                        </span>
                        <span className={status.badge} style={{ fontSize: '0.65rem', padding: '0.16rem 0.55rem' }}>
                            {status.label}
                        </span>
                    </div>

                    <div style={{ position: 'relative', zIndex: 1, margin: '0.35rem 0' }}>
                        <div style={{ fontSize: '0.92rem', fontWeight: 700, lineHeight: 1.25, color: '#ffffff', marginBottom: '0.2rem' }}>
                            {p.title}
                        </div>
                        <div className="mono-label" style={{ fontSize: '0.68rem', color: '#93c5fd' }}>
                            {subtitle}
                        </div>
                    </div>

                    <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem', width: '100%' }}>
                        <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap', overflow: 'hidden', maxHeight: '22px' }}>
                            {p.tech.slice(0, 2).map((t) => (
                                <span
                                    key={t}
                                    style={{
                                        fontSize: '0.65rem',
                                        padding: '0.12rem 0.45rem',
                                        borderRadius: '0.35rem',
                                        background: 'rgba(37, 99, 235, 0.24)',
                                        border: '1px solid rgba(96, 165, 250, 0.35)',
                                        color: '#bae6fd',
                                        fontWeight: 500,
                                    }}
                                >
                                    {t}
                                </span>
                            ))}
                        </div>
                        <ArrowUpRight size={14} style={{ color: '#38bdf8', flexShrink: 0 }} />
                    </div>
                </button>
            )
        })
    }, [])

    const featured = projects.filter(p => p.featured)
    const filtered = filter === 'All'
        ? projects.filter(p => !p.featured)
        : projects.filter(p => p.category === filter)

    return (
        <div className="page-wrapper">
            {/* ===== HEADER ===== */}
            <Motion.div
                className="section-header"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                <p className="section-sub"><FolderGit2 size={13} /> Portfolio</p>
                <h1>
                    Selected <span className="gradient-text">Projects</span>
                </h1>
                <div className="section-divider" />
                <p>
                    Production web platforms and applied AI solutions developed at Hope3 Foundation, featured on{' '}
                    <a
                        href="https://services.hope3.org/projects"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: 'var(--cyan-light)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                    >
                        services.hope3.org/projects
                    </a>.
                </p>
            </Motion.div>

            {/* ===== INTERACTIVE GRID MOTION PROJECT SHOWCASE ===== */}
            <Motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                style={{ marginBottom: '4rem' }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                        <Sparkles size={15} style={{ color: 'var(--cyan-light)' }} />
                        Interactive Project Showcase
                    </div>
                </div>

                <div
                    style={{
                        height: '450px',
                        width: '100%',
                        borderRadius: '1.25rem',
                        overflow: 'hidden',
                        border: '1px solid var(--accent-border)',
                        background: 'radial-gradient(ellipse at 50% 0%, rgba(37, 99, 235, 0.25) 0%, #030712 58%, #000000 100%)',
                        boxShadow: 'var(--shadow-violet)',
                    }}
                >
                    <GridMotion
                        items={motionItems}
                        rows={3}
                        aspectRatio={1.65}
                        gap={16}
                        radius={16}
                        angle={-8}
                        tilt={8}
                        speed={22}
                        direction="alternate"
                        parallax={0.55}
                        spotlight={0.75}
                        dim={0.32}
                        fade={0.36}
                        theme="dark"
                        tileColor="linear-gradient(145deg, #040814 0%, #0c1d45 55%, #060e24 100%)"
                    />
                </div>
            </Motion.section>

            {/* ===== FEATURED CASE STUDIES ===== */}
            <section style={{ marginBottom: '4rem' }}>
                <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>
                    Featured Case Studies
                </h2>
                <div className="projects-featured-grid">
                    {featured.map((p, i) => {
                        const status = statusStyle[p.status]
                        const Icon = p.icon
                        return (
                            <Motion.article
                                key={p.title}
                                className="project-card card-shine"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.09, duration: 0.4 }}
                                whileHover={{ y: -6, borderColor: 'rgba(56, 189, 248, 0.45)', boxShadow: '0 18px 42px rgba(37, 99, 235, 0.24)' }}
                                style={{ padding: '1.35rem', display: 'flex', flexDirection: 'column', height: '100%', background: 'linear-gradient(155deg, var(--accent-soft), var(--bg-card) 60%)' }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem', gap: '0.6rem' }}>
                                    <div className={`icon-box ${p.iconColor}`} style={{ width: 40, height: 40 }}>
                                        <Icon size={19} />
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                                        <span className="badge-violet" style={{ fontSize: '0.7rem', padding: '0.2rem 0.6rem' }}>{p.category}</span>
                                        <span className={status.badge} style={{ fontSize: '0.7rem', padding: '0.2rem 0.6rem' }}>{status.label}</span>
                                    </div>
                                </div>

                                <span className="mono-label" style={{ fontSize: '0.71rem', color: 'var(--text-muted)', marginBottom: '0.3rem', minHeight: '1.1rem' }}>
                                    {p.role}
                                </span>
                                <h3 style={{ fontSize: '1.12rem', marginBottom: '0.75rem' }}>{p.title}</h3>
                                {p.screenshots?.length > 0 && (
                                    <div
                                        onClick={() => setSelectedProject(p)}
                                        style={{
                                            display: 'grid',
                                            gridTemplateColumns: p.screenshots.length > 1 ? 'repeat(2, 1fr)' : '1fr',
                                            gap: '0.45rem',
                                            height: '156px',
                                            padding: '0.45rem',
                                            borderRadius: '0.75rem',
                                            background: 'linear-gradient(145deg, #020617, #0a1533)',
                                            border: '1px solid var(--accent-border)',
                                            marginBottom: '0.9rem',
                                            overflow: 'hidden',
                                            cursor: 'pointer',
                                        }}
                                    >
                                        {p.screenshots.map((shot, si) => (
                                            <img
                                                key={si}
                                                src={shot}
                                                alt={`${p.title} screenshot ${si + 1}`}
                                                onError={(e) => { e.currentTarget.style.display = 'none' }}
                                                style={{
                                                    width: '100%',
                                                    height: '100%',
                                                    objectFit: 'contain',
                                                    borderRadius: '0.45rem',
                                                }}
                                            />
                                        ))}
                                    </div>
                                )}
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', lineHeight: 1.65, marginBottom: '1.1rem' }}>
                                    {p.desc}
                                </p>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.1rem', marginTop: 'auto' }}>
                                    {p.tech.map(t => (
                                        <span key={t} className="tech-tag" style={{ fontSize: '0.74rem' }}>{t}</span>
                                    ))}
                                </div>

                                <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', paddingTop: '0.85rem', borderTop: '1px solid var(--border)' }}>
                                    <button
                                        type="button"
                                        className="btn-primary"
                                        style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}
                                        onClick={() => setSelectedProject(p)}
                                    >
                                        Case Study
                                        <ArrowUpRight size={14} />
                                    </button>
                                    {p.links.live && (
                                        <a href={p.links.live} target="_blank" rel="noopener noreferrer">
                                            <button type="button" className="btn-outline" style={{ padding: '0.45rem 0.9rem', fontSize: '0.8rem' }}>
                                                <ExternalLink size={14} /> Live Site
                                            </button>
                                        </a>
                                    )}
                                </div>
                            </Motion.article>
                        )
                    })}
                </div>
            </section>

            {/* ===== PROJECT ARCHIVE WITH FILTERS ===== */}
            <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.75rem' }}>
                    <h2 style={{ fontSize: '1.25rem' }}>
                        {filter === 'All' ? 'More Hope3 Projects' : `${filter} Projects`}
                    </h2>

                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                        {filterOptions.map(opt => {
                            const active = filter === opt
                            return (
                                <button
                                    key={opt}
                                    type="button"
                                    onClick={() => setFilter(opt)}
                                    style={{
                                        padding: '0.38rem 0.9rem',
                                        borderRadius: '9999px',
                                        border: '1px solid',
                                        fontSize: '0.78rem',
                                        fontWeight: 600,
                                        cursor: 'pointer',
                                        transition: 'all 0.2s',
                                        background: active ? 'var(--accent-soft)' : 'transparent',
                                        borderColor: active ? 'var(--accent-border)' : 'var(--border)',
                                        color: active ? 'var(--violet-light)' : 'var(--text-secondary)',
                                    }}
                                >
                                    {opt}
                                </button>
                            )
                        })}
                    </div>
                </div>

                <div className="projects-archive-grid">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((p) => {
                            const status = statusStyle[p.status]
                            const Icon = p.icon
                            return (
                                <Motion.article
                                    key={p.title}
                                    className="project-card card-shine"
                                    layout
                                    initial={{ opacity: 0, y: 14 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.97 }}
                                    transition={{ duration: 0.24 }}
                                    whileHover={{ y: -5, borderColor: 'rgba(56, 189, 248, 0.4)', boxShadow: '0 16px 36px rgba(37, 99, 235, 0.2)' }}
                                    style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', height: '100%' }}
                                >
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem', gap: '0.5rem' }}>
                                        <div className={`icon-box ${p.iconColor}`} style={{ width: 38, height: 38 }}>
                                            <Icon size={17} />
                                        </div>
                                        <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                                            <span className="badge-violet" style={{ fontSize: '0.68rem', padding: '0.18rem 0.55rem' }}>{p.category}</span>
                                            <span className={status.badge} style={{ fontSize: '0.68rem', padding: '0.18rem 0.55rem' }}>{status.label}</span>
                                        </div>
                                    </div>

                                    <span className="mono-label" style={{ fontSize: '0.69rem', color: 'var(--text-muted)', marginBottom: '0.25rem', minHeight: '1.05rem' }}>
                                        {p.role}
                                    </span>
                                    <h3 style={{ fontSize: '1.05rem', marginBottom: '0.7rem' }}>{p.title}</h3>
                                    {p.screenshots?.length > 0 && (
                                        <div
                                            onClick={() => setSelectedProject(p)}
                                            style={{
                                                display: 'grid',
                                                gridTemplateColumns: p.screenshots.length > 1 ? 'repeat(2, 1fr)' : '1fr',
                                                gap: '0.45rem',
                                                height: '150px',
                                                padding: '0.45rem',
                                                borderRadius: '0.75rem',
                                                background: 'linear-gradient(145deg, #020617, #0a1533)',
                                                border: '1px solid var(--accent-border)',
                                                marginBottom: '0.85rem',
                                                overflow: 'hidden',
                                                cursor: 'pointer',
                                            }}
                                        >
                                            {p.screenshots.map((shot, si) => (
                                                <img
                                                    key={si}
                                                    src={shot}
                                                    alt={`${p.title} preview ${si + 1}`}
                                                    onError={(e) => { e.currentTarget.style.display = 'none' }}
                                                    style={{
                                                        width: '100%',
                                                        height: '100%',
                                                        objectFit: 'contain',
                                                        borderRadius: '0.45rem',
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    )}
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.84rem', lineHeight: 1.65, marginBottom: '0.95rem' }}>
                                        {p.desc}
                                    </p>

                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1rem', marginTop: 'auto' }}>
                                        {p.tech.map(t => (
                                            <span key={t} className="tech-tag" style={{ fontSize: '0.72rem' }}>{t}</span>
                                        ))}
                                    </div>

                                    <div style={{ paddingTop: '0.8rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                                        <span className="mono-label" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                                            Hope3 Foundation
                                        </span>
                                        <div style={{ display: 'flex', gap: '0.4rem' }}>
                                            {p.links.live && (
                                                <a href={p.links.live} target="_blank" rel="noopener noreferrer">
                                                    <button type="button" className="btn-outline" style={{ padding: '0.35rem 0.7rem', fontSize: '0.74rem' }}>
                                                        <ExternalLink size={12} /> Live
                                                    </button>
                                                </a>
                                            )}
                                            <button
                                                type="button"
                                                className="btn-outline"
                                                style={{ padding: '0.35rem 0.75rem', fontSize: '0.74rem' }}
                                                onClick={() => setSelectedProject(p)}
                                            >
                                                Details <ArrowUpRight size={13} />
                                            </button>
                                        </div>
                                    </div>
                                </Motion.article>
                            )
                        })}
                    </AnimatePresence>
                </div>
            </section>

            {/* ===== PROJECT DETAILS MODAL ===== */}
            <AnimatePresence>
                {selectedProject && (
                    <Motion.div
                        className="modal-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedProject(null)}
                    >
                        <Motion.div
                            className="modal-panel"
                            initial={{ opacity: 0, scale: 0.96, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.96, y: 12 }}
                            transition={{ duration: 0.2 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1.25rem' }}>
                                <div>
                                    <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '0.6rem' }}>
                                        <span className="badge-violet">{selectedProject.category}</span>
                                        <span className={statusStyle[selectedProject.status].badge}>{selectedProject.status}</span>
                                    </div>
                                    <h3 style={{ fontSize: '1.35rem' }}>{selectedProject.title}</h3>
                                    <p className="mono-label" style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                                        {selectedProject.role}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setSelectedProject(null)}
                                    aria-label="Close project details"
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

                            {selectedProject.screenshots?.length > 0 && (
                                <div
                                    style={{
                                        display: 'grid',
                                        gridTemplateColumns: selectedProject.screenshots.length > 1 ? 'repeat(2, 1fr)' : '1fr',
                                        gap: '0.75rem',
                                        borderRadius: '0.85rem',
                                        overflow: 'hidden',
                                        border: '1px solid var(--accent-border)',
                                        padding: '0.65rem',
                                        marginBottom: '1.25rem',
                                        background: 'linear-gradient(145deg, #020617, #0a1533)',
                                    }}
                                >
                                    {selectedProject.screenshots.map((shot, idx) => (
                                        <img
                                            key={idx}
                                            src={shot}
                                            alt={`${selectedProject.title} screen ${idx + 1}`}
                                            onError={(e) => { e.currentTarget.style.display = 'none' }}
                                            style={{ width: '100%', maxHeight: '260px', objectFit: 'contain', display: 'block', borderRadius: '0.5rem' }}
                                        />
                                    ))}
                                </div>
                            )}

                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.94rem', lineHeight: 1.75, marginBottom: '1.25rem' }}>
                                {selectedProject.desc}
                            </p>

                            <h4 style={{ fontSize: '0.86rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                                Implementation Highlights
                            </h4>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', listStyle: 'none', marginBottom: '1.35rem' }}>
                                {selectedProject.highlights.map((item, idx) => (
                                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>
                                        <CheckCircle2 size={15} style={{ color: 'var(--cyan)', marginTop: '3px', flexShrink: 0 }} />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <h4 style={{ fontSize: '0.86rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)', marginBottom: '0.65rem' }}>
                                Technology Stack
                            </h4>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1.5rem' }}>
                                {selectedProject.tech.map(t => (
                                    <span key={t} className="tech-tag">{t}</span>
                                ))}
                            </div>

                            <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                                    {selectedProject.links?.live && (
                                        <a href={selectedProject.links.live} target="_blank" rel="noopener noreferrer">
                                            <button type="button" className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.82rem' }}>
                                                <ExternalLink size={14} /> Open Live App
                                            </button>
                                        </a>
                                    )}
                                    {selectedProject.links?.hope3 && (
                                        <a href={selectedProject.links.hope3} target="_blank" rel="noopener noreferrer">
                                            <button type="button" className="btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.82rem' }}>
                                                <Globe size={14} /> View on Hope3
                                            </button>
                                        </a>
                                    )}
                                </div>
                                <button type="button" className="btn-outline" style={{ padding: '0.5rem 1.1rem', fontSize: '0.82rem' }} onClick={() => setSelectedProject(null)}>
                                    Close
                                </button>
                            </div>
                        </Motion.div>
                    </Motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
