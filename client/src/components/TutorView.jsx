import React, { useState, useRef } from 'react';
import {
  Plus,
  Paperclip,
  Send,
  Trash2,
  X,
  Sparkles,
  FileText,
  CalendarCheck2,
  List,
  ArrowRight,
} from 'lucide-react';

const SUGGESTED_PROMPTS = [
  {
    icon: FileText,
    bg: 'bg-[#EFE9FF]',
    color: 'text-[#5B21D6]',
    title: 'Summarize my notes',
    desc: 'Pull out key ideas.',
    prompt:
      'Summarize the core concepts of my current study topic into key bullet points.',
  },
  {
    icon: CalendarCheck2,
    bg: 'bg-[#C8F96D]',
    color: 'text-[#170E29]',
    title: 'Generate a practice test',
    desc: 'Quiz yourself before an exam.',
    prompt:
      'Create a 5-question multiple choice practice quiz with answers at the end.',
  },
  {
    icon: Sparkles,
    bg: 'bg-[#FFD9C7]',
    color: 'text-[#9A3412]',
    title: 'Explain a concept',
    desc: 'Break down a tricky topic.',
    prompt: 'Explain Binary Search on Answer Space simply with an example.',
  },
  {
    icon: List,
    bg: 'bg-[#D9EEFF]',
    color: 'text-[#1E40AF]',
    title: 'Create a study plan',
    desc: 'Organize your next study session.',
    prompt: 'Create a realistic 5-day study schedule for my upcoming exams.',
  },
];

export default function TutorView() {
  const [chats, setChats] = useState([
    {
      id: 'chat-1',
      title: 'New chat',
      updatedAt: 'Just now',
      messages: [],
    },
  ]);
  const [activeChatId, setActiveChatId] = useState('chat-1');
  const [input, setInput] = useState('');
  const [attachedFile, setAttachedFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);
  const activeChat = chats.find((c) => c.id === activeChatId) || chats[0];

  const handleNewChat = () => {
    const newId = 'chat-' + Date.now();
    const newChat = {
      id: newId,
      title: 'New chat',
      updatedAt: 'Just now',
      messages: [],
    };
    setChats([newChat, ...chats]);
    setActiveChatId(newId);
  };

  const handleDeleteChat = (id, e) => {
    e.stopPropagation();
    const remaining = chats.filter((c) => c.id !== id);
    if (remaining.length === 0) {
      const fresh = {
        id: 'chat-' + Date.now(),
        title: 'New chat',
        updatedAt: 'Just now',
        messages: [],
      };
      setChats([fresh]);
      setActiveChatId(fresh.id);
    } else {
      setChats(remaining);
      if (activeChatId === id) {
        setActiveChatId(remaining[0].id);
      }
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      setAttachedFile({
        name: file.name,
        mimeType: file.type || 'image/jpeg',
        base64Data: ev.target.result.split(',')[1],
        previewUrl: ev.target.result,
      });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const sendMessage = async (promptText) => {
    const textToSend = (promptText !== undefined ? promptText : input).trim();
    if (!textToSend && !attachedFile) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      text: textToSend || 'Analyze this attached file',
      file: attachedFile,
    };

    const currentFile = attachedFile;
    setInput('');
    setAttachedFile(null);
    setLoading(true);

    setChats((prev) =>
      prev.map((c) => {
        if (c.id !== activeChat.id) return c;
        const newTitle =
          c.messages.length === 0
            ? textToSend.slice(0, 35) || currentFile?.name || 'Study session'
            : c.title;
        return {
          ...c,
          title: newTitle,
          updatedAt: 'Just now',
          messages: [...c.messages, userMsg],
        };
      })
    );

    try {
      const token = localStorage.getItem('study_buddy_token');
      const res = await fetch('http://localhost:5000/api/tutor/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          message: userMsg.text,
          file: currentFile
            ? { mimeType: currentFile.mimeType, data: currentFile.base64Data }
            : null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Server responded with an error');
      }

      const replyText = data.reply;

      setChats((prev) =>
        prev.map((c) =>
          c.id === activeChat.id
            ? {
                ...c,
                messages: [
                  ...c.messages,
                  { id: Date.now() + 1, role: 'assistant', text: replyText },
                ],
              }
            : c
        )
      );
    } catch (err) {
      console.error('Fetch error:', err);
      setChats((prev) =>
        prev.map((c) =>
          c.id === activeChat.id
            ? {
                ...c,
                messages: [
                  ...c.messages,
                  {
                    id: Date.now() + 1,
                    role: 'assistant',
                    text: `Error: ${err.message}`,
                  },
                ],
              }
            : c
        )
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 p-6 lg:p-8 bg-[#F8F7FC] min-h-[calc(100vh-3.5rem)] w-full flex flex-col gap-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#160D2A] tracking-tight">
          AI Tutor
        </h1>
        <p className="text-sm text-[#6B6580] mt-1">
          Summarize, practice, and get step-by-step explanations.
        </p>
      </div>

      {/* Main 2-Column Container */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-5 min-h-[540px]">
        {/* Left Card: Chat History */}
        <div className="lg:col-span-3 bg-white rounded-3xl border border-[#E8E3F3] p-4 flex flex-col">
          <button
            onClick={handleNewChat}
            className="w-full py-2.5 px-4 bg-[#5B21D6] hover:bg-[#4C1BB8] text-white rounded-xl flex items-center justify-center gap-2 text-sm font-semibold transition cursor-pointer"
          >
            <Plus size={16} strokeWidth={2.5} />
            <span>New chat</span>
          </button>

          <p className="text-[11px] font-bold uppercase tracking-wider text-[#6B6580] px-2 pt-5 pb-2">
            Chat History
          </p>

          <div className="flex-1 overflow-y-auto space-y-1.5">
            {chats.map((chat) => {
              const isActive = chat.id === activeChat.id;
              return (
                <div
                  key={chat.id}
                  onClick={() => setActiveChatId(chat.id)}
                  className={`p-3 rounded-2xl cursor-pointer transition flex items-start justify-between gap-2 group border ${
                    isActive
                      ? 'bg-[#EFE9FF] border-[#D8CCFA]'
                      : 'bg-transparent border-transparent hover:bg-[#F8F7FC]'
                  }`}
                >
                  <div className="flex items-start gap-2.5 min-w-0 flex-1">
                    <Sparkles
                      className={`w-4 h-4 mt-0.5 shrink-0 ${
                        isActive ? 'text-[#5B21D6]' : 'text-[#9A90B3]'
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#160D2A] truncate">
                        {chat.title}
                      </p>
                      <p className="text-[11px] text-[#6B6580] mt-0.5">
                        {chat.updatedAt}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleDeleteChat(chat.id, e)}
                    title="Delete Chat"
                    className="p-1 text-[#9A90B3] hover:text-red-600 rounded-lg opacity-0 group-hover:opacity-100 transition cursor-pointer shrink-0"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Card: Chat Workspace */}
        <div className="lg:col-span-9 bg-white rounded-3xl border border-[#E8E3F3] p-5 sm:p-6 flex flex-col justify-between gap-5 overflow-hidden">
          <div className="flex-1 overflow-y-auto flex flex-col">
            {activeChat.messages.length === 0 ? (
              <div className="space-y-4">
                {/* Dark Plum Hero Banner */}
                <div className="bg-[#170E29] text-white rounded-2xl p-6 sm:p-8 relative overflow-hidden">
                  <div className="pointer-events-none absolute -top-10 -right-10 w-64 h-64 rounded-full border border-[#5B21D6]/30" />
                  <div className="pointer-events-none absolute -top-2 -right-2 w-48 h-48 rounded-full border border-[#5B21D6]/30" />
                  <div className="pointer-events-none absolute top-6 right-6 w-32 h-32 rounded-full border border-[#5B21D6]/30" />
                  <span className="pointer-events-none absolute bottom-10 right-24 w-2.5 h-2.5 rounded-full bg-[#C8F96D]" />

                  <div className="relative z-10 space-y-4 max-w-lg">
                    <div className="w-10 h-10 rounded-xl bg-[#C8F96D] text-[#170E29] flex items-center justify-center">
                      <Sparkles className="w-5 h-5" strokeWidth={2.2} />
                    </div>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                      How can I help you study?
                    </h2>
                    <p className="text-sm text-[#C5BDD8] leading-relaxed">
                      Attach a PDF or image to get a summary, build a practice
                      test, or work through a concept.
                    </p>
                  </div>
                </div>

                {/* 2x2 Suggested Prompt Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {SUGGESTED_PROMPTS.map(
                    ({ icon: Icon, bg, color, title, desc, prompt }) => (
                      <button
                        key={title}
                        onClick={() => sendMessage(prompt)}
                        className="p-4 rounded-2xl border border-[#E8E3F3] hover:border-[#C5B3F2] hover:bg-[#F8F7FC] transition flex items-center justify-between gap-3 text-left cursor-pointer group"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div
                            className={`w-10 h-10 rounded-xl ${bg} ${color} flex items-center justify-center shrink-0`}
                          >
                            <Icon className="w-4 h-4" strokeWidth={2} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-[#160D2A] truncate">
                              {title}
                            </p>
                            <p className="text-xs text-[#6B6580] truncate">
                              {desc}
                            </p>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#5B21D6] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                      </button>
                    )
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-4 pr-1">
                {activeChat.messages.map((m) => (
                  <div
                    key={m.id}
                    className={`flex w-full ${
                      m.role === 'user' ? 'justify-end' : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-3xl p-4 rounded-2xl text-sm sm:text-base leading-relaxed whitespace-pre-wrap ${
                        m.role === 'user'
                          ? 'bg-[#5B21D6] text-white'
                          : 'bg-[#F8F7FC] border border-[#E8E3F3] text-[#160D2A]'
                      }`}
                    >
                      {m.file && (
                        <div className="mb-2.5">
                          {m.file.previewUrl &&
                            m.file.mimeType.startsWith('image/') && (
                              <img
                                src={m.file.previewUrl}
                                alt={m.file.name}
                                className="max-h-60 rounded-xl mb-2 border border-white/20"
                              />
                            )}
                          <div className="text-xs px-2.5 py-1 rounded-lg bg-white/15 inline-block font-medium">
                            📎 {m.file.name}
                          </div>
                        </div>
                      )}
                      {m.text}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="text-xs font-medium text-[#5B21D6] italic pl-1">
                    Study Buddy is thinking...
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bottom Composer Bar */}
          <div className="space-y-2 pt-2">
            {attachedFile && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#EFE9FF] border border-[#D8CCFA] rounded-xl text-xs font-semibold text-[#5B21D6]">
                <span>📎 {attachedFile.name}</span>
                <button
                  onClick={() => setAttachedFile(null)}
                  className="hover:text-red-600 cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>
            )}

            <div className="flex items-center gap-2.5 bg-[#F4F0FC] p-2 rounded-2xl border border-[#E8E3F3]">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*,application/pdf"
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-10 h-10 rounded-xl bg-white hover:bg-[#EFE9FF] text-[#5B21D6] flex items-center justify-center shrink-0 transition cursor-pointer"
                title="Attach Image or PDF"
              >
                <Paperclip size={18} />
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask me to summarize, explain, or quiz you..."
                className="flex-1 bg-transparent px-2 text-sm text-[#160D2A] placeholder:text-[#6B6580] focus:outline-none"
              />

              <button
                type="button"
                onClick={() => sendMessage()}
                disabled={loading}
                className="w-10 h-10 rounded-xl bg-[#5B21D6] hover:bg-[#4C1BB8] text-white flex items-center justify-center shrink-0 disabled:opacity-50 transition cursor-pointer"
              >
                <Send size={17} />
              </button>
            </div>

            <p className="text-[11px] text-[#6B6580] pl-1">
              Attach a PDF or image using the paperclip.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}