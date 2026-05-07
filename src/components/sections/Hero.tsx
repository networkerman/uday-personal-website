import { useState, useEffect } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  const [currentWord, setCurrentWord] = useState(0);
  const keywords = ['Martech', 'AI Agents', 'WhatsApp Commerce', 'CPaaS', 'Product'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % keywords.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-canvas overflow-hidden">
      {/* Red stripe gradient band — Raycast signature */}
      <div aria-hidden className="pointer-events-none absolute top-0 left-0 right-0 h-[420px] -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-canvas" />
        <div
          className="absolute top-0 left-0 right-0 h-full"
          style={{
            background: `
              linear-gradient(135deg, transparent 0%, #ff5757 20%, #a1131a 50%, transparent 100%)
            `,
            opacity: 0.15,
          }}
        />
        <div
          className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px]"
          style={{
            background: 'linear-gradient(135deg, #ff5757 0%, transparent 70%)',
            transform: 'rotate(-15deg)',
            opacity: 0.08,
          }}
        />
      </div>

      {/* Subtle grid pattern */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="max-w-[1240px] mx-auto px-6 z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-5xl md:text-6xl font-semibold mb-6 leading-tight text-ink"
            style={{ fontFeatureSettings: '"calt", "kern", "liga", "ss03"' }}
          >
            <span className="block">Hi, I'm Udayan</span>
            <span className="text-on-dark">Director of Products</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="h-8 overflow-hidden mb-8"
          >
            <p className="text-lg md:text-xl text-body">
              Specializing in{' '}
              <span className="text-accent-yellow font-medium">
                {keywords[currentWord]}
              </span>
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-base md:text-lg text-mute max-w-2xl mx-auto mb-10"
          >
            A builder at heart, product thinker by trade, and Martech specialist by design.
            I help brands transform communication into conversions through innovation in CPaaS,
            automation, and AI-driven user journeys.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-col sm:flex-row justify-center gap-3"
          >
            <a href="#projects" className="btn-primary-raycast">
              Explore Projects
            </a>
            <a href="#contact" className="btn-secondary-raycast border border-hairline">
              Get in Touch
            </a>
          </motion.div>

          {/* Highlight metrics — Raycast-style hairline card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6, ease: 'easeOut' }}
            className="mt-16 p-6 md:p-8 bg-surface border border-hairline rounded-lg"
          >
            <div className="text-xs uppercase tracking-[0.2em] text-ash mb-4">Highlights</div>
            <div className="grid gap-8 sm:grid-cols-3">
              <div className="bg-surface-elevated border border-hairline rounded-md p-5 text-center">
                <div className="text-2xl font-semibold text-ink">₹100 CR</div>
                <div className="text-sm text-mute mt-1">ARR Impact</div>
              </div>
              <div className="bg-surface-elevated border border-hairline rounded-md p-5 text-center">
                <div className="text-2xl font-semibold text-ink">11</div>
                <div className="text-sm text-mute mt-1">Hero Products</div>
              </div>
              <div className="bg-surface-elevated border border-hairline rounded-md p-5 text-center">
                <div className="text-2xl font-semibold text-ink">2025</div>
                <div className="text-sm text-mute mt-1">MartechAI Award</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        href="#about"
        className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-ash hover:text-body transition-colors"
      >
        <ArrowDown className="h-6 w-6" />
      </motion.a>
    </section>
  );
};

export default Hero;
