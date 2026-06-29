import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiAward } from 'react-icons/fi';
import { portfolioData } from '../../data/portfolioData';

const Education = () => {
  const educationList = portfolioData.education;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const cardVariants = (index) => ({
    hidden: { 
      opacity: 0, 
      x: index % 2 === 0 ? -40 : 40,
      y: 20
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 85,
        damping: 15,
      },
    },
  });

  return (
    <section id="education" className="section-wrapper">
      {/* Background radial glow */}
      <div className="absolute top-[20%] left-[-10%] w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none select-none" />

      <div className="section-content max-w-6xl mx-auto">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            My <span className="text-gradient-teal font-extrabold">Education</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-teal-500 to-cyan-400 rounded-full"
          />
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical Center Track (hidden on mobile, centered on large screens) */}
          <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500 via-cyan-500 to-cyan-500 transform -translate-x-1/2 opacity-30" />

          {/* Timeline Items */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="space-y-12"
          >
            {educationList.map((item, index) => {
              const isEven = index % 2 === 0;
              const isUni = item.type === 'university';

              return (
                <div
                  key={item.id}
                  className={`flex flex-col lg:flex-row relative items-start lg:items-center ${
                    isEven ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Visual Node Dot on center track */}
                  <div className="absolute left-8 lg:left-1/2 top-1.5 lg:top-1/2 w-8 h-8 rounded-full bg-slate-950 border border-slate-700/50 flex items-center justify-center transform -translate-x-1/2 -translate-y-1/2 z-10 shadow-lg glow-teal cursor-pointer">
                    {isUni ? (
                      <FiBookOpen className="w-4 h-4 text-teal-400" />
                    ) : (
                      <FiAward className="w-4 h-4 text-cyan-400" />
                    )}
                  </div>

                  {/* Card wrapper (shifts left or right based on parity, full width on mobile) */}
                  <div className="w-full lg:w-1/2 pl-16 lg:pl-0 lg:px-12">
                    <motion.div
                      variants={cardVariants(index)}
                      whileHover={{ y: -5 }}
                      className="glass-card rounded-2xl p-6 sm:p-8 relative hover:shadow-xl hover:shadow-teal-500/5 transition-all duration-300"
                    >
                      {/* Triangle pointer for desktop */}
                      <div
                        className={`hidden lg:block absolute top-1/2 -translate-y-1/2 w-0 h-0 border-y-8 border-y-transparent ${
                          isEven
                            ? 'right-[-8px] border-l-8 border-l-slate-200/60 dark:border-l-slate-800/40'
                            : 'left-[-8px] border-r-8 border-r-slate-200/60 dark:border-r-slate-800/40'
                        }`}
                      />

                      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider bg-teal-500/10 dark:bg-cyan-500/10 text-teal-600 dark:text-cyan-400 border border-teal-500/20 dark:border-cyan-400/20 mb-4">
                        {item.period}
                      </span>
                      
                      <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-200 mb-1">
                        {item.degree}
                      </h3>
                      
                      <h4 className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-4 tracking-wide">
                        {item.institution}
                      </h4>
                      
                      <p className="text-slate-600 dark:text-slate-400 text-sm font-sans leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>
                  
                  {/* Space filler for layout mapping in desktop */}
                  <div className="hidden lg:block w-1/2" />
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;
