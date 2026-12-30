
import { useState, useEffect } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';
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
    <section id="home" className="relative min-h-screen flex items-center justify-center bg-bg pt-24 pb-20">
      {/* Cosmic Orange gradient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10"
           style={{
             background: 'radial-gradient(1200px 800px at 20% -10%, rgba(255,140,0,0.12), transparent), radial-gradient(1000px 600px at 80% 20%, rgba(255,140,0,0.08), transparent), radial-gradient(800px 400px at 50% 50%, rgba(255,140,0,0.05), transparent)'
           }} />
      
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-text"
          >
            <span className="block">Hi, I'm Udayan</span>
            <span className="text-gradient">Director of Products</span>
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="h-8 overflow-hidden mb-8"
          >
            <p className="text-xl md:text-2xl font-medium text-subt">
              Specializing in <span className="text-accent font-bold animate-pulse-slow">{keywords[currentWord]}</span>
            </p>
          </motion.div>
          
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-lg md:text-xl text-subt mb-10 max-w-2xl mx-auto"
          >
            A builder at heart, product thinker by trade, and Martech specialist by design. 
            I help brands transform communication into conversions through innovation in CPaaS, 
            automation, and AI-driven user journeys.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <Button asChild className="px-5 py-3 text-sm font-medium bg-button-bg hover:bg-button-bg/90 transition-colors duration-200 rounded-xl2 text-button-text">
              <a href="#projects"><span>Explore Projects</span></a>
            </Button>
            <Button asChild className="px-5 py-3 text-sm font-medium bg-button-bg hover:bg-button-bg/90 transition-colors duration-200 rounded-xl2 text-button-text">
              <a href="#contact"><span>Get in Touch</span></a>
            </Button>
          </motion.div>

          {/* Glass highlight card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6, ease: 'easeOut' }}
            className="mt-16 p-6 md:p-8 glass"
          >
            <div className="text-sm uppercase tracking-widest text-subt">Highlights</div>
            <NetcoreGrowth />
            <div className="mt-4 grid grid-cols-2 gap-4">
              <Metric label="Hero Products" value="11" />
              <Metric label="MartechAI Award" value="2025" />
            </div>
          </motion.div>
        </div>
      </div>
      
      <motion.a
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        href="#about" 
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-float"
      >
        <ArrowDown className="h-8 w-8 text-accent" />
      </motion.a>
    </section>
  );
};

// The start is ARR and the end is a five-year total, so each keeps its own label.
function NetcoreGrowth() {
  return (
    <div className="mt-3 rounded-xl2 border border-button-bg/40 bg-button-bg/10 p-5">
      <p className="text-sm font-medium text-text">Five years at Netcore</p>
      <div className="mt-3 flex flex-col items-center gap-3 sm:flex-row sm:justify-center sm:gap-8">
        <div>
          <p className="text-3xl font-semibold text-text">₹2 CR</p>
          <p className="mt-1 text-sm text-subt">ARR at the start</p>
        </div>
        <ArrowRight role="img" aria-label="to" className="h-8 w-8 shrink-0 rotate-90 text-text sm:rotate-0" />
        <div>
          <p className="text-4xl font-bold text-text md:text-5xl">₹500 CR</p>
          <p className="mt-1 text-sm text-subt">Cumulative revenue over five years, across products I led</p>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45 }}
      className="rounded-xl2 border border-button-bg/10 bg-button-bg/5 p-5"
    >
      <div className="text-3xl font-semibold text-text">{value}</div>
      <div className="text-subt text-sm mt-1">{label}</div>
    </motion.div>
  )
}

export default Hero;
