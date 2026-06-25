import { useState, useEffect } from 'react';
import Header from './components/Header';
import BottomNavBar from './components/BottomNavBar';
import HomePage from './components/HomePage';
import SearchPage from './components/SearchPage';
import VideoPage from './components/VideoPage';
import UploadPage from './components/UploadPage';
import ProfilePage from './components/ProfilePage';
import AuthPage from './components/AuthPage';
import { INITIAL_LEAK_ITEMS, INITIAL_VIDEO_LEAKS } from './data';
import { LeakItem, VideoLeakItem, Comment, UserSession } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [anonymityScore, setAnonymityScore] = useState<number>(95);

  const [currentUser, setCurrentUser] = useState<UserSession | null>(() => {
    const saved = localStorage.getItem('leak_it_session');
    return saved ? JSON.parse(saved) : null;
  });

  const [showAuthPage, setShowAuthPage] = useState<boolean>(() => {
    const saved = localStorage.getItem('leak_it_session');
    return !saved;
  });

  const handleAuthSuccess = (session: UserSession) => {
    setCurrentUser(session);
    localStorage.setItem('leak_it_session', JSON.stringify(session));
    setShowAuthPage(false);
  };

  const handleLogOut = () => {
    setCurrentUser(null);
    localStorage.removeItem('leak_it_session');
  };
  
  // Persistent or initial component state
  const [leakItems, setLeakItems] = useState<LeakItem[]>(() => {
    const saved = localStorage.getItem('leak_it_posts');
    return saved ? JSON.parse(saved) : INITIAL_LEAK_ITEMS;
  });

  const [videoLeaks, setVideoLeaks] = useState<VideoLeakItem[]>(() => {
    const saved = localStorage.getItem('leak_it_videos');
    return saved ? JSON.parse(saved) : INITIAL_VIDEO_LEAKS;
  });

  // Save to localStorage whenever items change
  useEffect(() => {
    localStorage.setItem('leak_it_posts', JSON.stringify(leakItems));
  }, [leakItems]);

  useEffect(() => {
    localStorage.setItem('leak_it_videos', JSON.stringify(videoLeaks));
  }, [videoLeaks]);

  // Social Feed Handlers
  const handleUpvote = (id: string) => {
    setLeakItems(prev => prev.map(item => {
      if (item.id === id) {
        const alreadyUpvoted = item.hasUpvoted;
        return {
          ...item,
          hasUpvoted: !alreadyUpvoted,
          upvotes: alreadyUpvoted ? item.upvotes - 1 : item.upvotes + 1
        };
      }
      return item;
    }));
  };

  const handleAddComment = (leakId: string, text: string, username: string, badge: string) => {
    const newComment: Comment = {
      id: `comment-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      user: username,
      timestamp: 'Just now',
      text,
      anonymityBadge: badge
    };

    setLeakItems(prev => prev.map(item => {
      if (item.id === leakId) {
        return {
          ...item,
          comments: [newComment, ...item.comments]
        };
      }
      return item;
    }));
  };

  // Video Feed Handlers
  const handleUpvoteVideo = (id: string) => {
    setVideoLeaks(prev => prev.map(video => {
      if (video.id === id) {
        const alreadyUpvoted = video.hasUpvoted;
        return {
          ...video,
          hasUpvoted: !alreadyUpvoted,
          upvotes: alreadyUpvoted ? video.upvotes - 1 : video.upvotes + 1
        };
      }
      return video;
    }));
  };

  const handleAddVideoComment = (videoId: string, text: string, username: string, badge: string) => {
    const newComment: Comment = {
      id: `vcomment-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      user: username,
      timestamp: 'Just now',
      text,
      anonymityBadge: badge
    };

    setVideoLeaks(prev => prev.map(video => {
      if (video.id === videoId) {
        return {
          ...video,
          comments: [newComment, ...video.comments]
        };
      }
      return video;
    }));
  };

  const handleFlagVideo = (videoId: string, reason: string) => {
    console.log(`SECURE SYSTEM LOG: video ${videoId} flagged for: "${reason}". Anonymized audit logs updated.`);
  };

  // Create/Publish Handlers
  const handlePublish = (newLeakDetails: Omit<LeakItem, 'id' | 'timestamp' | 'upvotes' | 'hasUpvoted' | 'comments' | 'shares' | 'verified'>) => {
    const newLeak: LeakItem = {
      id: `leak-${Date.now()}`,
      title: newLeakDetails.title,
      description: newLeakDetails.description,
      category: newLeakDetails.category,
      user: newLeakDetails.user,
      userBadge: newLeakDetails.userBadge,
      timestamp: 'Just now',
      upvotes: 1,
      hasUpvoted: true,
      comments: [],
      shares: 0,
      verified: false,
      mediaUrl: newLeakDetails.mediaUrl,
      mediaType: newLeakDetails.mediaType,
      anonymityScore: newLeakDetails.anonymityScore
    };

    setLeakItems(prev => [newLeak, ...prev]);
    setActiveTab('home'); // Instantly redirect to social feed home page
  };

  // Helper page navigation to profile settings
  const handleGoToProfile = () => {
    setActiveTab('profile');
  };

  const handleUpdateAnonymityScore = (score: number) => {
    setAnonymityScore(score);
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white flex flex-col font-sans select-none antialiased">
      {showAuthPage ? (
        <AuthPage 
          onAuthSuccess={handleAuthSuccess} 
          onSkipAuth={() => setShowAuthPage(false)} 
        />
      ) : (
        <>
          {/* Top sticky branding header */}
          <Header 
            onGoToProfile={handleGoToProfile} 
            anonymityScore={anonymityScore} 
            currentUser={currentUser}
            onLogInRequested={() => setShowAuthPage(true)}
          />

          {/* Main Container */}
          <main className="flex-1 w-full max-w-5xl mx-auto overflow-y-auto no-scrollbar">
            {activeTab === 'home' && (
              <HomePage 
                leakItems={leakItems} 
                onUpvote={handleUpvote} 
                onAddComment={handleAddComment}
                onNavigateToUpload={() => setActiveTab('upload')}
                anonymityScore={anonymityScore}
                currentUser={currentUser}
              />
            )}
            
            {activeTab === 'search' && (
              <SearchPage 
                leakItems={leakItems} 
                onUpvote={handleUpvote} 
                onAddComment={handleAddComment} 
              />
            )}

            {activeTab === 'upload' && (
              <UploadPage 
                onPublish={handlePublish} 
                currentUser={currentUser}
              />
            )}

            {activeTab === 'video' && (
              <VideoPage 
                videoLeaks={videoLeaks} 
                onUpvoteVideo={handleUpvoteVideo} 
                onAddVideoComment={handleAddVideoComment} 
                onFlagVideo={handleFlagVideo} 
              />
            )}

            {activeTab === 'profile' && (
              <ProfilePage 
                anonymityScore={anonymityScore} 
                onUpdateAnonymityScore={handleUpdateAnonymityScore} 
                currentUser={currentUser}
                onLogOut={handleLogOut}
                onLogInRequested={() => setShowAuthPage(true)}
              />
            )}
          </main>

          {/* Persistent Bottom Tab bar */}
          <BottomNavBar 
            activeTab={activeTab} 
            onTabChange={setActiveTab} 
          />
        </>
      )}
    </div>
  );
}
