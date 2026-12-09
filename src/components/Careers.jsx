import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  MapPin,
  Briefcase,
  Clock,
  ArrowRight,
  Upload,
  FileText,
  X,
  CheckCircle2,
  ShieldCheck,
  Mail,
  MessageSquare,
  Download,
} from 'lucide-react';

const DEFAULT_WEBHOOK_URL =
  'https://script.google.com/macros/s/AKfycbyRBTsnsh6dNjwdZ0fAsJq_NO977dEvQRD2DCZghms857WMhSvR1MGfewGdF74Jjgtd/exec';

const CAREERS_WEBHOOK_URL =
  import.meta.env.VITE_CAREERS_WEBHOOK_URL || DEFAULT_WEBHOOK_URL;

const jobOpenings = [
  {
    id: 'pm-intern-2026',
    title: 'Product Management Intern',
    department: 'Product & Strategy',
    location: 'Coimbatore (Hybrid / On-site)',
    locationFilter: 'Coimbatore / Hybrid',
    type: 'Internship',
    duration: '3 – 6 Months',
    summary:
      'Work closely with our founders and engineering team to help plan, structure, and deliver client websites and digital products from discovery through launch.',
    skills: [
      'Product Discovery',
      'User Flows & Wireframes',
      'Sprint Coordination',
      'QA & Launch Testing',
    ],
    responsibilities: [
      'Assist in gathering client requirements and translating business needs into clear feature checklists and user stories.',
      'Collaborate with designers and developers to map user flows, page structures, and mobile-first UX improvements.',
      'Track project milestones, prepare release notes, and perform cross-device QA testing before client launches.',
      'Research competitor benchmarks, SEO fundamentals, and usability patterns for hospitality, healthcare, and industrial clients.',
    ],
    requirements: [
      'Currently pursuing or recently completed a degree in Engineering, IT, Computer Science, Design, or Management.',
      'Strong written and verbal communication skills with attention to detail.',
      'Familiarity with web/mobile applications and tools such as Figma, Notion, or Docs/Sheets.',
      'Eagerness to learn how real client software projects go from initial discussion to production.',
    ],
  },
];

const readFileAsBase64 = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Could not read resume file.'));
    reader.readAsDataURL(file);
  });

const csvEscape = (value) => {
  const str = String(value ?? '').replace(/\r?\n/g, ' ');
  return `"${str.replace(/"/g, '""')}"`;
};

const Careers = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');
  const [selectedJob, setSelectedJob] = useState(null);
  const [modalMode, setModalMode] = useState('details'); // 'details' | 'apply'

  const departments = ['All', 'Product & Strategy', 'Engineering', 'Design'];
  const locations = ['All', 'Coimbatore / Hybrid', 'Remote'];

  const filteredJobs = jobOpenings.filter((job) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      job.title.toLowerCase().includes(query) ||
      job.summary.toLowerCase().includes(query) ||
      job.skills.some((skill) => skill.toLowerCase().includes(query));

    const matchesDept =
      departmentFilter === 'All' || job.department === departmentFilter;

    const matchesLoc =
      locationFilter === 'All' || job.locationFilter === locationFilter;

    return matchesSearch && matchesDept && matchesLoc;
  });

  const openJobModal = (job, mode) => {
    setSelectedJob(job);
    setModalMode(mode);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setDepartmentFilter('All');
    setLocationFilter('All');
  };

  return (
    <section className="pt-28 md:pt-32 pb-20 min-h-[calc(100vh-80px)] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-10 md:mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs sm:text-sm font-medium text-cyan-400 backdrop-blur-md mb-4">
            Work With Nexavanta Tech Solutions &bull; Coimbatore
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-heading mb-4">
            Careers &amp; <span className="text-gradient">Openings</span>
          </h1>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Explore current opportunities to collaborate with our team on real-world web, app, and digital product builds.
          </p>
        </motion.div>

        {/* Search & Filter Bar (CIEL HR inspired) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="p-4 sm:p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md mb-8 md:mb-10"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-5 relative">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search role, skill, or keyword..."
                aria-label="Search job openings"
                className="w-full bg-dark/70 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                aria-label="Filter by department"
                className="w-full bg-dark/70 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary transition-colors cursor-pointer"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept} className="bg-dark text-white">
                    {dept === 'All' ? 'All Departments' : dept}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                aria-label="Filter by location"
                className="w-full bg-dark/70 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary transition-colors cursor-pointer"
              >
                {locations.map((loc) => (
                  <option key={loc} value={loc} className="bg-dark text-white">
                    {loc === 'All' ? 'All Locations' : loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-1 flex items-center justify-end">
              <button
                type="button"
                onClick={resetFilters}
                className="w-full md:w-auto px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-gray-300 hover:text-white transition-colors"
              >
                Reset
              </button>
            </div>
          </div>
        </motion.div>

        {/* Job Results Count */}
        <div className="flex items-center justify-between mb-6 text-sm text-gray-400">
          <span>
            Showing <strong className="text-white">{filteredJobs.length}</strong>{' '}
            {filteredJobs.length === 1 ? 'opening' : 'openings'}
          </span>
          <span className="hidden sm:inline">Location: Coimbatore, Tamil Nadu</span>
        </div>

        {/* Job Cards */}
        {filteredJobs.length > 0 ? (
          <div className="space-y-6">
            {filteredJobs.map((job) => (
              <motion.article
                key={job.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.12 }}
                className="p-6 sm:p-8 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md hover:border-primary/30 transition-colors"
              >
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                  <div className="space-y-3 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-semibold">
                        {job.department}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                        Open Now
                      </span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white">
                      {job.title}
                    </h2>

                    <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-gray-300">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={15} className="text-primary" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Briefcase size={15} className="text-secondary" />
                        {job.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={15} className="text-accent" />
                        {job.duration}
                      </span>
                    </div>

                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed pt-1">
                      {job.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {job.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-lg bg-dark/80 border border-white/10 text-gray-300 text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => openJobModal(job, 'apply')}
                      className="px-6 py-3.5 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-semibold text-sm shadow-lg shadow-primary/25 hover:shadow-primary/45 hover:scale-[1.02] transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Apply Now</span>
                      <ArrowRight size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => openJobModal(job, 'details')}
                      className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-medium text-sm transition-colors cursor-pointer"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="p-10 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md text-center">
            <p className="text-gray-300 mb-4">
              No openings match your current search or filter criteria.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors"
            >
              Show All Openings
            </button>
          </div>
        )}

        {/* Recruitment Integrity Notice */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mt-10 p-5 sm:p-6 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md flex items-start gap-3.5"
        >
          <ShieldCheck size={22} className="text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            <strong className="text-white">Recruitment Notice:</strong> Nexavanta Tech Solutions never charges any fee at any stage of our internship or hiring process. All official communications are handled only through our verified phone, WhatsApp, and email channels.
          </div>
        </motion.div>
      </div>

      {/* Job Details + Application Modal */}
      <AnimatePresence>
        {selectedJob && (
          <CareerApplicationModal
            job={selectedJob}
            initialMode={modalMode}
            onClose={() => setSelectedJob(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

const CareerApplicationModal = ({ job, initialMode, onClose }) => {
  const [mode, setMode] = useState(initialMode);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    education: '',
    availability: '3-6 Months (Full-Time Internship)',
    portfolioUrl: '',
    coverNote: '',
    consent: false,
  });
  const [resumeFile, setResumeFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null); // { storedMode: 'sheet' | 'server' | 'manual', message: string }

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleResumeChange = (e) => {
    const file = e.target.files?.[0];
    setFileError('');

    if (!file) {
      setResumeFile(null);
      return;
    }

    const maxBytes = 5 * 1024 * 1024;
    if (file.size > maxBytes) {
      setFileError('Please select a file smaller than 5 MB.');
      setResumeFile(null);
      return;
    }

    setResumeFile(file);
  };

  const buildApplicationSummary = () => {
    return [
      `Hi Nexavanta, I am applying for the ${job.title} role.`,
      '',
      `Name: ${formData.fullName}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone}`,
      `City: ${formData.city}`,
      `Education / Status: ${formData.education}`,
      `Availability: ${formData.availability}`,
      `Portfolio / LinkedIn: ${formData.portfolioUrl || 'Not provided'}`,
      `Resume File Selected: ${resumeFile ? resumeFile.name : 'Attached separately'}`,
      '',
      'Why I am a good fit:',
      formData.coverNote,
    ].join('\n');
  };

  const handleDownloadCsv = () => {
    const headers = [
      'Submitted At',
      'Role',
      'Full Name',
      'Email',
      'Phone',
      'City',
      'Education',
      'Availability',
      'Portfolio URL',
      'Cover Note',
      'Resume File Name',
    ];
    const row = [
      new Date().toISOString(),
      job.title,
      formData.fullName,
      formData.email,
      formData.phone,
      formData.city,
      formData.education,
      formData.availability,
      formData.portfolioUrl,
      formData.coverNote,
      resumeFile ? resumeFile.name : '',
    ];
    const csvContent = `${headers.join(',')}\n${row.map(csvEscape).join(',')}\n`;
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `nexavanta-application-${formData.fullName
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-') || 'candidate'}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!resumeFile) {
      setFileError('Please upload your resume (PDF, DOC, or DOCX).');
      return;
    }

    setSubmitting(true);
    try {
      const resumeBase64 = await readFileAsBase64(resumeFile);
      const payload = {
        role: job.title,
        ...formData,
        resumeName: resumeFile.name,
        resumeMimeType: resumeFile.type || 'application/pdf',
        resumeBase64,
      };

      if (CAREERS_WEBHOOK_URL) {
        await fetch(CAREERS_WEBHOOK_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain' },
          body: JSON.stringify(payload),
        });
        setSubmitResult({
          storedMode: 'sheet',
          message:
            'Your application and resume have been submitted to our team spreadsheet and emailed to our founders.',
        });
        return;
      }

      try {
        const res = await fetch('/api/careers/apply', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (res.ok) {
          setSubmitResult({
            storedMode: 'server',
            message:
              'Your application has been saved to our Excel/CSV records and resume storage.',
          });
          return;
        }
      } catch {
        // Static hosting (GitHub Pages) has no local /api/careers/apply server
      }

      setSubmitResult({
        storedMode: 'manual',
        message:
          'Your application details are prepared below. Send via Email or WhatsApp (attach your resume file), or download the Excel (.csv) record.',
      });
    } catch {
      setFileError('Could not process your resume file. Please try selecting it again.');
    } finally {
      setSubmitting(false);
    }
  };

  const summaryText = buildApplicationSummary();
  const whatsappHref = `https://wa.me/919952813588?text=${encodeURIComponent(summaryText)}`;
  const mailtoHref = `mailto:info@nexavanta.me,nagarajanmmarisamy@gmail.com?subject=${encodeURIComponent(
    `Application: ${job.title} - ${formData.fullName}`
  )}&body=${encodeURIComponent(summaryText)}`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.96, opacity: 0 }}
        className="bg-dark border border-white/15 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-20 bg-dark/95 backdrop-blur-md border-b border-white/10 px-5 sm:px-8 py-4 flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">
              {job.department} &bull; {job.type}
            </span>
            <h2 className="text-xl sm:text-2xl font-bold font-heading text-white mt-0.5">
              {job.title}
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
              {job.location} &bull; {job.duration}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application dialog"
            className="p-2 rounded-full bg-white/5 text-gray-300 hover:bg-primary hover:text-white transition-colors shrink-0"
          >
            <X size={20} />
          </button>
        </div>

        {/* Mode Switcher Tabs */}
        <div className="px-5 sm:px-8 pt-4 border-b border-white/10 flex gap-6">
          <button
            type="button"
            onClick={() => setMode('details')}
            className={`pb-3 text-sm font-semibold border-b-2 transition-colors ${
              mode === 'details'
                ? 'border-primary text-white'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            Job Description
          </button>
          <button
            type="button"
            onClick={() => setMode('apply')}
            className={`pb-3 text-sm font-semibold border-b-2 transition-colors ${
              mode === 'apply'
                ? 'border-primary text-white'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            Apply for this Role
          </button>
        </div>

        <div className="p-5 sm:p-8">
          {mode === 'details' ? (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Role Overview</h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                  {job.summary}
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">
                  Key Responsibilities
                </h3>
                <ul className="space-y-2.5">
                  {job.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-gray-300 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">
                  What We Look For
                </h3>
                <ul className="space-y-2.5">
                  {job.requirements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-gray-300 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0"></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setMode('apply')}
                  className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-semibold text-sm shadow-lg shadow-primary/25 hover:shadow-primary/45 transition-all inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Proceed to Application</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ) : submitResult ? (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-start gap-3.5">
                <CheckCircle2 size={24} className="text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-lg font-bold text-white">
                    {submitResult.storedMode === 'manual'
                      ? 'Application Ready to Send'
                      : 'Application Submitted'}
                  </h3>
                  <p className="text-sm text-gray-200 mt-1 leading-relaxed">
                    {submitResult.message}
                  </p>
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-xl bg-white/[0.03] border border-white/10 text-xs sm:text-sm text-gray-300 space-y-1.5">
                <p><strong className="text-white">Name:</strong> {formData.fullName}</p>
                <p><strong className="text-white">Email:</strong> {formData.email}</p>
                <p><strong className="text-white">Phone:</strong> {formData.phone}</p>
                <p><strong className="text-white">City:</strong> {formData.city}</p>
                <p><strong className="text-white">Education:</strong> {formData.education}</p>
                <p><strong className="text-white">Availability:</strong> {formData.availability}</p>
                <p><strong className="text-white">Resume Selected:</strong> {resumeFile?.name}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 px-5 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-semibold text-sm text-center inline-flex items-center justify-center gap-2 shadow-lg shadow-primary/25 hover:shadow-primary/45 transition-all"
                >
                  <MessageSquare size={18} />
                  <span>Send via WhatsApp</span>
                </a>
                <a
                  href={mailtoHref}
                  className="flex-1 py-3.5 px-5 bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl text-white font-semibold text-sm text-center inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail size={18} />
                  <span>Send via Email</span>
                </a>
                <button
                  type="button"
                  onClick={handleDownloadCsv}
                  className="py-3.5 px-5 bg-white/5 hover:bg-white/10 border border-white/15 rounded-xl text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Download size={18} />
                  <span>Excel (.csv)</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSubmitResult(null)}
                className="text-xs text-gray-400 hover:text-white underline underline-offset-4"
              >
                Edit Application Details
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="apply-name" className="block text-gray-300 text-sm mb-1.5">
                    Full Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="apply-name"
                    name="fullName"
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Your full name"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label htmlFor="apply-email" className="block text-gray-300 text-sm mb-1.5">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="apply-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label htmlFor="apply-phone" className="block text-gray-300 text-sm mb-1.5">
                    Phone / WhatsApp Number <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="apply-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43210"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label htmlFor="apply-city" className="block text-gray-300 text-sm mb-1.5">
                    Current City <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="apply-city"
                    name="city"
                    type="text"
                    required
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Coimbatore, Tamil Nadu"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label htmlFor="apply-education" className="block text-gray-300 text-sm mb-1.5">
                    College / Degree &amp; Year <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="apply-education"
                    name="education"
                    type="text"
                    required
                    value={formData.education}
                    onChange={handleInputChange}
                    placeholder="e.g., B.Tech IT, Final Year"
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label htmlFor="apply-availability" className="block text-gray-300 text-sm mb-1.5">
                    Availability <span className="text-red-400">*</span>
                  </label>
                  <select
                    id="apply-availability"
                    name="availability"
                    required
                    value={formData.availability}
                    onChange={handleInputChange}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white focus:outline-none focus:border-primary cursor-pointer"
                  >
                    <option value="3-6 Months (Full-Time Internship)" className="bg-dark">
                      3–6 Months (Full-Time Internship)
                    </option>
                    <option value="Immediate (1-3 Months)" className="bg-dark">
                      Immediate (1–3 Months)
                    </option>
                    <option value="Part-Time Alongside College" className="bg-dark">
                      Part-Time Alongside College
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="apply-portfolio" className="block text-gray-300 text-sm mb-1.5">
                  LinkedIn / Portfolio / GitHub URL
                </label>
                <input
                  id="apply-portfolio"
                  name="portfolioUrl"
                  type="url"
                  value={formData.portfolioUrl}
                  onChange={handleInputChange}
                  placeholder="https://linkedin.com/in/..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-primary"
                />
              </div>

              {/* Resume Upload */}
              <div>
                <label htmlFor="apply-resume" className="block text-gray-300 text-sm mb-1.5">
                  Upload Resume / CV (PDF, DOC, DOCX — max 5 MB) <span className="text-red-400">*</span>
                </label>
                <label
                  htmlFor="apply-resume"
                  className="flex flex-col sm:flex-row items-center justify-between gap-3 w-full bg-white/5 border border-dashed border-white/25 hover:border-primary/60 rounded-xl px-4 py-4 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="p-2.5 rounded-lg bg-primary/15 text-primary shrink-0">
                      {resumeFile ? <FileText size={20} /> : <Upload size={20} />}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">
                        {resumeFile ? resumeFile.name : 'Choose your resume file'}
                      </p>
                      <p className="text-xs text-gray-400">
                        {resumeFile
                          ? `${(resumeFile.size / 1024).toFixed(0)} KB`
                          : 'Accepted formats: .pdf, .doc, .docx'}
                      </p>
                    </div>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-lg bg-white/10 text-xs font-semibold text-white shrink-0">
                    {resumeFile ? 'Change File' : 'Browse'}
                  </span>
                  <input
                    id="apply-resume"
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleResumeChange}
                    className="sr-only"
                  />
                </label>
                {fileError && (
                  <p className="text-xs text-red-400 mt-1.5">{fileError}</p>
                )}
              </div>

              <div>
                <label htmlFor="apply-note" className="block text-gray-300 text-sm mb-1.5">
                  Why are you interested in Product Management at Nexavanta? <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="apply-note"
                  name="coverNote"
                  required
                  value={formData.coverNote}
                  onChange={handleInputChange}
                  rows={3}
                  placeholder="Share your interest, relevant coursework, or projects..."
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-primary resize-none"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-gray-300 cursor-pointer">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  checked={formData.consent}
                  onChange={handleInputChange}
                  className="mt-0.5 rounded border-white/20 bg-dark text-primary focus:ring-primary"
                />
                <span>
                  I confirm that the details provided are accurate and consent to Nexavanta Tech Solutions reviewing my application for this internship.
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 bg-gradient-to-r from-primary to-secondary rounded-xl text-white font-semibold text-sm shadow-lg shadow-primary/25 hover:shadow-primary/45 transition-all cursor-pointer disabled:opacity-60"
              >
                {submitting ? 'Submitting Application...' : 'Submit Application'}
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Careers;
