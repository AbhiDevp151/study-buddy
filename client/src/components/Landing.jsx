import React from 'react';
import {
  ArrowRight,
  Sparkles,
  FileText,
  CalendarCheck2,
  Clock,
} from 'lucide-react';

const TOOLS = [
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

export default function LandingView({ onNavigate }) {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#F8F7FC] text-[#160D2A]">
      {/* Top Navbar */}
      <header className="w-full border-b border-[#E8E3F3] bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 h-20 flex items-center justify-between">
          <button
            onClick={() => onNavigate('landing')}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-[#5B21D6] flex items-center justify-center text-white shadow-xs">
              <Sparkles className="w-5 h-5" strokeWidth={2.2} />
            </div>
            <span className="text-xl font-bold text-[#160D2A] tracking-tight">
              Study Buddy
            </span>
          </button>

          <span className="hidden md:block text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B6580]">
            The Study Workspace
          </span>

          <div className="flex items-center gap-5">
            <button
              onClick={() => onNavigate('auth-signin')}
              className="text-sm font-semibold text-[#160D2A] hover:text-[#5B21D6] transition cursor-pointer"
            >
              Sign in
            </button>
            <button
              onClick={() => onNavigate('auth-signup')}
              className="bg-[#5B21D6] hover:bg-[#4C1BB8] text-white text-sm font-semibold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 shadow-xs transition cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>Get started</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-10 space-y-12 flex-1">
        {/* Split Hero Card */}
        <section className="rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm border border-[#261942]/10">
          {/* Left Dark Plum Panel */}
          <div className="lg:col-span-6 bg-[#170E29] text-white p-8 sm:p-12 lg:p-14 flex flex-col justify-center space-y-6">
            <div>
              <span className="inline-block px-3.5 py-1.5 rounded-lg bg-[#C8F96D] text-[#170E29] text-[11px] font-bold uppercase tracking-wider">
                Your Study Toolkit
              </span>
            </div>

            <h1 className="text-5xl sm:text-6xl font-bold leading-[1.06] tracking-tight">
              Study smarter,
              <br />
              <span className="text-[#C8F96D]">not longer.</span>
            </h1>

            <p className="text-[#C5BDD8] text-base sm:text-lg leading-relaxed max-w-md">
              Keep your notes and tasks organized. Ask an AI tutor to summarize a
              chapter, explain a hard concept, or quiz you before the exam.
            </p>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('auth-signup')}
                className="bg-[#C8F96D] hover:bg-[#B8EB5B] text-[#170E29] font-semibold text-sm px-6 py-3.5 rounded-xl inline-flex items-center gap-2.5 shadow-sm transition cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
                <span>Start studying</span>
              </button>
            </div>
          </div>

          {/* Right Electric Violet Preview Panel */}
          <div className="lg:col-span-6 bg-gradient-to-br from-[#4718B5] via-[#3A1296] to-[#2B0C73] relative min-h-[380px] lg:min-h-[460px] flex items-center justify-center p-8 overflow-hidden">
            {/* Concentric Rings */}
            <div className="absolute w-[260px] h-[260px] rounded-full border border-white/10" />
            <div className="absolute w-[380px] h-[380px] rounded-full border border-white/10" />
            <div className="absolute w-[500px] h-[500px] rounded-full border border-white/10" />

            {/* Decorative Dots */}
            <span className="absolute top-16 right-16 w-3 h-3 rounded-full bg-[#C8F96D]" />
            <span className="absolute bottom-14 right-24 w-2.5 h-2.5 rounded-full bg-white/80" />

            {/* Floating UI Mockup */}
            <div className="relative w-full max-w-[380px]">
              {/* White Notes Card */}
              <div className="bg-white rounded-2xl p-6 shadow-2xl border border-white/60">
                <div className="flex items-center gap-3 pb-4 border-b border-[#EFE9FF]">
                  <div className="w-9 h-9 rounded-xl bg-[#EFE9FF] text-[#5B21D6] flex items-center justify-center">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#160D2A] leading-tight">
                      Notes
                    </p>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6B6580]">
                      Your Study Space
                    </p>
                  </div>
                </div>

                <div className="pt-4 space-y-2.5">
                  <h3 className="text-xl font-bold text-[#160D2A]">
                    Lecture notes
                  </h3>
                  <p className="text-xs text-[#6B6580]">
                    Capture the big ideas first.
                  </p>
                  <div className="pt-2 space-y-2">
                    <div className="h-2.5 w-full rounded-full bg-[#EFE9FF]" />
                    <div className="h-2.5 w-4/5 rounded-full bg-[#EFE9FF]" />
                    <div className="h-2.5 w-3/5 rounded-full bg-[#EFE9FF]" />
                  </div>
                </div>
              </div>

              {/* Floating Peach AI Tutor Pill */}
              <div className="absolute -bottom-5 -left-4 sm:-left-8 bg-[#FFD9C7] text-[#170E29] px-4 py-2.5 rounded-xl shadow-lg flex items-center gap-2 text-xs font-bold">
                <Sparkles className="w-4 h-4" />
                <span>Ask your AI Tutor</span>
              </div>

              {/* Floating Lime Timer Card */}
              <div className="absolute -bottom-6 -right-3 sm:-right-8 bg-[#C8F96D] text-[#170E29] p-4 rounded-2xl shadow-xl w-[155px] sm:w-[170px]">
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider mb-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Focus Timer</span>
                </div>
                <p className="text-3xl font-bold tracking-tight leading-none my-1">
                  25:00
                </p>
                <p className="text-[11px] font-medium text-[#170E29]/80">
                  Pomodoro mode
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Four Tools Section */}
        <section className="space-y-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#160D2A] tracking-tight">
            Four tools. One study space.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TOOLS.map(({ title, desc, icon: Icon, bg, color }) => (
              <div
                key={title}
                onClick={() => onNavigate('auth-signin')}
                className="bg-white rounded-2xl p-5 border border-[#E8E3F3] hover:border-[#C5B3F2] hover:shadow-xs transition cursor-pointer"
              >
                <div
                  className={`w-9 h-9 rounded-xl ${bg} ${color} flex items-center justify-center mb-4`}
                >
                  <Icon className="w-4 h-4" strokeWidth={2} />
                </div>
                <h3 className="text-base font-bold text-[#160D2A] mb-1">
                  {title}
                </h3>
                <p className="text-xs text-[#6B6580] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl w-full mx-auto px-6 sm:px-10 py-6 border-t border-[#E8E3F3]">
        <p className="text-xs font-medium text-[#6B6580]">Study Buddy</p>
      </footer>
    </div>
  );
}