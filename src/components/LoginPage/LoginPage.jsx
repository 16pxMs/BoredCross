/* ── src/components/LoginPage/LoginPage.jsx ──────────────────── */
import React, { useState, useEffect } from 'react'
import Logo from '../Logo/Logo'
import './login-page.css'

function LoginPage({ onNavigate }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitText, setSubmitText] = useState('Welcome back →')
    const [submitSuccess, setSubmitSuccess] = useState(false)
    const [shake, setShake] = useState(false)

    // Floating tiles configuration
    const tiles = [
        { letter: 'W', color: '#3A9B9D', size: 52, top: '12%', left: '8%', delay: '0s', duration: '7s' },
        { letter: 'O', color: '#F5C842', size: 44, top: '18%', left: '14%', delay: '1s', duration: '8s', textColor: '#252220' },
        { letter: 'R', color: '#E8849A', size: 48, top: '8%', right: '12%', delay: '2s', duration: '6s' },
        { letter: 'D', color: '#7BAF8A', size: 40, top: '22%', right: '8%', delay: '0.5s', duration: '9s' },
        { letter: 'S', color: '#9B8FD4', size: 44, bottom: '18%', left: '9%', delay: '1.5s', duration: '7.5s' },
        { letter: 'P', color: '#F07A56', size: 52, bottom: '12%', left: '16%', delay: '0.8s', duration: '8.5s' },
        { letter: 'L', color: '#E09B45', size: 40, bottom: '20%', right: '10%', delay: '2.2s', duration: '6.5s' },
        { letter: 'Y', color: '#5B9ED4', size: 48, bottom: '10%', right: '7%', delay: '1.2s', duration: '7.8s' }
    ]

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!email || !password) {
            setShake(true)
            setTimeout(() => setShake(false), 400)
            return
        }

        // Ripple Effect
        const btn = e.currentTarget.querySelector('.btn-login')
        if (btn) {
            const rect = btn.getBoundingClientRect()
            const ripple = document.createElement('span')
            ripple.className = 'ripple'
            ripple.style.left = `${e.clientX - rect.left}px`
            ripple.style.top = `${e.clientY - rect.top}px`
            btn.appendChild(ripple)
            setTimeout(() => ripple.remove(), 600)
        }

        setIsSubmitting(true)
        setSubmitText('Checking…')

        // Simulate API
        setTimeout(() => {
            setSubmitSuccess(true)
            setSubmitText('✓ Back in the game!')
        }, 1200)
    }

    return (
        <div className="login-container">
            {/* Background Blobs */}
            <div className="login-blob login-blob-1" />
            <div className="login-blob login-blob-2" />
            <div className="login-blob login-blob-3" />

            {/* Floating Tiles */}
            {tiles.map((tile, i) => (
                <div
                    key={i}
                    className="floating-tile"
                    style={{
                        background: tile.color,
                        width: tile.size,
                        height: tile.size,
                        top: tile.top,
                        bottom: tile.bottom,
                        left: tile.left,
                        right: tile.right,
                        color: tile.textColor || 'white',
                        fontSize: tile.size * 0.45,
                        animation: `fadeFloatIn 0.6s ease forwards ${i * 0.1}s, floatTile ${tile.duration} ease-in-out infinite ${tile.delay}`
                    }}
                >
                    {tile.letter}
                </div>
            ))}

            {/* Main Card */}
            <div className="login-card">

                {/* Logo Row */}
                <div className="logo-row fade-up" style={{ animationDelay: '0.1s' }}>
                    <div className="logo-tile" style={{ background: 'var(--coral)' }}>C</div>
                    <div className="logo-tile" style={{ background: 'var(--teal)' }}>X</div>
                    <span className="logo-wordmark">
                        <Logo size="medium" />
                    </span>
                </div>

                {/* Heading */}
                <div className="login-heading fade-up" style={{ animationDelay: '0.15s' }}>
                    <div className="heading-title">
                        Welcome <span style={{ color: 'var(--coral)', fontStyle: 'italic' }}>back.</span>
                    </div>
                    <div className="heading-subtext">Your tiles are waiting for you.</div>
                </div>

                {/* Form */}
                <form
                    className={`login-form ${shake ? 'shake' : ''}`}
                    onSubmit={handleSubmit}
                >
                    {/* Email */}
                    <div className="form-group fade-up" style={{ animationDelay: '0.2s' }}>
                        <label className="form-label">Email address</label>
                        <input
                            type="email"
                            className="login-input"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                        />
                    </div>

                    {/* Password */}
                    <div className="form-group fade-up" style={{ animationDelay: '0.25s' }}>
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            className="login-input"
                            placeholder="············"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            autoComplete="current-password"
                        />
                        <a href="#" className="forgot-link">Forgot password?</a>
                    </div>

                    {/* Submit Button */}
                    <div className="btn-glow-container fade-up" style={{ animationDelay: '0.3s' }}>
                        <button
                            type="submit"
                            className="btn-login"
                            disabled={isSubmitting || submitSuccess}
                            style={submitSuccess ? { background: 'var(--sage)' } : {}}
                        >
                            {submitText}
                        </button>
                    </div>
                </form>

                {/* Divider */}
                <div className="login-divider fade-up" style={{ animationDelay: '0.35s' }}>
                    <div className="divider-line" />
                    <span className="divider-text">no account yet?</span>
                    <div className="divider-line" />
                </div>

                {/* Sign Up Link */}
                <div className="signup-link-container fade-up" style={{ animationDelay: '0.4s' }}>
                    <a onClick={() => onNavigate('signup')} className="signup-link">Join the puzzle — it's free</a>
                </div>

            </div>

            {/* Last Puzzle Teaser */}
            <div className="last-puzzle-teaser fade-up" style={{ animationDelay: '0.45s' }}>
                <div className="teaser-tiles">
                    <div className="mini-tile" style={{ background: '#F07A56' }}>N</div>
                    <div className="mini-tile" style={{ background: '#3A9B9D' }}>A</div>
                    <div className="mini-tile" style={{ background: '#7BAF8A' }}>T</div>
                    <div className="mini-tile" style={{ background: '#E09B45' }}>U</div>
                </div>
                <div className="teaser-info">
                    <span className="teaser-label">Your Last Puzzle</span>
                    <span className="teaser-title">Nature & Science</span>
                </div>
                <div className="teaser-progress">
                    <span className="progress-percent">73%</span>
                    <span className="progress-label">complete</span>
                </div>
            </div>

            {/* Footer Tagline */}
            <div className="login-footer fade-up" style={{ animationDelay: '0.5s' }}>
                A little crossword. Built by many.
            </div>

        </div>
    )
}

export default LoginPage
