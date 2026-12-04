import { useState } from 'react';
import { Expand } from 'lucide-react';
import {
  APP_MODULES,
  FOUR_STEPS,
  IMAGE_BY_ID,
  KEY_FEATURES,
  ROLE_JOURNEYS,
  type PdfImageAsset,
} from '../data/foodshareData';

interface CaseStudyChaptersProps {
  onInspectImage: (image: PdfImageAsset) => void;
}

const COMMUNITY_BENEFITS = [
  {
    number: '01',
    title: 'People in Need',
    detail: 'Orphanages and shelters receive regular, warm, nutritious meals every day without unpredictable shortages.',
  },
  {
    number: '02',
    title: 'Donors & Kitchens',
    detail: 'Hotels, colleges, and restaurants reduce edible food waste while supporting nearby neighborhoods.',
  },
  {
    number: '03',
    title: 'Volunteers & Riders',
    detail: 'Local delivery partners earn NGO/CSR per-delivery incentives, recharge points, travel allowance, and coordinator growth.',
  },
  {
    number: '04',
    title: 'Disaster Victims',
    detail: 'Families affected by floods receive faster emergency alerts, clean drinking water, clothes, and relief supplies.',
  },
];

export function CaseStudyChapters({ onInspectImage }: CaseStudyChaptersProps) {
  const [selectedRole, setSelectedRole] = useState<'donor' | 'receiver' | 'volunteer'>('donor');
  const currentJourney = ROLE_JOURNEYS.find((r) => r.id === selectedRole) ?? ROLE_JOURNEYS[0];

  return (
    <div id="how-it-works" className="divide-y divide-[#0E2419]/10">
      {/* Section 01: The Problem & Who Benefits */}
      <section className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold text-[#C67C1E]">
              01. Why FoodShare Matters
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0E2419] sm:text-4xl">
              Food is wasted while people go hungry.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#334A3D]">
              Every evening, hotels, colleges, and restaurants are left with fresh, untouched food,
              while shelters struggle for regular meals—and flood disasters leave communities
              without water or basic supplies.
            </p>

            {/* Who Benefits */}
            <div className="mt-8 space-y-4 border-t border-[#0E2419]/10 pt-6">
              <h3 className="text-sm font-semibold text-[#0E2419]">
                Everyone in the Community Gains
              </h3>
              <div className="grid grid-cols-1 gap-3.5">
                {COMMUNITY_BENEFITS.map((item) => (
                  <div
                    key={item.number}
                    className="rounded-xl border border-[#0E2419]/10 bg-white p-4"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#C67C1E] tabular-nums">
                        {item.number}
                      </span>
                      <h4 className="text-sm font-semibold text-[#0E2419]">{item.title}</h4>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#466151]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            {/* Three Core Problems */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-[#0E2419]/10 bg-white p-5">
                <span className="font-mono text-xs font-semibold text-[#C67C1E]">01</span>
                <h3 className="mt-2 text-base font-bold text-[#0E2419]">Surplus Food</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#466151]">
                  Hotels, colleges, and restaurants are left with fresh edible food they cannot use.
                </p>
              </div>
              <div className="rounded-xl border border-[#0E2419]/10 bg-white p-5">
                <span className="font-mono text-xs font-semibold text-[#133C29]">02</span>
                <h3 className="mt-2 text-base font-bold text-[#0E2419]">Hunger</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#466151]">
                  Orphanages and shelters struggle to secure regular, reliable daily meals.
                </p>
              </div>
              <div className="rounded-xl border border-[#0E2419]/10 bg-white p-5">
                <span className="font-mono text-xs font-semibold text-[#C67C1E]">03</span>
                <h3 className="mt-2 text-base font-bold text-[#0E2419]">Disasters</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#466151]">
                  Floods leave families stranded without food, clean drinking water, and supplies.
                </p>
              </div>
            </div>

            {/* Untouched Original Photos Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[IMAGE_BY_ID.page04, IMAGE_BY_ID.page05].map((img) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => onInspectImage(img)}
                  className="group overflow-hidden rounded-2xl border border-[#0E2419]/10 bg-white text-left cursor-pointer"
                >
                  <div className="relative overflow-hidden bg-[#E9ECE7]">
                    <img
                      src={img.src}
                      alt={img.title}
                      referrerPolicy="no-referrer"
                      className="aspect-[376/248] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-lg bg-[#091710]/80 px-2.5 py-1 text-xs font-medium text-white">
                      <Expand className="h-3 w-3 text-[#F2B35E]" />
                      <span>Inspect</span>
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="text-xs font-medium text-[#466151]">{img.section}</div>
                    <h4 className="mt-1 text-sm font-semibold text-[#0E2419]">{img.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#466151]">{img.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 02: Four-Step Workflow & How Each Role Participates */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold text-[#C67C1E]">
                02. How FoodShare Works
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0E2419] sm:text-4xl">
                From leftover to meal in four steps.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#466151]">
              One unified platform connecting Donors, Receivers, and Delivery Volunteers—turning
              perishable surplus into verified community meals.
            </p>
          </div>

          {/* 4-Step Workflow Strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FOUR_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-[#0E2419]/10 bg-[#F7F8F5] p-5"
              >
                <span className="font-mono text-sm font-semibold text-[#C67C1E] tabular-nums">
                  {step.number}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#0E2419]">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#466151]">{step.description}</p>
              </div>
            ))}
          </div>

          {/* Interactive Role Explorer */}
          <div className="mt-14 rounded-2xl border border-[#0E2419]/10 bg-[#F7F8F5] p-6 sm:p-8">
            <div className="flex flex-col gap-4 border-b border-[#0E2419]/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#0E2419]">
                  One App Connecting Three Groups
                </h3>
                <p className="mt-1 text-sm text-[#466151]">
                  Select a group to see how Donors, Receivers, and Volunteers work together.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Community roles"
                className="inline-flex items-center gap-1 rounded-xl bg-white p-1 border border-[#0E2419]/10 self-start"
              >
                {ROLE_JOURNEYS.map((role) => (
                  <button
                    key={role.id}
                    role="tab"
                    aria-selected={selectedRole === role.id}
                    type="button"
                    onClick={() => setSelectedRole(role.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedRole === role.id
                        ? 'bg-[#133C29] text-white'
                        : 'text-[#334A3D] hover:text-[#0E2419]'
                    }`}
                  >
                    {role.id === 'donor'
                      ? 'Donors'
                      : role.id === 'receiver'
                      ? 'Receivers'
                      : 'Volunteers'}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#466151]">
                    <span className="font-semibold text-[#C67C1E]">{currentJourney.label}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentJourney.audience}</span>
                  </div>
                  <p className="mt-2 text-base font-medium leading-relaxed text-[#0E2419]">
                    {currentJourney.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {currentJourney.steps.map((s) => (
                      <div
                        key={s.step}
                        className="rounded-xl border border-[#0E2419]/10 bg-white p-4"
                      >
                        <div className="font-mono text-xs font-semibold text-[#C67C1E] tabular-nums">
                          Step {s.step}
                        </div>
                        <h4 className="mt-1.5 text-base font-bold text-[#0E2419]">{s.title}</h4>
                        <p className="mt-1 text-xs leading-relaxed text-[#466151]">{s.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-[#0E2419]/10 bg-white p-5">
                  <h4 className="text-xs font-semibold text-[#0E2419]">
                    Key Safeguards &amp; Highlights
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-[#334A3D]">
                    {currentJourney.safeguards.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#C67C1E] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 flex">
                <button
                  type="button"
                  onClick={() => onInspectImage(currentJourney.image)}
                  className="group flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-[#0E2419]/10 bg-white text-left cursor-pointer"
                >
                  <div className="relative overflow-hidden bg-[#E9ECE7]">
                    <img
                      src={currentJourney.image.src}
                      alt={currentJourney.image.title}
                      referrerPolicy="no-referrer"
                      className="aspect-[376/240] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-[#091710]/85 px-2.5 py-1.5 text-xs font-medium text-white">
                      <Expand className="h-3.5 w-3.5 text-[#F2B35E]" />
                      <span>Open Full View</span>
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="text-xs font-medium text-[#466151]">
                      {currentJourney.image.section}
                    </div>
                    <h4 className="mt-1 text-base font-bold text-[#0E2419]">
                      {currentJourney.image.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-[#466151]">
                      {currentJourney.image.caption}
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 03: Platform Modules, Safety, Disaster Relief & Future Growth */}
      <section className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold text-[#C67C1E]">
              03. Inside FoodShare
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0E2419]">
              Built for speed, food safety, and disaster resilience.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#466151]">
              Beyond daily surplus meal rescue, FoodShare transforms into a community supply board
              during floods—coordinating drinking water, clothes, and essential supplies with
              real-time weather alerts.
            </p>

            <div className="mt-8 space-y-3">
              {APP_MODULES.map((mod, idx) => (
                <div
                  key={mod.name}
                  className="flex items-start justify-between gap-4 rounded-xl border border-[#0E2419]/10 bg-white px-4 py-3.5"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#C67C1E] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="text-sm font-bold text-[#0E2419]">{mod.name}</h3>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#466151]">{mod.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between gap-6">
            <div className="rounded-2xl bg-[#133C29] p-6 text-white">
              <p className="text-xs font-semibold text-[#F2B35E]">Trust, Technology &amp; Future Vision</p>
              <h3 className="mt-2 text-2xl font-bold tracking-tight">
                Safe food, reliable people, city-wide scale
              </h3>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs font-semibold text-[#F2B35E]">Freshness</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                    Prepared time, expiry window, and photo proof required with every food post.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs font-semibold text-[#F2B35E]">Verification</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                    Verified donors, shelters, and delivery volunteers across every district.
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs font-semibold text-[#F2B35E]">Ratings</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                    Feedback after every delivery builds lasting community trust and accountability.
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-white/15 pt-5">
                <div className="text-xs font-semibold text-[#F2B35E]">
                  Core Capabilities &amp; Where FoodShare Grows Next
                </div>
                <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 text-xs text-white/85">
                  {KEY_FEATURES.slice(0, 6).map((f) => (
                    <div key={f.title} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F2B35E] shrink-0" />
                      <span>{f.title}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F2B35E] shrink-0" />
                    <span>AI Demand Prediction</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F2B35E] shrink-0" />
                    <span>Multi-Language &amp; Carbon Tracker</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Untouched Original Photos */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[IMAGE_BY_ID.page13, IMAGE_BY_ID.page15].map((img) => (
                <button
                  key={img.id}
                  type="button"
                  onClick={() => onInspectImage(img)}
                  className="group overflow-hidden rounded-2xl border border-[#0E2419]/10 bg-white text-left cursor-pointer"
                >
                  <div className="relative overflow-hidden bg-[#E9ECE7]">
                    <img
                      src={img.src}
                      alt={img.title}
                      referrerPolicy="no-referrer"
                      className="aspect-[376/240] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-lg bg-[#091710]/80 px-2.5 py-1 text-xs font-medium text-white">
                      <Expand className="h-3 w-3 text-[#F2B35E]" />
                      <span>Inspect</span>
                    </span>
                  </div>
                  <div className="p-4">
                    <div className="text-xs font-medium text-[#466151]">{img.section}</div>
                    <h4 className="mt-1 text-sm font-semibold text-[#0E2419]">{img.title}</h4>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
