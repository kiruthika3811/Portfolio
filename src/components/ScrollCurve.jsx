import { useEffect, useState } from 'react'

export default function ScrollCurve() {
    const [curveValue, setCurveValue] = useState(350)
    const defaultCurveValue = 350
    const curveRate = 3

    useEffect(() => {
        const handleScroll = () => {
            const scrollPos = window.scrollY
            if (scrollPos >= 0 && scrollPos < defaultCurveValue * curveRate) {
                const newValue = defaultCurveValue - (scrollPos / curveRate)
                setCurveValue(newValue)
            }
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100vw', // Extra height to allow scroll
            maxHeight: '800px',
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: -1
        }}>
            <svg
                viewBox="0 0 800 400"
                preserveAspectRatio="none"
                style={{
                    width: '100%',
                    height: '100%',
                    display: 'block'
                }}
            >
                {/* Secondary subtle layer */}
                <path
                    fill="var(--violet)"
                    style={{ opacity: 0.05 }}
                    d={`M 800 320 Q 400 ${curveValue + 20} 0 320 L 0 0 L 800 0 L 800 320 Z`}
                />
                {/* Main Curve Layer */}
                <path
                    fill="url(#curve-grad)"
                    d={`M 800 300 Q 400 ${curveValue} 0 300 L 0 0 L 800 0 L 800 300 Z`}
                    style={{
                        filter: 'drop-shadow(0px 4px 20px rgba(79,70,229, 0.1))',
                    }}
                />
                <defs>
                    <linearGradient id="curve-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="var(--bg-secondary)" />
                        <stop offset="100%" stopColor="var(--bg-card)" />
                    </linearGradient>
                </defs>
            </svg>

            {/* Glossy overlay effect at the bottom curve */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(to bottom, transparent 80%, var(--bg-primary) 100%)',
                pointerEvents: 'none'
            }} />
        </div>
    )
}

