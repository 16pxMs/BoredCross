/* ── src/components/PuzzlePage/PuzzlePage.jsx ──────────────────── */
import React, { useState, useEffect, useRef } from 'react'
import { TimeoutModal } from '../../modals/timeout'
import Logo from '../Logo/Logo'
import './puzzle-page.css'

// --- MOCK DATA ---
// --- MOCK DATA ---
const MOCK_PLAYERS = {
    S: { initial: 'S', name: 'SkyChaser', colour: '#5B9ED4' },
    M: { initial: 'M', name: 'MindBender', colour: '#EB4D4B' },
    K: { initial: 'K', name: 'KingKross', colour: '#3A9B9D' },
    A: { initial: 'A', name: 'AstroAlex', colour: '#F5C842', dark: true },
    J: { initial: 'J', name: 'JoltJumper', colour: '#9B8FD4' },
    R: { initial: 'R', name: 'RiddleRex', colour: '#7BAF8A' }
}

const INITIAL_GRID_ROWS = 9
const INITIAL_GRID_COLS = 9

// 0-indexed grid: null = black, ' ' = empty, char = filled
const MOCK_GRID_SETUP = [
    // ... (Grid remains same, just ensuring references below use 'players' not 'PLAYERS')
    // Note: MOCK_GRID_SETUP references 'owner' strings like 'K', 'M'. We resolved these via PLAYERS[...] lookup.
    // We will keep 'owner' strings as keys.
    // Row 0
    [null, { val: 'W', owner: 'K' }, { val: 'O', owner: 'K' }, { val: 'R', owner: 'K' }, { val: 'D', owner: 'K' }, null, { val: 'G', owner: 'R' }, { val: 'L', owner: 'R' }, { val: 'O', owner: 'R' }],
    // Row 1
    [{ val: 'A', owner: 'M' }, null, null, null, { val: 'R', owner: 'M' }, null, null, null, { val: 'W', owner: 'J' }],
    // Row 2
    [{ val: 'R', owner: 'M' }, { val: 'I', owner: 'A' }, { val: 'D', owner: 'A' }, { val: 'E', owner: 'A' }, { val: 'A', owner: 'M' }, null, null, null, { val: 'A', owner: 'J' }],
    // Row 3
    [{ val: 'M', owner: 'M' }, null, null, null, { val: 'M', owner: 'M' }, { val: 'A', owner: 'K' }, { val: 'Z', owner: 'K' }, { val: 'E', owner: 'K' }, { val: 'R', owner: 'J' }],
    // Row 4 (Clue 6 Across - Active User)
    [null, { val: '' }, { val: '' }, { val: '' }, { val: '' }, { val: '' }, { val: '' }, null, null],
    // Row 5
    [{ val: 'G', owner: 'R' }, null, null, null, { val: 'E', owner: 'K' }, null, null, null, null],
    // Row 6
    [{ val: 'R', owner: 'R' }, { val: 'O', owner: 'K' }, { val: 'A', owner: 'K' }, { val: 'S', owner: 'K' }, { val: 'T', owner: 'K' }, null, null, null, null],
    // Row 7
    [{ val: 'I', owner: 'R' }, null, null, null, null, { val: 'T', owner: 'S' }, { val: 'I', owner: 'S' }, { val: 'L', owner: 'S' }, null],
    // Row 8
    [{ val: 'E', owner: 'R' }, { val: 'D', owner: 'R' }, { val: 'S', owner: 'A' }, { val: 'O', owner: 'A' }, { val: 'L', owner: 'A' }, { val: 'V', owner: 'A' }, { val: 'E', owner: 'A' }, null, null]
]

// ... (Clues remain same)
const CLUES_ACROSS = [
    { num: 1, text: "A sequence of letters forming a meaningful unit", cells: [[0, 1], [0, 2], [0, 3], [0, 4]], done: true, filler: 'K', secsLeft: 412 },
    { num: 2, text: "Luminosity; to radiate light outward", cells: [[0, 6], [0, 7], [0, 8]], done: true, filler: 'M', secsLeft: 22 },
    { num: 5, text: "A perplexing problem or situation", cells: [[3, 5], [3, 6], [3, 7], [3, 8]], done: false },
    { num: 6, text: "A celestial body that orbits a star", cells: [[4, 1], [4, 2], [4, 3], [4, 4], [4, 5], [4, 6]], done: false },
    { num: 8, text: "To cook meat slowly over dry heat", cells: [[6, 1], [6, 2], [6, 3], [6, 4], [6, 5]], done: false },
    { num: 10, text: "To break down into simpler components", cells: [[8, 2], [8, 3], [8, 4], [8, 5], [8, 6]], done: false }
]
// ... (Down clues remain same)
const CLUES_DOWN = [
    { num: 3, text: "The quality of being bold or daring", cells: [[1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [8, 0]], done: false },
    { num: 4, text: "A thought or suggestion", cells: [[2, 1], [2, 2], [2, 3], [2, 4]], done: true, filler: 'A', secsLeft: 198 },
    { num: 7, text: "A system of organized beliefs", cells: [[5, 0], [6, 0], [7, 0], [8, 0]], done: false },
    { num: 9, text: "Ceramic material used in flooring", cells: [[7, 5], [7, 6], [7, 7]], done: false }
]

function speedTier(secsLeft) {
    if (secsLeft <= 30) return { emoji: '⚡', label: 'cut it dangerously close' }
    if (secsLeft <= 90) return { emoji: '🔥', label: 'blazing fast' }
    if (secsLeft <= 180) return { emoji: '🧠', label: 'cool and calculated' }
    if (secsLeft <= 270) return { emoji: '🎯', label: 'unhurried, precise' }
    if (secsLeft <= 360) return { emoji: '🐢', label: 'no rush whatsoever' }
    return { emoji: '😴', label: 'basically forgot the timer' }
}

function PuzzlePage({ userState }) {
    // Derived state for players
    const [players, setPlayers] = useState(MOCK_PLAYERS)

    useEffect(() => {
        if (userState) {
            setPlayers(prev => ({
                ...prev,
                S: {
                    initial: userState.initial,
                    name: userState.name,
                    colour: userState.colour,
                    dark: userState.dark
                }
            }))
        }
    }, [userState])

    const [grid, setGrid] = useState(MOCK_GRID_SETUP)
    const [activeTab, setActiveTab] = useState('across')
    const [activeClue, setActiveClue] = useState(CLUES_ACROSS[3]) // Start with clue 6 (Middle)
    const [secondsLeft, setSecondsLeft] = useState(300)
    const [sessionExpired, setSessionExpired] = useState(false)
    const [wordInput, setWordInput] = useState('')
    const [placeSuccess, setPlaceSuccess] = useState(false)
    const [progress, setProgress] = useState(34)

    // Timer
    useEffect(() => {
        if (sessionExpired) return // Stop timer if session expired

        // Timer PAUSED by user request
        /*
        const interval = setInterval(() => {
            setSecondsLeft(prev => {
                if (prev <= 1) {
                    setSessionExpired(true)
                    return 0
                }
                return prev - 1
            })
        }, 1000)
        return () => clearInterval(interval)
        */
    }, [sessionExpired])

    // Format timer
    const formatTime = (s) => {
        const m = Math.floor(s / 60)
        const ss = s % 60
        return `${m}:${ss < 10 ? '0' : ''}${ss}`
    }

    // Candle width calcs
    const TOTAL_SECONDS = 300
    const burnedPercent = ((TOTAL_SECONDS - secondsLeft) / TOTAL_SECONDS) * 100
    const remainingPercent = (secondsLeft / TOTAL_SECONDS) * 100

    // Toast Logic
    const showToast = (clue) => {
        if (!clue.done) return

        const filler = players[clue.filler]
        if (!filler) return

        const tier = speedTier(clue.secsLeft)
        const existing = document.querySelector('.filler-toast')
        if (existing) {
            existing.style.animation = 'toastOut 0.4s forwards'
            setTimeout(() => existing.remove(), 400)
        }

        const az = document.querySelector('.action-zone').getBoundingClientRect()
        const toast = document.createElement('div')
        toast.className = 'filler-toast'
        toast.style.left = `${az.left + 28}px`
        toast.style.bottom = `${window.innerHeight - az.top + 10}px`
        toast.style.border = `1.5px solid ${filler.colour}55`

        toast.innerHTML = `
            <div class="toast-avatar" style="background:${filler.colour}; color:${filler.dark ? '#252220' : 'white'}">${filler.initial}</div>
            <div class="toast-content">
                <div class="toast-head">${filler.name} ${tier.emoji}</div>
                <div class="toast-body">placed this · <strong style="color:${filler.colour}">${tier.label}</strong> · ${formatTime(clue.secsLeft)} left</div>
            </div>
            <div class="toast-dismiss">✕</div>
        `

        toast.onclick = () => {
            toast.style.animation = 'toastOut 0.4s forwards'
            setTimeout(() => toast.remove(), 400)
        }

        document.body.appendChild(toast)
        setTimeout(() => {
            if (document.body.contains(toast)) {
                toast.style.animation = 'toastOut 0.4s forwards'
                setTimeout(() => toast.remove(), 400)
            }
        }, 3800)
    }

    // Dynamic Style Injection for Active Word Glow
    useEffect(() => {
        const styleId = 'active-word-style'
        let styleTag = document.getElementById(styleId)
        if (!styleTag) {
            styleTag = document.createElement('style')
            styleTag.id = styleId
            document.head.appendChild(styleTag)
        }

        let glowColor = players.S.colour
        if (activeClue.done && activeClue.filler) {
            glowColor = players[activeClue.filler].colour
        } else if (activeClue.done) {
            glowColor = players.M.colour // fallback
        }

        styleTag.innerHTML = `
            .cell-active-word {
                outline: 2.5px solid ${glowColor}cc;
                outline-offset: -2px;
                animation: wordGlow 1.8s ease-in-out infinite;
            }
            .cell-active-word.cell-empty {
                background: ${glowColor}1a !important;
            }
            @keyframes wordGlow {
                0%,100% { outline-color: ${glowColor}aa; box-shadow: 0 0 8px ${glowColor}33; }
                50%      { outline-color: ${glowColor}; box-shadow: 0 0 0 3px ${glowColor}22, 0 0 20px ${glowColor}55; }
            }
            .user-cursor {
                background: ${glowColor};
                box-shadow: 0 2px 8px ${glowColor}88, 0 1px 3px rgba(0,0,0,0.2);
            }
            .user-cursor::after {
                border-top-color: ${glowColor};
            }
        `
    }, [activeClue, players])

    // Check if a cell is part of an already completed clue filled by ANOTHER player
    const getLockedLetter = (r, c) => {
        const allClues = [...CLUES_ACROSS, ...CLUES_DOWN]
        // Find if this cell is part of ANY done clue filled by someone else
        const lockedClue = allClues.find(clue =>
            clue.done &&
            clue.filler !== 'S' && // unlocked if I filled it
            clue.cells.some(pos => pos[0] === r && pos[1] === c)
        )
        if (lockedClue) {
            // Return letter from grid
            return grid[r][c]?.val || ''
        }
        return null
    }

    // Initialize input with all letters from grid (locked or draft)
    const getInitialInput = (clue, currentGrid = grid) => {
        return clue.cells.map(([r, c]) => {
            // Check grid value directly
            const val = currentGrid[r][c]?.val
            return val || ' '
        }).join('')
    }

    // Auto-focus first empty cell when active clue changes
    useEffect(() => {
        // Find first index that corresponds to an empty grid cell
        const firstEmptyIndex = activeClue.cells.findIndex(([r, c]) => !grid[r][c]?.val)

        // If found (and valid ref), focus it. Otherwise focus first (or last? usually 0 if all full)
        const targetIndex = firstEmptyIndex !== -1 ? firstEmptyIndex : 0

        // slight delay to ensure render
        setTimeout(() => {
            inputRefs.current[targetIndex]?.focus()
        }, 10)
    }, [activeClue]) // removed 'grid' from dependency to avoid refocusing while typing

    const inputRefs = useRef([])

    // Update Grid Preview based on input string
    const updateGridPreview = (val) => {
        const newGrid = [...grid.map(row => [...row])]
        activeClue.cells.forEach((pos, idx) => {
            const [r, c] = pos
            // If locked, don't touch it
            if (getLockedLetter(r, c) !== null) return

            const rawChar = val[idx]
            const letter = (rawChar === ' ' || !rawChar) ? '' : rawChar

            if (newGrid[r][c] && typeof newGrid[r][c] === 'object' && newGrid[r][c].val !== undefined) {
                newGrid[r][c].val = letter
                newGrid[r][c].owner = null
            }
        })
        setGrid(newGrid)
    }

    // Handle Split Input Logic
    const handleLetterChange = (index, char) => {
        // Safety: don't allow change if locked
        if (getLockedLetter(activeClue.cells[index][0], activeClue.cells[index][1]) !== null) return

        const val = char.toUpperCase().slice(-1) // Ensure single char
        const maxLen = activeClue.cells.length

        // Pad existing input with spaces if needed
        let chars = wordInput.padEnd(maxLen, ' ').split('')
        chars[index] = val || ' ' // If empty string passed (delete), use space
        const newString = chars.join('').slice(0, maxLen)

        setWordInput(newString)
        updateGridPreview(newString)

        // Auto-advance to next UNLOCKED cell
        if (val) {
            let next = index + 1
            while (next < maxLen) {
                const [r, c] = activeClue.cells[next]
                if (getLockedLetter(r, c) === null) {
                    inputRefs.current[next]?.focus()
                    return
                }
                next++
            }
        }
    }

    const handleKeyDown = (index, e) => {
        const maxLen = activeClue.cells.length

        if (e.key === 'Backspace') {
            if (!wordInput[index] || wordInput[index] === ' ') {
                // Find prev unlocked
                let prev = index - 1
                while (prev >= 0) {
                    const [r, c] = activeClue.cells[prev]
                    if (getLockedLetter(r, c) === null) {
                        e.preventDefault()
                        inputRefs.current[prev]?.focus()
                        return
                    }
                    prev--
                }
            }
        } else if (e.key === 'ArrowLeft') {
            let prev = index - 1
            while (prev >= 0) {
                const [r, c] = activeClue.cells[prev]
                // Allowed to focus locked cells? Maybe just skip them for convenience
                // If user wants to "view", they can look. But focus might be annoying if they can't type.
                // Let's skip locked cells for nav too, or at least try to find one.
                // Actually, standard behavior: skip locked cells.
                if (getLockedLetter(r, c) === null) {
                    inputRefs.current[prev]?.focus()
                    return
                }
                prev--
            }
        } else if (e.key === 'ArrowRight') {
            let next = index + 1
            while (next < maxLen) {
                const [r, c] = activeClue.cells[next]
                if (getLockedLetter(r, c) === null) {
                    inputRefs.current[next]?.focus()
                    return
                }
                next++
            }
        }
    }

    const handlePlaceWord = () => {
        // Validate: Must match length and have no spaces
        const cleanWord = wordInput.replace(/ /g, '')
        if (cleanWord.length !== activeClue.cells.length) return

        setPlaceSuccess(true)
        setProgress(p => Math.min(100, p + 9))

        // Mark done
        activeClue.done = true
        activeClue.filler = 'S'
        activeClue.secsLeft = secondsLeft

        // Update Grid with finalized ownership
        const newGrid = [...grid.map(row => [...row])]
        activeClue.cells.forEach((pos, idx) => {
            const [r, c] = pos
            const letter = (wordInput[idx] === ' ') ? '' : (wordInput[idx] || '')
            newGrid[r][c] = { val: letter, owner: 'S' }
        })
        setGrid(newGrid)


        setTimeout(() => {
            setPlaceSuccess(false)
            setWordInput('')
            // Find next undone AND has empty slots
            const next = [...CLUES_ACROSS, ...CLUES_DOWN].find(c =>
                !c.done &&
                c.cells.some(([r, c]) => !newGrid[r][c]?.val)
            )
            if (next) {
                setActiveClue(next)
                setWordInput(getInitialInput(next, newGrid))
                setActiveTab(CLUES_ACROSS.includes(next) ? 'across' : 'down')
            }
        }, 1200)
    }

    const cluesToShow = activeTab === 'across' ? CLUES_ACROSS : CLUES_DOWN

    return (
        <div className="puzzle-page-container">
            {sessionExpired && (
                <TimeoutModal
                    onRejoin={() => {
                        setSessionExpired(false)
                        setSecondsLeft(300)
                    }}
                    teammates={[players.M, players.K]}
                    recentPlacements={[
                        { player: players.M, word: 'ORBIT', clue: '3 down', timeAgo: 'just now' },
                        { player: players.K, word: 'ZENITH', clue: '8 across', timeAgo: '2m ago' }
                    ]}
                />
            )}
            {/* Topbar */}
            <div className="puzzle-topbar">
                <div className="topbar-logo">
                    <Logo size="small" />
                </div>
                <div className="topbar-right">
                    <button className="btn-find-puzzles">Find Puzzles</button>
                    <div className="user-avatar-circle" style={{ background: players.S.colour, color: players.S.dark ? 'var(--charcoal)' : 'white' }}>{players.S.initial}</div>
                </div>
            </div>

            <div className="puzzle-body">
                {/* Sidebar */}
                <div className="puzzle-sidebar">
                    <div className="sidebar-head">
                        <div className="category-eyebrow">
                            <div className="category-line" /> NATURE & SCIENCE
                        </div>
                        <div className="puzzle-title">The Living World</div>
                        <div className="progress-row">
                            <span>PROGRESS</span>
                            <span className="progress-val">{Math.round(progress)}%</span>
                        </div>
                        <div className="progress-track">
                            <div className="progress-fill" style={{ width: `${progress}%` }} />
                        </div>
                    </div>

                    <div className="clue-tabs">
                        <div
                            className={`clue-tab ${activeTab === 'across' ? 'active' : ''}`}
                            onClick={() => setActiveTab('across')}
                        >Across</div>
                        <div
                            className={`clue-tab ${activeTab === 'down' ? 'active' : ''}`}
                            onClick={() => setActiveTab('down')}
                        >Down</div>
                    </div>

                    <div className="clue-list">
                        {cluesToShow.map(clue => {
                            const isDone = clue.done
                            const filler = isDone ? players[clue.filler] : null
                            return (
                                <div
                                    key={clue.num}
                                    className={`clue-item ${activeClue.num === clue.num ? 'active' : ''} ${isDone ? 'done' : ''}`}
                                    style={isDone && activeClue.num === clue.num ? { borderLeftColor: filler.colour, background: `${filler.colour}11` } : {}}
                                    onClick={() => {
                                        if (isDone) {
                                            showToast(clue)
                                        } else {
                                            setActiveClue(clue)
                                            setWordInput(getInitialInput(clue))
                                        }
                                    }}
                                >
                                    <div className="clue-num" style={isDone && activeClue.num === clue.num ? { color: filler.colour } : {}}>
                                        {clue.num}
                                    </div>
                                    <div className="clue-body">{clue.text}</div>
                                    {isDone && (
                                        <div
                                            className="clue-filler-dot"
                                            style={{ background: filler.colour, boxShadow: `0 0 5px ${filler.colour}88` }}
                                        />
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </div>

                {/* Main Area */}
                <div className="puzzle-main">

                    {/* Board Stage */}
                    <div className="board-stage">
                        {/* Ambient Blobs */}
                        <div className="ambient-blob" style={{ background: 'var(--coral)', width: 280, height: 280, top: -80, left: -60, animationDuration: '14s' }} />
                        <div className="ambient-blob" style={{ background: 'var(--teal)', width: 220, height: 220, bottom: -60, right: -40, animationDuration: '18s' }} />
                        <div className="ambient-blob" style={{ background: 'var(--yellow)', width: 150, height: 150, top: '40%', left: '40%', animationDuration: '11s' }} />

                        {/* Board Card */}
                        <div className="board-card">
                            <div className="board-presence-strip">
                                <div className="presence-avatars">
                                    {['S', 'K', 'A', 'J'].map(k => (
                                        <div
                                            key={k}
                                            className="presence-avatar"
                                            style={{ background: players[k].colour, color: players[k].dark ? 'var(--charcoal)' : 'white' }}
                                        >
                                            {players[k].initial}
                                        </div>
                                    ))}
                                </div>
                                <div className="presence-count">
                                    <div className="live-dot" /> 4 online now
                                </div>
                            </div>

                            {/* Grid */}
                            <div className="crossword-grid">
                                {grid.map((row, rIndex) => (
                                    row.map((cell, cIndex) => {
                                        const isPartOfActive = activeClue.cells.some(([r, c]) => r === rIndex && c === cIndex)
                                        const isActiveStart = isPartOfActive && activeClue.cells[0][0] === rIndex && activeClue.cells[0][1] === cIndex

                                        // Determine ownership colour
                                        let bg = 'rgba(255,255,255,0.08)' // default empty
                                        let border = '1.5px solid rgba(255,255,255,0.1)'
                                        let color = 'white'
                                        let isNull = cell === null

                                        if (isNull) {
                                            bg = 'rgba(255,255,255,0.035)'
                                            border = 'none'
                                        } else if (cell.val !== '') {
                                            const owner = players[cell.owner]
                                            if (owner) {
                                                bg = owner.colour
                                                border = 'none'
                                                if (owner.dark) color = 'var(--charcoal)'
                                            }
                                        }

                                        // Clue number check (crude for mock)
                                        const clueNum = [...CLUES_ACROSS, ...CLUES_DOWN].find(c => c.cells[0][0] === rIndex && c.cells[0][1] === cIndex)?.num

                                        return (
                                            <div
                                                key={`${rIndex}-${cIndex}`}
                                                className={`grid-cell ${isNull ? 'black' : cell.val ? 'filled' : 'empty'} ${isPartOfActive ? 'cell-active-word' : ''} ${!isNull && !cell.val ? 'cell-empty' : ''}`}
                                                style={!isNull ? { background: bg, border: border, color: color } : {}}
                                            >
                                                {clueNum && <span className="cell-num">{clueNum}</span>}
                                                {cell && cell.val}

                                                {isActiveStart && (
                                                    <div className="user-cursor">
                                                        {activeClue.done ? players[activeClue.filler || 'S'].initial : players.S.initial}
                                                        {activeTab === 'across' ? '→' : '↓'}
                                                    </div>
                                                )}
                                            </div>
                                        )
                                    })
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Action Zone */}
                    <div className="action-zone">
                        <div className="current-clue-display">
                            <div className="clue-tag">
                                <div className="clue-bar" />
                                <span className="clue-label">CURRENT CLUE — {activeClue.num} {activeTab}</span>
                            </div>
                            <div className="clue-text-large">{activeClue.text}</div>
                        </div>

                        <div className={`candle-timer-row ${secondsLeft <= 90 ? 'warning' : ''}`}>
                            <span className="candle-label"> TIME REMAINING</span>
                            <div className="candle-track">
                                <div className="candle-burned" style={{ width: `${burnedPercent}%` }} />
                                <div className="candle-flame" style={{ left: `${burnedPercent}%` }} />
                                <div className="candle-wax" style={{ width: `${remainingPercent}%` }} />
                            </div>
                            <span className="timer-val">{formatTime(secondsLeft)}</span>
                        </div>

                        <div className="word-input-row">
                            <div className="letter-input-container">
                                {activeClue.cells.map((pos, idx) => {
                                    const [r, c] = pos
                                    const lockedVal = getLockedLetter(r, c)
                                    const isLocked = lockedVal !== null

                                    return (
                                        <input
                                            key={`${activeClue.num}-${idx}`}
                                            ref={el => inputRefs.current[idx] = el}
                                            type="text"
                                            className={`letter-input ${isLocked ? 'locked' : ''}`}
                                            maxLength={1}
                                            value={isLocked ? lockedVal : (wordInput[idx] === ' ' ? '' : (wordInput[idx] || ''))}
                                            onChange={(e) => handleLetterChange(idx, e.target.value)}
                                            onKeyDown={(e) => handleKeyDown(idx, e)}
                                            disabled={isLocked} // Only disable if locked by OTHER user. Custom owner can edit.
                                            style={{
                                                '--focus-ring-color': players.S.colour
                                            }}
                                            inputMode="text"
                                            autoComplete="off"
                                        />
                                    )
                                })}
                            </div>
                            <button
                                className="btn-place-word"
                                onClick={handlePlaceWord}
                                style={placeSuccess ? { background: 'var(--sage)' } : {}}
                                disabled={wordInput.replace(/ /g, '').length !== activeClue.cells.length && !activeClue.done}
                            >
                                {placeSuccess ? "✓ Placed!" : "Place Word"}
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default PuzzlePage
