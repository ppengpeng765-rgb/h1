import React, { useState, useRef, useEffect } from 'react';
import { Annotation } from '../types';
import { lookupWordDefinition } from '../services/geminiService';
import { Volume2, Loader2, Bookmark, X, Trash2, Pin } from 'lucide-react';

interface InteractiveTextProps {
  text: string;
  isEditable?: boolean;
  isReadOnly?: boolean; // For guest mode
  onEditChange?: (newText: string) => void;
  placeholder?: string;
  savedAnnotations?: Record<string, Annotation>;
  onUpdateAnnotations?: (newAnnotations: Record<string, Annotation>) => void;
}

const InteractiveText: React.FC<InteractiveTextProps> = ({ 
  text, 
  isEditable, 
  isReadOnly = false,
  onEditChange, 
  placeholder,
  savedAnnotations = {},
  onUpdateAnnotations
}) => {
  const [loadingWord, setLoadingWord] = useState<string | null>(null);
  const [popover, setPopover] = useState<{ word: string, x: number, y: number, data?: Annotation, isPinned: boolean } | null>(null);
  
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Don't close if clicking inside the popover/sheet
      const target = event.target as HTMLElement;
      if (target.closest('.definition-popover')) return;

      if (containerRef.current && !containerRef.current.contains(target)) {
        setPopover(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (isEditable) {
    return (
      <textarea
        className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white font-mono text-sm leading-relaxed shadow-inner text-gray-800 transition-all duration-200"
        value={text}
        onChange={(e) => onEditChange?.(e.target.value)}
        placeholder={placeholder}
        rows={Math.max(4, text.split('\n').length)}
        style={{ minHeight: '120px' }}
      />
    );
  }

  const handleWordClick = async (word: string, event: React.MouseEvent, isAlreadyPinned: boolean) => {
    event.stopPropagation();
    const cleanWord = word.replace(/^[^\w]+|[^\w]+$/g, '');
    if (!cleanWord || cleanWord.length < 2) return;

    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const parentRect = containerRef.current?.getBoundingClientRect() || { top: 0, left: 0 };
    
    // Calculate position relative to container for Desktop Popover
    const x = rect.left - parentRect.left + (rect.width / 2);
    const y = rect.top - parentRect.top;

    const existingData = savedAnnotations[cleanWord];

    setPopover({
      word: cleanWord,
      x,
      y,
      data: existingData,
      isPinned: isAlreadyPinned
    });

    if (!existingData) {
      setLoadingWord(cleanWord);
      const result = await lookupWordDefinition(cleanWord, text);
      setLoadingWord(null);
      
      if (result) {
        setPopover(prev => prev && prev.word === cleanWord ? { ...prev, data: result } : prev);
      }
    }
  };

  const handleTogglePin = () => {
    if (!popover || !popover.data || !onUpdateAnnotations) return;

    const newAnnotations = { ...savedAnnotations };
    
    if (popover.isPinned) {
      delete newAnnotations[popover.word];
    } else {
      newAnnotations[popover.word] = popover.data;
    }

    onUpdateAnnotations(newAnnotations);
    setPopover(null);
  };

  const playAudio = (text: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  };

  const tokens = text.split(/(\s+|[.,;?!(){}[\]"':])/g).filter(Boolean);

  return (
    <div className="relative leading-[2.8rem] text-gray-800 break-words" ref={containerRef}>
      {tokens.map((token, index) => {
        const cleanWord = token.replace(/^[^\w]+|[^\w]+$/g, '');
        const isWord = /^[a-zA-Z]+(-[a-zA-Z]+)*$/.test(cleanWord) && cleanWord.length > 1;
        const annotation = isWord ? savedAnnotations[cleanWord] : undefined;

        if (annotation) {
          return (
            <ruby 
              key={index} 
              className="group cursor-pointer mx-1 relative inline-block align-baseline" 
              onClick={(e) => handleWordClick(cleanWord, e, true)}
            >
              <span className="border-b-2 border-blue-400 bg-blue-50 text-blue-900 rounded px-1 transition-colors">
                {token}
              </span>
              <rt className="font-sans text-[11px] text-blue-700 font-bold select-none mb-0.5">
                 {annotation.definition} <span className="font-normal text-gray-500 text-[9px]">/{annotation.ipa}/</span>
              </rt>
            </ruby>
          );
        }

        if (isWord) {
          return (
            <span
              key={index}
              onClick={(e) => handleWordClick(token, e, false)}
              className="cursor-pointer hover:bg-yellow-200 hover:text-blue-800 transition-colors rounded px-0.5"
            >
              {token}
            </span>
          );
        }

        return <span key={index} className="text-gray-600">{token}</span>;
      })}

      {/* Responsive Popover / Bottom Sheet */}
      {popover && (
        <>
            {/* Mobile Overlay Backfrop */}
            <div className="fixed inset-0 bg-black/20 z-40 sm:hidden" onClick={() => setPopover(null)} />

            <div 
              className={`definition-popover
                fixed bottom-0 left-0 right-0 rounded-t-2xl z-50 bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.12)] p-5 border-t border-gray-100
                sm:absolute sm:bottom-auto sm:left-auto sm:right-auto sm:rounded-xl sm:w-72 sm:shadow-xl sm:border sm:p-4
                transform transition-all duration-300 ease-out
              `}
              style={
                window.innerWidth >= 640 
                ? { top: popover.y - 10, left: popover.x, transform: 'translate(-50%, -100%)' } 
                : {}
              }
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-3">
                <h4 className="font-bold text-gray-900 text-xl capitalize">{popover.word}</h4>
                <div className="flex gap-2">
                  <button onClick={() => playAudio(popover.word)} className="p-2 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-full transition-colors" title="Listen">
                    <Volume2 size={20} />
                  </button>
                  <button onClick={() => setPopover(null)} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Content */}
              {loadingWord === popover.word ? (
                <div className="flex flex-col items-center justify-center py-6 text-blue-600">
                  <Loader2 className="animate-spin mb-3" size={28} />
                  <span className="text-sm font-medium uppercase tracking-wide text-gray-500">Searching dictionary...</span>
                </div>
              ) : popover.data ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                     <span className="px-2 py-1 rounded bg-gray-100 text-gray-600 font-mono text-sm border border-gray-200">
                        /{popover.data.ipa}/
                     </span>
                     <span className="text-sm text-gray-400">Pronunciation</span>
                  </div>
                  
                  <div className="bg-amber-50 p-3 rounded-lg border border-amber-100">
                    <p className="text-lg text-gray-900 font-bold">
                      {popover.data.definition}
                    </p>
                    <p className="text-xs text-amber-700 mt-1">Chinese Translation</p>
                  </div>
                  
                  {!isReadOnly && (
                    <button 
                      onClick={handleTogglePin}
                      className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-all active:scale-95 ${
                        popover.isPinned 
                          ? 'bg-white border-2 border-red-100 text-red-500 hover:bg-red-50'
                          : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200'
                      }`}
                    >
                      {popover.isPinned ? (
                        <>
                          <Trash2 size={18} />
                          <span>Remove Annotation</span>
                        </>
                      ) : (
                        <>
                          <Pin size={18} />
                          <span>Pin Above Word</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              ) : (
                <p className="text-center text-gray-500 py-4">Definition not found.</p>
              )}
              
              {/* Arrow for Desktop */}
              <div className="hidden sm:block absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 rotate-45 w-4 h-4 bg-white border-r border-b border-gray-200"></div>
            </div>
        </>
      )}
    </div>
  );
};

export default InteractiveText;