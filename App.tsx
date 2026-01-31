
import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { StatCard } from './components/StatCard';
import { ApplicationTable } from './components/ApplicationTable';
import { RecruiterFeed } from './components/RecruiterFeed';
import { ForecastingChart } from './components/ForecastingChart';
import { AuthoritySection } from './components/AuthoritySection';
import { DMOutreach } from './components/DMOutreach';
import { LandingPage } from './components/LandingPage';

type ViewState = 'landing' | 'dashboard';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('landing');

  const handleLogin = () => {
    setView('dashboard');
  };

  const handleLogout = () => {
    setView('landing');
  };

  if (view === 'landing') {
    return <LandingPage onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-[#0a0a0c] flex animate-in fade-in duration-700">
      <Sidebar onLogout={handleLogout} />

      <main className="ml-64 flex-1 p-8 pb-12 overflow-y-auto">
        <header className="flex justify-between items-end mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">Command Center</h1>
            <p className="text-slate-400 mt-1">AI Agent workflow automation status</p>
          </div>
          <div className="flex gap-3">
            <div className="px-4 py-2 bg-slate-900 border border-slate-800 rounded-xl flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-sm font-medium text-slate-300">n8n Instance: Online</span>
            </div>
            <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-600/20">
              Refresh Data
            </button>
          </div>
        </header>

        {/* Aggregated Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            label="Applications Sent"
            value="42"
            trend="12% from last week"
            isPositive={true}
            icon={<span className="text-xl">🚀</span>}
          />
          <StatCard
            label="Recruiter Responses"
            value="18"
            trend="24% from last week"
            isPositive={true}
            icon={<span className="text-xl">📩</span>}
          />
          <StatCard
            label="Authority Posts"
            value="156"
            trend="8% from last week"
            isPositive={true}
            icon={<span className="text-xl">✍️</span>}
          />
          <StatCard
            label="Interviews Booked"
            value="8"
            trend="2 from last week"
            isPositive={true}
            icon={<span className="text-xl">📅</span>}
          />
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 mb-8">
          <div className="xl:col-span-8 space-y-8">
            <ForecastingChart />
            <ApplicationTable />
          </div>

          <div className="xl:col-span-4 space-y-8">
            <div className="h-[450px]">
              <RecruiterFeed />
            </div>
            <div className="h-[350px]">
              <AuthoritySection />
            </div>
          </div>
        </div>

        {/* Direct Messaging & Automated Research Summary */}
        {/* Direct Messaging & Automated Research Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <DMOutreach />

          <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Daily Activity Agent</h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5" />
                <div>
                  <p className="text-xs font-bold text-white">Application Sent</p>
                  <p className="text-[10px] text-slate-500">9:41 AM • Stripe Frontend</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-500 mt-1.5" />
                <div>
                  <p className="text-xs font-bold text-white">DM Personalized</p>
                  <p className="text-[10px] text-slate-500">10:15 AM • VP Eng at Coinbase</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-2 h-2 rounded-full bg-slate-600 mt-1.5" />
                <div>
                  <p className="text-xs font-bold text-white">Media Post Scheduled</p>
                  <p className="text-[10px] text-slate-500">11:00 AM • "Next.js Security"</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
