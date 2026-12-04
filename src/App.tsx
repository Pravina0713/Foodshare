import { useState } from 'react';
import { PDF_IMAGES, type PdfImageAsset } from './data/foodshareData';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { DistrictMapExplorer } from './components/DistrictMapExplorer';
import { CaseStudyChapters } from './components/CaseStudyChapters';
import { InteractivePrototype } from './components/InteractivePrototype';
import { OriginalMediaGallery } from './components/OriginalMediaGallery';
import { JoinFoodShareSection } from './components/JoinFoodShareSection';
import { LightboxModal } from './components/LightboxModal';

export default function App() {
  const [lightboxImage, setLightboxImage] = useState<PdfImageAsset | null>(null);
  const [joinOpen, setJoinOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen bg-[#F7F8F5] text-[#0E2419]">
      <TopBar onOpenJoin={() => setJoinOpen(true)} />

      <main>
        <HeroSection onInspectImage={setLightboxImage} />
        <DistrictMapExplorer onInspectImage={setLightboxImage} />
        <CaseStudyChapters onInspectImage={setLightboxImage} />
        <InteractivePrototype />
        <OriginalMediaGallery onInspectImage={setLightboxImage} />
        <JoinFoodShareSection
          joinOpen={joinOpen}
          onCloseJoin={() => setJoinOpen(false)}
          onOpenJoin={() => setJoinOpen(true)}
        />
      </main>

      <footer className="border-t border-white/10 bg-[#0A2216] text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-bold text-white">
              FoodShare · Turning Food Waste Into Hope
            </p>
            <p className="mt-1 text-xs text-white/70">
              All-district surplus food rescue, volunteer dispatch &amp; disaster relief platform
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-white/75">
            <a href="#overview" className="hover:text-white">
              The Idea
            </a>
            <a href="#district-map" className="hover:text-white">
              District Map
            </a>
            <a href="#how-it-works" className="hover:text-white">
              How It Works
            </a>
            <a href="#live-app" className="hover:text-white">
              Live App
            </a>
            <a href="#gallery" className="hover:text-white">
              Field Impact
            </a>
          </div>
        </div>
      </footer>

      <LightboxModal
        activeImage={lightboxImage}
        images={PDF_IMAGES}
        onClose={() => setLightboxImage(null)}
        onSelect={setLightboxImage}
      />
    </div>
  );
}
