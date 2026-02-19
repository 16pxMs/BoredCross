import React from 'react'
import './logo.css'

export default function Logo({ size = 'medium', variant = 'default', className = '' }) {
    // Sizes: small (20px), medium (24px), large (32px), huge (52px)
    // Variants: default (charcoal), light (white)
    return (
        <div className={`app-logo size-${size} variant-${variant} ${className}`}>
            <span className="logo-text-cross">Cross</span>
            <span className="logo-text-let">let</span>
        </div>
    )
}
