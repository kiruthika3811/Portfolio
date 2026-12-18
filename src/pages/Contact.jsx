import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
const Motion = motion
import {
    Mail, Phone, MapPin, Instagram, Linkedin,
    Send, CheckCircle2, MessageSquare, ArrowUpRight, Copy, Check
} from 'lucide-react'

const contactInfo = [
    {
        icon: Mail,
        label: 'Email',
        value: 'kiruthika33.work@gmail.com',
        href: 'mailto:kiruthika33.work@gmail.com',
        color: 'icon-box-violet',
        copyable: true,
    },
    {
        icon: Phone,
        label: 'Phone',
        value: '+91 63816 15020',
        href: 'tel:+916381615020',
        color: 'icon-box-cyan',
        copyable: false,
    },
    {
        icon: MapPin,
        label: 'Location',
        value: 'Tamil Nadu, India',
        href: null,
        color: 'icon-box-pink',
        copyable: false,
    },
]

const socials = [
    {
        icon: Linkedin,
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/mg-kiruthika-b89034379/',
        desc: 'Professional profile & experience',
        color: 'icon-box-cyan',
    },
    {
        icon: Instagram,
        label: 'Instagram',
        url: 'https://instagram.com/im._kirthi_',
        desc: 'Updates & community work',
        color: 'icon-box-pink',
    },
]

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
    const [submitted, setSubmitted] = useState(false)
    const [copied, setCopied] = useState(false)

    const handleChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

    const handleCopyEmail = async (email) => {
        try {
            await navigator.clipboard.writeText(email)
            setCopied(true)
            setTimeout(() => setCopied(false), 2500)
        } catch {
            // Fallback silently if clipboard permission is unavailable
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const subject = encodeURIComponent(form.subject || `Portfolio inquiry from ${form.name}`)
        const body = encodeURIComponent(
            `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
        )
        window.location.href = `mailto:kiruthika33.work@gmail.com?subject=${subject}&body=${body}`
        setSubmitted(true)
        setForm({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setSubmitted(false), 6000)
    }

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
                    <MessageSquare size={13} /> Contact
                </p>
                <h1>
                    Get in <span className="gradient-text">Touch</span>
                </h1>
                <div className="section-divider" />
                <p>
                    Open to software engineering roles, web development collaborations, and technical inquiries.
                </p>
            </Motion.div>

            {/* ===== CONTACT GRID ===== */}
            <div className="grid-2" style={{ alignItems: 'start' }}>
                {/* LEFT COLUMN */}
                <Motion.div
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                >
                    <div className="glass-card card-shine">
                        <h2 style={{ fontSize: '1.1rem', marginBottom: '1.15rem' }}>
                            Direct Channels
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                            {contactInfo.map((item) => {
                                const Icon = item.icon
                                return (
                                    <div key={item.label} className="contact-item" style={{ justifyContent: 'space-between' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', minWidth: 0 }}>
                                            <div className={`icon-box ${item.color}`}>
                                                <Icon size={17} />
                                            </div>
                                            <div style={{ minWidth: 0 }}>
                                                <div className="mono-label" style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '0.1rem', fontWeight: 600, letterSpacing: '0.07em' }}>
                                                    {item.label.toUpperCase()}
                                                </div>
                                                {item.href ? (
                                                    <a href={item.href} style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9rem', wordBreak: 'break-word' }}>
                                                        {item.value}
                                                    </a>
                                                ) : (
                                                    <div style={{ color: 'var(--text-primary)', fontWeight: 600, fontSize: '0.9rem' }}>{item.value}</div>
                                                )}
                                            </div>
                                        </div>
                                        {item.copyable && (
                                            <button
                                                type="button"
                                                onClick={() => handleCopyEmail(item.value)}
                                                aria-label="Copy email address"
                                                className="btn-outline"
                                                style={{ padding: '0.38rem 0.7rem', fontSize: '0.75rem', flexShrink: 0 }}
                                            >
                                                {copied ? <Check size={13} style={{ color: 'var(--cyan)' }} /> : <Copy size={13} />}
                                                {copied ? 'Copied' : 'Copy'}
                                            </button>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    <div className="glass-card card-shine">
                        <h2 style={{ fontSize: '1.1rem', marginBottom: '1.15rem' }}>
                            Professional Profiles
                        </h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                            {socials.map((item) => {
                                const Icon = item.icon
                                return (
                                    <a
                                        key={item.label}
                                        href={item.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="contact-item"
                                        style={{ padding: '0.9rem 1rem' }}
                                    >
                                        <div className={`icon-box ${item.color}`} style={{ width: 38, height: 38 }}>
                                            <Icon size={17} />
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem' }}>{item.label}</div>
                                            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.desc}</div>
                                        </div>
                                        <ArrowUpRight size={15} style={{ color: 'var(--text-muted)' }} />
                                    </a>
                                )
                            })}
                        </div>
                    </div>

                    <div className="cyan-card" style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
                        <span className="hero-badge-dot" style={{ flexShrink: 0 }} />
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.65 }}>
                            <strong style={{ color: 'var(--cyan-light)' }}>Currently available</strong> for full-time software engineering roles and select freelance projects. Typically responds within 24 hours.
                        </p>
                    </div>
                </Motion.div>

                {/* RIGHT COLUMN: FORM */}
                <Motion.div
                    className="glass-card card-shine"
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                >
                    <h2 style={{ fontSize: '1.1rem', marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Send size={16} style={{ color: 'var(--violet-light)' }} />
                        Send a Message
                    </h2>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginBottom: '1.4rem' }}>
                        Submitting prepares an email draft in your default mail client.
                    </p>

                    <AnimatePresence>
                        {submitted && (
                            <Motion.div
                                initial={{ opacity: 0, y: -8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '0.85rem 1rem',
                                    background: 'var(--teal-soft)',
                                    border: '1px solid var(--teal-border)',
                                    borderRadius: '0.75rem',
                                    marginBottom: '1.25rem',
                                }}
                            >
                                <CheckCircle2 size={18} style={{ color: 'var(--cyan-light)', flexShrink: 0 }} />
                                <p style={{ color: 'var(--cyan-light)', fontSize: '0.88rem', fontWeight: 500 }}>
                                    Your email draft has been opened. You can also copy my email address directly.
                                </p>
                            </Motion.div>
                        )}
                    </AnimatePresence>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
                        <div className="grid-2" style={{ gap: '1rem' }}>
                            <div>
                                <label className="form-label" htmlFor="name">Name</label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Your full name"
                                    required
                                    className="form-input"
                                />
                            </div>
                            <div>
                                <label className="form-label" htmlFor="email">Email</label>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="you@company.com"
                                    required
                                    className="form-input"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="form-label" htmlFor="subject">Subject</label>
                            <input
                                id="subject"
                                name="subject"
                                type="text"
                                value={form.subject}
                                onChange={handleChange}
                                placeholder="Engineering opportunity / Project inquiry"
                                required
                                className="form-input"
                            />
                        </div>

                        <div>
                            <label className="form-label" htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows={6}
                                value={form.message}
                                onChange={handleChange}
                                placeholder="Share details about the role, project scope, or timeline..."
                                required
                                className="form-input"
                                style={{ resize: 'vertical' }}
                            />
                        </div>

                        <Motion.button
                            type="submit"
                            className="btn-primary"
                            style={{ alignSelf: 'flex-start', marginTop: '0.25rem' }}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                        >
                            <Send size={15} />
                            Compose Message
                        </Motion.button>
                    </form>
                </Motion.div>
            </div>
        </div>
    )
}
