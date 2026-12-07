import { useState } from 'react';
import { CaseDetailModal } from './components/CaseDetailModal';
import { CaseShowcaseSection } from './components/CaseShowcaseSection';
import { CloudAiEventTeardownSection } from './components/CloudAiEventTeardownSection';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { JdAlignmentSection } from './components/JdAlignmentSection';
import { MethodologyAndAiSection } from './components/MethodologyAndAiSection';
import { TopNav } from './components/TopNav';
import { VisualCraftSection } from './components/VisualCraftSection';
import { CaseStudy, FLAGSHIP_CASES } from './data/portfolioData';

export default function App() {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  const handleInspectCaseById = (caseId: string) => {
    const found = FLAGSHIP_CASES.find((item) => item.id === caseId);
    if (found) {
      setSelectedCase(found);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#12151C]">
      <TopNav />
      <main>
        <HeroSection />
        <JdAlignmentSection onInspectCase={handleInspectCaseById} />
        <CaseShowcaseSection onSelectCase={setSelectedCase} />
        <VisualCraftSection />
        <MethodologyAndAiSection />
        <CloudAiEventTeardownSection />
        <ExperienceSection />
      </main>
      <ContactFooter />
      <CaseDetailModal
        caseStudy={selectedCase}
        onClose={() => setSelectedCase(null)}
      />
    </div>
  );
}
