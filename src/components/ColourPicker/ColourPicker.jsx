/* ── src/components/ColourPicker/ColourPicker.jsx ──────────────────── */
import React, { useState } from 'react'
import './colour-picker.css'
import { PLAYER_COLOURS } from '../../constants/colours.js'

function ColourPicker({ onChange }) {
    const [selected, setSelected] = useState(PLAYER_COLOURS[0].value)

    function handleSelect(colour) {
        setSelected(colour)
        onChange?.(colour)
    }

    return (
        <div className="colour-picker">
            {PLAYER_COLOURS.map(colour => (
                <button
                    key={colour.value}
                    className={`colour-swatch ${selected === colour.value ? 'colour-swatch--selected' : ''}`}
                    style={{ background: colour.value }}
                    onClick={() => handleSelect(colour.value)}
                    title={colour.name}
                    aria-label={colour.name}
                />
            ))}
        </div>
    )
}

export default ColourPicker
