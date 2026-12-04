import { useState } from 'react';
import { ArrowDownRight, ArrowRight, Expand } from 'lucide-react';
import { IMAGE_BY_ID, type PdfImageAsset } from '../data/foodshareData';

interface HeroSectionProps {
  onInspectImage: (image: PdfImageAsset) => void;
}

const HERO_KPI = [
  { value: '38', label: 'Active Districts', detail: 'North · West · Central · South' },
  { value: '03', label: 'Community Roles', detail: 'Donors · Receivers · Volunteers' },
  { value: '04', label: 'Simple Steps', detail: 'Post · Request · Collect · Deliver' },
  { value: '24/7', label: 'Disaster Support', detail: 'Food · Water · Essential Supplies' },
];

const HERO_SLIDES = [
  { key: 'map', label: 'Live Map', asset: IMAGE_BY_ID.page08 },
  { key: 'handoff', label: 'Field Handoff', asset: IMAGE_BY_ID.page07 },
  { key: 'relief', label: 'Flood Relief', asset: IMAGE_BY_ID.page06 },
  { key: 'future', label: 'Warm Meals', asset: IMAGE_BY_ID.page19 },
] as const;

export function HeroSection({ onInspectImage }: HeroSectionProps) {
  const [heroSlide, setHeroSlide] = useState<'map' | 'handoff' | 'relief' | 'future'>('map');
  const activeVisual = HERO_SLIDES.find((s) => s.key === heroSlide)?.asset ?? IMAGE_BY_ID.page08;

  return (
    <section
      id="overview"
      className="relative overflow-hidden bg-gradient-to-br from-[#0A2216] via-[#103322] to-[#16472F] text-white border-b border-white/10"
    >
      {/* Top Gradient Accent Bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#E8983C] via-[#F2B35E] to-[#267A4D]" />

      <div className="mx-auto max-w-[1200px] px-6 pt-12 pb-14 lg:pt-16 lg:pb-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Concept Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#F2B35E] tracking-wide">
                <span>Sustainable Cities &amp; Communities</span>
                <span aria-hidden="true" className="text-white/40">·</span>
                <span>Zero Waste · Zero Hunger · Disaster Aid</span>
              </div>

              <h1 className="mt-5 text-[clamp(2.35rem,4.6vw,4rem)] font-bold leading-[1.05] tracking-tight text-white">
                Food<span className="text-[#E8983C]">Share</span>{' '}
                <span className="block mt-2 font-serif font-medium italic text-[clamp(1.75rem,3.2vw,2.75rem)] text-white/95">
                  Turning food waste into hope.
                </span>
              </h1>

              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-white/80 sm:text-lg">
                One unified community network connecting hotels, colleges, and restaurants with
                nearby orphanages, shelters, and local delivery volunteers—while powering rapid
                emergency supply relief across districts during floods and disasters.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#district-map"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#E8983C] px-5 py-3 text-sm font-bold text-[#0A2216] hover:bg-[#F2AA54] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore District Live Map</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#live-app"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Try FoodShare Live</span>
                  <ArrowDownRight className="h-4 w-4 text-[#E8983C]" />
                </a>
              </div>
            </div>

            {/* Three Core Beneficiaries */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
              <div>
                <div className="text-xs font-semibold text-[#E8983C]">Donors</div>
                <p className="mt-1 text-xs text-white/75">
                  Hotels, colleges &amp; restaurants share surplus edible food in seconds
                </p>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#E8983C]">Receivers</div>
                <p className="mt-1 text-xs text-white/75">
                  Orphanages &amp; shelters request exact meal portions nearby
                </p>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#E8983C]">Volunteers</div>
                <p className="mt-1 text-xs text-white/75">
                  Local riders collect &amp; deliver meals while earning rewards
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual Showcase */}
          <div className="lg:col-span-5 flex">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-white/15 bg-[#0C291B] p-5 sm:p-6 shadow-2xl">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-[#E8983C]">FoodShare in Action</p>
                  <h2 className="mt-0.5 text-lg font-bold tracking-tight text-white">
                    {activeVisual.title}
                  </h2>
                </div>
                <span className="font-mono text-xs text-[#F2B35E]">
                  {activeVisual.section}
                </span>
              </div>

              {/* Selector Tabs */}
              <div className="mt-4 flex flex-wrap items-center gap-1 rounded-xl bg-[#071A10] p-1 border border-white/10">
                {HERO_SLIDES.map((s) => (
                  <button
                    key={s.key}
                    type="button"
                    onClick={() => setHeroSlide(s.key)}
                    className={`flex-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      heroSlide === s.key
                        ? 'bg-[#E8983C] text-[#0A2216]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => onInspectImage(activeVisual)}
                className="group relative mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#071A10] text-left cursor-pointer"
                aria-label={`Inspect ${activeVisual.title} in full view`}
              >
                <img
                  src={activeVisual.src}
                  alt={activeVisual.title}
                  referrerPolicy="no-referrer"
                  className="aspect-[376/240] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-[#071A10]/85 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-xs">
                  <Expand className="h-3.5 w-3.5 text-[#E8983C]" />
                  <span>View Photo</span>
                </span>
              </button>

              <p className="mt-4 text-xs leading-relaxed text-white/80">
                {activeVisual.caption}
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Strip Below Split */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {HERO_KPI.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/15 bg-white/5 px-5 py-4 backdrop-blur-xs"
            >
              <div className="font-mono text-2xl font-bold tracking-tight text-[#E8983C] tabular-nums sm:text-3xl">
                {item.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-white">{item.label}</div>
              <div className="mt-0.5 text-xs text-white/70">{item.detail}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Animated Editorial Ribbon */}
      <div className="overflow-hidden border-t border-white/10 bg-[#071A10] py-3">
        <div className="animate-marquee text-xs font-medium text-white/80 tracking-wide">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 pr-6">
              <span>Turning Food Waste Into Hope</span>
              <span aria-hidden="true" className="text-[#E8983C]">·</span>
              <span>Multi-District Live Map</span>
              <span aria-hidden="true" className="text-[#E8983C]">·</span>
              <span>Donor Kitchens</span>
              <span aria-hidden="true" className="text-[#E8983C]">·</span>
              <span>Orphanages &amp; Shelters</span>
              <span aria-hidden="true" className="text-[#E8983C]">·</span>
              <span>Volunteer Delivery Rewards</span>
              <span aria-hidden="true" className="text-[#E8983C]">·</span>
              <span>Flood &amp; Disaster Relief</span>
              <span aria-hidden="true" className="text-[#E8983C]">·</span>
              <span>Verified Food Freshness</span>
              <span aria-hidden="true" className="text-[#E8983C]">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
