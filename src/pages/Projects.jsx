import React from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import '../CSS/projects.css'


const PROJECTS = [
  {
    title: 'IoT-enabled Crop Recommendation System using Machine Learning',
    desc: 'Designed and implemented a machine learning model that predicts optimal crop cultivation from real-time environmental sensor data (temperature, humidity, soil pH, rainfall patterns). Engineered a feature extraction and optimization pipeline, improving model accuracy through systematic feature selection and dimensionality reduction, and integrated IoT sensors with a cloud-based data processing pipeline for real-time decision support in precision agriculture.',
    ss: '/Me/Methodology.png',
    tech: ['IoT Sensors', 'Machine Learning', 'Smart Agriculture', 'Python', 'Firebase'],
    code: '--'
  },
  {
    title: 'Doctor HUB: Secure Patient-Doctor Communication Platform',
    desc: 'Architected and developed a secure real-time chat module with end-to-end encryption for confidential patient-physician communication. Implemented automated appointment booking and scheduling with physician availability prediction based on historical appointment patterns, plus an admin dashboard for appointment management, patient record tracking, and communication analytics.',
    ss: '/Me/Doctor.png',
    tech: ['Java', 'Real-Time Communication', 'Healthcare IT', 'MySQL'],
    code: 'https://github.com/rakibulhasanshakil/Health-Guide'
  },
  {
    title: 'Autonomous Floor Cleaning Robot',
    desc: 'Engineered an autonomous floor-cleaning robot using an ESP32 microcontroller with integrated motor control via L298N drivers for brush and wheel actuation. Implemented real-time obstacle detection and avoidance using IR and ultrasonic sensors. Accepted for presentation at the International Conference on Electronics and Informatics (ICEI 2026).',
    ss: '/Me/cleaner.jpg',
    tech: ['ESP32', 'Arduino', 'Embedded Systems', 'Sensor Integration', 'L298N Motor Driver'],
    code: '--'
  },
  {
    title: 'Hotel Management System',
    desc: 'An end-to-end booking management platform with an interactive reservation and billing interface and automated invoice generation, an admin dashboard for room availability, customer records and payment tracking, and improved UI/UX for faster navigation and smoother check-in/out workflows.',
    ss: '/Me/HMS.jpeg',
    tech: ['HTML', 'CSS', 'PHP', 'JavaScript', 'MySQL'],
    code: 'https://github.com/rakibulhasanshakil/summer-wbt-2025/tree/main/Hotel_Management_System'
  },
  {
    title: 'Dhaka Subway Reservation System',
    desc: 'A metro ticketing, scheduling and seat reservation system with a ticket-selling interface supporting dynamic pricing, a smart seat assignment algorithm that prevents overbooking, and printable digital tickets with QR verification.',
    ss: '/Me/Sub.png',
    tech: ['C#', '.NET Framework', 'MySQL'],
    code: 'https://github.com/rakibulhasanshakil/DSRS'
  },
  {
    title: 'Sea Port Simulation (Computer Graphics)',
    desc: 'Created an interactive Sea Port environment using C++ and OpenGL featuring real-time rendering of Day, Night and Rain atmospheric modes.',
    ss: '/Me/port.jpg',
    tech: ['C++', 'OpenGL', 'GLUT'],
    code: 'https://github.com/rakibulhasanshakil/Sea-Port-View'
  },
]

export default function Projects() {
  const hasLink = (url) => url && url !== '--'

  return (
    <motion.section
      className="container"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      id="projects"
    >
      <header className="section-header">
        <span className="section-eyebrow">Selected work</span>
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">
          A collection of my major projects, showcasing my skills in web development, software engineering, and machine learning with IoT.
        </p>
      </header>

      <div className="projects-grid">
        {PROJECTS.map((p, idx) => (
          <motion.article
            key={p.title}
            className="project-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: (idx % 3) * 0.08 }}
            viewport={{ once: true }}
          >
            <div className="project-thumb">
              <img src={p.ss} alt={p.title} loading="lazy" />
            </div>

            <div className="project-body">
              <h3 className="project-title">{p.title}</h3>
              <p className="project-desc">{p.desc}</p>

              <div className="project-tech">
                {p.tech.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>

              {(hasLink(p.code) || hasLink(p.live)) && (
                <div className="project-actions">
                  {hasLink(p.code) && (
                    <a href={p.code} target="_blank" rel="noreferrer" className="btn btn-ghost">
                      <Github size={15} /> Code
                    </a>
                  )}
                  {hasLink(p.live) && (
                    <a href={p.live} target="_blank" rel="noreferrer" className="btn">
                      <ExternalLink size={15} /> Live
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  )
}
