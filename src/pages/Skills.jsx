import { motion } from 'framer-motion'
const Motion = motion
import { Code2, Server, Database, Terminal, Layers, Users, CheckCircle2 } from 'lucide-react'

const skillDomains = [
    {
        id: 'frontend',
        title: 'Frontend Engineering',
        icon: Code2,
        iconClass: 'icon-box-violet',
        tier: 'Core Stack',
        badgeClass: 'badge-violet',
        summary: 'Building responsive, accessible, component-driven web interfaces with clean state management and modern styling.',
        skills: [
            { name: 'React', level: 'Primary' },
            { name: 'JavaScript (ES6+)', level: 'Primary' },
            { name: 'HTML5 & Semantic Markup', level: 'Primary' },
            { name: 'CSS3 & Tailwind CSS', level: 'Primary' },
            { name: 'Bootstrap', level: 'Proficient' },
        ],
    },
    {
        id: 'backend',
        title: 'Backend & Databases',
        icon: Server,
        iconClass: 'icon-box-cyan',
        tier: 'Proficient',
        badgeClass: 'badge-cyan',
        summary: 'Designing RESTful endpoints, server-side business logic, and structured data models across SQL and NoSQL stores.',
        skills: [
            { name: 'Node.js', level: 'Proficient' },
            { name: 'Express.js', level: 'Proficient' },
            { name: 'REST API Design', level: 'Proficient' },
            { name: 'MySQL', level: 'Proficient' },
            { name: 'MongoDB', level: 'Proficient' },
        ],
    },
    {
        id: 'languages',
        title: 'Programming Languages',
        icon: Terminal,
        iconClass: 'icon-box-pink',
        tier: 'Multi-Paradigm',
        badgeClass: 'badge-pink',
        summary: 'Strong computer science foundation across procedural, object-oriented, and modern web programming languages.',
        skills: [
            { name: 'JavaScript', level: 'Primary' },
            { name: 'C', level: 'Proficient' },
            { name: 'C++', level: 'Proficient' },
            { name: 'Java', level: 'Familiar' },
            { name: 'Python', level: 'Familiar' },
        ],
    },
    {
        id: 'cs',
        title: 'CS Fundamentals & Architecture',
        icon: Database,
        iconClass: 'icon-box-violet',
        tier: 'Foundations',
        badgeClass: 'badge-violet',
        summary: 'Applying algorithmic thinking, relational modeling, and object-oriented design to write maintainable software.',
        skills: [
            { name: 'Data Structures', level: 'Core' },
            { name: 'Algorithms', level: 'Core' },
            { name: 'Object-Oriented Programming', level: 'Core' },
            { name: 'Relational Database Design', level: 'Core' },
            { name: 'System Design Fundamentals', level: 'Foundational' },
        ],
    },
]

const toolchain = [
    { group: 'Build & Tooling', items: ['Vite', 'npm / yarn', 'Chrome DevTools', 'ESLint'] },
    { group: 'Version Control & APIs', items: ['Git & GitHub', 'Postman', 'Linux CLI'] },
    { group: 'Design & Deployment', items: ['Figma', 'Vercel', 'Netlify', 'VS Code'] },
]

const strengths = [
    {
        title: 'Structured Problem Solving',
        desc: 'Breaking down ambiguous requirements into clear milestones, edge cases, and testable modules.',
    },
    {
        title: 'Stakeholder Communication',
        desc: 'Translating technical trade-offs clearly for founders, volunteers, and non-technical partners.',
    },
    {
        title: 'Team Collaboration',
        desc: 'Coordinating across remote and on-site environments with consistent documentation and code hygiene.',
    },
    {
        title: 'Fast Adaptation',
        desc: 'Picking up unfamiliar APIs, libraries, and product domains rapidly to deliver under real deadlines.',
    },
]

const levelBadgeStyle = {
    Primary: 'badge-violet',
    Core: 'badge-violet',
    Proficient: 'badge-cyan',
    Familiar: 'badge-pink',
    Foundational: 'badge-pink',
}

export default function Skills() {
    return (
        <div className="page-wrapper">
            {/* ===== HEADER ===== */}
            <Motion.div
                className="section-header"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
            >
                <p className="section-sub"><Layers size={13} /> Technical Capabilities</p>
                <h1>
                    Skills & <span className="gradient-text">Stack</span>
                </h1>
                <div className="section-divider" />
                <p>
                    Technologies, engineering foundations, and developer tooling I use to build and ship web applications.
                </p>
            </Motion.div>

            {/* ===== SKILL DOMAINS ===== */}
            <section style={{ marginBottom: '4rem' }}>
                <div className="grid-2">
                    {skillDomains.map((domain, i) => {
                        const Icon = domain.icon
                        return (
                            <Motion.div
                                key={domain.id}
                                className="glass-card card-shine"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.09, duration: 0.4 }}
                                whileHover={{ y: -5, borderColor: 'rgba(56, 189, 248, 0.42)', boxShadow: '0 16px 36px rgba(37, 99, 235, 0.2)' }}
                                style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                                        <div className={`icon-box ${domain.iconClass}`}>
                                            <Icon size={20} />
                                        </div>
                                        <h2 style={{ fontSize: '1.08rem' }}>{domain.title}</h2>
                                    </div>
                                    <span className={domain.badgeClass}>{domain.tier}</span>
                                </div>

                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.65 }}>
                                    {domain.summary}
                                </p>

                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem', marginTop: 'auto' }}>
                                    {domain.skills.map(({ name, level }) => (
                                        <div
                                            key={name}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'space-between',
                                                padding: '0.55rem 0.75rem',
                                                background: 'var(--bg-subtle)',
                                                border: '1px solid var(--border)',
                                                borderRadius: '0.55rem',
                                            }}
                                        >
                                            <span style={{ fontSize: '0.86rem', fontWeight: 500, color: 'var(--text-primary)' }}>
                                                {name}
                                            </span>
                                            <span className={levelBadgeStyle[level] || 'badge-violet'} style={{ fontSize: '0.7rem', padding: '0.18rem 0.6rem' }}>
                                                {level}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </Motion.div>
                        )
                    })}
                </div>
            </section>

            {/* ===== TOOLCHAIN ===== */}
            <section style={{ marginBottom: '4rem' }}>
                <p className="section-sub"><Code2 size={13} /> Developer Environment</p>
                <h2 style={{ fontSize: '1.6rem', marginBottom: '0.4rem' }}>
                    Tools & Workflow
                </h2>
                <div className="section-divider" />
                <div className="grid-3" style={{ marginTop: '1.75rem' }}>
                    {toolchain.map(({ group, items }, i) => (
                        <Motion.div
                            key={group}
                            className="glass-card"
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08, duration: 0.35 }}
                        >
                            <h3 style={{ fontSize: '0.96rem', marginBottom: '0.9rem', color: 'var(--text-primary)' }}>
                                {group}
                            </h3>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                                {items.map((item) => (
                                    <Motion.span key={item} className="tech-tag" whileHover={{ y: -2, scale: 1.05 }}>{item}</Motion.span>
                                ))}
                            </div>
                        </Motion.div>
                    ))}
                </div>
            </section>

            {/* ===== COLLABORATION STRENGTHS ===== */}
            <section>
                <p className="section-sub"><Users size={13} /> Engineering Practice</p>
                <h2 style={{ fontSize: '1.6rem', marginBottom: '0.4rem' }}>
                    Collaboration & Delivery
                </h2>
                <div className="section-divider" />
                <div className="grid-2" style={{ marginTop: '1.75rem' }}>
                    {strengths.map(({ title, desc }, i) => (
                        <Motion.div
                            key={title}
                            className="glass-card"
                            initial={{ opacity: 0, y: 16 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.07, duration: 0.35 }}
                            whileHover={{ y: -4, borderColor: 'rgba(56, 189, 248, 0.4)' }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                                <CheckCircle2 size={17} style={{ color: 'var(--cyan)' }} />
                                <h3 style={{ fontSize: '1rem' }}>{title}</h3>
                            </div>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.7 }}>
                                {desc}
                            </p>
                        </Motion.div>
                    ))}
                </div>
            </section>
        </div>
    )
}
