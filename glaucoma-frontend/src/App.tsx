import { useState } from 'react'
import Navbar from './components/Navbar'
import LandingPage from './pages/LandingPage'
import UploadPage from './pages/UploadPage'
import ResultsPage from './pages/ResultsPage'
import AboutPage from './pages/AboutPage'
import './App.css'

type Page = 'home' | 'upload' | 'results' | 'about'

interface AnalysisResult {
  hasGlaucoma: boolean
  confidence: number
  cdr: number
  imageUrl: string
}

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home')
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)

  const handleAnalysisComplete = (result: AnalysisResult) => {
    setAnalysisResult(result)
    setCurrentPage('results')
  }

  return (
    <div className="app">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      
      {currentPage === 'home' && <LandingPage onGetStarted={() => setCurrentPage('upload')} />}
      {currentPage === 'upload' && <UploadPage onAnalysisComplete={handleAnalysisComplete} />}
      {currentPage === 'results' && analysisResult && <ResultsPage result={analysisResult} onNewScan={() => setCurrentPage('upload')} />}
      {currentPage === 'about' && <AboutPage />}
    </div>
  )
}

export default App
