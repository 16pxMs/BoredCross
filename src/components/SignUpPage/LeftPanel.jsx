/* ── src/components/SignUpPage/LeftPanel.jsx ──────────────────── */
import React, { useState, useEffect } from 'react'
import Logo from '../Logo/Logo'
import './sign-up-page.css'

// Board Data
const BOARD_ROWS = 10
const BOARD_COLS = 9

// Helper to define cell types: 'B' (Black), 'E' (Empty), or letter string "L-colour"
const INITIAL_GRID = [
    ['B', 'W-teal', 'O-teal', 'R-teal', 'D-teal', 'B', 'G-sage', 'L-sage', 'O-sage'],
    ['A-coral', 'B', 'B', 'B', 'R-coral', 'B', 'B', 'B', 'W-lavender'],
    ['R-coral', 'I-amber', 'D-amber', 'E-amber', 'A-coral', 'B', 'B', 'B', 'A-lavender'],
    ['M-coral', 'B', 'B', 'B', 'M-coral', 'A-blush', 'Z-blush', 'E-blush', 'R-lavender'],
    ['B', 'N-sky', 'O-sky', 'U-sky', 'N-sky', 'B', 'B', 'M-amber', 'B'],
    ['G-sage', 'B', 'B', 'B', 'E-teal', 'B', 'B', 'CLAIMED', 'B'], // Row 5, Col 7 is CLAIMED
    ['R-sage', 'O-blush', 'A-blush', 'S-blush', 'T-blush', 'B', 'B', 'B', 'B'],
    ['I-sage', 'B', 'B', 'B', 'B', 'T-sky', 'I-sky', 'L-sky', 'E-sky'],
    ['D-sage', 'S-amber', 'O-amber', 'L-amber', 'V-amber', 'E-amber', 'B', 'B', 'B'],
    ['B', 'B', 'B', 'B', 'B', 'B', 'B', 'B', 'B'],
]

const CLUES = {
    '0-1': 1, '0-6': 2,
    '1-0': 3,
    '2-1': 4,
    '3-5': 5,
    '4-1': 6,
    '5-0': 7,
    '6-1': 8,
    '7-5': 9,
    '8-1': 10,
}

const PLAYER_COLOURS_MAP = {
    coral: '#F07A56',
    teal: '#3A9B9D',
    yellow: '#F5C842',
    sage: '#7BAF8A',
    lavender: '#9B8FD4',
    blush: '#E8849A',
    amber: '#E09B45',
    sky: '#5B9ED4',
}

function LeftPanel({ playerColour }) {
    const [grid, setGrid] = useState(INITIAL_GRID)

    // Simulation effect: Randomly fill empty cells briefly
    useEffect(() => {
        const interval = setInterval(() => {
            // Find all empty cells
            const emptyCells = []
            grid.forEach((row, r) => {
                row.forEach((cell, c) => {
                    if (cell === 'E') emptyCells.push({ r, c })
                })
            })

            if (emptyCells.length > 0) {
                const target = emptyCells[Math.floor(Math.random() * emptyCells.length)]
                const randomChar = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 26)]
                const randomColorName = Object.keys(PLAYER_COLOURS_MAP)[Math.floor(Math.random() * 8)]

                // Update grid to show temp filled cell
                setGrid(prev => {
                    const newGrid = [...prev.map(row => [...row])]
                    newGrid[target.r][target.c] = `${randomChar}-${randomColorName}`
                    return newGrid
                })

                // Revert back to empty after 6-10 seconds
                setTimeout(() => {
                    setGrid(prev => {
                        const newGrid = [...prev.map(row => [...row])]
                        // check if it's still containing that specific temp fill (in a real app we'd ID it)
                        if (newGrid[target.r][target.c].includes('-')) {
                            newGrid[target.r][target.c] = 'E'
                        }
                        return newGrid
                    })
                }, 6000 + Math.random() * 4000)
            }
        }, 2000)

        return () => clearInterval(interval)
    }, [grid])

    return (
        <div className="signup-left">
            {/* Background Blobs */}
            <div className="blob blob-1" />
            <div className="blob blob-2" />
            <div className="blob blob-3" />

            {/* Top Logo */}
            <div className="logo-row">
                <Logo size="large" variant="light" />
            </div>

            {/* Crossword Board */}
            <div className="board-container">
                <div className="cw-grid">
                    {grid.map((row, rIndex) => (
                        row.map((cellRaw, cIndex) => {
                            const clueNum = CLUES[`${rIndex}-${cIndex}`]
                            let cellClass = 'cw-cell'
                            let style = {}
                            let content = null
                            let isClaimed = cellRaw === 'CLAIMED'

                            if (cellRaw === 'B') {
                                cellClass += ' cw-cell--black'
                            } else if (cellRaw === 'E') {
                                cellClass += ' cw-cell--empty'
                            } else if (isClaimed) {
                                // The claimed slot
                                cellClass += ' cw-cell--empty' // Base look
                                style = {
                                    boxShadow: `0 0 0 0 ${playerColour}80`, // Use hex transparency for pulse
                                    animation: 'claimPulse 1.4s ease-in-out infinite',
                                    borderColor: playerColour
                                }
                                // Custom keyframe injection for dynamic color would be better, 
                                // but for now we rely on the CSS class animation or inline style.
                                // NOTE: The CSS keyframe 'claimPulse' uses a fixed color. 
                                // To support dynamic user color, we need to override the animation or use a specific technique.
                                // For this implementation, we will use the dynamic style for the border only,
                                // and accept the fixed pulsing color or use a CSS variable if we updated the CSS.
                                // Let's assume the user wants strict adherence to "box-shadow goes from 0 to 5px spread in the player's colour".
                                // We'll set a CSS variable locally.
                                style = {
                                    '--pulse-color': playerColour,
                                    animation: 'dynamicClaimPulse 1.4s ease-in-out infinite',
                                    borderColor: playerColour
                                }
                            } else {
                                // Filled: "L-colour"
                                const [letter, colorName] = cellRaw.split('-')
                                cellClass += ' cw-cell--filled'
                                style = { background: PLAYER_COLOURS_MAP[colorName] || '#555' }
                                // Fix for yellow text color
                                if (colorName === 'yellow') style.color = '#252220'
                                content = letter
                            }

                            return (
                                <div
                                    key={`${rIndex}-${cIndex}`}
                                    className={cellClass}
                                    style={style}
                                >
                                    {clueNum && <span className="cw-clue-num">{clueNum}</span>}
                                    {content}
                                    {isClaimed && (
                                        <style>{`
                       @keyframes dynamicClaimPulse {
                         0%, 100% { box-shadow: 0 0 0 0 ${playerColour}80; }
                         50% { box-shadow: 0 0 0 6px ${playerColour}00; }
                       }
                     `}</style>
                                    )}
                                </div>
                            )
                        })
                    ))}
                </div>
            </div>

            {/* Bottom Content */}
            <div className="headline-area">
                {/* Presence Row */}
                <div className="presence-row">
                    <div className="avatars-stack">
                        <div className="avatar-stack-item" style={{ background: '#F07A56' }}>M</div>
                        <div className="avatar-stack-item" style={{ background: '#3A9B9D' }}>K</div>
                        <div className="avatar-stack-item" style={{ background: '#F5C842' }}>A</div>
                        <div className="avatar-stack-item" style={{ background: '#9B8FD4' }}>J</div>
                    </div>
                    <div className="live-indicator">
                        <div className="live-dot" />
                        <span className="live-text">4 people building right now</span>
                    </div>
                </div>

                {/* Headline */}
                <h1 className="headline-text">
                    Your words<br />
                    <span className="text-italic text-coral" style={{ fontFamily: 'var(--font-display)' }}>live forever</span><br />
                    on the board.
                </h1>
                <p className="headline-subtext">
                    Join a puzzle, claim a slot, place your word — then leave. Come back whenever.
                </p>
            </div>
        </div>
    )
}

export default LeftPanel
