import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUser, FiMail, FiBookOpen, FiMessageSquare, FiSend, FiMapPin, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import { portfolioData } from '../../data/portfolioData';
import Magnetic from '../../components/ui/Magnetic';

const Contact = () => {
  const { email, location } = portfolioData.personalInfo;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: 'onTouched',
  });

  const onSubmit = async (data) => {
    // Honeypot spam protection check
    if (data._honey) {
      console.warn("Spam submission detected via honeypot.");
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitStatus('success');
        reset();
      }, 1000);
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    // Retrieve environment variables
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // Defensive Check: If keys are missing, simulate success with logged console output
    if (!serviceId || !templateId || !publicKey) {
      console.info(
        "EmailJS credentials missing. Simulating form submission. Received data:",
        data
      );
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitStatus('success');
        reset();
      }, 1500);
      return;
    }

    try {
      const templateParams = {
        from_name: data.name,
        from_email: data.email,
        subject: data.subject,
        message: data.message,
      };

      const result = await emailjs.send(serviceId, templateId, templateParams, publicKey);
      
      if (result.status === 200) {
        setSubmitStatus('success');
        reset();
      } else {
        throw new Error('EmailJS send failed');
      }
    } catch (error) {
      console.error("EmailJS Error: ", error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-wrapper">
      {/* Background radial glow */}
      <div className="absolute bottom-[10%] left-[-10%] w-[350px] h-[350px] bg-teal-500/5 rounded-full blur-[140px] pointer-events-none select-none" />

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
            Get In <span className="text-gradient-teal font-extrabold">Touch</span>
          </motion.h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-md mt-2 text-sm sm:text-base font-sans">
            Have a project in mind or want to talk frontend architecture? Shoot me a message!
          </p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-teal-500 to-cyan-400 rounded-full mt-6"
          />
        </div>

        {/* Contact Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Details cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Info Card 1: Email */}
            <div className="glass-card rounded-2xl p-6 flex items-start gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
                <FiMail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm uppercase font-bold tracking-widest text-slate-400 dark:text-slate-500 mb-1 font-sans">
                  Email
                </h3>
                <a
                  href={`mailto:${email}`}
                  className="text-slate-700 dark:text-slate-200 hover:text-teal-600 dark:hover:text-cyan-400 font-semibold transition-colors break-all"
                >
                  {email}
                </a>
              </div>
            </div>

            {/* Info Card 2: Location */}
            <div className="glass-card rounded-2xl p-6 flex items-start gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/20 text-teal-600 dark:text-cyan-400 flex items-center justify-center shrink-0">
                <FiMapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm uppercase font-bold tracking-widest text-slate-400 dark:text-slate-500 mb-1 font-sans">
                  Location
                </h3>
                <p className="text-slate-700 dark:text-slate-200 font-semibold">
                  {location}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-xl relative border border-slate-200 dark:border-slate-800 overflow-hidden">
              {/* Spam Honeypot Field - Hidden from normal browsers */}
              <div style={{ display: 'none' }}>
                <input
                  type="text"
                  name="_honey"
                  {...register('_honey')}
                  placeholder="Leave this empty"
                  autoComplete="off"
                />
              </div>

              {/* Form Input fields */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500 font-sans">
                      Name
                    </label>
                    <div className="relative">
                      <FiUser className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
                      <input
                        type="text"
                        id="name"
                        {...register('name', { required: 'Name is required' })}
                        className={`w-full bg-slate-100/50 dark:bg-slate-900 border ${
                          errors.name ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'
                        } focus:border-teal-500/80 focus:ring-1 focus:ring-teal-500 rounded-xl py-3 pl-11 pr-4 text-sm outline-none transition-all dark:text-slate-100 font-sans`}
                        placeholder="John Doe"
                      />
                    </div>
                    {errors.name && (
                      <p className="text-xs text-red-500 font-semibold mt-1 font-sans">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500 font-sans">
                      Email Address
                    </label>
                    <div className="relative">
                      <FiMail className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
                      <input
                        type="email"
                        id="email"
                        {...register('email', {
                          required: 'Email is required',
                          pattern: {
                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                            message: 'Invalid email address',
                          },
                        })}
                        className={`w-full bg-slate-100/50 dark:bg-slate-900 border ${
                          errors.email ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'
                        } focus:border-teal-500/80 focus:ring-1 focus:ring-teal-500 rounded-xl py-3 pl-11 pr-4 text-sm outline-none transition-all dark:text-slate-100 font-sans`}
                        placeholder="john@example.com"
                      />
                    </div>
                    {errors.email && (
                      <p className="text-xs text-red-500 font-semibold mt-1 font-sans">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500 font-sans">
                    Subject
                  </label>
                  <div className="relative">
                    <FiBookOpen className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
                    <input
                      type="text"
                      id="subject"
                      {...register('subject', { required: 'Subject is required' })}
                      className={`w-full bg-slate-100/50 dark:bg-slate-900 border ${
                        errors.subject ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'
                      } focus:border-teal-500/80 focus:ring-1 focus:ring-teal-500 rounded-xl py-3 pl-11 pr-4 text-sm outline-none transition-all dark:text-slate-100 font-sans`}
                      placeholder="Project Proposal"
                    />
                  </div>
                  {errors.subject && (
                    <p className="text-xs text-red-500 font-semibold mt-1 font-sans">
                      {errors.subject.message}
                    </p>
                  )}
                </div>

                {/* Message field */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs uppercase font-bold tracking-wider text-slate-400 dark:text-slate-500 font-sans">
                    Message
                  </label>
                  <div className="relative">
                    <FiMessageSquare className="absolute left-4 top-3.5 text-slate-400 w-5 h-5" />
                    <textarea
                      id="message"
                      rows={5}
                      {...register('message', {
                        required: 'Message is required',
                        minLength: { value: 10, message: 'Message should be at least 10 characters long' },
                      })}
                      className={`w-full bg-slate-100/50 dark:bg-slate-900 border ${
                        errors.message ? 'border-red-500' : 'border-slate-200 dark:border-slate-800'
                      } focus:border-teal-500/80 focus:ring-1 focus:ring-teal-500 rounded-xl py-3 pl-11 pr-4 text-sm outline-none transition-all dark:text-slate-100 font-sans resize-none`}
                      placeholder="Hi Alex, I would love to build a SaaS dashboard with you..."
                    />
                  </div>
                  {errors.message && (
                    <p className="text-xs text-red-500 font-semibold mt-1 font-sans">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Submit button */}
                <Magnetic>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="glow-btn inline-flex items-center justify-center gap-2 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white font-semibold px-8 h-12 rounded-xl shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin inline-block mr-1" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <FiSend className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </Magnetic>
              </form>

              {/* Status Alert Messages */}
              <AnimatePresence>
                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    className="mt-6 flex items-center gap-3 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-350"
                  >
                    <FiCheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                    <p className="text-sm font-semibold font-sans">
                      Thank you! Your message has been sent successfully.
                    </p>
                  </motion.div>
                )}

                {submitStatus === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    className="mt-6 flex items-center gap-3 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-800 dark:text-red-300"
                  >
                    <FiAlertCircle className="w-5 h-5 text-red-500 shrink-0" />
                    <p className="text-sm font-semibold font-sans">
                      Oops! Something went wrong. Please try emailing directly.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
