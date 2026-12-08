import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "./Skills.css";

const SKILLS = [
  { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "C", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },
  { name: "C++", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg" },
  { name: "C#", logo: "https://logodix.com/logo/773626.png" },
  { name: ".Net", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvyg_gJ4zw1fQTH98RxTvYRXfLKuZea76zxg&s" },
  { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "HTML", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },
  { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "PostgreSql", logo: "https://upload.wikimedia.org/wikipedia/commons/a/ad/Logo_PostgreSQL.png" },
  { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "Github", logo: "https://github.githubassets.com/assets/GitHub-Mark-ea2971cee799.png" },
  { name: ".Net MVC", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRzz_LbnXUMmNU9kVlAYl8I7K9EozCNnE-ww&s" },
  { name: "TypeScript", logo: "https://user-images.githubusercontent.com/12243763/33518868-6e2595c4-d76a-11e7-8260-31b4e8110c93.png" },
  { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Next.js", logo: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Nextjs-logo.svg" },
  { name: "Nest.js", logo: "https://nestjs.com/img/logo_text.svg" },
];

const ROWS = [
  [
    { title: "Programming Languages", items: ["Python", "C++", "C#", "Java", "PHP"] },
    { title: "Web Technologies", items: ["HTML", "CSS", "JavaScript", "React", "Nextjs", "Nodejs",] },
    { title: "Databases & Tools", items: ["MySQL", "PostgreSQL", "Git", "Jira", "Github", ] },
    { title: "Frameworks & Libraries", items: ["MVC .Net", "React.js", ".Net Core", "Bootstrap", "Nest.ts"] },
  ],
  [
    {
      title: "Core Concepts",
      items: [
        "Data Structures & Algorithms",
        "Machine Learning",
        "Deep Learning",
        "Object-Oriented Programming (OOP)",
        "Database Management",
        "Web Development",
        "IoT Fundamentals",
        "Embedded Systems",
      ],
    },
    {
      title: "Soft Skills",
      items: ["Cloud Computing", "Teamwork", "Problem Solving", "Creativity", "Adaptability", "Communication"],
    },
  ],
];

export default function Skills() {
  const stageRef = useRef();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const circles = Array.from(stage.querySelectorAll(".skill-circle"));
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    const n = circles.length;

    // Jittered grid: one orb per cell, randomly offset inside it, so orbs
    // look scattered but never overlap.
    const cols = Math.ceil(Math.sqrt((n * W) / H));
    const rows = Math.ceil(n / cols);
    const cellW = W / cols;
    const cellH = H / rows;
    const cells = Array.from({ length: cols * rows }, (_, i) => i)
      .sort(() => Math.random() - 0.5)
      .slice(0, n);

    const anims = circles.map((circle, i) => {
      const size = circle.offsetWidth;
      const drift = Math.max(0, Math.min(cellW, cellH) - size) / 2 * 0.6;
      const col = cells[i] % cols;
      const row = Math.floor(cells[i] / cols);
      const slackX = Math.max(0, cellW - size - drift * 2);
      const slackY = Math.max(0, cellH - size - drift * 2);
      const x = col * cellW + drift + Math.random() * slackX;
      const y = row * cellH + drift + Math.random() * slackY;
      circle.style.left = `${x}px`;
      circle.style.top = `${y}px`;

      const dx = (Math.random() - 0.5) * 2 * drift;
      const dy = (Math.random() - 0.5) * 2 * drift;
      return circle.animate(
        [{ translate: "0 0" }, { translate: `${dx}px ${dy}px` }],
        {
          duration: 5000 + Math.random() * 2000,
          direction: "alternate",
          iterations: Infinity,
          easing: "ease-in-out",
        }
      );
    });
    return () => anims.forEach((a) => a.cancel());
  }, []);

  return (
    <section className="container skills-container" id="skills">
      <motion.header
        className="section-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="section-eyebrow">Toolbox</span>
        <h2 className="section-title">My Skills</h2>
        <p className="section-subtitle">
          Technical expertise blended with creativity. Explore my core competencies below.
        </p>
      </motion.header>

      {/* Floating orbs */}
      <motion.div
        className="skills-stage"
        ref={stageRef}
        initial={{ opacity: 0, scale: 0.97 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {SKILLS.map((s, i) => (
          <motion.div
            key={s.name}
            className="skill-circle"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05, duration: 0.5, ease: "easeOut" }}
            whileHover={{ scale: 1.18 }}
          >
            <img src={s.logo} alt="" loading="lazy" />
            <span>{s.name}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Skill groups */}
      <div className="skills-table">
        {ROWS.flat().map((col, i) => (
          <motion.div
            key={col.title}
            className={`skill-box ${col.items.length > 6 ? "skill-box--wide" : ""}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: (i % 4) * 0.06 }}
          >
            <h3>{col.title}</h3>
            <div className="skill-items">
              {col.items.map((item) => (
                <span key={item} className="chip">{item}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
