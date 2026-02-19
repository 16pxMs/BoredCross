/* ── src/components/SignUpForm/SignUpForm.jsx ──────────────────── */
import React, { useState } from 'react'
import '../Avatar/avatar.css'
import '../Button/button.css'
import '../Input/input.css'
import '../ColourPicker/colour-picker.css'
import './sign-up-form.css'
import Avatar from '../Avatar/Avatar.jsx'
import ColourPicker from '../ColourPicker/ColourPicker.jsx'
import PasswordStrengthBar from './PasswordStrengthBar.jsx'

function SignUpForm({ onSubmit }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [username, setUsername] = useState('')
    const [colour, setColour] = useState('#F07A56')
    const [errors, setErrors] = useState({})

    function getPasswordStrength(val) {
        let score = 0
        if (val.length > 5) score++
        if (val.length > 9) score++
        if (/[A-Z]/.test(val) && /[0-9]/.test(val)) score++
        if (/[^A-Za-z0-9]/.test(val)) score++
        return score
    }

    function handleSubmit(e) {
        e.preventDefault()
        const newErrors = {}
        if (!email) newErrors.email = 'Email is required'
        if (!password) newErrors.password = 'Password is required'
        if (!username) newErrors.username = 'Player name is required'
        if (Object.keys(newErrors).length) {
            setErrors(newErrors)
            return
        }
        onSubmit?.({ email, password, username, colour })
    }

    const strength = getPasswordStrength(password)

    return (
        <form onSubmit={handleSubmit}>

            <div className="field-group">
                <label htmlFor="email">Email address</label>
                <input
                    id="email"
                    type="email"
                    className={`input ${errors.email ? 'input-error' : ''}`}
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                />
                {errors.email && <span className="text-small">{errors.email}</span>}
            </div>

            <div className="field-group">
                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    className="input"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Make it memorable"
                />
                <PasswordStrengthBar score={strength} />
            </div>

            <div className="field-group">
                <label htmlFor="username">Player name</label>
                <div className="avatar-row">
                    <Avatar name={username} colour={colour} size="md" />
                    <input
                        id="username"
                        type="text"
                        className={`input ${errors.username ? 'input-error' : ''}`}
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        placeholder="e.g. GridGhost, Wordsmith…"
                    />
                </div>
            </div>

            <div className="field-group">
                <label>Your tile colour</label>
                <ColourPicker onChange={setColour} />
            </div>

            <button type="submit" className="btn btn-primary btn-full btn-lg">
                ✦ Join the puzzle
            </button>

        </form>
    )
}

export default SignUpForm
