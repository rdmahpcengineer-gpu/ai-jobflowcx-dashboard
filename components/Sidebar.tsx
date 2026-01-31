
import React, { useRef } from 'react';

const NavItem = ({ icon, label, active = false, onClick }: { icon: string; label: string; active?: boolean; onClick?: () => void }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
  >
    <span className="text-xl">{icon}</span>
    <span className="text-sm font-medium">{label}</span>
  </button>
);

interface SidebarProps {
  onLogout?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onLogout }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      alert(`File "${file.name}" uploaded to Agentic Workflow for parsing.`);
    }
  };

  // Primary source is the local public asset folder.
  // Fallback is the LinkedIn source provided earlier to ensure it works in all environments.
  const localProfilePath = "/assets/pamela-duru.jpg";
  const fallbackUrl = "https://media.licdn.com/dms/image/v2/D4D03AQE_E0A-yvW_Tw/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1715694464147?e=1743638400&v=beta&t=H-W6iQ_mX4g9t-h_4Q6g9uR-n5r6X-wYI_9k9zN-R_M";

  return (
    <aside className="w-64 h-screen bg-[#0d0d0f] border-r border-slate-800 flex flex-col p-4 fixed left-0 top-0">
      <div className="px-4 py-8 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <div>
            <h1 className="text-white font-bold tracking-tight">AgenticFlow</h1>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-widest">Active</span>
            </div>
          </div>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        <NavItem icon="📊" label="Dashboard" active />
        <NavItem icon="💼" label="Applications" />
        <NavItem icon="📩" label="Inquiries" />
        <NavItem icon="✍️" label="Authority Engine" />
        <NavItem icon="💬" label="Direct Messages" />
        <NavItem icon="⚙️" label="Workflow Settings" />
        <NavItem icon="🚪" label="Logout" onClick={onLogout} />
      </nav>

      <div className="mt-auto space-y-4">
        <div className="p-4 bg-slate-900 rounded-2xl border border-slate-800">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Current Task</p>
          <p className="text-xs text-slate-300 font-medium leading-snug">Researching Engineering Team at Vercel for outreach...</p>
        </div>

        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          onChange={handleFileChange}
        />
        <button 
          onClick={handleUploadClick}
          className="w-full group flex items-center gap-3 px-4 py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-700/50 transition-all text-slate-300 hover:text-white"
        >
          <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
            <span className="text-lg">📁</span>
          </div>
          <div className="text-left">
            <p className="text-xs font-bold leading-none">Upload Resume</p>
            <p className="text-[10px] text-slate-500 mt-1">PDF, DOCX supported</p>
          </div>
        </button>

        <div className="pt-4 border-t border-slate-800 flex items-center gap-3 px-2">
          <div className="relative group/avatar">
            <img 
              src={localProfilePath} 
              className="w-10 h-10 rounded-full ring-2 ring-slate-800 object-cover transition-transform group-hover/avatar:scale-105" 
              alt="Pamela Duru"
              onError={(e) => {
                const img = e.target as HTMLImageElement;
                if (img.src !== fallbackUrl) {
                  img.src = fallbackUrl;
                } else {
                  img.src = "https://ui-avatars.com/api/?name=Pamela+Duru&background=0D8ABC&color=fff";
                }
              }}
            />
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-[#0d0d0f] rounded-full"></div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white truncate">Pamela Duru</p>
            <p className="text-[10px] text-slate-500 font-medium">Pro Plan • Active</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
