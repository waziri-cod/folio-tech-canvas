import React from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center pt-20 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Bridging the gap between <span className="text-primary">Humanities</span> and <span className="text-primary">Technology</span>.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg">
            Hi, I'm <span className="font-semibold text-foreground">John Doe</span>. A Bachelor of Arts graduate with a passion for software engineering. I build clean, modern, and accessible digital experiences.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-all hover:scale-105"
            >
              Hire Me <ArrowRight size={18} />
            </a>
            <button
              className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-6 py-3 rounded-full font-semibold hover:bg-secondary/80 transition-all hover:scale-105"
              onClick={() => window.open('/resume.pdf', '_blank')}
            >
              Download CV <Download size={18} />
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-primary/20 rounded-3xl rotate-6 animate-pulse"></div>
            <img
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/b5a66526-cd45-4698-96ad-959b134d33d0/profile-picture-b89e1d66-1771491324804.webp"
              alt="Profile"
              className="relative z-10 w-full h-full object-cover rounded-3xl shadow-2xl border-2 border-primary/50"
            />
            <div className="absolute -bottom-6 -right-6 bg-background p-4 rounded-2xl shadow-xl border z-20 hidden md:block">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Available for work</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}