
import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  trend?: string;
  isPositive?: boolean;
  icon: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, trend, isPositive, icon }) => {
  return (
    <div className="bg-slate-900/50 border border-slate-800 p-5 rounded-2xl hover:border-blue-500/50 transition-colors group">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2.5 bg-slate-800 rounded-xl group-hover:bg-blue-600/20 transition-colors">
          <div className="text-slate-400 group-hover:text-blue-400 transition-colors">
            {icon}
          </div>
        </div>
        {trend && (
          <span className={`text-xs font-medium px-2 py-1 rounded-full ${isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
            {isPositive ? '↑' : '↓'} {trend}
          </span>
        )}
      </div>
      <div>
        <p className="text-slate-400 text-sm font-medium mb-1">{label}</p>
        <h3 className="text-2xl font-bold text-white tracking-tight">{value}</h3>
      </div>
    </div>
  );
};
