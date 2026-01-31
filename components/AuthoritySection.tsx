import React, { useEffect, useState } from 'react';
import { api } from '../src/services/api';
import { SocialPost } from '../src/types/schemas';

export const AuthoritySection: React.FC = () => {
  const [posts, setPosts] = useState<SocialPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await api.getAuthorityPosts();
        setPosts(data);
      } catch (error) {
        console.error('Failed to fetch posts:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  if (loading) {
    return <div className="p-4 text-slate-400 text-xs">Loading content...</div>;
  }

  return (
    <div className="bg-slate-900/50 border border-slate-800 rounded-2xl flex flex-col h-full overflow-hidden">
      <div className="p-6 border-b border-slate-800 flex justify-between items-center">
        <div>
          <h3 className="text-lg font-bold text-white">Authority Engine</h3>
          <p className="text-xs text-slate-500 mt-1">Establishing industry presence</p>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold text-emerald-400">Level 4</div>
          <p className="text-[10px] text-slate-500 uppercase font-bold">Industry Veteran</p>
        </div>
      </div>
      <div className="p-4 space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="flex gap-4 p-3 rounded-xl hover:bg-slate-800/30 transition-colors border border-transparent hover:border-slate-800">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${post.platform === 'LinkedIn' ? 'bg-blue-600/20 text-blue-400' :
                post.platform === 'Twitter' ? 'bg-slate-400/20 text-white' :
                  'bg-emerald-600/20 text-emerald-400'
              }`}>
              <span className="text-sm font-bold">{post.platform.charAt(0)}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <h4 className="text-sm font-semibold text-white truncate pr-2">{post.content.substring(0, 40)}...</h4>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold uppercase ${post.status === 'Published' ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-400 bg-slate-500/10'
                  }`}>
                  {post.status}
                </span>
              </div>
              <div className="flex items-center gap-4 mt-1 text-[10px] text-slate-500">
                <span>
                  {post.published_at ? new Date(post.published_at).toLocaleDateString() : 'Scheduled'}
                </span>
                {post.likes_count > 0 && <span>Engagement: <span className="text-emerald-400">{post.likes_count.toLocaleString()}</span></span>}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-auto p-4 bg-slate-800/30 border-t border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-slate-400">Daily Goal: 3 Posts</span>
          <span className="text-xs text-white font-bold">66%</span>
        </div>
        <div className="h-1.5 w-full bg-slate-800 rounded-full">
          <div className="h-full bg-emerald-500 rounded-full" style={{ width: '66%' }} />
        </div>
      </div>
    </div>
  );
};
