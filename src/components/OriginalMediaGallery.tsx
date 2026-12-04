import { useState } from 'react';
import { Expand } from 'lucide-react';
import { PDF_IMAGES, type PdfImageAsset } from '../data/foodshareData';

interface OriginalMediaGalleryProps {
  onInspectImage: (image: PdfImageAsset) => void;
}

type GalleryFilter = 'all' | 'ecosystem' | 'journeys' | 'disaster' | 'product';

const FILTERS: { id: GalleryFilter; label: string }[] = [
  { id: 'all', label: 'All 16 Visuals' },
  { id: 'ecosystem', label: 'Ecosystem' },
  { id: 'journeys', label: 'Role Journeys' },
  { id: 'disaster', label: 'Disaster Relief' },
  { id: 'product', label: 'Product & Impact' },
];

export function OriginalMediaGallery({ onInspectImage }: OriginalMediaGalleryProps) {
  const [filter, setFilter] = useState<GalleryFilter>('all');

  const visibleImages =
    filter === 'all' ? PDF_IMAGES : PDF_IMAGES.filter((img) => img.category === filter);

  return (
    <section id="gallery" className="bg-white border-b border-[#0E2419]/10">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#C67C1E]">
              Field &amp; Product Photography
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#0E2419] sm:text-4xl">
              Real-world scenes across food rescue &amp; disaster relief.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#466151]">
              Preserved field and interface photography across donor kitchens, delivery riders,
              shelters, and flood response. Click any frame to inspect in full resolution.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter field photography"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#F6F7F4] p-1 border border-[#0E2419]/10 self-start"
          >
            {FILTERS.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === f.id
                    ? 'bg-[#133C29] text-white'
                    : 'text-[#334A3D] hover:text-[#0E2419]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Media-First Bento / Masonry Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visibleImages.map((img, idx) => {
            const isFeaturedSpan = filter === 'all' && (idx === 0 || idx === 5);
            return (
              <button
                key={img.id}
                type="button"
                onClick={() => onInspectImage(img)}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#0E2419]/10 bg-[#F6F7F4] text-left transition-colors hover:border-[#133C29]/40 cursor-pointer ${
                  isFeaturedSpan ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="relative overflow-hidden bg-[#E9ECE7]">
                  <img
                    src={img.src}
                    alt={img.title}
                    referrerPolicy="no-referrer"
                    className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                      isFeaturedSpan ? 'aspect-[16/10]' : 'aspect-[376/248]'
                    }`}
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-lg bg-[#091710]/80 px-2.5 py-1 text-[11px] font-medium text-white">
                    <Expand className="h-3 w-3 text-[#F2B35E]" />
                    <span>Zoom</span>
                  </span>
                </div>

                <div className="p-4">
                  <div className="text-xs font-medium text-[#466151]">{img.section}</div>
                  <h3 className="mt-1 text-sm font-bold text-[#0E2419]">{img.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#466151] line-clamp-2">
                    {img.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
