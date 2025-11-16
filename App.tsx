import React, { useState } from 'react';
import Pet from './components/Pet';
import CustomizationPanel from './components/CustomizationPanel';
import type { PetCustomization } from './components/pet-sprites';

const App: React.FC = () => {
  const [customization, setCustomization] = useState<PetCustomization>({
    hair: 'short',
    ears: 'round',
    tail: 'short',
  });
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-gray-100 font-sans select-none">
      <div className="absolute top-4 left-4 text-gray-800 p-4 bg-white/50 rounded-lg shadow-sm backdrop-blur-sm z-20">
        <h1 className="text-2xl font-bold">Desktop Pet</h1>
        <p className="text-sm text-gray-600">A little dot friend for your screen.</p>
      </div>

      <button
        onClick={() => setIsPanelOpen(!isPanelOpen)}
        className="absolute top-4 right-4 p-3 bg-white/50 rounded-full shadow-sm backdrop-blur-sm z-20 hover:bg-white/80 transition-colors"
        aria-label="Open customization panel"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>

      {isPanelOpen && (
        <CustomizationPanel
          customization={customization}
          setCustomization={setCustomization}
          onClose={() => setIsPanelOpen(false)}
        />
      )}
      
      <Pet customization={customization} />
    </div>
  );
};

export default App;
