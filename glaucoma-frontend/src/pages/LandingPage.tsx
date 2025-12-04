import './LandingPage.css'

interface LandingPageProps {
  onGetStarted: () => void
}

export default function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              AI-Powered <span className="gradient-text">Glaucoma</span> Detection
            </h1>
            <p className="hero-subtitle">
              Advanced deep learning technology for early detection of glaucoma from fundus images. 
              Fast, accurate, and accessible healthcare for everyone.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary btn-lg glow" onClick={onGetStarted}>
                Get Started →
              </button>
              <button className="btn btn-secondary btn-lg">
                Learn More
              </button>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-value">98.5%</div>
                <div className="stat-label">Accuracy</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-value">&lt;3s</div>
                <div className="stat-label">Analysis Time</div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <div className="stat-value">50K+</div>
                <div className="stat-label">Scans Processed</div>
              </div>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="floating-card card-1 animate-float">
              <div className="visual-icon">🔬</div>
              <div className="visual-text">AI Analysis</div>
            </div>
            <div className="floating-card card-2 animate-float" style={{ animationDelay: '0.5s' }}>
              <div className="visual-icon">📊</div>
              <div className="visual-text">Instant Results</div>
            </div>
            <div className="floating-card card-3 animate-float" style={{ animationDelay: '1s' }}>
              <div className="visual-icon">✓</div>
              <div className="visual-text">98.5% Accurate</div>
            </div>
            <div className="eye-3d animate-rotate-3d">
              <div className="eye-sphere"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2 className="section-title">Why Choose GlaucoVision?</h2>
        <div className="features-grid">
          <div className="feature-card card">
            <div className="feature-icon">⚡</div>
            <h3>Lightning Fast</h3>
            <p>Get results in under 3 seconds with our optimized AI model</p>
          </div>
          <div className="feature-card card">
            <div className="feature-icon">🎯</div>
            <h3>Highly Accurate</h3>
            <p>98.5% accuracy rate validated on thousands of clinical images</p>
          </div>
          <div className="feature-card card">
            <div className="feature-icon">🔒</div>
            <h3>Secure & Private</h3>
            <p>Your medical data is encrypted and never stored on our servers</p>
          </div>
          <div className="feature-card card">
            <div className="feature-icon">📱</div>
            <h3>Easy to Use</h3>
            <p>Simple drag-and-drop interface accessible from any device</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-content card glass glow">
          <h2>Ready to Get Started?</h2>
          <p>Upload a fundus image and get instant AI-powered analysis</p>
          <button className="btn btn-primary btn-lg" onClick={onGetStarted}>
            Start Free Scan →
          </button>
        </div>
      </section>
    </div>
  )
}
