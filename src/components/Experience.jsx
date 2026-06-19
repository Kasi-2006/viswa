import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';

const experiences = [
  {
    role: 'AWS AIML Virtual Internship',
    company: 'EduSkills',
    date: 'Recent',
    description: 'Completed a virtual internship focusing on Amazon Web Services and Artificial Intelligence / Machine Learning solutions.',
  },
  {
    role: 'Google Android Developer Virtual Internship',
    company: 'EduSkills',
    date: 'Recent',
    description: 'Learned modern Android development practices and built applications as part of the Google Android Developer program.',
  },
  {
    role: 'Ui path Rpa Virtual Internship',
    company: 'coursea',
    date: '2024-8-8',
    description: 'Learned modern Android development practices and built applications as part of the Google Android Developer program.',
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 md:px-12">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Internship & <span className="text-gradient">Experience</span></h2>
          <div className="w-20 h-1 bg-neon-blue mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-gray-800 transform md:-translate-x-1/2 rounded-full" />

          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className={`relative flex flex-col md:flex-row items-start md:items-center mb-12 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* Icon / Marker */}
              <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-12 h-12 bg-dark-bg border-4 border-neon-blue rounded-full flex items-center justify-center z-10 shadow-[0_0_15px_rgba(0,243,255,0.5)]">
                <FaBriefcase className="text-neon-blue text-sm" />
              </div>

              {/* Content */}
              <div className={`ml-20 md:ml-0 md:w-1/2 ${idx % 2 === 0 ? 'md:pl-16' : 'md:pr-16 text-left md:text-right'}`}>
                <div className="glass-panel p-6 rounded-2xl glass-panel-hover text-left">
                  <span className="text-neon-purple font-mono text-sm mb-2 block">{exp.date}</span>
                  <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
                  <h4 className="text-gray-400 mb-4">{exp.company}</h4>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
