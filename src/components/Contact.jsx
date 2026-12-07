import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Instagram, CheckCircle2, AlertCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'loading', message: 'Sending message...' });

    // Format the message for WhatsApp navigation to 9952813588
    const messageText = `Hi Nexavanta,\n\nName: ${formData.name}\nEmail: ${formData.email}\nService: ${formData.service || 'General Inquiry'}\n\nMessage:\n${formData.message}`;
    const whatsappUrl = `https://wa.me/919952813588?text=${encodeURIComponent(messageText)}`;

    try {
      // Background attempt to contact API if backend is running
      fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      }).catch(() => null);

      setStatus({ state: 'success', message: 'Opening WhatsApp to send your message to Nexavanta Tech Solutions (+91 99528 13588)...' });
      
      // Navigate to WhatsApp
      const newWindow = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      if (!newWindow || newWindow.closed || typeof newWindow.closed === 'undefined') {
        window.location.href = whatsappUrl;
      }

      setFormData({ name: '', email: '', service: '', message: '' });
    } catch {
      window.location.href = whatsappUrl;
    }
  };

  return (
    <section id="contact" className="py-20 relative flex items-center justify-center min-h-screen">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-radial-gradient from-secondary/5 to-transparent blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl w-full mx-auto px-6 relative z-10">
        <motion.div
           initial={{ opacity: 0, scale: 0.95 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-12 shadow-2xl overflow-hidden relative"
        >
            <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                <Send size={200} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                <div>
                     <h2 className="text-2xl md:text-4xl font-bold font-heading mb-6">
                        Let's <span className="text-gradient">Connect</span>
                     </h2>
                     <p className="text-gray-400 mb-8 leading-relaxed">
                        Have a project in mind or just want to say hi? We're always open to discussing new ideas and opportunities.
                     </p>

                     <div className="space-y-6">
                        <ContactItem icon={<Mail className="text-primary" />} label="Email" value="nitheeshengineer@gmail.com" href="mailto:nitheeshengineer@gmail.com" />
                        <ContactItem icon={<Phone className="text-secondary" />} label="Phone" value="+91 99528 13588" href="tel:+919952813588" />
                        <ContactItem icon={<MapPin className="text-accent" />} label="Location" value="Coimbatore, Tamil Nadu, India" />
                     </div>
                     
                     <div className="flex space-x-4 mt-8">
                        <SocialIcon icon={<Github size={20} />} href="https://github.com/NitheeshP19" label="GitHub" />
                        <SocialIcon icon={<Linkedin size={20} />} href="https://www.linkedin.com/company/nexavanta-tech-solutions" label="LinkedIn" />
                        <SocialIcon icon={<Instagram size={20} />} href="https://instagram.com" label="Instagram" />
                     </div>
                </div>

                <form className="space-y-4 relative z-10" onSubmit={handleSubmit}>
                    <AnimatePresence>
                      {status.state === 'success' && (
                        <motion.div 
                          initial={{ opacity: 0, y: -10 }} 
                          animate={{ opacity: 1, y: 0 }} 
                          exit={{ opacity: 0 }} 
                          className="p-4 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-sm flex items-center gap-3"
                        >
                          <CheckCircle2 size={20} className="shrink-0 text-emerald-400" />
                          <span>{status.message}</span>
                        </motion.div>
                      )}
                      {status.state === 'error' && (
                        <motion.div 
                          initial={{ opacity: 0, y: -10 }} 
                          animate={{ opacity: 1, y: 0 }} 
                          exit={{ opacity: 0 }} 
                          className="p-4 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 text-sm flex items-center gap-3"
                        >
                          <AlertCircle size={20} className="shrink-0 text-red-400" />
                          <span>{status.message}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div>
                        <label htmlFor="contact-name" className="block text-gray-400 text-sm mb-2">Name</label>
                        <input 
                          id="contact-name"
                          name="name"
                          type="text" 
                          required 
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-all duration-300 focus:bg-white/10 hover:bg-white/10 focus:shadow-[0_0_15px_rgba(66,153,225,0.3)] placeholder:text-gray-600 will-change-transform" 
                          placeholder="John Doe" 
                        />
                    </div>
                    <div>
                        <label htmlFor="contact-email" className="block text-gray-400 text-sm mb-2">Email</label>
                        <input 
                          id="contact-email"
                          name="email"
                          type="email" 
                          required 
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-all duration-300 focus:bg-white/10 hover:bg-white/10 focus:shadow-[0_0_15px_rgba(66,153,225,0.3)] placeholder:text-gray-600 will-change-transform" 
                          placeholder="john@example.com" 
                        />
                    </div>
                    
                    <div>
                        <label htmlFor="contact-service" className="block text-gray-400 text-sm mb-2">Service You Want</label>
                        <div className="relative group">
                            <select 
                                id="contact-service"
                                name="service"
                                required 
                                value={formData.service}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-all duration-300 appearance-none cursor-pointer focus:bg-white/10 hover:bg-white/10 hover:border-primary/50 focus:shadow-[0_0_15px_rgba(66,153,225,0.3)] will-change-transform"
                            >
                                <option value="" disabled className="bg-dark text-gray-500">Select a Service</option>
                                <option value="Web Development" className="bg-dark">Web Development</option>
                                <option value="App Development" className="bg-dark">App Development</option>
                                <option value="UI/UX Design" className="bg-dark">UI/UX Design</option>
                                <option value="VFX & Animations" className="bg-dark">VFX & Animations</option>
                                <option value="Content Creation" className="bg-dark">Content Creation</option>
                                <option value="Video Editing" className="bg-dark">Video Editing</option>
                                <option value="SEO Optimization" className="bg-dark">SEO Optimization</option>
                                <option value="Cloud Architecture" className="bg-dark">Cloud Architecture</option>
                                <option value="Page Automation" className="bg-dark">Page Automation</option>
                                <option value="Other" className="bg-dark">Other</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400 group-hover:text-primary transition-colors transform group-hover:scale-125 duration-300">
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="contact-message" className="block text-gray-400 text-sm mb-2">Message</label>
                        <textarea 
                          id="contact-message"
                          name="message"
                          required 
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary transition-all duration-300 h-32 resize-none focus:bg-white/10 hover:bg-white/10 focus:shadow-[0_0_15px_rgba(66,153,225,0.3)] placeholder:text-gray-600 will-change-transform" 
                          placeholder="Tell us about your project..."
                        ></textarea>
                    </div>
                    <motion.button 
                        whileHover={{ scale: 1.02, textShadow: "0 0 8px rgb(255,255,255)" }}
                        whileTap={{ scale: 0.98 }}
                        disabled={status.state === 'loading'}
                        className="w-full py-4 bg-gradient-to-r from-primary to-secondary rounded-lg text-white font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 relative overflow-hidden group will-change-transform disabled:opacity-50 cursor-pointer"
                        type="submit"
                    >
                        <span className="relative z-10">
                          {status.state === 'loading' ? 'Sending...' : 'Send Message'}
                        </span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                    </motion.button>
                </form>
            </div>
        </motion.div>
      </div>
    </section>
  );
};

const ContactItem = ({ icon, label, value, href }) => {
  const content = (
    <div className="flex items-start gap-4">
      <div className="p-3 bg-white/5 rounded-lg shrink-0">
        {icon}
      </div>
      <div>
        <p className="text-gray-500 text-sm">{label}</p>
        <p className="text-white font-medium">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} className="block hover:opacity-80 transition-opacity">
        {content}
      </a>
    );
  }

  return <div>{content}</div>;
};

const SocialIcon = ({ icon, href, label }) => (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer" 
      aria-label={label}
      className="p-3 bg-white/5 rounded-full text-gray-400 hover:text-white hover:bg-primary transition-all duration-300"
    >
        {icon}
    </a>
);

export default Contact;
