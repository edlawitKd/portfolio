import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiCode, FiDatabase, FiLayout, FiServer, FiTerminal, 
  FiGitBranch, FiLock, FiCloud 
} from 'react-icons/fi';

const Skills = () => {
  const skillsData = {
    Languages: {
      icon: <FiCode className="w-5 h-5 text-primary" />,
      items: ['Python', 'Java', 'JavaScript', 'C++', 'SQL']
    },
    Frontend: {
      icon: <FiLayout className="w-5 h-5 text-primary" />,
      items: ['React', 'Tailwind CSS', 'HTML5', 'CSS3']
    },
    Backend: {
      icon: <FiServer className="w-5 h-5 text-primary" />,
      items: ['Django', 'Django REST', 'REST APIs']
    },
    Database: {
      icon: <FiDatabase className="w-5 h-5 text-primary" />,
      items: ['PostgreSQL', 'SQLite']
    },
    Tools: {
      icon: <FiTerminal className="w-5 h-5 text-primary" />,
      items: ['Git', 'GitHub', 'Linux', 'VSCode']
    },
    Security: {
      icon: <FiLock className="w-5 h-5 text-primary" />,
      items: ['Cybersecurity', 'Network Security', 'CTF']
    }
  };

  return (
    <section id="skills" className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-4"
      >
        <h2 className="section-title">Technical <span className="text-primary">Skills</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skillsData).map(([category, { icon, items }]) => (
            <div key={category} className="glass-card p-6 hover-glow">
              <div className="flex items-center gap-3 mb-4">
                {icon}
                <h3 className="text-xl font-bold text-white">{category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1 bg-dark-200 text-gray-300 rounded-full text-sm border border-dark-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Skills;