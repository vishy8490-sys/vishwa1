
import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import TutorApp from './components/TutorApp';
import { User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User>({
    name: '',
    email: '',
    isLoggedIn: false
  });

  const [showAuthModal, setShowAuthModal] = useState<'login' | 'signup' | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({
      name: 'Alex Johnson',
      email: 'alex@example.com',
      isLoggedIn: true
    });
    setShowAuthModal(null);
  };

  const handleLogout = () => {
    setUser({ name: '', email: '', isLoggedIn: false });
  };

  if (user.isLoggedIn) {
    return <TutorApp user={user} onLogout={handleLogout} />;
  }

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <LandingPage 
        onLoginClick={() => setShowAuthModal('login')} 
        onSignupClick={() => setShowAuthModal('signup')} 
      />

      {/* Auth Modal Backdrop */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm transition-all">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative animate-in fade-in zoom-in duration-300">
            <button 
              onClick={() => setShowAuthModal(null)}
              className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <h2 className="text-3xl font-bold font-outfit mb-2">
              {showAuthModal === 'login' ? 'Welcome Back' : 'Join Lumina'}
            </h2>
            <p className="text-slate-500 mb-8">
              {showAuthModal === 'login' 
                ? 'Sign in to continue your learning journey.' 
                : 'Start your personalized AI-powered education today.'}
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              {showAuthModal === 'signup' && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="John Doe" />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                <input type="email" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                <input type="password" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all" placeholder="••••••••" />
              </div>
              <button type="submit" className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 transform transition-all active:scale-95">
                {showAuthModal === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
              <p className="text-slate-500">
                {showAuthModal === 'login' ? "Don't have an account?" : "Already have an account?"}
                <button 
                  onClick={() => setShowAuthModal(showAuthModal === 'login' ? 'signup' : 'login')}
                  className="ml-2 text-indigo-600 font-semibold hover:underline"
                >
                  {showAuthModal === 'login' ? 'Sign Up' : 'Log In'}
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
