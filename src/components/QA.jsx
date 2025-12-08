import { motion } from 'framer-motion'
import Accordion from './Accordion'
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
          <Accordion title="Who are you?" content="I’m a Full Stack Developer specializing in React.js, Node.js, and AWS. I build reliable, scalable, and secure applications end-to-end" />
          <Accordion title="What technologies are you best at?">
            <ul className="tech-list">
              <li><strong>Frontend:</strong> Javascript, React.js, Redux, Testing Library, Next.js</li>
              <li><strong>Backend:</strong> Node.js, Express, NestJS, Python</li>
              <li><strong>Cloud:</strong> AWS (Lambda, S3, CloudFront, DynamoDB, RDS), Azure</li>
              <li><strong>Other:</strong> PostgreSQL, Docker, CI/CD, REST APIs, GraphQL</li>
            </ul>
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}

export default QA

