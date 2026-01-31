import React, { useEffect, useState } from 'react';
import { api } from '../src/services/api';
import { OutreachCampaign } from '../src/types/schemas';

export const DMOutreach: React.FC = () => {
    const [campaign, setCampaign] = useState<OutreachCampaign | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await api.getOutreachStats();
                setCampaign(data);
            } catch (error) {
                console.error('Failed to fetch outreach stats:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <div className="p-6 text-slate-400">Loading campaign data...</div>;
    if (!campaign) return null;

    return (
        <div className="lg:col-span-2 bg-gradient-to-br from-indigo-600/10 to-blue-600/5 border border-blue-500/20 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="text-blue-400">🤖</span> Automated DM Strategy
                </h3>
                {campaign.active && (
                    <span className="text-xs font-bold text-blue-400 bg-blue-400/10 px-2 py-1 rounded">Active Campaign</span>
                )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                    <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Target Persona</p>
                    <p className="text-sm text-slate-200">{campaign.target_persona}</p>
                    <div className="mt-4 flex gap-2">
                        <div className="h-2 flex-1 bg-blue-600 rounded-full" />
                        <div className="h-2 flex-1 bg-blue-600 rounded-full" />
                        <div className="h-2 flex-1 bg-slate-700 rounded-full" />
                    </div>
                </div>
                <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                    <p className="text-[10px] text-slate-500 uppercase font-bold mb-1">Success Rate</p>
                    <p className="text-xl font-bold text-emerald-400">
                        {campaign.success_rate.toFixed(1)}% <span className="text-[10px] text-slate-500 font-normal">Conversion</span>
                    </p>
                    <p className="text-xs text-slate-400 mt-2">
                        {campaign.replied_count} replies from {campaign.contacted_count} contacted.
                    </p>
                </div>
            </div>
        </div>
    );
};
