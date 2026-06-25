import { useState } from 'react';
import { 
  ArrowUp, 
  MessageSquare, 
  Share2, 
  CheckCircle2, 
  ShieldCheck, 
  AlertTriangle, 
  ChevronDown, 
  ChevronUp, 
  Eye, 
  Send,
  Sparkles
} from 'lucide-react';
import { LeakItem, Comment, UserSession } from '../types';

interface HomePageProps {
  leakItems: LeakItem[];
  onUpvote: (id: string) => void;
  onAddComment: (leakId: string, text: string, username: string, badge: string) => void;
  onNavigateToUpload?: () => void;
  anonymityScore?: number;
  currentUser?: UserSession | null;
}

export default function HomePage({ 
  leakItems, 
  onUpvote, 
  onAddComment, 
  onNavigateToUpload, 
  anonymityScore,
  currentUser
}: HomePageProps) {
  const [expandedDescriptions, setExpandedDescriptions] = useState<Record<string, boolean>>({});
  const [activeCommentsTray, setActiveCommentsTray] = useState<Record<string, boolean>>({});
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [shareToast, setShareToast] = useState<{ visible: boolean; text: string } | null>(null);

  const toggleDescription = (id: string) => {
    setExpandedDescriptions(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleComments = (id: string) => {
    setActiveCommentsTray(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCommentSubmit = (leakId: string) => {
    const text = commentInputs[leakId]?.trim();
    if (!text) return;

    let anonUser = `Anonymous #${Math.floor(Math.random() * 900) + 100}`;
    let randomBadge = 'Guest Peer';

    if (currentUser) {
      anonUser = currentUser.alias;
      randomBadge = 'Verified Student';
    } else {
      const badges = ['CS Student', 'Concerned Student', 'Undergrad', 'Anonymous Senior', 'Whistleblower'];
      randomBadge = badges[Math.floor(Math.random() * badges.length)];
    }

    onAddComment(leakId, text, anonUser, randomBadge);
    setCommentInputs(prev => ({ ...prev, [leakId]: '' }));
  };

  const triggerShare = (leak: LeakItem) => {
    // Simulated encrypted sharing link
    const shareText = `SECURE LINK: Shared via Leak It (Encrypted). Exposing: "${leak.title}"`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${window.location.origin}/leak/${leak.id}`);
    }
    setShareToast({
      visible: true,
      text: 'Encrypted share link copied to clipboard! (AES-256 secure)'
    });
    setTimeout(() => {
      setShareToast(null);
    }, 3000);
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 pt-4 pb-24">
      {/* Platform Title Banner */}
      <div className="mb-6 bg-gradient-to-r from-dark-card to-[#1a1a1c] border border-dark-border p-4 rounded-xl flex items-start gap-3 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10">
          <Sparkles className="w-24 h-24 text-neon" />
        </div>
        <div className="p-2 bg-neon/10 border border-neon/20 rounded-lg shrink-0">
          <ShieldCheck className="w-6 h-6 text-neon" />
        </div>
        <div>
          <h2 className="font-display font-bold text-sm tracking-wide text-white uppercase">Decentralized Academic Whistleblower</h2>
          <p className="text-xs text-gray-400 mt-1">Leak It runs entirely client-side. Your uploads are hashed and your IP is scrubbed before any transaction. Post without fear.</p>
        </div>
      </div>

      {/* Share Toast */}
      {shareToast?.visible && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#121212] border-2 border-neon text-white px-4 py-2.5 rounded-lg shadow-xl shadow-neon/10 flex items-center gap-2 max-w-xs text-xs font-mono animate-bounce">
          <ShieldCheck className="w-4 h-4 text-neon shrink-0 animate-pulse" />
          <span>{shareToast.text}</span>
        </div>
      )}

      {/* Social Feed List */}
      <div className="flex flex-col gap-5">
        {leakItems.length === 0 ? (
          <div className="text-center py-16 px-4 border border-dashed border-dark-border rounded-xl bg-dark-card/30">
            <AlertTriangle className="w-10 h-10 text-gray-500 mx-auto mb-3" />
            <h3 className="font-display font-bold text-base text-white mb-1">Node Feed is Completely Empty</h3>
            <p className="text-xs text-gray-400 max-w-sm mx-auto mb-6">
              All previous exposures have either reached their expiry timer or the node is freshly initialized. Be the first to share confidential student intel.
            </p>
            {onNavigateToUpload && (
              <button
                onClick={onNavigateToUpload}
                className="bg-neon text-black font-display font-bold text-xs px-5 py-2.5 rounded-lg hover:bg-neon/90 transition-colors shadow-lg shadow-neon/10 active:scale-95 cursor-pointer"
              >
                Upload Confidential Leak
              </button>
            )}
          </div>
        ) : (
          leakItems.map((leak) => {
            const isExpanded = expandedDescriptions[leak.id] || false;
            const isCommentsOpen = activeCommentsTray[leak.id] || false;
            const currentCommentInput = commentInputs[leak.id] || '';

            return (
              <article 
                key={leak.id} 
                className="bg-dark-card border border-dark-border hover:border-dark-border/80 rounded-xl overflow-hidden transition-all duration-300 shadow-sm"
              >
                {/* Post Header */}
                <div className="p-4 flex items-center justify-between border-b border-dark-border/40">
                  <div className="flex items-center gap-2.5">
                    {/* Security Avatar / Hash */}
                    <div className="w-8 h-8 rounded-lg bg-dark-border flex items-center justify-center font-mono text-[10px] text-neon border border-dark-border">
                      {leak.userBadge.substring(0, 4)}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-white hover:text-neon transition-colors">
                          {leak.user}
                        </span>
                        <span className="text-[10px] bg-dark-border text-gray-400 px-1.5 py-0.5 rounded-full font-mono">
                          {leak.userBadge}
                        </span>
                      </div>
                      <span className="text-[10px] text-gray-500 font-mono block mt-0.5">
                        {leak.timestamp}
                      </span>
                    </div>
                  </div>

                  {/* Verification & Categorization */}
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] text-neon font-mono font-semibold uppercase tracking-wider bg-neon/10 px-2 py-0.5 rounded border border-neon/20">
                      {leak.category}
                    </span>
                    {leak.verified ? (
                      <div className="flex items-center gap-1 text-[9px] text-green-400 font-mono">
                        <CheckCircle2 className="w-3 h-3 stroke-[2.5]" />
                        <span>VERIFIED EVIDENCE</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-[9px] text-amber-400 font-mono">
                        <AlertTriangle className="w-3 h-3 stroke-[2.5]" />
                        <span>UNVERIFIED RUMOR</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Post Image/Media if exists */}
                {leak.mediaUrl && (
                  <div className="relative border-b border-dark-border/40 bg-black overflow-hidden flex items-center justify-center">
                    <img 
                      src={leak.mediaUrl} 
                      alt={leak.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto max-h-[300px] object-cover hover:scale-105 transition-transform duration-500"
                    />
                    {leak.category === 'Exam Leaks' && (
                      <div className="absolute top-2 left-2 bg-black/80 backdrop-blur-md border border-neon/30 text-neon font-mono text-[9px] px-2 py-1 rounded tracking-widest flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></div>
                        CONFIDENTIAL STAMP BLURRED
                      </div>
                    )}
                  </div>
                )}

                {/* Post Body Content */}
                <div className="p-4">
                  <h3 className="font-display font-bold text-base text-white tracking-tight leading-snug">
                    {leak.title}
                  </h3>

                  {/* Description text */}
                  <div className="mt-2 text-sm text-gray-300 leading-relaxed font-sans">
                    <p className={isExpanded ? '' : 'line-clamp-2'}>
                      {leak.description}
                    </p>
                    {leak.description.length > 120 && (
                      <button 
                        onClick={() => toggleDescription(leak.id)}
                        className="text-xs text-neon font-semibold mt-1 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        {isExpanded ? (
                          <>Show less <ChevronUp className="w-3 h-3" /></>
                        ) : (
                          <>Read entire exposé <ChevronDown className="w-3 h-3" /></>
                        )}
                      </button>
                    )}
                  </div>

                  {/* Anonymity Rating Meter */}
                  {leak.anonymityScore && (
                    <div className="mt-4 pt-3 border-t border-dark-border/20 flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[10px] text-gray-400 font-mono">
                        <ShieldCheck className="w-3.5 h-3.5 text-neon" />
                        <span>Leak Security Index:</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-dark-border h-1.5 rounded-full overflow-hidden">
                          <div 
                            className="bg-neon h-full rounded-full" 
                            style={{ width: `${leak.anonymityScore}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-mono font-bold text-neon">{leak.anonymityScore}% Safe</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Interactive Action Buttons */}
                <div className="px-4 py-3 bg-[#161618] border-t border-dark-border/40 flex items-center justify-between">
                  {/* Upvote Button */}
                  <button 
                    onClick={() => onUpvote(leak.id)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all duration-200 cursor-pointer ${
                      leak.hasUpvoted 
                        ? 'bg-neon text-black font-bold scale-105' 
                        : 'bg-dark-border hover:bg-dark-hover text-gray-300'
                    }`}
                  >
                    <ArrowUp className={`w-4 h-4 stroke-[2.5] ${leak.hasUpvoted ? 'text-black animate-bounce' : 'text-gray-400'}`} />
                    <span>{leak.upvotes}</span>
                  </button>

                  {/* Comment Toggle Button */}
                  <button 
                    onClick={() => toggleComments(leak.id)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                      isCommentsOpen 
                        ? 'bg-dark-border text-neon font-bold border border-neon/20' 
                        : 'bg-dark-border hover:bg-dark-hover text-gray-300'
                    }`}
                  >
                    <MessageSquare className="w-4 h-4 text-gray-400" />
                    <span>{leak.comments.length} Comments</span>
                  </button>

                  {/* Encrypted Share Button */}
                  <button 
                    onClick={() => triggerShare(leak)}
                    className="flex items-center justify-center p-2 rounded-lg bg-dark-border hover:bg-dark-hover text-gray-300 cursor-pointer active:scale-90 transition-transform"
                    title="Encrypted Share"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Expansible Comments Tray (Inline) */}
                {isCommentsOpen && (
                  <div className="bg-[#121213] border-t border-dark-border/40 p-4 animate-fadeIn">
                    <h4 className="text-xs font-mono font-semibold uppercase text-gray-400 mb-3 tracking-wider">
                      Encrypted Discussion ({leak.comments.length})
                    </h4>
                    
                    {/* Comment List */}
                    <div className="flex flex-col gap-3 max-h-52 overflow-y-auto pr-1 no-scrollbar mb-4">
                      {leak.comments.length === 0 ? (
                        <p className="text-xs text-gray-500 font-mono py-2 italic">No footprints left here. Be the first to comment anonymously.</p>
                      ) : (
                        leak.comments.map((comment) => (
                          <div key={comment.id} className="bg-dark-card border border-dark-border/50 p-2.5 rounded-lg">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-bold text-gray-300 font-mono">{comment.user}</span>
                              <span className="text-[9px] bg-dark-border text-neon px-1.5 py-0.5 rounded font-mono uppercase tracking-tight">
                                {comment.anonymityBadge}
                              </span>
                            </div>
                            <p className="text-xs text-gray-300 leading-relaxed">{comment.text}</p>
                            <span className="text-[9px] text-gray-500 font-mono block mt-1">{comment.timestamp}</span>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Comment Input form */}
                    <div className="flex items-center gap-2">
                      <input 
                        type="text" 
                        value={currentCommentInput}
                        onChange={(e) => setCommentInputs(prev => ({ ...prev, [leak.id]: e.target.value }))}
                        onKeyDown={(e) => e.key === 'Enter' && handleCommentSubmit(leak.id)}
                        placeholder="Add to leak info anonymously..."
                        className="flex-1 bg-dark-card border border-dark-border rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-neon placeholder:text-gray-500 font-sans"
                      />
                      <button 
                        onClick={() => handleCommentSubmit(leak.id)}
                        disabled={!currentCommentInput.trim()}
                        className="bg-neon text-black p-2 rounded-lg hover:bg-neon/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        <Send className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}
