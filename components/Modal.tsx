import React, { useEffect } from 'react';
import { SectionContent } from '../types';
import { ContentBlock } from './ContentBlock';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  content?: SectionContent[];
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, content }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-ink-900/80 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal Content - Spellbook Page Style */}
      <div className="relative w-full max-w-2xl max-h-[85vh] bg-parchment-100 rounded-lg shadow-2xl flex flex-col border-4 border-ink-800 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/aged-paper.png')] opacity-50 pointer-events-none z-0"></div>
        
        {/* Header */}
        <div className="relative z-10 p-6 border-b border-parchment-400 flex items-center justify-between bg-parchment-200">
          <h2 className="text-2xl font-serif font-bold text-ink-900">{title}</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-parchment-400 rounded-full transition-colors text-ink-800"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="relative z-10 flex-1 overflow-y-auto p-6 custom-scrollbar">
          {content ? (
            <div className="space-y-6 font-serif text-ink-900">
              {content.map((block, idx) => (
                <ContentBlock key={idx} block={block} />
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-ink-600 italic">
              추가 정보가 기록되지 않았습니다.
            </div>
          )}
          
          <div className="mt-8 text-center text-parchment-500 text-xl">❦</div>
        </div>
      </div>
    </div>
  );
};

export default Modal;