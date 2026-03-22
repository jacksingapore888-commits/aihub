'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Check, X, Trash2 } from 'lucide-react';

const mockSubmissions = [
  {
    id: '1',
    tool_name: 'TestTool AI',
    tool_url: 'https://testtool.ai',
    category: 'AI Assistant',
    description: 'A great AI tool for testing',
    contact_email: 'test@example.com',
    plan: 'basic',
    payment_status: 'paid',
    created_at: '2026-03-17T10:00:00Z',
  },
];

const mockLiveTools = [
  {
    id: '1',
    name: 'PromptOS',
    slug: 'promptos',
    category: 'AI Assistant',
    upvotes: 342,
    is_featured: true,
    created_at: '2026-03-15T00:00:00Z',
  },
];

export default function AdminClient() {
  const t = useTranslations('admin');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [password, setPassword] = useState('');
  const [submissions, setSubmissions] = useState(mockSubmissions);
  const [tools, setTools] = useState(mockLiveTools);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') {
      setIsLoggedIn(true);
    } else {
      alert('Wrong password!');
    }
  };

  const handleApprove = (id: string) => {
    if (confirm('Approve this submission?')) {
      setSubmissions(submissions.filter((s) => s.id !== id));
      alert('Submission approved!');
    }
  };

  const handleReject = (id: string) => {
    if (confirm('Reject this submission?')) {
      setSubmissions(submissions.filter((s) => s.id !== id));
      alert('Submission rejected!');
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this tool?')) {
      setTools(tools.filter((t) => t.id !== id));
      alert('Tool deleted!');
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-[calc(100vh-120px)] flex items-center justify-center px-6">
        <div className="w-full max-w-md bg-bg-3 border border-border rounded-2xl p-8">
          <h1 className="text-2xl font-extrabold mb-6 text-center">{t('login')}</h1>
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block text-sm font-semibold text-muted mb-2">{t('password')}</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-bg-2 border border-border rounded-lg px-3.5 py-3 text-text text-sm outline-none focus:border-primary transition"
                placeholder="Enter admin password"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-gradient-to-br from-primary to-accent text-white font-semibold hover:opacity-85 transition"
            >
              {t('loginButton')}
            </button>
            <p className="text-xs text-muted text-center mt-3">Demo password: admin123</p>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto py-10 px-6">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-extrabold">{t('title')}</h1>
        <button
          onClick={() => setIsLoggedIn(false)}
          className="px-4 py-2 rounded-lg border border-border hover:border-primary hover:text-primary transition text-sm font-semibold"
        >
          {t('logout')}
        </button>
      </div>

      <section className="mb-10">
        <h2 className="text-xl font-bold mb-4">{t('pendingSubmissions')}</h2>
        {submissions.length === 0 ? (
          <p className="text-muted text-sm">{t('noSubmissions')}</p>
        ) : (
          <div className="space-y-3">
            {submissions.map((sub) => (
              <div key={sub.id} className="bg-bg-3 border border-border rounded-xl p-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-1">{sub.tool_name}</h3>
                    <p className="text-sm text-muted mb-2">{sub.description}</p>
                    <div className="flex gap-4 text-xs text-muted">
                      <span>Category: {sub.category}</span>
                      <span>Plan: {sub.plan}</span>
                      <span>Payment: {sub.payment_status}</span>
                    </div>
                    <a href={sub.tool_url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">
                      {sub.tool_url}
                    </a>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleApprove(sub.id)} className="p-2 rounded-lg bg-green-500/10 text-green-400 hover:bg-green-500/20 transition" title={t('approve')}>
                      <Check className="w-5 h-5" />
                    </button>
                    <button onClick={() => handleReject(sub.id)} className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition" title={t('reject')}>
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-xl font-bold mb-4">{t('liveTools')}</h2>
        {tools.length === 0 ? (
          <p className="text-muted text-sm">{t('noTools')}</p>
        ) : (
          <div className="space-y-3">
            {tools.map((tool) => (
              <div key={tool.id} className="bg-bg-3 border border-border rounded-xl p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold">{tool.name}</h3>
                      {tool.is_featured && (
                        <span className="bg-accent/10 text-accent border border-accent/30 px-2 py-0.5 rounded-full text-[10px] font-semibold">FEATURED</span>
                      )}
                    </div>
                    <div className="flex gap-4 text-xs text-muted">
                      <span>Category: {tool.category}</span>
                      <span>Upvotes: {tool.upvotes}</span>
                      <span>Slug: {tool.slug}</span>
                    </div>
                  </div>
                  <button onClick={() => handleDelete(tool.id)} className="p-2 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition" title={t('delete')}>
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
