'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/app/lib/supabase';
import type { Session } from '@supabase/supabase-js';

interface Enquiry {
  id: string;
  created_at: string;
  full_name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  status: string;
}

export default function AdminDashboardPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (session) {
      fetchEnquiries();
    }
  }, [session]);

  const fetchEnquiries = async () => {
    setLoadingEnquiries(true);
    const { data, error } = await supabase
      .from('enquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setEnquiries(data);
    }
    setLoadingEnquiries(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError(null);

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setLoginError(error.message);
    }
    setIsLoggingIn(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setEnquiries([]);
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdatingId(id);
    const { error } = await supabase
      .from('enquiries')
      .update({ status: newStatus })
      .eq('id', id);

    if (!error) {
      setEnquiries(prev =>
        prev.map(item => (item.id === id ? { ...item, status: newStatus } : item))
      );
    }
    setUpdatingId(null);
  };

  const formatServiceName = (slug: string) => {
    const map: Record<string, string> = {
      'general-enquiry': 'General Enquiry',
      'social-media-management': 'Social Media Management',
      'digital-marketing': 'Digital Marketing',
      'seo-keyword-optimization': 'SEO & Keyword Optimization',
      'ai-content-creation': 'AI-Powered Content Creation',
      'website-development': 'Website Development',
    };
    return map[slug] || slug;
  };

  const filteredEnquiries =
    filterStatus === 'all'
      ? enquiries
      : enquiries.filter(item => item.status === filterStatus);

  const counts = {
    total: enquiries.length,
    new: enquiries.filter(e => e.status === 'new').length,
    contacted: enquiries.filter(e => e.status === 'contacted').length,
    closed: enquiries.filter(e => e.status === 'closed').length,
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-600 font-medium">Loading admin portal...</p>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-purple-700 px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-slate-900">DigiHigh Solutions</h1>
            <p className="text-slate-600 mt-1">Admin Dashboard Login</p>
          </div>

          {loginError && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@digihighsolutions.com"
                className="w-full px-4 py-3 text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-600"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-600"
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3.5 px-6 rounded-lg font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:shadow-lg transition-all disabled:opacity-60"
            >
              {isLoggingIn ? 'Signing in...' : 'Sign In to Dashboard'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              DigiHigh Admin
            </span>
            <span className="hidden sm:inline-block text-xs px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-medium">
              {session.user.email}
            </span>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={fetchEnquiries}
              className="px-3.5 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
            >
              Refresh
            </button>
            <button
              onClick={handleLogout}
              className="px-3.5 py-2 text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors"
            >
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-sm text-slate-500 font-medium">Total Enquiries</p>
            <p className="text-3xl font-bold text-slate-900 mt-1">{counts.total}</p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-sm text-blue-600 font-medium">New Leads</p>
            <p className="text-3xl font-bold text-blue-700 mt-1">{counts.new}</p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
            <p className="text-sm text-amber-600 font-medium">Contacted</p>
            <p className="text-3xl font-bold text-amber-700 mt-1">{counts.contacted}</p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
                        <p className="text-sm text-emerald-600 font-medium">Closed</p>
            <p className="text-3xl font-bold text-emerald-700 mt-1">{counts.closed}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {(['all', 'new', 'contacted', 'closed'] as const).map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                filterStatus === status
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {loadingEnquiries ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500">
            Loading enquiries...
          </div>
        ) : filteredEnquiries.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-slate-500">
            No enquiries found for this filter.
          </div>
        ) : (
          <div className="space-y-4">
            {filteredEnquiries.map(enquiry => {
              const cleanPhone = enquiry.phone.replace(/[^0-9]/g, '');
              const whatsappPhone =
                cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

              return (
                <div
                  key={enquiry.id}
                  className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm"
                >
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg font-bold text-slate-900">
                          {enquiry.full_name}
                        </h3>
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-purple-50 text-purple-700">
                          {formatServiceName(enquiry.service)}
                        </span>
                        <span className="text-xs text-slate-400">
                          {new Date(enquiry.created_at).toLocaleString('en-IN', {
                            dateStyle: 'medium',
                            timeStyle: 'short',
                          })}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
                        <a
                          href={`mailto:${enquiry.email}`}
                          className="text-blue-600 hover:underline"
                        >
                          {enquiry.email}
                        </a>
                        <span>•</span>
                        <a
                          href={`tel:${enquiry.phone}`}
                          className="text-blue-600 hover:underline font-medium"
                        >
                          {enquiry.phone}
                        </a>
                        <a
                          href={`https://wa.me{whatsappPhone}?text=${encodeURIComponent(
                            `Hi ${enquiry.full_name}, thank you for contacting DigiHigh Solutions regarding ${formatServiceName(enquiry.service)}.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-2.5 py-1 rounded-md bg-green-50 text-green-700 hover:bg-green-100 text-xs font-semibold"
                        >
                          WhatsApp Reply
                        </a>
                      </div>

                      <p className="text-slate-700 text-sm bg-slate-50 p-3.5 rounded-lg border border-slate-100 mt-2 whitespace-pre-wrap">
                        {enquiry.message}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2 shrink-0">
                      <label className="text-xs font-semibold text-slate-500 uppercase">
                        Status:
                      </label>
                      <select
                        value={enquiry.status}
                        disabled={updatingId === enquiry.id}
                        onChange={e =>
                          handleStatusChange(enquiry.id, e.target.value)
                        }
                        className="px-3 py-2 text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-600"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="closed">Closed</option>
                      </select>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

            