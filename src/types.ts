export interface Comment {
  id: string;
  user: string;
  timestamp: string;
  text: string;
  anonymityBadge: string;
}

export interface LeakItem {
  id: string;
  title: string;
  description: string;
  category: 'Exam Leaks' | 'Infrastructure Failure' | 'Grading Scams' | 'Faculty Shortages' | string;
  user: string;
  userBadge: string;
  timestamp: string;
  upvotes: number;
  hasUpvoted: boolean;
  comments: Comment[];
  shares: number;
  mediaUrl?: string;
  mediaType?: 'image' | 'video';
  verified: boolean;
  anonymityScore?: number;
}

export interface SafetyBugReport {
  id: string;
  email?: string;
  category: string;
  description: string;
  timestamp: string;
}

export interface UserAccount {
  email: string;
  passwordHash: string;
  alias: string;
  createdAt: string;
}

export interface UserSession {
  email: string;
  alias: string;
  token: string;
  provider: 'email' | 'google';
}

export interface VideoLeakItem {
  id: string;
  title: string;
  description: string;
  category: string;
  user: string;
  userBadge: string;
  timestamp: string;
  upvotes: number;
  hasUpvoted: boolean;
  videoUrl?: string;
  thumbnailUrl: string;
  commentsCount: number;
  comments: Comment[];
  verified: boolean;
  shares: number;
}
