import React, { useState, useEffect } from 'react';
import { Clock, Play, Pause, Flag, RotateCcw } from 'lucide-react';

export default function FocusView({ notes, tasks, onShowToast }) {
  const [studyTopic, setStudyTopic] = useState('');
  const [linkedItemId, setLinkedItemId] = useState('');
  const [timerMode, setTimerMode] = useState('stopwatch'); // 'stopwatch' | 'pomodoro'
  const [pomodoroPhase, setPomodoroPhase] = useState('work'); // 'work' | 'break'
  const [pomodoroDurationMs, setPomodoroDurationMs] = useState(25 * 60 * 1000);
  const [dailyFocusMs, setDailyFocusMs] = useState(45 * 60 * 1000);
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [laps, setLaps] = useState([]);

  const playGentleChime = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(528, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(660, ctx.currentTime + 0.35);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.95);
    } catch (e) {
      // Ignore if autoplay blocked
    }
  };

  useEffect(() => {
    let interval = null;
    if (isRunning) {
      const startTime = Date.now() - elapsedMs;
      interval = setInterval(() => {
        const nextElapsed = Date.now() - startTime;
        if (timerMode === 'pomodoro' && nextElapsed >= pomodoroDurationMs) {
          setIsRunning(false);
          setElapsedMs(0);
          setDailyFocusMs((prev) => prev + pomodoroDurationMs);
          playGentleChime();
          const completedTopic =
            studyTopic.trim() ||
            (pomodoroPhase === 'work' ? '25m Pomodoro Focus' : '5m Rest Break');
          setLaps((prev) => [
            {
              number: prev.length + 1,
              topic: `${completedTopic} (${
                pomodoroPhase === 'work' ? '25m Focus' : '5m Break'
              })`,
              splitMs: pomodoroDurationMs,
              totalMs: pomodoroDurationMs,
              timestamp: new Date().toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
              }),
            },
            ...prev,
          ]);
          onShowToast(
            pomodoroPhase === 'work'
              ? '25m Focus session complete! Time for a 5m break.'
              : 'Break finished! Ready for your next focus block.'
          );
        } else {
          setElapsedMs(nextElapsed);
        }
      }, 30);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning, timerMode, pomodoroDurationMs, pomodoroPhase, studyTopic]);

  const formatStopwatch = (ms) => {
    const safeMs = Math.max(0, ms);
    const totalSeconds = Math.floor(safeMs / 1000);
    const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
    const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
    const seconds = String(totalSeconds % 60).padStart(2, '0');
    const centiseconds = String(Math.floor((safeMs % 1000) / 10)).padStart(2, '0');
    return { main: `${hours}:${minutes}:${seconds}`, sub: `.${centiseconds}` };
  };

  const handleRecordLap = () => {
    if (!isRunning && elapsedMs === 0) return;
    const prevTotal = laps.length > 0 ? laps[0].totalMs : 0;
    const lapSplit = elapsedMs > prevTotal ? elapsedMs - prevTotal : elapsedMs;
    const newLap = {
      number: laps.length + 1,
      topic: studyTopic.trim() || `Study Interval #${laps.length + 1}`,
      splitMs: lapSplit,
      totalMs: elapsedMs,
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setLaps([newLap, ...laps]);
    setDailyFocusMs((prev) => prev + lapSplit);
  };

  const handleResetTimer = () => {
    setIsRunning(false);
    setElapsedMs(0);
    setLaps([]);
  };

  const displayMs =
    timerMode === 'stopwatch'
      ? elapsedMs
      : Math.max(0, pomodoroDurationMs - elapsedMs);
  const timeParts = formatStopwatch(displayMs);
  const dailyGoalMs = 2 * 60 * 60 * 1000;
  const totalTodayMins = Math.floor(
    (dailyFocusMs + (isRunning ? elapsedMs : 0)) / 60000
  );
  const dailyProgressPct = Math.min(
    100,
    Math.round(
      ((dailyFocusMs + (isRunning ? elapsedMs : 0)) / dailyGoalMs) * 100
    )
  );

  return (
    <div className="flex-1 p-6 lg:p-8 bg-[#F8F7FC] min-h-[calc(100vh-3.5rem)] w-full flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#160D2A] tracking-tight">
          Focus Stopwatch
        </h1>
        <p className="text-sm text-[#6B6580] mt-1">
          Time your deep-work study sessions and log laps between topics.
        </p>
      </div>

      {/* Daily Deep Work Bar */}
      <div className="bg-white rounded-2xl border border-[#E8E3F3] px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[#C8F96D] text-[#170E29] flex items-center justify-center shrink-0">
            <Clock className="w-5 h-5" strokeWidth={2} />
          </div>
          <div>
            <p className="text-sm font-bold text-[#160D2A]">Today’s deep work</p>
            <p className="text-xs text-[#6B6580]">
              {totalTodayMins} mins of 120 min daily goal
            </p>
          </div>
        </div>

        <div className="w-full sm:w-64 md:w-72 h-2.5 rounded-full bg-[#EFE9FF] overflow-hidden">
          <div
            className="h-full bg-[#5B21D6] transition-all duration-300 rounded-full"
            style={{ width: `${dailyProgressPct}%` }}
          />
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch flex-1">
        {/* Left: Dark Plum Timer Card */}
        <div className="lg:col-span-8 bg-[#170E29] text-white rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden min-h-[420px]">
          {/* Concentric Decorative Rings */}
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[260px] rounded-full border border-[#5B21D6]/25" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-[#5B21D6]/20" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[440px] rounded-full border border-[#5B21D6]/15" />

          {/* Top Mode Toggle */}
          <div className="relative z-10 flex flex-col items-center gap-3">
            <div className="inline-flex items-center bg-[#261942] p-1 rounded-xl border border-[#38275E]">
              <button
                onClick={() => {
                  setIsRunning(false);
                  setElapsedMs(0);
                  setTimerMode('stopwatch');
                }}
                className={`px-5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  timerMode === 'stopwatch'
                    ? 'bg-[#C8F96D] text-[#170E29]'
                    : 'text-[#C5BDD8] hover:text-white'
                }`}
              >
                Stopwatch
              </button>
              <button
                onClick={() => {
                  setIsRunning(false);
                  setElapsedMs(0);
                  setTimerMode('pomodoro');
                  setPomodoroPhase('work');
                  setPomodoroDurationMs(25 * 60 * 1000);
                }}
                className={`px-5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                  timerMode === 'pomodoro'
                    ? 'bg-[#C8F96D] text-[#170E29]'
                    : 'text-[#C5BDD8] hover:text-white'
                }`}
              >
                Pomodoro (25/5)
              </button>
            </div>

            {timerMode === 'pomodoro' && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setIsRunning(false);
                    setElapsedMs(0);
                    setPomodoroPhase('work');
                    setPomodoroDurationMs(25 * 60 * 1000);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                    pomodoroPhase === 'work'
                      ? 'bg-[#5B21D6] text-white'
                      : 'text-[#A69BBF] hover:text-white hover:bg-[#261942]'
                  }`}
                >
                  25m Focus Block
                </button>
                <button
                  onClick={() => {
                    setIsRunning(false);
                    setElapsedMs(0);
                    setPomodoroPhase('break');
                    setPomodoroDurationMs(5 * 60 * 1000);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                    pomodoroPhase === 'break'
                      ? 'bg-[#5B21D6] text-white'
                      : 'text-[#A69BBF] hover:text-white hover:bg-[#261942]'
                  }`}
                >
                  5m Rest Break
                </button>
              </div>
            )}
          </div>

          {/* Center Clock Display & Controls */}
          <div className="relative z-10 flex flex-col items-center text-center my-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C5BDD8] mb-3">
              {isRunning
                ? timerMode === 'pomodoro' && pomodoroPhase === 'break'
                  ? 'Taking a break'
                  : 'Focusing now'
                : 'Ready to focus'}
            </span>

            <div className="select-none flex items-baseline justify-center font-bold tracking-tight">
              <span className="text-5xl sm:text-7xl md:text-[82px] leading-none tabular-nums">
                {timeParts.main}
              </span>
              <span className="text-2xl sm:text-3xl text-[#A69BBF] ml-1.5 font-medium tabular-nums">
                {timeParts.sub}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className="bg-[#C8F96D] hover:bg-[#B8EB5B] text-[#170E29] text-sm font-semibold px-7 py-2.5 rounded-xl inline-flex items-center gap-2 transition cursor-pointer"
              >
                {isRunning ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Start</span>
                  </>
                )}
              </button>

              <button
                onClick={handleRecordLap}
                disabled={!isRunning && elapsedMs === 0}
                className={`px-6 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 transition ${
                  isRunning || elapsedMs > 0
                    ? 'bg-[#2D2047] hover:bg-[#3A2A5A] text-white cursor-pointer'
                    : 'bg-[#2D2047]/60 text-[#8F84AA] cursor-not-allowed'
                }`}
              >
                <Flag className="w-4 h-4" />
                <span>Lap</span>
              </button>

              <button
                onClick={handleResetTimer}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold bg-[#2D2047] hover:bg-[#3A2A5A] text-white inline-flex items-center gap-2 transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Bottom Topic & Link Row */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={studyTopic}
              onChange={(e) => setStudyTopic(e.target.value)}
              placeholder="What are you studying? (optional)"
              className="w-full px-4 py-2.5 rounded-xl bg-white text-sm text-[#160D2A] placeholder:text-[#6B6580] focus:outline-none focus:ring-2 focus:ring-[#C8F96D]"
            />

            <select
              value={linkedItemId}
              onChange={(e) => setLinkedItemId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white text-sm text-[#160D2A] focus:outline-none focus:ring-2 focus:ring-[#C8F96D] cursor-pointer"
            >
              <option value="">Link to Note / Task...</option>
              <optgroup label="Study Notes">
                {notes.map((n) => (
                  <option key={n.id || n._id} value={`note:${n.id || n._id}`}>
                    📖 {n.title || 'Untitled Note'}
                  </option>
                ))}
              </optgroup>
              {tasks.length > 0 && (
                <optgroup label="Scheduled Tasks">
                  {tasks.map((t) => (
                    <option key={t.id} value={`task:${t.id}`}>
                      📅 {t.title}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
          </div>
        </div>

        {/* Right: Session Laps Card */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-[#E8E3F3] flex flex-col overflow-hidden">
          <div className="px-6 py-5 border-b border-[#EFE9FF] flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#160D2A]">Session laps</h2>
            {laps.length > 0 && (
              <span className="px-2.5 py-0.5 rounded-lg bg-[#EFE9FF] text-[#5B21D6] text-xs font-bold">
                {laps.length}
              </span>
            )}
          </div>

          <div className="flex-1 p-5 flex flex-col overflow-y-auto">
            {laps.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-4">
                <div className="w-11 h-11 rounded-xl bg-[#EFE9FF] text-[#5B21D6] flex items-center justify-center mb-3.5">
                  <Flag className="w-5 h-5" strokeWidth={2} />
                </div>
                <p className="text-sm font-bold text-[#160D2A]">
                  No laps recorded
                </p>
                <p className="text-xs text-[#6B6580] mt-1 max-w-[190px] leading-relaxed">
                  Press Start to begin your focus session.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#EFE9FF]">
                {laps.map((lap) => {
                  const splitFormatted = formatStopwatch(lap.splitMs);
                  const totalFormatted = formatStopwatch(lap.totalMs);
                  return (
                    <div
                      key={lap.number}
                      className="py-3 flex items-center justify-between gap-3 text-sm"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-7 h-7 rounded-lg bg-[#EFE9FF] text-[#5B21D6] font-bold text-xs flex items-center justify-center shrink-0">
                          #{lap.number}
                        </span>
                        <div className="min-w-0">
                          <p className="font-semibold text-[#160D2A] truncate text-xs sm:text-sm">
                            {lap.topic}
                          </p>
                          <p className="text-[11px] text-[#6B6580]">
                            {lap.timestamp}
                          </p>
                        </div>
                      </div>
                      <div className="text-right font-mono text-xs shrink-0">
                        <p className="text-[#160D2A] font-bold">
                          +{splitFormatted.main}
                          {splitFormatted.sub}
                        </p>
                        <p className="text-[#9A90B3] text-[10px]">
                          {totalFormatted.main}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}