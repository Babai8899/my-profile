
import { useEffect, useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Navigate, Route, Routes } from 'react-router-dom'
import Navbar from './shared/Navbar'
import Footer from './shared/Footer'
import Home from './modules/Home'

const THEME_STORAGE_KEY = 'profile-theme'

function getInitialTheme() {
  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)

  if (savedTheme === 'light' || savedTheme === 'dark') {
    return savedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.style.colorScheme = theme
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
  }, [theme])

  const handleThemeToggle = () => {
    setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
  }

  return (
    <Router>
      <div className="app-shell">
        <Navbar theme={theme} onToggleTheme={handleThemeToggle} />
        <main className="app-content">
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/education' element={<Navigate to="/#education" replace />} />
            <Route path='/employeement' element={<Navigate to="/#experience" replace />} />
            <Route path='/projects' element={<Navigate to="/#projects" replace />} />
            <Route path='/skills' element={<Navigate to="/#skills" replace />} />
            <Route path='/awards' element={<Navigate to="/#awards" replace />} />
            <Route path='*' element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer/>
      </div>
    </Router>
  )
}

export default App
