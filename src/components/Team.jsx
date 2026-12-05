import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin } from 'lucide-react';

const founders = [
  {
    name: 'Nitheesh P',
    initials: 'NP',
    role: 'Founder',
    bio: 'Full stack development, VFX and design.',
    github: 'https://github.com/NitheeshP19',
  },
  {
    name: 'Nagarajan M',
    initials: 'NM',
    role: 'Co-Founder',
    bio: 'B.Tech Information Technology student at KPRIET, Coimbatore.',
    github: 'https://github.com/Nagarajan-Marisamy',
    linkedin: 'https://linkedin.com/in/naga-rajan-m',
  },
];

const Team = () => (
  <section id="team" className="py-20 relative overflow-hidden">
    <div className="max-w-4xl mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">
          Our <span className="text-gradient">Founders</span>
        </h2>
        <p className="text-gray-400">The people behind Nexavanta Tech Solutions.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {founders.map((person) => (
          <motion.div
            key={person.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md text-center hover:border-primary/30 transition-colors"
          >
            <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl font-bold">
              {person.initials}
            </div>
            <h3 className="text-xl font-bold font-heading text-white">{person.name}</h3>
            <p className="text-primary font-medium mb-3">{person.role}</p>
            <p className="text-gray-400 text-sm mb-5">{person.bio}</p>
            <div className="flex justify-center gap-4">
              <a href={person.github} target="_blank" rel="noopener noreferrer" aria-label={`${person.name} on GitHub`} className="text-gray-400 hover:text-white">
                <Github size={20} />
              </a>
              {person.linkedin && (
                <a href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${person.name} on LinkedIn`} className="text-gray-400 hover:text-white">
                  <Linkedin size={20} />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Team;
