import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const projects = [
  {
    title: 'Gradyx AI Enhanced Evaluator',
    description: 'An AI-powered web application automating exam paper evaluation. It replaces manual grading with an automated pipeline extracting handwritten text and using NLP-based analysis (Gemini API) for quick, reliable grading.',
    tech: ['Python', 'Machine Learning', 'NLP', 'Gemini API', 'React'],
    github: 'https://github.com/Kasi-2006/Gradyx-AI-Enhanced-Evalutor',
    live: '#https://gradyx-evaluation.vercel.app/',
    image: 'https://i.postimg.cc/J7H2r8mt/Screenshot-2026-05-22-114811.png' // Put your image path here, e.g., '/projects/gradyx.png'
  },
  {
    title: 'Personal Portfolio Website',
    description: 'A modern, premium, responsive personal portfolio website built with React and Tailwind CSS. Features glassmorphism effects, smooth animations, and a clean futuristic UI.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    github: '#',
    live: '#',
    image: '' // Put your image path here, e.g., '/projects/portfolio.png'
  },
  {
    title: 'Studystack',
    description: 'StudyStack is a centralized platform designed for students to easily access and manage all of their academic resources in one convenient place..',
    tech: ['Java', 'Android SDK', 'SQLite'],
    github: 'https://github.com/Kasi-2006/StudyStack',
    live: 'https://studystack-500ac.web.app/',
    image: 'https://i.postimg.cc/rpt8Gbxr/Screenshot-2026-05-22-114208.png'
  },
  {
    title: 'Smart spend Ai',
    description: 'SmartSpend AI is an AI-powered financial assistant that helps users make smarter spending and investment decisions through personalized insights and recommendations.',
    tech: ['Python', 'Pandas', 'Matplotlib', 'SQL'],
    github: '#',
    live: 'https://smartspend-ai-12345.web.app/',
    image: 'https://i.postimg.cc/d1vSg9Nr/Screenshot-2026-05-24-113802.png' // Put your image path here, e.g., '/projects/data-pipeline.png'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 md:px-12">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
          <div className="w-20 h-1 bg-neon-purple mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel rounded-2xl overflow-hidden glass-panel-hover group"
            >
              {/* Project Image */}
              <div className="h-48 bg-gray-800 relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 group-hover:opacity-0 transition-opacity duration-500 z-10" />
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-gray-900 via-purple-950/20 to-slate-900 flex items-center justify-center text-gray-500 font-semibold group-hover:scale-110 transition-all duration-500">
                    <span className="text-sm tracking-wider text-neon-blue/60 group-hover:text-neon-blue transition-colors">
                      {project.title}
                    </span>
                  </div>
                )}
              </div>

              {/* Project Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-neon-blue transition-colors">{project.title}</h3>
                <p className="text-gray-400 mb-6 line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map(tech => (
                    <span key={tech} className="px-3 py-1 text-xs font-medium bg-white/5 border border-white/10 rounded-full text-neon-purple">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-4">
                  <a href={project.github} className="flex items-center space-x-2 text-gray-300 hover:text-neon-blue transition-colors">
                    <FaGithub size={20} />
                    <span>Code</span>
                  </a>
                  <a href={project.live} className="flex items-center space-x-2 text-gray-300 hover:text-neon-purple transition-colors">
                    <FaExternalLinkAlt size={18} />
                    <span>Live Preview</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
