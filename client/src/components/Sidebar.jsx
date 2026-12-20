import React from 'react';
import { FileText, CalendarCheck2, Clock, Sparkles, LogOut } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'notes', label: 'Notes', num: '01', icon: FileText },
  { id: 'tasks', label: 'Tasks', num: '02', icon: CalendarCheck2 },
  { id: 'focus', label: 'Focus', num: '03', icon: Clock },
  { id: 'tutor', label: 'AI Tutor', num: '04', icon: Sparkles },
];

export default function Sidebar({ activeTab, setActiveTab, onSignOut, onNavigate }) {
  return (
    <aside className="w-full md:w-[240px] bg-[#170E29] text-white flex flex-col justify-between shrink-0 md:min-h-screen">
      <div>
        {/* Brand */}
        <div
          onClick={() => onNavigate('landing')}
          className="px-5 py-6 flex items-center gap-3 cursor-pointer select-none"
        >
          <div className="w-9 h-9 rounded-xl bg-[#C8F96D] flex items-center justify-center text-[#170E29] shadow-xs">
            <Sparkles className="w-5 h-5" strokeWidth={2.2} />
          </div>
          <span className="text-lg font-bold text-white tracking-tight">
            Study Buddy
          </span>
        </div>

        {/* Workspace Nav */}
        <div className="px-5 pt-2 pb-2">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[#9A90B3]">
            Workspace
          </p>
        </div>

        <nav className="px-3 space-y-1.5">
          {NAV_ITEMS.map(({ id, label, num, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition cursor-pointer ${
                  isActive
                    ? 'bg-[#C8F96D] text-[#170E29] font-semibold shadow-xs'
                    : 'text-[#C5BDD8] font-medium hover:text-white hover:bg-[#261942]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4" strokeWidth={2} />
                  <span>{label}</span>
                </span>
                <span
                  className={`text-xs font-medium ${
                    isActive ? 'text-[#170E29]/80' : 'text-[#7F7599]'
                  }`}
                >
                  {num}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Actions */}
      <div className="border-t border-[#2A1E47] p-3">
        <button
          onClick={onSignOut}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-[#C5BDD8] hover:text-white hover:bg-[#261942] transition cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}