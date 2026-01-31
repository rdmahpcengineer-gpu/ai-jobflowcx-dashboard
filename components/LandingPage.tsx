
import React, { useState } from 'react';

interface LandingPageProps {
  onLogin: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-white selection:bg-blue-500/30 overflow-x-hidden">
      {/* Background Decorative Elements */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full" />
      </div>

      <nav className="max-w-7xl mx-auto px-6 py-8 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <span className="text-xl font-bold tracking-tight">AgenticFlow</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">How it works</a>
          <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Agents</a>
          <a href="#" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Pricing</a>
          <button 
            onClick={() => document.getElementById('login-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-5 py-2.5 bg-white text-black text-sm font-bold rounded-xl hover:bg-slate-200 transition-all"
          >
            Get Started
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Now in Private Beta
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
              Your Career, <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400">
                Autonomously Scaled.
              </span>
            </h1>
            <p className="text-xl text-slate-400 max-w-lg leading-relaxed">
              AgenticFlow deploys personalized AI agents that search, apply, and network for you 24/7. Stop searching for jobs—start managing your pipeline.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-900/50 border border-slate-800 rounded-2xl">
                <span className="text-emerald-400 text-xl">✓</span>
                <span className="text-sm text-slate-300 font-medium">Auto-Targeting</span>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-900/50 border border-slate-800 rounded-2xl">
                <span className="text-emerald-400 text-xl">✓</span>
                <span className="text-sm text-slate-300 font-medium">Recruiter Outreach</span>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 bg-slate-900/50 border border-slate-800 rounded-2xl">
                <span className="text-emerald-400 text-xl">✓</span>
                <span className="text-sm text-slate-300 font-medium">Authority Engine</span>
              </div>
            </div>
          </div>

          <div id="login-section" className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-[#0d0d0f] border border-slate-800 p-8 md:p-10 rounded-3xl shadow-2xl">
              <h2 className="text-2xl font-bold mb-2">Welcome Back</h2>
              <p className="text-slate-500 text-sm mb-8">Access your command center and agent status.</p>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="pamela@example.com"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">Password</label>
                    <a href="#" className="text-[10px] font-bold text-blue-400 uppercase tracking-wider hover:underline">Forgot?</a>
                  </div>
                  <input 
                    type="password" 
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  />
                </div>
                
                <button 
                  type="submit" 
                  disabled={isLoading}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Sign In to Command Center <span className="text-lg">→</span></>
                  )}
                </button>
              </form>
              
              <div className="mt-8 pt-8 border-t border-slate-800 flex items-center justify-center gap-4">
                <span className="text-slate-500 text-xs font-medium">New to AgenticFlow?</span>
                <button className="text-xs font-bold text-blue-400 hover:underline uppercase tracking-wider">Request Invitation</button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Trust Section */}
      <section className="border-t border-slate-800/50 bg-slate-900/20 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mb-12">Trusted by builders from</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-40 grayscale">
            <span className="text-2xl font-bold tracking-tighter">VERCEL</span>
            <span className="text-2xl font-bold tracking-tighter">STRIPE</span>
            <span className="text-2xl font-bold tracking-tighter">OPENAI</span>
            <span className="text-2xl font-bold tracking-tighter">GITHUB</span>
          </div>
        </div>
      </section>
    </div>
  );
};
