import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiMail, FiBriefcase } from 'react-icons/fi';
import profilePic from '../assets/profile1.jpg'; // Adjust the path and extension

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center pt-16 relative overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5"></div>
      
      <div className="grid md:grid-cols-2 gap-12 items-center relative z-10 max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="text-white">Edlawit</span>
            <span className="text-primary"> Kinfe</span>
          </h1>
          <h2 className="text-xl md:text-2xl text-gray-400 mb-4">
            Full Stack Developer | React • Django • PostgreSQL
          </h2>
          <p className="text-gray-400 mb-8 text-lg leading-relaxed max-w-lg">
            Computer Science graduate from Haramaya University with a CGPA of 3.88/4.00. 
            Passionate about building modern web applications and solving real-world problems 
            through clean, scalable software.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#projects" className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors flex items-center gap-2">
              <FiBriefcase className="w-5 h-5" />
              View Projects
            </a>
            <a 
              href="/cv.pdf" 
              download 
              className="px-6 py-3 border border-primary text-white rounded-lg hover:bg-primary hover:text-white transition-colors flex items-center gap-2"
            >
              <FiDownload className="w-5 h-5" />
              Download CV
            </a>
            <a href="#contact" className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors flex items-center gap-2">
              <FiMail className="w-5 h-5" />
              Contact Me
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary to-primary-dark opacity-20 blur-2xl"></div>
            <div className="relative w-full h-full rounded-full border-4 border-primary p-1 overflow-hidden">
              {profilePic ? (
                <img 
                  src={profilePic} 
                  alt="Edlawit Kinfe"
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <div className="w-full h-full rounded-full bg-dark-100 flex items-center justify-center text-7xl">
                  👩‍💻
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;