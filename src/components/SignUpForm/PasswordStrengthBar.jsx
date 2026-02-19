/* ── src/components/SignUpForm/PasswordStrengthBar.jsx ──────────────────── */
import React from 'react'

function PasswordStrengthBar({ score }) {
    const levels = ['weak', 'weak', 'medium', 'strong']
    const label = score === 0 ? '' : levels[score - 1]

    return (
        <div className="password-strength">
            {[1, 2, 3, 4].map(i => (
                <div
                    key={i}
                    className={`strength-bar ${i <= score ? `strength-bar--${label}` : ''}`}
                />
            ))}
        </div>
    )
}

export default PasswordStrengthBar
