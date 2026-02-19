import React, { useState } from 'react'
import SignUpPage from './components/SignUpPage/SignUpPage.jsx'
import LoginPage from './components/LoginPage/LoginPage.jsx'
import ChooseNamePage from './components/ChooseNamePage/ChooseNamePage.jsx'
import PuzzlePage from './components/PuzzlePage/PuzzlePage.jsx'

function App() {
  const [currentPage, setCurrentPage] = useState('signup') // dev: set to 'puzzle' to test
  const [userState, setUserState] = useState({
    name: 'SkyChaser',
    initial: 'S',
    colour: '#5B9ED4', // Sky blue default
    dark: false
  })

  return (
    <div className="app-container">
      {currentPage === 'signup' && <SignUpPage onNavigate={setCurrentPage} />}
      {currentPage === 'login' && <LoginPage onNavigate={setCurrentPage} />}
      {currentPage === 'choosename' && <ChooseNamePage onNavigate={setCurrentPage} setUserState={setUserState} />}
      {currentPage === 'puzzle' && <PuzzlePage userState={userState} />}
    </div>
  )
}

export default App
