import {ArrowUpRight, Check, Eye} from 'lucide-react';
import type {DesignTemplate, DesignThemeId} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';

interface DesignPreviewCardProps {
  template: DesignTemplate;
  isSelected?: boolean;
  onPreview: (id: DesignThemeId) => void;
  onSelect: (id: DesignThemeId) => void;
}

function MiniatureMockup({template}: {template: DesignTemplate}) {
  if (template.id === 'corporate-minimal') {
    return (
      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-white text-slate-900 border-b border-slate-200 p-5 flex flex-col justify-between select-none">
        {/* Mini Corporate Nav */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <span className="font-jakarta text-xs font-bold tracking-tight text-slate-900">
            Northbridge
          </span>
          <div className="flex items-center gap-3 text-[10px] font-medium text-slate-500">
            <span>Solutions</span>
            <span>Cases</span>
            <span className="bg-blue-600 text-white px-2 py-0.5 rounded font-medium">
              Contact
            </span>
          </div>
        </div>

        {/* Clean 2-col Swiss Grid */}
        <div className="grid grid-cols-12 gap-3 items-center my-auto py-2">
          <div className="col-span-7 space-y-2">
            <p className="text-[10px] font-medium text-blue-600">
              Enterprise Systems
            </p>
            <h4 className="font-jakarta text-base font-bold leading-snug text-slate-900">
              Scalable digital clarity for modern teams.
            </h4>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <div className="border border-slate-200 bg-slate-50 p-2 rounded">
                <div className="font-mono-tabular text-xs font-semibold text-slate-900">
                  99.98%
                </div>
                <div className="text-[9px] text-slate-500">Uptime SLA</div>
              </div>
              <div className="border border-slate-200 bg-slate-50 p-2 rounded">
                <div className="font-mono-tabular text-xs font-semibold text-blue-600">
                  +142%
                </div>
                <div className="text-[9px] text-slate-500">Conversion</div>
              </div>
            </div>
          </div>
          <div className="col-span-5 h-36 rounded overflow-hidden border border-slate-200">
            <ResilientImage
              src={template.image}
              alt={template.imageAlt}
              className="w-full h-full object-cover"
              fallbackBg="bg-slate-100 text-slate-700"
            />
          </div>
        </div>
      </div>
    );
  }

  if (template.id === 'dark-tech-ai') {
    return (
      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#070B14] text-slate-100 border-b border-slate-800 p-5 flex flex-col justify-between select-none">
        {/* Ambient Cyan & Purple Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-10 h-44 w-44 rounded-full bg-cyan-500/20 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-violet-500/20 blur-2xl"
        />

        {/* Mini Dark Glass Header */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
          <span className="font-outfit text-xs font-semibold tracking-wide text-white">
            Aether Compute
          </span>
          <div className="flex items-center gap-3 text-[10px] text-slate-300">
            <span>Models</span>
            <span>Benchmarks</span>
            <span className="bg-cyan-500/20 border border-cyan-400/40 text-cyan-200 px-2 py-0.5 rounded">
              Console
            </span>
          </div>
        </div>

        {/* Futuristic Glassmorphic Bento */}
        <div className="relative z-10 grid grid-cols-12 gap-3 items-center my-auto py-2">
          <div className="col-span-7 space-y-2.5">
            <div className="rounded-lg bg-white/[0.05] backdrop-blur-md border border-white/10 p-3">
              <p className="font-mono-tabular text-[9px] text-cyan-300 mb-1">
                Inference Mesh
              </p>
              <h4 className="font-outfit text-base font-semibold leading-snug text-white">
                Sub-millisecond edge intelligence.
              </h4>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg bg-white/[0.04] backdrop-blur-md border border-white/10 p-2">
                <div className="font-mono-tabular text-xs font-semibold text-cyan-300">
                  14 ms
                </div>
                <div className="text-[9px] text-slate-400">Median Latency</div>
              </div>
              <div className="rounded-lg bg-white/[0.04] backdrop-blur-md border border-violet-400/25 p-2">
                <div className="font-mono-tabular text-xs font-semibold text-violet-300">
                  4.8x
                </div>
                <div className="text-[9px] text-slate-400">Throughput</div>
              </div>
            </div>
          </div>
          <div className="col-span-5 h-36 rounded-lg overflow-hidden border border-white/15 bg-slate-900">
            <ResilientImage
              src={template.image}
              alt={template.imageAlt}
              className="w-full h-full object-cover"
              fallbackBg="bg-slate-900 text-cyan-300"
            />
          </div>
        </div>
      </div>
    );
  }

  if (template.id === 'creative-agency') {
    return (
      <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#FFFBF2] text-stone-900 border-b border-amber-200 p-5 flex flex-col justify-between select-none">
        {/* Mini Agency Nav */}
        <div className="flex items-center justify-between pb-2">
          <span className="font-bricolage text-sm font-extrabold tracking-tight text-stone-900">
            Marigold.
          </span>
          <div className="flex items-center gap-2.5 text-[10px] font-semibold text-stone-700">
            <span>Work</span>
            <span>Manifesto</span>
            <span className="bg-orange-600 text-white px-2.5 py-0.5 rounded-full">
              Start Sprint
            </span>
          </div>
        </div>

        {/* Dynamic Asymmetric Layout */}
        <div className="grid grid-cols-12 gap-3 items-stretch my-auto py-1">
          <div className="col-span-7 flex flex-col justify-between gap-2">
            <div className="bg-amber-400/90 text-stone-950 p-3 rounded-xl -rotate-1 shadow-sm">
              <h4 className="font-bricolage text-base font-extrabold leading-tight">
                Bold stories people remember.
              </h4>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-orange-600 text-white rounded-xl p-2.5">
                <div className="font-bricolage text-sm font-bold">38+</div>
                <div className="text-[9px] text-orange-100">Brand Launches</div>
              </div>
              <div className="flex-1 bg-stone-900 text-amber-300 rounded-xl p-2.5">
                <div className="font-bricolage text-sm font-bold">96%</div>
                <div className="text-[9px] text-stone-300">Return Rate</div>
              </div>
            </div>
          </div>
          <div className="col-span-5 h-38 rounded-xl overflow-hidden border-2 border-stone-900 rotate-1">
            <ResilientImage
              src={template.image}
              alt={template.imageAlt}
              className="w-full h-full object-cover"
              fallbackBg="bg-amber-100 text-stone-900"
            />
          </div>
        </div>
      </div>
    );
  }

  // Luxury & Editorial
  return (
    <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-[#F5F0E8] text-[#1F1C18] border-b border-[#E0D6C6] p-5 flex flex-col justify-between select-none">
      {/* Centered Serif Masthead */}
      <div className="flex items-center justify-between border-b border-[#D8CCB8] pb-2.5">
        <span className="text-[9px] tracking-[0.18em] uppercase text-[#7C6848]">
          Monograph
        </span>
        <span className="font-cormorant text-base font-semibold tracking-wide text-[#1F1C18]">
          Atelier Aurelia
        </span>
        <span className="text-[9px] text-[#8D682A] border-b border-[#8D682A]">
          Inquire
        </span>
      </div>

      {/* Editorial Spacing & Serif Contrast */}
      <div className="grid grid-cols-12 gap-4 items-center my-auto py-2">
        <div className="col-span-6 space-y-2.5">
          <p className="text-[9px] tracking-[0.14em] uppercase text-[#8D682A]">
            Bespoke Edition
          </p>
          <h4 className="font-cormorant text-xl font-semibold italic leading-tight text-[#1F1C18]">
            Quiet permanence in stone and light.
          </h4>
          <div className="pt-1 border-t border-[#D8CCB8] flex items-baseline justify-between">
            <span className="font-cormorant text-sm font-semibold text-[#1F1C18]">
              18 Commissions
            </span>
            <span className="text-[9px] text-[#7C6848]">Annually</span>
          </div>
        </div>
        <div className="col-span-6 h-36 overflow-hidden border border-[#D8CCB8] p-1 bg-[#FAF7F2]">
          <ResilientImage
            src={template.image}
            alt={template.imageAlt}
            className="w-full h-full object-cover"
            fallbackBg="bg-[#EAE2D3] text-[#5C4E38]"
          />
        </div>
      </div>
    </div>
  );
}

export function DesignPreviewCard({
  template,
  isSelected = false,
  onPreview,
  onSelect,
}: DesignPreviewCardProps) {
  return (
    <article
      className={`group flex flex-col bg-white border transition-colors duration-200 rounded-xl overflow-hidden ${
        isSelected
          ? 'border-blue-600 ring-1 ring-blue-600'
          : 'border-neutral-200 hover:border-neutral-300'
      }`}
    >
      {/* Interactive Visual Preview Canvas */}
      <button
        type="button"
        onClick={() => onPreview(template.id)}
        className="relative w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-600 cursor-pointer"
        aria-label={`Preview ${template.name} in full screen`}
      >
        <MiniatureMockup template={template} />
        <div className="absolute inset-0 bg-neutral-950/0 group-hover:bg-neutral-950/10 transition-colors duration-200 flex items-end justify-end p-3 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-neutral-900 border border-neutral-200 text-xs font-medium px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-150 shadow-sm">
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Full-Screen Preview</span>
          </span>
        </div>
      </button>

      {/* Card Content */}
      <div className="p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-3">
          {/* Unboxed metadata line */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-500">
            <span className="font-mono-tabular font-medium text-neutral-700">
              Design {template.number}
            </span>
            <div className="flex items-center gap-1.5" aria-label={`Color palette: ${template.paletteLabel}`}>
              {template.swatches.map((hex) => (
                <span
                  key={hex}
                  className="h-3 w-3 rounded-full border border-neutral-300"
                  style={{backgroundColor: hex}}
                  title={hex}
                />
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-jakarta text-xl font-bold tracking-tight text-neutral-900">
              {template.name}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
              {template.description}
            </p>
          </div>

          {/* Unboxed structured spec lines */}
          <div className="pt-2 border-t border-neutral-100 space-y-1 text-xs text-neutral-500">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-neutral-400 shrink-0">Best for</span>
              <span className="text-neutral-700 text-right">{template.bestFor}</span>
            </div>
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-neutral-400 shrink-0">Typography</span>
              <span className="text-neutral-700 text-right">{template.typographyLabel}</span>
            </div>
          </div>
        </div>

        {/* Action Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <button
            type="button"
            onClick={() => onPreview(template.id)}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-neutral-800 bg-neutral-100 hover:bg-neutral-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>Live Preview</span>
          </button>

          <button
            type="button"
            onClick={() => onSelect(template.id)}
            className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
              isSelected
                ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                : 'bg-neutral-900 text-white hover:bg-blue-600'
            }`}
          >
            {isSelected ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Selected</span>
              </>
            ) : (
              <>
                <span>Select This Design</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
