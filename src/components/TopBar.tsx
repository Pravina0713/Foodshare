import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface TopBarProps {
  onOpenJoin: () => void;
}

const NAV_LINKS = [
  { href: '#overview', label: 'The Idea' },
  { href: '#district-map', label: 'District Map' },
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#live-app', label: 'Live App' },
  { href: '#gallery', label: 'Field Impact' },
];

export function TopBar({ onOpenJoin }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A2216]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
        >
          FoodShare
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-white/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white hover:underline underline-offset-4 decoration-[#E8983C] decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenJoin}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#E8983C] px-4 py-2 text-xs font-bold text-[#0A2216] hover:bg-[#F2AA54] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Join FoodShare
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-white md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0A2216] px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3 text-sm font-medium text-white/85">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 hover:text-white whitespace-nowrap shrink-0"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenJoin();
              }}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-lg bg-[#E8983C] px-4 py-2 text-sm font-bold text-[#0A2216]"
            >
              Join FoodShare
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
