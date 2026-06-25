import { useState, useMemo } from 'react';
import { 
  Search, 
  Flame, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowUp, 
  MessageSquare, 
  Share2,
  X,
  FileSpreadsheet
} from 'lucide-react';
import { LeakItem } from '../types';

interface SearchPageProps {
  leakItems: LeakItem[];
  onUpvote: (id: string) => void;
  onAddComment: (leakId: string, text: string, username: string, badge: string) => void;
}

export default function SearchPage({ leakItems, onUpvote, onAddComment }: SearchPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [expandedLeak, setExpandedLeak] = useState<string | null>(null);

  const trendingTags = [
    { label: '#ExamLeaks', query: 'Exam Leaks', urgency: 'CRITICAL' },
    { label: '#PaperLeak2026', query: 'leak', urgency: 'CRITICAL' },
    { label: '#GraceMarksScam', query: 'Grades', urgency: 'HIGH' },
    { label: '#MassCheating', query: 'cheating', urgency: 'HIGH' },
    { label: '#MassiveTuitionHike', query: 'Tuition', urgency: 'MEDIUM' },
  ];

  const handleTagClick = (tagLabel: string, query: string) => {
    if (selectedTag === tagLabel) {
      setSelectedTag(null);
      setSearchQuery('');
    } else {
      setSelectedTag(tagLabel);
      setSearchQuery(query);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSelectedTag(null);
  };

  const filteredItems = useMemo(() => {
    let items = leakItems;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      items = items.filter(
        item => 
          item.title.toLowerCase().includes(query) ||
          item.description.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query) ||
          item.user.toLowerCase().includes(query) ||
          item.userBadge.toLowerCase().includes(query)
      );
    }

    return items;
  }, [leakItems, searchQuery]);

  return (
    <div className="w-full max-w-md mx-auto px-4 pt-4 pb-24">
      {/* Dynamic Header */}
      <div className="mb-4">
        <h2 className="font-display font-bold text-xl text-white">Database Search</h2>
        <p className="text-xs text-gray-400 mt-1">Query the encrypted student network repository directly.</p>
      </div>

      {/* Prominent Search Bar */}
      <div className="relative mb-5">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-500" />
        </div>
        <input 
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search leaked papers, universities, or exams..."
          className="w-full bg-dark-card border border-dark-border text-white rounded-xl pl-11 pr-10 py-3.5 text-sm focus:outline-none focus:border-neon focus:ring-1 focus:ring-neon/30 transition-all placeholder:text-gray-500 font-sans shadow-inner"
        />
        {searchQuery && (
          <button 
            onClick={clearSearch}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Trending Topics Ordered by Urgency */}
      <div className="mb-6">
        <div className="flex items-center gap-1.5 mb-2.5">
          <Flame className="w-4 h-4 text-neon animate-pulse" />
          <h3 className="font-display font-bold text-xs uppercase tracking-wider text-gray-400">Trending Topics (Live Index)</h3>
        </div>
        
        {/* Rapid-response pill buttons */}
        <div className="flex flex-wrap gap-2">
          {trendingTags.map((tag) => {
            const isSelected = selectedTag === tag.label;
            return (
              <button
                key={tag.label}
                onClick={() => handleTagClick(tag.label, tag.query)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-mono transition-all border cursor-pointer ${
                  isSelected 
                    ? 'bg-neon border-neon text-black font-semibold shadow-md shadow-neon/15 scale-105' 
                    : 'bg-dark-card border-dark-border hover:border-neon/35 text-gray-300 hover:text-white'
                }`}
              >
                <span>{tag.label}</span>
                {tag.urgency === 'CRITICAL' && !isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                )}
                {tag.urgency === 'HIGH' && !isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtered Search Result Section */}
      <div>
        <div className="flex items-center justify-between mb-3 border-b border-dark-border/50 pb-2">
          <span className="text-xs font-mono font-bold text-gray-400">
            {searchQuery ? `SEARCH RESULTS (${filteredItems.length})` : 'SECURE REPOSITORY'}
          </span>
          {searchQuery && (
            <button 
              onClick={clearSearch}
              className="text-[10px] font-mono text-neon hover:underline"
            >
              Clear Filter
            </button>
          )}
        </div>

        <div className="flex flex-col gap-4">
          {filteredItems.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-dark-border rounded-xl">
              <FileSpreadsheet className="w-10 h-10 text-gray-600 mx-auto mb-2" />
              <p className="text-sm text-gray-400 font-medium">No results matched your query</p>
              <p className="text-xs text-gray-500 mt-1 px-4">Try searching for generic keywords like "leak", "exam", "racket" or select a trending pill.</p>
            </div>
          ) : (
            filteredItems.map((leak) => {
              const isCardExpanded = expandedLeak === leak.id;
              return (
                <div 
                  key={leak.id}
                  className="bg-dark-card border border-dark-border hover:border-neon/10 rounded-xl p-4 transition-all"
                >
                  {/* Category and verification badge */}
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[9px] bg-dark-border border border-dark-border text-neon px-2 py-0.5 rounded font-mono font-bold uppercase">
                      {leak.category}
                    </span>
                    <span className="text-[10px] text-gray-500 font-mono">{leak.timestamp}</span>
                  </div>

                  {/* Title */}
                  <h4 className="font-display font-bold text-sm text-white leading-snug">
                    {leak.title}
                  </h4>

                  {/* Snippet / Expanded Content */}
                  <p className="text-xs text-gray-400 font-sans mt-2 leading-relaxed">
                    {isCardExpanded ? leak.description : `${leak.description.substring(0, 110)}...`}
                  </p>

                  {/* Action items inside Search list */}
                  <div className="mt-3.5 pt-3 border-t border-dark-border/30 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <button 
                        onClick={() => onUpvote(leak.id)}
                        className={`flex items-center gap-1.5 text-xs font-mono transition-colors ${
                          leak.hasUpvoted ? 'text-neon font-bold' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        <ArrowUp className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>{leak.upvotes}</span>
                      </button>

                      <div className="flex items-center gap-1 text-xs text-gray-400 font-mono">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{leak.comments.length}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => setExpandedLeak(isCardExpanded ? null : leak.id)}
                      className="text-xs font-mono text-neon font-bold hover:underline"
                    >
                      {isCardExpanded ? 'Collapse' : 'Expose Evidence'}
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
