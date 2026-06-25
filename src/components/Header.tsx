import { ShieldCheck, Lock, UserCheck } from 'lucide-react';
import { UserSession } from '../types';

interface HeaderProps {
  onGoToProfile: () => void;
  anonymityScore: number;
  currentUser?: UserSession | null;
  onLogInRequested?: () => void;
}

export default function Header({ onGoToProfile, anonymityScore, currentUser, onLogInRequested }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#121212]/95 backdrop-blur-md border-b border-dark-border px-4 py-3 flex items-center justify-between">
      {/* Logo Section */}
      <div className="flex items-center gap-3 select-none">
        <div className="relative flex items-center justify-center w-8 h-8 bg-neon rounded-md -rotate-12 transition-transform hover:rotate-0 duration-300 shadow-lg shadow-neon/20">
          <span className="text-black font-display font-black text-xl italic leading-none">L</span>
        </div>
        <div className="flex flex-col">
          <span className="font-display font-bold text-lg tracking-wider text-white flex items-center gap-1">
            leak <span className="text-neon">it</span>
          </span>
          <span className="text-[9px] text-gray-500 font-mono tracking-widest uppercase">Student Whistleblower</span>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2">
        {/* Connection status */}
        {currentUser ? (
          <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 bg-neon/5 border border-neon/15 rounded-lg text-[10px] font-mono text-neon">
            <UserCheck className="w-3.5 h-3.5 shrink-0" />
            <span className="font-bold">{currentUser.alias}</span>
          </div>
        ) : (
          <button
            onClick={onLogInRequested}
            className="hidden sm:flex items-center gap-1.5 px-2 py-1 bg-red-950/20 border border-red-500/10 hover:border-neon/30 hover:text-neon text-gray-400 rounded-lg text-[10px] font-mono transition-colors cursor-pointer"
          >
            <Lock className="w-3 h-3 text-amber-500 shrink-0 animate-pulse" />
            <span>GUEST PEER</span>
          </button>
        )}

        {/* Security Status Badge */}
        <button 
          onClick={onGoToProfile}
          className="flex items-center gap-2 px-3 py-1.5 bg-dark-card border border-dark-border hover:border-neon/30 rounded-full transition-all group active:scale-95 cursor-pointer"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-neon"></span>
          </span>
          <div className="flex flex-col items-start leading-none">
            <span className="text-[9px] text-gray-400 font-mono">ANONYMITY</span>
            <span className="text-xs font-bold text-white group-hover:text-neon transition-colors">{anonymityScore}% SECURE</span>
          </div>
          <ShieldCheck className="w-4 h-4 text-neon ml-1" />
        </button>
      </div>
    </header>
  );
}
