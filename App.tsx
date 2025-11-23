import React, { useState, useEffect } from 'react';
import { INITIAL_NOTES } from './data';
import StudyCard from './components/StudyCard';
import AIChat from './components/AIChat';
import AuthModal from './components/AuthModal';
import { authService } from './services/authService';
import { BookOpen, Search, MessageSquare, Star, LayoutList, LogOut, UserCircle } from 'lucide-react';
import { NoteItem, UserProfile, Annotation } from './types';

function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(true);
  const [notes, setNotes] = useState<NoteItem[]>([]);

  const [searchTerm, setSearchTerm] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Initialize Notes based on User or Guest
  const initializeNotes = (initialData: NoteItem[]) => {
    setNotes(initialData.map(note => ({
      ...note,
      isFavorite: note.isFavorite || false,
      isCollapsed: note.isCollapsed || false,
      annotations: note.annotations || {}
    })));
  };

  // Auto-save when notes change (only for logged-in users)
  useEffect(() => {
    if (user && notes.length > 0) {
      authService.saveUserData(user.username, notes);
    }
  }, [notes, user]);

  const handleLoginSuccess = (loggedInUser: UserProfile) => {
    setUser(loggedInUser);
    initializeNotes(loggedInUser.notes);
    setIsAuthModalOpen(false);
  };

  const handleGuestAccess = () => {
    setUser(null);
    initializeNotes(INITIAL_NOTES); // Use default data (immutable in source, copied to state)
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    setNotes([]);
    setIsAuthModalOpen(true);
  };

  // Data Modification Handlers (only works if logged in, but UI hides buttons if not)
  const handleUpdateNote = (id: string, newAnswer: string, newChineseAnswer: string) => {
    if (!user) return; 
    setNotes(prev => prev.map(note => 
      note.id === id 
        ? { ...note, answer: newAnswer, chineseAnswer: newChineseAnswer } 
        : note
    ));
  };

  const handleUpdateAnnotations = (id: string, newAnnotations: Record<string, Annotation>) => {
    if (!user) return;
    setNotes(prev => prev.map(note =>
      note.id === id
        ? { ...note, annotations: newAnnotations }
        : note
    ));
  };

  const handleToggleFavorite = (id: string) => {
    if (!user) return;
    setNotes(prev => prev.map(note => 
      note.id === id ? { ...note, isFavorite: !note.isFavorite } : note
    ));
  };

  const handleToggleCollapse = (id: string) => {
    // Collapse works in Guest mode too for UI convenience, but won't persist
    setNotes(prev => prev.map(note => 
      note.id === id ? { ...note, isCollapsed: !note.isCollapsed } : note
    ));
  };

  // Derive unique tags
  const allTags = Array.from(new Set(INITIAL_NOTES.flatMap(note => note.tags)));

  const filteredNotes = notes.filter(note => {
    const matchesSearch = 
        note.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
        note.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = selectedTag ? note.tags.includes(selectedTag) : true;
    const matchesFavorite = showFavoritesOnly ? note.isFavorite : true;
    
    return matchesSearch && matchesTag && matchesFavorite;
  });

  if (isAuthModalOpen) {
    return <AuthModal onLoginSuccess={handleLoginSuccess} onGuestAccess={handleGuestAccess} />;
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
      
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
             <div className="bg-blue-600 p-1.5 sm:p-2 rounded-lg text-white">
                <BookOpen size={20} className="sm:w-6 sm:h-6" />
             </div>
             <div>
                <h1 className="text-lg sm:text-xl font-bold text-gray-900 tracking-tight leading-none">IntelliNotes</h1>
                <p className="text-[10px] sm:text-xs text-gray-500 hidden sm:block">PL Review & Study Companion</p>
             </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative hidden md:block w-48 lg:w-64">
              <input
                type="text"
                placeholder="Search notes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-1.5 rounded-full bg-gray-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-0 transition-all text-sm"
              />
              <Search className="absolute left-3 top-2 text-gray-400" size={14} />
            </div>

            {/* Mobile Search Icon (Placeholder for full mobile search UI if needed) */}
            <button className="md:hidden p-2 text-gray-500 hover:bg-gray-100 rounded-full">
               <Search size={20} />
            </button>

            <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
                <div className="flex flex-col items-end mr-1">
                    <span className="text-xs font-bold text-gray-700 flex items-center gap-1">
                        <UserCircle size={12} />
                        {user ? user.username : 'Guest'}
                    </span>
                    <span className="text-[10px] text-gray-400">
                        {user ? 'Online' : 'Read Only'}
                    </span>
                </div>
                <button 
                    onClick={handleLogout}
                    className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded transition-colors"
                    title="Logout"
                >
                    <LogOut size={18} />
                </button>
            </div>

            <button 
                onClick={() => setIsChatOpen(!isChatOpen)}
                className={`p-2 rounded-full transition-colors relative ${isChatOpen ? 'bg-blue-100 text-blue-700' : 'hover:bg-gray-100 text-gray-600'}`}
            >
                <MessageSquare size={22} />
                <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 flex gap-8">
        
        {/* Content Area */}
        <div className={`flex-1 transition-all duration-300 w-full ${isChatOpen ? 'mr-0 hidden lg:block lg:mr-80' : ''}`}>
            
            {/* Filters */}
            <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
                <button 
                    onClick={() => {
                        setShowFavoritesOnly(false);
                        setSelectedTag(null);
                    }}
                    className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-1 ${
                        !selectedTag && !showFavoritesOnly ? 'bg-gray-800 text-white' : 'bg-white text-gray-600 hover:bg-gray-200'
                    }`}
                >
                    <LayoutList size={14} />
                    All
                </button>
                
                <button 
                    onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                    className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-1 ${
                        showFavoritesOnly ? 'bg-amber-400 text-white' : 'bg-white text-gray-600 hover:bg-gray-200'
                    }`}
                >
                    <Star size={14} className={showFavoritesOnly ? "fill-white" : ""} />
                    Favorites
                </button>

                <div className="w-px h-4 sm:h-6 bg-gray-300 mx-1 shrink-0"></div>

                {allTags.map(tag => (
                    <button
                        key={tag}
                        onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                        className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                            tag === selectedTag ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-200'
                        }`}
                    >
                        {tag}
                    </button>
                ))}
            </div>

            {/* Note Grid */}
            <div className="grid grid-cols-1 gap-4 sm:gap-6">
                {filteredNotes.length > 0 ? (
                     filteredNotes.map(note => (
                        <StudyCard 
                            key={note.id} 
                            item={note} 
                            isReadOnly={!user}
                            onUpdate={handleUpdateNote}
                            onUpdateAnnotations={handleUpdateAnnotations}
                            onToggleFavorite={() => handleToggleFavorite(note.id)}
                            onToggleCollapse={() => handleToggleCollapse(note.id)}
                        />
                    ))
                ) : (
                    <div className="text-center py-20 text-gray-400 bg-white rounded-2xl border border-dashed border-gray-300 mx-auto w-full">
                        <div className="mx-auto w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                            <Search size={32} className="text-gray-300" />
                        </div>
                        <p className="text-lg font-medium">No notes found</p>
                        <p className="text-sm mt-1">Try adjusting your search or filters.</p>
                    </div>
                )}
            </div>
        </div>

        {/* AI Sidebar (Responsive handling: Fixed full screen on mobile if open, sidebar on desktop) */}
        {isChatOpen && (
            <div className="lg:block">
               <AIChat isOpen={true} />
            </div>
        )}
        
      </main>
    </div>
  );
}

export default App;