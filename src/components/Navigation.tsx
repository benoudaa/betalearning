import React, { useState } from 'react';
import { UserRole } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { AuthModal } from './auth/AuthModal';
import { Button } from './ui/button';

interface NavigationProps {
  userRole: UserRole | null;
  currentView: string;
  onNavigate: (view: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ userRole, currentView, onNavigate }) => {
  const { user, profile, signOut } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');

  const handleSignOut = async () => {
    await signOut();
    onNavigate('home');
  };

  return (
    <>
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent cursor-pointer" onClick={() => onNavigate('home')}>
                BetaPrimeLearn
              </h1>
            </div>
            
            <div className="flex items-center gap-6">
              {userRole && (
                <>
                  <button 
                    onClick={() => onNavigate('home')}
                    className={`font-semibold transition-colors ${currentView === 'home' ? 'text-orange-500' : 'text-gray-600 hover:text-orange-500'}`}
                  >
                    Home
                  </button>
                  <button 
                    onClick={() => onNavigate('courses')}
                    className={`font-semibold transition-colors ${currentView === 'courses' ? 'text-orange-500' : 'text-gray-600 hover:text-orange-500'}`}
                  >
                    Courses
                  </button>
                  {userRole === 'teacher' && (
                    <button 
                      onClick={() => onNavigate('dashboard')}
                      className={`font-semibold transition-colors ${currentView === 'dashboard' ? 'text-orange-500' : 'text-gray-600 hover:text-orange-500'}`}
                    >
                      Dashboard
                    </button>
                  )}
                  <button 
                    onClick={() => onNavigate('teachers')}
                    className={`font-semibold transition-colors ${currentView === 'teachers' ? 'text-orange-500' : 'text-gray-600 hover:text-orange-500'}`}
                  >
                    Teachers
                  </button>
                </>
              )}
              
              {user && profile ? (
                <div className="flex items-center gap-4">
                  <button onClick={() => onNavigate('profile')} className="flex items-center gap-2 hover:opacity-80">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-yellow-400 flex items-center justify-center text-white font-bold">
                      {profile.avatar_url ? (
                        <img src={profile.avatar_url} alt="" className="w-full h-full rounded-full object-cover" />
                      ) : (
                        profile.full_name?.[0] || profile.email[0].toUpperCase()
                      )}
                    </div>
                  </button>
                  <Button variant="outline" size="sm" onClick={handleSignOut}>Sign Out</Button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => { setAuthView('login'); setShowAuthModal(true); }}>
                    Sign In
                  </Button>
                  <Button size="sm" onClick={() => { setAuthView('signup'); setShowAuthModal(true); }}>
                    Sign Up
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>
      
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} defaultView={authView} />
    </>
  );
};

export default Navigation;

