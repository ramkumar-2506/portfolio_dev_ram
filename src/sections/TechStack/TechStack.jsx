import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaReact, 
  FaNodeJs, 
  FaGitAlt, 
  FaGithub, 
  FaPython 
} from 'react-icons/fa';
import { 
  SiTailwindcss, 
  SiExpress, 
  SiMysql, 
  SiMongodb
} from 'react-icons/si';
import { FiBarChart2 } from 'react-icons/fi';
import { portfolioData } from '../../data/portfolioData';
import Tilt from '../../components/ui/Tilt';

const iconMap = {
  Html5: <FaHtml5 />,
  Css3: <FaCss3Alt />,
  Javascript: <FaJs />,
  React: <FaReact />,
  Tailwind: <SiTailwindcss />,
  Nodejs: <FaNodeJs />,
  Express: <SiExpress />,
  Mysql: <SiMysql />,
  Mongodb: <SiMongodb />,
  Git: <FaGitAlt />,
  Github: <FaGithub />,
  Powerbi: <FiBarChart2 />,
  Python: <FaPython />
};

const TechStack = () => {
  const techs = portfolioData.techStack;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  return (
    <section id="techstack" className="section-wrapper">
      {/* Background radial glow */}
      <div className="absolute bottom-[20%] right-[-10%] w-[350px] h-[350px] bg-teal-500/5 rounded-full blur-[140px] pointer-events-none select-none" />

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
            My <span className="text-gradient-teal font-extrabold">Tech Stack</span>
          </motion.h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-md mt-2 text-sm sm:text-base font-sans">
            A comprehensive toolset I use to build robust, modern interfaces and high-performance server architectures.
          </p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-teal-500 to-cyan-400 rounded-full mt-6"
          />
        </div>

        {/* Tech Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6"
        >
          {techs.map((tech, index) => {
            // Apply floating animation delay index-wise for natural look
            const floatClass = index % 3 === 0 
              ? 'animate-float' 
              : index % 3 === 1 
              ? 'animate-float-delayed' 
              : 'animate-float-slow';

            return (
              <motion.div key={tech.name} variants={itemVariants}>
                <Tilt maxTilt={12} scale={1.03}>
                  <div className={`glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center h-40 group relative overflow-hidden cursor-pointer ${tech.glow}`}>
                    {/* Floating Tech Icon with colored gradients */}
                    <div className={`text-4xl mb-4 text-slate-700 dark:text-slate-300 group-hover:scale-110 transition-transform duration-500 ${floatClass}`}>
                      {iconMap[tech.icon]}
                    </div>
                    
                    {/* Tech Name */}
                    <h3 className="text-sm sm:text-base font-bold text-slate-800 dark:text-slate-200 tracking-wide font-sans mb-1 group-hover:text-teal-600 dark:group-hover:text-cyan-400 transition-colors">
                      {tech.name}
                    </h3>
                    
                    {/* Category Label */}
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500 font-sans">
                      {tech.category}
                    </span>

                    {/* Hover bottom colored border */}
                    <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${tech.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500`} />
                  </div>
                </Tilt>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default TechStack;
