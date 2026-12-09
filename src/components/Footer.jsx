import React from 'react';
import { Github, Linkedin, Mail, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black/80 backdrop-blur-md border-t border-white/5 py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h3 className="text-2xl font-bold font-heading text-white">
            Nexavanta <span className="text-primary">Tech Solutions</span>
          </h3>
          <p className="text-gray-400 mt-2 text-sm">
            Coimbatore &bull;{' '}
            <a href="mailto:info@nexavanta.me" className="hover:text-white transition-colors">
              info@nexavanta.me
            </a>
          </p>
        </div>

        <div className="flex space-x-6">
          <SocialLink href="https://github.com/NitheeshP19" icon={<Github size={20} />} label="GitHub" />
          <SocialLink href="https://www.linkedin.com/company/nexavanta-tech-solutions" icon={<Linkedin size={20} />} label="LinkedIn" />
          <SocialLink href="https://instagram.com" icon={<Instagram size={20} />} label="Instagram" />
          <SocialLink href="mailto:info@nexavanta.me" icon={<Mail size={20} />} label="Email" />
        </div>

        <div className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} Nexavanta Tech Solutions. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

const SocialLink = ({ href, icon, label }) => (
  <a 
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="p-3 bg-white/5 rounded-full text-gray-400 hover:bg-white/10 hover:text-white hover:scale-110 transition-all duration-300"
  >
    {icon}
  </a>
);

export default Footer;
