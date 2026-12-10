import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Play, Phone, MessageCircle, WifiOff, ShieldCheck, FileSpreadsheet, Stethoscope } from 'lucide-react';
import SEO from './SEO';

const enamalioStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'SoftwareApplication',
      name: 'Enamalio',
      alternateName: 'Enamalio Dental Clinic OS',
      applicationCategory: 'MedicalApplication',
      applicationSubCategory: 'Dental Practice Management Software',
      operatingSystem: 'Windows, macOS',
      url: 'https://nexavanta.me/enamalio',
      image: 'https://nexavanta.me/enamalio/assets/enamalio-logo.png',
      description:
        'Offline-first dental clinic management software for Indian practices with patient records, FDI odontogram charting, appointments, GST/UPI billing, inventory, and staff roles.',
      offers: {
        '@type': 'Offer',
        price: '5999',
        priceCurrency: 'INR',
        priceValidUntil: '2027-12-31',
        availability: 'https://schema.org/InStock',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Nexavanta Tech Solutions',
        url: 'https://nexavanta.me/',
      },
    },
    {
      '@type': 'VideoObject',
      name: 'Enamalio — Offline-First Dental Clinic Software Product Film',
      description:
        'Walkthrough of Enamalio dental clinic OS: patient records, interactive FDI odontogram charting, billing, and offline-first workflows.',
      thumbnailUrl: ['https://nexavanta.me/enamalio/assets/enamalio-logo.png'],
      contentUrl: 'https://nexavanta.me/enamalio/out/enamalio-ad-16x9.mp4',
      uploadDate: '2026-12-09T00:00:00+05:30',
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://nexavanta.me/',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Enamalio',
          item: 'https://nexavanta.me/enamalio',
        },
      ],
    },
  ],
};

const Enamalio = () => {
  return (
    <section className="pt-28 pb-20 min-h-[calc(100vh-80px)] relative overflow-hidden">
      <SEO
        title="Enamalio — Offline-First Dental Clinic Software in India | Nexavanta Tech Solutions"
        description="Run your entire dental clinic with Enamalio — offline-first dental practice management software starting at ₹5,999/year. Patient records, FDI odontogram charting, GST/UPI billing, inventory, and staff roles."
        keywords="Enamalio, dental clinic software India, offline dental software, dental practice management software, odontogram charting software, dental billing software, Nexavanta Tech Solutions"
        canonical="https://nexavanta.me/enamalio"
        ogImage="https://nexavanta.me/enamalio/assets/enamalio-logo.png"
        ogVideo="https://nexavanta.me/enamalio/out/enamalio-ad-16x9.mp4"
        structuredData={enamalioStructuredData}
      />
      <div className="absolute inset-0 bg-radial-gradient from-primary/5 to-transparent blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="inline-block px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-medium">
                  Healthcare SaaS · Dental Clinic OS
                </span>
                <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-semibold">
                  Starting from ₹5,999/year
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold font-heading mb-3">
                <span className="text-gradient">Enamalio</span>
              </h1>
              <p className="text-gray-400 max-w-2xl">
                Offline-first dental clinic management software — patients, odontogram charting,
                appointments, billing, stock, and staff in one desktop app, starting from ₹5,999/year.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
              <a
                href="https://wa.me/919952813588?text=Hi%20Enamalio%2C%20I%27d%20like%20to%20start%20my%2010-day%20free%20trial."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-full text-white font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/50 hover:scale-105 transition-all"
              >
                <MessageCircle size={16} />
                <span>Start Free Trial</span>
              </a>

              <a
                href="https://wa.me/919952813588?text=Hi%20Enamalio%2C%20I%27d%20like%20to%20book%20a%20demo."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white/[0.1] text-white font-semibold transition-all"
              >
                <Phone size={16} />
                <span>Book a Demo</span>
              </a>

              <a
                href="/enamalio/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 text-gray-300 hover:text-white hover:bg-white/[0.05] font-medium transition-all"
              >
                <span>Open Full Page</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Video Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md p-4 md:p-6"
        >
          <div className="flex items-center gap-2 text-sm font-semibold text-primary mb-4">
            <Play size={16} />
            <span>Product Film</span>
          </div>
          <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
            <video
              autoPlay
              muted
              loop
              controls
              playsInline
              preload="auto"
              poster="/enamalio/assets/enamalio-logo.png"
              className="w-full aspect-video block"
            >
              <source src="/enamalio/out/enamalio-ad-16x9.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </motion.div>

        {/* Key Highlights for Search & Visitors */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {[
            {
              icon: WifiOff,
              title: '100% Offline-First',
              description: 'Register patients, chart teeth, and generate bills without internet — syncs automatically when back online.',
            },
            {
              icon: Stethoscope,
              title: 'FDI Odontogram Charting',
              description: '32-tooth surface-level clinical charting with append-only history linked directly to treatments and billing.',
            },
            {
              icon: FileSpreadsheet,
              title: 'GST, UPI & Inventory',
              description: 'Fast itemized billing, UPI tracking, digital prescriptions, X-ray attachments, and dental stock alerts.',
            },
            {
              icon: ShieldCheck,
              title: 'Clinic-Owned Data',
              description: 'Encrypted local database on your PC with optional sync to your own Supabase cloud — starting from ₹5,999/year.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md p-6 hover:border-primary/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 text-primary flex items-center justify-center mb-4">
                  <Icon size={20} />
                </div>
                <h2 className="text-lg font-bold text-white mb-2">{item.title}</h2>
                <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Enamalio;
