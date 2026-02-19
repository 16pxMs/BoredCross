/* ── src/components/SuggestedWord/SuggestedWord.jsx ──────────────────── */
import React from 'react'

function SuggestedWord({ word, definition, etymology }) {
    return (
        <div className="suggested-word">
            <p className="text-label">The word that could have gone there</p>
            <h2 className="text-h1">{word}</h2>
            <p className="text-body">{definition}</p>
            {etymology && (
                <p className="text-small text-italic">{etymology}</p>
            )}
        </div>
    )
}

export default SuggestedWord
