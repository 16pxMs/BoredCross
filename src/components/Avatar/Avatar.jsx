/* ── src/components/Avatar/Avatar.jsx ──────────────────── */
import React from 'react'
import './avatar.css'

function Avatar({ name, colour, size = 'md' }) {
    const initial = name?.trim().charAt(0).toUpperCase() || '?'

    return (
        <div
            className={`avatar avatar-${size}`}
            style={{ background: colour }}
            aria-label={name}
        >
            {initial}
        </div>
    )
}

export default Avatar
