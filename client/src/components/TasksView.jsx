import React, { useState } from 'react';
import { CalendarCheck2, Plus, CheckCircle2, Circle, Trash2, X } from 'lucide-react';

export default function TasksView({ tasks, onAddTask, onToggleTask, onDeleteTask }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [due, setDue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddTask({
      title: title.trim(),
      subject: subject.trim() || 'General Study',
      due: due.trim() || 'This Week',
    });
    setTitle('');
    setSubject('');
    setDue('');
    setIsModalOpen(false);
  };

  return (
    <div className="flex-1 p-6 lg:p-8 bg-[#F8F7FC] min-h-[calc(100vh-3.5rem)] w-full">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#160D2A] tracking-tight">
            Tasks & Schedule
          </h1>
          <p className="text-sm text-[#6B6580] mt-1">
            Track assignments, exams, and study sessions.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-[#5B21D6] hover:bg-[#4C1BB8] text-white text-sm font-semibold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 shadow-xs transition cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" strokeWidth={2.5} />
          <span>New task</span>
        </button>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Card: Your tasks */}
        <div className="lg:col-span-8 xl:col-span-9 bg-white rounded-3xl border border-[#E8E3F3] overflow-hidden">
          <div className="px-6 py-4 border-b border-[#EFE9FF] flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#160D2A]">Your tasks</h2>
            <span className="px-3 py-1 rounded-lg bg-[#EFE9FF] text-[#5B21D6] text-[11px] font-bold uppercase tracking-wider">
              {tasks.length} {tasks.length === 1 ? 'Task' : 'Tasks'}
            </span>
          </div>

          <div className="p-5">
            {tasks.length === 0 ? (
              <div className="w-full rounded-2xl bg-[#F8F7FC] py-20 px-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
                {/* Subtle Concentric Rings */}
                <div className="pointer-events-none absolute w-[150px] h-[150px] rounded-full border border-[#E8E3F3]" />
                <div className="pointer-events-none absolute w-[230px] h-[230px] rounded-full border border-[#E8E3F3]/70" />

                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFD9C7] text-[#170E29] flex items-center justify-center mb-4">
                    <CalendarCheck2 className="w-5 h-5" strokeWidth={2} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#160D2A]">
                    No tasks yet
                  </h3>
                  <p className="text-sm text-[#6B6580] mt-1.5 mb-5 max-w-xs">
                    Add a task to start planning your study week.
                  </p>
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-[#5B21D6] hover:bg-[#4C1BB8] text-white text-sm font-semibold px-5 py-2.5 rounded-xl inline-flex items-center gap-2 transition cursor-pointer"
                  >
                    <Plus className="w-4 h-4" strokeWidth={2.5} />
                    <span>Create a task</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-[#EFE9FF]">
                {tasks.map((task) => (
                  <div
                    key={task.id}
                    className="py-3.5 px-2 flex items-center justify-between gap-4 hover:bg-[#F8F7FC] rounded-xl transition"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <button
                        onClick={() => onToggleTask(task.id)}
                        className="text-[#5B21D6] hover:opacity-80 transition cursor-pointer shrink-0"
                      >
                        {task.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 fill-emerald-50" />
                        ) : (
                          <Circle className="w-5 h-5 text-[#9A90B3]" />
                        )}
                      </button>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-semibold truncate ${
                            task.completed
                              ? 'line-through text-[#9A90B3]'
                              : 'text-[#160D2A]'
                          }`}
                        >
                          {task.title}
                        </p>
                        <p className="text-xs text-[#6B6580] mt-0.5">
                          {task.subject} • Due {task.due}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => onDeleteTask(task.id)}
                      className="text-[#9A90B3] hover:text-red-600 transition cursor-pointer p-1.5 rounded-lg hover:bg-red-50 shrink-0"
                      title="Delete Task"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Card: Dark Plum Weekly Planner */}
        <div className="lg:col-span-4 xl:col-span-3 bg-[#170E29] text-white rounded-3xl p-6 relative overflow-hidden">
          <div className="pointer-events-none absolute -top-12 -right-12 w-44 h-44 rounded-full border border-[#5B21D6]/30" />
          <div className="pointer-events-none absolute -top-6 -right-6 w-32 h-32 rounded-full border border-[#5B21D6]/30" />

          <div className="relative z-10 space-y-5">
            <span className="inline-block px-3 py-1 rounded-lg bg-[#C8F96D] text-[#170E29] text-[10px] font-bold uppercase tracking-wider">
              Study Planner
            </span>

            <h3 className="text-2xl font-bold leading-tight tracking-tight">
              Make a plan
              <br />
              for the week.
            </h3>

            <ul className="space-y-3 pt-1 text-sm text-[#E2DCF0]">
              <li className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#FFD9C7] shrink-0" />
                <span>Assignments</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#C8F96D] shrink-0" />
                <span>Exams</span>
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#D9EEFF] shrink-0" />
                <span>Study sessions</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Add Task Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#170E29]/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl border border-[#E8E3F3] max-w-md w-full p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#EFE9FF]">
              <h3 className="text-xl font-bold text-[#160D2A]">Add Study Task</h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-[#6B6580] hover:text-[#160D2A] p-1 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4 pt-4">
              <div>
                <label className="block text-xs font-semibold text-[#160D2A] mb-1.5">
                  Task Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Finish Calculus Problem Set #3"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7FC] border border-[#E8E3F3] text-sm text-[#160D2A] placeholder:text-[#9A90B3] focus:outline-none focus:border-[#5B21D6] focus:bg-white transition"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160D2A] mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Mathematics"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7FC] border border-[#E8E3F3] text-sm text-[#160D2A] placeholder:text-[#9A90B3] focus:outline-none focus:border-[#5B21D6] focus:bg-white transition"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#160D2A] mb-1.5">
                  Due Date
                </label>
                <input
                  type="text"
                  value={due}
                  onChange={(e) => setDue(e.target.value)}
                  placeholder="e.g. Friday 5 PM"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F7FC] border border-[#E8E3F3] text-sm text-[#160D2A] placeholder:text-[#9A90B3] focus:outline-none focus:border-[#5B21D6] focus:bg-white transition"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-[#6B6580] hover:bg-[#F8F7FC] transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#5B21D6] hover:bg-[#4C1BB8] text-white text-xs font-semibold px-5 py-2.5 rounded-xl transition cursor-pointer"
                >
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}