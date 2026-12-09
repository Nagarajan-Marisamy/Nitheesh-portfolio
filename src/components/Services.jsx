import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layout,
  Smartphone,
  Workflow,
  Search,
  Cloud,
  ArrowRight,
  CheckCircle2,
  Compass,
  PenTool,
  Code2,
  Rocket,
} from 'lucide-react';

const servicesData = [
  {
    id: 'web-development',
    title: 'Web Development',
    category: 'Engineering & Apps',
    strategicFocus: 'Turn visitors into enquiries with fast, conversion-ready websites.',
    description:
      'Crafting scalable, high-performance web applications using modern architectures. From responsive business websites to custom portals, we deliver clean, maintainable code built for growth.',
    deliverables: [
      'Responsive mobile-first UI',
      'WhatsApp & lead-capture workflows',
      'Clean semantic HTML & fast asset loading',
      'Custom CMS / static or full-stack deployment',
    ],
    strategySteps: [
      'Audit customer journey and primary conversion goals (calls, WhatsApp, or bookings).',
      'Structure pages around clear value propositions and mobile-first navigation.',
      'Implement modular React/Vite or full-stack architecture with clean metadata.',
      'Verify cross-browser responsiveness, Core Web Vitals, and live indexing readiness.',
    ],
    icon: <Layout className="w-7 h-7 text-primary" />,
  },
  {
    id: 'app-development',
    title: 'App Development',
    category: 'Engineering & Apps',
    strategicFocus: 'Deliver reliable cross-platform experiences across Android and iOS.',
    description:
      'Engineering intuitive, cross-platform mobile experiences utilizing React Native to build robust applications that provide seamless user interactions across Android and iOS ecosystems.',
    deliverables: [
      'Cross-platform Android & iOS codebase',
      'Smooth navigation & offline-friendly states',
      'API & authentication integration',
      'Store-ready build preparation',
    ],
    strategySteps: [
      'Map core mobile user flows so everyday tasks take the fewest possible taps.',
      'Design native-feeling screens and shared component architecture.',
      'Connect secure APIs, real-time notifications, and local caching.',
      'Test across screen sizes and prepare release builds for deployment.',
    ],
    icon: <Smartphone className="w-7 h-7 text-secondary" />,
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    category: 'Design & Growth',
    strategicFocus: 'Make complex workflows feel effortless and trustworthy from the first click.',
    description:
      'Designing intuitive and accessible user interfaces. Focusing on user-centered design principles to create engaging digital products that build credibility and delight users.',
    deliverables: [
      'Wireframes & user flow mapping',
      'Design system & typography hierarchy',
      'Interactive prototypes for stakeholder review',
      'Accessible contrast & mobile ergonomics',
    ],
    strategySteps: [
      'Identify user friction points and clarify what each screen needs to communicate.',
      'Create low-fidelity flows before committing to visual styling.',
      'Build cohesive components, spacing scales, and interactive states.',
      'Validate usability on mobile and desktop viewports prior to handoff.',
    ],
    icon: <PenTool className="w-7 h-7 text-primary" />,
  },
  {
    id: 'seo-optimization',
    title: 'SEO Optimization',
    category: 'Design & Growth',
    strategicFocus: 'Help local and regional customers find your business organically on search.',
    description:
      'Optimizing websites for search engines to increase visibility and drive organic traffic. Implementing best practices for on-page structure, metadata, and technical SEO.',
    deliverables: [
      'Title, meta, Open Graph & canonical setup',
      'WebSite & Organization JSON-LD schema',
      'XML sitemap & robots.txt configuration',
      'Heading hierarchy & page speed tuning',
    ],
    strategySteps: [
      'Audit existing search appearance, crawlability, and canonical URLs.',
      'Align page titles, headings, and descriptions with real customer search intent.',
      'Add structured data (Schema.org) and clean XML sitemaps for Search Console.',
      'Monitor live indexing status and iterate based on search impressions.',
    ],
    icon: <Search className="w-7 h-7 text-secondary" />,
  },
  {
    id: 'page-automation',
    title: 'Page Automation',
    category: 'Automation & Cloud',
    strategicFocus: 'Eliminate manual copy-pasting by connecting forms, sheets, and notifications.',
    description:
      'Streamlining operations through intelligent automation. Developing custom scripts and workflow integrations to eliminate repetitive tasks and boost operational efficiency.',
    deliverables: [
      'Automated lead & application capture',
      'Spreadsheet / CSV & Drive archiving',
      'Instant WhatsApp & email routing',
      'Custom workflow scripts & bots',
    ],
    strategySteps: [
      'Identify repetitive manual steps across enquiries, bookings, or reporting.',
      'Design zero-maintenance triggers between web forms, spreadsheets, and email.',
      'Validate edge cases, file handling, and error fallbacks.',
      'Document the workflow so your team can manage and export records effortlessly.',
    ],
    icon: <Workflow className="w-7 h-7 text-accent" />,
  },
  {
    id: 'cloud-architecture',
    title: 'Cloud Architecture',
    category: 'Automation & Cloud',
    strategicFocus: 'Keep applications secure, fast, and dependable under real-world traffic.',
    description:
      'Designing scalable and secure cloud infrastructure. Leveraging modern cloud platforms to ensure high availability, clean deployments, and reliable recovery for business applications.',
    deliverables: [
      'Static CDN & serverless hosting setup',
      'Custom domain, DNS & HTTPS configuration',
      'Automated build & deployment pipelines',
      'Environment & access-control hardening',
    ],
    strategySteps: [
      'Match hosting architecture to workload needs without over-engineering costs.',
      'Configure custom domains, SSL/TLS certificates, and clean routing.',
      'Automate builds and reproducible deployments from version control.',
      'Verify uptime, caching headers, and backup/recovery procedures.',
    ],
    icon: <Cloud className="w-7 h-7 text-accent" />,
  },
];

const strategicPhases = [
  {
    step: '01',
    title: 'Discover & Align',
    icon: <Compass className="w-5 h-5 text-primary" />,
    summary:
      'Every project starts with your business model—who your customers are, what actions drive revenue, and where current tools fall short.',
    output: 'Clear scope, target user journeys, and priority checklist',
  },
  {
    step: '02',
    title: 'Architect & Prototype',
    icon: <PenTool className="w-5 h-5 text-secondary" />,
    summary:
      'We structure navigation, content hierarchy, and responsive layouts so both desktop visitors and mobile users move effortlessly toward enquiries.',
    output: 'Page structure, component blueprint, and visual direction',
  },
  {
    step: '03',
    title: 'Engineer & Automate',
    icon: <Code2 className="w-5 h-5 text-accent" />,
    summary:
      'We write clean, modular code paired with SEO metadata, schema markup, and direct WhatsApp/email/spreadsheet workflows.',
    output: 'Production build, tested responsiveness, and connected forms',
  },
  {
    step: '04',
    title: 'Launch & Optimize',
    icon: <Rocket className="w-5 h-5 text-primary" />,
    summary:
      'After cross-device QA and DNS/HTTPS verification, we publish live, submit sitemaps for indexing, and stay available for ongoing updates.',
    output: 'Live deployment, search readiness, and ongoing support',
  },
];

const categories = ['All', 'Engineering & Apps', 'Design & Growth', 'Automation & Cloud'];

const Services = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedServiceId, setSelectedServiceId] = useState(servicesData[0].id);
  const [activePhase, setActivePhase] = useState(0);

  const filteredServices =
    activeCategory === 'All'
      ? servicesData
      : servicesData.filter((s) => s.category === activeCategory);

  const selectedService =
    servicesData.find((s) => s.id === selectedServiceId) || servicesData[0];

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    const nextList =
      category === 'All'
        ? servicesData
        : servicesData.filter((s) => s.category === category);
    if (nextList.length > 0 && !nextList.some((s) => s.id === selectedServiceId)) {
      setSelectedServiceId(nextList[0].id);
    }
  };

  return (
    <section id="services" className="pt-28 pb-20 min-h-[calc(100vh-80px)] relative overflow-hidden">
      <div className="absolute inset-0 bg-radial-gradient from-primary/5 to-transparent blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10 md:mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs sm:text-sm font-medium text-cyan-400 backdrop-blur-md mb-4">
            Capabilities &amp; Digital Strategy
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading mb-4">
            Our <span className="text-gradient">Services</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Explore our technical and strategic capabilities—select any category or click a service card to inspect our delivery blueprint and deliverables.
          </p>
        </motion.div>

        {/* Interactive Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-10">
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-gradient-to-r from-primary to-secondary text-white border-transparent shadow-lg shadow-primary/25'
                    : 'bg-white/[0.03] text-gray-300 border-white/10 hover:border-primary/40 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-12">
          {filteredServices.map((service) => {
            const isSelected = selectedService.id === service.id;
            return (
              <motion.button
                key={service.id}
                type="button"
                layout
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                onClick={() => setSelectedServiceId(service.id)}
                className={`text-left p-6 sm:p-8 rounded-2xl backdrop-blur-md relative group overflow-hidden transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-white/[0.07] border-primary/60 shadow-lg shadow-primary/15'
                    : 'bg-white/[0.03] border-white/10 hover:border-primary/35'
                }`}
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 flex items-center justify-center text-white group-hover:scale-105 transition-transform">
                      {service.icon}
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[11px] font-medium text-gray-300">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold font-heading text-white mb-2 group-hover:text-gradient transition-all">
                    {service.title}
                  </h3>
                  <p className="text-cyan-300/90 text-xs font-medium mb-3">
                    {service.strategicFocus}
                  </p>
                  <p className="text-gray-400 text-sm leading-relaxed mb-5">
                    {service.description}
                  </p>

                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <span>{isSelected ? 'Viewing Strategy Below' : 'View Strategy & Deliverables'}</span>
                    <ArrowRight size={14} />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Interactive Strategy & Deliverables Spotlight */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedService.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="p-6 sm:p-8 md:p-10 rounded-3xl bg-white/[0.04] border border-primary/30 backdrop-blur-xl mb-14"
          >
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 mb-6 border-b border-white/10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
                  {selectedService.icon}
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Strategic Blueprint &bull; {selectedService.category}
                  </span>
                  <h3 className="text-2xl font-bold font-heading text-white">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              <Link
                to="/contact"
                state={{ selectedService: selectedService.title }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary rounded-full text-white text-sm font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/45 hover:scale-[1.02] transition-all shrink-0"
              >
                <span>Request {selectedService.title}</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">
                  How We Execute Strategically
                </h4>
                <ol className="space-y-3">
                  {selectedService.strategySteps.map((step, idx) => (
                    <li key={step} className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed">
                      <span className="w-6 h-6 rounded-full bg-primary/20 border border-primary/40 text-primary text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">
                  Key Deliverables Included
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedService.deliverables.map((item) => (
                    <div
                      key={item}
                      className="p-3.5 rounded-xl bg-dark/60 border border-white/10 flex items-start gap-2.5 text-sm text-gray-200"
                    >
                      <CheckCircle2 size={17} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Interactive 4-Phase Delivery Approach */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white mb-2">
              Our Strategic <span className="text-gradient">Delivery Process</span>
            </h3>
            <p className="text-gray-400 text-sm">
              Click any phase to see how we take your project from concept to production.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
            {strategicPhases.map((phase, index) => {
              const isSelected = activePhase === index;
              return (
                <button
                  key={phase.step}
                  type="button"
                  onClick={() => setActivePhase(index)}
                  className={`p-4 rounded-2xl text-left border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-primary/15 border-primary/50 text-white'
                      : 'bg-dark/50 border-white/10 text-gray-300 hover:border-white/25'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    {phase.icon}
                    <span className="text-xs font-mono text-gray-400">{phase.step}</span>
                  </div>
                  <p className="font-semibold text-sm sm:text-base">{phase.title}</p>
                </button>
              );
            })}
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-dark/60 border border-white/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">
                Phase {strategicPhases[activePhase].step} &bull; {strategicPhases[activePhase].title}
              </span>
              <p className="text-gray-200 text-sm sm:text-base mt-1 leading-relaxed">
                {strategicPhases[activePhase].summary}
              </p>
            </div>
            <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 shrink-0 md:max-w-xs">
              <p className="text-[11px] uppercase tracking-wider text-gray-400 mb-1">
                Primary Output
              </p>
              <p className="text-xs sm:text-sm font-medium text-cyan-300">
                {strategicPhases[activePhase].output}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
