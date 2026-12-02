import { useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { projects } from '../data/projects'
import ProjectImage from '../components/ProjectImage'
import './ProjectDetail.css'

function ProjectDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const project = projects.find(p => p.id === parseInt(id))

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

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
      <div className="project-detail-container">
        <button onClick={() => navigate(-1)} className="back-button" type="button">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
          Back to projects
        </button>

        <header className="project-hero">
          <div className="project-meta-bar">
            {project.company && (
              <div className="detail-meta-item">
                <span className="detail-meta-label">Organization</span>
                <span className="detail-meta-value">{project.company}</span>
              </div>
            )}
            {project.role && (
              <div className="detail-meta-item">
                <span className="detail-meta-label">Role</span>
                <span className="detail-meta-value">{project.role}</span>
              </div>
            )}
            <div className="detail-meta-item">
              <span className="detail-meta-label">Timeline</span>
              <span className="detail-meta-value">{project.year}</span>
            </div>
          </div>

          <h1 className="project-detail-title">{project.title}</h1>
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
                  View Source
                </a>
              )}
            </div>
          )}
        </header>

        <div className="project-image-showcase">
          <ProjectImage
            src={project.image}
            alt={project.title}
            title={project.title}
            company={project.company}
            className="showcase-image"
          />
        </div>

        <section className="project-description-section">
          <h2 className="description-title">Overview & Impact</h2>
          <p className="description-text">{project.fullDescription}</p>
        </section>

        <nav className="project-navigation" aria-label="Project navigation">
          {prevProject ? (
            <Link to={`/project/${prevProject.id}`} className="nav-project prev">
              <span className="nav-label">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M19 12H5M12 19l-7-7 7-7"/>
                </svg>
                Previous
              </span>
              <span className="nav-title">{prevProject.title}</span>
            </Link>
          ) : <div />}

          {nextProject ? (
            <Link to={`/project/${nextProject.id}`} className="nav-project next">
              <span className="nav-label">
                Next
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
              <span className="nav-title">{nextProject.title}</span>
            </Link>
          ) : <div />}
        </nav>
      </div>
    </div>
  )
}

export default ProjectDetail
