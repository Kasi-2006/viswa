import { motion } from 'framer-motion';
import { FaCode, FaServer, FaBrain, FaTools } from 'react-icons/fa';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: FaCode,
    skills: [
      { name: 'Python', level: 90 },
      { name: 'Java', level: 85 },
      { name: 'C', level: 80 },
    ]
  },
  {
    title: 'Web Development',
    icon: FaServer,
    skills: [
      { name: 'HTML/CSS/JS', level: 95 },
      { name: 'React', level: 85 },
      { name: 'Node.js', level: 80 },
    ]
  },
  {
    title: 'AI & Machine Learning',
    icon: FaBrain,
    skills: [
      { name: 'Machine Learning', level: 85 },
      { name: 'NLP', level: 80 },
      { name: 'Prompt Engineering', level: 90 },
    ]
  },
  {
    title: 'Tools & Technologies',
    icon: FaTools,
    skills: [
      { name: 'Git & GitHub', level: 90 },
      { name: 'SQL/NoSQL', level: 85 },
      { name: 'Gemini/OpenAI API', level: 90 },
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6 md:px-12">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Technical <span className="text-gradient">Skills</span></h2>
          <div className="w-20 h-1 bg-neon-blue mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-2xl glass-panel-hover"
            >
              <div className="flex items-center space-x-4 mb-6">
                <category.icon className="text-3xl text-neon-blue" />
                <h3 className="text-2xl font-bold text-white">{category.title}</h3>
              </div>
              
              <div className="space-y-6">
                {category.skills.map(skill => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2 text-sm font-medium">
                      <span className="text-gray-300">{skill.name}</span>
                      <span className="text-neon-purple">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-800 rounded-full h-2">
                      <motion.div
                        className="bg-gradient-to-r from-neon-blue to-neon-purple h-2 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
