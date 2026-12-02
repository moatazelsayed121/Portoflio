import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { projects } from '../data/projects'
import ProjectImage from '../components/ProjectImage'
import './ProjectDetail.css'

function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = projects.find(p => p.id === parseInt(id))

  if (!project) {
    return (
      <div className="project-not-found">
        <h1>Project Not Found</h1>
        <p>The project you're looking for doesn't exist.</p>
        <Link to="/" className="btn btn-primary">Go Back Home</Link>
      </div>
    )
  }

  const currentIndex = projects.findIndex(p => p.id === parseInt(id))
  const prevProject = projects[currentIndex - 1]
  const nextProject = projects[currentIndex + 1]

  return (
    <div className="project-detail">
      <div className="project-detail-background">
        <div className="gradient-orb detail-orb-1"></div>
        <div className="gradient-orb detail-orb-2"></div>
      </div>
      
      <motion.div 
        className="project-detail-container"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <motion.button 
          onClick={() => navigate(-1)} 
          className="back-button"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back
        </motion.button>

        <motion.div 
          className="project-hero"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className="project-hero-content">
            <div className="project-badges-row">
              <span className="project-year-badge">{project.year}</span>
              {project.company && (
                <span className="project-company-badge">{project.company}</span>
              )}
            </div>
            <h1 className="project-detail-title">{project.title}</h1>
            {project.role && (
              <p className="project-detail-role">{project.role}</p>
            )}
            <p className="project-detail-short">{project.shortDescription}</p>
            
            <div className="project-detail-tech">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag-large">{tech}</span>
              ))}
            </div>
            
            {(project.liveUrl || project.githubUrl) && (
              <div className="project-detail-links">
                {project.liveUrl && (
                  <a 
                    href={project.liveUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-primary"
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      <polyline points="15 3 21 3 21 9" />
                      <line x1="10" y1="14" x2="21" y2="3" />
                    </svg>
                    View Live Site
                  </a>
                )}
                {project.githubUrl && (
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                    </svg>
                    View Source
                  </a>
                )}
              </div>
            )}
          </div>
        </motion.div>

        <motion.div 
          className="project-image-showcase"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <ProjectImage
            src={project.image}
            alt={project.title}
            title={project.title}
            company={project.company}
            className="showcase-image"
          />
        </motion.div>

        <motion.div 
          className="project-description-section"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h2 className="description-title">About This Project</h2>
          <p className="description-text">{project.fullDescription}</p>
        </motion.div>

        <motion.div 
          className="project-navigation"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {prevProject ? (
            <Link to={`/project/${prevProject.id}`} className="nav-project prev">
              <span className="nav-label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
                Previous Project
              </span>
              <span className="nav-title">{prevProject.title}</span>
            </Link>
          ) : <div />}
          
          {nextProject ? (
            <Link to={`/project/${nextProject.id}`} className="nav-project next">
              <span className="nav-label">
                Next Project
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
              <span className="nav-title">{nextProject.title}</span>
            </Link>
          ) : <div />}
        </motion.div>
      </motion.div>
    </div>
  )
}

export default ProjectDetail
