/* ── src/components/SignUpPage/SignUpPage.jsx ──────────────────── */
import React, { useState } from 'react'
import LeftPanel from './LeftPanel.jsx'
import RightPanel from './RightPanel.jsx'
import './sign-up-page.css'

function SignUpPage({ onNavigate }) {
    const [selectedColour, setSelectedColour] = useState('#F07A56')
    return (
        <div className="signup-container">
            <LeftPanel playerColour={selectedColour} />
            <RightPanel onNavigate={onNavigate} />
        </div>
    )
}

export default SignUpPage
