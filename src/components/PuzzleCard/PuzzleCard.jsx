/* ── src/components/PuzzleCard/PuzzleCard.jsx ──────────────────── */
import React from 'react'
import './puzzle-card.css'

function PuzzleCard({ icon, title, meta, progress, onClick }) {
    return (
        <div className="puzzle-card" onClick={onClick} role="button" tabIndex={0}>
            <div className="puzzle-card__icon">{icon}</div>
            <h3 className="puzzle-card__title">{title}</h3>
            <p className="puzzle-card__meta">{meta}</p>
            <div className="puzzle-card__progress">
                <div
                    className="puzzle-card__progress-fill"
                    style={{ width: `${progress}%` }}
                />
            </div>
        </div>
    )
}

export default PuzzleCard
