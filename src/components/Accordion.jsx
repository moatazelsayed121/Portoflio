import './Accordion.css'
import {useState} from 'react'
import { motion } from 'framer-motion'

function Accordion({ title, content, children }) {
  const [isOpen, setIsOpen] = useState(false)

  const handleClick = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className="accordion-container">
      <h1 className={`accordion-title ${isOpen ? 'open' : ''}`} onClick={handleClick}>{title}</h1>
      {isOpen && (
        <motion.div className="accordion-content" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          {children || content}
        </motion.div>
      )}
    </div>
  )
}

export default Accordion