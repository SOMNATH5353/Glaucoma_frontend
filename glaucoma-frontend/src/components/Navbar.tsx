import './Navbar.css'

type Page = 'home' | 'upload' | 'results' | 'about'

interface NavbarProps {
  currentPage: Page
  onNavigate: (page: Page) => void
}

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  return (
    <nav className="navbar glass">
      <div className="navbar-container">
        <div className="navbar-logo">
          <div className="logo-icon">👁️</div>
          <span className="logo-text gradient-text">GlaucoVision</span>
        </div>
        
        <div className="navbar-links">
          <button 
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => onNavigate('home')}
          >
            Home
          </button>
          <button 
            className={`nav-link ${currentPage === 'upload' ? 'active' : ''}`}
            onClick={() => onNavigate('upload')}
          >
            Scan
          </button>
          <button 
            className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
            onClick={() => onNavigate('about')}
          >
            About
          </button>
        </div>
        
        <button className="btn btn-primary btn-sm">
          Sign In
        </button>
      </div>
    </nav>
  )
}
