import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiShield, FiCode, FiBookOpen, FiUsers } from 'react-icons/fi';

const Certificates = () => {
  const certificates = [
    {
      id: 1,
      title: 'Programming Fundamentals',
      issuer: 'Udacity',
      icon: <FiCode className="w-8 h-8 text-primary" />,
      date: 'September 2024'
    },
    {
      id: 2,
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco Networking Academy',
      icon: <FiShield className="w-8 h-8 text-primary" />,
      date: '2024'
    },
    {
      id: 3,
      title: 'Special Academic Excellence Award',
      issuer: 'Haramaya University',
      icon: <FiAward className="w-8 h-8 text-primary" />,
      date: 'June 2026'
    },
    {
      id: 4,
      title: 'Certificate of Appreciation',
      issuer: 'Haramaya University President',
      icon: <FiUsers className="w-8 h-8 text-primary" />,
      date: 'June 2026'
    },
    {
      id: 5,
      title: 'Entrepreneurship Training',
      issuer: 'Haramaya University',
      icon: <FiBookOpen className="w-8 h-8 text-primary" />,
      date: 'December 2024'
    }
  ];

  return (
    <section id="certificates" className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-4"
      >
        <h2 className="section-title">Certificates & <span className="text-primary">Honors</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-6 hover-glow flex items-start gap-4"
            >
              <div className="p-3 bg-primary/10 rounded-lg border border-primary/20 flex-shrink-0">
                {cert.icon}
              </div>
              <div>
                <h3 className="font-bold text-white">{cert.title}</h3>
                <p className="text-sm text-primary">{cert.issuer}</p>
                <p className="text-xs text-gray-500 mt-1">{cert.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Certificates;