
import React from 'react';

interface LandingPageProps {
  onLoginClick: () => void;
  onSignupClick: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onLoginClick, onSignupClick }) => {
  return (
    <div className="hero-gradient">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 glass border-b border-slate-200/50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className="text-2xl font-bold font-outfit text-slate-800 tracking-tight">Lumina</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-indigo-600 transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-indigo-600 transition-colors">How it Works</a>
            <a href="#pricing" className="hover:text-indigo-600 transition-colors">Pricing</a>
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={onLoginClick}
              className="text-slate-600 font-medium hover:text-indigo-600 transition-colors px-4 py-2"
            >
              Log In
            </button>
            <button 
              onClick={onSignupClick}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-full font-semibold shadow-lg shadow-indigo-200 transition-all hover:scale-105"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-20 lg:py-32 max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center space-x-2 bg-indigo-50 border border-indigo-100 rounded-full px-4 py-1.5 text-indigo-700 text-sm font-semibold">
            <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></span>
            <span>AI-Powered Learning for 2025</span>
          </div>
          <h1 className="text-5xl lg:text-7xl font-bold font-outfit text-slate-900 leading-[1.1]">
            Master Any Subject with your <span className="gradient-text">Private AI Tutor.</span>
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
            Lumina adapts to your learning style, simplifies complex concepts using the Feynman technique, and helps you achieve academic excellence 10x faster.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button onClick={onSignupClick} className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg shadow-xl hover:bg-slate-800 transition-all transform hover:-translate-y-1">
              Start Learning Now
            </button>
            <button className="px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-2xl font-bold text-lg shadow-sm hover:bg-slate-50 transition-all">
              Watch Demo
            </button>
          </div>
          <div className="flex items-center space-x-4 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img 
                  key={i} 
                  src={`https://picsum.photos/seed/${i + 10}/100/100`} 
                  className="w-10 h-10 rounded-full border-2 border-white object-cover" 
                  alt="User avatar" 
                />
              ))}
            </div>
            <p className="text-sm text-slate-500">
              <span className="text-indigo-600 font-bold">20,000+</span> students learning with Lumina
            </p>
          </div>
        </div>
        
        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500/20 to-pink-500/20 blur-3xl rounded-full"></div>
          <img 
            src="https://picsum.photos/seed/edu/800/600" 
            alt="AI Tutoring interface" 
            className="relative rounded-3xl shadow-2xl border border-white/50 object-cover w-full h-[500px]"
          />
          <div className="absolute -bottom-10 -left-10 glass p-6 rounded-2xl shadow-xl max-w-xs animate-bounce-slow">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="font-bold text-slate-800">Concept Mastered!</span>
            </div>
            <p className="text-sm text-slate-600">You've successfully explained Quantum Entanglement in your own words.</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white py-24 px-6">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold font-outfit text-slate-900 mb-4">Everything you need to excel</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Lumina combines cutting-edge AI with proven pedagogical methods to create the ultimate learning experience.</p>
        </div>
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Feynman Technique",
              desc: "Learn by explaining. Our AI challenges you to simplify concepts until they click.",
              icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
              color: "bg-blue-50 text-blue-600"
            },
            {
              title: "Adaptive Learning",
              desc: "The difficulty adjusts in real-time based on your progress and confidence levels.",
              icon: "M13 10V3L4 14h7v7l9-11h-7z",
              color: "bg-purple-50 text-purple-600"
            },
            {
              title: "24/7 Availability",
              desc: "Late-night study session? Lumina is always awake and ready to help.",
              icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
              color: "bg-pink-50 text-pink-600"
            }
          ].map((feature, i) => (
            <div key={i} className="p-8 rounded-3xl border border-slate-100 hover:border-indigo-100 transition-all hover:shadow-xl group">
              <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={feature.icon} />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Social Proof */}
      <section className="bg-slate-50 py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">Trusted by students from</h2>
            <div className="flex space-x-8 opacity-40 grayscale hover:grayscale-0 transition-all">
                <span className="font-bold text-xl">Stanford</span>
                <span className="font-bold text-xl">MIT</span>
                <span className="font-bold text-xl">Harvard</span>
                <span className="font-bold text-xl">Oxford</span>
            </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-8 md:mb-0">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">L</span>
            </div>
            <span className="text-xl font-bold font-outfit text-white tracking-tight">Lumina</span>
          </div>
          <p className="text-sm">© 2024 Lumina AI Technologies. All rights reserved.</p>
          <div className="flex space-x-6 mt-8 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
