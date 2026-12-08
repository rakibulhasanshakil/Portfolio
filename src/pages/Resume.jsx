import React from "react";
import { motion } from "framer-motion";
import {
  Download, MapPin, Mail, Phone, Github, Linkedin, GraduationCap, Briefcase,
  Wrench, FlaskConical, BookOpen, Award, BadgeCheck, Languages,
} from "lucide-react";
import "../CSS/Resume.css";

const CV = "/Me/RAKIBUL_HASAN_SHAKIL_CV.pdf";

const RESEARCH_INTERESTS = [
  "Data Analysis & Feature Engineering",
  "Explainable AI (XAI) & Model Interpretability",
  "Fairness-Aware ML & Bias Mitigation",
  "Deep Learning for Biomedical Signals",
  "Fraud & Anomaly Detection",
  "IoT-Enabled Embedded Intelligence",
  "Trustworthy & Responsible AI",
];

const EDUCATION = [
  {
    title: "B.Sc. in Computer Science and Engineering",
    place: "American International University-Bangladesh (AIUB), Dhaka",
    year: "April 2026",
    score: "CGPA: 3.78 / 4.00 · Cum Laude (Bronze Medal)",
  },
  { title: "Higher Secondary Certificate (HSC)", place: "BAF Shaheen College, Chittagong", year: "2021", score: "GPA: 5.00 / 5.00" },
  { title: "Secondary School Certificate (SSC)", place: "Railway Public High School", year: "2019", score: "GPA: 4.89 / 5.00" },
];

const EXPERIENCE = [
  {
    role: "Research Associate",
    org: "Smile Care Limited, Dhaka, Bangladesh",
    period: "Oct 2025 – Feb 2026",
    points: [
      "Conducted empirical research on Machine Learning and Explainable AI (XAI) for fraud detection in large-scale credit card transaction datasets, currently under peer review.",
      "Developed a fairness-aware evaluation framework for mitigating demographic bias in ECG signal classification models.",
      "Analyzed and preprocessed large-scale clinical and transactional datasets (>100K records) with cleaning, normalization and feature extraction.",
      "Collaborated with interdisciplinary teams to design experimental protocols, validate findings and prepare manuscripts.",
      "Implemented ML and DL algorithms (Random Forest, XGBoost, CNN, LSTM) with comparative performance and interpretability analysis.",
    ],
  },
  {
    role: "Student Assistant",
    org: "Department of Computer Science, AIUB",
    period: "Oct 2025 – Feb 2026",
    points: [
      "Provided academic mentorship and administrative support to undergraduate students on course registration, academic requirements and program inquiries.",
      "Assisted faculty members with course coordination, student record management and academic documentation.",
    ],
  },
];

const PUBLICATIONS = [
  {
    title: "A Comparative Analysis of Machine Learning, Deep Learning, and Explainable AI Models for Fraud Detection in Large-Scale Credit Card Transactions",
    note: "Algorithm performance, interpretability trade-offs, and scalability considerations for real-world deployment.",
  },
  {
    title: "Fairness-Aware Evaluation and Mitigation of Demographic Bias in ECG Classification",
    note: "Algorithmic fairness and bias detection in medical AI systems, with implications for equitable healthcare deployment.",
  },
  {
    title: "Development and Implementation of an Arduino-based Floor Cleaning Robot",
    note: "International Conference on Electronics and Informatics (ICEI 2026), Atomic Energy Centre, Dhaka, Bangladesh.",
  },
];

const PROJECTS = [
  { name: "IoT-enabled Crop Recommendation System using ML", tags: "IoT Sensors · ML · Smart Agriculture" },
  { name: "Doctor HUB: Secure Patient-Doctor Communication Platform", tags: "Java · Real-Time Communication · Healthcare IT" },
  { name: "Autonomous Floor Cleaning Robot", tags: "ESP32 · Arduino · Embedded Systems" },
  { name: "Hotel Management System", tags: "HTML · CSS · PHP · JavaScript" },
  { name: "Dhaka Subway Reservation System", tags: "C# · Ticketing & Seat Reservation" },
];

const COMPETENCIES = [
  { group: "Programming Languages", items: ["Python", "Java", "C++", "C#", "JavaScript", "PHP"] },
  { group: "Machine Learning", items: ["TensorFlow", "Scikit-Learn", "XGBoost", "Random Forest", "Neural Networks", "CNN", "LSTM"] },
  { group: "Data Science", items: ["Data Analytics", "Feature Engineering", "Statistical Analysis", "NumPy", "Pandas", "Matplotlib", "Data Visualization"] },
  { group: "AI & Advanced Topics", items: ["Explainable AI (XAI)", "NLP", "Fairness & Bias Mitigation", "Anomaly Detection"] },
  { group: "Embedded Systems", items: ["Arduino", "ESP32", "Sensor Integration", "Real-Time Systems", "Motor Control"] },
  { group: "Web Technologies", items: [".NET Core", "HTML/CSS", "REST APIs", "SQL", "NoSQL"] },
];

const AWARDS = [
  { title: "Cum Laude (Bronze Medal)", detail: "American International University-Bangladesh" },
  { title: "Dean's Award for Academic Excellence", detail: "Fall 22-23, Spring 22-23, Fall 23-24, Fall 24-25, Fall 25-26 · AIUB" },
];

const CERTIFICATIONS = [
  { title: "NSDA Bangladesh Certification", detail: "Professional Development in Soft Skills and Communication" },
  { title: "Graphics Design Certification", detail: "Digital Design and UI/UX Principles" },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.5, delay },
});

export default function Resume() {
  return (
    <section className="container resume">
      <motion.header className="section-header resume-header" {...fadeUp(0)}>
        <div>
          <span className="section-eyebrow">Curriculum vitae</span>
          <h2 className="section-title">Resume</h2>
          <p className="section-subtitle">A quick glance at my journey.</p>
        </div>
        <a href={CV} download className="btn">
          <Download size={16} /> Download CV
        </a>
      </motion.header>

      {/* Profile */}
      <motion.div className="card resume-profile" {...fadeUp(0.1)}>
        <div className="resume-id">
          <h3>RAKIBUL HASAN SHAKIL</h3>
          <p className="resume-degree">
            B.Sc. in Computer Science and Engineering<br />American International University-Bangladesh
          </p>
          <ul className="resume-contact">
            <li><MapPin size={15} /> Dhaka, Bangladesh</li>
            <li><Mail size={15} /> hasanshakilr@gmail.com</li>
            <li><Phone size={15} /> +88 01959995961</li>
          </ul>
          <div className="resume-socials">
            <a href="https://github.com/rakibulhasanshakil" target="_blank" rel="noreferrer" className="btn btn-ghost">
              <Github size={15} /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/rakibul-hasan-shakil/" target="_blank" rel="noreferrer" className="btn btn-ghost">
              <Linkedin size={15} /> LinkedIn
            </a>
          </div>
        </div>

        <div className="resume-summary">
          <strong>Research Interests</strong>
          <div className="resume-skills">
            {RESEARCH_INTERESTS.map((r) => <span key={r} className="chip">{r}</span>)}
          </div>
        </div>
      </motion.div>

      <div className="resume-grid">
        {/* Education */}
        <motion.div className="card resume-block" {...fadeUp(0.1)}>
          <h4><GraduationCap size={18} /> Academic Background</h4>
          <ol className="timeline">
            {EDUCATION.map((e) => (
              <li key={e.title}>
                <div className="timeline-head">
                  <strong>{e.title}</strong>
                  <span className="timeline-year">{e.year}</span>
                </div>
                <span className="muted">{e.place}</span>
                <span className="timeline-score">{e.score}</span>
              </li>
            ))}
          </ol>
        </motion.div>

        <div className="resume-side">
          {/* Awards */}
          <motion.div className="card resume-block" {...fadeUp(0.15)}>
            <h4><Award size={18} /> Awards &amp; Achievements</h4>
            <ul className="resume-list">
              {AWARDS.map((a) => (
                <li key={a.title}><strong>{a.title}</strong><span className="muted">{a.detail}</span></li>
              ))}
            </ul>
          </motion.div>

          {/* Certifications */}
          <motion.div className="card resume-block" {...fadeUp(0.2)}>
            <h4><BadgeCheck size={18} /> Certifications &amp; Training</h4>
            <ul className="resume-list">
              {CERTIFICATIONS.map((c) => (
                <li key={c.title}><strong>{c.title}</strong><span className="muted">{c.detail}</span></li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Research experience */}
      <motion.div className="card resume-block resume-section" {...fadeUp(0.1)}>
        <h4><FlaskConical size={18} /> Research Experience</h4>
        <div className="experience-grid">
          {EXPERIENCE.map((x) => (
            <div key={x.role} className="experience">
              <div className="timeline-head">
                <strong>{x.role}</strong>
                <span className="timeline-year">{x.period}</span>
              </div>
              <span className="experience-org">{x.org}</span>
              <ul className="experience-points">
                {x.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Publications */}
      <motion.div className="card resume-block resume-section" {...fadeUp(0.1)}>
        <h4><BookOpen size={18} /> Publications &amp; Conference Presentations</h4>
        <ol className="publications">
          {PUBLICATIONS.map((p) => (
            <li key={p.title}>
              <strong>“{p.title}”</strong>
              <span className="muted">{p.note}</span>
            </li>
          ))}
        </ol>
      </motion.div>

      <div className="resume-grid">
        {/* Competencies */}
        <motion.div className="card resume-block" {...fadeUp(0.1)}>
          <h4><Wrench size={18} /> Technical Competencies</h4>
          <div className="competencies">
            {COMPETENCIES.map((c) => (
              <div key={c.group} className="competency">
                <span className="competency-label">{c.group}</span>
                <div className="resume-skills">
                  {c.items.map((s) => <span key={s} className="chip">{s}</span>)}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="resume-side">
          {/* Projects */}
          <motion.div className="card resume-block" {...fadeUp(0.15)}>
            <h4><Briefcase size={18} /> Major Academic Projects</h4>
            <ol className="resume-projects">
              {PROJECTS.map((p) => (
                <li key={p.name}>
                  <strong>{p.name}</strong>
                  <span className="muted">{p.tags}</span>
                </li>
              ))}
            </ol>
          </motion.div>

          {/* Languages */}
          <motion.div className="card resume-block" {...fadeUp(0.2)}>
            <h4><Languages size={18} /> Languages</h4>
            <div className="resume-skills">
              <span className="chip">English</span>
              <span className="chip">Bangla</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* PDF viewer */}
      <motion.div className="resume-pdf" {...fadeUp(0.1)}>
        <iframe src={CV} title="RAKIBUL HASAN SHAKIL's CV" />
      </motion.div>
    </section>
  );
}
