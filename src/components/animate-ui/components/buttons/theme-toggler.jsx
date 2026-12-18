/**
 * ThemeTogglerButton — animate-ui compatible
 * Matches the exact API from animate-ui.com/docs/components/buttons/theme-toggler
 *
 * Props:
 *   variant?          "default"|"accent"|"destructive"|"outline"|"secondary"|"ghost"|"link"  → default: "default"
 *   size?             "default"|"sm"|"lg"                                                    → default: "default"
 *   modes?            ('light'|'dark'|'system')[]                                            → default: ['light','dark']
 *   direction?        'btt'|'ttb'|'ltr'|'rtl'                                               → default: 'ltr'
 *   onImmediateChange? (theme) => void
 */

import { useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Monitor } from 'lucide-react'
import { useTheme } from '../../../../lib/theme'

/* ─── Icon map ─────────────────────────────────────────────────────── */
const ICONS = {
    light: Sun,
    dark: Moon,
    system: Monitor,
}

/* ─── Direction → enter/exit axis ──────────────────────────────────── */
function getAxisVariants(direction) {
    const distance = 22
    const axis = {
        ltr: { enter: { x: -distance, opacity: 0 }, exit: { x: distance, opacity: 0 } },
        rtl: { enter: { x: distance, opacity: 0 }, exit: { x: -distance, opacity: 0 } },
        ttb: { enter: { y: -distance, opacity: 0 }, exit: { y: distance, opacity: 0 } },
        btt: { enter: { y: distance, opacity: 0 }, exit: { y: -distance, opacity: 0 } },
    }
    return axis[direction] ?? axis.ltr
}

/* ─── Size map ──────────────────────────────────────────────────────── */
const SIZE_MAP = {
    sm: { btn: '30px', icon: 14, radius: '0.5rem', padding: '0' },
    default: { btn: '38px', icon: 17, radius: '0.65rem', padding: '0' },
    lg: { btn: '46px', icon: 21, radius: '0.75rem', padding: '0' },
}

/* ─── Variant → style ───────────────────────────────────────────────── */
function getVariantStyle(variant, resolvedTheme) {
    const isDark = resolvedTheme === 'dark'
    const styles = {
        default: {
            background: isDark ? 'rgba(79,70,229,0.15)' : 'rgba(79,70,229,0.12)',
            border: '1px solid rgba(79,70,229,0.3)',
            color: 'var(--violet-light)',
        },
        accent: {
            background: 'linear-gradient(135deg,#7c3aed,#06b6d4)',
            border: 'none',
            color: '#fff',
        },
        destructive: {
            background: 'rgba(239,68,68,0.15)',
            border: '1px solid rgba(239,68,68,0.3)',
            color: '#f87171',
        },
        outline: {
            background: 'transparent',
            border: '1px solid rgba(79,70,229,0.4)',
            color: 'var(--violet-light)',
        },
        secondary: {
            background: isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)',
            border: isDark ? '1px solid rgba(255,255,255,0.12)' : '1px solid rgba(0,0,0,0.1)',
            color: isDark ? 'var(--text-secondary)' : '#374151',
        },
        ghost: {
            background: 'transparent',
            border: '1px solid transparent',
            color: isDark ? 'var(--text-muted)' : '#6b7280',
        },
        link: {
            background: 'transparent',
            border: 'none',
            color: 'var(--violet-light)',
            textDecoration: 'underline',
        },
    }
    return styles[variant] ?? styles.default
}

/* ─── Component ─────────────────────────────────────────────────────── */
export function ThemeTogglerButton({
    variant = 'default',
    size = 'default',
    direction = 'ltr',
    modes = ['light', 'dark'],
    onImmediateChange,
    style,
    ...props
}) {
    const { theme, setTheme, resolvedTheme } = useTheme()

    // Find current index in modes array
    const currentIndex = modes.indexOf(theme)
    const safeIndex = currentIndex === -1 ? 0 : currentIndex

    const handleClick = useCallback(() => {
        const nextIndex = (safeIndex + 1) % modes.length
        const nextTheme = modes[nextIndex]
        setTheme(nextTheme)
        onImmediateChange?.(nextTheme)
    }, [safeIndex, modes, setTheme, onImmediateChange])

    const currentMode = modes[safeIndex]
    const Icon = ICONS[currentMode] ?? Sun
    const { btn, icon, radius, padding } = SIZE_MAP[size] ?? SIZE_MAP.default
    const variantStyle = getVariantStyle(variant, resolvedTheme)
    const { enter, exit } = getAxisVariants(direction)

    const label = `Switch to ${modes[(safeIndex + 1) % modes.length]} mode`

    return (
        <motion.button
            onClick={handleClick}
            aria-label={label}
            title={label}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.9 }}
            style={{
                width: btn,
                height: btn,
                borderRadius: radius,
                padding,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                overflow: 'hidden',
                position: 'relative',
                flexShrink: 0,
                transition: 'background 0.2s, border-color 0.2s',
                fontFamily: 'inherit',
                ...variantStyle,
                ...style,
            }}
            {...props}
        >
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={currentMode}
                    initial={{ ...enter, rotate: -15 }}
                    animate={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
                    exit={{ ...exit, rotate: 15 }}
                    transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', lineHeight: 0 }}
                >
                    <Icon size={icon} strokeWidth={2} />
                </motion.span>
            </AnimatePresence>
        </motion.button>
    )
}

export default ThemeTogglerButton
