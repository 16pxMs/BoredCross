/* ── src/components/SessionTimer/SessionTimer.jsx ──────────────────── */
import React, { useState, useEffect } from 'react'
import './timer.css'

function SessionTimer({ duration = 300, onExpire, onWarning }) {
    const [seconds, setSeconds] = useState(duration)

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(prev => {
                if (prev <= 1) {
                    clearInterval(interval)
                    onExpire?.()
                    return 0
                }
                if (prev === 60) onWarning?.()
                return prev - 1
            })
        }, 1000)

        return () => clearInterval(interval)
    }, [])

    const state =
        seconds === 0 ? 'expired' :
            seconds <= 60 ? 'warning' : 'running'

    const pct = (seconds / duration) * 100

    return (
        <div className="timer-track">
            <div
                className={`timer-bar timer-bar--${state}`}
                style={{ width: `${pct}%` }}
            />
        </div>
    )
}

export default SessionTimer
