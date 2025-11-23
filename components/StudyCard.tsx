import React, { useState } from 'react';
import { Annotation, NoteItem } from '../types';
import InteractiveText from './InteractiveText';
import { Edit2, Save, X, Tag, Star, ChevronUp, ChevronDown, HelpCircle } from 'lucide-react';

interface StudyCardProps {
  item: NoteItem;
  isReadOnly: boolean;
  onUpdate: (id: string, newAnswer: string, newChineseAnswer: string) => void;
  onUpdateAnnotations: (id: string, newAnnotations: Record<string, Annotation>) => void;
  onToggleFavorite: () => void;
  onToggleCollapse: () => void;
}

const StudyCard: React.FC<StudyCardProps> = ({ 
  item, 
  isReadOnly,
  onUpdate, 
  onUpdateAnnotations,
  onToggleFavorite, 
  onToggleCollapse 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedAnswer, setEditedAnswer] = useState(item.answer);
  const [editedChinese, setEditedChinese] = useState(item.chineseAnswer || '');

  const handleSave = () => {
    onUpdate(item.id, editedAnswer, editedChinese);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedAnswer(item.answer);
    setEditedChinese(item.chineseAnswer || '');
    setIsEditing(false);
  };

  const handleAnnotationUpdate = (newAnnotations: Record<string, Annotation>) => {
    onUpdateAnnotations(item.id, newAnnotations);
  };

  const isCollapsed = item.isCollapsed;

  return (
    <div className={`w-full bg-white rounded-xl sm:rounded-2xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-300 ${item.isFavorite ? 'ring-1 ring-amber-400 border-amber-200 shadow-amber-50' : ''}`}>
      
      {/* Card Header / Question Area */}
      <div className={`p-4 sm:p-6 ${isCollapsed ? 'pb-4 sm:pb-6' : 'pb-2 sm:pb-4'}`}>
        <div className="flex flex-col gap-3">
            <div className="flex justify-between items-start gap-3">
                 
                 {/* Question Text */}
                 <div className="flex-1 min-w-0">
                     <div className="flex items-center gap-2 mb-2">
                        <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">Question</span>
                        {item.isFavorite && <Star size={12} className="fill-amber-400 text-amber-400" />}
                     </div>
                     
                     {/* Using InteractiveText for Question allows clicking words in question too */}
                     <h3 className="text-lg sm:text-xl font-bold text-gray-900 leading-relaxed">
                         <InteractiveText 
                            text={item.question} 
                            isReadOnly={true} // Question is generally not editable via this component directly, keeps it simple
                            savedAnnotations={item.annotations} // Sharing annotations across the card for consistency if desired, or pass {}
                         />
                     </h3>
                 </div>
                
                {/* Controls */}
                <div className="flex items-center shrink-0 bg-gray-50 p-1 rounded-lg border border-gray-100 shadow-sm">
                     {!isEditing && (
                        <>
                            {!isReadOnly && (
                                <button 
                                    onClick={(e) => { e.stopPropagation(); onToggleFavorite(); }}
                                    className={`p-2 rounded-md transition-all ${
                                        item.isFavorite 
                                        ? 'bg-amber-100 text-amber-600' 
                                        : 'text-gray-400 hover:text-amber-500 hover:bg-amber-50'
                                    }`}
                                >
                                    <Star size={18} className={item.isFavorite ? "fill-current" : ""} />
                                </button>
                            )}
                            
                            {!isReadOnly && (
                                <button 
                                    onClick={(e) => { e.stopPropagation(); setIsEditing(true); }} 
                                    className="p-2 rounded-md text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                                >
                                    <Edit2 size={18} />
                                </button>
                            )}

                            {!isReadOnly && <div className="w-px h-4 bg-gray-200 mx-1"></div>}
                            
                            <button
                                onClick={(e) => { e.stopPropagation(); onToggleCollapse(); }}
                                className="p-2 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                            >
                                {isCollapsed ? <ChevronDown size={20} /> : <ChevronUp size={20} />}
                            </button>
                        </>
                     )}
                     
                     {isEditing && (
                        <>
                            <button onClick={handleSave} className="text-green-600 hover:bg-green-50 p-2 rounded-md">
                                <Save size={18} />
                            </button>
                             <button onClick={handleCancel} className="text-red-500 hover:bg-red-50 p-2 rounded-md">
                                <X size={18} />
                            </button>
                        </>
                     )}
                </div>
            </div>
        </div>

        {!isCollapsed && (
            <>
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-4 mb-2">
                    {item.tags.map(tag => (
                        <span key={tag} className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-gray-100 text-gray-600">
                            <Tag size={11} className="mr-1.5 opacity-60" />
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Content Divider */}
                <div className="h-px bg-gray-100 w-full my-4"></div>

                <div className="space-y-6">
                    {/* English Answer */}
                    <div className="relative group">
                        <div className="absolute -top-3 left-0 bg-white pr-2">
                            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1">
                                Answer
                            </span>
                        </div>
                        <div className="w-full prose prose-blue prose-p:text-gray-700 prose-lg max-w-none bg-blue-50/30 p-4 sm:p-6 rounded-xl border border-blue-100/50">
                            <InteractiveText 
                                text={editedAnswer} 
                                isEditable={isEditing} 
                                isReadOnly={isReadOnly}
                                onEditChange={setEditedAnswer}
                                placeholder="Enter answer here..."
                                savedAnnotations={item.annotations}
                                onUpdateAnnotations={handleAnnotationUpdate}
                            />
                        </div>
                    </div>

                    {/* Chinese Answer */}
                    {(item.chineseAnswer || isEditing) && (
                        <div className="relative group">
                             <div className="absolute -top-3 left-0 bg-white pr-2">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                                    {isEditing ? "Chinese Translation (Editable)" : "Translation"}
                                </span>
                             </div>
                            <div className="w-full prose prose-slate prose-p:text-gray-600 prose-lg max-w-none bg-gray-50 p-4 sm:p-6 rounded-xl border border-gray-100">
                                <InteractiveText 
                                    text={editedChinese} 
                                    isEditable={isEditing}
                                    isReadOnly={isReadOnly} 
                                    onEditChange={setEditedChinese}
                                    placeholder="Add Chinese translation/notes..."
                                    savedAnnotations={item.annotations}
                                    onUpdateAnnotations={handleAnnotationUpdate}
                                />
                            </div>
                        </div>
                    )}

                    {/* Code Snippet */}
                    {item.codeSnippet && (
                        <div className="rounded-xl overflow-hidden border border-gray-800 shadow-lg mt-4">
                            <div className="bg-gray-800 text-gray-400 text-[10px] uppercase tracking-wider px-4 py-2 flex items-center justify-between">
                                <span>Code Example</span>
                                <span className="font-mono text-gray-500">C / CPP</span>
                            </div>
                            <pre className="bg-[#0d1117] text-gray-300 p-4 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed scrollbar-hide">
                                <code>{item.codeSnippet}</code>
                            </pre>
                        </div>
                    )}
                </div>
            </>
        )}

        {isCollapsed && (
            <div className="mt-3 flex items-center gap-2 overflow-hidden">
                 {item.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-[10px] text-gray-400 bg-gray-50 border border-gray-100 px-1.5 py-0.5 rounded">#{tag}</span>
                 ))}
                 <span className="text-xs text-gray-300 truncate flex-1">
                    {item.answer.substring(0, 50)}...
                 </span>
            </div>
        )}
      </div>
    </div>
  );
};

export default StudyCard;