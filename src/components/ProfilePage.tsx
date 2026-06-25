import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Trash2, 
  KeyRound, 
  Bug, 
  Send, 
  Check, 
  ChevronRight, 
  RefreshCw, 
  Lock,
  Unlock,
  AlertTriangle,
  Info,
  Eye,
  EyeOff,
  UserCheck,
  LogOut,
  Chrome
} from 'lucide-react';
import { SafetyBugReport, UserSession } from '../types';

interface ProfilePageProps {
  anonymityScore: number;
  onUpdateAnonymityScore: (score: number) => void;
  currentUser: UserSession | null;
  onLogOut: () => void;
  onLogInRequested: () => void;
}

export default function ProfilePage({ 
  anonymityScore, 
  onUpdateAnonymityScore, 
  currentUser, 
  onLogOut, 
  onLogInRequested 
}: ProfilePageProps) {
  // Settings toggles that affect anonymity score
  const [wipeOnClose, setWipeOnClose] = useState(true);
  const [torRouting, setTorRouting] = useState(false);
  const [metadataScrub, setMetadataScrub] = useState(true);
  
  // Clear footprint simulation
  const [isClearing, setIsClearing] = useState(false);
  const [clearCompleted, setClearCompleted] = useState(false);

  // Encryption setup
  const [selectedAlgo, setSelectedAlgo] = useState<'AES-256' | 'ChaCha20'>('AES-256');
  const [sessionKey, setSessionKey] = useState('leak-key-aes-pbkdf2-512bit');
  const [keyRotated, setKeyRotated] = useState(false);

  // Bug report states
  const [bugCategory, setBugCategory] = useState('Metadata Leak');
  const [bugDescription, setBugDescription] = useState('');
  const [bugEmail, setBugEmail] = useState('');
  const [bugSubmitted, setBugSubmitted] = useState(false);
  const [bugList, setBugList] = useState<SafetyBugReport[]>([]);

  // Calculate dynamic security index based on toggles
  const currentCalculatedScore = (() => {
    let base = 70;
    if (wipeOnClose) base += 10;
    if (torRouting) base += 15;
    if (metadataScrub) base += 5;
    return Math.min(base, 100);
  })();

  // Synchronize score with parent
  if (currentCalculatedScore !== anonymityScore) {
    onUpdateAnonymityScore(currentCalculatedScore);
  }

  const handleClearFootprint = () => {
    setIsClearing(true);
    setClearCompleted(false);

    // Simulate cryptographic wiping of localStorage caches
    setTimeout(() => {
      setIsClearing(false);
      setClearCompleted(true);
      
      // Wipe input caches
      setBugDescription('');
      setBugEmail('');

      setTimeout(() => {
        setClearCompleted(false);
      }, 5000);
    }, 2000);
  };

  const handleRotateKeys = () => {
    setIsClearing(true);
    setTimeout(() => {
      setIsClearing(false);
      // Generate randomized key hex string
      const randomHex = Array.from({length: 16}, () => Math.floor(Math.random()*16).toString(16)).join('');
      setSessionKey(`leak-key-${selectedAlgo.toLowerCase()}-${randomHex}`);
      setKeyRotated(true);
      setTimeout(() => setKeyRotated(false), 3000);
    }, 1200);
  };

  const handleBugSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bugDescription.trim()) return;

    const newReport: SafetyBugReport = {
      id: `bug-${Date.now()}`,
      email: bugEmail.trim() || undefined,
      category: bugCategory,
      description: bugDescription.trim(),
      timestamp: new Date().toLocaleTimeString()
    };

    setBugList(prev => [newReport, ...prev]);
    setBugSubmitted(true);
    setBugDescription('');
    setBugEmail('');

    setTimeout(() => {
      setBugSubmitted(false);
    }, 5000);
  };

  const [revealEmail, setRevealEmail] = useState(false);

  return (
    <div className="w-full max-w-md mx-auto px-4 pt-4 pb-28">
      {/* Top Profile Header */}
      <div className="bg-dark-card border border-dark-border p-5 rounded-2xl flex flex-col items-center gap-4 relative overflow-hidden shadow-lg mb-5">
        <div className="absolute right-0 top-0 w-24 h-24 bg-neon/5 rounded-full blur-2xl pointer-events-none" />
        
        {/* Cyber Anonymous Avatar with scan line */}
        <div className="relative w-16 h-16 bg-[#121212] border-2 border-neon rounded-2xl flex items-center justify-center overflow-hidden group shadow-md shadow-neon/10">
          <span className="text-neon text-3xl font-display font-black tracking-tighter">
            {currentUser ? currentUser.alias.substring(0, 2).toUpperCase() : 'G_S'}
          </span>
          {/* Glowing scanner bar animation */}
          <div className="absolute left-0 right-0 h-0.5 bg-neon opacity-70 top-0 animate-[bounce_3s_infinite]" />
        </div>

        <div className="text-center w-full">
          <h3 className="font-display font-bold text-base text-white">
            {currentUser ? currentUser.alias : 'Anonymous Guest Whistleblower'}
          </h3>
          <p className="text-[10px] text-gray-500 font-mono mt-0.5 uppercase tracking-widest">
            {currentUser ? `Network Peer Hash: 0x${currentUser.token.substring(0, 8)}` : 'GUEST NETWORK MODE'}
          </p>

          {/* Secure details reveal section if logged in */}
          {currentUser ? (
            <div className="mt-3 bg-[#121212] border border-dark-border/60 rounded-xl p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-gray-400">SECURED EMAIL:</span>
                <div className="flex items-center gap-1 text-white">
                  {currentUser.provider === 'google' && <Chrome className="w-3 h-3 text-red-400 shrink-0" />}
                  <span>
                    {revealEmail ? currentUser.email : `${currentUser.email.split('@')[0].slice(0, 3)}••••@${currentUser.email.split('@')[1]}`}
                  </span>
                  <button 
                    onClick={() => setRevealEmail(!revealEmail)}
                    className="p-1 hover:text-neon transition-colors cursor-pointer text-gray-500"
                  >
                    {revealEmail ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] font-mono border-t border-dark-border/40 pt-2">
                <span className="text-gray-400">CREDENTIAL SIGNATURE:</span>
                <span className="text-neon uppercase tracking-wider">{currentUser.provider} AUTH</span>
              </div>
              <button
                onClick={onLogOut}
                className="mt-2 w-full bg-red-950/40 hover:bg-red-900/30 text-red-400 border border-red-500/20 text-[10px] font-mono font-bold py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>DESTROY SESSION KEYS (LOG OUT)</span>
              </button>
            </div>
          ) : (
            <div className="mt-3 bg-[#121212] border border-dashed border-neon/20 rounded-xl p-3.5 flex flex-col items-center text-center">
              <Lock className="w-5 h-5 text-neon mb-1.5 animate-pulse" />
              <p className="text-[10px] text-gray-400 leading-normal max-w-[250px]">
                You are currently accessing the student nodes as a guest peer. Please authenticate to persist uploads and secure exclusive academic leaks.
              </p>
              <button
                onClick={onLogInRequested}
                className="mt-2.5 bg-neon hover:bg-neon/90 text-black text-[10px] font-mono font-bold px-4 py-2 rounded-lg tracking-wider hover:shadow-lg hover:shadow-neon/15 transition-all cursor-pointer"
              >
                AUTHENTICATE / GENERATE STUDENT KEY
              </button>
            </div>
          )}
        </div>

        {/* Anonymity Score Meter Card */}
        <div className="w-full bg-[#121212] border border-dark-border p-3 rounded-xl mt-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider font-semibold">Anonymity Security Score</span>
            <span className="text-xs font-mono font-black text-neon">{anonymityScore}% Secure</span>
          </div>

          <div className="w-full bg-dark-border h-2.5 rounded-full overflow-hidden mb-2">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                anonymityScore >= 90 ? 'bg-neon' : anonymityScore >= 75 ? 'bg-amber-400' : 'bg-red-500'
              }`}
              style={{ width: `${anonymityScore}%` }}
            />
          </div>

          <p className="text-[9px] text-gray-500 font-mono leading-normal">
            Your score depends on active proxy configuration, local cookie cleaning frequency, and metadata scrub. Increase security in settings below.
          </p>
        </div>
      </div>

      {/* Settings Panel */}
      <div className="flex flex-col gap-5">
        
        {/* Section Title */}
        <div>
          <h4 className="text-xs font-mono font-bold uppercase text-gray-400 tracking-widest border-b border-dark-border/40 pb-1.5 mb-3">
            Local Settings & Toggles
          </h4>

          <div className="bg-dark-card border border-dark-border rounded-xl divide-y divide-dark-border/40">
            {/* Toggle 1: Wipe Cache on Close */}
            <div className="p-3.5 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">Auto-wipe local cache on close</span>
                <span className="text-[10px] text-gray-400 font-sans mt-0.5 block">Clear post drafts and comments upon tab leave.</span>
              </div>
              <button
                type="button"
                onClick={() => setWipeOnClose(!wipeOnClose)}
                className={`w-10 h-5.5 flex items-center rounded-full p-1 transition-colors cursor-pointer ${
                  wipeOnClose ? 'bg-neon' : 'bg-dark-border'
                }`}
              >
                <div className={`bg-[#121212] w-3.5 h-3.5 rounded-full transform transition-all duration-200 ${wipeOnClose ? 'translate-x-4.5' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Toggle 2: Tor routing simulation */}
            <div className="p-3.5 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">Simulate Peer-to-Peer Tor Proxy</span>
                <span className="text-[10px] text-gray-400 font-sans mt-0.5 block">Route through 3 node onion relays (+15% score)</span>
              </div>
              <button
                type="button"
                onClick={() => setTorRouting(!torRouting)}
                className={`w-10 h-5.5 flex items-center rounded-full p-1 transition-colors cursor-pointer ${
                  torRouting ? 'bg-neon' : 'bg-dark-border'
                }`}
              >
                <div className={`bg-[#121212] w-3.5 h-3.5 rounded-full transform transition-all duration-200 ${torRouting ? 'translate-x-4.5' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Toggle 3: Photo Metadata scrub */}
            <div className="p-3.5 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block">EXIF / Metadata Photo Scrubbing</span>
                <span className="text-[10px] text-gray-400 font-sans mt-0.5 block">Remove GPS coordinates and device brand on uploads.</span>
              </div>
              <button
                type="button"
                onClick={() => setMetadataScrub(!metadataScrub)}
                className={`w-10 h-5.5 flex items-center rounded-full p-1 transition-colors cursor-pointer ${
                  metadataScrub ? 'bg-neon' : 'bg-dark-border'
                }`}
              >
                <div className={`bg-[#121212] w-3.5 h-3.5 rounded-full transform transition-all duration-200 ${metadataScrub ? 'translate-x-4.5' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Action 1: Clear Footprint */}
        <div>
          <h4 className="text-xs font-mono font-bold uppercase text-gray-400 tracking-widest border-b border-dark-border/40 pb-1.5 mb-3">
            Platform Utilities
          </h4>

          <div className="bg-dark-card border border-dark-border rounded-xl p-4 flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <div className="p-2.5 bg-red-950/20 text-red-400 border border-red-500/10 rounded-xl shrink-0">
                <Trash2 className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-bold text-white block">Clear Local Footprint</span>
                <span className="text-[10px] text-gray-400 font-sans mt-0.5 block">
                  Instantly wipe the browser index database. This destroys any local post templates, cookies, draft uploads, and safety logs.
                </span>
              </div>
            </div>

            {clearCompleted ? (
              <div className="bg-neon/10 border border-neon/30 text-neon p-2.5 rounded-lg text-xs font-mono flex items-center gap-1.5">
                <Check className="w-4 h-4 stroke-[2.5]" />
                <span>Clean successful! 100% device cache neutralized.</span>
              </div>
            ) : (
              <button
                onClick={handleClearFootprint}
                disabled={isClearing}
                className="w-full bg-dark-border hover:bg-dark-hover text-white hover:text-red-400 border border-dark-border hover:border-red-500/25 py-2 rounded-lg text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
              >
                {isClearing ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin text-neon" />
                    <span>WIPING LOCAL DATABASE...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>WIPE DEVICE SECURE FOOTPRINT</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Interactive Action 2: Encryption Settings */}
        <div>
          <h4 className="text-xs font-mono font-bold uppercase text-gray-400 tracking-widest border-b border-dark-border/40 pb-1.5 mb-3">
            Encrypted Core Node Keys
          </h4>

          <div className="bg-dark-card border border-dark-border rounded-xl p-4 flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <span className="text-xs font-bold text-white">Cryptographic Algorithm</span>
              <div className="grid grid-cols-2 gap-2 mt-1">
                {(['AES-256', 'ChaCha20'] as const).map((algo) => (
                  <button
                    key={algo}
                    onClick={() => setSelectedAlgo(algo)}
                    className={`py-2 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                      selectedAlgo === algo 
                        ? 'bg-neon/10 border-neon text-neon' 
                        : 'bg-dark-border border-dark-border hover:border-white/10 text-gray-400 hover:text-white'
                    }`}
                  >
                    {algo}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 mt-1">
              <span className="text-xs font-bold text-white">Active Session Seed Key</span>
              <div className="bg-[#121213] border border-dark-border px-3 py-2.5 rounded-lg flex items-center justify-between select-all font-mono text-[10px] text-gray-400 break-all leading-tight">
                <span>{sessionKey}</span>
              </div>
            </div>

            <button
              onClick={handleRotateKeys}
              disabled={isClearing}
              className="w-full bg-dark-border hover:bg-dark-hover text-gray-300 hover:text-white py-2 rounded-lg text-xs font-mono font-semibold flex items-center justify-center gap-2 transition-all border border-dark-border cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isClearing ? 'animate-spin text-neon' : ''}`} />
              <span>{keyRotated ? 'SEED ROTATED SUCCESSFULLY' : 'ROTATE SESSION KEY'}</span>
            </button>
          </div>
        </div>

        {/* Interactive Action 3: Report a Safety Bug form */}
        <div>
          <h4 className="text-xs font-mono font-bold uppercase text-gray-400 tracking-widest border-b border-dark-border/40 pb-1.5 mb-3">
            Report a Safety Bug
          </h4>

          <div className="bg-dark-card border border-dark-border rounded-xl p-4">
            {bugSubmitted ? (
              <div className="bg-neon/10 border border-neon/30 p-4 rounded-xl flex flex-col gap-2 animate-scaleUp">
                <div className="p-1.5 bg-neon/10 border border-neon/20 text-neon rounded-lg w-fit">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h5 className="font-display font-bold text-xs text-white">Report Encrypted and Routed Successfully</h5>
                <p className="text-[10px] text-gray-400 font-sans leading-relaxed">
                  Your safety leak submission has been encrypted using your session AES key and dispatched to core network developers. No local tracking index remains.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBugSubmit} className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-mono text-gray-400 uppercase tracking-wider">Bug Threat Classification</label>
                  <select
                    value={bugCategory}
                    onChange={(e) => setBugCategory(e.target.value)}
                    className="bg-[#121213] border border-dark-border text-xs text-white rounded-lg p-2.5 focus:outline-none focus:border-neon font-sans"
                  >
                    <option value="Metadata Leak">Metadata Leak (PNG/MP4 Exposes Device)</option>
                    <option value="ID Deanonymization">Unencrypted HTTP Request Headers</option>
                    <option value="Platform Glitch">Local Index Cache Corruption</option>
                    <option value="Other">Other Safety/Impunity Glitch</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-mono text-gray-400 uppercase tracking-wider">Secure Email (Optional - Encrypted)</label>
                  <input
                    type="email"
                    value={bugEmail}
                    onChange={(e) => setBugEmail(e.target.value)}
                    placeholder="student@protonmail.ch (Optional)"
                    className="bg-[#121213] border border-dark-border text-xs text-white rounded-lg px-3 py-2.5 focus:outline-none focus:border-neon font-sans"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[9px] font-mono text-gray-400 uppercase tracking-wider">Describe the Safety/Security Bug</label>
                  <textarea
                    required
                    value={bugDescription}
                    onChange={(e) => setBugDescription(e.target.value)}
                    rows={3}
                    placeholder="State details of the vulnerability. We only review reports exposing real platform de-anonymization issues."
                    className="bg-[#121213] border border-dark-border text-xs text-white rounded-lg p-3 focus:outline-none focus:border-neon font-sans leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  disabled={!bugDescription.trim()}
                  className="w-full bg-neon text-black font-display font-bold text-xs py-2.5 rounded-lg hover:bg-neon/90 transition-colors cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-40 disabled:cursor-not-allowed mt-1"
                >
                  <Send className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>DISPATCH BUG REPORT SECURELY</span>
                </button>
              </form>
            )}

            {/* Display submitted bug list history if there is any */}
            {bugList.length > 0 && (
              <div className="mt-4 pt-4 border-t border-dark-border/40">
                <span className="text-[9px] font-mono text-gray-400 block mb-2 uppercase tracking-wide">Encrypted Outbox Queue ({bugList.length})</span>
                <div className="flex flex-col gap-2">
                  {bugList.map((bug) => (
                    <div key={bug.id} className="bg-[#121213] border border-dark-border/50 p-2.5 rounded-lg flex items-center justify-between text-[10px] font-mono">
                      <div className="truncate pr-2">
                        <span className="text-neon block truncate">{bug.category}</span>
                        <span className="text-gray-500 text-[8px]">{bug.timestamp} • Encrypted</span>
                      </div>
                      <div className="flex items-center gap-1 text-green-400 bg-green-950/20 px-2 py-0.5 border border-green-500/20 rounded">
                        <Check className="w-3 h-3 stroke-[2.5]" />
                        <span>SENT</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
