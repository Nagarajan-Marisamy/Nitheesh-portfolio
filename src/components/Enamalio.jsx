import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Play } from 'lucide-react';

const Enamalio = () => {
  return (
    <section className="pt-28 pb-20 min-h-[calc(100vh-80px)] relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-gradient from-primary/5 to-transparent blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={16} />
            Back to Recent Projects
          </Link>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="inline-block mb-3 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-medium">
                Healthcare SaaS · Dental Clinic OS
              </span>
              <h1 className="text-4xl md:text-5xl font-bold font-heading mb-3">
                <span className="text-gradient">Enamalio</span>
              </h1>
              <p className="text-gray-400 max-w-2xl">
                Offline-first dental clinic management software — patients, odontogram charting,
                appointments, billing, stock, and staff in one desktop app.
              </p>
            </div>

            <a
              href="/enamalio/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-full text-white font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/50 hover:scale-105 transition-all self-start md:self-auto"
            >
              <span>Open Full Page</span>
              <ExternalLink size={16} />
            </a>
          </div>
        </motion.div>

        {/* Video Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md p-4 md:p-6"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-primary mb-4">
            <Play size={16} />
            <span>Product Film</span>
          </div>
          <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
            <video
              controls
              playsInline
              preload="metadata"
              poster="/enamalio/assets/enamalio-logo.png"
              className="w-full aspect-video block"
            >
              <source src="/enamalio/out/enamalio-ad-16x9.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </motion.div>

        {/* Embedded Enamalio Page */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md p-3 md:p-4"
        >
          <iframe
            src="/enamalio/index.html"
            title="Enamalio — Dental Clinic OS"
            className="w-full h-[80vh] min-h-[640px] rounded-xl border border-white/10 bg-white"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Enamalio;
