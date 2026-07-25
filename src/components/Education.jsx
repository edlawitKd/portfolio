import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiCalendar, FiBookOpen, FiStar } from 'react-icons/fi';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-dark-100/50">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto px-4"
      >
        <h2 className="section-title">Education & <span className="text-primary">Achievements</span></h2>
        <div className="glass-card p-8 hover-glow">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
              <FiBookOpen className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-white">
                Bachelor of Science in Computer Science
              </h3>
              <p className="text-xl text-primary">Haramaya University</p>
              <div className="flex flex-wrap gap-4 mt-3 text-gray-400">
                <span className="flex items-center gap-2">
                  <FiStar className="w-4 h-4 text-primary" />
                  CGPA: 3.88/4.00
                </span>
                <span className="flex items-center gap-2">
                  <FiCalendar className="w-4 h-4 text-primary" />
                  2022 - 2026
                </span>
              </div>
              <div className="mt-4">
                <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                  <FiAward className="w-4 h-4 text-primary" />
                  Awards & Achievements
                </h4>
                <ul className="list-disc list-inside text-gray-400 space-y-1">
                  <li>Special Academic Excellence Award (CGPA 3.88/4.00)</li>
                  <li>Dean's List for outstanding academic performance</li>
                  <li>Top scorer in Computer Security course</li>
                  <li>Official Recommendation from Department Head</li>
                </ul>
              </div>
              <div className="mt-4 p-4 bg-dark-200 rounded-lg border border-dark-300">
                <h4 className="font-semibold text-white mb-2">Teaching Experience</h4>
                <p className="text-gray-400">
                  Taught Object-Oriented Programming to junior students, demonstrating 
                  strong technical foundation and communication skills.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Education;