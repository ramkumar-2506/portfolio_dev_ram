import React from 'react';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiArrowUp } from 'react-icons/fi';
import { portfolioData } from '../../data/portfolioData';

const Footer = () => {
  const { name, githubUrl, linkedinUrl, twitterUrl, email } = portfolioData.personalInfo;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const socialLinks = [
    { icon: <FiGithub className="w-5 h-5" />, url: githubUrl, label: "GitHub" },
    { icon: <FiLinkedin className="w-5 h-5" />, url: linkedinUrl, label: "LinkedIn" },
    { icon: <FiTwitter className="w-5 h-5" />, url: twitterUrl, label: "Twitter" },
    { icon: <FiMail className="w-5 h-5" />, url: `mailto:${email}`, label: "Email" },
  ];

  return (
    <footer className="w-full border-t border-slate-200/60 dark:border-slate-900/40 bg-white/30 dark:bg-slate-950/20 backdrop-blur-md py-16 px-6">

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Side: Copyright */}
        <div className="text-center md:text-left">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} {name}. All rights reserved.
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
            Built with React, Tailwind CSS v4 & Framer Motion.
          </p>
        </div>

        {/* Middle Side: Social Links */}
        <div className="flex items-center gap-4">
          {socialLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900/50 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer"
              aria-label={link.label}
            >
              {link.icon}
            </a>
          ))}
        </div>

        {/* Right Side: Back to Top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 transition-colors cursor-pointer group"
          aria-label="Back to top"
        >
          Back to Top
          <span className="w-8 h-8 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center group-hover:-translate-y-1 transition-transform duration-300 bg-white dark:bg-slate-900/50">
            <FiArrowUp className="w-4 h-4" />
          </span>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
