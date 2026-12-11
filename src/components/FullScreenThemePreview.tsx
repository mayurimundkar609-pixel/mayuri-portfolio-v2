import {useEffect, useState} from 'react';
import {ArrowUpRight, Check, Monitor, Smartphone, X} from 'lucide-react';
import {
  DESIGN_TEMPLATES,
  type DesignTemplate,
  type DesignThemeId,
} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';

interface FullScreenThemePreviewProps {
  activeDesignId: DesignThemeId;
  onChangeDesign: (id: DesignThemeId) => void;
  onSelectDesign: (id: DesignThemeId) => void;
  onClose: () => void;
}

function CorporatePreviewSite({
  template,
  onSelect,
}: {
  template: DesignTemplate;
  onSelect: () => void;
}) {
  const s = template.sampleSite;
  return (
    <div className="min-h-full bg-white text-slate-900 font-dm">
      {/* 3-Zone Top Bar */}
      <header className="border-b border-slate-200 bg-white sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <span className="font-jakarta text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            {s.brand}
          </span>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            {s.navLinks.map((link) => (
              <a
                key={link}
                href={`#corp-${link.toLowerCase()}`}
                onClick={(e) => e.preventDefault()}
                className="hover:text-blue-600 transition-colors whitespace-nowrap shrink-0"
              >
                {link}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={onSelect}
            className="min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {s.cta}
          </button>
        </div>
      </header>

      {/* Hero Split */}
      <section className="max-w-6xl mx-auto px-6 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <p className="text-sm font-semibold text-blue-600">{s.kicker}</p>
            <h1 className="font-jakarta text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12] [text-wrap:balance]">
              {s.headline}
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              {s.subheadline}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onSelect}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
              >
                <span>Build My Site With This Style</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-xs text-slate-500">
                Built by Mayuri Mundkar · Custom React &amp; Tailwind
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-72 lg:h-full min-h-[280px] rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
              <ResilientImage
                src={template.image}
                alt={template.imageAlt}
                className="w-full h-full object-cover"
                fallbackBg="bg-slate-100 text-slate-700"
              />
            </div>
          </div>
        </div>

        {/* Full-Width KPI Strip */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-b border-slate-200 py-8">
          {s.metrics.map((m) => (
            <div key={m.label} className="space-y-1">
              <div className="font-mono-tabular text-2xl sm:text-3xl font-bold text-slate-900">
                {m.value}
              </div>
              <div className="text-sm text-slate-600">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Clean Grid Capabilities */}
      <section className="bg-slate-50 border-t border-slate-200 py-14">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold text-blue-600 mb-2">
              Core Capabilities
            </p>
            <h2 className="font-jakarta text-2xl sm:text-3xl font-bold text-slate-900">
              Structured grid clarity for high-trust businesses
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {s.features.map((feat, idx) => (
              <div
                key={feat.title}
                className="bg-white border border-slate-200 rounded-xl p-6 space-y-3"
              >
                <div className="font-mono-tabular text-xs font-semibold text-blue-600">
                  0{idx + 1}.
                </div>
                <h3 className="font-jakarta text-lg font-bold text-slate-900">
                  {feat.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {feat.detail}
                </p>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="bg-white border border-slate-200 rounded-xl p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <blockquote className="text-base sm:text-lg text-slate-800 max-w-2xl leading-relaxed">
              &ldquo;{s.testimonial.quote}&rdquo;
            </blockquote>
            <div className="shrink-0 text-sm">
              <div className="font-semibold text-slate-900">
                {s.testimonial.author}
              </div>
              <div className="text-slate-500">{s.testimonial.role}</div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>{s.brand} · Minimalist Corporate Template Preview</span>
          <span>Designed &amp; Engineered by Mayuri Mundkar</span>
        </div>
      </footer>
    </div>
  );
}

function DarkTechPreviewSite({
  template,
  onSelect,
}: {
  template: DesignTemplate;
  onSelect: () => void;
}) {
  const s = template.sampleSite;
  const [activeLayer, setActiveLayer] = useState(0);

  return (
    <div className="min-h-full bg-[#070B14] text-slate-100 font-dm relative overflow-hidden">
      {/* Ambient Radial Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/4 h-96 w-96 rounded-full bg-cyan-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 right-1/5 h-96 w-96 rounded-full bg-violet-600/15 blur-3xl"
      />

      {/* Glass Header */}
      <header className="sticky top-0 z-10 border-b border-white/10 bg-[#070B14]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <span className="font-outfit text-lg font-semibold tracking-wide text-white whitespace-nowrap shrink-0">
            {s.brand}
          </span>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            {s.navLinks.map((link) => (
              <a
                key={link}
                href={`#tech-${link.toLowerCase()}`}
                onClick={(e) => e.preventDefault()}
                className="hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0"
              >
                {link}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={onSelect}
            className="min-h-[40px] px-4 py-2 text-xs font-medium text-cyan-950 bg-cyan-400 hover:bg-cyan-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {s.cta}
          </button>
        </div>
      </header>

      {/* Futuristic Hero */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <p className="font-mono-tabular text-xs font-medium text-cyan-300 tracking-wide">
              {s.kicker}
            </p>
            <h1 className="font-outfit text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12] [text-wrap:balance]">
              {s.headline}
            </h1>
            <p className="text-base text-slate-300 leading-relaxed max-w-xl">
              {s.subheadline}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onSelect}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-950 bg-gradient-to-r from-cyan-400 to-violet-400 hover:from-cyan-300 hover:to-violet-300 rounded-lg transition-all cursor-pointer"
              >
                <span>Select Dark Tech &amp; AI Style</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-72 lg:h-full min-h-[280px] rounded-2xl overflow-hidden border border-white/15 bg-white/[0.03] backdrop-blur-md p-2">
              <ResilientImage
                src={template.image}
                alt={template.imageAlt}
                className="w-full h-full object-cover rounded-xl"
                fallbackBg="bg-slate-900 text-cyan-300"
              />
            </div>
          </div>
        </div>

        {/* Glassmorphic Telemetry Strip */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {s.metrics.map((m, i) => (
            <div
              key={m.label}
              className={`rounded-xl bg-white/[0.04] backdrop-blur-md border p-6 ${
                i === 1 ? 'border-violet-400/30' : 'border-white/10'
              }`}
            >
              <div
                className={`font-mono-tabular text-2xl sm:text-3xl font-semibold ${
                  i === 1 ? 'text-violet-300' : 'text-cyan-300'
                }`}
              >
                {m.value}
              </div>
              <div className="mt-1 text-sm text-slate-300">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Glass Layer Explorer */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-16 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <h2 className="font-outfit text-2xl font-semibold text-white">
            Modular Platform Layers
          </h2>
          <div className="flex items-center gap-1 p-1 bg-white/[0.05] border border-white/10 rounded-lg">
            {s.features.map((feat, idx) => (
              <button
                key={feat.title}
                type="button"
                onClick={() => setActiveLayer(idx)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeLayer === idx
                    ? 'bg-cyan-400 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {feat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {s.features.map((feat, idx) => (
            <div
              key={feat.title}
              className={`rounded-xl p-6 backdrop-blur-md border transition-colors ${
                activeLayer === idx
                  ? 'bg-white/[0.08] border-cyan-400/40'
                  : 'bg-white/[0.03] border-white/10'
              }`}
            >
              <div className="font-mono-tabular text-xs text-violet-300 mb-2">
                0{idx + 1} · Core Module
              </div>
              <h3 className="font-outfit text-lg font-semibold text-white mb-2">
                {feat.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                {feat.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-white/[0.04] border border-white/10 p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <blockquote className="text-base text-slate-200 max-w-2xl leading-relaxed">
            &ldquo;{s.testimonial.quote}&rdquo;
          </blockquote>
          <div className="text-sm shrink-0">
            <div className="font-semibold text-white">{s.testimonial.author}</div>
            <div className="text-cyan-300 text-xs">{s.testimonial.role}</div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <span>{s.brand} · Modern Dark Tech &amp; AI Preview</span>
          <span>Engineered by Mayuri Mundkar</span>
        </div>
      </footer>
    </div>
  );
}

function CreativeAgencyPreviewSite({
  template,
  onSelect,
}: {
  template: DesignTemplate;
  onSelect: () => void;
}) {
  const s = template.sampleSite;
  return (
    <div className="min-h-full bg-[#FFFBF2] text-stone-900 font-dm">
      <header className="border-b-2 border-stone-900 bg-[#FFFBF2] sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-8">
          <span className="font-bricolage text-xl font-extrabold tracking-tight text-stone-900 whitespace-nowrap shrink-0">
            {s.brand}
          </span>
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-stone-700">
            {s.navLinks.map((link) => (
              <a
                key={link}
                href={`#agency-${link.toLowerCase()}`}
                onClick={(e) => e.preventDefault()}
                className="hover:text-orange-600 transition-colors whitespace-nowrap shrink-0"
              >
                {link}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={onSelect}
            className="min-h-[40px] px-4 py-2 text-xs font-bold text-white bg-orange-600 hover:bg-stone-900 rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {s.cta}
          </button>
        </div>
      </header>

      {/* Dynamic Asymmetric Hero */}
      <section className="max-w-6xl mx-auto px-6 py-12 lg:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-bricolage text-sm font-bold text-orange-600">
              {s.kicker}
            </p>
            <h1 className="font-bricolage text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-stone-900 leading-[1.04] [text-wrap:balance]">
              {s.headline}
            </h1>
            <p className="text-base sm:text-lg text-stone-700 leading-relaxed max-w-xl">
              {s.subheadline}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={onSelect}
                className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-stone-950 bg-amber-400 hover:bg-orange-600 hover:text-white border-2 border-stone-900 rounded-xl transition-colors cursor-pointer"
              >
                <span>Choose This Vibrant Style</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <div className="rounded-2xl overflow-hidden border-2 border-stone-900 bg-amber-200 lg:rotate-1">
                <ResilientImage
                  src={template.image}
                  alt={template.imageAlt}
                  className="w-full h-72 sm:h-80 object-cover"
                  fallbackBg="bg-amber-100 text-stone-900"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Vibrant Color-Blocked Metric Strip */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {s.metrics.map((m, idx) => {
            const cardColors = [
              'bg-orange-600 text-white border-stone-900',
              'bg-amber-400 text-stone-950 border-stone-900',
              'bg-stone-900 text-amber-300 border-stone-900',
            ];
            return (
              <div
                key={m.label}
                className={`rounded-2xl border-2 p-6 ${cardColors[idx % 3]}`}
              >
                <div className="font-bricolage text-3xl font-extrabold">
                  {m.value}
                </div>
                <div className="mt-1 text-sm font-medium opacity-90">
                  {m.label}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Staggered Asymmetric Grid */}
      <section className="max-w-6xl mx-auto px-6 pb-16 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {s.features.map((feat, idx) => (
            <div
              key={feat.title}
              className={`rounded-2xl border-2 border-stone-900 bg-white p-6 space-y-3 ${
                idx === 1 ? 'md:translate-y-3' : ''
              }`}
            >
              <span className="font-bricolage text-xs font-extrabold text-orange-600">
                0{idx + 1}.
              </span>
              <h3 className="font-bricolage text-xl font-bold text-stone-900">
                {feat.title}
              </h3>
              <p className="text-sm text-stone-700 leading-relaxed">
                {feat.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-stone-900 text-[#FFFBF2] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <blockquote className="font-bricolage text-lg sm:text-xl font-bold max-w-2xl leading-snug">
            &ldquo;{s.testimonial.quote}&rdquo;
          </blockquote>
          <div className="shrink-0 text-sm">
            <div className="font-bold text-amber-400">{s.testimonial.author}</div>
            <div className="text-stone-300">{s.testimonial.role}</div>
          </div>
        </div>
      </section>

      <footer className="border-t-2 border-stone-900 bg-amber-300 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-semibold text-stone-900">
          <span>{s.brand} · Creative &amp; Vibrant Agency Preview</span>
          <span>Built by Mayuri Mundkar</span>
        </div>
      </footer>
    </div>
  );
}

function LuxuryEditorialPreviewSite({
  template,
  onSelect,
}: {
  template: DesignTemplate;
  onSelect: () => void;
}) {
  const s = template.sampleSite;
  return (
    <div className="min-h-full bg-[#F5F0E8] text-[#1F1C18] font-dm">
      {/* Centered Serif Header */}
      <header className="border-b border-[#D8CCB8] bg-[#F5F0E8]/95 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between gap-8">
          <nav className="hidden md:flex items-center gap-6 text-xs tracking-[0.12em] uppercase text-[#5C4E38]">
            {s.navLinks.slice(0, 2).map((link) => (
              <a
                key={link}
                href={`#lux-${link.toLowerCase()}`}
                onClick={(e) => e.preventDefault()}
                className="hover:text-[#1F1C18] transition-colors whitespace-nowrap shrink-0"
              >
                {link}
              </a>
            ))}
          </nav>

          <span className="font-cormorant text-2xl font-semibold tracking-wide text-[#1F1C18] whitespace-nowrap shrink-0">
            {s.brand}
          </span>

          <button
            type="button"
            onClick={onSelect}
            className="min-h-[40px] px-4 py-2 text-xs tracking-[0.1em] uppercase font-medium text-[#FAF7F2] bg-[#1F1C18] hover:bg-[#8D682A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {s.cta}
          </button>
        </div>
      </header>

      {/* Editorial Hero with Generous Breathing Room */}
      <section className="max-w-5xl mx-auto px-6 py-16 lg:py-24 text-center space-y-8">
        <p className="text-xs tracking-[0.2em] uppercase text-[#8D682A]">
          {s.kicker}
        </p>
        <h1 className="font-cormorant text-4xl sm:text-5xl lg:text-6xl font-semibold italic leading-[1.08] text-[#1F1C18] max-w-3xl mx-auto [text-wrap:balance]">
          {s.headline}
        </h1>
        <p className="text-base text-[#5C4E38] leading-relaxed max-w-xl mx-auto">
          {s.subheadline}
        </p>
        <div className="pt-2">
          <button
            type="button"
            onClick={onSelect}
            className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 text-xs tracking-[0.14em] uppercase font-medium text-[#FAF7F2] bg-[#8D682A] hover:bg-[#1F1C18] transition-colors cursor-pointer"
          >
            <span>Commission This Editorial Style</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Framed Still Life */}
        <div className="pt-8">
          <div className="border border-[#D8CCB8] bg-[#FAF7F2] p-3 max-w-4xl mx-auto">
            <ResilientImage
              src={template.image}
              alt={template.imageAlt}
              className="w-full h-72 sm:h-96 object-cover"
              fallbackBg="bg-[#EAE2D3] text-[#5C4E38]"
            />
          </div>
        </div>
      </section>

      {/* Monograph Columns */}
      <section className="border-t border-[#D8CCB8] bg-[#FAF7F2] py-16">
        <div className="max-w-5xl mx-auto px-6 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 border-b border-[#D8CCB8] pb-12 text-center">
            {s.metrics.map((m) => (
              <div key={m.label} className="space-y-1">
                <div className="font-cormorant text-4xl font-semibold text-[#1F1C18]">
                  {m.value}
                </div>
                <div className="text-xs tracking-[0.1em] uppercase text-[#7C6848]">
                  {m.label}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {s.features.map((feat, idx) => (
              <div key={feat.title} className="space-y-3">
                <div className="font-cormorant text-lg italic text-[#8D682A]">
                  Chapter 0{idx + 1}
                </div>
                <h3 className="font-cormorant text-2xl font-semibold text-[#1F1C18]">
                  {feat.title}
                </h3>
                <p className="text-sm text-[#5C4E38] leading-relaxed">
                  {feat.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-[#D8CCB8] pt-10 text-center max-w-2xl mx-auto space-y-3">
            <blockquote className="font-cormorant text-2xl italic text-[#1F1C18] leading-snug">
              &ldquo;{s.testimonial.quote}&rdquo;
            </blockquote>
            <div className="text-xs tracking-[0.12em] uppercase text-[#7C6848]">
              {s.testimonial.author} · {s.testimonial.role}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#D8CCB8] bg-[#F5F0E8] py-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#7C6848]">
          <span>{s.brand} · Luxury &amp; Editorial Monograph Preview</span>
          <span>Crafted by Mayuri Mundkar</span>
        </div>
      </footer>
    </div>
  );
}

export function FullScreenThemePreview({
  activeDesignId,
  onChangeDesign,
  onSelectDesign,
  onClose,
}: FullScreenThemePreviewProps) {
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');

  const activeTemplate =
    DESIGN_TEMPLATES.find((t) => t.id === activeDesignId) || DESIGN_TEMPLATES[0];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-neutral-950"
      role="dialog"
      aria-modal="true"
      aria-label={`Full-screen preview of ${activeTemplate.name}`}
    >
      {/* Top Preview Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-neutral-950 border-b border-neutral-800 text-white shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono-tabular text-xs text-neutral-400 shrink-0">
            Live Preview
          </span>
          <span className="text-neutral-700" aria-hidden="true">
            /
          </span>
          <span className="text-sm font-semibold text-white truncate">
            {activeTemplate.name}
          </span>
        </div>

        {/* Theme Switcher */}
        <div className="flex items-center gap-1 p-1 bg-neutral-900 border border-neutral-800 rounded-lg overflow-x-auto max-w-full">
          {DESIGN_TEMPLATES.map((t) => {
            const active = t.id === activeDesignId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onChangeDesign(t.id)}
                className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-neutral-950'
                    : 'text-neutral-300 hover:text-white hover:bg-neutral-800'
                }`}
              >
                {t.number}. {t.shortName}
              </button>
            );
          })}
        </div>

        {/* Right Controls: Viewport Toggle + Select + Exit */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="hidden lg:flex items-center gap-1 p-1 bg-neutral-900 border border-neutral-800 rounded-lg">
            <button
              type="button"
              onClick={() => setViewportMode('desktop')}
              aria-label="Desktop preview width"
              className={`p-1.5 rounded transition-colors cursor-pointer ${
                viewportMode === 'desktop'
                  ? 'bg-neutral-700 text-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Monitor className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setViewportMode('mobile')}
              aria-label="Mobile preview width"
              className={`p-1.5 rounded transition-colors cursor-pointer ${
                viewportMode === 'mobile'
                  ? 'bg-neutral-700 text-white'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Smartphone className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onSelectDesign(activeTemplate.id)}
            className="min-h-[40px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Select This Design</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Exit full-screen preview"
            className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-neutral-300 hover:text-white bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Exit</span>
          </button>
        </div>
      </div>

      {/* Scrollable Live Preview Container */}
      <div className="flex-1 overflow-y-auto bg-neutral-900 flex justify-center">
        <div
          className={`w-full transition-all duration-200 bg-white ${
            viewportMode === 'mobile'
              ? 'max-w-[400px] my-6 rounded-2xl overflow-hidden border border-neutral-700 shadow-2xl h-fit min-h-[720px]'
              : 'w-full min-h-full'
          }`}
        >
          {activeTemplate.id === 'corporate-minimal' && (
            <CorporatePreviewSite
              template={activeTemplate}
              onSelect={() => onSelectDesign(activeTemplate.id)}
            />
          )}
          {activeTemplate.id === 'dark-tech-ai' && (
            <DarkTechPreviewSite
              template={activeTemplate}
              onSelect={() => onSelectDesign(activeTemplate.id)}
            />
          )}
          {activeTemplate.id === 'creative-agency' && (
            <CreativeAgencyPreviewSite
              template={activeTemplate}
              onSelect={() => onSelectDesign(activeTemplate.id)}
            />
          )}
          {activeTemplate.id === 'luxury-editorial' && (
            <LuxuryEditorialPreviewSite
              template={activeTemplate}
              onSelect={() => onSelectDesign(activeTemplate.id)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
