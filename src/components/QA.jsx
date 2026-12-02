import Accordion from './Accordion'
import { personalInfo } from '../data/projects'
import './QA.css'

function QA() {
  return (
    <section id="about" className="qa-section">
      <div className="qa-container">
        <div className="qa-layout">
          <div className="qa-intro">
            <span className="section-tag">Background</span>
            <h2 className="section-title">Experience, Skills & Education</h2>
            <p className="qa-subtitle">
              A concise overview of my engineering background, technical stack, and past roles.
            </p>
          </div>

          <div className="qa-content">
            <Accordion
              title="Profile & Summary"
              content={`${personalInfo.bio} ${personalInfo.extendedBio}`}
              defaultOpen={true}
            />
            <Accordion title="Experience">
              <ul className="tech-list">
                <li><strong>Blink22 (Mar 2025 – Present):</strong> Senior Full-Stack Software Engineer — Leading engineering teams and shipping production platforms including Fajr Calendar and Robin AI Medical Scribe.</li>
                <li><strong>Goldman Sachs (Oct 2021 – Jan 2025):</strong> Full-Stack Software Engineer — Modernized WCAG 2.1 AA UI components for 12,000+ engineers and engineered an employee portal for 45,000+ users.</li>
                <li><strong>Blink22 (Mar 2019 – Oct 2021):</strong> Full-Stack Software Engineer — Built scalable platforms across mobility, fintech, healthcare, and e-commerce (Careem Bus, Atlas, Cassbana, HomeMeds, Mystore, PlusPlus).</li>
                <li><strong>Raptors LLC (Aug 2017 – Jan 2018):</strong> Junior Software Engineer — Built a native Android media app and a Ruby on Rails live-chat customer support portal.</li>
              </ul>
            </Accordion>
            <Accordion title="Technical Skills">
              <ul className="tech-list">
                <li><strong>Languages:</strong> TypeScript, JavaScript (ES6+), Python, SQL, Java, Ruby, HTML5, CSS3</li>
                <li><strong>Frontend:</strong> React, Vue.js, GraphQL, WCAG / ARIA Accessibility, Responsive UI Architecture</li>
                <li><strong>Backend & Databases:</strong> Node.js, NestJS, Express.js, Flask, .NET, Ruby on Rails, PostgreSQL, MongoDB, Redis, Microservices, REST APIs</li>
                <li><strong>Cloud, DevOps & Testing:</strong> AWS, Microsoft Azure, Firebase, Docker, CI/CD, Cypress, Git, Agile/Scrum, System Design</li>
              </ul>
            </Accordion>
            <Accordion
              title="Education"
              content={`${personalInfo.education.degree} — ${personalInfo.education.institution} (${personalInfo.education.location}, ${personalInfo.education.period}) · Grade: ${personalInfo.education.grade}`}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default QA
