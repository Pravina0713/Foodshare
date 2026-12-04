import { useState, type FormEvent } from 'react';
import { Check, MapPin, Navigation, ShieldCheck, AlertTriangle, Package } from 'lucide-react';
import { IMAGE_BY_ID } from '../data/foodshareData';

type PrototypeRole = 'donor' | 'receiver' | 'volunteer' | 'emergency';

interface FoodBatch {
  id: string;
  donor: string;
  meal: string;
  portions: number;
  preparedAt: string;
  expiryWindow: string;
  distanceKm: string;
  status: 'available' | 'requested' | 'in_transit' | 'delivered';
  imageSrc: string;
}

const INITIAL_BATCHES: FoodBatch[] = [
  {
    id: 'batch-1',
    donor: 'RIT Campus Dining Hall',
    meal: 'Steamed Rice, Sambar & Vegetable Curry',
    portions: 45,
    preparedAt: '1:30 PM',
    expiryWindow: '2 hrs left',
    distanceKm: '1.2 km',
    status: 'available',
    imageSrc: IMAGE_BY_ID.page19.src,
  },
  {
    id: 'batch-2',
    donor: 'Grand Park Hotel Kitchen',
    meal: 'Sealed Chapati & Dal Boxes',
    portions: 30,
    preparedAt: '2:00 PM',
    expiryWindow: '3 hrs left',
    distanceKm: '2.4 km',
    status: 'requested',
    imageSrc: IMAGE_BY_ID.page04.src,
  },
  {
    id: 'batch-3',
    donor: 'Annapoorna Catering',
    meal: 'Packed Millet Meals & Water',
    portions: 60,
    preparedAt: '12:45 PM',
    expiryWindow: '1.5 hrs left',
    distanceKm: '0.8 km',
    status: 'in_transit',
    imageSrc: IMAGE_BY_ID.page14.src,
  },
];

const EMERGENCY_SUPPLIES = [
  { id: 'sup-1', item: 'Drinking Water Cans (20L)', qty: '40 cans', zone: 'Chembarambakkam Ward 4', urgency: 'Critical' },
  { id: 'sup-2', item: 'Dry Ration & Biscuit Packs', qty: '120 kits', zone: 'Adyar River Bank Camp', urgency: 'High' },
  { id: 'sup-3', item: 'Clean Blankets & Rainwear', qty: '75 sets', zone: 'Velachery Relief Shelter', urgency: 'Moderate' },
];

export function InteractivePrototype() {
  const [activeTab, setActiveTab] = useState<PrototypeRole>('donor');
  const [batches, setBatches] = useState<FoodBatch[]>(INITIAL_BATCHES);
  const [selectedPinId, setSelectedPinId] = useState<string>('batch-1');
  const [volunteerPoints, setVolunteerPoints] = useState<number>(240);
  const [mealsDelivered, setMealsDelivered] = useState<number>(135);
  const [smsAlertsEnabled, setSmsAlertsEnabled] = useState<boolean>(true);
  const [floodModeActive, setFloodModeActive] = useState<boolean>(false);

  // Donor form state
  const [mealInput, setMealInput] = useState('');
  const [portionsInput, setPortionsInput] = useState('25');
  const [windowInput, setWindowInput] = useState('3 hrs left');
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setFeedbackMsg(msg);
    window.setTimeout(() => {
      setFeedbackMsg((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const handlePostBatch = (e: FormEvent) => {
    e.preventDefault();
    const cleanedMeal = mealInput.trim();
    const count = Number.parseInt(portionsInput, 10);
    if (!cleanedMeal || Number.isNaN(count) || count <= 0) {
      showToast('Enter a valid meal description and portion count.');
      return;
    }

    const newBatch: FoodBatch = {
      id: `batch-${Date.now()}`,
      donor: 'Verified Partner Kitchen',
      meal: cleanedMeal,
      portions: count,
      preparedAt: 'Just now',
      expiryWindow: windowInput,
      distanceKm: '0.6 km',
      status: 'available',
      imageSrc: IMAGE_BY_ID.page05.src,
    };

    setBatches((prev) => [newBatch, ...prev]);
    setSelectedPinId(newBatch.id);
    setMealInput('');
    showToast(`Posted ${count} portions to Live Food Map.`);
  };

  const handleRequestBatch = (id: string) => {
    setBatches((prev) =>
      prev.map((b) => (b.id === id && b.status === 'available' ? { ...b, status: 'requested' } : b)),
    );
    showToast('Shelter request sent. Nearest volunteers notified.');
  };

  const handleVolunteerAction = (id: string) => {
    const target = batches.find((b) => b.id === id);
    if (!target) return;

    if (target.status === 'requested' || target.status === 'available') {
      setBatches((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: 'in_transit' } : b)),
      );
      showToast('Pickup accepted. Route locked on Live Map.');
    } else if (target.status === 'in_transit') {
      setBatches((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: 'delivered' } : b)),
      );
      setVolunteerPoints((p) => p + 40);
      setMealsDelivered((m) => m + target.portions);
      showToast(`Delivered ${target.portions} meals! +40 reward points added.`);
    }
  };

  const selectedBatch = batches.find((b) => b.id === selectedPinId) ?? batches[0];

  return (
    <section id="live-app" className="border-y border-[#0E2419]/10 bg-[#133C29] text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#F2B35E]">
              Live FoodShare Mobile Experience
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Try the FoodShare app live.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80">
              Switch between Donor, Receiver, Volunteer, and Disaster Board views—post surplus
              meals, request portions from the live map, complete deliveries, and track rewards.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 shrink-0">
            <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
              <div className="font-mono text-xl font-semibold text-[#F2B35E] tabular-nums">
                {mealsDelivered}
              </div>
              <div className="text-xs text-white/75">Meals Delivered</div>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/5 px-4 py-3">
              <div className="font-mono text-xl font-semibold text-white tabular-nums">
                {volunteerPoints} pts
              </div>
              <div className="text-xs text-white/75">Volunteer Rewards</div>
            </div>
          </div>
        </div>

        {/* Interactive Mode Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="FoodShare Prototype Roles"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#0B2418] p-1 border border-white/10"
          >
            {(
              [
                { id: 'donor', label: 'Donor Dashboard' },
                { id: 'receiver', label: 'Receiver Map' },
                { id: 'volunteer', label: 'Volunteer Tasks' },
                { id: 'emergency', label: 'Disaster & Supply Board' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#E59A38] text-[#0E2419]'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {feedbackMsg && (
            <div
              role="status"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0B2418] border border-[#F2B35E]/40 px-3.5 py-2 text-xs font-medium text-[#F2B35E]"
            >
              <Check className="h-3.5 w-3.5 shrink-0" />
              <span>{feedbackMsg}</span>
            </div>
          )}
        </div>

        {/* Prototype Workspace Grid */}
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Interactive Mobile Viewport Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-[400px] overflow-hidden rounded-[28px] border-4 border-white/15 bg-[#F6F7F4] text-[#0E2419] shadow-2xl flex flex-col">
              {/* Mobile App Header */}
              <div className="flex items-center justify-between border-b border-[#0E2419]/10 bg-white px-5 py-3.5">
                <div>
                  <div className="text-sm font-bold text-[#133C29]">FoodShare</div>
                  <div className="text-[11px] text-[#466151]">
                    {activeTab === 'donor' && 'Donor Kitchen Portal'}
                    {activeTab === 'receiver' && 'Shelter Live Map'}
                    {activeTab === 'volunteer' && 'Delivery Partner Queue'}
                    {activeTab === 'emergency' && 'Emergency Supply Board'}
                  </div>
                </div>
                <span className="font-mono text-[11px] font-semibold text-[#133C29] tabular-nums">
                  Verified ID
                </span>
              </div>

              {/* Mobile Body */}
              <div className="flex-1 p-4 space-y-4 overflow-y-auto max-h-[500px]">
                {activeTab === 'donor' && (
                  <>
                    <form
                      onSubmit={handlePostBatch}
                      className="rounded-xl border border-[#0E2419]/10 bg-white p-4 space-y-3"
                    >
                      <div className="text-xs font-bold text-[#0E2419]">
                        Post Surplus Meal Batch
                      </div>
                      <div>
                        <label
                          htmlFor="meal-desc"
                          className="block text-[11px] font-medium text-[#466151]"
                        >
                          Food Type &amp; Description
                        </label>
                        <input
                          id="meal-desc"
                          type="text"
                          value={mealInput}
                          onChange={(e) => setMealInput(e.target.value)}
                          placeholder="e.g., Veg Biryani & Curd Rice"
                          className="mt-1 w-full rounded-lg border border-[#0E2419]/15 bg-[#F6F7F4] px-3 py-2 text-xs text-[#0E2419] placeholder:text-[#6B8174]"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div>
                          <label
                            htmlFor="portions-count"
                            className="block text-[11px] font-medium text-[#466151]"
                          >
                            Portions
                          </label>
                          <input
                            id="portions-count"
                            type="number"
                            min={1}
                            max={500}
                            value={portionsInput}
                            onChange={(e) => setPortionsInput(e.target.value)}
                            className="mt-1 w-full rounded-lg border border-[#0E2419]/15 bg-[#F6F7F4] px-3 py-2 font-mono text-xs text-[#0E2419]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="expiry-window"
                            className="block text-[11px] font-medium text-[#466151]"
                          >
                            Freshness Window
                          </label>
                          <select
                            id="expiry-window"
                            value={windowInput}
                            onChange={(e) => setWindowInput(e.target.value)}
                            className="mt-1 w-full rounded-lg border border-[#0E2419]/15 bg-[#F6F7F4] px-2.5 py-2 text-xs text-[#0E2419]"
                          >
                            <option value="2 hrs left">2 hrs safe</option>
                            <option value="3 hrs left">3 hrs safe</option>
                            <option value="4 hrs left">4 hrs safe</option>
                          </select>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full rounded-lg bg-[#133C29] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0D2B1D] transition-colors cursor-pointer"
                      >
                        Publish Batch with Freshness Proof
                      </button>
                    </form>

                    <div className="space-y-2.5">
                      <div className="text-xs font-semibold text-[#466151]">
                        Your Active Posts ({batches.length})
                      </div>
                      {batches.map((batch) => (
                        <div
                          key={batch.id}
                          className="rounded-xl border border-[#0E2419]/10 bg-white p-3 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="truncate text-xs font-bold text-[#0E2419]">
                              {batch.meal}
                            </div>
                            <div className="mt-0.5 font-mono text-[11px] text-[#466151] tabular-nums">
                              {batch.portions} meals · {batch.expiryWindow}
                            </div>
                          </div>
                          <span className="text-[11px] font-semibold text-[#133C29] capitalize whitespace-nowrap shrink-0">
                            {batch.status.replace('_', ' ')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </>
                )}

                {activeTab === 'receiver' && (
                  <>
                    {/* Spatial Map Mock Canvas with Interactive Pins */}
                    <div className="relative h-44 overflow-hidden rounded-xl border border-[#0E2419]/15 bg-[#DCE5DD]">
                      <svg
                        viewBox="0 0 360 180"
                        className="h-full w-full"
                        aria-hidden="true"
                      >
                        <path
                          d="M0 45 H360 M0 115 H360 M90 0 V180 M240 0 V180"
                          stroke="#C6D4C8"
                          strokeWidth="6"
                          fill="none"
                        />
                        <path
                          d="M20 160 Q140 90 340 30"
                          stroke="#B1C4B4"
                          strokeWidth="10"
                          fill="none"
                        />
                      </svg>

                      {batches.slice(0, 3).map((b, idx) => {
                        const positions = [
                          { top: '24%', left: '22%' },
                          { top: '52%', left: '60%' },
                          { top: '65%', left: '30%' },
                        ];
                        const pos = positions[idx % positions.length];
                        const isSelected = selectedPinId === b.id;
                        return (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => setSelectedPinId(b.id)}
                            style={{ top: pos.top, left: pos.left }}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold shadow-sm transition-transform cursor-pointer ${
                              isSelected
                                ? 'bg-[#133C29] text-white scale-105'
                                : 'bg-white text-[#0E2419] border border-[#0E2419]/15'
                            }`}
                          >
                            <MapPin className="h-3 w-3 text-[#E59A38]" />
                            <span className="font-mono tabular-nums">{b.portions}</span>
                          </button>
                        );
                      })}
                    </div>

                    {selectedBatch && (
                      <div className="rounded-xl border border-[#0E2419]/10 bg-white p-3.5 space-y-3">
                        <div className="flex items-start gap-3">
                          <img
                            src={selectedBatch.imageSrc}
                            alt={selectedBatch.meal}
                            referrerPolicy="no-referrer"
                            className="h-14 w-16 rounded-lg object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-[11px] font-medium text-[#466151]">
                              {selectedBatch.donor} · {selectedBatch.distanceKm}
                            </div>
                            <div className="text-xs font-bold text-[#0E2419] leading-snug">
                              {selectedBatch.meal}
                            </div>
                            <div className="mt-1 font-mono text-[11px] text-[#C67C1E] tabular-nums">
                              {selectedBatch.portions} portions · {selectedBatch.expiryWindow}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          disabled={selectedBatch.status !== 'available'}
                          onClick={() => handleRequestBatch(selectedBatch.id)}
                          className={`w-full rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                            selectedBatch.status === 'available'
                              ? 'bg-[#133C29] text-white hover:bg-[#0D2B1D]'
                              : 'bg-[#E9ECE7] text-[#466151] cursor-default'
                          }`}
                        >
                          {selectedBatch.status === 'available'
                            ? `Request ${selectedBatch.portions} Meals`
                            : `Status: ${selectedBatch.status.replace('_', ' ')}`}
                        </button>
                      </div>
                    )}

                    <div className="flex items-center justify-between rounded-xl border border-[#0E2419]/10 bg-white px-3.5 py-2.5">
                      <span className="text-xs font-medium text-[#0E2419]">
                        Low-Data SMS Alerts
                      </span>
                      <button
                        type="button"
                        onClick={() => setSmsAlertsEnabled((s) => !s)}
                        className={`rounded-md px-2.5 py-1 text-[11px] font-semibold cursor-pointer ${
                          smsAlertsEnabled
                            ? 'bg-[#133C29] text-white'
                            : 'bg-[#E9ECE7] text-[#466151]'
                        }`}
                      >
                        {smsAlertsEnabled ? 'Enabled' : 'Off'}
                      </button>
                    </div>
                  </>
                )}

                {activeTab === 'volunteer' && (
                  <div className="space-y-3">
                    <div className="rounded-xl border border-[#0E2419]/10 bg-white p-3.5 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-[#0E2419]">Partner Incentives</div>
                        <div className="text-[11px] text-[#466151]">
                          +40 pts + travel allowance per delivery
                        </div>
                      </div>
                      <span className="font-mono text-sm font-bold text-[#133C29] tabular-nums">
                        {volunteerPoints} pts
                      </span>
                    </div>

                    {batches.map((b) => (
                      <div
                        key={b.id}
                        className="rounded-xl border border-[#0E2419]/10 bg-white p-3.5 space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-xs font-bold text-[#0E2419]">{b.donor}</div>
                            <div className="text-[11px] text-[#466151]">
                              {b.meal} · {b.portions} portions
                            </div>
                          </div>
                          <span className="font-mono text-[11px] text-[#C67C1E] tabular-nums shrink-0">
                            {b.distanceKm}
                          </span>
                        </div>

                        <button
                          type="button"
                          disabled={b.status === 'delivered'}
                          onClick={() => handleVolunteerAction(b.id)}
                          className={`w-full inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                            b.status === 'delivered'
                              ? 'bg-[#E9ECE7] text-[#466151] cursor-default'
                              : b.status === 'in_transit'
                              ? 'bg-[#E59A38] text-[#0E2419] hover:bg-[#D48A28]'
                              : 'bg-[#133C29] text-white hover:bg-[#0D2B1D]'
                          }`}
                        >
                          <Navigation className="h-3.5 w-3.5" />
                          <span>
                            {b.status === 'delivered'
                              ? 'Delivery Verified'
                              : b.status === 'in_transit'
                              ? 'Confirm Drop-Off (+40 pts)'
                              : 'Accept Pickup Route'}
                          </span>
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'emergency' && (
                  <div className="space-y-3">
                    <div className="rounded-xl border border-[#C67C1E]/30 bg-[#FFF7EB] p-3.5 flex items-center justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <AlertTriangle className="h-4 w-4 text-[#C67C1E] mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs font-bold text-[#0E2419]">
                            Flood Alert Broadcast
                          </div>
                          <div className="text-[11px] text-[#466151]">
                            Prioritize drinking water, clothes, and kits.
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setFloodModeActive((f) => !f);
                          showToast(
                            !floodModeActive
                              ? 'Emergency priority routing activated.'
                              : 'Returned to standard daily rescue mode.',
                          );
                        }}
                        className={`rounded-md px-2.5 py-1 text-[11px] font-semibold shrink-0 cursor-pointer ${
                          floodModeActive
                            ? 'bg-[#C67C1E] text-white'
                            : 'bg-white border border-[#0E2419]/15 text-[#0E2419]'
                        }`}
                      >
                        {floodModeActive ? 'Active' : 'Activate'}
                      </button>
                    </div>

                    {EMERGENCY_SUPPLIES.map((s) => (
                      <div
                        key={s.id}
                        className="rounded-xl border border-[#0E2419]/10 bg-white p-3.5 flex items-center justify-between gap-3"
                      >
                        <div>
                          <div className="text-xs font-bold text-[#0E2419]">{s.item}</div>
                          <div className="mt-0.5 text-[11px] text-[#466151]">
                            {s.zone} · <span className="font-mono">{s.qty}</span>
                          </div>
                        </div>
                        <span className="text-[11px] font-semibold text-[#C67C1E] shrink-0">
                          {s.urgency}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: FoodShare Platform Highlights */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="rounded-2xl border border-white/15 bg-[#0E2E1F] p-6 sm:p-8 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#F2B35E]">
                  Speed, Hygiene &amp; Community Support
                </p>
                <h3 className="mt-2 text-2xl font-bold text-white">
                  How FoodShare keeps every meal safe and fast
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  Every posting requires freshness timestamps and photo verification, while nearest
                  volunteer matching and low-data SMS alerts ensure meals reach shelters while still
                  fresh—even during flood emergencies.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <ShieldCheck className="h-4 w-4 text-[#F2B35E]" />
                    <span>Freshness Enforcement</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                    Donors set preparation time and safe expiry windows before any batch goes live
                    on the district map.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Package className="h-4 w-4 text-[#F2B35E]" />
                    <span>Real-Time Role Sync</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/75">
                    Posting a meal in Donor mode immediately spawns a live pin for shelters and a
                    pickup task for nearby volunteers.
                  </p>
                </div>
              </div>

              <div className="border-t border-white/15 pt-5">
                <div className="text-xs font-semibold text-[#F2B35E]">
                  Built for Every Neighborhood
                </div>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3 text-xs text-white/85">
                  <div>
                    <div className="font-semibold text-white">Android &amp; iOS</div>
                    <p className="mt-0.5 text-white/70">
                      Simple mobile app designed for busy kitchens, shelters, and riders.
                    </p>
                  </div>
                  <div>
                    <div className="font-semibold text-white">Weather &amp; Flood Alerts</div>
                    <p className="mt-0.5 text-white/70">
                      Instant community broadcasts for drinking water, clothes, and rations.
                    </p>
                  </div>
                  <div>
                    <div className="font-semibold text-white">Low-Data SMS Support</div>
                    <p className="mt-0.5 text-white/70">
                      Shelters receive reliable dispatch updates even with weak mobile data.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                <div className="font-mono text-xs text-[#F2B35E]">Incentives</div>
                <div className="mt-1 text-sm font-semibold text-white">NGO &amp; CSR Funded</div>
                <p className="mt-1 text-xs text-white/75">
                  Per-delivery payouts keep volunteer supply reliable.
                </p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                <div className="font-mono text-xs text-[#F2B35E]">Rewards</div>
                <div className="mt-1 text-sm font-semibold text-white">Points &amp; Travel</div>
                <p className="mt-1 text-xs text-white/75">
                  Redeemable at partner shops plus travel allowance.
                </p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/5 p-4">
                <div className="font-mono text-xs text-[#F2B35E]">Growth</div>
                <div className="mt-1 text-sm font-semibold text-white">Coordinator Paths</div>
                <p className="mt-1 text-xs text-white/75">
                  Certificates and badges leading to local coordinator roles.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
