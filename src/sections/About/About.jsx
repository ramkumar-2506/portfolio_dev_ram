import React from 'react';
import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';
import { portfolioData } from '../../data/portfolioData';
import Counter from '../../components/ui/Counter';

const About = () => {
  const { summary, bullets } = portfolioData.about;
  const { stats } = portfolioData;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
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
        stiffness: 70,
        damping: 15,
      },
    },
  };

  return (
    <section id="about" className="section-wrapper">
      {/* Background radial glow */}
      <div className="absolute top-[40%] right-[-10%] w-[300px] h-[300px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none select-none" />
      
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
            About <span className="text-gradient-teal font-extrabold">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-teal-500 to-cyan-400 rounded-full"
          />
        </div>

        {/* Content Columns */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Left Column: Bio & Core Values */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-800 dark:text-slate-200">
                Bridging Design and Engineering
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-sans text-base">
                {summary}
              </p>
            </motion.div>

            {/* Bullets */}
            <motion.ul variants={itemVariants} className="space-y-3.5">
              {bullets.map((bullet, index) => (
                <li key={index} className="flex items-start gap-3">
                  <FiCheckCircle className="w-5 h-5 text-cyan-500 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <span className="text-slate-600 dark:text-slate-400 text-sm font-sans">
                    {bullet}
                  </span>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Right Column: Experience Cards */}
          <div className="lg:col-span-5">
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.id}
                  variants={itemVariants}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 12 }}
                  className="glass-card rounded-2xl p-6 flex flex-col justify-between h-40 group relative overflow-hidden"
                >
                  {/* Card Subtle Top Glow */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 mb-2 font-mono flex items-baseline">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                  
                  <div className="text-xs sm:text-sm font-semibold text-slate-500 dark:text-slate-400 tracking-wide uppercase font-sans">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
