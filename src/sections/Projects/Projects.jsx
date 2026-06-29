import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiX, FiCheckCircle, FiInfo } from 'react-icons/fi';
import { portfolioData } from '../../data/portfolioData';
import Tilt from '../../components/ui/Tilt';

const ProjectCard = ({ project, onOpenDetails }) => {
  const { title, shortDescription, image, technologies, githubUrl, liveUrl } = project;

  return (
    <Tilt maxTilt={8} scale={1.02} className="h-full">
      <div 
        onClick={() => onOpenDetails(project)}
        className="glass-card rounded-2xl overflow-hidden h-full flex flex-col group cursor-pointer relative shadow-lg hover:shadow-2xl transition-all duration-500"
      >
        {/* Shine Sweep Effect Overlay */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
          <div className="absolute -inset-y-12 -inset-x-0 w-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 animate-[shine_1.2s_ease-in-out_infinite]" />
        </div>

        {/* Card Top Border Accent */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-teal-500 to-cyan-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 z-20" />

        {/* Image Container */}
        <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 brightness-[0.85] group-hover:brightness-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
          
          {/* Quick-action Hover Icons Overlay */}
          <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="w-9 h-9 rounded-full bg-slate-950/60 backdrop-blur-md text-slate-200 hover:text-teal-400 hover:bg-slate-950 flex items-center justify-center border border-slate-700/50 hover:scale-110 active:scale-95 transition-all duration-300"
              aria-label="View Github Repository"
            >
              <FiGithub className="w-5 h-5" />
            </a>
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="w-9 h-9 rounded-full bg-slate-950/60 backdrop-blur-md text-slate-200 hover:text-cyan-400 hover:bg-slate-950 flex items-center justify-center border border-slate-700/50 hover:scale-110 active:scale-95 transition-all duration-300"
              aria-label="View Live Site"
            >
              <FiExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-6 flex flex-col flex-grow">
          {/* Tech tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {technologies.slice(0, 3).map((tech) => (
              <span 
                key={tech} 
                className="px-2.5 py-0.5 rounded-md text-[10px] uppercase font-bold tracking-wider bg-slate-200/50 dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 border border-slate-300/30 dark:border-slate-700/50"
              >
                {tech}
              </span>
            ))}
            {technologies.length > 3 && (
              <span className="px-2.5 py-0.5 rounded-md text-[10px] uppercase font-bold tracking-wider bg-slate-200/50 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400">
                +{technologies.length - 3} more
              </span>
            )}
          </div>

          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-2 group-hover:text-teal-600 dark:group-hover:text-cyan-400 transition-colors">
            {title}
          </h3>

          <p className="text-slate-500 dark:text-slate-400 text-sm font-sans leading-relaxed mb-6 flex-grow line-clamp-3">
            {shortDescription}
          </p>

          {/* Trigger action */}
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-cyan-400 group-hover:translate-x-1.5 transition-transform duration-300">
            View Case Study
            <FiInfo className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </Tilt>
  );
};

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  // Disable body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 70,
        damping: 15,
      },
    },
  };

  return (
    <section id="projects" className="section-wrapper">
      {/* Background radial glow */}
      <div className="absolute top-[30%] left-[-15%] w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-[140px] pointer-events-none select-none" />

      <div className="section-content">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            Featured <span className="text-gradient-teal font-extrabold">Projects</span>
          </motion.h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-md mt-2 text-sm sm:text-base font-sans">
            A curated collection of digital products, combining advanced software patterns with interactive animations.
          </p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-teal-500 to-cyan-400 rounded-full mt-6"
          />
        </div>

        {/* Project Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {portfolioData.projects.map((project) => (
            <motion.div key={project.id} variants={cardVariants}>
              <ProjectCard 
                project={project} 
                onOpenDetails={setSelectedProject} 
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Case Study Lightbox Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 40 }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="relative w-full max-w-4xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-10 max-h-[85vh] flex flex-col"
            >
              {/* Top Banner & Title bar */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 shrink-0 bg-slate-50 dark:bg-slate-900/60 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <span className="w-3.5 h-3.5 rounded-full bg-red-500 inline-block" />
                  <span className="w-3.5 h-3.5 rounded-full bg-yellow-500 inline-block" />
                  <span className="w-3.5 h-3.5 rounded-full bg-green-500 inline-block" />
                  <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500 ml-2 uppercase tracking-widest hidden sm:inline-block">
                    Case Study
                  </span>
                </div>
                {/* Close Button */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100 flex items-center justify-center transition-all duration-300 cursor-pointer"
                  aria-label="Close modal"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto p-6 sm:p-8 space-y-8 no-scrollbar flex-grow">
                {/* Main Image Banner */}
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800/80 bg-slate-950">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover scale-100 hover:scale-102 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                  <h1 className="absolute bottom-6 left-6 text-2xl sm:text-3xl font-extrabold text-white">
                    {selectedProject.title}
                  </h1>
                </div>

                {/* Grid Split Content */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  {/* Left Main column (Bio, challenges, learnings) */}
                  <div className="md:col-span-8 space-y-6">
                    <div className="space-y-3">
                      <h2 className="text-lg font-bold text-slate-800 dark:text-slate-200">
                        Project Overview
                      </h2>
                      <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed font-sans">
                        {selectedProject.description}
                      </p>
                    </div>

                    <div className="space-y-3 p-5 rounded-2xl bg-amber-500/5 border border-amber-500/20">
                      <h3 className="text-base font-bold text-amber-700 dark:text-amber-400 flex items-center gap-2">
                        Key Challenge
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-sans">
                        {selectedProject.challenges}
                      </p>
                    </div>

                    <div className="space-y-3 p-5 rounded-2xl bg-teal-500/5 border border-teal-500/20">
                      <h3 className="text-base font-bold text-teal-700 dark:text-teal-400 flex items-center gap-2">
                        Core Learnings
                      </h3>
                      <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed font-sans">
                        {selectedProject.learnings}
                      </p>
                    </div>
                  </div>

                  {/* Right Sidebar Column (metadata details) */}
                  <div className="md:col-span-4 space-y-6">
                    {/* Action buttons */}
                    <div className="flex flex-col gap-3">
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-semibold h-11 rounded-xl shadow-md transition-all text-sm cursor-pointer"
                      >
                        Launch Project
                        <FiExternalLink className="w-4 h-4" />
                      </a>
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold h-11 rounded-xl transition-all text-sm cursor-pointer"
                      >
                        GitHub Repo
                        <FiGithub className="w-4 h-4" />
                      </a>
                    </div>

                    {/* Tech list */}
                    <div className="space-y-3 border-t border-slate-200 dark:border-slate-800 pt-6">
                      <h4 className="text-xs uppercase font-bold tracking-widest text-slate-400 dark:text-slate-500">
                        Technologies Used
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700/50"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Features list */}
                    <div className="space-y-3 border-t border-slate-200 dark:border-slate-800 pt-6">
                      <h4 className="text-xs uppercase font-bold tracking-widest text-slate-400 dark:text-slate-500">
                        Core Features
                      </h4>
                      <ul className="space-y-2.5">
                        {selectedProject.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400 font-sans leading-relaxed">
                            <FiCheckCircle className="w-4 h-4 text-cyan-500 dark:text-cyan-400 shrink-0 mt-0.5" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
