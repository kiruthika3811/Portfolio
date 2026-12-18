import { Link } from '../router'
import { motion } from 'framer-motion'
import {
    ArrowRight, ArrowUpRight, Code2, Server, Sparkles,
    Briefcase, MapPin, GraduationCap, Linkedin, Mail, Layers
} from 'lucide-react'
import BlurText from '../components/BlurText'
import TiltedCard from '../components/TiltedCard'

const Motion = motion

const heroContainer = {
    hidden: {},
    show: {
        transition: { staggerChildren: 0.1 },
    },
}

const heroItem = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

const capabilities = [
    {
        title: 'Frontend Engineering',
        icon: Code2,
        iconClass: 'icon-box-violet',
        desc: 'Component-driven interfaces with React, modern CSS, and responsive design systems built for clarity and speed.',
        tags: ['React', 'JavaScript', 'Tailwind CSS'],
    },
    {
        title: 'Backend & Data Systems',
        icon: Server,
        iconClass: 'icon-box-cyan',
        desc: 'Structured REST APIs, authentication flows, and relational or document databases engineered for reliability.',
        tags: ['Node.js', 'Express', 'MySQL / MongoDB'],
    },
    {
        title: 'Applied AI & Product',
        icon: Sparkles,
        iconClass: 'icon-box-pink',
        desc: 'Integrating generative AI workflows and clean developer tooling into practical, user-facing web applications.',
        tags: ['OpenAI API', 'Vite', 'Full-Stack'],
    },
]

const selectedWork = [
    {
        title: 'Smart Attendance',
        role: 'Web Developer · Hope3 Foundation',
        status: 'Live',
        badgeClass: 'badge-cyan',
        summary: 'Automated attendance tracking system with a secure login portal, real-time Admin Dashboard, filtered reporting, and leave approval workflows.',
        stack: ['React', 'Firebase', 'Tailwind CSS', 'Vercel'],
    },
    {
        title: 'AI Study Assistant',
        role: 'Web Developer · Hope3 Foundation',
        status: 'Completed',
        badgeClass: 'badge-violet',
        summary: 'Intelligent learning platform that transforms any topic, study duration, and daily schedule into structured study plans and learning materials.',
        stack: ['React', 'AI Integration', 'Web'],
    },
]

const coreStack = [
    'React', 'JavaScript (ES6+)', 'Node.js', 'Express',
    'Tailwind CSS', 'MySQL', 'MongoDB', 'REST APIs', 'Git & GitHub', 'Vite',
]

export default function Home() {
    const portraitSrc = `${import.meta.env.BASE_URL}kirthi.jpeg`

    return (
        <div className="page-wrapper" style={{ paddingTop: '3.5rem', paddingBottom: '5rem' }}>
            {/* ===== 1. EDITORIAL SPLIT HERO ===== */}
            <section className="hero-grid" style={{ marginBottom: '5rem' }}>
                <Motion.div
                    variants={heroContainer}
                    initial="hidden"
                    animate="show"
                >
                    <Motion.div variants={heroItem} className="hero-badge">
                        <span className="hero-badge-dot" />
                        Open to Software Engineering Roles & Collaborations
                    </Motion.div>

                    <Motion.h1
                        variants={heroItem}
                        style={{
                            fontSize: 'clamp(2.35rem, 5vw, 3.6rem)',
                            fontWeight: 800,
                            lineHeight: 1.08,
                            letterSpacing: '-0.03em',
                            marginBottom: '1.15rem',
                            color: 'var(--text-primary)',
                        }}
                    >
                        <BlurText as="span" text="Kiruthika M.G" delay={90} animateBy="words" />
                        <span
                            className="gradient-text"
                            style={{
                                display: 'block',
                                fontSize: 'clamp(1.55rem, 3.2vw, 2.35rem)',
                                fontWeight: 700,
                                marginTop: '0.45rem',
                            }}
                        >
                            Full-Stack Software Engineer
                        </span>
                    </Motion.h1>

                    <Motion.p
                        variants={heroItem}
                        style={{
                            fontSize: '1.06rem',
                            color: 'var(--text-secondary)',
                            lineHeight: 1.75,
                            maxWidth: '560px',
                            marginBottom: '2rem',
                        }}
                    >
                        I design and build reliable, high-performance web applications from frontend
                        architecture to backend APIs. Currently contributing as a Web Developer at{' '}
                        <strong style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Hope3 Foundation</strong>{' '}
                        while completing my B.Sc. in Computer Science.
                    </Motion.p>

                    <Motion.div
                        variants={heroItem}
                        style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center', marginBottom: '2rem' }}
                    >
                        <Link to="/projects">
                            <Motion.button
                                type="button"
                                className="btn-primary"
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                            >
                                View Selected Work
                                <ArrowRight size={16} />
                            </Motion.button>
                        </Link>
                        <Link to="/contact">
                            <Motion.button
                                type="button"
                                className="btn-outline"
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                            >
                                Get in Touch
                            </Motion.button>
                        </Link>
                        <div style={{ display: 'flex', gap: '0.5rem', marginLeft: '0.25rem' }}>
                            <Motion.a
                                href="https://www.linkedin.com/in/mg-kiruthika-b89034379/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn profile"
                                className="social-btn"
                                whileHover={{ y: -3, scale: 1.06 }}
                                whileTap={{ scale: 0.94 }}
                            >
                                <Linkedin size={16} />
                            </Motion.a>
                            <Motion.a
                                href="mailto:kiruthika33.work@gmail.com"
                                aria-label="Send email"
                                className="social-btn"
                                whileHover={{ y: -3, scale: 1.06 }}
                                whileTap={{ scale: 0.94 }}
                            >
                                <Mail size={16} />
                            </Motion.a>
                        </div>
                    </Motion.div>

                    {/* Quick Credentials Strip */}
                    <Motion.div
                        variants={heroItem}
                        style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '1.5rem',
                            paddingTop: '1.25rem',
                            borderTop: '1px solid var(--border)',
                            fontSize: '0.84rem',
                            color: 'var(--text-secondary)',
                        }}
                    >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                            <Briefcase size={15} style={{ color: 'var(--violet-light)' }} />
                            Hope3 Foundation
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                            <GraduationCap size={15} style={{ color: 'var(--cyan-light)' }} />
                            B.Sc. Computer Science
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                            <MapPin size={15} style={{ color: 'var(--pink-light)' }} />
                            Tamil Nadu, India
                        </span>
                    </Motion.div>
                </Motion.div>

                {/* 3D Tilted Interactive Portrait Card */}
                <div style={{ width: '100%', maxWidth: '370px', justifySelf: 'center' }}>
                    <TiltedCard
                        imageSrc={portraitSrc}
                        altText="Kiruthika M.G"
                        captionText="Kiruthika M.G · Click to flip"
                        imagePosition="center 18%"
                        containerHeight="415px"
                        containerWidth="100%"
                        imageHeight="400px"
                        imageWidth="350px"
                        rotateAmplitude={14}
                        scaleOnHover={1.05}
                        glare={0.42}
                        glareColor="#2563eb"
                        shadow={0.85}
                        floating={true}
                        radius={20}
                        style={{ '--tc-shadow-color': 'rgba(37, 99, 235, 0.35)', '--tc-rim-color': 'rgba(96, 165, 250, 0.35)', '--tc-rim-light': 'rgba(147, 197, 253, 0.4)' }}
                        displayOverlayContent={true}
                        overlayDepth={32}
                        overlayContent={
                            <div
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'flex-end',
                                    padding: '1rem',
                                    background: 'linear-gradient(180deg, transparent 52%, rgba(0, 0, 0, 0.88) 100%)',
                                    borderRadius: '20px',
                                }}
                            >
                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        padding: '0.7rem 0.85rem',
                                        borderRadius: '14px',
                                        background: 'rgba(10, 13, 20, 0.72)',
                                        backdropFilter: 'blur(12px)',
                                        border: '1px solid rgba(96, 165, 250, 0.28)',
                                    }}
                                >
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: '0.94rem', color: '#ffffff' }}>
                                            Kiruthika M.G
                                        </div>
                                        <div style={{ fontSize: '0.75rem', color: '#93c5fd' }}>
                                            Full-Stack Web Developer
                                        </div>
                                    </div>
                                    <span className="badge-cyan" style={{ fontSize: '0.7rem', padding: '0.2rem 0.6rem' }}>
                                        Available
                                    </span>
                                </div>
                            </div>
                        }
                        backContent={
                            <div
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    padding: '1.75rem',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'space-between',
                                    background: 'linear-gradient(145deg, #050a18 0%, #000000 60%, #0a1936 100%)',
                                    color: '#ffffff',
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <span className="navbar-monogram" style={{ width: 38, height: 38, fontSize: '0.88rem' }}>
                                        KM
                                    </span>
                                    <span className="badge-violet">Engineer Card</span>
                                </div>

                                <div>
                                    <h3 style={{ fontSize: '1.25rem', color: '#ffffff', marginBottom: '0.3rem' }}>
                                        Kiruthika M.G
                                    </h3>
                                    <p style={{ fontSize: '0.85rem', color: '#60a5fa', fontWeight: 600, marginBottom: '1rem' }}>
                                        Web Developer @ Hope3 Foundation
                                    </p>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.82rem', color: '#a1a1aa' }}>
                                        <div>• B.Sc. Computer Science</div>
                                        <div>• React, Node.js, Express, MongoDB</div>
                                        <div>• Applied AI & Web Architecture</div>
                                        <div>• Tamil Nadu, India</div>
                                    </div>
                                </div>

                                <div
                                    className="mono-label"
                                    style={{
                                        fontSize: '0.72rem',
                                        color: '#38bdf8',
                                        paddingTop: '0.75rem',
                                        borderTop: '1px solid rgba(96, 165, 250, 0.2)',
                                    }}
                                >
                                    Click card to flip back →
                                </div>
                            </div>
                        }
                    />
                </div>
            </section>

            {/* ===== 2. ENGINEERING CAPABILITIES ===== */}
            <section style={{ marginBottom: '5rem' }}>
                <Motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}
                >
                    <div>
                        <p className="section-sub">
                            <Layers size={13} /> Capabilities
                        </p>
                        <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 1.95rem)' }}>
                            What I <span className="gradient-text">Build</span>
                        </h2>
                    </div>
                    <Link to="/skills" style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--cyan-light)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        Explore full skill set <ArrowUpRight size={15} />
                    </Link>
                </Motion.div>

                <div className="grid-3">
                    {capabilities.map((item, i) => {
                        const Icon = item.icon
                        return (
                            <Motion.div
                                key={item.title}
                                className="glass-card card-shine"
                                initial={{ opacity: 0, y: 22 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.45 }}
                                whileHover={{ y: -6, borderColor: 'rgba(56, 189, 248, 0.45)', boxShadow: '0 18px 40px rgba(37, 99, 235, 0.22)' }}
                                style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}
                            >
                                <Motion.div
                                    className={`icon-box ${item.iconClass}`}
                                    whileHover={{ rotate: 8, scale: 1.08 }}
                                    transition={{ type: 'spring', stiffness: 350 }}
                                >
                                    <Icon size={20} />
                                </Motion.div>
                                <div>
                                    <h3 style={{ fontSize: '1.08rem', marginBottom: '0.45rem' }}>{item.title}</h3>
                                    <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                                        {item.desc}
                                    </p>
                                </div>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 'auto', paddingTop: '0.35rem' }}>
                                    {item.tags.map((tag) => (
                                        <span key={tag} className="tech-tag">{tag}</span>
                                    ))}
                                </div>
                            </Motion.div>
                        )
                    })}
                </div>
            </section>

            {/* ===== 3. SELECTED WORK PREVIEW ===== */}
            <section style={{ marginBottom: '5rem' }}>
                <Motion.div
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}
                >
                    <div>
                        <p className="section-sub">
                            <Briefcase size={13} /> Selected Work
                        </p>
                        <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 1.95rem)' }}>
                            Featured <span className="gradient-text">Projects</span>
                        </h2>
                    </div>
                    <Link to="/projects" style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--cyan-light)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        View all projects <ArrowUpRight size={15} />
                    </Link>
                </Motion.div>

                <div className="projects-featured-grid">
                    {selectedWork.map((project, i) => (
                        <Motion.div
                            key={project.title}
                            className="project-card card-shine"
                            style={{
                                padding: '1.5rem',
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '0.9rem',
                                height: '100%',
                                background: 'linear-gradient(155deg, var(--accent-soft), var(--bg-card) 60%)',
                            }}
                            initial={{ opacity: 0, y: 22 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.12, duration: 0.45 }}
                            whileHover={{ y: -6, borderColor: 'rgba(56, 189, 248, 0.45)', boxShadow: '0 18px 42px rgba(37, 99, 235, 0.24)' }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                                <span className="mono-label" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                                    {project.role}
                                </span>
                                <span className={project.badgeClass}>{project.status}</span>
                            </div>

                            <h3 style={{ fontSize: '1.2rem' }}>{project.title}</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                                {project.summary}
                            </p>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: 'auto', paddingTop: '0.5rem' }}>
                                {project.stack.map((tech) => (
                                    <span key={tech} className="tech-tag">{tech}</span>
                                ))}
                            </div>
                        </Motion.div>
                    ))}
                </div>
            </section>

            {/* ===== 4. CORE TECHNOLOGIES & CTA ===== */}
            <Motion.section
                className="glass-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45 }}
                style={{
                    padding: '2.25rem',
                    background: 'linear-gradient(135deg, var(--accent-soft), var(--teal-soft) 50%, var(--bg-card) 100%)',
                    borderColor: 'var(--accent-border)',
                }}
            >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
                    <div style={{ maxWidth: '620px' }}>
                        <p className="section-sub">Core Stack</p>
                        <h2 style={{ fontSize: '1.45rem', marginBottom: '0.75rem' }}>
                            Ready to contribute to your <span className="gradient-text">engineering team</span>
                        </h2>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                            Experienced in building user-centered full-stack web applications and collaborating across technical and community-facing teams.
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                            {coreStack.map((item, idx) => (
                                <Motion.span
                                    key={item}
                                    className="tech-tag"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.03 }}
                                    whileHover={{ y: -2, scale: 1.05 }}
                                >
                                    {item}
                                </Motion.span>
                            ))}
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', minWidth: '200px' }}>
                        <Link to="/contact">
                            <Motion.button
                                type="button"
                                className="btn-primary"
                                style={{ width: '100%' }}
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                            >
                                Start a Conversation
                                <ArrowRight size={16} />
                            </Motion.button>
                        </Link>
                        <Link to="/about">
                            <Motion.button
                                type="button"
                                className="btn-outline"
                                style={{ width: '100%' }}
                                whileHover={{ scale: 1.03 }}
                                whileTap={{ scale: 0.97 }}
                            >
                                Background & Experience
                            </Motion.button>
                        </Link>
                    </div>
                </div>
            </Motion.section>
        </div>
    )
}
