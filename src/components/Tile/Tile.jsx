/* ── src/components/Tile/Tile.jsx ──────────────────── */
import React from 'react'
import './tile.css'
import '../../constants/colours.js'

function Tile({ letter, status, playerColour, clueNum, onClick }) {
    const classNames = [
        'tile',
        `tile--${status}`,
        status === 'reveal' ? 'tile--reveal' : null,
    ].filter(Boolean).join(' ')

    const style = playerColour ? { background: playerColour } : {}

    return (
        <div className={classNames} style={style} onClick={onClick}>
            {clueNum && <span className="tile-num">{clueNum}</span>}
            {letter}
        </div>
    )
}

export default Tile
