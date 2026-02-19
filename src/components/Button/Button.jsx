/* ── src/components/Button/Button.jsx ──────────────────── */
import React from 'react'
import './button.css'

function Button({ children, variant = 'primary', size, full, className = '', ...props }) {
    const classes = [
        'btn',
        `btn-${variant}`,
        size ? `btn-${size}` : null,
        full ? 'btn-full' : null,
        className
    ].filter(Boolean).join(' ')

    return <button className={classes} {...props}>{children}</button>
}

export default Button
