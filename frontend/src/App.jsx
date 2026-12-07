import { useState } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import './App.css'
import LandingPage from './pages/LandingPage'
import Login from './pages/Login'
import DashBoardPage from './pages/Dashboard'
// import CoverLetterPage from './pages/CoverLetter'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<DashBoardPage/>}/>
        {/* <Route path="/cover-letter" element={<CoverLetterPage/>}/> */}
      </Routes>
    </>
  )
}

export default App
