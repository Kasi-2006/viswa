import { motion } from 'framer-motion';
import { FaCertificate } from 'react-icons/fa';

const certifications = [
  {
    name: 'Salesforce Certified Agentforce Specialist',
    issuer: 'Salesforce',
  },
  {
    name: 'Google Cloud – Introduction to SQL',
    issuer: 'Google Cloud',
  }
];

export default function Certifications() {
  return (
    <section className="py-20 px-6 md:px-12 relative overflow-hidden">
      {/* Background flare */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-neon-purple/20 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Licenses & <span className="text-gradient">Certifications</span></h2>
          <div className="w-20 h-1 bg-neon-purple mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certifications.map((cert, idx) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-2xl flex items-center space-x-6 glass-panel-hover"
            >
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple p-[2px]">
                <div className="w-full h-full bg-dark-bg rounded-full flex items-center justify-center">
                  <FaCertificate className="text-neon-purple text-2xl" />
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">{cert.name}</h3>
                <p className="text-neon-blue font-mono text-sm">{cert.issuer}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
