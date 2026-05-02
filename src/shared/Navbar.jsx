import { useState } from 'react'
import { Link } from 'react-router-dom'

const navItems = [
  { label: 'About', to: '/#about' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Projects', to: '/#projects' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Education', to: '/#education' },
  { label: 'Awards', to: '/#awards' },
  { label: 'Contact', to: '/#contact' },
]

function Navbar({ theme, onToggleTheme }) {
  const isDarkTheme = theme === 'dark'
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen((currentState) => !currentState)
  }

  const handleMobileMenuClose = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <div className="app-navbar navbar px-4 shadow-sm sm:px-6">
      <div className="navbar-start gap-2">
        <div className="dropdown">
          <button
            type="button"
            className="btn btn-ghost lg:hidden"
            onClick={handleMobileMenuToggle}
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
            </svg>
          </button>
          {isMobileMenuOpen && (
            <ul className="app-dropdown menu menu-sm dropdown-content rounded-box z-1 mt-3 w-56 p-2 shadow">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} onClick={handleMobileMenuClose}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <Link to="/" className="btn btn-ghost text-2xl text-gray-900">
          Indranil Dhara
        </Link>
      </div>

      <div className="navbar-end gap-3">
        <ul className="hidden items-center gap-6 px-1 text-sm uppercase tracking-[0.16em] lg:flex">
          {navItems.map((item) => (
            <li key={item.label}>
              <Link to={item.to} className="nav-link">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onToggleTheme}
          className="app-toggle btn btn-sm rounded-full px-3"
          aria-label={`Switch to ${isDarkTheme ? 'light' : 'dark'} mode`}
          title={`Switch to ${isDarkTheme ? 'light' : 'dark'} mode`}
        >
          {isDarkTheme ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 18a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zm6.364-2.95l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 011.414-1.414zM4.93 15.05a1 1 0 011.414 0 1 1 0 010 1.414l-.707.707a1 1 0 11-1.414-1.414zM19 11a1 1 0 110 2h-1a1 1 0 110-2h1zM7 12a5 5 0 1110 0A5 5 0 017 12zm12.778-7.778a1 1 0 010 1.414l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 0zM6.343 4.343a1 1 0 010 1.414l-.707.707A1 1 0 114.222 5.05l.707-.707a1 1 0 011.414 0zM13 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM6 11a1 1 0 100 2H5a1 1 0 100-2h1z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21.752 15.002A9 9 0 1112.998 2.25a1 1 0 01.92 1.606A7 7 0 0013 17a6.97 6.97 0 007.146-3.166 1 1 0 011.606 1.168z" />
            </svg>
          )}
          <span className="hidden sm:inline">{isDarkTheme ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </div>
  )
}

export default Navbar
