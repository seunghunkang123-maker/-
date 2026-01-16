import React, { useState } from 'react';
import BookLayout from './components/BookLayout';
import { Tab } from './types';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.INTRO);

  return (
    <div className="min-h-screen bg-[#1a0f0a] text-parchment-100 flex items-center justify-center p-4 md:p-8 bg-[url('https://www.transparenttextures.com/patterns/dark-wood.png')]">
      <div className="w-full max-w-6xl">
        <header className="mb-6 text-center md:text-left md:ml-4">
           {/* Mobile Header mostly, desktop handled in BookLayout sidebar */}
        </header>
        
        <BookLayout activeTab={activeTab} onTabChange={setActiveTab} />
        
        <footer className="mt-8 text-center text-parchment-500 text-sm font-serif">
          <p>© 2024 Pathfinder 2e Grimoire. Not affiliated with Paizo Inc.</p>
          <p className="opacity-60 text-xs mt-1">
            Pathfinder is a registered trademark of Paizo Inc. Pathfinder Second Edition and the Pathfinder Second Edition Compatibility Logo are trademarks of Paizo Inc.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;