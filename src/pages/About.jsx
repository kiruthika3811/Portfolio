import { motion } from 'framer-motion'
const Motion = motion
import {
    GraduationCap, Briefcase, MapPin, Target, Calendar,
    Award, CheckCircle, HeartHandshake, Users, TrendingUp, Globe, UserCheck
} from 'lucide-react'

const profileInfo = [
    { icon: Briefcase, label: 'Current Role', value: 'Web Developer @ Hope3 Foundation', color: 'icon-box-violet' },
    { icon: GraduationCap, label: 'Education', value: 'B.Sc. Computer Science', color: 'icon-box-cyan' },
    { icon: Target, label: 'Core Focus', value: 'Full-Stack Web & Applied AI', color: 'icon-box-pink' },
    { icon: MapPin, label: 'Location', value: 'Tamil Nadu, India', color: 'icon-box-cyan' },
]

const journey = [
    {
        year: '2024 – Present',
        role: 'Web Developer',
        org: 'Hope3 Foundation',
        current: true,
        desc: 'Collaborating with foundation leadership and engineering contributors to design and ship accessible digital platforms supporting community outreach.',
        achievements: [
            'Architected and developed the official Hope3 Services web platform using modern React and full-stack tooling.',
            'Partnered directly with founders to translate organizational goals into scalable web features and event workflows.',
            'Contributed to strategic planning meetings and technical roadmap discussions.',
            'Conducted on-site visits across project locations to gather stakeholder feedback and support community rollouts.',
        ],
    },
]

const education = [
    {
        degree: 'B.Sc. in Computer Science',
        institution: 'Tamil Nadu University',
        period: '2022 – 2025',
        status: 'Computer Science',
        highlights: [
            'Data Structures & Algorithms',
            'Database Management Systems',
            'Web Technologies',
            'Software Engineering',
        ],
    },
]

const principles = [
    {
        icon: HeartHandshake,
        title: 'Purpose-Driven Engineering',
        desc: 'Building software that solves tangible problems and improves accessibility for real communities.',
        color: 'icon-box-pink',
    },
    {
        icon: Users,
        title: 'Cross-Functional Collaboration',
        desc: 'Communicating clearly with both technical teammates and non-technical stakeholders.',
        color: 'icon-box-violet',
    },
    {
        icon: TrendingUp,
        title: 'Continuous Growth',
        desc: 'Adopting modern engineering standards, clean architecture, and new technologies thoughtfully.',
        color: 'icon-box-cyan',
    },
    {
        icon: Globe,
        title: 'Community Impact',
        desc: 'Applying web development skills to support education, outreach, and social-impact initiatives.',
        color: 'icon-box-violet',
    },
]

export default function About() {
    return (
        <div className="page-wrapper">
            {/* ===== HEADER ===== */}
            <Motion.div
                className="section-header"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                <p className="section-sub">
                    <UserCheck size={13} /> Background
                </p>
                <h1>
                    About <span className="gradient-text">Me</span>
                </h1>
                <div className="section-divider" />
                <p>
                    Full-stack software engineer focused on maintainable architecture, responsive interfaces, and technology with real-world impact.
                </p>
            </Motion.div>

            {/* ===== BIO + PROFILE INFO ===== */}
            <div className="grid-2" style={{ marginBottom: '4rem', alignItems: 'start' }}>
                <Motion.div
                    className="glass-card card-shine"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                >
                    <h2 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
                        Engineering Summary
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1rem', fontSize: '0.95rem' }}>
                        I am a Full-Stack Web Developer with a B.Sc. background in Computer Science and hands-on experience building production web applications. My work focuses on combining clean UI engineering with dependable backend services.
                    </p>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '0.95rem' }}>
                        At Hope3 Foundation, I have worked closely with founders and community teams to deliver web platforms, coordinate technical requirements, and iterate based on real user needs. I also explore applied AI workflows to streamline developer and user productivity.
                    </p>
                </Motion.div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {profileInfo.map((item, i) => {
                        const Icon = item.icon
                        return (
                            <Motion.div
                                key={item.label}
                                className="contact-item"
                                initial={{ opacity: 0, x: 18 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.07, duration: 0.35 }}
                                whileHover={{ x: 5, borderColor: 'rgba(56, 189, 248, 0.4)' }}
                            >
                                <div className={`icon-box ${item.color}`}>
                                    <Icon size={18} />
                                </div>
                                <div>
                                    <div className="mono-label" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '0.15rem', fontWeight: 600, letterSpacing: '0.07em' }}>
                                        {item.label.toUpperCase()}
                                    </div>
                                    <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.92rem' }}>
                                        {item.value}
                                    </div>
                                </div>
                            </Motion.div>
                        )
                    })}
                </div>
            </div>

            {/* ===== EXPERIENCE TIMELINE ===== */}
            <section style={{ marginBottom: '4rem' }}>
                <p className="section-sub"><Briefcase size={13} /> Experience</p>
                <h2 style={{ fontSize: '1.65rem', marginBottom: '0.4rem' }}>
                    Work Experience
                </h2>
                <div className="section-divider" />
                <div style={{ marginTop: '1.75rem' }}>
                    {journey.map((exp, i) => (
                        <Motion.div
                            key={i}
                            className="timeline-item"
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4 }}
                        >
                            <div className="timeline-dot" />
                            <div className="glass-card card-shine">
                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
                                    <div style={{ flex: 1 }}>
                                        <h3 style={{ fontSize: '1.12rem', marginBottom: '0.2rem' }}>{exp.role}</h3>
                                        <p style={{ color: 'var(--violet-light)', fontWeight: 600, fontSize: '0.92rem' }}>{exp.org}</p>
                                    </div>
                                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
                                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                                            <Calendar size={13} /> {exp.year}
                                        </span>
                                        {exp.current && <span className="badge-cyan">Current</span>}
                                    </div>
                                </div>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: 1.75, marginBottom: '1.1rem' }}>
                                    {exp.desc}
                                </p>
                                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', listStyle: 'none' }}>
                                    {exp.achievements.map((a, j) => (
                                        <li
                                            key={j}
                                            style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem', color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}
                                        >
                                            <CheckCircle size={15} style={{ color: 'var(--cyan)', marginTop: '3px', flexShrink: 0 }} />
                                            <span>{a}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Motion.div>
                    ))}
                </div>
            </section>

            {/* ===== EDUCATION ===== */}
            <section style={{ marginBottom: '4rem' }}>
                <p className="section-sub"><GraduationCap size={13} /> Education</p>
                <h2 style={{ fontSize: '1.65rem', marginBottom: '0.4rem' }}>
                    Academic Background
                </h2>
                <div className="section-divider" />
                <div style={{ marginTop: '1.75rem' }}>
                    {education.map((edu, i) => (
                        <Motion.div
                            key={i}
                            className="cyan-card card-shine"
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4 }}
                        >
                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem', alignItems: 'flex-start' }}>
                                <div style={{ flex: 1 }}>
                                    <h3 style={{ fontSize: '1.08rem', marginBottom: '0.25rem' }}>{edu.degree}</h3>
                                    <p style={{ color: 'var(--cyan-light)', fontWeight: 600, fontSize: '0.9rem' }}>{edu.institution}</p>
                                </div>
                                <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                                    <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                                        <Calendar size={13} /> {edu.period}
                                    </span>
                                    <span className="badge-violet">{edu.status}</span>
                                </div>
                            </div>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                {edu.highlights.map(h => (
                                    <span key={h} className="tech-tag">
                                        <Award size={12} style={{ color: 'var(--cyan)' }} />
                                        {h}
                                    </span>
                                ))}
                            </div>
                        </Motion.div>
                    ))}
                </div>
            </section>

            {/* ===== ENGINEERING PRINCIPLES ===== */}
            <section>
                <p className="section-sub"><TrendingUp size={13} /> Approach</p>
                <h2 style={{ fontSize: '1.65rem', marginBottom: '0.4rem' }}>
                    Working Principles
                </h2>
                <div className="section-divider" />
                <div className="grid-2" style={{ marginTop: '1.75rem' }}>
                    {principles.map((item, i) => {
                        const Icon = item.icon
                        return (
                            <Motion.div
                                key={item.title}
                                className="glass-card card-shine"
                                initial={{ opacity: 0, y: 18 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08, duration: 0.4 }}
                                whileHover={{ y: -5, borderColor: 'rgba(56, 189, 248, 0.42)', boxShadow: '0 16px 36px rgba(37, 99, 235, 0.2)' }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginBottom: '0.65rem' }}>
                                    <div className={`icon-box ${item.color}`} style={{ width: 38, height: 38 }}>
                                        <Icon size={18} />
                                    </div>
                                    <h3 style={{ fontSize: '1rem' }}>{item.title}</h3>
                                </div>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.7 }}>
                                    {item.desc}
                                </p>
                            </Motion.div>
                        )
                    })}
                </div>
            </section>
        </div>
    )
}
