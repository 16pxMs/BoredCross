/* ── src/components/SignUpPage/RightPanel.jsx ──────────────────── */
import React, { useState } from 'react'
import '../Button/button.css'
import '../Input/input.css'
import '../Avatar/avatar.css'

import PasswordStrengthBar from '../SignUpForm/PasswordStrengthBar.jsx'
import './sign-up-page.css'

function RightPanel({ onNavigate }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const [submitState, setSubmitState] = useState('idle') // idle | loading | success

    // Calculate password strength score 0-4
    function getStrength(val) {
        let s = 0
        if (val.length > 5) s++
        if (val.length > 9) s++
        if (/[A-Z]/.test(val) && /[0-9]/.test(val)) s++
        if (/[^A-Za-z0-9]/.test(val)) s++
        return s
    }
    const strength = getStrength(password)



    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitState('loading')

        // Simulate API call
        setTimeout(() => {
            setSubmitState('success')

            // Navigate to step 3
            setTimeout(() => {
                onNavigate('choosename')
            }, 800)
        }, 1400)
    }

    // Ripple effect handler
    const handleRipple = (e) => {
        const btn = e.currentTarget
        const circle = document.createElement('span')
        const diameter = Math.max(btn.clientWidth, btn.clientHeight)
        const radius = diameter / 2

        const rect = btn.getBoundingClientRect()
        circle.style.width = circle.style.height = `${diameter}px`
        circle.style.left = `${e.clientX - rect.left - radius}px`
        circle.style.top = `${e.clientY - rect.top - radius}px`
        circle.classList.add('ripple')

        // Clean up old ripples
        const ripple = btn.getElementsByClassName('ripple')[0]
        if (ripple) ripple.remove()

        btn.appendChild(circle)
    }

    return (
        <div className="signup-right">
            <div className="signup-form-wrapper">

                {/* Header */}
                <h1 className="text-display text-coral" style={{ fontSize: '36px', marginBottom: '2em', width: '400px', textAlign: 'left' }}>
                    Create your account
                </h1>

                {/* Form */}
                <form onSubmit={handleSubmit}>

                    <div className="signup-fields-container">
                        {/* Email */}
                        <div className="field-group" style={{ animationDelay: '0.15s' }}>
                            <label className="text-label" style={{ color: '#3A3530', fontSize: '12px' }}>Email address</label>
                            <div className="input-wrapper">

                                <input
                                    type="email"
                                    className="input"
                                    placeholder="you@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    autoComplete="off"
                                />
                            </div>
                        </div>

                        {/* Password */}
                        <div className="field-group" style={{ animationDelay: '0.22s' }}>
                            <label className="text-label" style={{ color: '#3A3530', fontSize: '12px' }}>Password</label>
                            <div className="input-wrapper">

                                <input
                                    type="password"
                                    className="input"
                                    placeholder="Make it memorable"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    autoComplete="new-password"
                                />
                            </div>
                            <PasswordStrengthBar score={strength} />
                        </div>


                    </div>





                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="btn btn-join btn-full btn-lg"
                        onClick={handleRipple}
                        disabled={submitState !== 'idle'}
                        style={submitState === 'success' ? { background: '#5BAD8B', boxShadow: 'none', transform: 'none' } : {}}
                    >
                        {submitState === 'idle' && "✦ Join the puzzle"}
                        {submitState === 'loading' && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <div className="spinner" /> Creating your account…
                            </div>
                        )}
                        {submitState === 'success' && "✓ Welcome to the puzzle!"}
                    </button>

                    {/* Footer Links */}
                    <div className="footer-links">
                        <span style={{ fontSize: '13px', color: '#8C847C' }}>
                            Already have an account? <a onClick={() => onNavigate('login')} className="footer-link" style={{ cursor: 'pointer' }}>Log in</a>
                        </span>
                    </div>

                </form>
            </div>
        </div>
    )
}

export default RightPanel
