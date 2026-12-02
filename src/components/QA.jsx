import { motion } from 'framer-motion'
import Accordion from './Accordion'
import { personalInfo } from '../data/projects'
import './QA.css'

function QA() {
  return (
    <section className="qa-section">
      <div className="qa-background">
        <div className="gradient-orb qa-orb"></div>
      </div>
      
      <div className="qa-container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="section-tag">Q/A</span>
          <h2 className="section-title">Common questions and answers</h2>
        </motion.div>

        <motion.div 
          className="qa-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Accordion
            title="Who are you?"
            content={`${personalInfo.bio} ${personalInfo.extendedBio}`}
          />
          <Accordion title="What technologies are you best at?">
            <ul className="tech-list">
              <li><strong>Languages:</strong> TypeScript, JavaScript (ES6+), Python, SQL, Java, Ruby, HTML5, CSS3</li>
              <li><strong>Frontend:</strong> React, Vue.js, GraphQL, WCAG / ARIA Accessibility, Responsive UI Architecture</li>
              <li><strong>Backend & Databases:</strong> Node.js, NestJS, Express.js, Flask, .NET, Ruby on Rails, PostgreSQL, MongoDB, Redis, Microservices, REST APIs</li>
              <li><strong>Cloud, DevOps & Testing:</strong> AWS, Microsoft Azure, Firebase, Docker, CI/CD, Cypress, Git, Agile/Scrum, System Design</li>
            </ul>
          </Accordion>
          <Accordion title="Where have you worked?">
            <ul className="tech-list">
              <li><strong>Blink22 (Mar 2025 – Present):</strong> Senior Full-Stack Software Engineer — Leading engineering teams and shipping production platforms including Fajr Calendar and Robin AI Medical Scribe.</li>
              <li><strong>Goldman Sachs (Oct 2021 – Jan 2025):</strong> Full-Stack Software Engineer — Modernized WCAG 2.1 AA UI components for 12,000+ engineers and engineered an employee portal for 45,000+ users.</li>
              <li><strong>Blink22 (Mar 2019 – Oct 2021):</strong> Full-Stack Software Engineer — Built scalable platforms across mobility, fintech, healthcare, and e-commerce (Careem Bus, Atlas, Cassbana, HomeMeds, Mystore, PlusPlus).</li>
              <li><strong>Raptors LLC (Aug 2017 – Jan 2018):</strong> Junior Software Engineer — Built a native Android media app and a Ruby on Rails live-chat customer support portal.</li>
            </ul>
          </Accordion>
          <Accordion
            title="What is your educational background?"
            content={`${personalInfo.education.degree} from ${personalInfo.education.institution} (${personalInfo.education.location}, ${personalInfo.education.period}) — Grade: ${personalInfo.education.grade}.`}
          />
        </motion.div>
      </div>
    </section>
  )
}

export default QA
