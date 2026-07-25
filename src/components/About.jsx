import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiCode, FiTarget, FiBookOpen } from 'react-icons/fi';

const About = () => {
  return (
    <section id="about" className="py-20 bg-dark-100/50">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-4"
      >
        <h2 className="section-title">About <span className="text-primary">Me</span></h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            <p className="text-gray-300 leading-relaxed">
              I'm a Computer Science graduate from Haramaya University with an outstanding 
              CGPA of 3.88/4.00. My journey in tech started with a passion for solving 
              complex problems and has evolved into a career focused on full-stack development.
            </p>
            <p className="text-gray-300 leading-relaxed">
              I specialize in building robust web applications using React, Django, and PostgreSQL. 
              My experience includes developing responsive websites, implementing authentication 
              systems, and creating REST APIs. I've also contributed to the department by teaching 
              Object-Oriented Programming to junior students.
            </p>
            <p className="text-gray-300 leading-relaxed">
              I'm passionate about cybersecurity, machine learning, and continuous learning. 
              My goal is to become a senior full-stack developer who can architect and build 
              complete web applications from concept to deployment.
            </p>
          </div>
          <div className="space-y-4">
            <div className="glass-card p-4 hover-glow">
              <div className="flex items-center gap-3 mb-2">
                <FiBookOpen className="w-5 h-5 text-primary" />
                <span className="font-semibold text-white">Education</span>
              </div>
              <p className="text-gray-400">BSc in Computer Science</p>
              <p className="text-sm text-gray-500">CGPA: 3.88/4.00</p>
            </div>
            <div className="glass-card p-4 hover-glow">
              <div className="flex items-center gap-3 mb-2">
                <FiCode className="w-5 h-5 text-primary" />
                <span className="font-semibold text-white">Experience</span>
              </div>
              <p className="text-gray-400">Web Development Intern</p>
              <p className="text-sm text-gray-500">Full-stack Projects</p>
            </div>
            <div className="glass-card p-4 hover-glow">
              <div className="flex items-center gap-3 mb-2">
                <FiTarget className="w-5 h-5 text-primary" />
                <span className="font-semibold text-white">Goal</span>
              </div>
              <p className="text-gray-400">Senior Full-stack Developer</p>
              <p className="text-gray-400">IT Technician</p>
              <p className="text-gray-400">System Administrator</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;