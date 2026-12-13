import { useState } from 'react';
import { CaseDetailModal } from './components/CaseDetailModal';
import { CaseShowcaseSection } from './components/CaseShowcaseSection';
import { CloudAiEventTeardownSection } from './components/CloudAiEventTeardownSection';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { HeroSection } from './components/HeroSection';
import { JdAlignmentSection } from './components/JdAlignmentSection';
import { MethodologyAndAiSection } from './components/MethodologyAndAiSection';
import { NarrativeTranslationSection } from './components/NarrativeTranslationSection';
import { TopNav } from './components/TopNav';
import { VisualCraftSection } from './components/VisualCraftSection';
import { CaseStudy } from './data/portfolioData';
import { getPortfolioContent } from './data/portfolioDataEn';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';

function PortfolioShell() {
  const { lang } = useLanguage();
  const { flagshipCases } = getPortfolioContent(lang);
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);

  const selectedCase: CaseStudy | null = selectedCaseId
    ? flagshipCases.find((item) => item.id === selectedCaseId) ?? null
    : null;

  const handleInspectCaseById = (caseId: string) => {
    const found = flagshipCases.find((item) => item.id === caseId);
    if (found) {
      setSelectedCaseId(found.id);
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#12151C]">
      <TopNav />
      <main>
        <HeroSection />
        <JdAlignmentSection onInspectCase={handleInspectCaseById} />
        <CaseShowcaseSection
          onSelectCase={(item) => setSelectedCaseId(item.id)}
        />
        <VisualCraftSection />
        <NarrativeTranslationSection />
        <MethodologyAndAiSection />
        <CloudAiEventTeardownSection />
        <ExperienceSection />
      </main>
      <ContactFooter />
      <CaseDetailModal
        caseStudy={selectedCase}
        onClose={() => setSelectedCaseId(null)}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <PortfolioShell />
    </LanguageProvider>
  );
}
