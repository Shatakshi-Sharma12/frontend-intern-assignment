function Header({ darkMode, toggleDarkMode }) {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <h1 className="header-title">Product Dashboard</h1>
          <button className="theme-toggle" onClick={toggleDarkMode}>
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
