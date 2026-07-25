import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiStar, FiGitBranch, FiUsers, FiCode } from 'react-icons/fi';

const GitHubStats = () => {
  return (
    <section id="github" className="py-20 bg-dark-100/50">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto px-4"
      >
        <h2 className="section-title">GitHub <span className="text-primary">Stats</span></h2>
        <div className="glass-card p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="text-center">
              <FiGithub className="w-8 h-8 mx-auto text-primary mb-2" />
              <p className="text-2xl font-bold text-white">12</p>
              <p className="text-sm text-gray-400">Repositories</p>
            </div>
            <div className="text-center">
              <FiStar className="w-8 h-8 mx-auto text-primary mb-2" />
              <p className="text-2xl font-bold text-white">45</p>
              <p className="text-sm text-gray-400">Stars</p>
            </div>
            <div className="text-center">
              <FiGitBranch className="w-8 h-8 mx-auto text-primary mb-2" />
              <p className="text-2xl font-bold text-white">23</p>
              <p className="text-sm text-gray-400">Forks</p>
            </div>
            <div className="text-center">
              <FiUsers className="w-8 h-8 mx-auto text-primary mb-2" />
              <p className="text-2xl font-bold text-white">6</p>
              <p className="text-sm text-gray-400">Followers</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-white mb-4">Top Languages</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm text-gray-400 mb-1">
                    <span>Python</span>
                    <span>45%</span>
                  </div>
                  <div className="w-full bg-dark-200 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm text-gray-400 mb-1">
                    <span>JavaScript</span>
                    <span>30%</span>
                  </div>
                  <div className="w-full bg-dark-200 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '30%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm text-gray-400 mb-1">
                    <span>Java</span>
                    <span>15%</span>
                  </div>
                  <div className="w-full bg-dark-200 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '15%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm text-gray-400 mb-1">
                    <span>SQL</span>
                    <span>10%</span>
                  </div>
                  <div className="w-full bg-dark-200 rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '10%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4">Contribution Graph</h3>
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 49 }, (_, i) => (
                  <div
                    key={i}
                    className={`aspect-square rounded ${
                      Math.random() > 0.7 
                        ? 'bg-primary' 
                        : Math.random() > 0.4 
                          ? 'bg-primary/50' 
                          : 'bg-dark-200'
                    }`}
                  ></div>
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-4">Last 7 days of contributions</p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default GitHubStats;