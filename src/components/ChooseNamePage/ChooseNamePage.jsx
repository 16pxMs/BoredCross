/* ── src/components/ChooseNamePage/ChooseNamePage.jsx ──────────────────── */
import React, { useState, useEffect, useRef } from 'react'
import './choose-name-page.css'

function ChooseNamePage({ onNavigate, setUserState }) {
    const [currentName, setCurrentName] = useState('')
    const [currentColour, setCurrentColour] = useState('#3A9B9D') // Default to Teal (First option)
    const [isAnimating, setIsAnimating] = useState(false)
    const [btnText, setBtnText] = useState("That's me →")
    const [btnState, setBtnState] = useState('idle') // idle | success

    const inputRef = useRef(null)
    const tilesRef = useRef([])

    const swatches = [
        { color: '#3A9B9D', name: 'Teal' },
        { color: '#F5C842', name: 'Saffron' }, // Dark text
        { color: '#7BAF8A', name: 'Sage' },
        { color: '#9B8FD4', name: 'Lavender' },
        { color: '#E8849A', name: 'Blush' },
        { color: '#E09B45', name: 'Amber' },
        { color: '#5B9ED4', name: 'Sky' },
        { color: '#EB4D4B', name: 'Crimson' },
        { color: '#686DE0', name: 'Indigo' },
        { color: '#10AC84', name: 'Jungle' },
        { color: '#2C3A47', name: 'Midnight' } // Adding one to keep count balanced if needed, dark
    ]

    useEffect(() => {
        // Auto-focus input
        setTimeout(() => {
            if (inputRef.current) inputRef.current.focus()
        }, 100)
    }, [])

    // Update CSS variable when colour changes
    useEffect(() => {
        document.documentElement.style.setProperty('--player-colour', currentColour)

        // Also update the input's focus ring color dynamically
        if (inputRef.current) {
            inputRef.current.style.setProperty('--focus-ring-color', currentColour)
            inputRef.current.style.setProperty('--focus-shadow', `${currentColour}33`) // 20% opacity
        }
    }, [currentColour])

    const handleColourSelect = (color) => {
        setCurrentColour(color)
        if (inputRef.current) inputRef.current.focus()
    }

    const handleInputChange = (e) => {
        const val = e.target.value
        // Regex: only allow a-z, A-Z, 0-9, underscore, hyphen, space
        const cleanVal = val.replace(/[^a-zA-Z0-9_\-\s]/g, '')

        if (cleanVal.length <= 12) {
            setCurrentName(cleanVal)
        }
    }

    const handleContinue = (e) => {
        // Create ripple
        const btn = e.currentTarget
        const rect = btn.getBoundingClientRect()
        const ripple = document.createElement('span')
        ripple.className = 'ripple-btn'
        ripple.style.left = `${e.clientX - rect.left}px`
        ripple.style.top = `${e.clientY - rect.top}px`
        btn.appendChild(ripple)
        setTimeout(() => ripple.remove(), 600)

        // Lock UI
        setIsAnimating(true)
        setBtnText("Setting you up…")

        // Wave Animation on Tiles
        const tiles = document.querySelectorAll('.letter-tile')
        tiles.forEach((tile, index) => {
            setTimeout(() => {
                tile.classList.add('wave')
                setTimeout(() => tile.classList.remove('wave'), 450)
            }, index * 80)
        })

        // Success State & Navigate
        setTimeout(() => {
            setBtnState('success')
            setBtnText(`✓ Got it, ${currentName.trim()}!`)

            // Save to App State
            const finalName = currentName.trim()
            if (setUserState) {
                setUserState({
                    name: finalName,
                    initial: finalName.charAt(0).toUpperCase(),
                    colour: currentColour,
                    dark: currentColour === '#F5C842' // Check if Saffron/dark text needed
                })
            }

            // Navigate after showing success message briefly
            setTimeout(() => {
                onNavigate('puzzle')
            }, 1000)

        }, 800)
    }

    // Determine button state
    const cleanLength = currentName.replace(/\s/g, '').length
    const isReady = cleanLength >= 2
    const remainingChars = 12 - currentName.length

    return (
        <div className="choose-name-container">
            {/* Background Blobs */}
            <div className="login-blob login-blob-1" style={{ top: '-10%', left: '-10%' }} />
            <div className="login-blob login-blob-2" style={{ bottom: '-10%', right: '-10%' }} />

            {/* Header */}
            <header className="choose-header">
                <div className="header-logo">
                    <span style={{ color: 'var(--charcoal)' }}>Cross</span>
                    <span style={{ color: 'var(--coral)' }}>let</span>
                </div>
            </header>

            {/* Main Content */}
            <main className="choose-main">

                {/* Top Label */}
                <div className="top-label">
                    <h1 className="label-heading">
                        What do they call <span style={{ color: 'var(--coral)', fontStyle: 'italic' }}>you?</span>
                    </h1>
                    <p className="label-subtext">This is your name on every board you touch.</p>
                </div>

                {/* Tile Stage */}
                <div className="tile-stage">
                    {currentName.length === 0 ? (
                        <div className="empty-state">
                            <div className="ghost-tiles">
                                {[...Array(5)].map((_, i) => (
                                    <div key={i} className="ghost-tile" style={{ animationDelay: `${i * 0.15}s` }} />
                                ))}
                            </div>
                            <span className="empty-hint">your name goes here</span>
                        </div>
                    ) : (
                        <div className="letter-tiles">
                            {currentName.split('').map((char, i) => (
                                <div
                                    key={i}
                                    className={`letter-tile pop-in ${currentColour === '#F5C842' ? 'dark-text' : ''}`}
                                >
                                    {char.toUpperCase()}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Bottom Dock */}
                <div className="bottom-dock">

                    {/* Colour Picker */}
                    <div className="colour-picker-row">
                        <span className="colour-label">Colour</span>
                        <div className="swatches">
                            {swatches.map((swatch) => (
                                <div
                                    key={swatch.color}
                                    className={`swatch ${currentColour === swatch.color ? 'selected' : ''} ${swatch.color === '#F5C842' ? 'dark-check' : ''}`}
                                    style={{ background: swatch.color }}
                                    onClick={() => handleColourSelect(swatch.color)}
                                    title={swatch.name}
                                >
                                    {currentColour === swatch.color && "✓"}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Input */}
                    <div className="input-container">
                        <input
                            ref={inputRef}
                            type="text"
                            className="name-input"
                            placeholder="GridGhost…"
                            value={currentName}
                            onChange={handleInputChange}
                            maxLength={12}
                            autoComplete="off"
                            autoCorrect="off"
                            spellCheck="false"
                            style={{
                                boxShadow: currentName.length > 0 && document.activeElement === inputRef.current
                                    ? `0 0 0 4px ${currentColour}26` // 26 = 15% hex 
                                    : 'none',
                                borderColor: document.activeElement === inputRef.current ? currentColour : 'var(--rule)'
                            }}
                        />
                        <span className={`char-count ${remainingChars <= 3 ? 'error' : remainingChars <= 6 ? 'warn' : ''}`}>
                            {remainingChars}
                        </span>
                    </div>

                    {/* Continue Button */}
                    <button
                        className="btn-continue"
                        disabled={!isReady || isAnimating}
                        onClick={handleContinue}
                        style={btnState === 'success' ? { background: 'var(--sage)' } : {}}
                    >
                        {btnText}
                    </button>

                </div>

            </main>
        </div>
    )
}

export default ChooseNamePage
