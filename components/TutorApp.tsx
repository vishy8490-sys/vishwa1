
import React, { useState, useRef, useEffect } from 'react';
import { User, Message, Subject, SessionState } from '../types';
import { getTutorResponse } from '../services/geminiService';

interface TutorAppProps {
  user: User;
  onLogout: () => void;
}

const TutorApp: React.FC<TutorAppProps> = ({ user, onLogout }) => {
  const [session, setSession] = useState<SessionState>({
    subject: Subject.Mathematics,
    difficulty: 'Beginner',
    messages: [
      {
        id: 'initial',
        role: 'assistant',
        content: `Hi ${user.name.split(' ')[0]}! I'm Lumina, your AI tutor. What would you like to explore in **Mathematics** today? We can start with something specific or I can suggest a topic for your level!`,
        timestamp: Date.now()
      }
    ]
  });

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [session.messages, isTyping]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: Date.now()
    };

    setSession(prev => ({
      ...prev,
      messages: [...prev.messages, userMessage]
    }));
    setInput('');
    setIsTyping(true);

    const aiText = await getTutorResponse(
      [...session.messages, userMessage],
      session.subject,
      session.difficulty
    );

    const assistantMessage: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: aiText,
      timestamp: Date.now()
    };

    setSession(prev => ({
      ...prev,
      messages: [...prev.messages, assistantMessage]
    }));
    setIsTyping(false);
  };

  const changeSubject = (newSubject: Subject) => {
    setSession({
      subject: newSubject,
      difficulty: 'Beginner',
      messages: [
        {
          id: Date.now().toString(),
          role: 'assistant',
          content: `Great! Switching to **${newSubject}**. What specifically would you like to learn about in this field?`,
          timestamp: Date.now()
        }
      ]
    });
  };

  return (
    <div className="flex h-screen bg-slate-50 font-inter">
      {/* Sidebar */}
      <aside className="w-72 glass border-r border-slate-200 hidden lg:flex flex-col p-6">
        <div className="flex items-center space-x-3 mb-10">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold">L</span>
          </div>
          <span className="text-xl font-bold font-outfit text-slate-800">Lumina</span>
        </div>

        <div className="flex-1 space-y-8">
          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Core Subjects</h3>
            <div className="space-y-1">
              {Object.values(Subject).map((subj) => (
                <button
                  key={subj}
                  onClick={() => changeSubject(subj)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                    session.subject === subj 
                    ? 'bg-indigo-50 text-indigo-700 shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-sm font-semibold">{subj}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Progress</h3>
            <div className="bg-white p-4 rounded-2xl border border-slate-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-slate-600">Daily Goal</span>
                <span className="text-xs font-bold text-indigo-600">75%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-indigo-500"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto pt-6 border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img src={`https://picsum.photos/seed/${user.name}/100/100`} className="w-10 h-10 rounded-full" alt="" />
            <div className="text-sm">
              <p className="font-bold text-slate-800 leading-none mb-1">{user.name}</p>
              <p className="text-slate-400 text-xs">Pro Student</p>
            </div>
          </div>
          <button onClick={onLogout} className="text-slate-400 hover:text-red-500 transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="px-8 py-5 border-b border-slate-200 bg-white/80 backdrop-blur-sm flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-bold text-slate-800 font-outfit">{session.subject} Session</h2>
            <div className="px-3 py-1 bg-slate-100 text-slate-500 text-xs font-bold rounded-full">{session.difficulty}</div>
          </div>
          <div className="flex space-x-2">
            <button className="p-2 text-slate-400 hover:text-indigo-600 transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" /></svg></button>
            <button className="px-4 py-2 bg-indigo-50 text-indigo-700 text-sm font-bold rounded-xl hover:bg-indigo-100 transition-colors">End Session</button>
          </div>
        </header>

        {/* Chat Area */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 scroll-smooth">
          {session.messages.map((m) => (
            <div 
              key={m.id} 
              className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}
            >
              <div className={`flex max-w-[85%] lg:max-w-2xl ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`flex-shrink-0 w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm ${
                  m.role === 'user' ? 'bg-indigo-600 text-white ml-3' : 'bg-white text-indigo-600 mr-3'
                }`}>
                  {m.role === 'user' ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" strokeWidth="2" /></svg>
                  ) : (
                    <span className="font-bold">L</span>
                  )}
                </div>
                <div className={`p-5 rounded-3xl text-sm leading-relaxed shadow-sm ${
                  m.role === 'user' 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-white border border-slate-100 text-slate-700'
                }`}>
                  {m.content.split('\n').map((line, i) => (
                    <p key={i} className={i > 0 ? 'mt-2' : ''}>
                      {line.startsWith('**') ? <strong>{line.replace(/\*\*/g, '')}</strong> : line}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-center space-x-2 bg-white border border-slate-100 px-6 py-4 rounded-full shadow-sm">
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-8 bg-white border-t border-slate-200">
          <form onSubmit={handleSendMessage} className="max-w-4xl mx-auto flex items-center space-x-4 bg-slate-50 border border-slate-200 rounded-3xl p-2 focus-within:ring-2 ring-indigo-500/20 transition-all">
            <button type="button" className="p-3 text-slate-400 hover:text-indigo-600 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
            </button>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={`Ask a question about ${session.subject}...`}
              className="flex-1 bg-transparent py-4 px-2 outline-none text-slate-800 placeholder-slate-400"
            />
            <button 
              type="submit" 
              disabled={!input.trim() || isTyping}
              className={`p-3 rounded-2xl transition-all ${
                input.trim() && !isTyping 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                : 'bg-slate-200 text-slate-400'
              }`}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
            </button>
          </form>
          <p className="text-center text-[10px] text-slate-400 mt-4 uppercase tracking-widest font-bold">
            Powered by Lumina AI Engine · Gemini Flash
          </p>
        </div>
      </main>
    </div>
  );
};

export default TutorApp;
