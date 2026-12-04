import { useMemo, useState } from 'react';
import {
  Expand,
  MapPin,
  Navigation,
  Search,
  ShieldAlert,
  Utensils,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from 'lucide-react';
import {
  DISTRICTS_DATA,
  type DistrictData,
  type PdfImageAsset,
} from '../data/foodshareData';

interface DistrictMapExplorerProps {
  onInspectImage: (image: PdfImageAsset) => void;
}

type RegionFilter = 'All' | 'North' | 'West' | 'Central' | 'South';
type AlertFilter = 'All' | 'Flood Relief' | 'High Demand' | 'Normal';

const ROUTE_CONNECTIONS: [string, string][] = [
  ['thiruvallur', 'chennai'],
  ['chennai', 'chengalpattu'],
  ['chengalpattu', 'kanchipuram'],
  ['kanchipuram', 'ranipet'],
  ['ranipet', 'vellore'],
  ['vellore', 'tirupattur'],
  ['tirupattur', 'krishnagiri'],
  ['krishnagiri', 'dharmapuri'],
  ['dharmapuri', 'salem'],
  ['kanchipuram', 'tiruvannamalai'],
  ['chengalpattu', 'villupuram'],
  ['villupuram', 'cuddalore'],
  ['tiruvannamalai', 'kallakurichi'],
  ['kallakurichi', 'salem'],
  ['salem', 'namakkal'],
  ['salem', 'erode'],
  ['erode', 'nilgiris'],
  ['erode', 'coimbatore'],
  ['coimbatore', 'tiruppur'],
  ['tiruppur', 'karur'],
  ['namakkal', 'karur'],
  ['kallakurichi', 'perambalur'],
  ['cuddalore', 'mayiladuthurai'],
  ['perambalur', 'ariyalur'],
  ['ariyalur', 'thanjavur'],
  ['mayiladuthurai', 'nagapattinam'],
  ['nagapattinam', 'tiruvarur'],
  ['tiruvarur', 'thanjavur'],
  ['perambalur', 'tiruchirappalli'],
  ['karur', 'tiruchirappalli'],
  ['tiruchirappalli', 'thanjavur'],
  ['tiruchirappalli', 'pudukkottai'],
  ['karur', 'dindigul'],
  ['dindigul', 'theni'],
  ['dindigul', 'madurai'],
  ['madurai', 'sivaganga'],
  ['pudukkottai', 'sivaganga'],
  ['sivaganga', 'ramanathapuram'],
  ['madurai', 'virudhunagar'],
  ['virudhunagar', 'tenkasi'],
  ['virudhunagar', 'thoothukudi'],
  ['tenkasi', 'tirunelveli'],
  ['tirunelveli', 'thoothukudi'],
  ['tirunelveli', 'kanyakumari'],
];

export function DistrictMapExplorer({ onInspectImage }: DistrictMapExplorerProps) {
  const [districts, setDistricts] = useState<DistrictData[]>(DISTRICTS_DATA);
  const [selectedId, setSelectedId] = useState<string>('chennai');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('All');
  const [alertFilter, setAlertFilter] = useState<AlertFilter>('All');
  const [query, setQuery] = useState('');
  const [showAllLabels, setShowAllLabels] = useState(true);
  const [zoom, setZoom] = useState<number>(1);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const filteredDistricts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return districts.filter((d) => {
      const matchRegion = regionFilter === 'All' || d.region === regionFilter;
      const matchAlert = alertFilter === 'All' || d.alertLevel === alertFilter;
      const matchQuery = !q || d.name.toLowerCase().includes(q);
      return matchRegion && matchAlert && matchQuery;
    });
  }, [districts, regionFilter, alertFilter, query]);

  const activeDistrict =
    districts.find((d) => d.id === selectedId) ?? filteredDistricts[0] ?? districts[0];

  const totals = useMemo(() => {
    return filteredDistricts.reduce(
      (acc, d) => {
        acc.meals += d.mealsSavedToday;
        acc.donors += d.activeDonors;
        acc.volunteers += d.activeVolunteers;
        acc.shelters += d.sheltersServed;
        return acc;
      },
      { meals: 0, donors: 0, volunteers: 0, shelters: 0 },
    );
  }, [filteredDistricts]);

  // Compute dynamic SVG viewBox for zoom centered on activeDistrict when zoomed > 1
  const viewBox = useMemo(() => {
    const baseW = 540;
    const baseH = 590;
    if (zoom <= 1) return `0 0 ${baseW} ${baseH}`;
    const w = baseW / zoom;
    const h = baseH / zoom;
    const minX = Math.max(0, Math.min(baseW - w, activeDistrict.mapX - w / 2));
    const minY = Math.max(0, Math.min(baseH - h, activeDistrict.mapY - h / 2));
    return `${minX.toFixed(1)} ${minY.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)}`;
  }, [zoom, activeDistrict.mapX, activeDistrict.mapY]);

  const handleDispatchBatch = (districtId: string, batchId: string) => {
    let targetMeal = '';
    let portions = 0;

    setDistricts((prev) =>
      prev.map((d) => {
        if (d.id !== districtId) return d;
        const updatedBatches = d.batches.map((b) => {
          if (b.id !== batchId) return b;
          targetMeal = b.mealType;
          portions = b.portions;
          if (b.status === 'Available') {
            return { ...b, status: 'Requested' as const };
          }
          if (b.status === 'Requested') {
            return { ...b, status: 'En Route' as const };
          }
          return b;
        });

        const addedVolunteers = updatedBatches.some(
          (b) => b.id === batchId && b.status === 'En Route',
        )
          ? 1
          : 0;

        return {
          ...d,
          activeVolunteers: d.activeVolunteers + addedVolunteers,
          mealsSavedToday:
            addedVolunteers > 0 ? d.mealsSavedToday + portions : d.mealsSavedToday,
          batches: updatedBatches,
        };
      }),
    );

    if (targetMeal) {
      setActionMessage(`Updated dispatch status for ${targetMeal} in ${activeDistrict.name}.`);
      window.setTimeout(() => setActionMessage(null), 3000);
    }
  };

  return (
    <section
      id="district-map"
      className="border-b border-[#0E2419]/10 bg-[#0A2216] text-white"
    >
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        {/* Header & Aggregate Metrics */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#E8983C]">
              All-District Live Food &amp; Relief Network
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Live food &amp; relief map across all 38 districts.
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/80">
              Explore every district across North, West, Central, and South zones—inspect active
              donor kitchens, shelter demand, flood-relief corridors, and dispatch volunteers in
              real time.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 shrink-0">
            <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
              <div className="font-mono text-xl font-bold text-[#E8983C] tabular-nums">
                {totals.meals.toLocaleString()}
              </div>
              <div className="text-[11px] text-white/75">Meals Saved</div>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
              <div className="font-mono text-xl font-bold text-white tabular-nums">
                {totals.donors}
              </div>
              <div className="text-[11px] text-white/75">Active Donors</div>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
              <div className="font-mono text-xl font-bold text-white tabular-nums">
                {totals.shelters}
              </div>
              <div className="text-[11px] text-white/75">Shelters</div>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
              <div className="font-mono text-xl font-bold text-[#E8983C] tabular-nums">
                {totals.volunteers}
              </div>
              <div className="text-[11px] text-white/75">Volunteers</div>
            </div>
          </div>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-white/15 bg-[#0E2D1E] p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label="Filter districts by region"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#071A10] p-1 border border-white/10"
            >
              {(['All', 'North', 'West', 'Central', 'South'] as const).map((region) => (
                <button
                  key={region}
                  role="tab"
                  aria-selected={regionFilter === region}
                  type="button"
                  onClick={() => setRegionFilter(region)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    regionFilter === region
                      ? 'bg-[#E8983C] text-[#0A2216]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {region === 'All' ? 'All 38 Districts' : region}
                </button>
              ))}
            </div>

            <div
              role="tablist"
              aria-label="Filter districts by alert level"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#071A10] p-1 border border-white/10"
            >
              {(['All', 'Flood Relief', 'High Demand', 'Normal'] as const).map((level) => (
                <button
                  key={level}
                  role="tab"
                  aria-selected={alertFilter === level}
                  type="button"
                  onClick={() => setAlertFilter(level)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    alertFilter === level
                      ? 'bg-white text-[#0A2216]'
                      : 'text-white/75 hover:text-white'
                  }`}
                >
                  {level === 'All' ? 'All Statuses' : level}
                </button>
              ))}
            </div>
          </div>

          <div className="relative w-full lg:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search any of 38 districts..."
              aria-label="Search district by name"
              className="w-full rounded-xl border border-white/15 bg-[#071A10] py-2 pl-9 pr-3 text-xs text-white placeholder:text-white/50"
            />
          </div>
        </div>

        {/* Main Map + District Operations Split */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Interactive All-District Vector Map */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-white/15 bg-[#071A10] p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
              <div>
                <div className="text-xs font-semibold text-[#E8983C]">
                  Interactive All-District Map ({filteredDistricts.length} shown)
                </div>
                <div className="text-xs text-white/70">
                  Click any location dot or name to inspect kitchens, shelters &amp; routes
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowAllLabels((s) => !s)}
                  className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-[11px] font-semibold text-white/85 hover:bg-white/10 cursor-pointer"
                >
                  {showAllLabels ? 'Hide Names' : 'Show All Names'}
                </button>
                <div className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-white/5 p-0.5">
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.min(2.2, Number((z + 0.3).toFixed(1))))}
                    aria-label="Zoom in map"
                    className="flex h-7 w-7 items-center justify-center rounded text-white/85 hover:bg-white/10 cursor-pointer"
                  >
                    <ZoomIn className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom((z) => Math.max(1, Number((z - 0.3).toFixed(1))))}
                    aria-label="Zoom out map"
                    className="flex h-7 w-7 items-center justify-center rounded text-white/85 hover:bg-white/10 cursor-pointer"
                  >
                    <ZoomOut className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label="Reset map zoom"
                    className="flex h-7 w-7 items-center justify-center rounded text-white/85 hover:bg-white/10 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="relative my-4 flex-1 overflow-hidden rounded-xl border border-white/10 bg-[#0A2216]">
              <svg
                viewBox={viewBox}
                className="h-[460px] w-full sm:h-[540px]"
                role="img"
                aria-label="Interactive FoodShare map covering all 38 districts"
              >
                <defs>
                  <pattern
                    id="map-grid-all"
                    width="36"
                    height="36"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 36 0 L 0 0 0 36"
                      fill="none"
                      stroke="rgba(255,255,255,0.04)"
                      strokeWidth="1"
                    />
                  </pattern>
                </defs>
                <rect width="540" height="590" fill="url(#map-grid-all)" />

                {/* Regional Landmass Outline */}
                <path
                  d="M270,32 L452,36 L486,78 L462,135 L438,205 L455,275 L446,324 L374,364 L360,432 L286,488 L218,522 L172,562 L144,548 L128,468 L122,382 L152,318 L92,282 L64,224 L106,182 L166,138 L184,96 L225,74 Z"
                  fill="#103623"
                  stroke="#2B6B47"
                  strokeWidth="2"
                />

                {/* Inter-District Rescue Corridors */}
                {ROUTE_CONNECTIONS.map(([fromId, toId]) => {
                  const from = districts.find((d) => d.id === fromId);
                  const to = districts.find((d) => d.id === toId);
                  if (!from || !to) return null;
                  const isConnectedToActive =
                    from.id === activeDistrict.id || to.id === activeDistrict.id;
                  return (
                    <line
                      key={`${fromId}-${toId}`}
                      x1={from.mapX}
                      y1={from.mapY}
                      x2={to.mapX}
                      y2={to.mapY}
                      stroke={isConnectedToActive ? '#E8983C' : 'rgba(255,255,255,0.16)'}
                      strokeWidth={isConnectedToActive ? 2.4 : 1}
                      strokeDasharray={isConnectedToActive ? 'none' : '3 3'}
                    />
                  );
                })}

                {/* All 38 District Location Nodes */}
                {districts.map((d) => {
                  const isVisible = filteredDistricts.some((fd) => fd.id === d.id);
                  const isSelected = activeDistrict.id === d.id;
                  const isHovered = hoveredId === d.id;
                  const nodeColor =
                    d.alertLevel === 'Flood Relief'
                      ? '#EF5350'
                      : d.alertLevel === 'High Demand'
                      ? '#E8983C'
                      : '#38B26E';

                  const showLabel =
                    isSelected || isHovered || (showAllLabels && isVisible);

                  return (
                    <g
                      key={d.id}
                      transform={`translate(${d.mapX}, ${d.mapY})`}
                      onClick={() => setSelectedId(d.id)}
                      onMouseEnter={() => setHoveredId(d.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className="cursor-pointer"
                      style={{ opacity: isVisible ? 1 : 0.2 }}
                    >
                      {isSelected && (
                        <circle
                          r={18}
                          fill="rgba(232, 152, 60, 0.25)"
                          stroke="#E8983C"
                          strokeWidth="1.5"
                        />
                      )}
                      <circle
                        r={isSelected ? 8.5 : isHovered ? 7.5 : 5.5}
                        fill={nodeColor}
                        stroke="#FFFFFF"
                        strokeWidth={isSelected ? 2 : 1.2}
                      />

                      {showLabel && (
                        <g transform="translate(8, 3)">
                          <rect
                            x="-2"
                            y="-9.5"
                            width={d.name.length * 5.2 + 7}
                            height="12.5"
                            rx="3"
                            fill={
                              isSelected
                                ? '#E8983C'
                                : isHovered
                                ? '#FFFFFF'
                                : 'rgba(7, 26, 16, 0.82)'
                            }
                          />
                          <text
                            x="1.5"
                            y="0"
                            fontSize="8.2"
                            fontWeight={isSelected ? '700' : '600'}
                            fill={isSelected || isHovered ? '#0A2216' : '#FFFFFF'}
                          >
                            {d.name}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Map Legend Overlay */}
              <div className="pointer-events-none absolute left-3 bottom-3 flex flex-wrap items-center gap-3 rounded-lg bg-[#071A10]/90 px-3 py-1.5 text-[11px] text-white/85 border border-white/10">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#38B26E]" />
                  <span>Normal</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E8983C]" />
                  <span>High Demand</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EF5350]" />
                  <span>Flood Relief</span>
                </span>
              </div>
            </div>

            {/* Quick-Select Directory of All Filtered Districts */}
            <div className="max-h-28 overflow-y-auto flex flex-wrap items-center gap-1.5 pt-1 pr-1">
              {filteredDistricts.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setSelectedId(d.id)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeDistrict.id === d.id
                      ? 'bg-[#E8983C] text-[#0A2216]'
                      : 'bg-white/5 text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {d.name}
                </button>
              ))}
              {filteredDistricts.length === 0 && (
                <span className="text-xs text-white/60">
                  No districts match the selected filters.
                </span>
              )}
            </div>
          </div>

          {/* Right: Active District Operations Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/15 bg-white text-[#0E2419] overflow-hidden">
            <div>
              {/* Untouched Original Field Photo for Selected District */}
              <button
                type="button"
                onClick={() => onInspectImage(activeDistrict.leadPhoto)}
                className="group relative block w-full overflow-hidden bg-[#E9ECE7] text-left cursor-pointer"
              >
                <img
                  src={activeDistrict.leadPhoto.src}
                  alt={activeDistrict.leadPhoto.title}
                  referrerPolicy="no-referrer"
                  className="aspect-[376/220] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-[#091710]/85 px-2.5 py-1.5 text-xs font-medium text-white">
                  <Expand className="h-3.5 w-3.5 text-[#E8983C]" />
                  <span>Inspect Photo</span>
                </span>
              </button>

              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#466151]">
                      <span>{activeDistrict.region} Zone</span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={`font-semibold ${
                          activeDistrict.alertLevel === 'Flood Relief'
                            ? 'text-[#C62828]'
                            : activeDistrict.alertLevel === 'High Demand'
                            ? 'text-[#C67C1E]'
                            : 'text-[#133C29]'
                        }`}
                      >
                        {activeDistrict.alertLevel} Mode
                      </span>
                    </div>
                    <h3 className="mt-1 text-2xl font-bold text-[#0E2419]">
                      {activeDistrict.name} District
                    </h3>
                  </div>

                  {activeDistrict.alertLevel === 'Flood Relief' && (
                    <ShieldAlert className="h-6 w-6 text-[#C62828] shrink-0" />
                  )}
                </div>

                {/* District KPI Row */}
                <div className="mt-4 grid grid-cols-3 gap-2.5 border-y border-[#0E2419]/10 py-3.5">
                  <div>
                    <div className="font-mono text-lg font-bold text-[#133C29] tabular-nums">
                      {activeDistrict.mealsSavedToday}
                    </div>
                    <div className="text-[11px] text-[#466151]">Meals Saved</div>
                  </div>
                  <div>
                    <div className="font-mono text-lg font-bold text-[#0E2419] tabular-nums">
                      {activeDistrict.activeDonors}
                    </div>
                    <div className="text-[11px] text-[#466151]">Donors</div>
                  </div>
                  <div>
                    <div className="font-mono text-lg font-bold text-[#C67C1E] tabular-nums">
                      {activeDistrict.activeVolunteers}
                    </div>
                    <div className="text-[11px] text-[#466151]">Riders Live</div>
                  </div>
                </div>

                {/* Live District Batches */}
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-[#0E2419]">
                      Active Surplus &amp; Relief Batches
                    </h4>
                    <span className="font-mono text-[11px] text-[#466151] tabular-nums">
                      {activeDistrict.batches.length} active
                    </span>
                  </div>

                  {activeDistrict.batches.map((batch) => (
                    <div
                      key={batch.id}
                      className="rounded-xl border border-[#0E2419]/10 bg-[#F7F8F5] p-3.5 space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-1.5 text-xs font-bold text-[#0E2419]">
                            <Utensils className="h-3.5 w-3.5 text-[#C67C1E] shrink-0" />
                            <span>{batch.mealType}</span>
                          </div>
                          <div className="mt-1 text-[11px] text-[#466151]">
                            {batch.donorName} → {batch.shelterName}
                          </div>
                        </div>
                        <span className="font-mono text-xs font-bold text-[#133C29] tabular-nums shrink-0">
                          {batch.portions} qty
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 border-t border-[#0E2419]/10 pt-2.5">
                        <span className="font-mono text-[11px] text-[#466151]">
                          {batch.freshness} · {batch.status}
                        </span>
                        <button
                          type="button"
                          disabled={batch.status === 'En Route'}
                          onClick={() => handleDispatchBatch(activeDistrict.id, batch.id)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                            batch.status === 'En Route'
                              ? 'bg-[#E3E7E1] text-[#466151] cursor-default'
                              : batch.status === 'Requested'
                              ? 'bg-[#E8983C] text-[#0A2216] hover:bg-[#F2AA54]'
                              : 'bg-[#0F3322] text-white hover:bg-[#0A2216]'
                          }`}
                        >
                          <Navigation className="h-3 w-3" />
                          <span>
                            {batch.status === 'Available'
                              ? 'Request Batch'
                              : batch.status === 'Requested'
                              ? 'Dispatch Rider'
                              : 'Rider En Route'}
                          </span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {actionMessage && (
              <div
                role="status"
                className="border-t border-[#0E2419]/10 bg-[#0F3322] px-6 py-3 text-xs font-medium text-[#F2B35E] flex items-center gap-2"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>{actionMessage}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
