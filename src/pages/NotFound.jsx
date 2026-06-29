import React from 'react';
import { motion } from 'framer-motion';
import { FiHome, FiAlertOctagon } from 'react-icons/fi';
import Magnetic from '../components/ui/Magnetic';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 p-6 relative overflow-hidden select-none">
      {/* Background gradients */}
      <div className="absolute top-[20%] left-[20%] w-[300px] h-[300px] bg-teal-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[20%] w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-md w-full text-center relative z-10 space-y-8">
        {/* Animated Icon */}
        <motion.div
          initial={{ rotate: -180, scale: 0.5, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 15, stiffness: 100 }}
          className="w-20 h-20 bg-teal-500/10 border border-teal-500/20 text-teal-400 rounded-2xl flex items-center justify-center mx-auto shadow-lg glow-teal"
        >
          <FiAlertOctagon className="w-10 h-10" />
        </motion.div>

        {/* Glitch-like heading */}
        <div className="space-y-3">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-8xl font-black tracking-tight text-gradient-teal font-mono"
          >
            404
          </motion.h1>
          
          <motion.h2
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-2xl font-bold text-slate-100"
          >
            Page Not Found
          </motion.h2>
          
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-slate-400 text-sm font-sans max-w-xs mx-auto leading-relaxed"
          >
            The link you followed may be broken, or the page may have been removed. Let's get you back.
          </motion.p>
        </div>

        {/* Home Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="inline-block"
        >
          <Magnetic>
            <a
              href="/"
              className="glow-btn inline-flex items-center gap-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-semibold px-6 h-12 rounded-xl transition-all shadow-lg shadow-teal-500/10 cursor-pointer text-sm"
            >
              <FiHome className="w-5 h-5 animate-pulse" />
              Go Back Home
            </a>
          </Magnetic>
        </motion.div>
      </div>
    </div>
  );
};

export default NotFound;
