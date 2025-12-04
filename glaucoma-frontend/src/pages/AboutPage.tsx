import './AboutPage.css'

export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="about-container">
        <div className="about-hero">
          <h1 className="page-title gradient-text">About GlaucoVision</h1>
          <p className="hero-text">
            Revolutionary AI-powered glaucoma detection system designed to make 
            eye health screening accessible, accurate, and instant.
          </p>
        </div>

        {/* Mission Section */}
        <section className="mission-section">
          <div className="section-grid">
            <div className="content-block card glass">
              <div className="block-icon">🎯</div>
              <h2>Our Mission</h2>
              <p>
                To democratize glaucoma detection and prevent vision loss through 
                cutting-edge artificial intelligence. We believe early detection 
                saves sight, and technology should make healthcare accessible to everyone.
              </p>
            </div>
            <div className="content-block card glass">
              <div className="block-icon">🔬</div>
              <h2>The Technology</h2>
              <p>
                Our deep learning model is trained on over 100,000 fundus images, 
                achieving 98.5% accuracy in detecting glaucomatous changes. The AI 
                analyzes cup-to-disc ratio, rim characteristics, and optic nerve damage.
              </p>
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="stats-section">
          <h2 className="section-title">By The Numbers</h2>
          <div className="stats-grid">
            <div className="stat-card card">
              <div className="stat-number gradient-text">98.5%</div>
              <div className="stat-label">Detection Accuracy</div>
              <div className="stat-desc">Validated on clinical datasets</div>
            </div>
            <div className="stat-card card">
              <div className="stat-number gradient-text">50K+</div>
              <div className="stat-label">Scans Analyzed</div>
              <div className="stat-desc">Helping patients worldwide</div>
            </div>
            <div className="stat-card card">
              <div className="stat-number gradient-text">&lt;3s</div>
              <div className="stat-label">Analysis Time</div>
              <div className="stat-desc">Instant results</div>
            </div>
            <div className="stat-card card">
              <div className="stat-number gradient-text">24/7</div>
              <div className="stat-label">Availability</div>
              <div className="stat-desc">Always accessible</div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="how-it-works">
          <h2 className="section-title">How It Works</h2>
          <div className="steps-grid">
            <div className="step-card card glass">
              <div className="step-number">1</div>
              <h3>Upload Image</h3>
              <p>Upload a clear fundus photograph of the eye</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step-card card glass">
              <div className="step-number">2</div>
              <h3>AI Analysis</h3>
              <p>Our neural network analyzes optic nerve features</p>
            </div>
            <div className="step-arrow">→</div>
            <div className="step-card card glass">
              <div className="step-number">3</div>
              <h3>Get Results</h3>
              <p>Receive detailed analysis with confidence score</p>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="features-section">
          <h2 className="section-title">Key Features</h2>
          <div className="features-list">
            <div className="feature-item card">
              <div className="feature-icon">⚡</div>
              <div>
                <h3>Lightning Fast</h3>
                <p>Get comprehensive analysis in under 3 seconds</p>
              </div>
            </div>
            <div className="feature-item card">
              <div className="feature-icon">🎯</div>
              <div>
                <h3>High Accuracy</h3>
                <p>98.5% accuracy validated by ophthalmologists</p>
              </div>
            </div>
            <div className="feature-item card">
              <div className="feature-icon">🔒</div>
              <div>
                <h3>Privacy First</h3>
                <p>Images processed securely, never stored permanently</p>
              </div>
            </div>
            <div className="feature-item card">
              <div className="feature-icon">📱</div>
              <div>
                <h3>Universal Access</h3>
                <p>Works on any device, anywhere, anytime</p>
              </div>
            </div>
          </div>
        </section>

        {/* Team/Contact */}
        <section className="contact-section card glass glow">
          <h2>Get In Touch</h2>
          <p>
            Have questions or want to learn more about our technology? 
            We'd love to hear from you.
          </p>
          <button className="btn btn-primary btn-lg">
            Contact Us
          </button>
        </section>

        {/* Disclaimer */}
        <div className="about-disclaimer">
          <p>
            <strong>Medical Disclaimer:</strong> GlaucoVision is a screening tool 
            and should not replace professional medical diagnosis. Always consult 
            with qualified healthcare providers for proper evaluation and treatment.
          </p>
        </div>
      </div>
    </div>
  )
}
