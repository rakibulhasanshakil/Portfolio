import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import "../CSS/Home.css"
import '../index.css' 


// 🖼️ Import Assets
import photo from '../../public/Me/Shakil-profile.jpg'
import githubLogo from '../../public/github.png'
import linkedinLogo from '../../public/linkedin.png'
import gmailLogo from '../../public/gmail.png'
import whatsappLogo from '../../public/whatsapp.png'
import instagramLogo from '../../public/insta.png'
import facebookLogo from '../../public/facebook.png'

export default function Home() {
  const professions = [
    'Researcher',
    'Iot Developer',
    'Data Analyst',
    'Academician',
    'Full-Stack Machine Learning Engineer',
  ]

  const quickLinks = [
    { img: githubLogo, title: 'GitHub', link: 'https://github.com/rakibulhasanshakil' },
    { img: linkedinLogo, title: 'LinkedIn', link: 'https://www.linkedin.com/in/rakibul-hasan-shakil/' },
    { img: gmailLogo, title: 'Email', link: 'mailto:hasanshakilr@gmail.com' },
    { img: whatsappLogo, title: 'WhatsApp', link: 'https://wa.me/+8801959995961' },
    { img: instagramLogo, title: 'Instagram', link: 'https://www.instagram.com/_rh_shakil_/' },
    { img: facebookLogo, title: 'Facebook', link: 'https://www.facebook.com/share/17ih9VcSCw/' },
  ]

  return (
    <section className="home-section">
      {/* Typing Effect Styles */}
      <style>
        {`
          @keyframes typing { from { width: 0; } to { width: 100%; } }
          @keyframes blink { 50% { border-color: transparent; } }
        `}
      </style>

      {/* Top Section: Photo + Info */}
      <div className="home-top">
        {/* Left: Glowing Photo */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="photo-container"
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="photo-ring"
          />
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="photo-frame"
          >
            <motion.img
              src={photo}
              alt="Rakibul Hasan Shakil"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="profile-photo"
            />
          </motion.div>
        </motion.div>

        {/* Right: Info Section */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="home-info"
        >
          <h1 className="home-title">
            Hi, I’m{' '}
            <motion.span
              animate={{ backgroundPositionX: ['0%', '200%'] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
              className="home-name"
            >
              Rakibul Hasan Shakil
            </motion.span>
          </h1>

          {/* Typing Animated Text */}
          <p className="typing-effect">
            Full-Stack Machine Learning Engineer | Researcher | Data Analyst
          </p>

          <div className="home-cta">
            <Link to="/projects" className="btn">View projects <ArrowRight size={16} /></Link>
            <Link to="/contact" className="btn btn-ghost">Get in touch</Link>
          </div>

          {/* Profession Tags */}
          <motion.div className="profession-tags">
            {professions.map((role, i) => (
              <motion.div key={i} className="profession-tag">
                {role}
              </motion.div>
            ))}
          </motion.div>

          {/* Info Cards */}
          <motion.div className="info-cards">
            {[
              { label: '📍 Location', value: 'Bashundhara RA, Dhaka, Bangladesh' },
              { label: '💼 Expertise', value: 'Machine Learning, Data Analysis' },
              { label: '📧 Contact', value: 'hasanshakilr@gmail.com' },
            ].map((info, i) => (
              <motion.div key={i} whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 250 }} className="info-card">
                <strong>{info.label}</strong>
                <p>{info.value}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Quick Links */}
      <motion.div className="quick-links">
        <h2 className="quick-links-title">Connect with me</h2>
        <div className="quick-links-list">
          {quickLinks.map((item, i) => (
            <motion.a
              key={i}
              href={item.link}
              title={item.title}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 250 }}
              className="quick-link"
            >
              <motion.img
                src={item.img}
                alt={item.title}
                className="quick-link-img"
              />
            </motion.a>
          ))}
        </div>
      </motion.div>

    </section>
  )
}