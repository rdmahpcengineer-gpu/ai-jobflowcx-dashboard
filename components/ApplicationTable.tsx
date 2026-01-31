import React, { useEffect, useState } from 'react';
import { api } from '../src/services/api';
import { Application } from '../src/types/schemas';

const getStatusColor = (status: Application['status']) => {
  switch (status) {
    case 'Offer': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
    case 'Interview': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    case 'Screening': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    case 'Applied': return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    case 'Rejected': return 'bg-red-500/10 text-red-400 border-red-500/20';
    case 'Ghosted': return 'bg-slate-700/10 text-slate-600 border-slate-700/20';
    default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
  }
};

export const ApplicationTable: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const data = await api.getApplications();
        setApplications(data);
      } catch (error) {
        console.error('Failed to fetch applications:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchApps();
  }, []);

  if (loading) {
    return <div className="p-6 text-slate-400">Loading applications...</div>;
  }

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl overflow-hidden">
      <div className="p-6 border-b border-slate-800 flex justify-between items-center">
        <h3 className="text-lg font-bold text-white">Active Applications</h3>
        <button className="text-sm text-blue-400 hover:text-blue-300 font-medium">View All</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-800/30 text-slate-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 font-semibold">Company</th>
              <th className="px-6 py-4 font-semibold">Role</th>
              <th className="px-6 py-4 font-semibold">Status</th>
              <th className="px-6 py-4 font-semibold">Confidence</th>
              <th className="px-6 py-4 font-semibold">Last Activity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {applications.map((app) => (
              <tr key={app.id} className="hover:bg-slate-800/20 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-300 group-hover:bg-slate-700">
                      {app.company_name.charAt(0)}
                    </div>
                    <span className="font-medium text-white">{app.company_name}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-400 text-sm">{app.job_title}</td>
                <td className="px-6 py-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(app.status)}`}>
                    {app.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="w-full max-w-[80px]">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] text-slate-500 font-mono">{app.relevance_score}%</span>
                    </div>
                    <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${app.relevance_score > 70 ? 'bg-emerald-500' : 'bg-blue-500'}`}
                        style={{ width: `${app.relevance_score}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-slate-500 text-sm">
                  {new Date(app.applied_at).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
