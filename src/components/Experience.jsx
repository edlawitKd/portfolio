import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar } from 'react-icons/fi';

const Experience = () => {
  const experiences = [
    {
      id: 1,
      title: 'Web Development Intern',
      company: 'SSG (Remote Sensing & Smartphone)',
      duration: '2024 - 2025',
      responsibilities: [
        'Developed a responsive web application website',
        'Implemented role-based authentication and content management',
        'Worked directly with department stakeholders to gather requirements'
      ]
    },
    {
      id: 2,
      title: 'Cybersecurity Club Member',
      company: 'Haramaya University',
      duration: '2024 - 2025',
      responsibilities: [
        'Represented university at National Cybersecurity Month program in Bahir Dar',
        'Participated in cybersecurity workshops and Capture the Flag (CTF) activities',
        'Designed hands-on CTF environments and network defense training simulations'
      ]
    },
    {
      id: 3,
      title: 'Student Union Executive',
      company: 'Haramaya University Students\' Union',
      duration: '2024 - 2026',
      responsibilities: [
        'Served in various positions within the Student Union',
        'Drove impactful student initiatives across the university',
        'Recognized by the University President for valuable contributions'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-4"
      >
        <h2 className="section-title">Professional <span className="text-primary">Experience</span></h2>
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-6 hover-glow"
            >
              <div className="flex flex-wrap justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{exp.title}</h3>
                  <p className="text-primary">{exp.company}</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400">
                  <FiCalendar className="w-4 h-4" />
                  <span>{exp.duration}</span>
                </div>
              </div>
              
              <ul className="list-disc list-inside text-gray-400 space-y-1">
                {exp.responsibilities.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;