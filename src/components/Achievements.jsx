import { motion } from 'framer-motion';
import { FaTrophy, FaUserTie, FaUsersCog } from 'react-icons/fa';

const achievements = [
  {
    title: 'Merit Certificate',
    description: 'Awarded for academic excellence in B.Tech.',
    icon: FaTrophy,
    color: 'text-yellow-400'
  },
  {
    title: 'Class Leader',
    description: 'Serving as the Class Leader, demonstrating strong leadership and management skills.',
    icon: FaUserTie,
    color: 'text-neon-blue'
  },
  {
    title: 'Event Coordinator',
    description: 'Coordinated technical events like \'Strides\', managing logistics and team coordination.',
    icon: FaUsersCog,
    color: 'text-neon-purple'
  }
];

export default function Achievements() {
  return (
    <section className="py-20 px-6 md:px-12 bg-white/5">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Achievements & <span className="text-gradient">Leadership</span></h2>
          <div className="w-20 h-1 bg-neon-blue mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-2xl text-center glass-panel-hover flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6">
                <item.icon className={`text-4xl ${item.color}`} />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
