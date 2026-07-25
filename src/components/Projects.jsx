import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCode } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Remote Sensing Department Website',
      description: 'Developed a responsive department website featuring news, publications, staff management, and research proposal workflows.',
      technologies: ['React', 'Django REST', 'PostgreSQL', 'Tailwind CSS'],
      role: 'Full-stack Developer',
      github: 'https://github.com/edlawitKd',
      demo: '#',
      image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&h=400&fit=crop'
    },
    {
      id: 2,
      title: 'CulinaryAI - Intelligent Kitchen Assistant',
      description: 'Co-developed a smart meal-planning application designed to minimize food waste using Deep Learning and Django REST Framework.',
      technologies: ['Python', 'Django', 'Deep Learning', 'CSS'],
      role: 'Co-developer',
      github: 'https://github.com/edlawitKd',
      demo: '#',
      image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&h=400&fit=crop'
    },
    {
      id: 3,
      title: 'Automated Signature Verification System',
      description: 'Developed a machine learning-based application to authenticate user signatures and prevent identity fraud using SVM classification.',
      technologies: ['Python', 'Machine Learning', 'SVM', 'OpenCV'],
      role: 'Developer',
      github: 'https://github.com/edlawitKd',
      demo: '#',
      image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&h=400&fit=crop'
    },
    {
      id: 4,
      title: 'Portify - Portfolio Builder App',
      description: 'A modern Flutter mobile app that allows users to create, manage, and share professional portfolios effortlessly. Features include 8 themes, QR code sharing, and daily motivational quotes.',
      technologies: ['Flutter', 'Dart', 'Provider', 'SharedPreferences', 'QR Flutter'],
      role: 'Lead Developer',
      github: 'https://github.com/edlawitKd/portify-group-project',
      demo: 'https://www.loom.com/share/78909041b4ec439ba967a18d69ce6e2c', // Video presentation link
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=600&h=400&fit=crop' // Placeholder for app image
    },
    {
      id: 5,
      title: 'Student Registration Form (gbiGubae)',
      description: 'A web-based student registration form designed for efficient data collection, built with HTML.',
      technologies: ['HTML'],
      role: 'Developer',
      github: 'https://github.com/edlawitKd/gbiGubae',
      demo: '#', // Add a live demo link if you have one
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&h=400&fit=crop' // Placeholder for form image
    }
  ];

  return (
    <section id="projects" className="py-20 bg-dark-100/50">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto px-4"
      >
        <h2 className="section-title">Featured <span className="text-primary">Projects</span></h2>
        <p className="section-subtitle">Here are some of my recent works</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card overflow-hidden hover-glow"
            >
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-dark-200 text-gray-300 text-xs rounded border border-dark-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                  <FiCode className="w-4 h-4 text-primary" />
                  <span>Role: {project.role}</span>
                </div>
                <div className="flex gap-4">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-gray-300 hover:text-primary transition-colors">
                    <FiGithub className="w-5 h-5" />
                    <span>Code</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;