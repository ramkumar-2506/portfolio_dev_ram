import React from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiArrowRight } from 'react-icons/fi';
import { FaReact, FaJs, FaGitAlt } from 'react-icons/fa';
import { SiTailwindcss } from 'react-icons/si';
import { portfolioData } from '../../data/portfolioData';
import { useTypingEffect } from '../../hooks/useTypingEffect';
import ParticlesBg from '../../components/ui/ParticlesBg';
import Magnetic from '../../components/ui/Magnetic';

const Hero = () => {
  const { name, subtitles, bio, resumeUrl, avatar } = portfolioData.personalInfo;
  const typedText = useTypingEffect(subtitles, 80, 40, 2000);

  const handleContactClick = (e) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      const offsetPosition = contactSection.offsetTop - 80;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  // Variants for animations
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <section
      id="home"
      className="relative w-full flex items-center justify-center overflow-hidden py-10 px-6 select-none"
    >
      {/* Interactive Particles Background */}
      <ParticlesBg />

      {/* Floating Tech Icons in Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden hidden md:block">
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[20%] left-[10%] text-teal-500/25 dark:text-teal-400/20 text-5xl"
        >
          <FaReact />
        </motion.div>
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-[30%] right-[15%] text-cyan-500/25 dark:text-cyan-400/20 text-5xl"
        >
          <SiTailwindcss />
        </motion.div>
        <motion.div
          animate={{ y: [0, -12, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-[25%] left-[18%] text-yellow-500/25 dark:text-yellow-400/20 text-5xl"
        >
          <FaJs />
        </motion.div>
        <motion.div
          animate={{ y: [0, 18, 0], rotate: [0, -15, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute bottom-[30%] right-[10%] text-orange-500/25 dark:text-orange-400/20 text-5xl"
        >
          <FaGitAlt />
        </motion.div>
      </div>

      {/* Core Layout Grid */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-center relative z-10">
        
        {/* Left Column: Heading and Text */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1"
        >
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-teal-500/20 dark:border-teal-400/10 bg-teal-500/5 text-teal-700 dark:text-teal-300 text-sm font-semibold mb-6 tracking-wide"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
            </span>
            Open to opportunities
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-slate-100 leading-none mb-4"
          >
            Hi, I'm <span className="text-gradient-teal font-extrabold">{name}</span>
          </motion.h1>

          <motion.div
            variants={itemVariants}
            className="h-10 sm:h-12 flex items-center mb-6"
          >
            <p className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-700 dark:text-slate-300 font-mono">
              I build <span className="text-teal-600 dark:text-cyan-400 border-r-2 border-teal-600 dark:border-cyan-400 pr-1 animate-pulse">{typedText}</span>
            </p>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-xl mb-8 font-sans leading-relaxed"
          >
            {bio}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Magnetic>
              <a
                href={resumeUrl}
                download
                className="glow-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-semibold px-8 h-12 rounded-xl shadow-lg shadow-teal-500/10 hover:shadow-teal-500/20 active:scale-95 transition-all duration-300 cursor-pointer text-sm"
              >
                Download Resume
                <FiDownload className="w-4 h-4" />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href="#contact"
                onClick={handleContactClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-cyan-400 hover:border-teal-500/40 dark:hover:border-cyan-400/40 font-semibold px-8 h-12 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 active:scale-95 transition-all duration-300 cursor-pointer text-sm"
              >
                Contact Me
                <FiArrowRight className="w-4 h-4" />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Right Column: Profile Image Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="lg:col-span-5 flex justify-center order-1 lg:order-2"
        >
          <div className="relative group">
            {/* Background glowing rings */}
            <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-2xl blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-1000"></div>
            
            <motion.div
              whileHover={{ rotateY: 10, rotateX: -10, scale: 1.02 }}
              transition={{ type: 'spring', damping: 20, stiffness: 200 }}
              style={{ transformStyle: 'preserve-3d' }}
              className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900/60 shadow-2xl p-3"
            >
              {/* Image Frame Container */}
              <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-950">
                <img
                  src={avatar}
                  alt={name}
                  loading="eager"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 hover:scale-100"
                />
                
                {/* Visual Glassmorphism overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 pointer-events-none" />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer pointer-events-none select-none">
        <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400 dark:text-slate-500">
          Scroll Down
        </span>
        <div className="w-5 h-8 rounded-full border-2 border-slate-300 dark:border-slate-700 flex justify-center p-1.5">
          <motion.div
            animate={{
              y: [0, 8, 0],
              opacity: [1, 0, 1],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-1.5 h-1.5 bg-teal-600 dark:bg-cyan-400 rounded-full"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
