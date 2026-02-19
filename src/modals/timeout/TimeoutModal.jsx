
import React, { useState, useEffect, useRef } from 'react'
import Logo from '../../components/Logo/Logo'
import './TimeoutModal.css'

const CHEEKY = [
    "Even the puzzle felt a little bad for you. Almost.",
    "The candle didn't burn out — it gave up waiting.",
    "Your tiles are having a team meeting without you.",
    "K already finished your word. Just saying.",
    "The crossword will still be here. Probably.",
    "This is fine. You're fine. Everything is fine. 🔥",
    "Maybe next time don't stare at 6 Across for four minutes.",
    "Rest. Reflect. Pretend this was intentional.",
]

const DEFAULT_FEED = [
    { player: { initial: 'K', name: 'KingKross', colour: '#3A9B9D' }, word: 'PLANET', clue: '6 across', timeAgo: 'just now' },
    { player: { initial: 'J', name: 'JoltJumper', colour: '#9B8FD4' }, word: 'MAZER', clue: '5 down', timeAgo: '1m ago' },
    { player: { initial: 'R', name: 'RiddleRex', colour: '#7BAF8A' }, word: 'ROAST', clue: '8 across', timeAgo: '2m ago' },
]

const CONFETTI_COLORS = ['#F07A56', '#3A9B9D', '#F5C842', '#7BAF8A', '#9B8FD4', '#E8849A', '#E09B45', '#5B9ED4', '#ffffff']

export default function TimeoutModal({ onRejoin, teammates, recentPlacements }) {
    const LOCKOUT_SECS = 1320 // 22 minutes
    const [secondsLeft, setSecondsLeft] = useState(LOCKOUT_SECS)
    const [isExiting, setIsExiting] = useState(false)
    const [cheekyIndex, setCheekyIndex] = useState(0)
    const [unlocked, setUnlocked] = useState(false)
    const canvasRef = useRef(null)

    // Main Timer
    useEffect(() => {
        const interval = setInterval(() => {
            setSecondsLeft(prev => {
                const next = prev - 1
                if (next <= 0) {
                    clearInterval(interval)
                    handleUnlock()
                    return 0
                }
                return next
            })
        }, 1000)
        return () => clearInterval(interval)
    }, [])

    // Cheeky Message Rotator
    useEffect(() => {
        const interval = setInterval(() => {
            setCheekyIndex(prev => (prev + 1) % CHEEKY.length)
        }, 6000)
        return () => clearInterval(interval)
    }, [])

    const handleUnlock = () => {
        setUnlocked(true)
        fireConfetti()
    }

    const formatTime = (secs) => {
        const m = Math.floor(secs / 60)
        const s = secs % 60
        return `${m}:${s.toString().padStart(2, '0')}`
    }

    const handleRejoin = (e) => {
        // Ripple effect
        const btn = e.currentTarget
        const rect = btn.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top
        const ripple = document.createElement('span')
        ripple.className = 'ripple'
        ripple.style.left = `${x}px`
        ripple.style.top = `${y}px`
        btn.appendChild(ripple)
        setTimeout(() => ripple.remove(), 600)

        // Exit Animation
        setIsExiting(true)
        setTimeout(() => {
            onRejoin()
        }, 500)
    }

    // Confetti Logic
    const fireConfetti = () => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        canvas.width = window.innerWidth
        canvas.height = window.innerHeight

        const particles = Array.from({ length: 110 }).map(() => ({
            x: Math.random() * canvas.width,
            y: -20 - Math.random() * 80,
            vx: (Math.random() - 0.5) * 3.5,
            vy: 2.5 + Math.random() * 3,
            w: 6 + Math.random() * 8,
            h: 3 + Math.random() * 5,
            color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
            rot: Math.random() * 360,
            rotV: (Math.random() - 0.5) * 8,
            opacity: 1
        }))

        let frame = 0
        const loop = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            let active = false
            particles.forEach(p => {
                p.x += p.vx
                p.y += p.vy
                p.vy += 0.06 // gravity
                p.rot += p.rotV

                if (p.y > canvas.height * 0.6) p.opacity -= 0.012

                if (p.opacity > 0) {
                    active = true
                    ctx.save()
                    ctx.translate(p.x, p.y)
                    ctx.rotate((p.rot * Math.PI) / 180)
                    ctx.fillStyle = p.color
                    ctx.globalAlpha = p.opacity
                    ctx.beginPath()
                    ctx.ellipse(0, 0, p.w / 2, p.h / 2, 0, 0, Math.PI * 2)
                    ctx.fill()
                    ctx.restore()
                }
            })
            frame++
            if (active && frame < 300) requestAnimationFrame(loop)
        }
        loop()
    }

    // Dynamic Hints
    const total = LOCKOUT_SECS
    let hint = "Sit back. Make a drink. or go back to what you where doing. You earned it."
    if (unlocked) hint = "Your slot is open. Go get those tiles. 🎉"
    else if (secondsLeft / total < 0.33) hint = "Almost time. Get those fingers ready."
    else if (secondsLeft / total < 0.66) hint = "Getting closer… the puzzle misses you."

    const feedData = recentPlacements || DEFAULT_FEED

    return (
        <div className={`timeout-overlay ${isExiting ? 'exiting' : ''}`}>
            {unlocked && <canvas id="confetti-canvas" ref={canvasRef} />}

            {/* Background Atmosphere */}
            <div className="board-bg" />
            <div className="bg-grid" />

            <div className="timeout-modal">
                <div className="modal-body">
                    {/* App Logo */}
                    <div className="modal-logo">
                        <Logo size="medium" />
                    </div>

                    {/* Candle Illustrator (Snuffed) */}
                    <div className="snuffed-candle">
                        <svg width="52" height="80" viewBox="0 0 52 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                            {/* Smoke */}
                            <path className="smoke-path" d="M26 22C26 22 28 15 32 12C36 9 34 2 28 -2" stroke="#B0A89E" strokeWidth="2" strokeLinecap="round" opacity="0.6" fill="none" />

                            {/* Candle Body */}
                            <rect x="10" y="25" width="32" height="50" rx="4" fill="#F9EDD5" />
                            <path d="M10 29C10 29 14 36 21 34C28 32 36 36 42 29" stroke="#E8E0D5" strokeWidth="1.5" strokeLinecap="round" />

                            {/* Wick */}
                            <path d="M26 25L26 20" stroke="#3A3530" strokeWidth="3" strokeLinecap="round" />
                            <circle cx="26" cy="20" r="1.5" fill="#504a45" />

                            {/* Holder/Base */}
                            <rect x="6" y="72" width="40" height="8" rx="2" fill="#8C847C" />
                            <rect x="14" y="70" width="24" height="4" fill="#C4BAB0" />
                        </svg>
                    </div>

                    <div className="modal-tag">SESSION COMPLETE</div>
                    <h2 className="modal-heading">Your candle <em>burned out.</em></h2>

                    <div className="cheeky-msg-container">
                        <key className="cheeky-msg" key={cheekyIndex}>
                            "{CHEEKY[cheekyIndex]}"
                        </key>
                    </div>

                    <div className="activity-feed">
                        <span className="feed-label">WHILE YOU WERE BURNING…</span>
                        <div className="feed-list">
                            {feedData.map((item, i) => (
                                <div className="feed-item" key={i} style={{ animationDelay: `${0.1 * (i + 1)}s` }}>
                                    <div className="feed-avatar" style={{ background: item.player.colour, color: item.player.dark ? '#252220' : 'white' }}>
                                        {item.player.initial}
                                    </div>
                                    <div className="feed-text">
                                        <strong>{item.player.name}</strong> placed <span className="feed-word">{item.word}</span> on {item.clue}
                                    </div>
                                    <div className="feed-time">{item.timeAgo}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="countdown-area">
                        <div className={`countdown-time ${unlocked ? 'done' : secondsLeft <= 198 ? 'warn' : ''}`}>
                            {formatTime(secondsLeft)}
                        </div>
                        <div className="countdown-label">
                            {unlocked ? "ready!" : "next slot in"}
                        </div>
                        <div className="countdown-hint">{hint}</div>
                    </div>

                    <button
                        className={`btn-rejoin ${unlocked ? 'unlocked' : ''}`}
                        disabled={!unlocked}
                        onClick={unlocked ? handleRejoin : undefined}
                    >
                        {unlocked ? "Rejoin the puzzle" : "Come back later"}
                    </button>

                    {!unlocked && (
                        <div className="locked-hint">
                            Your next session opens in 22 minutes — go touch some grass 🌿
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
