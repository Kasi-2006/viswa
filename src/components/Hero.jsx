import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiHackerrank, SiLeetcode } from 'react-icons/si';

const TypeWriter = ({ text, delay = 100 }) => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setCurrentText(prevText => prevText + text[currentIndex]);
        setCurrentIndex(prevIndex => prevIndex + 1);
      }, delay);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, delay, text]);

  return <span>{currentText}<motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }}>|</motion.span></span>;
};

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 relative px-6 md:px-12">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Text Content */}
        <div className="flex flex-col space-y-6 z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-neon-blue font-mono mb-2">Hello World! I'm</h2>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-2">
              Ruttala Kasi Viswanadh
            </h1>
            <h3 className="text-2xl md:text-3xl font-semibold text-gray-400 mb-6 h-10">
              <TypeWriter text="AI & Software Developer" delay={100} />
            </h3>
            <p className="text-lg text-gray-300 max-w-xl leading-relaxed">
              Passionate AI Engineer & Full Stack Developer building intelligent and impactful digital experiences. Currently studying B.Tech in CSE (AI) with a CGPA of 9.1.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <a href="/resume.pdf" download="Kasi_Viswanadh_Resume.pdf" className="px-8 py-3 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-semibold hover:scale-105 transition-transform shadow-[0_0_15px_rgba(188,19,254,0.5)]">
              Download Resume
            </a>
            <a href="#contact" className="px-8 py-3 rounded-full border border-gray-600 hover:border-neon-blue hover:text-neon-blue transition-colors font-semibold glass-panel">
              Contact Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex items-center space-x-6 pt-6 text-gray-400"
          >
            <a href="https://github.com/Kasi-2006" target="_blank" rel="noreferrer" className="hover:text-neon-blue transition-colors text-2xl">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/ruttala-kasi-viswanadh-48b111359/" target="_blank" rel="noreferrer" className="hover:text-neon-purple transition-colors text-2xl">
              <FaLinkedin />
            </a>
            <a href="https://www.hackerrank.com/profile/24a31a43c4" target="_blank" rel="noreferrer" className="hover:text-emerald-400 transition-colors text-2xl" title="HackerRank">
              <SiHackerrank />
            </a>
            <a href="https://leetcode.com/u/24A31A43C4/" target="_blank" rel="noreferrer" className="hover:text-amber-500 transition-colors text-2xl" title="LeetCode">
              <SiLeetcode />
            </a>
          </motion.div>
        </div>

        {/* Image/Visual Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center items-center z-10"
        >
          <img
            src="https://i.postimg.cc/3xjvc5Z3/Chat-GPT-Image-May-20-2026-08-42-26-AM.png"
            alt="Ruttala Kasi Viswanadh"
            className="w-full max-w-[450px] h-auto border border-white/10 shadow-[0_15px_35px_rgba(0,0,0,0.5)]"
          />
        </motion.div>

      </div>
    </section>
  );
}
