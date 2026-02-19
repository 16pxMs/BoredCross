/* ── src/components/Input/Input.jsx ──────────────────── */
import React from 'react'
import './input.css'

function Input({ error, success, className = '', ...props }) {
    const classes = [
        'input',
        error ? 'input-error' : null,
        success ? 'input-success' : null,
        className
    ].filter(Boolean).join(' ')

    return <input className={classes} {...props} />
}

export default Input
