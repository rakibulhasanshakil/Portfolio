import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import { Send } from "lucide-react";

import githubLogo from "../../public/github.png";
import linkedinLogo from "../../public/linkedin.png";
import gmailLogo from "../../public/gmail.png";
import whatsappLogo from "../../public/whatsapp.png";
import instagramLogo from "../../public/insta.png";
import facebookLogo from "../../public/facebook.png";

import "../CSS/Contact.css"
import '../index.css' 

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.contact || !form.subject || !form.message) {
      setStatus("⚠️ Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    const isEmail = emailPattern.test(form.contact);
    if (!isEmail && isNaN(form.contact)) {
      setStatus("⚠️ Please enter a valid email or phone number.");
      return;
    }

    setStatus("Sending...");

    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          contact_info: form.contact,
          user_email: isEmail ? form.contact : "",
          subject: form.subject,
          message: form.message,
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setStatus("✅ Message sent successfully!");
          setForm({ name: "", contact: "", subject: "", message: "" });
        },
        (error) => {
          console.error("FAILED...", error);
          const reason = error?.text || error?.message || "unknown error";
          setStatus(`❌ Failed to send (${error?.status ?? "?"}: ${reason}). Try again later.`);
        }
      );
  };

  const quickLinks = [
    { img: githubLogo, title: "GitHub", link: "https://github.com/rakibulhasanshakil" },
    { img: linkedinLogo, title: "LinkedIn", link: "https://www.linkedin.com/in/rakibul-hasan-shakil/" },
    { img: gmailLogo, title: "Email", link: "mailto:hasanshakilr@gmail.com" },
    { img: whatsappLogo, title: "WhatsApp", link: "https://wa.me/+8801959995961" },
    { img: instagramLogo, title: "Instagram", link: "https://www.instagram.com/_rh_shakil_/" },
    { img: facebookLogo, title: "Facebook", link: "https://www.facebook.com/share/17ih9VcSCw/" },
  ];


  return (
    <section className="container contact-section">
      <div className="contact-grid">
        <motion.div
          className="contact-intro"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-eyebrow">Contact</span>
          <h1 className="section-title">
            Let’s Connect & <span className="grad">Collaborate</span>
          </h1>
          <p className="section-subtitle">
            Whether it’s a new project, a collaboration, or just to say hi, I’d love to hear from you!
          </p>

          <a href="mailto:hasanshakilr@gmail.com" className="contact-email">
            hasanshakilr@gmail.com
          </a>

          <div className="contact-links">
            {quickLinks.map((item) => (
              <motion.a
                key={item.title}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
                title={item.title}
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 250 }}
              >
                <img src={item.img} alt={item.title} className="social-icon" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="card contact-form"
        >
          <div className="field-row">
            <label className="field">
              <span>Name</span>
              <input type="text" name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
            </label>
            <label className="field">
              <span>Email or phone</span>
              <input type="text" name="contact" placeholder="you@example.com" value={form.contact} onChange={handleChange} required />
            </label>
          </div>
          <label className="field">
            <span>Subject</span>
            <input type="text" name="subject" placeholder="What’s this about?" value={form.subject} onChange={handleChange} required />
          </label>
          <label className="field">
            <span>Message</span>
            <textarea name="message" placeholder="Your message..." value={form.message} onChange={handleChange} rows="6" required />
          </label>
          <motion.button type="submit" className="btn contact-btn" whileTap={{ scale: 0.98 }}>
            <Send size={16} /> Send Message
          </motion.button>

          {status && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="contact-status"
              role="status"
            >
              {status}
            </motion.p>
          )}
        </motion.form>
      </div>
    </section>
  );
}
