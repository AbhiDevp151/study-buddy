import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  Lock,
  Sparkles,
  FileText,
  CalendarCheck2,
  Clock,
} from 'lucide-react';
import { authAPI } from '../services/api';

const FEATURES = [
  {
    title: 'Notes',
    desc: 'Capture ideas and lecture notes.',
    icon: FileText,
    bg: 'bg-[#EFE9FF]',
    color: 'text-[#5B21D6]',
  },
  {
    title: 'Tasks & Schedule',
    desc: 'Keep deadlines in sight.',
    icon: CalendarCheck2,
    bg: 'bg-[#FFD9C7]',
    color: 'text-[#9A3412]',
  },
  {
    title: 'Focus',
    desc: 'Make time for deep work.',
    icon: Clock,
    bg: 'bg-[#C8F96D]',
    color: 'text-[#170E29]',
  },
  {
    title: 'AI Tutor',
    desc: 'Get unstuck or test yourself.',
    icon: Sparkles,
    bg: 'bg-[#D9EEFF]',
    color: 'text-[#1E40AF]',
  },
];

export default function AuthView({
  initialIsSignUp = false,
  onLoginSuccess,
  onAuthSuccess,
  onNavigate,
}) {
  const [isLogin, setIsLogin] = useState(!initialIsSignUp);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setIsLogin(!initialIsSignUp);
    setError('');
  }, [initialIsSignUp]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter both email and password!');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setLoading(true);
    try {
      let data;
      if (isLogin) {
        data = await authAPI.login(email, password);
      } else {
        data = await authAPI.register(email, password);
      }

      if (typeof onLoginSuccess === 'function') {
        onLoginSuccess(data);
      } else if (typeof onAuthSuccess === 'function') {
        onAuthSuccess(data);
      } else if (typeof onNavigate === 'function') {
        onNavigate('notes');
      } else {
        window.location.reload();
      }
    } catch (err) {
      setError(
        err.message ||
          'Authentication failed. Make sure your backend server is running and you have created an account.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7FC] flex flex-col lg:flex-row p-4 lg:p-6 gap-6">
      {/* Left Dark Plum Brand Panel */}
      <aside className="hidden lg:flex lg:w-[44%] xl:w-[42%] bg-[#170E29] text-white rounded-3xl p-10 flex-col justify-between relative overflow-hidden shrink-0">
        {/* Decorative Concentric Rings */}
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-[480px] h-[480px] rounded-full border border-[#5B21D6]/25" />
        <div className="pointer-events-none absolute -bottom-12 -right-12 w-[360px] h-[360px] rounded-full border border-[#5B21D6]/25" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-[240px] h-[240px] rounded-full border border-[#5B21D6]/25" />

        {/* Brand */}
        <div
          onClick={() => onNavigate?.('landing')}
          className="flex items-center gap-3 cursor-pointer relative z-10"
        >
          <div className="w-9 h-9 rounded-xl bg-[#C8F96D] flex items-center justify-center text-[#170E29]">
            <Sparkles className="w-5 h-5" strokeWidth={2.2} />
          </div>
          <span className="text-xl font-bold tracking-tight">Study Buddy</span>
        </div>

        {/* Center Headline */}
        <div className="space-y-4 my-10 relative z-10">
          <span className="inline-block px-3 py-1 rounded-lg bg-[#C8F96D] text-[#170E29] text-[11px] font-bold uppercase tracking-wider">
            {isLogin ? 'Back to your workspace' : 'Set up your space'}
          </span>
          <h1 className="text-5xl font-bold leading-[1.08] tracking-tight">
            {isLogin ? (
              <>
                Pick up where
                <br />
                you left off.
              </>
            ) : (
              <>
                Make it your
                <br />
                study space.
              </>
            )}
          </h1>
        </div>

        {/* Feature List Box */}
        <div className="space-y-6 relative z-10">
          <div className="bg-[#23163D]/90 border border-[#38275E] rounded-2xl divide-y divide-[#332255] overflow-hidden backdrop-blur-xs">
            {FEATURES.map(({ title, desc, icon: Icon, bg, color }) => (
              <div key={title} className="px-5 py-3.5 flex items-center gap-3.5">
                <div
                  className={`w-8 h-8 rounded-lg ${bg} ${color} flex items-center justify-center shrink-0`}
                >
                  <Icon className="w-4 h-4" strokeWidth={2} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white leading-tight">
                    {title}
                  </p>
                  <p className="text-xs text-[#A69BBF]">{desc}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9A90B3]">
            Notes / Tasks / Focus / AI Tutor
          </p>
        </div>
      </aside>

      {/* Right Form Panel */}
      <div className="flex-1 flex flex-col justify-between">
        {/* Top Bar */}
        <div className="flex items-center justify-between lg:justify-end">
          <div
            onClick={() => onNavigate?.('landing')}
            className="flex lg:hidden items-center gap-2.5 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-[#5B21D6] flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="text-lg font-bold text-[#160D2A]">Study Buddy</span>
          </div>

          <button
            type="button"
            onClick={() => onNavigate?.('landing')}
            className="px-4 py-2 rounded-xl bg-white border border-[#E8E3F3] text-sm font-semibold text-[#160D2A] hover:bg-[#EFE9FF]/50 transition cursor-pointer"
          >
            Back to home
          </button>
        </div>

        {/* Auth Card */}
        <div className="flex-1 flex items-center justify-center py-10">
          <div className="bg-white p-8 sm:p-10 rounded-3xl shadow-xs border border-[#E8E3F3] w-full max-w-[440px]">
            <div className="w-10 h-10 rounded-xl bg-[#EFE9FF] text-[#5B21D6] flex items-center justify-center mb-6">
              {isLogin ? (
                <Lock className="w-5 h-5" strokeWidth={2} />
              ) : (
                <Sparkles className="w-5 h-5" strokeWidth={2} />
              )}
            </div>

            <h2 className="text-3xl font-bold text-[#160D2A] tracking-tight mb-2">
              {isLogin ? 'Welcome back' : 'Create an account'}
            </h2>
            <p className="text-[#6B6580] mb-7 text-sm">
              {isLogin
                ? 'Sign in to your notes, tasks, and AI tutor.'
                : 'Register a new account to start studying.'}
            </p>

            {error && (
              <div className="mb-5 p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#160D2A] mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@school.edu"
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F7FC] border border-[#E8E3F3] focus:outline-none focus:border-[#5B21D6] focus:bg-white text-sm text-[#160D2A] placeholder:text-[#9A90B3] transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#160D2A] mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F7FC] border border-[#E8E3F3] focus:outline-none focus:border-[#5B21D6] focus:bg-white text-sm text-[#160D2A] placeholder:text-[#9A90B3] transition"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 mt-2 bg-[#5B21D6] hover:bg-[#4C1BB8] text-white rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 transition cursor-pointer disabled:opacity-50"
              >
                {!loading && <ArrowRight className="w-4 h-4" />}
                <span>
                  {loading
                    ? 'Please wait...'
                    : isLogin
                    ? 'Sign in'
                    : 'Create account'}
                </span>
              </button>
            </form>

            <div className="mt-6 text-center text-sm text-[#6B6580]">
              {isLogin ? 'New here? ' : 'Already have an account? '}
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError('');
                }}
                className="text-[#5B21D6] font-semibold hover:underline cursor-pointer"
              >
                {isLogin ? 'Create an account' : 'Sign in'}
              </button>
            </div>
          </div>
        </div>

        <div className="h-6 hidden lg:block" />
      </div>
    </div>
  );
}