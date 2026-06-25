import { useState } from 'react';
import { 
  ArrowUp, 
  MessageSquare, 
  Flag, 
  ShieldCheck, 
  Play, 
  Pause,
  AlertOctagon, 
  Volume2, 
  VolumeX,
  Share2,
  X,
  Send,
  Eye
} from 'lucide-react';
import { VideoLeakItem, Comment } from '../types';

interface VideoPageProps {
  videoLeaks: VideoLeakItem[];
  onUpvoteVideo: (id: string) => void;
  onAddVideoComment: (videoId: string, text: string, username: string, badge: string) => void;
  onFlagVideo: (videoId: string, reason: string) => void;
}

export default function VideoPage({ videoLeaks, onUpvoteVideo, onAddVideoComment, onFlagVideo }: VideoPageProps) {
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);
  const [isFlagOpen, setIsFlagOpen] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const [flagReason, setFlagReason] = useState('');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const activeVideo = videoLeaks[activeVideoIndex];

  const handleNextVideo = () => {
    if (activeVideoIndex < videoLeaks.length - 1) {
      setActiveVideoIndex(prev => prev + 1);
      setIsPlaying(true);
    } else {
      // Loop back
      setActiveVideoIndex(0);
      setIsPlaying(true);
    }
  };

  const handlePrevVideo = () => {
    if (activeVideoIndex > 0) {
      setActiveVideoIndex(prev => prev - 1);
      setIsPlaying(true);
    }
  };

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleToggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleCommentSubmit = () => {
    if (!commentInput.trim()) return;

    // Generate anonymous details
    const randomNum = Math.floor(Math.random() * 800) + 100;
    const username = `Anon Student #${randomNum}`;
    const badges = ['Dorm Whistle', 'Video Reporter', 'Senior Rep', 'Campus Eye'];
    const badge = badges[Math.floor(Math.random() * badges.length)];

    onAddVideoComment(activeVideo.id, commentInput, username, badge);
    setCommentInput('');
  };

  const handleFlagSubmit = () => {
    if (!flagReason.trim()) return;
    onFlagVideo(activeVideo.id, flagReason);
    setIsFlagOpen(false);
    setFlagReason('');
    
    setSuccessMessage('Content flagged securely. Our review board will analyze the metadata.');
    setTimeout(() => {
      setSuccessMessage(null);
    }, 4000);
  };

  return (
    <div className="w-full max-w-md mx-auto h-[calc(100vh-140px)] flex flex-col justify-center items-center py-2 px-4 select-none relative">
      
      {/* Toast Notification */}
      {successMessage && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-[#121212] border-2 border-neon text-white text-xs px-4 py-2.5 rounded-lg shadow-xl shadow-neon/10 flex items-center gap-2 max-w-xs text-center font-mono">
          <ShieldCheck className="w-4 h-4 text-neon shrink-0 animate-pulse" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Main Reels Video Container */}
      <div className="relative w-full h-full max-h-[580px] bg-black rounded-2xl border border-dark-border overflow-hidden shadow-2xl flex flex-col justify-end">
        
        {/* Mock Simulated Video Stream Layer */}
        <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-zinc-950">
          <img 
            src={activeVideo.thumbnailUrl} 
            alt={activeVideo.title}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-all duration-300 ${
              isPlaying ? 'brightness-90 saturate-110' : 'brightness-50 saturate-50 blur-xs'
            }`}
          />
          
          {/* Cyber Surveillance Grid Lines */}
          <div className="absolute inset-0 bg-[radial-gradient(transparent_60%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />
          
          {/* Overlay Grid Line Effect */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,18,18,0.15)_50%,transparent_50%)] bg-[length:100%_4px] pointer-events-none opacity-40" />

          {/* Blink Recording indicator */}
          <div className="absolute top-4 left-4 flex items-center gap-2 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10">
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75 ${isPlaying ? '' : 'hidden'}`}></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
            <span className="text-[10px] font-mono font-bold text-white tracking-widest">LIVE PLAYBACK</span>
          </div>

          {/* Media Player Control indicators */}
          {!isPlaying && (
            <div className="absolute p-4 bg-neon/10 border border-neon/30 text-neon rounded-full animate-ping">
              <Play className="w-10 h-10 fill-neon stroke-none" />
            </div>
          )}
        </div>

        {/* Video Player Interactive Overlay Layer */}
        <div 
          onClick={handleTogglePlay}
          className="absolute inset-0 cursor-pointer z-10"
        />

        {/* Video Bottom Metadata Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/75 to-transparent pt-12 z-20 pointer-events-none">
          <div className="max-w-[80%] pointer-events-auto">
            {/* User credentials */}
            <div className="flex items-center gap-2 mb-2">
              <div className="w-7 h-7 bg-neon rounded-full flex items-center justify-center font-mono text-[9px] text-black font-black">
                {activeVideo.userBadge.substring(0, 2).toUpperCase()}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-bold text-white font-mono hover:text-neon transition-colors cursor-pointer">
                    {activeVideo.user}
                  </span>
                  {activeVideo.verified && (
                    <ShieldCheck className="w-3.5 h-3.5 text-neon shrink-0" />
                  )}
                </div>
                <span className="text-[9px] text-gray-400 font-mono leading-none">{activeVideo.userBadge} • {activeVideo.timestamp}</span>
              </div>
            </div>

            {/* Title & Description */}
            <h3 className="text-xs font-bold text-white leading-snug tracking-wide font-display drop-shadow">
              {activeVideo.title}
            </h3>
            <p className="text-[10px] text-gray-300 font-sans mt-1 line-clamp-2 leading-relaxed drop-shadow">
              {activeVideo.description}
            </p>
            
            {/* Category tag */}
            <span className="inline-block bg-white/10 hover:bg-white/20 border border-white/10 text-white font-mono text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 mt-2 rounded">
              #{activeVideo.category}
            </span>
          </div>
        </div>

        {/* Right Side Overlay Action Items */}
        <div className="absolute right-3 bottom-16 flex flex-col items-center gap-4.5 z-20">
          
          {/* Mute Button Toggle */}
          <button 
            onClick={handleToggleMute}
            className="flex flex-col items-center gap-1 bg-black/60 backdrop-blur-md border border-white/10 p-2.5 rounded-full text-white hover:text-neon hover:border-neon/30 active:scale-95 transition-all cursor-pointer"
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5 text-neon" />}
          </button>

          {/* Upvote Action Item */}
          <div className="flex flex-col items-center">
            <button 
              onClick={() => onUpvoteVideo(activeVideo.id)}
              className={`flex flex-col items-center justify-center w-11 h-11 rounded-full border transition-all cursor-pointer active:scale-95 ${
                activeVideo.hasUpvoted 
                  ? 'bg-neon border-neon text-black font-bold shadow-lg shadow-neon/20' 
                  : 'bg-black/60 border-white/10 hover:border-neon/30 text-white'
              }`}
            >
              <ArrowUp className={`w-5 h-5 stroke-[2.5] ${activeVideo.hasUpvoted ? 'text-black' : 'text-neon'}`} />
            </button>
            <span className="text-[10px] font-mono font-bold text-white mt-1 drop-shadow">{activeVideo.upvotes}</span>
          </div>

          {/* Comments Trigger Action Item */}
          <div className="flex flex-col items-center">
            <button 
              onClick={() => setIsCommentsOpen(true)}
              className="flex flex-col items-center justify-center w-11 h-11 bg-black/60 backdrop-blur-md border border-white/10 hover:border-neon/30 rounded-full text-white active:scale-95 transition-all cursor-pointer"
            >
              <MessageSquare className="w-5 h-5 text-gray-300" />
            </button>
            <span className="text-[10px] font-mono font-bold text-white mt-1 drop-shadow">{activeVideo.comments.length}</span>
          </div>

          {/* Encrypted Share Action Item */}
          <div className="flex flex-col items-center">
            <button 
              onClick={() => {
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(`${window.location.origin}/video/${activeVideo.id}`);
                }
                setSuccessMessage('Secure AES Link copied to clipboard!');
                setTimeout(() => setSuccessMessage(null), 3500);
              }}
              className="flex flex-col items-center justify-center w-11 h-11 bg-black/60 backdrop-blur-md border border-white/10 hover:border-neon/30 rounded-full text-white active:scale-95 transition-all cursor-pointer"
            >
              <Share2 className="w-5 h-5" />
            </button>
            <span className="text-[9px] font-mono text-gray-400 mt-0.5">Share</span>
          </div>

          {/* Report / Flag Content Securely Button */}
          <div className="flex flex-col items-center">
            <button 
              onClick={() => setIsFlagOpen(true)}
              className="flex flex-col items-center justify-center w-11 h-11 bg-black/60 backdrop-blur-md border border-red-500/20 hover:border-red-500/65 rounded-full text-red-400 hover:text-red-500 hover:bg-red-950/20 active:scale-95 transition-all cursor-pointer"
              title="Flag content"
            >
              <Flag className="w-4 h-4 fill-red-500/20" />
            </button>
            <span className="text-[9px] font-mono text-red-400 mt-0.5">Flag</span>
          </div>
        </div>

        {/* Video Progression Bottom Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-dark-border z-30">
          <div 
            className="bg-neon h-full transition-all duration-300" 
            style={{ width: isPlaying ? '100%' : '35%', transitionDuration: isPlaying ? '15s' : '0s' }}
          />
        </div>
      </div>

      {/* Swipe/Scroll Nav Indicators */}
      <div className="flex items-center gap-4 mt-4 w-full justify-between">
        <button 
          onClick={handlePrevVideo} 
          disabled={activeVideoIndex === 0}
          className="px-3 py-1.5 bg-dark-card border border-dark-border disabled:opacity-45 disabled:cursor-not-allowed rounded-lg text-xs font-mono font-bold text-gray-300 hover:text-white cursor-pointer"
        >
          &larr; PREV LEAK
        </button>
        <span className="text-xs font-mono font-bold text-neon">
          EXPOSÉ {activeVideoIndex + 1} OF {videoLeaks.length}
        </span>
        <button 
          onClick={handleNextVideo}
          className="px-3 py-1.5 bg-dark-card border border-dark-border rounded-lg text-xs font-mono font-bold text-gray-300 hover:text-white cursor-pointer"
        >
          NEXT LEAK &rarr;
        </button>
      </div>

      {/* COMMENTS DRAWER MODAL */}
      {isCommentsOpen && (
        <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-xs flex flex-col justify-end">
          <div className="bg-dark-card border-t border-dark-border max-h-[85%] rounded-t-2xl flex flex-col animate-slideUp">
            {/* Drawer Header */}
            <div className="px-4 py-4 border-b border-dark-border flex items-center justify-between">
              <div>
                <h4 className="text-sm font-display font-bold text-white flex items-center gap-1.5">
                  Secure Discussion
                  <span className="text-xs font-mono font-normal text-gray-500">({activeVideo.comments.length})</span>
                </h4>
                <p className="text-[10px] text-gray-400 font-mono mt-0.5">Hashed IPs. Logs auto-wipe in 24h.</p>
              </div>
              <button 
                onClick={() => setIsCommentsOpen(false)}
                className="p-1 rounded-full bg-dark-border text-gray-400 hover:text-white active:scale-95 transition-transform"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Comment List */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3.5 no-scrollbar max-h-72">
              {activeVideo.comments.length === 0 ? (
                <p className="text-xs text-gray-500 font-mono text-center py-6">Be the first to leave an encrypted voice or text trace.</p>
              ) : (
                activeVideo.comments.map((comment) => (
                  <div key={comment.id} className="bg-[#121213] border border-dark-border/40 p-3 rounded-lg">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-bold text-gray-300 font-mono">{comment.user}</span>
                      <span className="text-[9px] bg-dark-border text-neon px-2 py-0.5 rounded font-mono uppercase tracking-tight">
                        {comment.anonymityBadge}
                      </span>
                    </div>
                    <p className="text-xs text-gray-300 leading-relaxed font-sans">{comment.text}</p>
                    <span className="text-[9px] text-gray-500 font-mono block mt-1">{comment.timestamp}</span>
                  </div>
                ))
              )}
            </div>

            {/* Drawer Submit Input Form */}
            <div className="p-4 border-t border-dark-border bg-[#161618] flex items-center gap-2">
              <input 
                type="text" 
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleCommentSubmit()}
                placeholder="Post anonymously to the stream..."
                className="flex-1 bg-dark-card border border-dark-border rounded-xl px-3.5 py-3 text-xs focus:outline-none focus:border-neon placeholder:text-gray-500 font-sans"
              />
              <button 
                onClick={handleCommentSubmit}
                disabled={!commentInput.trim()}
                className="bg-neon text-black p-3 rounded-xl hover:bg-neon/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* FLAG / REPORT CONTENT DIALOG MODAL */}
      {isFlagOpen && (
        <div className="absolute inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-dark-card border border-red-500/30 p-5 rounded-2xl w-full max-w-sm flex flex-col gap-4 animate-scaleUp">
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-red-950/40 border border-red-500/20 text-red-400 rounded-xl">
                <AlertOctagon className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h4 className="font-display font-bold text-sm text-white">Flag Content Securely</h4>
                <p className="text-xs text-gray-400 mt-1">If this exposure leaks raw private student roll numbers or is false evidence, let us know.</p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">Select Threat Category</label>
              <select 
                value={flagReason}
                onChange={(e) => setFlagReason(e.target.value)}
                className="w-full bg-dark-card border border-dark-border rounded-xl p-3 text-xs text-white focus:outline-none focus:border-red-500 font-sans"
              >
                <option value="">-- Choose Category --</option>
                <option value="Contains Private Student Info">Contains Private Student Identity Info</option>
                <option value="Spam / Fake Leak">Spam or Completely Fabricated Evidence</option>
                <option value="Inappropriate Content">Commercial Ads or Profanity</option>
                <option value="Irrelevant Topic">Not related to student whistleblower platform</option>
              </select>
            </div>

            <div className="flex gap-2 justify-end mt-2">
              <button 
                onClick={() => setIsFlagOpen(false)}
                className="px-4 py-2.5 bg-dark-border text-gray-300 font-mono text-xs font-semibold rounded-xl hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button 
                onClick={handleFlagSubmit}
                disabled={!flagReason}
                className="px-4 py-2.5 bg-red-600 hover:bg-red-700 disabled:opacity-40 text-white font-mono text-xs font-bold rounded-xl cursor-pointer transition-colors"
              >
                Flag Securely
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
