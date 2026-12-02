import { useState } from 'react'
import './ProjectImage.css'

function ProjectImage({ src, alt, title, company, className = '' }) {
  const [hasError, setHasError] = useState(!src)

  if (hasError || !src) {
    return (
      <div className={`project-image-placeholder ${className}`} role="img" aria-label={alt || title}>
        <div className="placeholder-grid" />
        <div className="placeholder-content">
          {company && <span className="placeholder-company">{company}</span>}
          <span className="placeholder-title">{title || alt}</span>
          <span className="placeholder-hint">Project Preview Placeholder</span>
        </div>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setHasError(true)}
    />
  )
}

export default ProjectImage
