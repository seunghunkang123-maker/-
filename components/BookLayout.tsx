import React, { useState, useEffect } from 'react';
import { Tab, Feature } from '../types';
import { DATA } from '../constants';
import { ContentBlock } from './ContentBlock';
import Modal from './Modal';

interface BookLayoutProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const BookLayout: React.FC<BookLayoutProps> = ({ activeTab, onTabChange }) => {
  const currentSection = DATA[activeTab];
  const [isFlipping, setIsFlipping] = useState(false);
  const [selectedFeature, setSelectedFeature] = useState<Feature | null>(null);

  // Trigger simple animation effect on tab change
  useEffect(() => {
    setIsFlipping(true);
    const timer = setTimeout(() => setIsFlipping(false), 300);
    return () => clearTimeout(timer);
  }, [activeTab]);

  return (
    <div className="relative w-full max-w-6xl mx-auto min-h-[85vh] perspective-1000">
      {/* Book Cover/Background Effect */}
      <div className="absolute inset-0 bg-ink-900 rounded-lg shadow-2xl transform scale-[1.02] translate-y-2 z-0"></div>
      
      {/* The Book Pages Container */}
      <div className="relative z-10 flex flex-col md:flex-row w-full h-full min-h-[80vh] bg-parchment-200 rounded-lg overflow-hidden shadow-inner border-l-8 border-ink-800">
        
        {/* Left Sidebar / Navigation (Styled as Bookmarks or Index) */}
        <nav className="w-full md:w-64 bg-parchment-800/10 border-r border-parchment-400 flex flex-col relative h-[30vh] md:h-auto">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/leather.png')] opacity-10 pointer-events-none z-0"></div>
          
          <div className="p-6 pb-2 relative z-10">
            <div className="text-center mb-4 border-b-2 border-ink-900 pb-4">
              <h1 className="font-serif font-bold text-2xl text-ink-900 tracking-wider">Pathfinder</h1>
              <span className="text-sm font-serif text-ink-800 italic">2nd Edition Grimoire</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2 custom-scrollbar relative z-10">
            {Object.values(DATA).map((section) => (
              <button
                key={section.id}
                onClick={() => onTabChange(section.id as Tab)}
                className={`
                  w-full group flex items-center gap-3 px-3 py-2 rounded-sm transition-all duration-200 font-serif text-lg text-left
                  ${activeTab === section.id 
                    ? 'bg-ink-900 text-parchment-100 shadow-md translate-x-1' 
                    : 'text-ink-900 hover:bg-parchment-400/30 hover:pl-4'}
                `}
              >
                <span className={`shrink-0 ${activeTab === section.id ? 'text-parchment-300' : 'text-ink-800'}`}>
                  {section.icon}
                </span>
                <span className="truncate">{section.title}</span>
              </button>
            ))}
          </div>

          <div className="p-6 text-center opacity-60 relative z-10 mt-auto">
             <div className="w-12 h-12 mx-auto border-2 border-ink-900 rounded-full flex items-center justify-center mb-2">
               <span className="font-serif font-bold text-xl">d20</span>
             </div>
          </div>
        </nav>

        {/* Right Content Area (The Page) */}
        <main className="flex-1 relative bg-parchment-50 overflow-hidden h-[60vh] md:h-auto">
           {/* Paper Texture Overlay */}
           <div className="absolute inset-0 bg-paper-texture opacity-40 pointer-events-none z-20"></div>
           
           {/* Decorative Corners */}
           <div className="absolute top-0 right-0 w-16 h-16 border-t-4 border-r-4 border-parchment-400 rounded-tr-xl z-20 pointer-events-none"></div>
           <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-parchment-400 rounded-br-xl z-20 pointer-events-none"></div>

           {/* Content Scroll Area */}
           <div className={`
             h-full overflow-y-auto p-8 md:p-12 custom-scrollbar transition-opacity duration-300
             ${isFlipping ? 'opacity-0' : 'opacity-100'}
           `}>
             <article className="max-w-3xl mx-auto relative z-30 pb-16">
                {/* Header Decoration */}
                <div className="flex items-center justify-center mb-8">
                  <div className="h-px bg-gradient-to-r from-transparent via-ink-900 to-transparent w-full opacity-50"></div>
                  <div className="mx-4 text-ink-900 font-serif text-3xl font-bold whitespace-nowrap">{currentSection.title}</div>
                  <div className="h-px bg-gradient-to-r from-transparent via-ink-900 to-transparent w-full opacity-50"></div>
                </div>

                {/* Render Content Blocks */}
                <div className="space-y-8 font-serif text-ink-900 leading-relaxed">
                  {currentSection.content.map((block, idx) => (
                    <ContentBlock 
                      key={idx} 
                      block={block} 
                      onFeatureClick={setSelectedFeature} 
                    />
                  ))}
                </div>
                
                {/* Footer Decoration */}
                <div className="mt-16 text-center">
                  <span className="text-2xl text-parchment-600">❦</span>
                </div>
             </article>
           </div>
        </main>
      </div>

      {/* Feature Detail Modal */}
      <Modal 
        isOpen={!!selectedFeature}
        onClose={() => setSelectedFeature(null)}
        title={selectedFeature?.name || ''}
        content={selectedFeature?.detailedContent}
      />
    </div>
  );
};

export default BookLayout;