import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', to: '/' },
    { name: 'About', to: '/about' },
    { name: 'Team', to: '/team' },
    { name: 'Services', to: '/services' },
    { name: 'Recent Projects', to: '/projects' },
    { name: 'Enamalio', to: '/enamalio' },
    { name: 'Careers', to: '/careers' },
    { name: 'Contact', to: '/contact' },
  ];

  const sidebarVariants = {
    closed: {
      opacity: 0,
      x: "100%",
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40,
        when: "afterChildren"
      }
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 40,
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    closed: { opacity: 0, y: 20 },
    open: { opacity: 1, y: 0 }
  };

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'glass py-4 shadow-lg' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-lg sm:text-xl lg:text-2xl font-bold font-heading text-white tracking-wide relative z-50 flex items-center gap-1.5 group shrink-0">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-1.5"
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 group-hover:from-primary group-hover:to-secondary transition-all duration-300">Nexavanta</span>
              <span className="text-primary group-hover:text-white transition-colors duration-300">Tech Solutions</span>
            </motion.span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link, index) => {
              const isActive = pathname === link.to;
              return (
                <Link
                  key={link.name}
                  to={link.to}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  <span className="relative z-10">{link.name}</span>
                  {(hoveredIndex === index || (hoveredIndex === null && isActive)) && (
                    <motion.div
                      layoutId="navbar-hover"
                      className={`absolute inset-0 rounded-full ${
                        isActive ? 'bg-primary/25 border border-primary/40' : 'bg-white/10'
                      }`}
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </Link>
              );
            })}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="ml-3"
            >
              <Link
                to="/contact"
                className="px-5 py-2 bg-gradient-to-r from-primary to-secondary rounded-full text-white text-sm lg:text-base font-medium shadow-lg shadow-primary/25 hover:shadow-primary/50 transition-all whitespace-nowrap inline-block"
              >
                Let's Talk
              </Link>
            </motion.div>
          </div>

          {/* Mobile Menu Button - Visible when menu is closed */}
          <div className="lg:hidden z-[60] relative">
            <button 
              onClick={() => setIsOpen(true)} 
              className="text-white p-2 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Open menu"
            >
              <Menu size={28} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay - Portaled to Body */}
      {createPortal(
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={sidebarVariants}
              className="fixed inset-0 bg-black/95 backdrop-blur-xl lg:hidden z-[100] overflow-y-auto overflow-x-hidden"
            >
              {/* Close Button inside Overlay */}
              <div className="absolute top-6 right-6 z-[101]">
                <button 
                  onClick={() => setIsOpen(false)} 
                  className="text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                  aria-label="Close menu"
                >
                  <X size={28} />
                </button>
              </div>

               <div className="min-h-full flex flex-col items-center justify-center p-8">
                  <div className="flex flex-col items-center gap-6 w-full max-w-sm">
                    {navLinks.map((link) => (
                      <motion.div key={link.name} variants={itemVariants}>
                        <Link
                          to={link.to}
                          onClick={() => setIsOpen(false)}
                          className={`text-3xl font-heading font-bold transition-all text-center block ${
                            pathname === link.to
                              ? 'text-gradient'
                              : 'text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 hover:from-primary hover:to-secondary'
                          }`}
                        >
                          {link.name}
                        </Link>
                      </motion.div>
                    ))}
                    
                    <motion.div variants={itemVariants} className="w-full pt-8 flex flex-col items-center gap-6 border-t border-white/10">
                       <Link 
                         to="/contact" 
                         onClick={() => setIsOpen(false)}
                         className="w-full py-4 text-center bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-bold shadow-lg shadow-primary/25 text-lg"
                       >
                          Let's Talk
                       </Link>

                      <div className="flex space-x-8">
                        <a href="https://github.com/NitheeshP19" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors transform hover:scale-110" aria-label="GitHub"><Github size={24} /></a>
                        <a href="https://www.linkedin.com/company/nexavanta-tech-solutions" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors transform hover:scale-110" aria-label="LinkedIn"><Linkedin size={24} /></a>
                        <a href="mailto:info@nexavanta.me" className="text-gray-400 hover:text-white transition-colors transform hover:scale-110" aria-label="Email"><Mail size={24} /></a>
                      </div>
                    </motion.div>
                 </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

export default Navbar;
