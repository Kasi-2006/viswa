import { motion } from 'framer-motion';
import { FaGraduationCap, FaMapMarkerAlt, FaCode } from 'react-icons/fa';

export default function About() {
  return (
    <section id="about" className="py-20 px-6 md:px-12 relative">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">About <span className="text-gradient">Me</span></h2>
          <div className="w-20 h-1 bg-neon-purple mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-panel p-8 rounded-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-blue to-neon-purple transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            <h3 className="text-2xl font-bold mb-6 text-white">Professional Summary</h3>
            <p className="text-gray-300 leading-relaxed mb-6">
              I am a passionate AI Engineering student and software developer with a strong foundation in building real-world AI applications and full-stack web development. My goal is to leverage artificial intelligence and modern web technologies to solve complex problems and create intelligent digital experiences.
            </p>
            <p className="text-gray-300 leading-relaxed">
              With a CGPA of 9.1 in my B.Tech CSE (Artificial Intelligence) program, I combine strong analytical thinking with practical coding skills to continuously learn and innovate.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="glass-panel p-6 rounded-xl flex items-start space-x-4 glass-panel-hover cursor-none">
              <div className="p-3 bg-neon-blue/10 text-neon-blue rounded-lg">
                <FaGraduationCap size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-1">Education</h4>
                <p className="text-gray-400">B.Tech in CSE (Artificial Intelligence)</p>
                <p className="text-neon-blue text-sm">Pragati Engineering College • CGPA: 9.1</p>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-xl flex items-start space-x-4 glass-panel-hover cursor-none">
              <div className="p-3 bg-neon-purple/10 text-neon-purple rounded-lg">
                <FaCode size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-1">Focus Areas</h4>
                <p className="text-gray-400">AI, Machine Learning, Web Development</p>
                <p className="text-neon-purple text-sm">Python, Java, React, Node.js</p>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-xl flex items-start space-x-4 glass-panel-hover cursor-none">
              <div className="p-3 bg-white/5 text-gray-300 rounded-lg">
                <FaMapMarkerAlt size={24} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-1">Location</h4>
                <p className="text-gray-400">Rajahmundry, Andhra Pradesh, India</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
