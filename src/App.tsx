import {useEffect, useState} from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  GraduationCap,
  Layers,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import {ClientInquiryModal} from './components/ClientInquiryModal';
import {DesignPreviewCard} from './components/DesignPreviewCard';
import {FullScreenThemePreview} from './components/FullScreenThemePreview';
import {ResilientImage} from './components/ResilientImage';
import {
  DESIGN_TEMPLATES,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_GROUPS,
  type ClientInquiry,
  type DesignThemeId,
} from './data/portfolioData';

const INQUIRIES_STORAGE_KEY = 'mayuri_portfolio_inquiries_v1';

export default function App() {
  const [previewDesignId, setPreviewDesignId] = useState<DesignThemeId | null>(
    null,
  );
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [selectedDesignId, setSelectedDesignId] =
    useState<DesignThemeId>('corporate-minimal');
  const [confirmedDesignId, setConfirmedDesignId] =
    useState<DesignThemeId | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [savedInquiries, setSavedInquiries] = useState<ClientInquiry[]>(() => {
    try {
      const raw = localStorage.getItem(INQUIRIES_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as ClientInquiry[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        INQUIRIES_STORAGE_KEY,
        JSON.stringify(savedInquiries),
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [savedInquiries]);

  const handleOpenPreview = (id: DesignThemeId) => {
    setPreviewDesignId(id);
  };

  const handleSelectDesign = (id: DesignThemeId) => {
    setSelectedDesignId(id);
    setPreviewDesignId(null);
    setInquiryModalOpen(true);
  };

  const handleInquirySubmitted = (record: ClientInquiry) => {
    setConfirmedDesignId(record.designId);
    setSavedInquiries((prev) => [record, ...prev].slice(0, 5));
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-neutral-900">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#FAFAFA]/95 backdrop-blur-md border-b border-neutral-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-jakarta text-lg font-bold tracking-tight text-neutral-900 whitespace-nowrap shrink-0"
          >
            {PERSONAL_INFO.name}
          </a>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-600"
          >
            <a
              href="#designs"
              className="hover:text-neutral-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Designs
            </a>
            <a
              href="#projects"
              className="hover:text-neutral-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Projects
            </a>
            <a
              href="#skills"
              className="hover:text-neutral-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Skills
            </a>
            <a
              href="#about"
              className="hover:text-neutral-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleSelectDesign(selectedDesignId)}
              className="hidden sm:inline-flex min-h-[40px] items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-neutral-900 hover:bg-blue-600 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-lg text-neutral-700 hover:bg-neutral-200/70 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-neutral-200 bg-white px-4 py-4 space-y-2">
            <button
              type="button"
              onClick={() => scrollToSection('designs')}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100 rounded-lg"
            >
              Design Showcase
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100 rounded-lg"
            >
              Engineering Projects
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('skills')}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100 rounded-lg"
            >
              Technical Skills
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="block w-full text-left px-3 py-2.5 text-sm font-medium text-neutral-800 hover:bg-neutral-100 rounded-lg"
            >
              Education &amp; Contact
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleSelectDesign(selectedDesignId);
              }}
              className="w-full min-h-[44px] mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-neutral-900 hover:bg-blue-600 rounded-lg transition-colors"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </header>

      <main id="top">
        {/* Hero Split + Full-Width Proof Strip */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-14 lg:pt-16 lg:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Column */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-neutral-600">
                <span className="font-medium text-blue-700">
                  {PERSONAL_INFO.degree}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular font-semibold text-neutral-900">
                  {PERSONAL_INFO.cgpa}
                </span>
                <span aria-hidden="true">·</span>
                <span>{PERSONAL_INFO.role}</span>
              </div>

              <h1 className="font-jakarta text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 leading-[1.1] [text-wrap:balance]">
                {PERSONAL_INFO.headline}
              </h1>

              <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-2xl">
                {PERSONAL_INFO.bio}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#designs"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-neutral-900 hover:bg-blue-600 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <Layers className="h-4 w-4" aria-hidden="true" />
                  <span>Browse 4 Design Styles</span>
                </a>
                <a
                  href="#projects"
                  className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-neutral-800 bg-white border border-neutral-300 hover:border-neutral-900 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>View Engineering Work</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Column: Portrait */}
            <div className="lg:col-span-5">
              <div className="h-80 sm:h-96 lg:h-full min-h-[340px] rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-100">
                <ResilientImage
                  src={PERSONAL_INFO.portrait}
                  alt="Portrait of Mayuri Mundkar, B.Tech Computer Engineering graduate and full-stack web developer"
                  className="w-full h-full object-cover object-top"
                  fallbackBg="bg-neutral-200 text-neutral-800"
                  fallbackTitle="Mayuri Mundkar"
                />
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Metric Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 border-t border-b border-neutral-200 py-7">
            {PERSONAL_INFO.highlights.map((item) => (
              <div key={item.label} className="space-y-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-mono-tabular text-2xl sm:text-3xl font-bold text-neutral-900">
                    {item.value}
                  </span>
                  <span className="text-xs font-semibold text-blue-600">
                    {item.unit}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-neutral-600">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 1: Interactive Design Showcase Gallery */}
        <section
          id="designs"
          className="bg-white border-t border-b border-neutral-200 py-16 lg:py-24"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <p className="text-xs font-semibold text-blue-600">
                  Client Design Showcase Gallery
                </p>
                <h2 className="font-jakarta text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 [text-wrap:balance]">
                  Choose the exact visual style for your website
                </h2>
                <p className="text-base text-neutral-600 leading-relaxed">
                  Explore four distinct website architectures—each crafted with its own color system, typography pairing, and layout structure. Click any card to inspect it full screen, then select your preferred design to send your project requirements.
                </p>
              </div>

              {confirmedDesignId && (
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-900 shrink-0">
                  <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>
                    Latest inquiry submitted for{' '}
                    <strong>
                      {
                        DESIGN_TEMPLATES.find((d) => d.id === confirmedDesignId)
                          ?.shortName
                      }
                    </strong>
                  </span>
                </div>
              )}
            </div>

            {/* 2x2 Showcase Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {DESIGN_TEMPLATES.map((template) => (
                <DesignPreviewCard
                  key={template.id}
                  template={template}
                  isSelected={confirmedDesignId === template.id}
                  onPreview={handleOpenPreview}
                  onSelect={handleSelectDesign}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Section 2: Engineering Projects */}
        <section id="projects" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-blue-600">
                Selected Engineering Work
              </p>
              <h2 className="font-jakarta text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
                Full-stack builds &amp; software engineering projects
              </h2>
            </div>
            <p className="text-sm text-neutral-500">
              {PROJECTS.length} documented builds · Production React &amp; Node.js
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map((project, idx) => (
              <article
                key={project.id}
                className="bg-white border border-neutral-200 rounded-xl p-6 sm:p-7 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3 text-xs text-neutral-500">
                    <span>{project.category}</span>
                    <span className="font-mono-tabular font-medium text-neutral-700">
                      0{idx + 1} · {project.year}
                    </span>
                  </div>

                  <h3 className="font-jakarta text-xl font-bold text-neutral-900">
                    {project.title}
                  </h3>

                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {project.summary}
                  </p>

                  <p className="text-xs text-neutral-500 leading-relaxed pt-1">
                    {project.architectureNotes}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100 space-y-2">
                  <div className="text-xs font-semibold text-blue-700">
                    {project.impact}
                  </div>
                  <div className="text-xs text-neutral-500">
                    {project.stack.join(' · ')}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 3: Technical Skills & Education */}
        <section
          id="skills"
          className="bg-white border-t border-neutral-200 py-16 lg:py-24"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-blue-600">
                Capabilities &amp; Academic Foundation
              </p>
              <h2 className="font-jakarta text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
                Technical skills &amp; engineering background
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Education Card */}
              <div
                id="about"
                className="lg:col-span-5 bg-[#FAFAFA] border border-neutral-200 rounded-xl p-6 sm:p-8 space-y-5"
              >
                <div className="flex items-center gap-3 text-blue-700">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Academic Credentials
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-jakarta text-2xl font-bold text-neutral-900">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-sm font-medium text-neutral-700">
                    {PERSONAL_INFO.degree}
                  </p>
                </div>

                <div className="border-t border-b border-neutral-200 py-4 flex items-baseline justify-between">
                  <span className="text-sm text-neutral-600">
                    Cumulative Grade Point Average
                  </span>
                  <span className="font-mono-tabular text-2xl font-bold text-neutral-900">
                    {PERSONAL_INFO.cgpa}
                  </span>
                </div>

                <p className="text-sm text-neutral-600 leading-relaxed">
                  Strong foundation in algorithms, database design, and modern frontend engineering—translating client brand goals into fast, responsive, maintainable web applications.
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleSelectDesign(selectedDesignId)}
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-neutral-900 hover:bg-blue-600 rounded-lg transition-colors cursor-pointer"
                  >
                    <span>Commission a Website</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-neutral-700 hover:text-neutral-900"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{PERSONAL_INFO.email}</span>
                  </a>
                </div>
              </div>

              {/* Skills Grid */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {SKILL_GROUPS.map((group) => (
                  <div
                    key={group.category}
                    className="border border-neutral-200 rounded-xl p-6 space-y-3 bg-white"
                  >
                    <h3 className="font-jakarta text-base font-bold text-neutral-900">
                      {group.category}
                    </h3>
                    <ul className="space-y-1.5 text-sm text-neutral-600">
                      {group.items.map((skill) => (
                        <li key={skill} className="leading-relaxed">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Session Inquiries (if any) */}
            {savedInquiries.length > 0 && (
              <div className="border-t border-neutral-200 pt-10 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-jakarta text-lg font-bold text-neutral-900">
                    Your Saved Design Inquiries
                  </h3>
                  <span className="text-xs text-neutral-500">
                    Stored locally in this browser
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {savedInquiries.map((inq) => (
                    <div
                      key={inq.id}
                      className="border border-neutral-200 rounded-xl p-4 bg-[#FAFAFA] flex flex-col justify-between gap-2 text-sm"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="font-semibold text-neutral-900">
                          {inq.designName}
                        </span>
                        <span className="font-mono-tabular text-xs text-neutral-500">
                          {new Date(inq.submittedAt).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-600 line-clamp-2">
                        {inq.requirements}
                      </p>
                      <div className="text-xs text-neutral-500">
                        {inq.clientName} · {inq.websiteType} · {inq.timeline}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Clean Quiet Footer */}
      <footer className="border-t border-neutral-200 bg-[#FAFAFA] py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <span>
            {PERSONAL_INFO.name} · {PERSONAL_INFO.degree} ({PERSONAL_INFO.cgpa})
          </span>
          <div className="flex items-center gap-6">
            <a href="#designs" className="hover:text-neutral-900 transition-colors">
              Design Templates
            </a>
            <a href="#projects" className="hover:text-neutral-900 transition-colors">
              Projects
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="hover:text-neutral-900 transition-colors"
            >
              {PERSONAL_INFO.email}
            </a>
          </div>
        </div>
      </footer>

      {/* Full-Screen Live Theme Preview Modal */}
      {previewDesignId && (
        <FullScreenThemePreview
          activeDesignId={previewDesignId}
          onChangeDesign={setPreviewDesignId}
          onSelectDesign={handleSelectDesign}
          onClose={() => setPreviewDesignId(null)}
        />
      )}

      {/* Client Inquiry Form Modal */}
      {inquiryModalOpen && (
        <ClientInquiryModal
          selectedDesignId={selectedDesignId}
          onSelectDesignChange={setSelectedDesignId}
          onSubmitInquiry={handleInquirySubmitted}
          onClose={() => setInquiryModalOpen(false)}
        />
      )}
    </div>
  );
}
