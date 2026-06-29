import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiExternalLink, FiX } from 'react-icons/fi';
import { portfolioData } from '../../data/portfolioData';

const Certificates = () => {
  const certs = portfolioData.certificates;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeCert, setActiveCert] = useState(null);
  const [cardsPerPage, setCardsPerPage] = useState(3);

  // Responsive configuration for slider columns
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCardsPerPage(1); // 1 card on mobile
      } else if (window.innerWidth < 1024) {
        setCardsPerPage(2); // 2 cards on tablet
      } else {
        setCardsPerPage(3); // 3 cards on desktop
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Disable body scroll when lightbox is open
  useEffect(() => {
    if (activeCert) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeCert]);

  const maxIndex = Math.max(0, certs.length - cardsPerPage);

  const prevSlide = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  return (
    <section id="certificates" className="section-wrapper">
      {/* Background radial glow */}
      <div className="absolute top-[40%] right-[-10%] w-[350px] h-[350px] bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none select-none" />

      <div className="section-content">
        {/* Section Heading & Slider Controls */}
        <div className="flex flex-col sm:flex-row items-center sm:justify-between justify-center gap-6 mb-16">
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 mb-4"
            >
              Licenses & <span className="text-gradient-teal font-extrabold">Certificates</span>
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: '80px' }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="h-1 bg-gradient-to-r from-teal-500 to-cyan-400 rounded-full"
            />
          </div>

          {/* Navigation Controls */}
          {certs.length > cardsPerPage && (
            <div className="flex gap-3">
              <button
                onClick={prevSlide}
                disabled={currentIndex === 0}
                className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer ${
                  currentIndex === 0
                    ? 'border-slate-200 dark:border-slate-800 text-slate-300 dark:text-slate-700 cursor-not-allowed bg-slate-100/50 dark:bg-slate-900/20'
                    : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-cyan-400 hover:border-teal-500/40 dark:hover:border-cyan-400/40 hover:scale-105 active:scale-95 bg-white dark:bg-slate-900/60'
                }`}
                aria-label="Previous Certificate"
              >
                <FiChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                disabled={currentIndex === maxIndex}
                className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-300 cursor-pointer ${
                  currentIndex === maxIndex
                    ? 'border-slate-200 dark:border-slate-800 text-slate-300 dark:text-slate-700 cursor-not-allowed bg-slate-100/50 dark:bg-slate-900/20'
                    : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-cyan-400 hover:border-teal-500/40 dark:hover:border-cyan-400/40 hover:scale-105 active:scale-95 bg-white dark:bg-slate-900/60'
                }`}
                aria-label="Next Certificate"
              >
                <FiChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Slider Window */}
        <div className="relative w-full overflow-hidden pb-4">
          <motion.div
            animate={{ x: `-${currentIndex * (100 / cardsPerPage)}%` }}
            transition={{ type: 'spring', damping: 26, stiffness: 170 }}
            className="flex gap-6 w-full"
            style={{ width: `calc(${100 * (certs.length / cardsPerPage)}% + ${(certs.length - 1) * 24}px)` }}
          >
            {certs.map((cert) => (
              <div
                key={cert.id}
                style={{ width: `calc(${100 / certs.length}% - 16px)` }}
                className="flex-shrink-0"
              >
                <motion.div
                  whileHover={{ y: -6 }}
                  className="glass-card rounded-2xl overflow-hidden shadow-lg border border-slate-200/50 dark:border-slate-800 flex flex-col group cursor-pointer h-full"
                  onClick={() => setActiveCert(cert)}
                >
                  {/* Certificate Image Frame */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900 border-b border-slate-200/50 dark:border-slate-900">
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-700 filter brightness-95 group-hover:brightness-100"
                    />
                    <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/0 transition-colors duration-500" />
                    
                    {/* Hover Zoom Icon overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-slate-950/40">
                      <div className="w-12 h-12 rounded-full bg-slate-900/90 text-white flex items-center justify-center border border-white/20 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
                        <FiMaximize2 className="w-5 h-5" />
                      </div>
                    </div>
                  </div>

                  {/* Card Content Details */}
                  <div className="p-6 flex flex-col flex-grow">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-teal-600 dark:text-cyan-400 mb-2 font-mono">
                      {cert.date}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-200 mb-1 group-hover:text-teal-600 dark:group-hover:text-cyan-400 transition-colors leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm font-sans mb-6">
                      {cert.issuer}
                    </p>
                    
                    {/* View Button action */}
                    <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-200/40 dark:border-slate-900">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200 transition-colors">
                        View Credential
                      </span>
                      <FiExternalLink className="w-4 h-4 text-slate-400 group-hover:text-teal-500 dark:group-hover:text-cyan-400 transition-colors" />
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Carousel Pagination Dots */}
        {certs.length > cardsPerPage && (
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: certs.length - cardsPerPage + 1 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === idx 
                    ? 'w-6 bg-teal-600 dark:bg-cyan-400' 
                    : 'w-2 bg-slate-300 dark:bg-slate-800 hover:bg-slate-400 dark:hover:bg-slate-700'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveCert(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md cursor-pointer"
            />

            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="relative w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-10"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveCert(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-slate-950/60 hover:bg-slate-950/90 text-white flex items-center justify-center border border-white/10 hover:scale-110 active:scale-95 transition-all cursor-pointer z-30"
                aria-label="Close modal"
              >
                <FiX className="w-5 h-5" />
              </button>

              {/* Lightbox Content */}
              <div className="flex flex-col">
                <div className="relative aspect-[4/3] w-full bg-slate-950">
                  <img
                    src={activeCert.image}
                    alt={activeCert.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="p-6 sm:p-8 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200 dark:border-slate-800/80">
                  <span className="text-xs font-bold uppercase tracking-widest text-teal-600 dark:text-cyan-400 font-mono mb-2 inline-block">
                    Credential Verified
                  </span>
                  
                  <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2 leading-tight">
                    {activeCert.title}
                  </h3>
                  
                  <p className="text-sm font-semibold text-slate-500 dark:text-slate-400 mb-6 font-sans">
                    Issued by: {activeCert.issuer} — {activeCert.date}
                  </p>
                  
                  {/* Action Link button */}
                  <a
                    href={activeCert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glow-btn inline-flex items-center justify-center gap-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-semibold px-6 h-11 rounded-xl shadow-md transition-all text-sm cursor-pointer"
                  >
                    Verify Credential Authority
                    <FiExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
