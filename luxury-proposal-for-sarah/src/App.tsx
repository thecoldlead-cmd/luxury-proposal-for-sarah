import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { LuxuryBackgroundCanvas } from './components/background/LuxuryBackgroundCanvas';
import { CustomCursor } from './components/common/CustomCursor';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { WelcomeScreen } from './components/screens/WelcomeScreen';
import { MainProposalScreen } from './components/screens/MainProposalScreen';
import { WeddingPlanningScreen } from './components/screens/WeddingPlanningScreen';
import { ConfirmationScreen } from './components/screens/ConfirmationScreen';
import { CelebrationScreen } from './components/screens/CelebrationScreen';
import { LoveVowGeneratorModal } from './components/ai/LoveVowGeneratorModal';
import { ProposalStage, ThemeMode, WeddingPlanningData } from './types';

const LOCAL_STORAGE_KEY = 'sn_luxury_proposal_state_v1';

export default function App() {
  const [stage, setStage] = useState<ProposalStage>('welcome');
  const [themeMode, setThemeMode] = useState<ThemeMode>('dark');
  const [proposalId, setProposalId] = useState<string>('SN-2026-FOREVER');
  const [isAIVowOpen, setIsAIVowOpen] = useState(false);

  const [planningData, setPlanningData] = useState<WeddingPlanningData>({
    weddingDate: '2026-11-20',
    weddingTime: '17:00',
    weddingLocation: 'A romantic beach resort at sunset 🌅',
    personalMessage: 'I choose you today and every day for the rest of my life ❤️',
    selectedFeeling: '❤️ Ready Forever',
  });

  // Load state from LocalStorage on initial load
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.proposalId) setProposalId(parsed.proposalId);
        if (parsed.planningData) setPlanningData(parsed.planningData);
        if (parsed.stage) setStage(parsed.stage);
      } else {
        const newId = `SN-${Math.floor(100000 + Math.random() * 900000)}`;
        setProposalId(newId);
      }
    } catch {
      // LocalStorage fallback
    }
  }, []);

  // Save state to LocalStorage on updates
  const saveCurrentState = (updatedStage: ProposalStage, updatedPlanning?: WeddingPlanningData) => {
    try {
      const stateToSave = {
        proposalId,
        stage: updatedStage,
        planningData: updatedPlanning || planningData,
        updatedAt: new Date().toISOString(),
      };
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(stateToSave));
    } catch {
      // Fallback
    }
  };

  const handleToggleTheme = () => {
    setThemeMode((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenHeartFromWelcome = () => {
    setStage('main');
    saveCurrentState('main');
  };

  const handleAcceptProposal = () => {
    setStage('planning');
    saveCurrentState('planning');
  };

  const handleSubmitPlanning = (data: WeddingPlanningData) => {
    setPlanningData(data);
    setStage('confirmation');
    saveCurrentState('confirmation', data);
  };

  const handleFinalSeal = () => {
    setStage('celebration');
    saveCurrentState('celebration');
  };

  const handleResetExperience = () => {
    setStage('welcome');
    saveCurrentState('welcome');
  };

  return (
    <div
      className={`min-h-screen relative flex flex-col font-sans transition-colors duration-500 ${
        themeMode === 'dark'
          ? 'bg-[#09050d] text-[#fdf8f5]'
          : 'bg-[#fff5f7] text-[#2d1b24]'
      }`}
    >
      {/* Animated Luxury Background (Particles, Rose Petals, Fireflies, Light Rays) */}
      <LuxuryBackgroundCanvas
        themeMode={themeMode}
        intensity={stage === 'celebration' ? 'celebration' : 'normal'}
      />

      {/* Custom Trailing Ring Cursor */}
      <CustomCursor />

      {/* Floating Navbar */}
      <Navbar
        themeMode={themeMode}
        onToggleTheme={handleToggleTheme}
        currentStage={stage}
        onSelectStage={(newStage) => {
          setStage(newStage);
          saveCurrentState(newStage);
        }}
        onOpenAIVowGenerator={() => setIsAIVowOpen(true)}
      />

      {/* Stage Views with Smooth Transitions */}
      <main className="flex-1 w-full relative z-10 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {stage === 'welcome' && (
            <WelcomeScreen key="welcome" onOpenHeart={handleOpenHeartFromWelcome} />
          )}

          {stage === 'main' && (
            <MainProposalScreen
              key="main"
              themeMode={themeMode}
              onAcceptProposal={handleAcceptProposal}
            />
          )}

          {stage === 'planning' && (
            <WeddingPlanningScreen
              key="planning"
              themeMode={themeMode}
              initialData={planningData}
              onSubmitPlanning={handleSubmitPlanning}
            />
          )}

          {stage === 'confirmation' && (
            <ConfirmationScreen
              key="confirmation"
              themeMode={themeMode}
              planningData={planningData}
              onFinalSeal={handleFinalSeal}
              onEditPlanning={() => setStage('planning')}
            />
          )}

          {stage === 'celebration' && (
            <CelebrationScreen
              key="celebration"
              themeMode={themeMode}
              proposalId={proposalId}
              planningData={planningData}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer
        themeMode={themeMode}
        proposalId={proposalId}
        onResetExperience={handleResetExperience}
      />

      {/* AI Love Vow Generator Modal */}
      <LoveVowGeneratorModal
        isOpen={isAIVowOpen}
        onClose={() => setIsAIVowOpen(false)}
        onApplyVow={(vow) => {
          setPlanningData((prev) => ({ ...prev, personalMessage: vow }));
        }}
      />
    </div>
  );
}
