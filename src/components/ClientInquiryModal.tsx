import {useEffect, useState, type FormEvent} from 'react';
import {Check, Copy, Mail, Send, X} from 'lucide-react';
import {
  DESIGN_TEMPLATES,
  PERSONAL_INFO,
  type ClientInquiry,
  type DesignThemeId,
} from '../data/portfolioData';

interface ClientInquiryModalProps {
  selectedDesignId: DesignThemeId;
  onSelectDesignChange: (id: DesignThemeId) => void;
  onSubmitInquiry: (inquiry: ClientInquiry) => void;
  onClose: () => void;
}

const WEBSITE_TYPES = [
  'Company / Corporate Website',
  'SaaS / AI Product Landing Page',
  'Creative Agency / Brand Portfolio',
  'Luxury / Boutique Showcase',
  'Personal Portfolio / Resume Site',
  'Custom Full-Stack Web App',
];

const TIMELINES = [
  '1–2 Weeks (Launch Sprint)',
  '3–4 Weeks (Standard Build)',
  '1–2 Months (Full Custom Platform)',
  'Flexible / Exploring Options',
];

export function ClientInquiryModal({
  selectedDesignId,
  onSelectDesignChange,
  onSubmitInquiry,
  onClose,
}: ClientInquiryModalProps) {
  const activeTemplate =
    DESIGN_TEMPLATES.find((t) => t.id === selectedDesignId) || DESIGN_TEMPLATES[0];

  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [websiteType, setWebsiteType] = useState(WEBSITE_TYPES[0]);
  const [timeline, setTimeline] = useState(TIMELINES[1]);
  const [requirements, setRequirements] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<ClientInquiry | null>(
    null,
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = clientName.trim();
    const trimmedEmail = clientEmail.trim();
    const trimmedReqs = requirements.trim();

    if (!trimmedName) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!trimmedReqs) {
      setErrorMsg('Please describe the pages or features you need for your website.');
      return;
    }

    const record: ClientInquiry = {
      id: `inq_${Date.now()}`,
      designId: activeTemplate.id,
      designName: `Design ${activeTemplate.number}: ${activeTemplate.name}`,
      clientName: trimmedName,
      clientEmail: trimmedEmail,
      businessName: businessName.trim() || 'Not specified',
      websiteType,
      timeline,
      requirements: trimmedReqs,
      submittedAt: new Date().toISOString(),
    };

    onSubmitInquiry(record);
    setSubmittedRecord(record);
  };

  const buildBriefText = (rec: ClientInquiry) =>
    [
      `Website Project Brief for ${PERSONAL_INFO.name}`,
      `Selected Design: ${rec.designName}`,
      `Client Name: ${rec.clientName}`,
      `Email: ${rec.clientEmail}`,
      `Business / Brand: ${rec.businessName}`,
      `Website Type: ${rec.websiteType}`,
      `Target Timeline: ${rec.timeline}`,
      '',
      'Website Details & Requirements:',
      rec.requirements,
    ].join('\n');

  const handleCopyBrief = async () => {
    if (!submittedRecord) return;
    try {
      await navigator.clipboard.writeText(buildBriefText(submittedRecord));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = submittedRecord
    ? `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        `Website Build Inquiry — ${submittedRecord.designName}`,
      )}&body=${encodeURIComponent(buildBriefText(submittedRecord))}`
    : '#';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-neutral-950/65 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
    >
      <div className="relative w-full max-w-xl bg-white border border-neutral-200 rounded-2xl shadow-2xl overflow-hidden my-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-neutral-200 bg-neutral-50">
          <div>
            <p className="font-mono-tabular text-xs font-medium text-blue-600 mb-1">
              Project Inquiry · Selected Template
            </p>
            <h2
              id="inquiry-modal-title"
              className="font-jakarta text-xl font-bold text-neutral-900"
            >
              {submittedRecord
                ? 'Inquiry Saved & Ready to Send'
                : 'Request Your Custom Website'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry modal"
            className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center rounded-lg text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/70 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {submittedRecord ? (
          <div className="p-6 space-y-6">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950">
              <Check className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm space-y-1">
                <p className="font-semibold">
                  Your brief for {submittedRecord.designName} is saved.
                </p>
                <p className="text-emerald-800">
                  You can email this brief directly to {PERSONAL_INFO.name} or copy it to your clipboard.
                </p>
              </div>
            </div>

            <div className="border border-neutral-200 rounded-xl p-4 space-y-3 text-sm bg-neutral-50">
              <div className="flex items-baseline justify-between gap-4 border-b border-neutral-200 pb-2">
                <span className="text-neutral-500">Selected Design</span>
                <span className="font-semibold text-neutral-900 text-right">
                  {submittedRecord.designName}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-neutral-200 pb-2">
                <span className="text-neutral-500">Client</span>
                <span className="text-neutral-900 text-right">
                  {submittedRecord.clientName} ({submittedRecord.clientEmail})
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-neutral-200 pb-2">
                <span className="text-neutral-500">Website Type &amp; Timeline</span>
                <span className="text-neutral-900 text-right">
                  {submittedRecord.websiteType} · {submittedRecord.timeline}
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-neutral-500 block">Requirements</span>
                <p className="text-neutral-800 whitespace-pre-line leading-relaxed">
                  {submittedRecord.requirements}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={mailtoHref}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send to {PERSONAL_INFO.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyBrief}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-neutral-800 bg-neutral-100 hover:bg-neutral-200 rounded-lg transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Brief</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4" noValidate>
            {/* Auto-Filled Selected Design Box */}
            <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 space-y-2">
              <div className="flex items-center justify-between gap-3">
                <label
                  htmlFor="selected-design-input"
                  className="text-xs font-semibold text-blue-900"
                >
                  Selected Website Design (Auto-Filled)
                </label>
                <div className="flex items-center gap-1">
                  {activeTemplate.swatches.map((hex) => (
                    <span
                      key={hex}
                      className="h-3 w-3 rounded-full border border-neutral-300"
                      style={{backgroundColor: hex}}
                    />
                  ))}
                </div>
              </div>
              <select
                id="selected-design-input"
                value={selectedDesignId}
                onChange={(e) =>
                  onSelectDesignChange(e.target.value as DesignThemeId)
                }
                className="w-full min-h-[42px] px-3 py-2 text-sm font-semibold text-neutral-900 bg-white border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {DESIGN_TEMPLATES.map((t) => (
                  <option key={t.id} value={t.id}>
                    Design {t.number}: {t.name}
                  </option>
                ))}
              </select>
              <p className="text-xs text-blue-900/80">
                {activeTemplate.typographyLabel} · {activeTemplate.paletteLabel}
              </p>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-800"
              >
                {errorMsg}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="client-name"
                  className="block text-xs font-medium text-neutral-700"
                >
                  Your Name *
                </label>
                <input
                  id="client-name"
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="e.g., Priya Sharma"
                  className="w-full min-h-[42px] px-3 py-2 text-sm text-neutral-900 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="client-email"
                  className="block text-xs font-medium text-neutral-700"
                >
                  Email Address *
                </label>
                <input
                  id="client-email"
                  type="email"
                  required
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full min-h-[42px] px-3 py-2 text-sm text-neutral-900 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="business-name"
                  className="block text-xs font-medium text-neutral-700"
                >
                  Business / Brand Name
                </label>
                <input
                  id="business-name"
                  type="text"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Optional"
                  className="w-full min-h-[42px] px-3 py-2 text-sm text-neutral-900 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="website-type"
                  className="block text-xs font-medium text-neutral-700"
                >
                  Website Category
                </label>
                <select
                  id="website-type"
                  value={websiteType}
                  onChange={(e) => setWebsiteType(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 text-sm text-neutral-900 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                >
                  {WEBSITE_TYPES.map((wt) => (
                    <option key={wt} value={wt}>
                      {wt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="project-timeline"
                className="block text-xs font-medium text-neutral-700"
              >
                Preferred Timeline
              </label>
              <select
                id="project-timeline"
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 text-sm text-neutral-900 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
              >
                {TIMELINES.map((tl) => (
                  <option key={tl} value={tl}>
                    {tl}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="project-requirements"
                className="block text-xs font-medium text-neutral-700"
              >
                Website Details &amp; Requirements *
              </label>
              <textarea
                id="project-requirements"
                rows={4}
                required
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="Tell me about the pages you need (Home, Services, Pricing, Contact), key features, brand colors, or any reference links..."
                className="w-full px-3 py-2.5 text-sm text-neutral-900 bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 resize-y"
              />
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-4 py-2.5 text-sm font-medium text-neutral-700 hover:bg-neutral-100 rounded-lg transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-neutral-900 hover:bg-blue-600 rounded-lg transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Submit Design Request</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
