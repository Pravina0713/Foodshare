import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { DISTRICTS_DATA } from '../data/foodshareData';

interface JoinFoodShareSectionProps {
  joinOpen: boolean;
  onCloseJoin: () => void;
  onOpenJoin: () => void;
}

export function JoinFoodShareSection({
  joinOpen,
  onCloseJoin,
  onOpenJoin,
}: JoinFoodShareSectionProps) {
  const [role, setRole] = useState<'Donor' | 'Receiver' | 'Volunteer'>('Donor');
  const [district, setDistrict] = useState<string>('Chennai');
  const [orgName, setOrgName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseJoin();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onCloseJoin]);

  return (
    <>
      <section className="mx-auto max-w-[1200px] px-6 py-16 lg:py-20">
        <div className="rounded-2xl bg-gradient-to-br from-[#0B2618] via-[#133C29] to-[#194E35] p-8 sm:p-12 text-white">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold text-[#E8983C]">
                Smarter, Safer, Sustainable Communities
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                FoodShare turns surplus meals into daily hope across every district.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                Less waste, less hunger, local volunteer livelihoods, and faster emergency aid
                when floods or disasters strike. Join as a Donor, Shelter, or Delivery Volunteer.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
              <button
                type="button"
                onClick={onOpenJoin}
                className="inline-flex items-center justify-center rounded-lg bg-[#E8983C] px-6 py-3.5 text-sm font-bold text-[#0A2216] hover:bg-[#F2AA54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Join FoodShare Network
              </button>
            </div>
          </div>
        </div>
      </section>

      {joinOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091710]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Join FoodShare Network"
          onClick={onCloseJoin}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[#0E2419]/15 bg-white p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#C67C1E]">Community Onboarding</p>
                <h3 className="mt-1 text-xl font-bold text-[#0E2419]">Join FoodShare</h3>
              </div>
              <button
                type="button"
                onClick={onCloseJoin}
                aria-label="Close registration modal"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-[#466151] hover:bg-[#F7F8F5] hover:text-[#0E2419]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-[#0F3322]/20 bg-[#F7F8F5] p-5 text-center">
                <p className="text-sm font-bold text-[#0F3322]">
                  Welcome to FoodShare ({role})
                </p>
                <p className="mt-1 text-xs text-[#466151]">
                  Your {role.toLowerCase()} onboarding request for {district} District has been
                  recorded.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setOrgName('');
                    setContactPhone('');
                    onCloseJoin();
                  }}
                  className="mt-4 rounded-lg bg-[#0F3322] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="mt-5 space-y-4"
              >
                <div>
                  <span className="block text-xs font-medium text-[#334A3D]">Select Role</span>
                  <div className="mt-1.5 grid grid-cols-3 gap-2">
                    {(['Donor', 'Receiver', 'Volunteer'] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRole(r)}
                        className={`rounded-lg border py-2 text-xs font-semibold transition-colors cursor-pointer ${
                          role === r
                            ? 'border-[#0F3322] bg-[#0F3322] text-white'
                            : 'border-[#0E2419]/15 bg-[#F7F8F5] text-[#0E2419]'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="join-district" className="block text-xs font-medium text-[#334A3D]">
                    District Location
                  </label>
                  <select
                    id="join-district"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#0E2419]/15 bg-[#F7F8F5] px-3 py-2 text-sm text-[#0E2419]"
                  >
                    {DISTRICTS_DATA.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name} ({d.region})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="join-org" className="block text-xs font-medium text-[#334A3D]">
                    {role === 'Donor'
                      ? 'Hotel, College, or Restaurant Name'
                      : role === 'Receiver'
                      ? 'Orphanage or Shelter Name'
                      : 'Volunteer Name'}
                  </label>
                  <input
                    id="join-org"
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="Enter name..."
                    className="mt-1 w-full rounded-lg border border-[#0E2419]/15 bg-[#F7F8F5] px-3 py-2 text-sm text-[#0E2419]"
                  />
                </div>

                <div>
                  <label htmlFor="join-phone" className="block text-xs font-medium text-[#334A3D]">
                    Mobile Number (for Push &amp; SMS Alerts)
                  </label>
                  <input
                    id="join-phone"
                    type="tel"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1 w-full rounded-lg border border-[#0E2419]/15 bg-[#F7F8F5] px-3 py-2 text-sm text-[#0E2419]"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={onCloseJoin}
                    className="rounded-lg border border-[#0E2419]/15 px-4 py-2 text-xs font-semibold text-[#334A3D] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#0F3322] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0A2216] transition-colors cursor-pointer"
                  >
                    Register as {role}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
