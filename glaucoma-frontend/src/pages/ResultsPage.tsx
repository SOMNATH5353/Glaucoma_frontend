import './ResultsPage.css'

interface AnalysisResult {
  hasGlaucoma: boolean
  confidence: number
  cdr: number
  imageUrl: string
}

interface ResultsPageProps {
  result: AnalysisResult
  onNewScan: () => void
}

export default function ResultsPage({ result, onNewScan }: ResultsPageProps) {
  const riskLevel = result.hasGlaucoma ? 'High' : 'Low'
  const riskColor = result.hasGlaucoma ? 'danger' : 'success'

  return (
    <div className="results-page">
      <div className="results-container">
        <h1 className="page-title gradient-text">Analysis Complete</h1>
        <p className="page-subtitle">
          AI-powered analysis results for your fundus image
        </p>

        <div className="results-grid">
          <div className={`result-main card glass glow-${riskColor}`}>
            <div className="result-status">
              <div className={`status-icon ${riskColor}`}>
                {result.hasGlaucoma ? '⚠️' : '✓'}
              </div>
              <div className="status-text">
                <h2>{result.hasGlaucoma ? 'Glaucoma Detected' : 'No Glaucoma Detected'}</h2>
                <p className="risk-level">Risk Level: <span className={riskColor}>{riskLevel}</span></p>
              </div>
            </div>

            <div className="confidence-meter">
              <div className="meter-label">
                <span>Confidence Score</span>
                <span className="confidence-value">{result.confidence.toFixed(1)}%</span>
              </div>
              <div className="meter-bar">
                <div 
                  className={`meter-fill ${riskColor}`}
                  style={{ width: `${result.confidence}%` }}
                ></div>
              </div>
            </div>

            <div className="cdr-metric">
              <div className="metric-label">Cup-to-Disc Ratio (CDR)</div>
              <div className="metric-value">{result.cdr.toFixed(2)}</div>
              <div className="metric-info">
                {result.cdr > 0.6 ? 
                  'Elevated CDR indicates potential glaucoma' : 
                  'CDR within normal range'
                }
              </div>
            </div>
          </div>

          <div className="result-image card">
            <h3>Analyzed Image</h3>
            <div className="image-wrapper">
              <img src={result.imageUrl} alt="Analyzed fundus" />
              <div className="image-overlay">
                <div className="overlay-info">
                  Original Fundus Image
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="recommendations card glass">
          <h3>Recommendations</h3>
          <div className="recommendation-list">
            {result.hasGlaucoma ? (
              <>
                <div className="recommendation-item">
                  <span className="rec-icon">👨‍⚕️</span>
                  <div>
                    <h4>Consult an Ophthalmologist</h4>
                    <p>Schedule an appointment for comprehensive eye examination</p>
                  </div>
                </div>
                <div className="recommendation-item">
                  <span className="rec-icon">🔬</span>
                  <div>
                    <h4>Further Testing Required</h4>
                    <p>Additional tests like visual field and OCT may be needed</p>
                  </div>
                </div>
                <div className="recommendation-item">
                  <span className="rec-icon">📋</span>
                  <div>
                    <h4>Monitor Regularly</h4>
                    <p>Regular follow-ups to track progression</p>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="recommendation-item">
                  <span className="rec-icon">✅</span>
                  <div>
                    <h4>Maintain Regular Checkups</h4>
                    <p>Continue annual eye examinations</p>
                  </div>
                </div>
                <div className="recommendation-item">
                  <span className="rec-icon">👁️</span>
                  <div>
                    <h4>Eye Health Monitoring</h4>
                    <p>Stay vigilant for any vision changes</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="result-actions">
          <button className="btn btn-secondary btn-lg">
            Download Report
          </button>
          <button className="btn btn-primary btn-lg glow" onClick={onNewScan}>
            New Scan →
          </button>
        </div>

        <div className="disclaimer">
          <p>
            ⚠️ This analysis is for screening purposes only and should not replace professional medical diagnosis. 
            Always consult with a qualified healthcare provider for proper evaluation and treatment.
          </p>
        </div>
      </div>
    </div>
  )
}
