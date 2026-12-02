import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Navigation, Keyboard } from 'swiper/modules'
import { projects } from '../data/projects'
import ProjectImage from './ProjectImage'
import 'swiper/css'
import 'swiper/css/pagination'
import './ProjectsSlider.css'

function ProjectsSlider() {
  const [prevEl, setPrevEl] = useState(null)
  const [nextEl, setNextEl] = useState(null)

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <div className="section-header-row">
          <div className="section-header">
            <span className="section-tag">Selected Work</span>
            <h2 className="section-title">Projects & Engineering Impact</h2>
            <p className="section-description">
              Production platforms, distributed APIs, and internal tools built across enterprise,
              client, and freelance engagements.
            </p>
          </div>

          <div className="slider-controls-desktop">
            <button
              ref={setPrevEl}
              type="button"
              className="slider-nav-btn"
              aria-label="Previous projects"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              ref={setNextEl}
              type="button"
              className="slider-nav-btn"
              aria-label="Next projects"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </div>
        </div>

        <div className="slider-wrapper">
          <Swiper
            grabCursor={true}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 1.35,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              1100: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            pagination={{
              clickable: true,
              el: '.projects-pagination',
            }}
            navigation={{
              prevEl,
              nextEl,
            }}
            keyboard={{ enabled: true }}
            modules={[Pagination, Navigation, Keyboard]}
            className="projects-swiper"
          >
            {projects.map((project) => (
              <SwiperSlide key={project.id}>
                <article className="project-card">
                  <Link to={`/project/${project.id}`} className="project-image-container">
                    <ProjectImage
                      src={project.image}
                      alt={project.title}
                      title={project.title}
                      company={project.company}
                      className="project-image"
                    />
                  </Link>

                  <div className="project-content">
                    <div className="project-meta">
                      <span className="project-year">{project.year}</span>
                      {project.company && (
                        <span className="project-company">{project.company}</span>
                      )}
                    </div>
                    <h3 className="project-title">
                      <Link to={`/project/${project.id}`}>{project.title}</Link>
                    </h3>
                    <p className="project-description">{project.shortDescription}</p>

                    <div className="project-tech">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span key={tech} className="tech-tag">{tech}</span>
                      ))}
                    </div>

                    <div className="project-card-footer">
                      <Link to={`/project/${project.id}`} className="view-details">
                        Case details
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                      </Link>
                      {project.liveUrl && (
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="external-link">
                          Live
                        </a>
                      )}
                      {project.githubUrl && (
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="external-link">
                          Source
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="projects-pagination" />
        </div>
      </div>
    </section>
  )
}

export default ProjectsSlider
