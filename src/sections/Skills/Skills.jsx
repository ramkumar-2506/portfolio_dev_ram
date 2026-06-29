import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { portfolioData } from '../../data/portfolioData';
import Counter from '../../components/ui/Counter';

const SkillBar = ({ name, level }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div ref={ref} className="space-y-2">
      {/* Label and Percentage */}
      <div className="flex justify-between items-center text-sm font-sans">
        <span className="font-semibold text-slate-800 dark:text-slate-200">{name}</span>
        <span className="font-mono text-teal-600 dark:text-cyan-400 font-bold">
          <Counter value={level} suffix="%" />
        </span>
      </div>

      {/* Progress Bar Container */}
      <div className="h-2 w-full bg-slate-200 dark:bg-slate-800/80 rounded-full overflow-hidden">
        {/* Animated Fill */}
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-teal-500 via-cyan-500 to-cyan-400 dark:from-teal-400 dark:via-cyan-400 dark:to-cyan-300 rounded-full"
        />
      </div>
    </div>
  );
};

const Skills = () => {
  const skillCategories = portfolioData.skills;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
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
        stiffness: 80,
        damping: 15,
      },
    },
  };

  return (
    <section id="skills" className="py-24 px-6 relative w-full overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-[20%] right-[-10%] w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none select-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[300px] h-[300px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none select-none" />

      <div className="max-w-7xl mx-auto w-full">
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="section-title"
          >
            Core <span className="text-gradient-teal font-extrabold">Skills</span>
          </motion.h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-md mt-2 text-sm sm:text-base font-sans">
            Technical competencies categorized across engineering layers, featuring real-time visual progress metrics.
          </p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-teal-500 to-cyan-400 rounded-full mt-6"
          />
        </div>

        {/* Categories Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.category}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between hover:shadow-xl transition-all duration-300 relative group overflow-hidden"
            >
              {/* Highlight bar */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-teal-500 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-800 dark:text-slate-200 mb-6 border-b border-slate-200/60 dark:border-slate-800/80 pb-3 tracking-wide font-sans">
                  {category.category}
                </h3>
                
                <div className="space-y-6">
                  {category.items.map((skill) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
