/**
 * Cryptographic utilities for secure local student authentication
 */

/**
 * Generates a SHA-256 hash string for password security
 */
export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  
  try {
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  } catch (error) {
    // Fallback simple hash for older runtimes if any
    let hash = 0;
    for (let i = 0; i < password.length; i++) {
      const char = password.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash;
    }
    return 'fallback-' + Math.abs(hash).toString(16);
  }
}

/**
 * Generates a random cryptographic token for session management
 */
export function generateSessionToken(): string {
  const array = new Uint8Array(16);
  crypto.getRandomValues(array);
  return Array.from(array, b => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Generates a randomized student whistleblower alias
 */
export function generateStudentAlias(): string {
  const adjectives = [
    'Silent', 'Ghost', 'Shadow', 'Incognito', 'Cipher', 
    'Secure', 'Crypto', 'Vigilant', 'Covert', 'Masked', 
    'Phantom', 'Unknown', 'Candid', 'Skeptical', 'Bold'
  ];
  const nouns = [
    'Student', 'Whistle', 'Intel', 'Scribe', 'Agent', 
    'Watcher', 'Observer', 'Reporter', 'Insider', 'Scholar', 
    'Sophomore', 'Alumnus', 'Freshman', 'Graduate', 'Source'
  ];
  
  const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const num = Math.floor(Math.random() * 900) + 100;
  
  return `${adj}${noun}_${num}`;
}
