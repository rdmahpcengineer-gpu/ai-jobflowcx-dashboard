import React, { useEffect, useState } from 'react';
import { api } from '../src/services/api';
import { Inquiry } from '../src/types/schemas';

const getPlatformIcon = (platform: string) => {
  switch (platform) {
    case 'LinkedIn': return '🔗';
    case 'Email': return '✉️';
    case 'Phone': return '📞';
    case 'SMS': return '💬';
    default: return '📍';
  }
};

export const RecruiterFeed: React.FC = () => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInquiries = async () => {
      try {
        const data = await api.getInquiries();
        setInquiries(data);
      } catch (error) {
        console.error('Failed to fetch inquiries:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchInquiries();
  }, []);

  if (loading) {
    return <div className="p-4 text-slate-400 text-xs">Loading feed...</div>;
  }

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl flex flex-col h-full">
      <div className="p-6 border-b border-slate-800">
        <h3 className="text-lg font-bold text-white">Recruiter Inquiries</h3>
        <p className="text-xs text-slate-500 mt-1">Real-time engagement tracking</p>
      </div>
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {inquiries.map((inq) => (
          <div key={inq.id} className="p-4 rounded-xl bg-slate-800/40 border border-slate-800/60 hover:border-slate-700 transition-all cursor-pointer">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <span className="text-lg" title={inq.platform}>{getPlatformIcon(inq.platform)}</span>
                <div>
                  <h4 className="text-sm font-bold text-white">{inq.recruiter_name}</h4>
                  <p className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">{inq.company_name}</p>
                </div>
              </div>
              <span className="text-[10px] text-slate-500 whitespace-nowrap">
                {new Date(inq.received_at).toLocaleDateString()}
              </span>
            </div>
            <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed italic mb-3">
              "{inq.message_snippet}"
            </p>
            <div className="flex justify-between items-center">
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${inq.sentiment === 'Positive' ? 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5' :
                  inq.sentiment === 'Action Required' ? 'text-amber-400 border-amber-500/20 bg-amber-500/5' :
                    'text-slate-400 border-slate-500/20 bg-slate-500/5'
                }`}>
                {inq.sentiment}
              </span>
              <button className="text-[10px] text-blue-400 font-bold hover:underline">
                {inq.status === 'Replied' ? 'AGENT REPLIED' : 'VIEW DETAILS'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
