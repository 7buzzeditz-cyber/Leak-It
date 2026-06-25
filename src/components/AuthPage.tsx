import React, { useState, useEffect } from 'react';
import { 
  Lock, 
  Mail, 
  User, 
  RefreshCw, 
  Check, 
  AlertCircle, 
  ArrowRight, 
  Chrome, 
  Sparkles, 
  Eye, 
  EyeOff, 
  CheckCircle,
  ShieldAlert,
  Loader2
} from 'lucide-react';
import { hashPassword, generateSessionToken, generateStudentAlias } from '../utils/crypto';
import { UserAccount, UserSession } from '../types';

interface AuthPageProps {
  onAuthSuccess: (session: UserSession) => void;
  onSkipAuth: () => void;
}

export default function AuthPage({ onAuthSuccess, onSkipAuth }: AuthPageProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [alias, setAlias] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Google OAuth Simulation state
  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleStep, setGoogleStep] = useState<'choose' | 'loading' | 'success'>('choose');
  const [selectedGoogleAccount, setSelectedGoogleAccount] = useState('');

  // Password Validation states
  const [passFeedback, setPassFeedback] = useState({
    length: false,
    number: false,
    special: false
  });

  // Handle password change to compute strength
  useEffect(() => {
    setPassFeedback({
      length: password.length >= 8,
      number: /\d/.test(password),
      special: /[^A-Za-z0-9]/.test(password)
    });
  }, [password]);

  // Compute overall password strength score (0 to 3)
  const passwordStrengthScore = Object.values(passFeedback).filter(Boolean).length;

  // Initialize/Regenerate anonymous alias
  const handleRegenerateAlias = () => {
    setAlias(generateStudentAlias());
  };

  useEffect(() => {
    if (isSignUp) {
      handleRegenerateAlias();
    }
  }, [isSignUp]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    if (!email.trim() || !password.trim()) {
      setError('Please fill out all fields.');
      setIsLoading(false);
      return;
    }

    if (isSignUp && password.length < 8) {
      setError('Password must be at least 8 characters long for whistleblower protection.');
      setIsLoading(false);
      return;
    }

    try {
      // Load existing secure user database from localStorage
      const savedUsersRaw = localStorage.getItem('leak_it_users');
      const users: UserAccount[] = savedUsersRaw ? JSON.parse(savedUsersRaw) : [];

      const pwdHash = await hashPassword(password);

      if (isSignUp) {
        // Sign-Up Flow
        const emailExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
        if (emailExists) {
          setError('This email has already registered on our node. Try logging in.');
          setIsLoading(false);
          return;
        }

        const newAccount: UserAccount = {
          email: email.toLowerCase(),
          passwordHash: pwdHash,
          alias: alias || generateStudentAlias(),
          createdAt: new Date().toISOString()
        };

        users.push(newAccount);
        localStorage.setItem('leak_it_users', JSON.stringify(users));

        // Create Session
        const session: UserSession = {
          email: newAccount.email,
          alias: newAccount.alias,
          token: generateSessionToken(),
          provider: 'email'
        };

        setTimeout(() => {
          setIsLoading(false);
          onAuthSuccess(session);
        }, 1200);

      } else {
        // Sign-In Flow
        const matchedUser = users.find(
          u => u.email.toLowerCase() === email.toLowerCase() && u.passwordHash === pwdHash
        );

        if (!matchedUser) {
          setError('Invalid email or secure key credentials. Please double check.');
          setIsLoading(false);
          return;
        }

        const session: UserSession = {
          email: matchedUser.email,
          alias: matchedUser.alias,
          token: generateSessionToken(),
          provider: 'email'
        };

        setTimeout(() => {
          setIsLoading(false);
          onAuthSuccess(session);
        }, 1000);
      }

    } catch (err) {
      setError('Cryptographic authentication failed. Local module error.');
      setIsLoading(false);
    }
  };

  // Google Sign-in simulation
  const handleGoogleClick = () => {
    setError(null);
    setShowGoogleModal(true);
    setGoogleStep('choose');
  };

  const handleSelectGoogleAccount = (gmail: string, mockName: string) => {
    setSelectedGoogleAccount(gmail);
    setGoogleStep('loading');

    // Simulate OAuth handshakes
    setTimeout(() => {
      setGoogleStep('success');

      // Create Session
      const googleSession: UserSession = {
        email: gmail,
        alias: mockName,
        token: generateSessionToken(),
        provider: 'google'
      };

      setTimeout(() => {
        setShowGoogleModal(false);
        onAuthSuccess(googleSession);
      }, 1000);
    }, 1800);
  };

  return (
    <div className="min-h-[calc(100vh-60px)] flex flex-col items-center justify-center p-4 bg-[#121212] font-sans">
      <div className="w-full max-w-md bg-dark-card border border-dark-border rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        
        {/* Neon accent effects */}
        <div className="absolute -top-20 -left-20 w-40 h-40 bg-neon/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-neon/5 rounded-full blur-3xl pointer-events-none" />

        {/* Branding header */}
        <div className="text-center mb-6">
          <div className="relative inline-flex items-center justify-center w-12 h-12 bg-neon rounded-xl -rotate-12 hover:rotate-0 duration-300 shadow-xl shadow-neon/10 mb-3">
            <span className="text-black font-display font-black text-2xl italic">L</span>
          </div>
          <h2 className="font-display font-black text-xl tracking-wider text-white">
            leak<span className="text-neon">it</span> SECURE ACCESS
          </h2>
          <p className="text-[11px] text-gray-500 font-mono tracking-wider uppercase mt-1">
            Zero-knowledge student network
          </p>
        </div>

        {/* Info notice about zero storage log */}
        <div className="mb-5 bg-neon/5 border border-neon/15 p-3 rounded-xl flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-neon shrink-0 mt-0.5" />
          <p className="text-[10px] text-gray-400 leading-normal">
            Your connection is secure. We use client-side password hashing. Your plain-text credentials never touch any database.
          </p>
        </div>

        {/* Main Error display */}
        {error && (
          <div className="mb-4 bg-red-950/20 border border-red-500/30 p-3 rounded-xl flex items-start gap-2.5 text-red-400 text-xs font-mono animate-shake">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
          
          {/* Email field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Student Node Email</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                <Mail className="w-4 h-4" />
              </span>
              <input 
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="university-id@student.edu"
                className="w-full bg-[#121213] border border-dark-border text-xs text-white rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-neon placeholder:text-gray-500 transition-colors font-sans"
              />
            </div>
          </div>

          {/* Anonymous Alias fields - only on sign-up */}
          {isSignUp && (
            <div className="flex flex-col gap-1.5 animate-fadeIn">
              <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Generated Anonymous Alias</label>
              <div className="relative flex gap-2">
                <div className="relative flex-1">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                    <User className="w-4 h-4" />
                  </span>
                  <input 
                    type="text"
                    required
                    value={alias}
                    onChange={(e) => setAlias(e.target.value)}
                    placeholder="Generative pseudonym"
                    className="w-full bg-[#121213] border border-dark-border text-xs text-white rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-neon font-mono text-neon font-bold"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleRegenerateAlias}
                  className="bg-dark-border hover:bg-dark-hover border border-dark-border rounded-xl px-3 hover:text-neon transition-colors"
                  title="Generate safe alias"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>
              <span className="text-[9px] text-gray-500 font-mono mt-0.5 leading-none block">
                This is the name other students will see. Your real email is strictly confidential.
              </span>
            </div>
          )}

          {/* Password field */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Secret Vault Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gray-500">
                <Lock className="w-4 h-4" />
              </span>
              <input 
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-[#121213] border border-dark-border text-xs text-white rounded-xl pl-10 pr-10 py-3 focus:outline-none focus:border-neon placeholder:text-gray-500 transition-colors font-sans"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-500 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* Live Password Strength Meter for registration */}
            {isSignUp && password.length > 0 && (
              <div className="mt-2 p-2 bg-[#121213] border border-dark-border rounded-lg animate-fadeIn">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[9px] font-mono text-gray-500">Node Encryption strength:</span>
                  <span className={`text-[9px] font-mono font-bold uppercase ${
                    passwordStrengthScore === 3 ? 'text-green-400' : passwordStrengthScore === 2 ? 'text-amber-400' : 'text-red-500'
                  }`}>
                    {passwordStrengthScore === 3 ? 'Ultra Safe' : passwordStrengthScore === 2 ? 'Moderate Protection' : 'Vulnerable'}
                  </span>
                </div>
                {/* Visual meter blocks */}
                <div className="grid grid-cols-3 gap-1">
                  <div className={`h-1 rounded-full ${password.length >= 8 ? 'bg-red-500' : 'bg-dark-border'}`} />
                  <div className={`h-1 rounded-full ${passwordStrengthScore >= 2 ? 'bg-amber-400' : 'bg-dark-border'}`} />
                  <div className={`h-1 rounded-full ${passwordStrengthScore === 3 ? 'bg-green-400' : 'bg-dark-border'}`} />
                </div>
                
                {/* Checklist criteria */}
                <div className="grid grid-cols-1 gap-1 mt-2">
                  <div className="flex items-center gap-1.5 text-[8px] font-mono text-gray-400">
                    <div className={`w-3 h-3 rounded-full flex items-center justify-center text-[7px] ${passFeedback.length ? 'bg-green-500/20 text-green-400 border border-green-500/20' : 'bg-dark-border'}`}>
                      {passFeedback.length ? <Check className="w-2.5 h-2.5" /> : '•'}
                    </div>
                    <span>At least 8 characters</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[8px] font-mono text-gray-400">
                    <div className={`w-3 h-3 rounded-full flex items-center justify-center text-[7px] ${passFeedback.number ? 'bg-green-500/20 text-green-400 border border-green-500/20' : 'bg-dark-border'}`}>
                      {passFeedback.number ? <Check className="w-2.5 h-2.5" /> : '•'}
                    </div>
                    <span>Contains numbers (0-9)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[8px] font-mono text-gray-400">
                    <div className={`w-3 h-3 rounded-full flex items-center justify-center text-[7px] ${passFeedback.special ? 'bg-green-500/20 text-green-400 border border-green-500/20' : 'bg-dark-border'}`}>
                      {passFeedback.special ? <Check className="w-2.5 h-2.5" /> : '•'}
                    </div>
                    <span>Contains special characters</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-neon text-black font-display font-bold text-sm py-3.5 rounded-xl hover:bg-neon/90 shadow-lg shadow-neon/15 hover:shadow-neon/25 transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 mt-2 active:scale-95 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>ESTABLISHING SECURE HANDSHAKE...</span>
              </>
            ) : (
              <>
                <span>{isSignUp ? 'Generate Key & Secure Join' : 'Decrypt Vault & Enter'}</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </>
            )}
          </button>
        </form>

        {/* Separator */}
        <div className="relative flex py-4 items-center">
          <div className="flex-grow border-t border-dark-border/40"></div>
          <span className="flex-shrink mx-4 text-[9px] font-mono text-gray-500 uppercase tracking-widest">Or authenticate via</span>
          <div className="flex-grow border-t border-dark-border/40"></div>
        </div>

        {/* Google OAuth Login Button */}
        <button
          onClick={handleGoogleClick}
          className="w-full bg-dark-border hover:bg-dark-hover hover:text-white text-gray-300 font-sans text-xs font-semibold py-3.5 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-2 border border-dark-border"
        >
          <Chrome className="w-4 h-4 text-red-400" />
          <span>Sign In with Student Google Account</span>
        </button>

        {/* Mode Toggle footer links */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-dark-border/40 text-xs">
          <button
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError(null);
            }}
            className="text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            {isSignUp ? (
              <span>Already registered? <strong className="text-neon">Log In</strong></span>
            ) : (
              <span>New student whistleblower? <strong className="text-neon">Sign Up</strong></span>
            )}
          </button>

          <button
            onClick={onSkipAuth}
            className="text-gray-500 hover:text-white underline font-mono text-[10px] uppercase tracking-wider cursor-pointer"
          >
            Skip to feed &rarr;
          </button>
        </div>

      </div>

      {/* SECURE GOOGLE LOGIN POPUP OVERLAY */}
      {showGoogleModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white text-gray-800 rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl flex flex-col font-sans animate-scaleUp">
            
            {/* Google Brand Bar */}
            <div className="p-5 border-b border-gray-100 flex flex-col items-center gap-3">
              <svg className="w-8 h-8" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l3.227-3.11C18.422 1.832 15.602 1 12.24 1 6.136 1 1.2 5.927 1.2 12s4.936 11 11.04 11c6.37 0 10.6-4.484 10.6-10.8 0-.726-.076-1.285-.173-1.915H12.24z"/>
              </svg>
              <h4 className="font-semibold text-lg text-gray-900 leading-tight">Sign in with Google</h4>
              <p className="text-xs text-gray-500 text-center">to complete secure verification on <span className="font-bold text-gray-800">Leak It Node</span></p>
            </div>

            {/* Steps */}
            <div className="p-6">
              {googleStep === 'choose' && (
                <div className="flex flex-col gap-3">
                  <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider block mb-1">Choose your student account</span>
                  
                  {/* Account options */}
                  <button
                    onClick={() => handleSelectGoogleAccount('dean.student@stanford.edu', 'StanfordWhistle_841')}
                    className="w-full text-left p-3 border border-gray-200 hover:bg-gray-50 hover:border-gray-300 rounded-xl flex items-center gap-3 cursor-pointer transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#8c1515] text-white flex items-center justify-center font-bold text-xs">
                      S
                    </div>
                    <div>
                      <span className="font-semibold text-xs text-gray-900 block">Dean Whistleblower</span>
                      <span className="text-[10px] text-gray-500">dean.student@stanford.edu</span>
                    </div>
                  </button>

                  <button
                    onClick={() => handleSelectGoogleAccount('alex.junior@mit.edu', 'TechInsider_921')}
                    className="w-full text-left p-3 border border-gray-200 hover:bg-gray-50 hover:border-gray-300 rounded-xl flex items-center gap-3 cursor-pointer transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#a31f34] text-white flex items-center justify-center font-bold text-xs">
                      M
                    </div>
                    <div>
                      <span className="font-semibold text-xs text-gray-900 block">Alex Chen (MIT Insider)</span>
                      <span className="text-[10px] text-gray-500">alex.junior@mit.edu</span>
                    </div>
                  </button>

                  <button
                    onClick={() => handleSelectGoogleAccount('anon.scholar@cam.ac.uk', 'CantabShield_742')}
                    className="w-full text-left p-3 border border-gray-200 hover:bg-gray-50 hover:border-gray-300 rounded-xl flex items-center gap-3 cursor-pointer transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-[#003b46] text-white flex items-center justify-center font-bold text-xs">
                      C
                    </div>
                    <div>
                      <span className="font-semibold text-xs text-gray-900 block">Anonymous Scholar</span>
                      <span className="text-[10px] text-gray-500">anon.scholar@cam.ac.uk</span>
                    </div>
                  </button>

                  <div className="text-center mt-3">
                    <button
                      type="button"
                      onClick={() => setShowGoogleModal(false)}
                      className="text-xs text-blue-600 hover:underline hover:text-blue-700 cursor-pointer"
                    >
                      Cancel Google Authentication
                    </button>
                  </div>
                </div>
              )}

              {googleStep === 'loading' && (
                <div className="flex flex-col items-center justify-center py-8 gap-4">
                  {/* Google style colored spinner */}
                  <div className="relative w-12 h-12">
                    <div className="absolute inset-0 rounded-full border-4 border-gray-100" />
                    <div className="absolute inset-0 rounded-full border-4 border-t-blue-500 border-r-red-500 border-b-green-500 border-l-amber-500 animate-spin" />
                  </div>
                  <div className="text-center">
                    <span className="font-semibold text-sm text-gray-800 block">Routing secure Google OAuth</span>
                    <span className="text-xs text-gray-500 font-mono mt-1 block">Performing cryptographic token exchange...</span>
                  </div>
                </div>
              )}

              {googleStep === 'success' && (
                <div className="flex flex-col items-center justify-center py-6 gap-3 text-center">
                  <div className="p-2.5 bg-green-100 text-green-600 rounded-full animate-bounce">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="font-bold text-sm text-gray-900 block">Connected Securely</span>
                    <span className="text-xs text-gray-500 block mt-1">Routing session token back to application.</span>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom terms */}
            <div className="bg-gray-50 px-6 py-4 text-[10px] text-gray-400 text-center leading-normal border-t border-gray-100">
              Before continuing, Google will share your email address and profile name with Leak It. This node automatically hashes and scrambles this profile info.
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
