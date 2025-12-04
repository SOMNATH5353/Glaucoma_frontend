import { useState } from 'react'
import './UploadPage.css'

interface UploadPageProps {
  onAnalysisComplete: (result: any) => void
}

export default function UploadPage({ onAnalysisComplete }: UploadPageProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith('image/')) {
      handleImageUpload(file)
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleImageUpload(file)
    }
  }

  const handleImageUpload = (file: File) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleAnalyze = () => {
    setIsAnalyzing(true)
    
    setTimeout(() => {
      const mockResult = {
        hasGlaucoma: Math.random() > 0.5,
        confidence: 85 + Math.random() * 13,
        cdr: 0.3 + Math.random() * 0.4,
        imageUrl: uploadedImage || ''
      }
      
      setIsAnalyzing(false)
      onAnalysisComplete(mockResult)
    }, 3000)
  }

  return (
    <div className="upload-page">
      <div className="upload-container">
        <h1 className="page-title gradient-text">Upload Fundus Image</h1>
        <p className="page-subtitle">
          Upload a clear fundus photograph for AI-powered glaucoma analysis
        </p>

        {!uploadedImage ? (
          <div
            className={`upload-zone card glass ${isDragging ? 'dragging' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <div className="upload-icon">📤</div>
            <h3>Drag & Drop Your Image</h3>
            <p>or</p>
            <label className="btn btn-primary">
              Browse Files
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
              />
            </label>
            <p className="upload-hint">Supports: JPG, PNG (Max 10MB)</p>
          </div>
        ) : (
          <div className="preview-container">
            <div className="image-preview card">
              <img src={uploadedImage} alt="Uploaded fundus" />
              {isAnalyzing && (
                <div className="analyzing-overlay">
                  <div className="analyzing-spinner"></div>
                  <div className="analyzing-text">Analyzing...</div>
                  <div className="analyzing-progress">
                    <div className="progress-bar"></div>
                  </div>
                </div>
              )}
            </div>
            
            {!isAnalyzing && (
              <div className="preview-actions">
                <button 
                  className="btn btn-secondary"
                  onClick={() => setUploadedImage(null)}
                >
                  Upload Different Image
                </button>
                <button 
                  className="btn btn-primary glow"
                  onClick={handleAnalyze}
                >
                  Analyze Image →
                </button>
              </div>
            )}
          </div>
        )}

        <div className="upload-info">
          <div className="info-card card">
            <div className="info-icon">ℹ️</div>
            <div>
              <h4>Image Guidelines</h4>
              <ul>
                <li>Use clear, well-lit fundus photographs</li>
                <li>Ensure the optic disc is clearly visible</li>
                <li>Avoid blurry or low-quality images</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
