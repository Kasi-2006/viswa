import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt, FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiHackerrank, SiLeetcode } from 'react-icons/si';
import emailjs from '@emailjs/browser';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(''); // '', 'sending', 'success', 'error'

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      return;
    }

    setStatus('sending');

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      to_name: 'Kasi Viswanadh',
      message: formData.message,
      reply_to: formData.email,
    };

    emailjs.send(
      'service_oqwjrfm',
      'template_jm3n1sd',
      templateParams,
      'DFdS6p9KNc2SSgNz6'
    )
    .then(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    })
    .catch((err) => {
      console.error('EmailJS Error:', err);
      setStatus('error');
    });
  };

  return (
    <section id="contact" className="py-20 px-6 md:px-12 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-neon-blue/20 rounded-full blur-[100px] mix-blend-screen" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-purple/20 rounded-full blur-[100px] mix-blend-screen" />

      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Get In <span className="text-gradient">Touch</span></h2>
          <div className="w-20 h-1 bg-neon-purple mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Let's Connect</h3>
            <p className="text-gray-400 mb-8 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions. Feel free to reach out to me!
            </p>

            <div className="space-y-4">
              <a href="mailto:contact@example.com" className="glass-panel p-4 rounded-xl flex items-center space-x-4 glass-panel-hover group block w-full text-left cursor-none">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-neon-blue group-hover:bg-neon-blue group-hover:text-white transition-colors">
                  <FaEnvelope />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email Me</p>
                  <p className="text-gray-300 font-medium">kasiviswanadhruttala4@gmail.com</p>
                </div>
              </a>

              <div className="glass-panel p-4 rounded-xl flex items-center space-x-4 glass-panel-hover group cursor-none">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-neon-purple group-hover:bg-neon-purple group-hover:text-white transition-colors">
                  <FaPhoneAlt />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Call Me</p>
                  <p className="text-gray-300 font-medium">+91 8019450361</p>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-xl flex items-center space-x-4 glass-panel-hover group cursor-none">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-gray-400 group-hover:bg-gray-400 group-hover:text-white transition-colors">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="text-gray-300 font-medium">Rajahmundry, AP, India</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4 pt-6">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-neon-blue hover:border-neon-blue transition-colors">
                <FaLinkedin size={20} />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-neon-purple hover:border-neon-purple transition-colors">
                <FaGithub size={20} />
              </a>
              <a href="https://www.hackerrank.com/profile/24a31a43c4" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-emerald-400 hover:border-emerald-400 transition-colors" title="HackerRank">
                <SiHackerrank size={20} />
              </a>
              <a href="https://leetcode.com/u/24A31A43C4/" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-gray-400 hover:text-amber-500 hover:border-amber-500 transition-colors" title="LeetCode">
                <SiLeetcode size={20} />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <form onSubmit={handleSubmit} className="glass-panel p-8 rounded-2xl flex flex-col space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Your Name</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Your Email</label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-purple transition-colors"
                  placeholder="Enter your email address"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Your Message</label>
                <textarea
                  id="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-neon-blue transition-colors resize-none"
                  placeholder="How can I help you?"
                />
              </div>
              
              {status === 'success' && (
                <p className="text-green-400 text-sm font-medium text-center">
                  Message sent successfully!
                </p>
              )}
              {status === 'error' && (
                <p className="text-red-400 text-sm font-medium text-center">
                  Failed to send message. Please try again.
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full py-4 rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold hover:scale-[1.02] transition-transform shadow-[0_0_15px_rgba(0,243,255,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
