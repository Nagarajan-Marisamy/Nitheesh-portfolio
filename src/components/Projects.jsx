import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye, X, ArrowRight } from 'lucide-react';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Cloudwalks Home Stay",
      category: "Hospitality Website",
      image: "./cloudwalks.png",
      description:
        "Website for a homestay in Kodaikanal, with rooms, gallery, blog and WhatsApp booking requests.",
      liveUrl: "https://www.cloudwalks.in",
    },
    {
      id: 2,
      title: "VVYAS Dental & Cosmetic Clinic",
      category: "Healthcare Website",
      image: "./vvyas.png",
      description:
        "Website for a dental clinic in Kodaikanal, with treatments, clinic tour, blog and appointment booking.",
      liveUrl: "https://www.vvyashealthcare.com",
    },
    {
      id: 3,
      title: "Selfie Smiles Vidula Dental Clinic",
      category: "Healthcare Website",
      image: "./selfiesmiles.png",
      description: "Website for a dental clinic.",
      liveUrl: "https://www.selfiesmilesviduladental.in/",
    },
    {
      id: 4,
      title: "I CUBE Engineering LLP",
      category: "Industrial & Engineering",
      image: "./icube.png?v=2",
      description:
        "Website for an engineering company in Erode that does component sourcing, gearbox services and design.",
      liveUrl: "https://www.icubeengg.com",
    },
    {
      id: 5,
      title: "Enamalio — Dental Clinic OS",
      category: "Healthcare SaaS",
      image: "/enamalio/assets/enamalio-logo.png",
      description:
        "Offline-first dental clinic management software with patient records, FDI odontogram charting, billing, and product demo video.",
      liveUrl: "/enamalio",
      isInternal: true,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="projects" className="pt-28 pb-20 min-h-[calc(100vh-80px)] relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-gradient from-primary/5 to-transparent blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">
            Recent <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A showcase of our websites and digital solutions built for clients across industries.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              variants={itemVariants}
              onSelect={() => setSelectedProject(project)}
            />
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mt-16"
        >
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-full text-white font-bold shadow-lg shadow-primary/25 hover:shadow-primary/50 hover:scale-105 transition-all"
          >
            Start Your Project <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

const ProjectCard = ({ project, variants, onSelect }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(project.image) && !imageFailed;

  return (
    <motion.div
      variants={variants}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="group rounded-2xl bg-white/[0.03] border border-white/5 backdrop-blur-md overflow-hidden relative flex flex-col"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
      <div className="absolute inset-0 border border-white/10 rounded-2xl group-hover:border-primary/30 transition-colors duration-500 pointer-events-none"></div>

      {/* Quick Preview Button (sibling to link for valid HTML) */}
      <button
        type="button"
        onClick={onSelect}
        aria-label={`Preview ${project.title}`}
        className="absolute top-4 right-4 z-20 p-2.5 bg-dark/70 hover:bg-primary border border-white/10 rounded-full text-gray-300 hover:text-white transition-colors backdrop-blur-sm"
      >
        <Eye size={16} />
      </button>

      {project.isInternal ? (
        <Link to={project.liveUrl} className="flex-1 flex flex-col relative z-10">
          {/* Card Header: Screenshot from public/ if present, otherwise simple name card */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-primary/20 via-dark to-secondary/20 flex items-center justify-center">
            {showImage ? (
              <>
                <img
                  src={project.image}
                  alt={project.title}
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover object-top transform group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-dark/70 to-transparent pointer-events-none"></div>
              </>
            ) : (
              <span className="text-xl md:text-2xl font-bold font-heading text-white text-center px-6 group-hover:text-gradient transition-all">
                {project.title}
              </span>
            )}
          </div>

          {/* Content */}
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              {project.category && (
                <span className="inline-block mb-3 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-medium">
                  {project.category}
                </span>
              )}
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gradient transition-all">
                {project.title}
              </h3>
              {project.description && (
                <p className="text-gray-400 text-sm mb-5 leading-relaxed">
                  {project.description}
                </p>
              )}
            </div>

            <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:text-accent transition-colors">
              <span>View Project Page</span>
              <ArrowRight size={16} />
            </div>
          </div>
        </Link>
      ) : (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex flex-col relative z-10"
        >
          {/* Card Header: Screenshot from public/ if present, otherwise simple name card */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-primary/20 via-dark to-secondary/20 flex items-center justify-center">
            {showImage ? (
              <>
                <img
                  src={project.image}
                  alt={project.title}
                  onError={() => setImageFailed(true)}
                  className="w-full h-full object-cover object-top transform group-hover:scale-[1.03] transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-dark/70 to-transparent pointer-events-none"></div>
              </>
            ) : (
              <span className="text-xl md:text-2xl font-bold font-heading text-white text-center px-6 group-hover:text-gradient transition-all">
                {project.title}
              </span>
            )}
          </div>

          {/* Content */}
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              {project.category && (
                <span className="inline-block mb-3 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-medium">
                  {project.category}
                </span>
              )}
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gradient transition-all">
                {project.title}
              </h3>
              {project.description && (
                <p className="text-gray-400 text-sm mb-5 leading-relaxed">
                  {project.description}
                </p>
              )}
            </div>

            <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary group-hover:text-accent transition-colors">
              <span>Visit Live Site</span>
              <ExternalLink size={16} />
            </div>
          </div>
        </a>
      )}
    </motion.div>
  );
};

const ProjectModal = ({ project, onClose }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = Boolean(project.image) && !imageFailed;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      data-lenis-prevent
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overscroll-contain"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        data-lenis-prevent
        className="bg-dark/95 border border-white/10 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto overscroll-contain backdrop-blur-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-br from-primary/20 via-dark to-secondary/20 flex items-center justify-center">
          {showImage ? (
            <>
              <img
                src={project.image}
                alt={project.title}
                onError={() => setImageFailed(true)}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-dark to-transparent pointer-events-none"></div>
            </>
          ) : (
            <span className="text-2xl md:text-3xl font-bold font-heading text-white text-center px-6">
              {project.title}
            </span>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-2 bg-black/50 rounded-full text-white hover:bg-primary transition-colors"
          >
            <X size={20} />
          </button>

          {project.category && (
            <div className="absolute bottom-4 left-6">
              <span className="px-3 py-1 rounded-full bg-primary text-white text-sm font-medium">
                {project.category}
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 md:p-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            {project.title}
          </h2>
          {project.description && (
            <p className="text-gray-300 mb-6 leading-relaxed">
              {project.description}
            </p>
          )}

          {project.liveUrl && (
            <div className="flex gap-4">
              {project.isInternal ? (
                <Link
                  to={project.liveUrl}
                  onClick={onClose}
                  className="flex-1 py-3 px-6 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-semibold text-center hover:shadow-lg hover:shadow-primary/30 transition-all inline-flex items-center justify-center gap-2"
                >
                  <span>View Project Page</span>
                  <ArrowRight size={18} />
                </Link>
              ) : (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-6 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-semibold text-center hover:shadow-lg hover:shadow-primary/30 transition-all inline-flex items-center justify-center gap-2"
                >
                  <span>Visit Live Site</span>
                  <ExternalLink size={18} />
                </a>
              )}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Projects;
